---
layout: post
title: "Advance Menu using XML.."
date: 2007-03-02 12:18:00 +0700
categories: [yahoo360]
tags: [yahoo360]
hdlife_id: y3600fd88e
---

Trước khi đi vào cụ thể, bạn hãy ngó qua nó cái đã: [CLICK VÀO LINK NÀY.](http://www.freewebtown.com/hdnormallife/AdvanceMenu/index.html)

 Có một số vấn đề sau nên bàn sơ qua trước khi đi vào việc code:
 Làm thế nào để viết 1 trang tương thích với càng nhiều trình duyệt càng tốt? Như bạn thấy đấy, những entry trước của tôi đều chỉ cho kết quả tốt khi hoạt động với IE, thậm chí kĩ thuật scroll *điều khiển bằng bàn phím* chỉ hoạt động với IE 5+. Nhưng lần này, bạn có thể xem menu thoải mái bằng Firefox.
 Làm thế nào để thiết kế trang web theo hướng động nhất, tức là dễ thay đổi, dễ thêm, bớt, sửa nội dung? Trả lời câu hỏi này chúng ta sẽ ngó qua về ngôn ngữ XML một chút. Không có gì đáng lo ngại. Nó không quá khó (nếu ko nói là bản-thân-ngôn-ngữ-xml-là-rất-dễ-học) nhưng lại có ứng dụng rất rộng rãi, mà một ứng dụng chúng ta đã và đang thấy hàng ngày là phần Feed trên top page trang 360 của chúng ta.

 **1. Vấn đề tương thích trình duyệt** là một vấn đề không-có-lời-giải-hoán-toàn. Điều này âu cũng dễ hiểu, bởi để cạnh tranh, ngoài việc tuân thủ theo những quy tắc chung của các tổ chức quốc tế chẳng hạn như w3c, các hãng sản xuất trình duyệt tất yếu phải đưa thêm vào sản phẩm của mình những hướng tiếp cận đặc biệt, những đặc điểm riêng có khác nhau. Cùng một trang web những cách thể hiện của mỗi trình duyệt có thể khác nhau khá xa.
 Để giải quyết, có 2 hướng chính.

* Một là kiểm tra browser hiện người dùng đang sử dụng sau đó đưa họ đến trang web được thiết kế riêng cho browser ấy. Tuy có hàng trăm trình duyệt, nhưng có lẽ với mấy phiên bản cho IE, FF, Opera và Safari hiện nay cũng có thể coi là tạm đủ.
* Cách thứ hai là trước khi sử dụng bất cứ yếu tố nào mà có sự khác nhau giữa các trình duyệt trong việc thể hiện, ta phải liên tục đưa ra các lựa chọn if else.

Mỗi cách đều có cái hay riêng, nhưng dù theo cách nào, ta cũng phải bỏ công ra tra cứu, tìm hiểu về đặc điểm của những trình duyệt phổ biến nhất. Ít nhất bạn cũng cần biết về mô hình [DOM](http://w3schools.com/htmldom/default.asp) của tổ chức w3c và cách sử dụng ActiveX trong Internet Explorer.

 **2. Vấn đề dữ liệu:** Khi sử dụng HTML, các dữ liệu như văn bản, hình ảnh... được đặt trong các tags HTML tương ứng. Ngay từ những buổi học đầu tiên. chúng ta đã được biết HTML là ngôn ngữ dùng để *thể hiện các dữ liệu* và hướng sự tập trung vào câu hỏi "*dữ liệu được trình bày như thế nào?"*. Những tất nhiên để dữ liệu được trình bày ra thì ta cũng phải có nội dung, và cho đến hiện thời thì nội dung dữ liệu được đặt ngay trong văn bản HTML. Điều đó tât yếu nảy sinh những khó khăn khi cần thêm, bớt, sửa dữ liệu. Chưa kể đến việc thay đổi các script sao cho phù hợp với việc thêm bớt sửa ấy, nếu cần.
 [XML](http://w3schools.com/xml/default.asp%20) là một ngôn ngữ *mô tả dữ liệu* bổ sung cho HTML và hướng sự tập trung của mình vào câu hỏi *"Dữ liệu của chúng ta là gì?"*. Do đó sử dụng XML, dữ liệu được thêm, bớt, sửa, chia sẻ, khai thác.... dễ dàng hơn rất nhiều.

 Trong khuôn khổ bài viết ngắn này, không thể diễn giải chi tiết. Các bạn hãy theo các link trên khái niệm in đậm để tự tìm hiểu thêm về chúng.

 Về ứng dụng cụ thể hôm nay, một menu "động", hãy tải về [tập tin .rar này](http://www.freewebtown.com/hdnormallife/AdvanceMenu/AdvanceMenu.rar). Giải nén, dùng một trình chỉnh sửa text bất kì, notepad chẳng hạn, để mở tập tin menu.xml. Bạn sẽ thấy nội dung của nó rất đơn giản, hết sức đơn giản:
 <?xml version="1.0" encoding="utf-8"?>
 &lt;menubar>
 &lt;menu label="JavaScript">
 &lt;menuitem label="Menu đơn giản" url="http://blog.360.yahoo.com/blog-lurcoh4neqjCstLycw8z3JHo?p=1323" />
 &lt;menuitem label="Kéo và thả" url="http://blog.360.yahoo.com/blog-lurcoh4neqjCstLycw8z3JHo?p=1333" />
 &lt;menuitem label="Các kĩ thuật cuộn" url="http://blog.360.yahoo.com/blog-lurcoh4neqjCstLycw8z3JHo?p=1350" />
 &lt;menuitem label="Menu phức tạp - kết hợp xml" url="http://blog.360.yahoo.com/blog-lurcoh4neqjCstLycw8z3JHo?p=1424" />
 &lt;/menu>
 &lt;menu label="Tản văn">
 &lt;menuitem label="Cũng như yêu" url="http://blog.360.yahoo.com/blog-lurcoh4neqjCstLycw8z3JHo?p=1245" />
 &lt;menuitem label="Valentine đắng" url="http://blog.360.yahoo.com/blog-lurcoh4neqjCstLycw8z3JHo?p=1374" />
 &lt;menuitem label="Trẻ con, người già, và tuổi 20" url="http://blog.360.yahoo.com/blog-lurcoh4neqjCstLycw8z3JHo?p=1424" />
 &lt;menuitem label="Tản mạn mưa" url="http://blog.360.yahoo.com/blog-lurcoh4neqjCstLycw8z3JHo?p=183" />
 &lt;/menu>
 &lt;menu label="Âm nhạc">
 &lt;menuitem label="Đám cưới chuột" url="http://blog.360.yahoo.com/blog-lurcoh4neqjCstLycw8z3JHo?p=71" />
 &lt;menuitem label="Why 'OAKMAN' ?" url="http://blog.360.yahoo.com/blog-lurcoh4neqjCstLycw8z3JHo?p=1049" />
 &lt;menuitem label="Giếng Làng" url="http://blog.360.yahoo.com/blog-lurcoh4neqjCstLycw8z3JHo?p=1402" />
 &lt;menuitem label="Đối thoại 06" url="http://blog.360.yahoo.com/blog-lurcoh4neqjCstLycw8z3JHo?p=719" />
 &lt;/menu>
 &lt;/menubar>

 *Đặt cương vị là một người sử dụng không biết nhiều về tin học, cũng hoàn toàn có thể thay các label bằng thứ mình muốn, và thay các url, bằng link tới blog của mình chẳng hạn. Thay xong, liệu menu có hoạt động? Có! Tất cả những gì cần thay đổi về nội dung dữ liệu tập trung hết ở file xml này. Đa số người có chỉ số IQ trung bình có thể thêm bớt các menu tùy ý. Hãy xem lại ví dụ này về* [menu đơn giản sử dụng thẻ div](http://blog.360.yahoo.com/blog-lurcoh4neqjCstLycw8z3JHo?p=1323) *. Viết ra nó dễ hơn rất nhiều. Những hãy giao nó cho người dùng của bạn và bảo họ thêm bớt các menu. Câu trả lời bạn nhận được sẽ là "Bó tay!".*

 Bây giờ chúng ta sẽ xem file HTML được viết như thế nào.
 Trước tiên là **cấu trúc** của nó:

 &lt;html>
 &lt;head>
 &lt;meta http-equiv="Content-Type" content="text/html; charset=utf-8">
 &lt;title>Advance menu using .xml&lt;/title>

 &lt;script language="javascript">
 function importDoc(url, handler)
 {
  *//Hàm để nhận file .xml, hai tham số là url: địa chỉ của file xml, và handler: hàm để xử lý file xml sau khi đã load về.*
 }
 function xmlHandler(doc)
 {
  *//Hàm xử lý file xml. Hàm này sẽ đọc file xml và sinh ra mã HTML phù hợp để trình bày các dữ liệu đọc được. Để làm điều đó, trong quá trình đọc nó sẽ gọi hai hàm khác ngay bên dưới.*
 }
 function createMenu(lvl, lbl)
 {
  *//Hàm để sinh mã HTML cho các menu chính (chữ đỏ)*
 }
 function createMenuItem(lbl, url)
 {
  *//Hàm để sinh mã HTML cho các menu phụ (chữ xanh)*
 }
 function showList(whichSubList)
 {
  *//Hàm để khi người sử dụng click vào menu nào thì nội dung của nó sẽ được mở ra*
 }
 function winload()
 {
 importDoc('menu.xml', xmlHandler);
 }
 &lt;/script>
 *//Nhúng file css vào văn bản HTML*
 &lt;link href="menu.css" rel="stylesheet" type="text/css">
 &lt;/head>

 &lt;body onLoad="winload()">
 &lt;div id="menubar">Menu is loading...&lt;/div>
 &lt;/body>
 &lt;/html>

 Theo cấu trúc như trên, rõ ràng hàm đầu tiên cần mổ xẻ là importDoc()

 function importDoc(url, handler)
 {
 var xmldoc=null;
 if(document.implementation && document.implementation.createDocument)
 {
 alert("Netscape Navigator/FireFox");
 xmldoc = document.implementation.createDocument("","",null);
 xmldoc.onload = function()
 {
 handler(xmldoc);
 }
 }
 else if (window.ActiveXObject)
 {
 alert("Internet Explorer");
 xmldoc = new ActiveXObject("Microsoft.XMLDOM")
 xmldoc.onreadystatechange = function()
 {
 if(xmldoc.readyState==4)
 handler(xmldoc);
 }
 }
 else {alert("Fuck your browser!")} // :">
 if(xmldoc!=null)
 xmldoc.load(url);
 }

 Có lẽ căn cứ vào ba câu alert thì bạn cũng đã hiểu, hàm này xem xem trình duyệt của người dùng hỗ trợ cách nhận file xml như thế nào. Nếu hỗ trợ method document.implementation.createDocument() (thuộc DOM mức 1), thì xử lý theo phương thức đó. Nếu không thì xem xem trình duyệt này có hỗ trợ ActiveX độc quyền của Microsoft hay không. Nếu cả hai cách đều ko hỗ trợ thì đây là một trình duyệt lèng mèng :))
 Chú ý cách viết xml.onload = function() {handler(xmldoc)}. Đây là cách gán một hàm do chính chúng ta viết vào bộ xử lý sự kiện onload của một document-object cũng do chính chúng ta tạo là xmldoc.
 Đừng ngại vì chưa hiểu được hết hàm này. Thực ra riêng về ActiveX thì tớ cũng đã nắm được gì mấy đâu cơ chứ 😅 Nhưng hàm này có thể copy dùng lại thoải mái mỗi khi cần xử lý file xml nên là ... vô tư đi😗

 Vậy hàm xmlHandler làm việc như thế nào? Từ đây trở đi mới quan trọng với chúng ta

 function xmlHandler(doc)
 {
 var topLevel = document.createElement("ul");
 var menus = doc.getElementsByTagName("menu");
 for (var i=0; i&lt;menus.length; i++)
 {
 //alert(menus[i].getAttribute("label"));
 var m = createMenu(i, menus[i].getAttribute("label"));
 topLevel.appendChild(m);
 var subLevel = document.createElement("ul");
 subLevel.className="sublist";
 var menuItems = menus[i].getElementsByTagName("menuitem");
 //alert(menuItems.length);
 for (var j=0; j&lt;menuItems.length; j++)
 {
 var mi = createMenuItem(menuItems[j].getAttribute("label"), menuItems[j].getAttribute("url"));
 subLevel.appendChild(mi);
 }
 topLevel.appendChild(subLevel);
 }
 var menubar = document.getElementById("menubar");
 menubar.removeChild(menubar.childNodes[0]);
 menubar.appendChild(topLevel);
 }

 **Mô tả sơ lược về DOM**
 Trong mô hình DOM mức 1, được hỗ trợ bởi hầu hết các trình duyệt mới, tất cả các phần tử của trang HTML đều được coi như một Node. Một Node có thể có nhiều Node con, nhưng chỉ thuộc về một Node cha mà thôi (mô hình hierarchical). Trong phần cấu trúc, tớ dùng cụm từ "sinh mã HTML" cho dễ hiểu. Thực chất cần nhìn nhận nó như là việc sinh ra các đối tượng HTML, mỗi đối tượng lại có một số đối tượng con, mà khi hoàn chỉnh, nó cho ta mã HTML đầy đủ.
 Ví dụ như ta có **một** thẻ &lt;img src="url" border="0" onclick="#this.src='url2'">
 Bằng cách viết Image=document.getElementsByTagName("img") ta có được 1 Node Image - 1 object. Có 3 Node con là Image.src, Image.borde và Image.onclick.
 Node Image.src còn có thể được tham chiếu bằng cách dùng : Image.firstChild. Tương tự Image.onclick là Image.lastChild.
 Hai Node đầu tiên có thể thay đổi bằng cách gán cho nó 1 string mới. Riêng Node cuối cùng thì viết như ta đã để ý ở trên: Image.onclick = function () {đoạn mã}
 **Trong hàm này:**
 Đầu tiên ta tạo ra một Node topLevel ( Chính là tạo ra một cặp tag &lt;ul>&lt;/ul>) nhờ vào method document.createElement() .
 Sau đó, lưu ý method getElementsByTagName thuộc về đối tượng doc (đã được gửi vào hàm như 1 tham số), tức là file xml, chứ không phải document, là file HTML. Method này đọc file xml đó và trả về một mảng chứa tham chiếu đến tất cả các đối tượng tags &lt;menu>
 Vòng lặp for thứ nhất duyệt tất cả các tags đó và đọc nội dung của attribute label để gửi tới hàm CreateMenu, tạo ra đối tượng menu thích hợp.
 Lưu ý rằng các đối tượng menuitem đều nằm trong - là con - của đối tượng menu nào đó, nên đoạn mã tạo ra các subLevel được đặt trong vòng lặp thứ nhất.
 Câu lệnh subLevel.className không gì khác hơn là quy định cho các đối tượng này vào class css là sublist, tức là chữ xanh.
 Hai lệnh cần quan tâm là removeChild() và appendChild(). Dựa vào tên gọi cũng có thể nhận ra đó là việc xóa một Node con và Thêm một Node con mới vào Node cha nào đó. Sở dĩ dùng removeChild() vì ban đầu đối tượng thẻ DIV (id="menubar") đã có sẵn một Node con là phần text "Menu is loading...". Khi đã xử lý xong menu chính thì cần xóa nó đi. appendChild() là để đưa các tag HTML mới tạo vào thẻ DIV.
 Bạn có đặt câu hỏi tại sao chũng ta không sinh mã HTML vào một string, sau đó dùng thuộc tính innerHTML để đưa phần mã HTML đó vào thẻ DIV? Yeah, đó chính xác là cách trước kia tôi vẫn ưa thích, và thực sự là viết nhanh, dễ hơn. Lí do quan trọng là, hàm như thế này cho ta một cách tiếp cận mang tính hướng-đối-tượng hơn, đằng nào thì chúng ta chả học lập trình hướng đối tượng, hãy làm quen. Và nó cũng chạy tốt trên nhiều browser hơn bởi nó dựa hẳn vào mô hình chuẩn DOM.
 Hai hàm createMenu() và createMenuItem() cũng có cách tiếp cận hướng-đối-tượng, ta sẽ chỉ xem xét kĩ hàm createMenu.

 function createMenu(lvl, lbl)
 {
 var li = document.createElement("li");
 var txtNode=document.createTextNode(lbl);
 li.appendChild(txtNode);
 li.className="menu";
 li.title="Click for more options";
 li.onclick = function ()
 {
 showList(lvl);
 }
 //alert(txtNode.nodeValue);
 return li;
 }
function createMenuItem(lbl, url)
 {
 var li = document.createElement("li");
 var txtNode=document.createTextNode(lbl);
 li.appendChild(txtNode);
 li.className="menuitem";
 li.title="Click for the entry";
 if(url!=null)
 {
 li.onclick = function ()
 {window.open(url); }
 }
 //alert(txtNode.nodeValue);
 return li;
 }

 Trước tiên nó cũng tạo ra một đối tượng li(thực chất là tạo ra cặp tag &lt;li>&lt;/li>)
 Sau đó nó gán thêm cho đối tượng HTML Element này 1 Node con là txtNode - là đoạn text tên của label đó, 1 thuộc tính className, tức là thêm attribute class="menu" vào tag &lt;li>, thêm 1 thuộc tính title, và thiết đặt bộ xử lý sự kiện onclick là hàm showList().

 Áp dụng innerHTML và một trường TextArea, ta có thể lấy nội dung của đối tượng topLevel khi đã được tạo như sau:
 &lt;UL>
&lt;LI class=menu title="Click for more options">Kĩ thuật&lt;/LI>
&lt;UL class=sublist>
&lt;LI class=menuitem title="Click for the entry">Menu đơn giản&lt;/LI>
&lt;LI class=menuitem title="Click for the entry">Kéo và thả&lt;/LI>
&lt;LI class=menuitem title="Click for the entry">Các kĩ thuật cuộn&lt;/LI>
&lt;LI class=menuitem title="Click for the entry">Menu cao cấp - kết hợp xml&lt;/LI>
&lt;/UL>
&lt;LI class=menu title="Click for more options">Tản văn&lt;/LI>
&lt;UL class=sublist>
&lt;LI class=menuitem title="Click for the entry">Cũng như yêu&lt;/LI>
&lt;LI class=menuitem title="Click for the entry">Valentine đắng&lt;/LI>
&lt;LI class=menuitem title="Click for the entry">Trẻ con, người già, và tuổi 20&lt;/LI>
&lt;LI class=menuitem title="Click for the entry">Tản mạn mưa&lt;/LI>
&lt;/UL>
&lt;LI class=menu title="Click for more options">Âm nhạc&lt;/LI>
&lt;UL class=sublist>
&lt;LI class=menuitem title="Click for the entry">Đám cưới chuột&lt;/LI>
&lt;LI class=menuitem title="Click for the entry">Why 'OAKMAN' ?&lt;/LI>
&lt;LI class=menuitem title="Click for the entry">Giếng Làng&lt;/LI>
&lt;LI class=menuitem title="Click for the entry">Đối thoại 06&lt;/LI>
&lt;/UL>
&lt;/UL>

 Hàm showList() rất đơn giản, hãy tự đọc. Nó chỉ thay đổi thiết đặt display trong style sheet để làm cho menu hiện ra/ẩn đi mà thôi. Đừng nhầm lẫn giữa display và visibility, nếu có ý định nhầm 😂

 function showList(whichSubList)
 {
 var menus = document.getElementById("menubar").childNodes[0];
 var list = menus.getElementsByTagName("ul");
 if(list[whichSubList])
 {
 if(list[whichSubList].style.display!="block")
 list[whichSubList].style.display="block";
 else list[whichSubList].style.display="none";
 }
 }

 Okie. Hi vọng là bạn đã nắm được vấn đề. Thực ra chỉ cần có cách nhìn hướng đối tượng một chút là ta sẽ thấy ko có gì quá khó khăn.

 \* \* \* \* \*

 Một điểm cần lưu ý, **các hàm này không phải do tớ viết mà được phát triển bởi Microsoft** trên 1(trong vô số) trang web của họ.Tớ chỉ đọc kĩ và cố gắng nắm bắt cách làm, kĩ thuật, hướng gợi mở của đoạn code mà thôi. Bạn có thể vì thế mà vững tin hơn trong việc sử dụng 😂

 Ngoài ra, để chắc chắn rằng ta thực sự làm chủ được đoạn code, bạn có thể thử một số cách phát triển (mà tớ đều đã làm rồi) sau:

* Mỗi khi mở một menu, hãy đóng các menu khác lại.
* Thay vì gán thuộc tính onlick cho các menu con, hãy thử dùng appendChild() để biến nó thành các link đích thực.
* Thay vì dùng các hình tròn đặc và rỗng mặc định của &lt;ul>, hãy dùng các ảnh gif hình thư mục mở và đóng giống như của Windows Explorer để menu trông bắt mắt hơn.
* vân vân và vân vân

 Còn thì, mỗi khi cần thay đổi dữ liệu, chỉ cần sửa file xml. Cần thay đổi màu sắc, cách trình bày, chỉ cần thay đổi file .css. Vậy còn chờ gì nữa mà chưa tống đống js này vào snippets, kể cả khi chưa hiểu gì cả 😂

**Bình luận (1)**

> **Princess** · 02/03/2007 08:43
> Ặc ặc. Nhìn đã ngại. Chẳng muốn đọc :P
