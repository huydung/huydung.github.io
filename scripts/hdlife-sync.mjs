// Copies the posts switched on for huydung.com in hdlife into _posts/ (one-way: hdlife is the source).
// Files it writes carry `hdlife_id`; hand-written posts are never touched. Run by .github/workflows/jekyll.yml.
import { readdir, readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { existsSync } from 'node:fs'

const BASE = process.env.HDLIFE_URL ?? 'https://hdlife.fly.dev'
const IMG = 'assets/img/posts/hdlife'
if (!process.env.LIW_PASSWORD) { console.log('LIW_PASSWORD not set, skipping hdlife sync'); process.exit(0) }

const headers = { 'content-type': 'application/json', 'x-liw-robot': 'site-sync' }
const login = await fetch(BASE + '/api/login', { method: 'POST', headers, body: JSON.stringify({ password: process.env.LIW_PASSWORD }) })
if (!login.ok) throw new Error('hdlife login failed: ' + login.status)
headers.cookie = login.headers.get('set-cookie').split(';')[0]
const get = async p => { const r = await fetch(BASE + p, { headers }); if (!r.ok) throw new Error(`${p}: ${r.status}`); return r }
const posts = await (await get('/api/site-posts')).json()

const slugify = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60).replace(/-$/, '') || 'post'
const plain = t => t.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`>#]+/g, '').replace(/\s+/g, ' ').trim()
const VI = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹáàãéèíìóòõúùũýỳ]/i
const featured = (await readdir('_featured_categories')).map(f => f.replace(/\.md$/, ''))

const files = await readdir('_posts')
const ours = new Map(), handDates = new Set()
for (const f of files) {
  const id = /^hdlife_id: (\S+)$/m.exec(await readFile(`_posts/${f}`, 'utf8'))?.[1]
  if (id) ours.set(id, f); else handDates.add(f.slice(0, 10))
}

await mkdir(IMG, { recursive: true })
const keepImgs = new Set(), keepFiles = new Set(), skipped = []
let wrote = 0
for (const p of posts) {
  if (handDates.has(p.date)) { skipped.push(p.date); continue } // ponytail: a hand-copied post that day = assume it's this one
  const lines = p.md.split('\n'), head = /^#+\s+(.*)/.exec(lines[0] ?? '')
  const title = head ? head[1].trim() : plain(lines.find(l => l.trim()) ?? '').slice(0, 80)
  let body = (head ? lines.slice(1) : lines).join('\n').trim().replace(/\[\[(?:[^\]|]*\/)?([^\]|]+)\]\]/g, '$1')
  const imgs = [...body.matchAll(/\]\((Attachments\/[^)\s]+)\)/g)].map(m => m[1])
  for (const src of imgs) {
    const name = src.split('/').pop(), dest = `${IMG}/${name}`
    keepImgs.add(name)
    if (!existsSync(dest)) await writeFile(dest, Buffer.from(await (await get('/vault/' + src)).arrayBuffer()))
    body = body.split(`](${src})`).join(`](/${dest})`)
  }
  if (/{[{%]/.test(body)) body = `{% raw %}\n${body}\n{% endraw %}`
  const cats = [VI.test(title + body) ? 'vietnamese' : 'english',
    ...p.refs.map(r => r.split('/').pop().toLowerCase()).filter(c => featured.includes(c))]
  const desc = plain(body.split(/\n\s*\n/).find(x => plain(x).length > 40) ?? '').slice(0, 200)
  const time = /T(\d\d:\d\d)(.*)$/.exec(p.created)
  const fm = ['---', 'layout: post', `title: ${JSON.stringify(title)}`, `date: ${p.date}${time ? ` ${time[1]}:00 ${time[2].replace(':', '')}` : ''}`,
    ...(desc ? [`description: ${JSON.stringify(desc)}`] : []), ...(imgs[0] ? ['image:', `  path: /${IMG}/${imgs[0].split('/').pop()}`] : []),
    `categories: [${[...new Set(cats)].join(', ')}]`, `hdlife_id: ${p.id}`, '---', '']
  const file = ours.get(p.id) ?? `${p.date}-${slugify(title)}.md` // keep the first file name, so the URL never changes
  const text = fm.join('\n') + '\n' + body + '\n'
  keepFiles.add(file)
  if ((await readFile(`_posts/${file}`, 'utf8').catch(() => '')) !== text) { await writeFile(`_posts/${file}`, text); wrote++ }
}
let removed = 0
for (const [, f] of ours) if (!keepFiles.has(f)) { await rm(`_posts/${f}`); removed++ }
for (const f of await readdir(IMG)) if (!keepImgs.has(f)) await rm(`${IMG}/${f}`)
console.log(`hdlife: ${posts.length} posts on, ${wrote} written, ${removed} removed` + (skipped.length ? `, skipped (hand-written post that day): ${skipped.join(' ')}` : ''))
