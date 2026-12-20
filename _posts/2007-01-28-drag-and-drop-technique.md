---
layout: post
title: "Drag and drop technique."
date: 2007-01-28 06:02:00 +0700
categories: [yahoo360]
tags: [yahoo360]
hdlife_id: y360bbaff0
---

![](/assets/img/posts/hdlife/2026-12-20-d810ab7b.jpg)

Lần này tớ sẽ nói về kĩ thuật drag and drop trong thiết kế website.

 [Trước tiên mời các bạn thăm thú thử trang này.](http://www.freewebtown.com/hdhome/Draggame/index.html)Nhớ là, dùng IE.
 Trong page trên tớ dùng Tiếng Anh, vì một số mục đích khác 😆. Các bạn đọc rules ở phần welcome cho cẩn thận. 😀

 Bạn thấy sao? Tớ đã mất 2 ngày để thiết kế nó. Dân pro nghe thấy chữ "2 ngày" chắc cười cho thối mũi, nhưng ko sao🤗 Vạn sự khởi đầu nan 🤗 Sửa đi sửa lại tớ đã rút ra rất nhiều kinh nghiệm hay ho, phát hiện ra cả 1 bug của JavaScript nữa 😐

 Ban thấy đấy, gạt những cái linh tinh ra thì kĩ thuật quan trọng nhất trong page trên là drag and drop. Bài viết này sẽ nói về nó.

 Tại sao nên biết kĩ thuật này?

 Với người dùng Windows, và cả người dùng Linux có hỗ trợ GUI thì thao tác kéo-thả đã trở nên rất rất thân quen, mà thuật ngữ là 'drag and drop'. Một webpage nếu sử dụng drag and drop hợp lý, sẽ giúp tạo nên cảm giác quen thuộc và thích thú cho người sử dụng. Trong một số ứng dụng, như website thương mại điện tử chẳng hạn - đấy chính là đề tài cho project lần 1 - drag and drop có thể áp dụng cho trang mua hàng: Thay vì đặt một link đặt hàng bên cạnh mỗi sản phẩm, có thể thiết kế một flash mô phỏng giỏ hàng, sau đó mỗi khi người mua kéo món hàng gì đó thả vào giỏ thì giỏ hàng sẽ xuất hiện thêm món đấy, chẳng hạn. Còn để thiết kế một giao diện hấp dẫn và độc đáo, drag and drop cũng có rất nhiều ứng dụng.

 Và lí do quan trọng nữa là nó không quá khó để viết, và không làm treo máy người dùng đâu vì việc xử lý cũng đơn giản. (Đùa, lướt một vài trang web dùng đậm đặc JavaScript thỉnh thoảng cũng thấy trình duyệt đơ, có lẽ cũng tại máy tớ yếu :| )

 Để làm drag and drop những gì học trên lớp đủ chưa?

 Gần đủ. Phân tích ra sẽ thấy thế này: Một thao tác kéo thả gồm mấy bước: Rê chuột lên trên đối tượng (onMouseOver), nhấn nút chuột (onMouseDown), kéo (onMouseDrag), thả nút chuột(onMouseUp). Khi bắt được hiện tượng onMouseOver, tạo một biến reference đến đối tượng đó. Khi bắt được onMouseDown, lưu lại tọa độ click chuột và so sánh nó với biên của đối tượng, lưu giá trị đó vào một biến. Trong quá trình drag, liên tục cập nhật tọa độ chuột, sau đó trừ đi khoảng cách đã có ở trên thì ta được left và top cần thiết cho đối tượng. Cuối cùng khi MouseUp thì đặt các biến điều khiển việc drag về trang thái ban đầu để dừng việc thay đổi vị trí.

 Đoạn code nằm trong thẻ script điều khiển drag and drop như sau:

 //Khởi tạo các biến toàn cục.

  //Biến drag check xem chuột có đang click lên một object được cho phép drag hay ko
drag = 0

  //Biến move bằng 1 trong suốt quá trình drag, bằng 0 khi nhả nút chuột
move = 0

  //Khi chỉ có 1 object cần drag thì ko cần đặt biến này làm toàn cục, nhưng trong ví dụ này, ta sẽ viết sao cho có thể hoạt động tốt với nhiều obj cần drag
var dragObj;

 //Function đặt các event handler bằng các hàm do chính chúng ta viết. Đây là cáh thứ 2 để xử lý event mà thầy đã nói. Sử dụng cách này, vì, lại như đã nói, một bước chuẩn bị cho sau này drag nhiều obj
function init()
{
window.document.onmousemove = mouseMove;
window.document.onmousedown = mouseDown;
window.document.onmouseup = mouseUp;
window.document.ondragstart = mouseStop;
}
function mouseStop()
{
window.event.returnValue = false;
}

 //Khi chuột rê lên trên một obj nào đó, nó sẽ gửi idName để hàm này gán dragObj bằng obj chuột đang ở trên, ngoài ra drag=1 để cho thấy obj này thuột dạng drag được. Hàm này cần thiết trong trường hợp drag nhiều obj.
function turnOn(idName)
{
dragObj=document.getElementById(idName);
drag=1;
}

 //Khi chuột rời khỏi một obj nào đó mà ko nhấn gì cả, quá thất vọng, obj đó sẽ trả lại giá trị 0 cho drag.
function turnOff()
{
drag=0;
}

 //function này thực hiện khi user nhấn nút chuột. Nếu drag=1 tức là user đã nhấn đúng lên vật drag được, biến clickleft sẽ lưu lại (tọa độ click - tọa độ gốc của obj). Ngoài ra move được set=1 để hàm mouseMove có thể thực hiện được
function mouseDown()
{
if (drag)
{
clickleft = window.event.x - parseInt(dragObj.style.left);
clicktop = window.event.y - parseInt(dragObj.style.top);
dragObj.style.zIndex += 1
move = 1
}
}

 //Khi đang drag, hàm này sẽ liên tục đặt lại tọa độ gốc cho obj, bằng cách lấy tọa độ ngang chuột trừ đi clickleft, set làm style.left, và lấy tọa độ dọc của chuột trù đi clicktop làm style.top
function mouseMove()
{
if (move)
{
dragObj.style.left = window.event.x - clickleft;
dragObj.style.top = window.event.y - clicktop;
}
}

 //Khi người dùng thả nút chuột, move lại được set bằng 0, và dù sự kiện mousemove vẫn liên tục xảy ra thì hàm mouseMove() cũng ko được thực hiện
function mouseUp()
 {
 move = 0
 }

 Thẻ &lt;body>:

 &lt;BODY onLoad="init()" bgcolor="Black">
&lt;DIV ID="dragAble1" onMouseOver="turnOn(dragAble1)" onMouseOut="turnOff()"
STYLE="position:absolute; left:200; top:200; width:90; height:90;">
&lt;span style="position:absolute; left:200; top:200; width:90; height:90;">&lt;img src="http://www.freewebtown.com/hdhome/Draggame/game-images/img2-thumb.jpg" width=90 height=120 alt="" border="0">&lt;/span>
&lt;/DIV>
&lt;/BODY>

 Để tra cứu thêm (tôi khuyên các bạn nên tra cứu thêm vì object window.event có rất nhiều cách sử dụng khác nhau và hữu ích) các bạn có thể xem [trang này.](http://www.quirksmode.org/js/events_properties.html)

 [À, đây, trang cơ bản nhất của drag and drop (giống VD trên) đây.](http://www.freewebtown.com/hdhome/Draggame/draganddrop.html)

**Bình luận (3)**

> **BenNy** · 29/01/2007 12:29
> doi' voi dan pro thi` la` bt nhung wa? that. voi' ga` nhu tao thi thay' wa' hay :)

> **le a** · 29/01/2007 08:31
> hay lắm !! cố lên !! viết thêm đi!

> **Aptech360** · 31/01/2007 10:34
> nice! :)
