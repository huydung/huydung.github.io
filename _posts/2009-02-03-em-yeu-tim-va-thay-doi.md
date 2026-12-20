---
layout: post
title: "Em yêu: Tìm và thay đổi"
date: 2009-02-03 05:40:00 +0700
categories: [yahoo360]
tags: [yahoo360]
hdlife_id: y3605207eb
---

***Vài Snippets cho mySQL.***

 1. Để chỉnh sửa dữ liệu, ai cũng biết có thể viết

UPDATE table_name SET col_name = new_value WHERE col_name = old_value

 Nhưng nếu tôi có hàng loạt bài viết trong-đó có nhắc đến tên "Ngọc Hiền", rồi 1 ngày đẹp trời, tôi muốn thay tất cả những lần xuất hiện của cái tên đó trong các bài viết thành, ví dụ, "em yêu" (!), thì làm thế nào?

 UPDATE entries SET body = REPLACE(body, "Ngọc Hiền", "em yêu")

 Ví dụ thực tế hơn là khi bạn đổi số điện thoại/email ... của công ty mình chẳng hạn, và cần cập nhật thông tin đó trong các bài viết.

 2. [Regular Expression](http://www.regular-expressions.info/) mạnh thế nào thì khỏi nói luôn rồi, và [mySQL hỗ trợ cả Regular Expression](http://dev.mysql.com/doc/refman/5.1/en/regexp.html)!

 Quay lại với ví dụ trước, giả sử tôi chỉ UPDATE tên của cô gái trong các bài viết có tag "love" mà thôi:

 UPDATE entries
SET body = REPLACE(body, "Ngọc Hiền", "em yêu")
WHERE id IN (
 __SELECT entry_id
 __FROM tagcloud
 __WHERE tag_id = (
 ____SELECT tag_id
 ____FROM tags
 ____WHERE value = "love"
 __)
)

 Thì bây giờ trong bảng entries sẽ có 2 cụm từ "Ngọc Hiền" và "em yêu" cùng để chỉ một người. Một ngày, tôi muốn tìm tất cả bài viết có nói đến cô gái, và không muốn dùng đến OR hay LIKE, tôi có thể viết:

 SELECT \* FROM entries WHERE body REGEXP `"(Ngọc Hiền)|(em yêu)"` Đây chỉ là 1 ví dụ đơn giản tối đa, nên có thể chưa thể hiện được hết sức mạnh của RegExp. Xem tiếp ví dụ sau

 3. Ví dụ tổng hợp:
 Bạn biết cái vụ đổi số điện thoại điên cuồng của Hà Nội rồi há.
 *"*Nếu số điện thoại cũ bắt đầu bằng
 + 5,6,7,8,9 thì phải thêm số 3 trên đầu số
 + 20,21,22,23,24 thì thêm số 2
 + 25,26,27,28,29 thì thêm số 6
 + 30 thì thêm số 7
 + 40,41,42,43,44 thì thêm số 5
 + 45 thì thêm số 4"

 Giả sử bạn đã có 1 bảng dữ liệu cứ cho là cả nghìn nghìn số điện thoại đi, và dữ liệu đã quy chuẩn theo mẫu là (04) 518 7079, (08) 842 8985..., giờ cần đổi số lại. Chắc chắn đừng có điên mà dùng giao diện admin của phần mềm để đổi từng (cụm) số một.

 Sử dụng mySQL query:
 Trường hợp đầu tiên, trước tiên là chọn ra đúng những số cần tìm
 .... WHERE telephone REGEXP "[(]04[)]:space:[56789]"
 sau đó update chúng:
 UPDATE telephones SET telephone = REPLACE(telephone, "(04) ", "(04) 3")

 Kết quả là:
 UPDATE telephones
SET telephone = REPLACE(telephone, "(04) ", "(04) 3")
WHERE telephone REGEXP "[(]04[)]:space:[56789]"

 Ví dụ thêm 1 nhát với trường hợp 2, các cái còn lại tự nha (nếu thích):
 UPDATE telephones
 SET telephone = REPLACE(telephone, "(04) ", "(04) 2")
 WHERE telephone REGEXP "[(]04[)]:space:2[01234]"
 "

  `----------------------------------------
 1. Khi copy lại bài viết này để sử dụng (nếu có), chú ý đổi tên nhân vật thành bạn gái của mình để tránh những gây ra những sự cố đáng tiếc.
2. title được đặt nhằm mục đích câu view.`
