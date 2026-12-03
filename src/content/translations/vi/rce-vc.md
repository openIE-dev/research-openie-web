---
title: "RCE-VC: Định Luật Quản Lý Phiên Bản"
deck: "RCE-VC (bản tham chiếu quản lý phiên bản, tách biệt với ngôn ngữ Reality Code Engine) chấp nhận từng thay đổi vào một trạng thái kho lưu trữ chuẩn tắc duy nhất hoặc từ chối kèm lý do được ghi nhận, tách các tệp Rust và Python thành những mục cấp cao nhất phi định danh, đồng thời đọc và ghi lịch sử Git thông thường. Trên kho 100,000 đơn vị chạy trên Apple M5 Max, việc xét duyệt mất 69.7 đến 73.6 micro-giây và 317 đến 365 micro-joule năng lượng rusage nhân theo tiến trình (reported_j; measured_j để trống)."
lang: "vi"
source: "rce-vc"
complete: false
---

<div id="rce-vc-law-of-version-control" class="anchor-alias" aria-hidden="true"></div>
<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Tóm tắt

RCE-VC là một thiết kế quản lý phiên bản kèm bản hiện thực tham chiếu nhỏ gọn bằng Rust. Nhiều tác nhân ghi, dù là con người hay chương trình, cùng gửi các thay đổi hướng tới một trạng thái dùng chung duy nhất. Một phép kiểm tra định danh sẽ xét duyệt chấp nhận kết quả, bằng không thay đổi bị từ chối và lý do từ chối được lưu giữ lại. Người viết vẫn có thể làm việc bình thường trên Git. Bản tham chiếu này không phải là ngôn ngữ Reality Code Engine, nhưng vận dụng chung khung kiến trúc: một `Form`, bước chuyển toàn phần, nhật ký nối chuỗi băm, khóa phi định danh và thang bậc cơ chế đặt mô hình ở bậc cuối cùng.

**Giải thích dễ hiểu**

1. Bất kỳ số lượng người và chương trình nào cũng có thể ghi cùng lúc. Một thay đổi chỉ đi vào lịch sử dùng chung khi phép kiểm tra định danh chấp nhận kết quả. Nếu phép kiểm tra không chấp nhận, thay đổi đó đứng ngoài và lý do được ghi rõ ràng. Danh tính người viết không quyết định việc được nhận hay không.
2. Những thay đổi không chạm vào cùng một thành phần thì không phải xếp hàng chờ nhau. Khi chúng thực sự chồng lấn, một biểu phí viết sẵn từ trước sẽ xếp hạng các kết quả vượt qua phép kiểm tra, và kết quả nào từng được chấp nhận một lần (kể cả cách giải quyết xung đột) sẽ được tái sử dụng. Mô hình chỉ được hỏi đến sau khi các bước rẻ hơn đều thất bại, và câu trả lời của nó vẫn bắt buộc phải vượt qua phép kiểm tra.
3. Bản tham chiếu đọc và ghi lịch sử Git thông thường đồng thời tách các tệp Rust và Python thành những mục cấp cao nhất phi định danh (`rcevc-keys`), nên người lập trình không cần rời bỏ Git. Tại commit `aba99fce` trên Apple M5 Max, xét duyệt một thay đổi trên kho lưu trữ `100,000` đơn vị mất `69.7-73.6 µs` và `317-365 µJ` theo bộ đếm nhân từng tiến trình `ri_energy_nj` (`reported_j`). Các trường `est_uj` trong biên nhận vẫn lấy từ bảng số nguyên khai báo sẵn (`424,153 µJ` trung bình trên cùng tải công việc), và không gắn thiết bị đo đường nguồn phần cứng hay ổ cắm ngoài (`measured_j = None`, `board_metered = false`).
