---
layout: post
title: "Tối ưu hóa bài toán bảng màu."
date: 2007-04-05 05:37:00 +0700
categories: [yahoo360]
tags: [yahoo360]
hdlife_id: y3607725b3
---

Chúng ta cần làm 1 đề bài có câu thứ nhất như sau:

 Tạo trang web với 1 table 8 ô, mỗi ô có màu nền khác nhau. Khi chuột di chuyển lên trên từng ô thì đổi màu nền của ô tương ứng thành đen. khi ra khỏi thì trở về màu cũ. Ở dưới có một hàng do 4 ô gộp lại, trong đó có một con số 0. Mỗi lần click chuột vào ô đó, con số sẽ tăng lên 1.

 **Sau khi đọc đề**,đánh giá sơ qua mức độ khó và quan trọng của tất cả các câu, ta quyết định dành cho phần này 30 phút.
 **Sau khi đọc kĩ câu này**, ta thấy cần nhẩm lại trong đầu hoặc tra cứu lại về các event là onclick và onmouseover. Cách thay đổi nội dung của 1 phần tử (để tăng con số). Cách truy xuất vào các thuộc tính style của một dôi tượng. Okie. Đó là những vấn đề khá cơ bản và ta có thể tự tin vào bản thân, khỏi cần tra cứu lại help.
 **Tối ưu hóa**
 Giờ thử đặt câu hỏi: liệu phải viết mấy hàm cho 8 ô đổi màu?
 8 hàm đổi màu cho từng ô? Cảm ơn, bạn trượt.
 Đặt id là tên màu cho từng ô để sử dụng chính id làm căn cứ khi đổi màu. Ờ, một ý tưởng khá hơn. (Khi thi tớ đã làm thế L-)) Nhưng như vậy cụm onmouseover cũng như onmouseout phải được đặt ở từng ô một, và mỗi ô lại truyền vào 1 tham số riêng, vậy sẽ ra sao nếu ông sếp chơi khăm bắt ta kẻ cái bảng 80 ô?

 Tôi thấy rằng các element kiểu như checkbox hay radio button đều có thể được xử lý như một mảng, vậy **chẳng có lý gì** một element rất có tính thống nhất và cấu trúc như bảng mà lại không thể xử lý bằng mảng. Với suy nghĩ ấy, tớ **thử** tra cứu về table và thấy rằng có thể truy xuất đến một ô bất kì bằng document.getElementById("tableId").cells[x]. Rất hay! Vậy sẽ gọn hẳn nếu ta cũng tống các màu vào một mảng và chỉ việc đồng bộ hai mảng với nhau là xong.

 Ngoài ra, có cách nào để hạn chế việc phải paste đi paste lại những cụm onmouseover hay onmousedown .... rồi sửa hàng loạt tham số truyền vào hay không? Giá mà khi xảy ra một sự kiện ta có thể truy xuất ngay tới đối tượng xảy ra sự kiện ấy thì tốt quá? Hi vọng là có thể, lại tra trong Dreamweaver, ta thấy hai thuộc tính của event có thể được sử dụng tốt là event.type và event.srcElement. Tốt rồi, vũ khí đã sẵn sàng.

 Và thế là, **nhờ có sự bình tĩnh ngồi suy nghĩ kĩ càng trước khi làm, thay vì viết những đoạn code dài dằng dặc và sửa đi sửa lại những tham số một cách nhàm chán, thay vì mỗi khi có một thay đổi nhỏ lại làm cả đoạn code loạn lên**, ta có một đoạn mã js hết sức gọn như sắp tới đây. Tuy nhiên
 Bạn có thể ko thấy hết được sự ưu việt khi sử dụng phương pháp này với bài toán 8 ô màu, vì vậy tớ [demo bằng bài toán 25 ô màu, đổi màu với onmouseover và onmouseout, thay màu nền trang với khi double click, tăng số khi click](http://www.freewebtown.com/hdnormallife/TableOfColor.html). (mở bằng IE)

 &lt;script language="javascript" type="text/javascript">
//Trước tiên, định nghĩa ra mảng màu, bạn hãy chú ý cách trình bày!
var colorArr = new Array('FFFFFF', '99FF66', 'FFCC66', 'CCCC33', '33CCCC',
 'CC9966', 'FF6633', 'FF3399', 'FF3300', '3366FF',
 'CC0066', '993333', '663300', 'FFFFCC', '99FF33',
 'FFCC33', '99CCCC', 'CC99FF', '00CC33', 'FF6600',
 '0099CC', 'FFFF99', '66FFCC', 'CCCCFF', 'FF99FF',
 '00CCCC', '9999FF', 'FF33FF', '9966FF', '33FF66');
//function hiện bảng được gọi khi onload
 function viewTable()
 {x=0;
 obj=document.getElementById("TableOfColor");
 for(x=0; x<25; x++)
 {obj.cells[x].innerHTML=0;
 obj.cells[x].style.backgroundColor=colorArr[x];
 }
 }

//function xử lý sự kiện
 function getEvent()
 { //xác định ô xảy ra sự kiện
 obj=event.srcElement;
 //xác định ID của ô xảy ra sự kiện, đặt Id khéo léo sao cho trùng với index trong mảng table
 objId=parseInt(event.srcElement.id);
 //Gọi hàm hoặc ra lệnh tương ứng với các sự kiện khác nhau
 if ( event.type=="mouseover" || event.type=="mouseout" )
 {changeColor(obj, objId);
 }
 else if(event.type=="dblclick")
 {window.document.bgColor=colorArr[objId];
 }
 else if(event.type=="mousedown")
 {//Lấy số hiện thời, cộng 1, chuyển thành xâu, hiện
 curr=parseInt(obj.innerHTML)+1;
 obj.innerHTML=curr.toString();
 }
 }

//function thay đổi màu. Do ô colspan dưới cùng có id là "result" ko phải số nên phải đặt lệnh if
 function changeColor(obj, index)
 {if ( ! isNaN(index) )
 { //Hiện mã màu của ô đang trỏ lên ở ô result
 document.getElementById("result").innerHTML=colorArr[index];
 if ( obj.style.backgroundColor=='black' )
 {obj.style.backgroundColor=colorArr[index];
 }
 else
 {obj.style.backgroundColor='black';
 }
 }
 }

&lt;/script>

  Ngắn gọn, phải không?
 **Phần HTML cũng rất sung sướng. Bạn chỉ việc tạo bảng:**

 &lt;body onload="viewTable()" bgcolor="#666666">
&lt;table style="color:#FFFFFF" id="TableOfColor"
width="400" height="500" border="1" cellspacing="0" cellpadding="0"
onmouseover="getEvent()" ondblclick="getEvent()" onmousedown="getEvent()">

 và ở các ô &lt;td> hoàn toàn không cần ondblclick hay onmouseover gì nữa!
 Tuy vẫn phải đặt 25 onmouseout nhưng công việc cũng được giảm nhẹ bởi nó chỉ là onmouseout="getEvent()", hoàn toàn ko có tham số, paste rất nhanh:

 &lt;tr>
 &lt;td id="0" width="80" height="80" valign="middle" align="center"
 onmouseout="getEvent()">&nbsp;&lt;/td>
 &lt;td id="1" width="80" height="80" valign="middle" align="center"
 onmouseout="getEvent()">&nbsp;&lt;/td>
 &lt;td id="2" width="80" height="80" valign="middle" align="center"
 onmouseout="getEvent()">&nbsp;&lt;/td>
 &lt;td id="3" width="80" height="80" valign="middle" align="center"
 onmouseout="getEvent()">&nbsp;&lt;/td>
 &lt;td id="4" width="80" height="80" valign="middle" align="center"
 onmouseout="getEvent()">&nbsp;&lt;/td>
 &lt;/tr>

 cứ thế mà paste thôi, thay mỗi cái id là xong.

 Sau khi làm xong cách này, tôi không đủ can đảm làm cách dài để bạn so sánh nữa. Bạn hãy cố gắng tưởng tượng.
 **Lưu ý là nếu ko muốn vất vả suy nghĩ, cứ làm theo bất cứ cách nào bạn thích. Miễn là đạt được yêu cầu, bạn sẽ có điểm. Nhưng để nhắm đến con số 100, bạn phải chứng tỏ rằng mình có động não, vậy thôi.**

 Hãy đọc kĩ sau đó tự làm bài 8 ô, hi vọng bạn còn có thể rút ra những cách hay hơn nữa.

 Bài sau tôi sẽ trình bày tiếp về cách tối ưu hóa xử lý form của tôi, tất nhiên vẫn hạn chế trong khuôn khổ chương trình học.
 (Hiện tại thì form trên các trang web lớn nước ngoài hay được kết hợp ajax và có cách xử lý rất phê )

**Bình luận (1)**

> **[broken]** · 05/04/2007 05:38
> 360 làm mất cấu trúc của source, muốn đọc dễ hơn các bạn view source của trang demo.
