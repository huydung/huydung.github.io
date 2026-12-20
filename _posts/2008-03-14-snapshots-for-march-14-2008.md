---
layout: post
title: "Snapshots for March 14, 2008"
date: 2008-03-14 12:17:00 +0700
categories: [yahoo360]
tags: [yahoo360]
hdlife_id: y3605b5c0e
---

Hồi trước có đọc trên mạng "No wonder web developing is hard", vì sao vậy, vì sự khác nhau đến ghê giữa các trình duyệt.

 Sử dụng Opera để cài cắm các module và code php (1 ít) vì trình duyệt này siêu nhanh. (phải tội hiển thị xấu mù)
 Dùng Firefox + Firebug để chỉnh CSS và javascript.
 Không thèm sờ đến IE.

  [Kết quả (hiện tại)](http://demo.atv.vn/aptechmedia/news):

 Ý đồ: icon cạnh link, khi chuột lên trên thì chữ xa icon 1 chút.

**Opera 9.5b:**

 Uh wow, được.
 ![](/assets/img/posts/hdlife/2026-12-20-7b84f3e2.jpg)

  **Firefox 2.0.0.12**:
 Hơ hơ, là icon dịch chứ ko phải chữ dịch. Thôi, tạm, tính tương đối của chuyển động 😂
 ![](/assets/img/posts/hdlife/2026-12-20-978d5e11.jpg)

  **IE6:**

 Bó tay rồi 😐
 ![](/assets/img/posts/hdlife/2026-12-20-5f390c78.jpg)

 Đấy là còn nhẹ, hiện tại cứ vào trang nào nhúng video bằng IE là nó ngưng load luôn 😤

 Em đi sửa.

 [Updated: Fixed!!!!](http://demo.atv.vn/aptechmedia)

 Vấn đề: Ví dụ bạn có cấu trúc html như sau:
 &lt;div class="wrapper">
 &lt;div id="div1">
 &lt;a href="http://my.opera.com/dungh">
 &lt;/a>
 <!--some more content-->
 &lt;/div>
 &lt;div id="div2">
 &lt;a href="http://my.opera.com/dungh">
 &lt;/a>
 <!--some more content-->
 &lt;/div>
 <!--some more divs-->
 &lt;/div>

 Để quy định style cho các thẻ &lt;a> nói trên, với FF và Opera bạn có thể sử dụng selector như sau:
 .wrapper a{
 }
 .wrapper a:hover{
 }
 Tuy nhiên với IE, không hiểu. **Phải** viết lại thành 6 lần:
 #div1 a{ }
 #div2 a:hover{ } .......

 Vì vậy khi không cần thiết thì nên gắn id vào luôn thẻ a. Khi đó .wrapper a{} sẽ vẫn hoạt động tốt và vẫn có các selector riêng cho các thẻ a để gắn icon vào.

 Một bài học nữa.

**Bình luận (1)**

> **Thằng Béo** · 16/03/2008 03:10
> Khong hiểu ý của bạn khi nói phải làm 6 lần đối với IE lắm. Mình ko gặp phải trường hợp đó bao giờ. Có khi nào cách bạn quy định style chưa chắc chắn ko?
> 
> Mình là người làm code HTML & CSS của style aptech.vn , có gì thì cùng trao đổi nhé :)
