---
title: "Khoảng Trống Giữa Điều Khả Thi và Điều Đã Triển Khai: Mô Hình Nhịp Độ của Trí Tuệ Máy Tính và Hàm Cưỡng Bức của Công Cụ Tự Động Hóa"
deck: "Các phương pháp làm giảm chi phí trí tuệ máy tính thường xuất hiện công khai hàng năm trời trước khi phần lớn sản phẩm đưa vào sử dụng. Bài viết này đo lường khoảng trống đó từ các nguồn có ghi ngày tháng, mô hình hóa cách lịch trình báo cáo tài chính và gọi vốn ấn định một phần khoảng trống, kiểm định bao nhiêu phần chi tiêu hạ tầng là vòng khép kín, mô hình hóa chi phí một tác vụ và nêu rõ dữ liệu nào sẽ bác bỏ mô hình."
lang: "vi"
source: "latency"
complete: false
---

<div id="the-gap-between-possible-and-deployed-a-cadence-model-of-computer-intelligence-and-the-forcing-function-of-automation-tools" class="anchor-alias" aria-hidden="true"></div>
<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Tóm tắt

Các phương pháp mới giúp vận hành trí tuệ máy tính với chi phí thấp hơn thường được công bố rộng rãi rồi mới đi vào phần lớn sản phẩm sau một độ trễ nhất định. Bài viết này định nghĩa độ trễ đó như một đại lượng đo lường được, tách nó thành ba thành phần kỹ thuật, lịch biểu và động lực kinh tế, đồng thời mô hình hóa cách một công cụ làm giảm chi phí tự động hóa thay đổi thứ mà bên bán có thể tính phí sinh lời. Tiếp đó, bài viết đặt độ trễ này vào bối cảnh đợt mở rộng hạ tầng hiện nay: trình bày những gì hồ sơ công bố đại chúng ghi nhận về dòng tiền luân chuyển giữa các phòng thí nghiệm AI, nhà cung cấp đám mây và hãng sản xuất chip, phát biểu phép kiểm định tách biệt vòng tuần hoàn khép kín khỏi nhu cầu bên ngoài, xây dựng mô hình chi phí tính bằng đô la và joule trên mỗi tác vụ, so sánh các phương pháp phần mềm mở và phần cứng thay thế với chồng công nghệ đương nhiệm, và lập bản đồ nơi năng lực, tính toán cùng nguồn điện tọa lạc. Các mệnh đề được chứng minh giải tích thủ công, và mỗi tiên đoán đều nêu đích danh dữ liệu nào sẽ bác bỏ nó.

**Giải thích dễ hiểu**

1. Các phương pháp mở giúp làm rẻ trí tuệ máy tính có thể đạt cùng kết quả trên những cỗ máy cũ hơn và rẻ hơn, đồng thời khoảng thời gian chờ từ lúc công bố phương pháp đến lúc xuất xưởng sản phẩm ở một số phương pháp ngắn hơn hẳn các phương pháp khác.
2. Phần lớn chi phí của một tác vụ nằm ở giá thành máy móc chứ không phải tiền điện, và mức giá người dùng trả đã giảm nhanh hơn nhiều so với chi phí phần cứng. Dòng tiền đứng sau các cỗ máy bao gồm những vòng luân chuyển giữa một vài phòng thí nghiệm, đám mây và hãng chip được hồ sơ tài chính ghi nhận, nhưng cũng bao gồm tiền mặt từ các mảng kinh doanh khác và từ khách hàng nằm ngoài các vòng đó. Mục 10 trong bản gốc tiếng Anh ([`/papers/latency/`](/papers/latency/)) đưa ra một phép kiểm định tách bạch hai nguồn này bằng dữ liệu.
3. Một phần thời gian chờ bắt nguồn từ lịch biểu doanh nghiệp, bởi các công ty ra quyết định theo từng quý và từng năm. Khi một công cụ làm cho công việc trở nên đủ rẻ, việc trì hoãn không còn mang lại lợi ích cho bên bán, và thứ duy nhất còn có thể tính phí là chi phí chuyển đổi nhà cung cấp chứ không phải chi phí tính toán.
