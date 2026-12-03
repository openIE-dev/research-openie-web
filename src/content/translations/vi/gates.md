---
title: "Cổng Xác Nhận Có Đo Đếm: Năng Lượng Đến Khi Hoàn Tất Đúng Đắn cho Các Hệ Thống Tác Tử"
deck: "Một cổng chỉ cho phép tác tử hành động sau khi vượt qua bước kiểm tra, một chuỗi thác ưu tiên thử phương pháp rẻ nhất trước, và các phép đo năng lượng của cả hai, được gắn nhãn rõ ràng theo cách thức thu thập từng con số."
lang: "vi"
source: "gates"
complete: false
---

<div id="notational-intelligence-as-commit-law" class="anchor-alias" aria-hidden="true"></div>
<div id="0-overview" class="anchor-alias" aria-hidden="true"></div>
<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Tóm tắt

Bài báo này định nghĩa một cổng kiểm chứng chỉ cho phép máy móc hành động sau khi một phép kiểm tra đạt yêu cầu, cùng một quy tắc luôn thử phương pháp rẻ nhất trước tiên. Nghiên cứu báo cáo các kết quả phần mềm và một phép đo năng lượng cấp bo mạch, mỗi con số đều được gắn nhãn theo đúng phương thức thu nhận nó.

**Giải thích dễ hiểu**

1. Máy tính không được phép thực hiện một hành động không thể hoàn tác cho đến khi một phép kiểm tra đơn giản xác nhận hành động đó là an toàn.
2. Hệ thống phải thử cách rẻ nhất để hoàn thành công việc trước, và chỉ gọi đến mô hình AI lớn nếu không còn cách nào rẻ hơn giải quyết được.
3. Mọi quyết định đều được ghi thành biên nhận kèm theo mức năng lượng đã tiêu thụ để bất kỳ ai cũng có thể kiểm tra lại về sau.

Bài báo gồm hai phần cùng chia sẻ một quy tắc duy nhất: tính đúng đắn là cổng kiểm chứng, và số joule là tiêu chí xếp hạng. Phần I trình bày cổng xác nhận (commit gate). Một đề xuất không được tự cấp quyền cho chính nó. Mọi hành động không thể đảo ngược chỉ được phép chạy phía sau một chứng chỉ, và mọi quyết định, dù xác nhận thực thi hay từ chối, đều được ghi vào biên nhận. Phần II trình bày Mixture of Limits (hỗn hợp các giới hạn): một tác vụ cần mức năng lượng kỳ vọng tối thiểu để khép lại, và mọi năng lượng tiêu tốn thêm sau khi tác vụ đã hoàn tất đều không mua thêm được chút tiến triển đã kiểm chứng nào. Hiện thực chuẩn của nó là một chuỗi thác thử bậc cơ chế rẻ nhất trước: Tra cứu bảng (Lookup), rồi đến Công thức (Formula), Bộ giải (Solver), và cuối cùng mới là Mô hình (Model). Chuỗi thác dừng ngay khi vị từ hoàn tất tác vụ $C(z)$ thỏa mãn, và từ chối kèm biên nhận nếu bậc tiếp theo vượt quá ngân sách cho phép. Giữa các hệ thống hoàn thành đúng tác vụ, hệ thống nào tốn ít joule hơn sẽ xếp hạng cao hơn.

Một phép đo trên bo mạch làm mỏ neo vật lý cho kết cấu cổng kiểm chứng. Trên bo mạch AMD Kria KV260, cảm biến INA260 tích hợp đọc được độ chênh lệch A/B/A cấp mô-đun hệ thống (SOM) ở mức 11,428 pJ mỗi chu kỳ cổng (sai số chuẩn 129 pJ, N = 4) đối với kết cấu cổng Wise Computer Automation (WCA), và 98.0 pJ mỗi chu kỳ hạt giống (sai số chuẩn 30.8 pJ, N = 4) đối với kết cấu hạt giống. Vì INA260 nằm trên đường nguồn `VCC_SOM` cấp điện cho cả hệ thống xử lý, logic khả lập trình, bộ nhớ DDR và các bộ ổn áp mô-đun ([cây thiết bị KV260, `ina260@40`](https://gbmc.googlesource.com/linux/+/ccd1cdca5cd433c8a5dff78b69a79b31d9b77ee1/arch/arm64/boot/dts/xilinx/zynqmp-sck-kv-g-revB.dtso)), nên đây là độ chênh lệch toàn mô-đun chứ không phải số đo riêng đường nguồn nhân hay riêng khối PL (xem Mục I.3.7 tại [`/papers/gates/`](/papers/gates/)). Độ chênh lệch của kết cấu hạt giống ở mức điện áp 5 V tương ứng 1.96 mA, nằm gần độ phân giải dòng điện 1.25 mA của linh kiện, do đó được báo cáo nghiêm ngặt là chưa đủ kết luận cho đến khi đo trên đường nguồn PL riêng với tối thiểu 10 lượt chạy.

Đối với hệ thống $S$ có chính sách $\pi$ và tỷ lệ lỗi cho phép $\delta$, năng lượng đến khi hoàn tất đúng đắn được định nghĩa là:

$$
J^*(S) = \min_{\pi} \; \mathbb{E}[J_\pi] \quad \text{sao cho} \quad \Pr[C(z) = 1] \ge 1 - \delta .
$$

Tính đúng đắn và thời hạn là các ràng buộc cứng; giữa những hệ thống vượt qua cổng, duy nhất đại lượng $J^*$ sắp thứ tự chúng.
