---
layout: post
title: "[jQuery Plugin] Image Menu"
date: 2008-06-03 12:00:00 +0700
categories: [yahoo360]
tags: [yahoo360]
hdlife_id: y3606383c4
---

[Thiết kế Menu này](http://phatfusion.net/imagemenu) rất tuyệt vời và có khả năng ứng dụng cao, đúng không? Chắc chắn rồi. Ngay khi tìm thấy nó là đã mê. Xem kỹ ra thì nó là 1 plugin của Mootools, 1 framework javascript đang khá nổi.
 Mặc dù thích dùng jQuery cho các hiệu ứng hơn, nhưng để testing, và play 1 chút thì mootools cũng không sao.
 Vấn đề nảy sinh khi áp dụng nó vào 1 product thực: firebug báo lỗi tung tóe. Nhận ra đó là do jQuery và Mootools có 1 chút không tương thích do đặt trùng tên $ cho các đối tượng của cả 2 bên. Search google 1 chút, thấy ngay có cách để jQuery có thể hoạt động tốt cùng Mootools.

 Tuy nhiên rất khó chịu, vì Mootools chơi vậy là không có đẹp. Ra đời sau, đáng lẽ không nên để xảy ra tình trạng như thế. Mất gì nhau 1 cái tên hàm. Và dường như bên lead project Mootools cũng cố tình, bởi khi người dùng than phiền, jQuery lập tức nỗ lực đưa ra các giải pháp để xử lý vấn đề vốn-không-phải-do-mình-gây-ra. Còn Mootools thì im lặng. Và trong forum của họ có 1 đồng chí phát biểu "Ông thử chỉ ra xem có cái gì jQuery làm được mà Mootools không làm được không? Tôi không thấy bất cứ lý do gì để dùng 2 framework 1 lúc. Tôi thì tôi chọn Mootools.". À vầng, đấy là lựa chọn của bác. Em khác. Em thích triết lý của jQuery. Sáng tạo. Quan trọng là sáng tạo. Và thực sự khác biệt.

 Thế cho nên là em dành trọn cả ngày hôm qua để code 1 plugin cho jQuery.

 Mấy ghi chú:

* Nếu xem code sẽ thấy 2 điểm: 1 là đôi chỗ mang sử dụng raw javascript chứ không dùng hàm hỗ trợ của jQuery, điều đó cần thiết để làm hiệu ứng mượt mà hơn. 2 là, code khá khác so với imagemenu của phatfusion (không phải tại em giỏi, mà tại em thực sự là vẫn chưa hiểu lắm code của phatfusion, cũng định để sau mới tìm hiểu kỹ, vì muốn tự làm cái plugin này).
* Các thẻ &lt;ul> và &lt;li> có để class là "rollable", đấy là vì trong khi làm project thực mà trong thẻ a có chứa các thẻ &lt;ul> và &lt;li> khác thì việc sử dụng css descendant selector bình thường sẽ bị conflict, nếu sử dụng child selector thì hoàn toàn ok với các trình duyệt theo standard nhưng sẽ trục trặc với IE6. Ở đây để chắc chắn nhất thì giải pháp tạm thời của em là thêm vào 1 class.
* Đây là em bốc thẳng code từ 1 site chưa hoàn chỉnh em đang làm dở nên mọi người có thể nó hình ảnh hơi tối tăm xấu xí tí. Thông cảm, em hơi vội 😛
* Cuối cùng, khi đưa chuột ra ngoài menu, sẽ thấy các menu bụp phát về ngay trạng thái mặc định rất là đột ngột. Ấy là em thích thế. Nghịch mà 😂

 Aniwei, đây mới chỉ là phiên bản alpha. Em cũng chưa có thời gian chọn ảnh, làm demo hẳn hoi và viết document cho hoàn chỉnh nữa. Khi nào em thực sự ưng ý thì sẽ post lên trang plugin của jQuery sau.

 Chúc vui.

 Đây là code để tiện review trước:

 ![](/assets/img/posts/hdlife/2026-12-20-19f08b24.jpg)
  **Live demo here: <http://huydung.freeweb7.com/demos/imagemenu/>
 Download demo here**: [1demoimagemenu.rar](http://files.myopera.com/dungnh/blog/1demoimagemenu.rar)
  **Alternative post**: [my opera blog](http://my.opera.com/dungnh/blog/jquery-plugin-image-menu)

**Bình luận (3)**

> **hiennguyenngoc** · 06/06/2008 10:48
> em đọc rồi, hiểu hết.... các chữ :D. Kiểu như đoc Tiếng Anh trình còi ý! Như kiểu nghe anh present cả 2 tiếng ý! :)
> 
> CỐ LÊN, anh nhỉ? >:D<

> **hiennguyenngoc** · 16/06/2008 12:02
> em thik cái kiểu trỏ chuột vào nó hiện các ảnh lên! Em chả hiểu gì lắm nhg mà thấy thik mỗi cái đấy! :D

> **►NO◄** · 25/06/2008 09:10
> menu này tính ứng dụng cũng cao, customize thành menu với đủ parent,child, thêm tí nữa thành slideshow ảnh khá đẹp.
> thanks 4 this post.
> @hiennguyenngoc: tớ chào bạn Hiền :D
