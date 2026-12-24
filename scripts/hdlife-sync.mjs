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
// ponytail: keyword topics; a post's Topic/Role refs in hdlife add more. Score = title hits x3 + body hits, 3 or more wins.
const TOPICS = {
  leadership: /leader|lãnh đạo|manager|management|quản lý|thegoodmgr|one-on-one|feedback|delegat|team/gi,
  career: /career|sự nghiệp|phỏng vấn|interview|employee|thăng tiến|promotion|job\b|nghề nghiệp/gi,
  peopledev: /coaching|coach\b|mentor|training|đào tạo|grow model|teach at work/gi,
  skills: /presentation|thuyết trình|communicat|giao tiếp|problem|kỹ năng|skill|critical thinking/gi,
  education: /education|giáo dục|e-?learning|bloom|addie|teaching|giảng dạy|learning design|understanding by design/gi,
  parenting: /parent|bố mẹ|cha mẹ|con trai|con gái|my son|my daughter|kids?\b|children|trẻ con/gi,
  visual: /daily ?drawing|sketch|visual|chart|biểu đồ|infographic|stick figure/gi,
  pmp: /\bpmp\b|project management|quản lý dự án|agile|scrum/gi,
}
function topics(title, body) {
  const hits = Object.entries(TOPICS).filter(([, re]) => (title.match(re)?.length ?? 0) * 3 + (body.match(re)?.length ?? 0) >= 3).map(([k]) => k)
  return hits.length ? hits : ['life']
}
// Width and height of a JPEG, read from its start-of-frame marker; undefined for anything else.
function jpegSize(b) {
  if (b.readUInt16BE(0) !== 0xffd8) return
  for (let i = 2; i + 9 < b.length; i += 2 + b.readUInt16BE(i + 2)) {
    const m = b[i + 1]
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]
  }
}
// Three or more photos in a row become one swipeable viewer (styles in my-style.scss, buttons in my-scripts.html).
async function slides(run) {
  const urls = [...run.matchAll(/\]\(([^)\s]+)\)/g)].map(m => m[1])
  const sizes = await Promise.all(urls.map(async u => jpegSize(await readFile('.' + u)) ?? [4, 5]))
  const imgs = urls.map((u, i) => `<img src="${u}" alt="Slide ${i + 1} of ${urls.length}" width="${sizes[i][0]}" height="${sizes[i][1]}"${i ? ' loading="lazy"' : ''}>`)
  return `\n<div class="slides" style="--ratio:${(sizes[0][0] / sizes[0][1]).toFixed(3)}" role="group" aria-label="Slides"><div class="slides-track" tabindex="0">${imgs.join('')}</div>`
    + `<div class="slides-bar"><button type="button" data-slide="-1" aria-label="Previous slide">‹</button><span aria-live="polite">1 / ${urls.length}</span><button type="button" data-slide="1" aria-label="Next slide">›</button></div></div>\n\n`
}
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
  const title = head ? head[1].trim() : [...plain(lines.find(l => l.trim()) ?? '')].slice(0, 80).join('')
  let body = (head ? lines.slice(1) : lines).join('\n').trim().replace(/\[\[([^\]]+)\]\]\(/g, '[$1](').replace(/\[\[(?:[^\]|]*\/)?([^\]|]+)\]\]/g, '$1')
  // A photo whose alt text is "private" stays in hdlife only, with the 🎬 line above it when it is a video still.
  body = body.replace(/(?:^🎬 Video\s*\n+)?!\[private\]\([^)]*\)\s*/gmu, '').trim()
  const imgs = [...body.matchAll(/\]\((Attachments\/[^)\s]+)\)/g)].map(m => m[1])
  for (const src of imgs) {
    const name = src.split('/').pop(), dest = `${IMG}/${name}`
    keepImgs.add(name)
    if (!existsSync(dest)) await writeFile(dest, Buffer.from(await (await get('/vault/' + src)).arrayBuffer()))
    body = body.split(`](${src})`).join(`](/${dest})`)
  }
  const src = (p.published ?? '').split(',').filter(x => x && x !== 'huydungcom' && x !== 'web')
  if (src.includes('linkedin') || src.includes('facebook')) for (const [run] of [...body.matchAll(/(?:^!\[[^\]]*\]\(\/assets\/[^)\s]+\)[ \t]*(?:\n+|$(?![\s\S]))){3,}/gm)]) body = body.replace(run, await slides(run))
  const raw = /{[{%]/.test(body)
  if (raw) body = `{% raw %}\n${body}\n{% endraw %}`
  body = body.replace(/^<?https:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)>?$/gm, // a video link on its own line plays inline
    (_, id) => (raw ? '{% endraw %}' : '') + `{% include youtube.html id="${id}" %}` + (raw ? '{% raw %}' : ''))
  const cats = src.includes('yahoo360') ? ['yahoo360'] // the 2006-2009 diary blog keeps its own shelf
    : [VI.test(title + body) ? 'vietnamese' : 'english', ...topics(title, body)]
  cats.push(...p.refs.map(r => slugify(r.split('/').pop())).filter(c => featured.includes(c)))
  const tags = [...src, ...(/^(daily ?drawing|dd#|sn#)/i.test(title) ? ['daily-drawing', 'sketchnote'] : [])]
  const time = /T(\d\d:\d\d)(.*)$/.exec(p.created)
  const fm = ['---', 'layout: post', `title: ${JSON.stringify(title)}`, `date: ${p.date}${time ? ` ${time[1]}:00 ${time[2].replace(':', '')}` : ''}`,
    // ponytail: no description/image front matter, Hydejack would repeat the first paragraph and photo above the post
    `categories: [${[...new Set(cats)].join(', ')}]`, ...(tags.length ? [`tags: [${tags.join(', ')}]`] : []), `hdlife_id: ${p.id}`, '---', '']
  let file = ours.get(p.id) ?? `${p.date}-${slugify(title)}.md` // keep the first file name, so the URL never changes
  if (!ours.has(p.id) && (keepFiles.has(file) || existsSync(`_posts/${file}`))) file = file.replace(/\.md$/, `-${p.id}.md`) // same title, same day
  // Front matter is written once; later syncs only update the title and the post, so hand-tuned tags, image or date stay.
  const old = /^---\n([\s\S]*?)\n---\n/.exec(await readFile(`_posts/${file}`, 'utf8').catch(() => ''))?.[1]
  const front = old ? ['---', old.replace(/^title: .*$/m, `title: ${JSON.stringify(title)}`), '---', ''] : fm
  const text = front.join('\n') + '\n' + body + '\n'
  keepFiles.add(file)
  if ((await readFile(`_posts/${file}`, 'utf8').catch(() => '')) !== text) { await writeFile(`_posts/${file}`, text); wrote++ }
}
let removed = 0
for (const [, f] of ours) if (!keepFiles.has(f)) { await rm(`_posts/${f}`); removed++ }
for (const f of await readdir(IMG)) if (!keepImgs.has(f)) await rm(`${IMG}/${f}`)
console.log(`hdlife: ${posts.length} posts on, ${wrote} written, ${removed} removed` + (skipped.length ? `, skipped (hand-written post that day): ${skipped.join(' ')}` : ''))
