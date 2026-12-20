---
layout: post
title: "Scroll Techniques"
date: 2007-02-04 05:57:00 +0700
categories: [yahoo360]
tags: [yahoo360]
hdlife_id: y3607ebac4
---

![](/assets/img/posts/hdlife/2026-12-20-d48cd30e.jpg)

Vẫn dùng IE (tớ sẽ xem xét thiết kế nhưng trang dùng tốt cho cả FF trong nay mai😭), vào trang này: <http://www.freewebtown.com/hdhome/Scroll/scroll-technique.htm> để xem vài kĩ thuật không-biết-không-được khi thiết kế website: các hiệu ứng scroll.

Sau khi thăm trang trên, tôi khuyên bạn nên save nó về để tiện đường Ctrl+C Ctrl+V sau này, nếu cần . 😀 Cũng chính vì lí do đó mà tôi đã viết code thành 3 phần riêng rẽ mặc dù có một số hàm hoàn toàn có thế dùng chung, chỉ cần truyền thêm tham số.
  **Còn ở đây, tôi muốn nói kĩ về thiết kế scroll mà - theo ý kiến cá nhân - là [toàn vẹn và dễ chịu cho người dùng nhất.](http://www.freewebtown.com/hdhome/Scroll/CompleteScroll.htm)** Đây là đoạn code, không dài, không khó hiểu, nhất là nếu bạn đã đọc bài drag and drop.

 &lt;body onKeyUp="getKey()" onLoad="autoScroll()" background="images/background-page.jpg" >
&lt;DIV id='container' style="background: url(images/background-div.jpg);BORDER-RIGHT: 0px; BORDER-TOP: 0px; FONT-SIZE: 12px; LEFT: 310px; OVERFLOW: hidden; BORDER-LEFT: 0px; WIDTH: 300px; BORDER-BOTTOM: 0px; POSITION: absolute; TOP: 50px; HEIGHT: 400px; text-align:justify;">
&lt;DIV id='content'
style="FONT-SIZE: 13px; LEFT: 5px; WIDTH: 275px; COLOR: #000000; FONT-FAMILY: Verdana; POSITION: absolute; TOP: 0px; HEIGHT: 400px">

 YOUR CONTENT GOES HERE.

 &lt;/DIV>&lt;/DIV>
<!-- Scrollbar-->
 &lt;SCRIPT language=JavaScript>
drag = 0
move = 0
var dragObj;
var speed =1;
var active;
dragObj=document.getElementById('dragbutton');
contentObj=document.getElementById('content');
//function nhận vào 1 phím và điều khiển scroll nhanh-chậm-tạm dừng
function getKey()
 {
 switch (event.keyCode)
 {
 case 38: if (speed>1) speed--; break;
 case 40: if (speed&lt;Math.round(contentHeight/350)-1); speed++; break;
 case 32: if (active==true) {clearTimeout(autoScrollId); active=false;} else {autoScroll(); step=0}; break;
 }
 }
//function scroll tự động
function autoScroll()
 {
 valueTop=parseInt(contentObj.style.top);
 contentHeight=parseInt(contentObj.offsetHeight);
 if((-valueTop)<=(contentHeight-100))
 {
 contentObj.style.top = valueTop-speed;
 percent=(-valueTop)/contentHeight;
 dragObj.style.top=78+Math.round(350\*percent);
 autoScrollId=setTimeout('autoScroll()', 80);
 active=true;
 }
 }
//Từ đoạn dưới đây, vui lòng xem bài [drag and drop](http://blog.360.yahoo.com/blog-lurcoh4neqjCstLycw8z3JHo?p=1333) để hiểu kĩ.
function init()
 {
 window.document.onmousemove = mouseMove;
 window.document.onmousedown = mouseDown;
 window.document.onmouseup = mouseUp;
 window.document.ondragstart = mouseStop;
 window.document.onkeyup = getKey;
 }
function mouseDown()
 {
 if (drag)
 {
 clicktop = window.event.y - parseInt(dragObj.style.top);
 dragObj.style.zIndex += 1;
 move = 1;
 clearTimeout(autoScrollId);
 }
 }
function mouseStop()
 {
 window.event.returnValue = false;
 }
function mouseMove()
 {
 if (move)
 {
 if(window.event.y>=78&&window.event.y<=428)
 {
 dragObj.style.top = window.event.y - clicktop;
 valueTop= -(((parseInt(contentObj.offsetHeight)-100) / 350)\*(parseInt(dragObj.style.top)-78));
 contentObj.style.top=valueTop;
 }
 }
 }
function mouseUp()
 {
 move = 0;
 step=0;
 autoScroll();
 }
function turnOn()
 {
 drag=1;
 }
function turnOff()
 {
 drag=0;
 }
&lt;/SCRIPT>
&lt;/body>

Note:
 1. Ở đây, tôi đặt *hai thẻ div lồng vào nhau*. Thẻ thứ nhất với thuộc tính style overflow:hidden đóng vai trò như một cửa sổ, thông qua nó, chúng ta nhìn xuống phần nội dung của thẻ div thứ hai.
2. Khi drag thanh scrollbar, ngoài chuyện làm bức ảnh gif hình tròn được drag theo, có thêm hai lưu ý:

* Dù thế nào thì thế, con cuộn không thể vượt ra ngoài thanh cuộn, điều này được giải quyết bằng một lệnh if đơn giản: if(window.event.y>=78&&window.event.y<=428)
* Thứ hai, mỗi khi con cuộn di chuyển được một chút, thì nội dung cung phải di chuyển một đoạn tương ứng. ĐIều này được giải quyết qua phép tính trông có vẻ dài nhưng chỉ mất 30s để đọc và hiểu: valueTop= -(((parseInt(contentObj.offsetHeight)-100) / 350)\*(parseInt(dragObj.style.top)-78)); Lưu ý các bạn: thuộc tính offsetHeight cho ta chiều dài thực của một phần từ (element), ở đây là chiều dài thực của thẻ div bên trong, chứ không phải là thuộc tính style.height.

3. Hàm autoscroll() là một bổ sung thú vị cho hiệu ứng. Việc sử dụng hàm setTimeout để làm văn bản chạy liên tục là bình thường, không có gì đáng nói. Vấn đề ở chỗ mỗi khi văn bản cuộn thì thanh scroll cũng phải cuộn theo, thế mới phải đạo. Để giải quyết chuyện này, ban đầu tôi viết như sau:
 valueTop=parseInt(contentObj.style.top);
contentObj.style.top = valueTop-1;
step=Math.round(contentHeight / 350);
if ((Math.abs(valueTop))%step==0)
dragObj.style.top=parseInt(dragObj.style.top)+1;

 Ý tưởng là gì? Lấy chiều dài của nội dung chia cho chiều dài của thanh scroll, làm tròn, ta được tỉ lệ. Sau mỗi 0,06s, ta nhích nội dung lên 1 pixel và kiểm tra xem hiện giờ độ chênh của nội dung so với ban đầu có chia hết cho tỉ lệ nói trên không. Nếu có thì cũng nhích thanh scroll xuống 1px. Ấy. Hoạt động không? Ngon lành. Không tin bạn cứ cố định speed = 1 và thử làm thế mà xem, chạy vèo vèo.

 3. Nhưng khó khăn xảy ra khi tôi lại bổ sung thêm một tính năng nữa là điều khiển bằng bàn phím, thể hiện ở hàm getKey(). Như đã nói, window.event có rất nhiều ứng dụng, ở đây ta dùng window.event.keyCode để lấy về mã bàn phím của phím mà người dừng gõ vào. **(Để thực hiện tác vụ này, bạn cần IE 4+)** Nếu là mũi tên xuống thì tăng speed lên, nếu ngược lại thì giảm giá trị speed. Đây. Vấn đề nảy sinh ở chỗ: làm như thế thì nội dung vẫn cuộn đều nhưng thanh scroll sẽ không chạy theo tương ứng! Vì sao? Vì khi bước nhảy của nội dung không là 1 mà là 2, 3 ,4, thì những giá trị chia hết cho tỉ lệ nội dung/thanh scroll sẽ bị nhảy cóc qua! Thế là thanh scroll sẽ đứng đờ ra như một thằng bất lực !!!
 Để giải quyết vấn đề này tôi đã mất khá nhiều thời gian. Sau đó đem đến lớp, thầy DũngVA nói gọn lỏn 1 câu: phần trăm. Thấy mình ngu dễ sợ. Mời bạn tự đọc code để thử tự tìm hiểu cách giải quyết hay nhất đơn giản đến như thế nào .

 **Xin hết.**

 **À quên, với những ai đang dùng Firefox - tôi cũng đang xài và rất kết cu browser này - hãy cài thêm extension IE Tab** [ở đây](https://addons.mozilla.org/firefox/1419/)**. Cài ngay đi, vì vẫn còn rất nhiều trang được thiết kế dành riêng cho IE đầy rẫy ngoài kia, và còn gì thích hơn tận hưởng chúng ngay trong không gian Firefox mà mình yêu thích!** **Bài viết tiếp theo sẽ ko có tag aptech_sub, tớ thề** 😂

**Bình luận (3)**

> **Leo_archi** · 04/02/2007 08:02
> scroll bar không có tác dụng, anh chỉ bôi đen được thôi( anh dung FF)

> **Leo_archi** · 04/02/2007 08:03
> nay mai...

> **[broken]** · 04/02/2007 05:32
> Tất nhiên, nếu muốn một thanh scroll hoàn hảo y xì đúc như của window, xin mời dùng iframe chứ đừng chơi với layer. Nhưng iframe thì không thể linh động và điều khiển sướng như layer được, đúng ko./.
