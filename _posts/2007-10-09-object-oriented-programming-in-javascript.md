---
layout: post
title: "Object Oriented Programming in Javascript"
date: 2007-10-09 01:45:00 +0700
categories: [yahoo360]
tags: [yahoo360]
hdlife_id: y360762f7a
---

[>>>bài viết dễ đọc hơn<<<](http://www.mediafire.com/?aiwjjywrysj)
[>>>mã nguồn ví dụ<<<](http://www.mediafire.com/?ewdjmtz5dzc)

Lập trình hướng đối tượng với Javascript.

**Lời mở đầu**
Javascript (JS) là một ngôn ngữ script đã quá nổi tiếng và có thể được bắt gặp gần như ở bất cứ nơi đâu trên thế giới web. Một đặc điểm nổi bật không biết là hay hay dở của JS đó là có rất nhiều người sử dụng JS hoàn toàn không phải là lập trình viên chuyên nghiệp. Điều đó thể hiện tính dễ học, dễ dùng của JS nhưng cũng gây ra nhiều lầm tưởng không đáng có về khả năng thực sự của JS.
Theo quan điểm của tôi, JS chính là một trong những ngôn ngữ lập trình ấn tượng nhất, đóng vai trò quan trọng nhất trong tương lai. Bởi trong tương lai gần [tính bằng năm], thế hệ Rich Internet Application (RIA) sẽ phát triển chín muồi, những nền tảng cho phép một ứng dụng web làm việc offline như Adobe AIR hay Google Gears sẽ ngày càng hoàn thiện, và khi đó, những nhà lập trình với kĩ năng cao cấp về JS hoàn toàn có thể viết được những phần mềm chạy trên cả nền web và nền desktop. Hiện nay đã có một số ứng dụng dạng này, như Remember the milk, Oron chẳng hạn. Nếu tầm nhìn của bạn với JS chỉ là những hiệu ứng trang trí màu mè, động đậy, là form valiadation, bạn đã đánh giá JS quá thấp.

Để tìm hiểu thêm về JS, hãy ghé qua trang crockford.com, với giao diện hết sức đơn giản [có thể nói là xấu], nhưng những kiến thức thì tuyệt vời, được chia sẻ bởi Douglas Crockford, kiến trúc sư trưởng Javascript của Yahoo! và là một trong những nhân vật uy tín nhất hiện nay về Javascript.

Còn trong loạt bài viết này, tôi xin tập trung vào chủ đề: Lập trình hướng đối tượng trong Javascript.

§  ***Object Oriented Programming (OOP), tại sao?***

Mời bạn search, nếu bạn cần một danh sách đầy đủ những lí do tại sao nên học và sử dụng OOP. Một cách ngắn gọn, lập trình OOP giúp mã nguồn của chúng ta có thể tái sử dụng, dễ dàng quản lý, cung cấp khả năng kế thừa, tạo ra sự thống nhất trong toàn bộ ứng dụng, dễ dàng tái hiện toàn bộ các cấu trúc logic của bài toán…..

§ ***Tôi không thấy từ khóa class trong JS!***

Nếu bạn đã quá quen thuộc với Java hay C#, bạn sẽ cảm thấy JS không có cái vẻ gì là hướng đối tượng cả. Ở JS có class không? Không. JS là một ngôn ngữ không sử dụng class (class-free). Ô, nhảm! Không có class thì sao có thể gọi là hướng đối tượng?
Quả thực Class là nền tảng của phong cách kế thừa cổ điển (classical inhertitance) trong các ngôn ngữ lập trình hướng đối tượng thuần túy nổi tiếng nhất hiện nay. Tuy nhiên JS cung cấp 1 phương thức kế thừa mềm dẻo hơn, linh hoạt hơn, và do vậy, mạnh mẽ hơn nhiều: kế thừa theo nguyên mẫu (prototype inheritance).

§ ***Okie, không cần class, vậy còn các Objects?***

Đương nhiên phải có! Một Object chứa các thuộc tính và phương thức, và có thể được tạo ra, được sử dụng lại không hạn chế. Có hai cách để tạo Object trong JS. Ví dụ, với 1 Object là Person, chúng ta lấy tạm
Các thuộc tính:
name – Tên tuổi.
height – Chiều cao.
sex – Giới tính.
DOB – Ngày sinh.
DOA – Chết hay chưa.
account – tài khoản.
….
Các phương thức:
eat – ăn uống.
flirt – tán tỉnh.
work – làm việc.
….
Okie, chúng ta sẽ khởi tạo 2 con người đầu tiên cho thế giới, theo 2 cách khác nhau để tạo ra 1 Object trong JS.

Tạo ra Adam bằng từ khóa Object.

 Adam = new Object();
 //properties
 Adam.name = 'Adam';
 Adam.height = 165;
 Adam.sex = true;
 Adam.DOB = Date.parse('06/14/1987');
 Adam.DOA = false;
 Adam.account = 0;
 //methods
 Adam.eat = function(){
 alert(this.name + ' is eating');
 }
 Adam.flirt = function(woman){
 alert(this.name + ' is flirting '+woman.name);
 }
 Adam.work = function(){
 alert(this.name + ' is working.');
 this.account += 100;
 }

Tạo ra Eva bằng cách sử dụng cặp {}.

 Eva = {
 //properties
 name: 'Eva'
 ,height: 158
 ,sex: false
 ,DOB: Date.parse('07/10/1990')
 ,DOA: false
 ,account: 0
 //method
 ,eat: function(){
 alert(this.name + ' is eating');
 }
 ,flirt: function(man){
 alert(this.name + ' is flirting '+man.name);
 }
 ,work: function(){
 alert(this.name + ' is working.');
 Eva.account += 90;
 }
 };

Mỗi cách làm đều có chỗ đứng riêng của mình. Về mặt cá nhân, tôi thích cách thứ hai hơn, vì sự gọn nhẹ của nó. Một điểm cần lưu ý là cách tôi sử dụng dấu phẩy ở phía trước các tên thuộc tính và phương thức (leading comma). Bởi, với trình duyệt của Mozilla thì không sao, nhưng với IE, việc có một dấu phẩy thừa phía sau tên thuộc tính, phương thức cuối cùng, kiểu như:
obj = {
 a: ‘a’,
 b: ‘b’,
 //c: ‘c’
}
sẽ gây ra lỗi. Mà lỗi này rất dễ gặp, trong quá trình bạn chỉnh sửa code và xóa, hoặc comment 1 đoạn code lại chẳng hạn. Như trong ví dụ trên, ban đầu code không gây lỗi. Trong quá trình debug, ta đưa thuộc tính c vào sau dấu comment, và rồi lại nảy sinh 1 lỗi mới mà nếu không để ý, bạn có thể mất hàng giờ để gỡ. Sử dụng leading comma sẽ giúp chúng ta tránh được lỗi này. Tất nhiên, đó chỉ là coding style mang tính cá nhân, mà tôi học hỏi từ Saki.

Bây giờ bạn có thể sử dụng 2 objects trên

 Adam.eat(); //will alert “Adam is eating”

 Adam.work(); // will alert “Adam is working”

 alert('Adam\'s account: '+Adam.account); //will alert “Adam's account: 100”

 alert('Eva\'s height: '+Eva.height); //will alert “Eva's height: 158”

 Eva.flirt(Adam); //will alert “Eva is flirting Adam”

 board.beforeContinue();

§ ***Chẳng lẽ mỗi lần tạo Object tôi lại phải khai báo đủ thông số thế sao? Có hàm khởi tạo (constructor) hay không?***

Trong thế giới lập trình hướng đối tượng, cách khởi tạo object như trên là vô cùng dở với đa số trường hợp. Chúng ta cần có một “kiểu” nào đó để có thể dùng đi dùng lại và mỗi Object chỉ cần khai báo thêm một vài thông số riêng của mình mà thôi. Hẳn bạn lại đang cảm thấy nhớ class. Hãy kiên nhẫn, Bạn sắp gặp 1 cô nàng xinh đẹp và đáng yêu hơn class nhiều.
Một hàm khởi tạo (constructer) trong JS có vẻ ngoài rất giống với 1 function bình thường. Sau này để sử dụng hàm khởi tạo, chúng ta cần đến từ khóa new. Chắc chắn bạn đã biết đến từ khóa này rồi, nếu thường tạo ra 1 mảng như sau: arr = new Array(10);
Nào, chúng ta sẽ viết 1 hàm khởi tạo cho Person.

 function Person(name, sex, height, DOB) {
 //do not remove the keyword “this”. Otherwise, you’ll got a normal function
 this.name = name;
 this.sex = sex;
 this.height = height;
 this.DOB = Date.parse(DOB);
 this.account = 0;
 this.eat = function(){
 alert(this.name + ' is eating');
 board.write(this.name + ' is eating');
 }
 this.flirt = function(p){
 if(p.sex != this.sex){ //check the sex of the person to be flirted
 alert(this.name + ' is flirting '+p.name);
 }else{
 alert(this.name + ' can\'t flirt '+p.name+' \'cause they have the same sex.');
 }
 }
 this.work = function(){
 alert(this.name + ' is working.');
 this.sex ? this.account +=100 : this.account += 90;
 }
 }
Bây giờ, để tạo Adam và Eva, chúng ta chỉ cần viết:

Adam = new Person(‘Adam’, true, 165, ‘06/14/1987’);
Eva = new Person(‘Eva’, false, 158, ‘07/10/1990’);

Và cứ như vây!

Dễ chịu hơn nhiều, phải không?

§  ***Okie, tôi đã có thể tạo nhiều object đồng dạng, nhưng có sự kế thừa và phát triển không?***

Yep. Và thậm chí mạnh hơn ở các ngôn ngữ lập trình hướng đối tượng truyền thống. Ví dụ bạn có một class và từ đó tạo ra một số Object. Giờ bạn muốn thay đổi class đó, thêm vào vài method, sửa lại vài method. Cách giải quyết? Viết thêm 1 class mới! Còn với JS, từ khóa prototype có thể được dùng để thay đổi các constructors trong quá trình runtime, và có hiệu lực ngay lập tức với những Object khác được tạo ra sau đó. Trong ví dụ này, sau khi gọi

 Person.prototype.flirt = function(p){
 if(p.sex != this.sex){
 alert('I\'m flirting '+p.name);
 }else{
 alert('I\'m still flirting '+p.name+' althought we\'ve the same sex!!!');
 }
 }
thì kể từ đó về sau, các Object được tạo ra từ nguyên mẫu của Person sẽ có khả năng flirt với bất kỳ ai bất kể giới tính. Nhưng Eva (và những Object đã tồn tại khác) thì không bị ảnh hưởng (thật thiệt thòi!). Bởi cô ta được tạo ra trước khi câu lệnh phía trên được thực thi.

[Nếu muốn thay đổi cho và chỉ cho Adam, ta viêt Adam.flirt = …. , và chỉ như vậy là okie!]

Mô hình kế thừa này mở ra cho ta 1 khả năng vô giới hạn, thậm chí có thể tác động được lên cả những Object được cung cấp sẵn của Javascript, như String hay Array chẳng hạn.
Ví dụ ta muốn có một phương thức inArray(value) cho Array sao cho khi gửi vào 1 giá trị, chúng ta có thể check xem có phần tử nào trong mảng chứa giá trị đó hay không. Đây rõ ràng là một phương thức rất hữu dụng. Việc này có thể thực hiện được như sau:

Array.prototype.inArray = function (value){
 var i;
 for (i=0; i < this.length; i++) {
 if (this[i] === value) {
 return true;
 }
 }
 return false;
};

(Việc sử dụng === thay cho == là một mẹo nho nhỏ giúp code của bạn chạy nhanh hơn)

Sau đó, ta có thể sử dụng inArray() giống như mọi phương thức vốn có khác của Array. Viết đoạn code này phía-dưới đoạn lệnh trên và bạn sẽ thấy nó chạy mượt mà:

 arr = new Array(5);
 arr[0] = 1;
 arr[1] = '3';
 arr[2] = true;
 arr[3] = new Date();
 arr[4] = 1.5;
 var test = new Array(1, 3, true, 1.5, 1.50);
 for(i=0; i&lt;arr.length; i++){
 if( arr.inArray(test[i]) ){
 alert(test[i] + ' is in the arr, at the index of '+i)
 }
 }

§ ***Bây giờ thì tôi đã thấy được các đối tượng và mô hình thừa kế theo nguyên mẫu của Javascript. Nhưng nếu tôi vẫn chưa sẵn sàng, và muốn một mô hình thừa kế quen thuộc hơn thì sao? Hoặc những bài viết nâng cao hơn nữa?***

Ok. Bạn có thể và cần thiết nghiên cứu trang web mà tôi đã giới thiệu ở ngay lời mở đầu. Ngoài ra có thể đắm chìm trong http://developer.yahoo.com/yui/theater/ để xem những video clip bổ ích về lập trình giao diện và tương tác người dùng trên nền web. Những clip đầu tiên mà bạn cần nhào vào chắc chắn là bộ 3 clips buổi thuyết trình của Douglas Crockford có tên “Advanced Javascript”.

§ ***Yep, tôi đã check và rất ấn tượng với những kiến thức thú vị đó. Nhưng tôi muốn có một ví dụ thực tế và hữu ích hơn?***

Rất chính đáng. Hãy chờ bài viết sau! Hiện tại, bạn có thể nghịch ví dụ về Person kể trên cái đã.

Xin hãy để link tới bài viết này
nếu bạn muốn sử dụng lại tất cả
hoặc 1 phần nội dung.
Cảm ơn

**Bình luận (7)**

> **hoatle** · 09/10/2007 02:23
> Ừa, 2 ngày 1 cái giới thiệu về OOP với JavaScript. Ông viết dễ hiểu, gọn, phát huy nữa nhé, tui đợi những bài viết sau của ông đấy :D.Quả thực khả năng của JavaScript thật diệu kì, chỉ ngay 1 vài năm nữa thôi sẽ là kỷ nguyên của webtop, của JavaScript.

> **hoatle** · 09/10/2007 09:17
> Hum qua xem qua, hum nay đọc kỹ và thấy 1 số chỗ cần hỏi đây.
> board.beforeContinue(); và board.write(this.name + ' is eating'); là ký gì vậy, board có phải là Object gì đâu mà lại có mặt ở đây? Trong 1 bài viết như này có các ví dụ code thì ông nên đặt tên là ví dụ mấy để người ta còn chỉ ra dòng code ở ví dụ nào thì tìm mới dễ chứ, phải không? Ví dụ như 2 cái dòng code kia tui không nói rõ ra được tìm cũng khó phải không? Àh, cái variable Scope trong JS cũng khác với các OOP language khác, ông viết bài về cái đó đê..

> **[broken]** · 09/10/2007 09:24
> chính xác! trong file ví dụ tôi viết thêm cái board để ghi log, khi paste ra đây quên mất! Ông down file html về chạy thử là hiểu.
> 
> Còn về cái scope, nó đúng là 1 vấn đề thú vị. Nhưng có lẽ ông cũng hiểu nó rùi đúng ko ;)

> **hoatle** · 09/10/2007 10:05
> Ùa, thấy cái infoboard đó rồi :D. Àh, cái nì nữa: for(i=0; i

> **hiennguyenngoc** · 09/10/2007 10:52
> doc chang hieu may nhg ma cung co bon chen comment cho ra ve hieu biet ty! ;))
> The luc nao dung cai nay lap cho ban cai chuong trinh tinh du tru trong kho cai nha'! pascal thi ban cung lam dc nhg ma k biet lam may cai do thi! (nghe oai the ko biet!) :D

> **[broken]** · 10/10/2007 12:49
> to hoat: chính xác đấy! có 1 người đọc như ông thiệt khoái! Sáng nay nhìn lại code thấy ngay hôm qua viết lúc đáng buồn ngủ nên nhầm, nhưng lười chưa sửa.
> Mà chắc chả sửa nữa đâu, bọn 360 này sửa bài chuối lắm. Có cái comment của ông là ngon rồi :P

> **hoatle** · 10/10/2007 08:21
> Về phần prototype ấy, trong class Person ông đã có method flirt, đến khi thêm Person.prototype.flirt = function(){} thì not work với cái method mới này vì nó không có overiding -> vẫn chỉ work với cái flirt đầu. Nếu class Person chưa có method này thì nó mới được thêm vào, cụ tỉ là comment cái block this.flirt = … trên class Person thì cái method thêm vào mới work :( . Còn Object thì không dùng được Prototype, ví như trên Adam.prototype.flirt -> không được. Mà nó chỉ work khi dùng Adam.flirt =….
