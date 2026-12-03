---
title: "\"AI\" Đọc Ngôn Ngữ Con Người: Mã Hóa Ngôn Ngữ Tự Nhiên Ở Tốc Độ Máy và Chi Phí Năng Lượng"
deck: "Công trình đang tiếp diễn. Giải thích vì sao phần lớn dữ liệu máy móc trao đổi với nhau lại được viết cho mắt người đọc, cái giá của việc đó tính bằng byte, token, thời gian và năng lượng rusage nhân Apple Silicon theo từng tiến trình (reported_j) trên 34 tải công việc phân tích cú pháp và tách token, đồng thời lý giải vì sao số đo công tơ điện ngoài (measured_j) vẫn để mở."
lang: "vi"
source: "ai-reads-human"
complete: false
---

<div id="ai-reads-human-human-language-encoding-at-machine-speed-and-the-energy-cost" class="anchor-alias" aria-hidden="true"></div>
<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Tóm tắt

Các tác tử phần mềm thường truyền dữ liệu cho nhau bằng những định dạng vốn được thiết kế cho con người đọc như JSON, YAML, Markdown, XML và CSV. Nghiên cứu này đặt tên cho khối công việc phụ trội phát sinh từ đó là *thuế trở kháng* (impedance tax), định nghĩa nó kèm đơn vị đo tường minh, và đo lường ba thành phần của nó trên kho dữ liệu hạt giống cố định gồm `20,000` bản ghi: thời gian phân tích cú pháp, số lượng token qua năm bộ tách token mở, và bộ đếm `reported_j` hai kênh cấp hệ điều hành/trên chip Apple M5 Max xuyên suốt cả `34` tải công việc phân tích cú pháp và `tiktoken` (xem Mục 5c tại [`/papers/ai-reads-human/`](/papers/ai-reads-human/)). Trong khi nỗ lực đo toàn chip chưa cô lập ban đầu trên hai máy tính xách tay đang bận không tách bạch được chi phí phân tích cú pháp khỏi độ trôi nền của tiến trình đồng cư trú (Mục 5b tại [`/papers/ai-reads-human/`](/papers/ai-reads-human/)), việc cô lập từng tải công việc bên trong một tiến trình con chuyên biệt dùng bộ đếm nhân macOS theo tiến trình `proc_pid_rusage(RUSAGE_INFO_V6).ri_energy_nj` (`L3`, nhãn `D`) đã phân giải rõ khoảng trải rộng năng lượng phân tích cú pháp lên tới `2,053.8×`: từ `280.4 nJ/bản ghi` đối với nhị phân cố định (`struct.iter_unpack`) lên `2,212.1 nJ/bản ghi` đối với JSON thư viện chuẩn (`7.89×`), `69,922.1 nJ/bản ghi` đối với `libyaml` viết bằng C (`249.4×`), và `575,799.3 nJ/bản ghi` đối với YAML thuần Python (`2,053.8×`), đồng thời chỉ ra rằng bước tách token `cl100k_base` trên JSON rút gọn (`27,679.2 nJ/bản ghi`, gấp `98.7×` nhị phân cố định) tiêu tốn lượng `reported_j` trên chip cao gấp `12.5×` chính hàm `json.loads()`. Song song đó, bộ đếm toàn chip `IOReport` (`L2`, nhãn `A2`) đã kích hoạt Tiêu chí bác bỏ 6 (độ trôi đường cơ sở nhàn rỗi trước/sau `> 5.0%`) trên `109` trong số `170` cửa sổ đo máy chủ dùng chung, khẳng định lý do phép trừ gói toàn chip không cô lập thất bại trên các máy đang hoạt động. Không gắn đầu dò công suất nối tiếp hay công tơ điện ngoài (`measured_j = None`, `board_metered = false`), và số joule nạp trước/giải mã mô hình trên GPU vẫn nằm trong kế hoạch (`M4`).

**Giải thích dễ hiểu**

1. Máy tính và con người thường dùng chung một định dạng văn bản. Định dạng đó dễ cho mắt người đọc, nhưng máy tính lại phải làm thêm rất nhiều việc phụ trội để đọc ngược lại.
2. Trên kho thử nghiệm `20,000` bản ghi của chúng tôi, đọc định dạng nhị phân cố định (`struct.iter_unpack`) tốn `280.4 nJ/bản ghi` theo bộ đếm nhân `ri_energy_nj` (`reported_j`) trên Apple M5 Max, so với `2,212 nJ/bản ghi` (`7.89×`) của bộ đọc JSON tích hợp sẵn trong Python, `69,922 nJ/bản ghi` (`249.4×`) của YAML tăng tốc bằng C và `575,799 nJ/bản ghi` (`2,053.8×`) của YAML thuần Python.
3. Riêng việc tách token chuỗi JSON rút gọn cho mô hình AI bằng `tiktoken` (`cl100k_base`) đã tốn `27,679 nJ/bản ghi` (gấp `1.69×` tách token CSV và gấp `12.5×` chính bước phân tích cú pháp `json.loads()`), ngay cả trước khi mô hình ngôn ngữ kịp thực hiện một phép nhân ma trận đầu tiên nào. Mọi con số năng lượng tại đây đều là bộ đếm nhân/trên chip `reported_j` (`measured_j = None`, `board_metered = false`); năng lượng nạp trước/giải mã trên GPU cùng các đầu dò công suất phần cứng gắn ngoài vẫn đang được hoạch định.
