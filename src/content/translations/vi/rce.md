---
title: "Reality Code Engine: Một Form Không Thất Thoát cho Lập Trình Bản Địa, Đã Kiểm Chứng và Tiết Kiệm Năng Lượng"
deck: "Một hệ thống lập trình trong đó chương trình được viết một lần duy nhất dưới dạng máy trạng thái và mã bằng các ngôn ngữ khác được sinh ra từ đó: bản đặc tả, bộ kiểm tra tham chiếu và các bộ phát mã, các chứng minh Lean cùng những phép đo đã đăng ký về chiều của chương trình, với giao thức và tiêu chí bác bỏ được ấn định trước."
lang: "vi"
source: "rce"
complete: false
---

<div id="the-reality-code-engine-one-lossless-form-for-native-verified-low-energy-programming" class="anchor-alias" aria-hidden="true"></div>
<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Tóm tắt

Bài báo này mô tả Reality Code Engine (RCE), một hệ thống trong đó một chương trình được viết một lần duy nhất dưới dạng máy trạng thái, gọi là Form, và mã nguồn bằng các ngôn ngữ khác được sinh ra từ đó. Bài báo trình bày đặc tả thành văn của ngôn ngữ, bộ kiểm tra tham chiếu hiện thực hóa đặc tả đó và phát sinh mã Rust, Python, JavaScript cùng Scala, các chứng minh trong Lean cho những định lý của hệ thống, các phép đo đã đăng ký về số chiều của chương trình, và thiết kế của bộ máy tìm kiếm, kiểm tra và tái sử dụng lời giải. Bài báo cũng nêu rõ cách thức mà các nhận định có thể bị chứng minh là sai cùng giao thức cho những phép đo vẫn còn chờ thực hiện.

**Giải thích dễ hiểu**

1. Một chương trình chỉ cần viết một lần ở một dạng thức chuẩn xác duy nhất, và máy tính sẽ tạo ra cùng chương trình đó bằng nhiều ngôn ngữ lập trình khác nhau từ dạng thức ấy.
2. Mọi điều chương trình có thể thực hiện đều được khai báo trong dạng thức của nó, và ngôn ngữ bắt buộc mọi đầu vào phải có một kết cục được khai báo tường minh, tức là một bước chuyển tiếp hoặc một bước giữ nguyên có ghi nhật ký để bảo toàn trạng thái như cũ, thay vì một hành vi bất định chỉ được phát hiện và vá lỗi về sau.
3. Trong thiết kế của bộ máy, một bản sửa lỗi vượt qua các phép kiểm tra sẽ được lưu lại và tái sử dụng, sao cho cùng một bài toán không làm tiêu tốn thời gian hay năng lượng đến lần thứ hai.
