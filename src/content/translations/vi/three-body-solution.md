---
title: "Lời giải Bài toán Ba vật thể"
deck: "Chuyển hóa chẩn đoán giao diện về các sự cố điện toán thành một phác đồ kỹ thuật: một chu trình có hướng giữa con người, phần mềm (các ngôn ngữ như lý thuyết được mã hóa) và phần cứng với tư cách tác nhân vừa ràng buộc vừa chọn lọc, được đo lường bằng Language Constellation và Periodic Stack, định giá bằng joule và bội số Landauer, đồng thời khép kín qua ba khoảng trống ý định-ngôn ngữ, ngôn ngữ-kết cấu và chọn lọc thị trường."
lang: "vi"
source: "three-body-solution"
complete: true
---

<div id="the-three-body-solution" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="Các từ viết tắt và ký hiệu được định nghĩa">
  <li>AGI: Trí tuệ nhân tạo tổng quát</li>
  <li>AGX: Mô-đun đồ họa và tính toán cho máy tự hành</li>
  <li>AMI: American Microsystems, Inc.</li>
  <li>FORM: Hệ thống thao tác ký hiệu FORM</li>
  <li>GF180: Nút quy trình mở 180 nanomet của GlobalFoundries</li>
  <li>GP: Máy tính lý thuyết số GP</li>
  <li>IEEE: Viện Kỹ sư Điện và Điện tử</li>
  <li>KB: Kilobyte</li>
  <li>NVIDIA: Phần cứng tính toán tăng tốc NVIDIA</li>
  <li>PARI: Hệ thống đại số máy tính cho lý thuyết số PARI</li>
  <li>SG13G2: Nút quy trình mở SiGe BiCMOS 130 nanomet của IHP</li>
  <li>SKY130: Nút quy trình mở CMOS 130 nanomet của SkyWater</li>
  <li>API: Giao diện lập trình ứng dụng</li>
  <li>ASIC: Vi mạch tích hợp chuyên dụng theo ứng dụng</li>
  <li>AST: Cây cú pháp trừu tượng</li>
  <li>BLAKE3: Hàm băm mật mã BLAKE3</li>
  <li>BLC: Giải tích lambda nhị phân</li>
  <li>BOND: Họ tiêu chí bác bỏ giao diện hợp thành BondWord</li>
  <li>C2: Nguyên tử biến thể vòng lặp có cơ sở vững chắc và xung nhịp</li>
  <li>C4: Nguyên tử chốt chặn thất bại nhanh tường minh</li>
  <li>C25: Bộ xử lý tín hiệu số Texas Instruments TMS320C25</li>
  <li>CAS: Phối hợp nguyên tử so sánh-và-hoán đổi và lưu trữ định địa chỉ theo nội dung</li>
  <li>CDC: Thu nhận dữ liệu thay đổi và vượt miền xung nhịp</li>
  <li>CI: Khoảng tin cậy</li>
  <li>CID: Định danh nội dung</li>
  <li>CLBG: Computer Language Benchmarks Game</li>
  <li>CMOS: Bán dẫn ôxít kim loại bổ sung</li>
  <li>CPU: Đơn vị xử lý trung tâm</li>
  <li>GPU: Đơn vị xử lý đồ họa</li>
  <li>DAG: Đồ thị có hướng không chu trình</li>
  <li>DBSP: Bảo trì khung nhìn tăng dần bằng bộ xử lý luồng cơ sở dữ liệu</li>
  <li>DC: Dòng điện một chiều</li>
  <li>DFS: Tìm kiếm theo chiều sâu</li>
  <li>DOI: Định danh đối tượng số</li>
  <li>DRAM: Bộ nhớ truy cập ngẫu nhiên động</li>
  <li>DSP: Xử lý tín hiệu số</li>
  <li>E0: Nguyên tử chốt chặn năng lực và ranh giới</li>
  <li>E1: Nguyên tử chốt chặn miền đầu vào</li>
  <li>E2: Nguyên tử chốt chặn bao hình hiệu ứng</li>
  <li>E3: Nguyên tử chốt chặn hạn ngạch tài nguyên</li>
  <li>E4: Nguyên tử chốt chặn ranh giới cô lập</li>
  <li>E5: Nguyên tử xóa trắng bí mật về không</li>
  <li>E7: Nguyên tử chốt chặn chứng thực</li>
  <li>EARS: Cú pháp tiếp cận dễ dàng cho yêu cầu (Easy Approach to Requirements Syntax)</li>
  <li>ECST: Hội nghị Châu Âu về Công nghệ Tiếng nói</li>
  <li>EDN: Electrical Design News</li>
  <li>FFT: Biến đổi Fourier nhanh</li>
  <li>FNV: Hàm băm Fowler-Noll-Vo</li>
  <li>FPGA: Mảng cổng lập trình được tại hiện trường</li>
  <li>G0: Độ mịn kiểu nút thô hoặc bậc tra cứu thời gian hằng</li>
  <li>G1: Độ mịn tên cấu trúc đã chuẩn tắc hóa</li>
  <li>G2: Độ mịn từ vựng khái niệm</li>
  <li>G3: Độ mịn cấp tầng ngữ nghĩa</li>
  <li>G4: Vành đai kiểm chứng hữu hạn thứ tư</li>
  <li>GC: Thu gom rác bộ nhớ</li>
  <li>GEMM: Nhân ma trận tổng quát</li>
  <li>GF: Độ mịn chữ ký vai trò trường cấu trúc</li>
  <li>HIL: Phần cứng trong vòng lặp</li>
  <li>HLDS: Cấu trúc dữ liệu mức cao</li>
  <li>HMI: Giao diện người-máy</li>
  <li>I1: Bất biến đồng cấu dấu vết</li>
  <li>I2: Bất biến ghi cục bộ theo tầng</li>
  <li>I3: Bất biến trung gian hoàn toàn</li>
  <li>I4: Bất biến định kiểu chứng nhân</li>
  <li>I5: Bất biến tính duy nhất của dạng chuẩn tắc</li>
  <li>IC: Vi mạch tích hợp</li>
  <li>ILP: Quy hoạch tuyến tính nguyên</li>
  <li>INA238: Bộ giám sát công suất chính xác Texas Instruments INA238</li>
  <li>INA260: Bộ giám sát dòng điện và công suất chính xác Texas Instruments INA260</li>
  <li>INA3221: Bộ giám sát điện trở shunt ba kênh Texas Instruments INA3221</li>
  <li>IPC: Số lệnh trên mỗi chu kỳ xung nhịp</li>
  <li>IR: Biểu diễn trung gian</li>
  <li>ISA: Kiến trúc tập lệnh</li>
  <li>ISLE: Biểu thức chọn lệnh và hạ bậc</li>
  <li>JEPA: Kiến trúc dự đoán nhúng đồng thời</li>
  <li>LLM: Mô hình ngôn ngữ lớn</li>
  <li>LSP: Giao thức máy chủ ngôn ngữ</li>
  <li>LUT: Bảng tra cứu</li>
  <li>LUT6: Bảng tra cứu sáu đầu vào</li>
  <li>M6: Nguyên tử biên nhận năng lượng gắn nhãn nguồn gốc</li>
  <li>MCP: Giao thức Ngữ cảnh Mô hình (Model Context Protocol)</li>
  <li>MCU: Đơn vị vi điều khiển</li>
  <li>MDL: Độ dài mô tả tối thiểu</li>
  <li>MHz: Megahertz</li>
  <li>MLIR: Biểu diễn trung gian đa mức</li>
  <li>N64: Hạt nhân cơ sở tối thiểu 64 phần tử</li>
  <li>N90: Số lượng cấu trúc bao phủ 90 phần trăm mức sử dụng kho ngữ liệu</li>
  <li>N95: Số lượng cấu trúc bao phủ 95 phần trăm mức sử dụng kho ngữ liệu</li>
  <li>N99: Số lượng cấu trúc bao phủ 99 phần trăm mức sử dụng kho ngữ liệu</li>
  <li>NASA: Cơ quan Hàng không và Vũ trụ Quốc gia Hoa Kỳ</li>
  <li>NBER: Cục Nghiên cứu Kinh tế Quốc gia Hoa Kỳ</li>
  <li>NEC: Nippon Electric Company</li>
  <li>OEIS: Bách khoa toàn thư trực tuyến về các dãy số nguyên</li>
  <li>OLTP: Xử lý giao dịch trực tuyến</li>
  <li>OOPSLA: Lập trình hướng đối tượng, Hệ thống, Ngôn ngữ và Ứng dụng</li>
  <li>PACMPL: Kỷ yếu ACM về Ngôn ngữ lập trình</li>
  <li>PG18: PostgreSQL 18</li>
  <li>PL: Ngôn ngữ lập trình</li>
  <li>PMIC: Vi mạch tích hợp quản lý nguồn điện</li>
  <li>QMA: Lớp độ phức tạp lượng tử Merlin-Arthur</li>
  <li>R5: Trục phần dư tổng hợp luồng dữ liệu và lịch trình</li>
  <li>R7: Nguyên tử đóng khung mật mã và bản tóm lược</li>
  <li>RAPL: Running Average Power Limit</li>
  <li>RCE: Reality Code Engine</li>
  <li>RFU: Mức sử dụng kết cấu phần dư</li>
  <li>RISC-V: Máy tính tập lệnh rút gọn thế hệ năm</li>
  <li>S4: Nguyên tử vật mang bộ nhớ đệm hữu hạn</li>
  <li>S5: Nguyên tử nhật ký đơn điệu chỉ ghi nối thêm</li>
  <li>S6: Nguyên tử vật mang trạng thái vòng nội bộ</li>
  <li>SDF: Luồng dữ liệu đồng bộ</li>
  <li>SF: Hệ số tỷ lệ</li>
  <li>SI: Hệ đo lường quốc tế</li>
  <li>SKI: Giải tích tổ hợp tử S, K, I</li>
  <li>SOS: Ngữ nghĩa vận hành có cấu trúc</li>
  <li>SPRU011: Tài liệu tham khảo hỗ trợ phát triển họ vi xử lý Texas Instruments TMS320</li>
  <li>SQL: Ngôn ngữ truy vấn có cấu trúc</li>
  <li>SRAM: Bộ nhớ truy cập ngẫu nhiên tĩnh</li>
  <li>SURF: Bộ lọc khoảng súc tích (Succinct Range Filter)</li>
  <li>SWE: Kỹ thuật phần mềm</li>
  <li>TBP: Họ tiêu chí bác bỏ tiền nhiệm của Bài toán Ba vật thể</li>
  <li>TBS: Họ tiêu chí bác bỏ của Lời giải Bài toán Ba vật thể</li>
  <li>TI: Texas Instruments</li>
  <li>TLA: Logic thời gian của các hành động</li>
  <li>TMS320: Họ bộ xử lý tín hiệu số Texas Instruments TMS320</li>
  <li>TMS32010: Bộ xử lý thương mại Texas Instruments TMS320 thế hệ thứ nhất</li>
  <li>TMS32020: Bộ xử lý Texas Instruments TMS320 thế hệ thứ hai</li>
  <li>TMS320C25: Bộ xử lý CMOS Texas Instruments TMS320C25</li>
  <li>TOPS: Nghìn tỷ phép toán mỗi giây</li>
  <li>TPC: Transaction Processing Performance Council</li>
  <li>TPS: Giao dịch mỗi giây</li>
  <li>TS: TypeScript</li>
  <li>UCB: Universal Coding Basis</li>
  <li>V2: Nguyên tử khử biến thể tổng tường minh</li>
  <li>V7: Nguyên tử song ánh bộ mã hóa-giải mã tường minh</li>
  <li>VAULT16: Kho lưu trữ SRAM LUT6 sáu mươi tư kilobyte mười sáu ngân hàng</li>
  <li>VIN: Đường cấp điện áp đầu vào</li>
  <li>WASM: WebAssembly</li>
  <li>WAT: Định dạng văn bản WebAssembly</li>
  <li>WCET: Thời gian thực thi trường hợp xấu nhất</li>
</ul>

*Bản sửa đổi 26f9f2a (Wave-15), ngày 3 tháng 12 năm 2026. Phần tiếp theo của [Theo đuổi AGI giải quyết Bài toán Ba vật thể trong Điện toán](/papers/three-body/). Các hiện thực hóa song hành: [Universal Coding Basis (`UCB v2.0.0 @ 26f9f2a`)](/papers/universal-coding-basis/) · [Nghiên cứu #35 (`candidate L*_φ`)](/papers/ideal-language-derivation/) · [Phòng thực hành hướng dẫn #23](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar) · [Bộ tái lập #25](/replication/#ucb-v2-0-threebody-arrive-lstar) · [Commons Scholar `v93` (`/threebody`)](https://scholar.askdavidc.ai/threebody).*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Tóm tắt

Bài báo tiền nhiệm, [*Theo đuổi AGI giải quyết Bài toán Ba vật thể trong Điện toán*](/papers/three-body/) [1], đã định vị nguồn gốc các sự cố điện toán tại những điểm chuyển giao không được kiểm tra giữa các vai trò. Bài báo này chuyển hóa chẩn đoán đó thành một phác đồ kỹ thuật. Điện toán là một chu trình có hướng chứ không phải một chồng tầng tĩnh: lý thuyết đề xuất, ngôn ngữ mã hóa, và phần cứng vừa ràng buộc vừa chọn lọc, trả lại những gì sống sót (cùng những gì silicon từ chối chế tạo) dưới dạng lý thuyết được hiệu chỉnh. Phần cứng là một tác nhân chủ động mang những ràng buộc vật lý và động lực thương mại riêng, chứ không phải một mặt sàn thụ động. Ba vật thể trong phác đồ này là **con người** (ý định và các mô hình miền bài toán), **phần mềm** (các ngôn ngữ như lý thuyết được mã hóa) và **phần cứng** (kết cấu tính toán vừa ràng buộc vừa chọn lọc). Ba dạng thức hỏng hóc nằm ngay trên ba giao diện nối kết chúng: **khoảng trống ý định-ngôn ngữ**, **khoảng trống ngôn ngữ-kết cấu** và **khoảng trống chọn lọc thị trường**, nơi các nhà cung cấp rót vốn vào lát cắt mỏng của tensor nguyên hàm vốn đã có sẵn tệp khách hàng (ngày nay là phép nhân ma trận đặc cho học sâu) trong khi bỏ mặc không chế tạo các nguyên hàm ưu việt hơn về mặt nhiệt động lực học. Hai khí cụ mở đo lường chu trình này mà không đóng vai trò những bức tường loại trừ: [The Language Constellation](/constellation/) (`411` văn phạm đã chuẩn hóa trên tổng số `12,117` ngôn ngữ được lập danh mục, dẫn xuất các tập cấu trúc cốt lõi thông qua hàm ngưỡng tần suất $N_{\text{core}}(\theta, \gamma, \mathcal{S})$ trên một hạt nhân $N = 64$ phần tử sinh trực giao đang được kiểm nghiệm) và [The Periodic Stack](https://compute.openie.dev/stack) (`265` nguyên hàm tính toán tối giản thuộc `34` họ đại số, trong đó `33` ô đã có silicon chuyên dụng thương mại và `232` ô vẫn là các khoảng trống phần cứng bỏ ngỏ). Tính biểu đạt, hiệu lực chuẩn hóa theo Landauer và độ dư thừa vận hành như những khí cụ chẩn đoán thay vì các cổng xét duyệt đầu vào. Tính đầy đủ của các nguyên hàm trong phần cứng khả tính tạo nên một hào lũy cấu trúc: bất kỳ ai khép kín `232` khoảng trống đó sẽ giành chiến thắng trong tính toán hạ nguồn xét theo số joule đến khi hoàn tất. Sáu tiêu chí bác bỏ đăng ký trước (`TBS-F1` đến `TBS-F6`) cùng bốn câu hỏi lý thuyết mở xác lập ranh giới kiểm chứng cho mọi nhận định.

**Giải thích dễ hiểu**

1. Bài báo ba vật thể đầu tiên của chúng tôi đã chỉ ra *nơi* các sự cố máy tính nghiêm trọng bắt đầu: tại những phỏng đoán bất thành văn giữa các nhóm và các tầng hệ thống. Phần tiếp theo này nêu rõ *cần xây dựng những gì* để sửa chữa vòng lặp đó.
2. Vi mạch máy tính không phải hệ thống đường ống nền trung lập. Các hãng sản xuất chip chế tạo thứ đang bán chạy với số lượng lớn (ngay lúc này là phép tính ma trận cho mạng nơ-ron) và bỏ lại `232` trên tổng số `265` khối dựng tính toán cơ bản không có phần cứng chuyên dụng. Chính những gì được đúc lên silicon sau đó lại giới hạn những gì phần mềm và các nhà nghiên cứu thử nghiệm tiếp theo.
3. Bằng cách đo lường các ngôn ngữ với Constellation, lập bản đồ các phép toán còn thiếu trên chip với Periodic Stack, kiểm tra tự động mọi bước chuyển giao, và định giá công việc bằng đơn vị joule cùng bội số Landauer, mỗi vòng quay của chu trình lại được siết chặt hơn, và ai chế tạo được phần cứng cho các khối dựng còn thiếu sẽ chiến thắng cả về năng lượng lẫn tốc độ.

<div id="1-from-diagnosis-to-prescription" class="anchor-alias" aria-hidden="true"></div>

## 1. Từ chẩn đoán đến phác đồ kỹ thuật

Nghiên cứu tiền nhiệm [1] đã thiết lập một chẩn đoán mang tính cấu trúc: khi các chủ thể nhất quán nội tại (nhà lý thuyết, người chế tạo và người sử dụng) trao đổi đặc tả, mã nhị phân và phản hồi vận hành qua những ranh giới không được kiểm tra, các sai lệch nhỏ về đơn vị đo, bao hình số học hoặc hợp đồng tập lệnh sẽ lan truyền ngược lên qua mọi tầng tiêu thụ phía trên (Mars Climate Orbiter [2]; Ariane 5 chuyến bay 501 [3]; quan sát của Hyrum [4]; các phép trừu tượng rò rỉ [5]; khoảng trống giữa yêu cầu và miền bài toán [6]). Dựa trên nguyên lý phản chiếu tổ chức [7], các quy tắc thiết kế che giấu thông tin [8] và các điểm cân bằng ba vật thể đồng quay của Lagrange [9, 10], bài báo đó đã chứng minh rằng việc kiểm tra mọi vị từ ranh giới sẽ cô lập các phép hiệu chỉnh ngay tại tầng nơi chúng được thực hiện ([`/papers/three-body/`](/papers/three-body/), Mệnh đề 1 đến 5).

Tuy nhiên, riêng chẩn đoán thì chưa cho một nhóm kỹ thuật biết phải xây dựng thứ gì khi bản thân chất nền tính toán bên dưới cũng đang dịch chuyển. Việc xem điện toán như ba tầng xếp chồng tĩnh đã bỏ sót cạnh quay lui dùng để khép kín vòng lặp. Trên thực tế, điện toán vận hành như một **chu trình có hướng**:

$$\text{Theory proposes} \;\longrightarrow\; \text{Language encodes} \;\longrightarrow\; \text{Hardware constrains-and-selects} \;\longrightarrow\; \text{Revised theory.}$$

Phần cứng không phải một mặt sàn cố định nằm chờ thụ động bên dưới phần mềm. Thông qua cả giới hạn vật lý lẫn cách phân bổ vốn thương mại, silicon chọn lọc những phép trừu tượng nào được thực thi với chi phí rẻ và những phép trừu tượng nào bị bỏ đói, một cơ chế được Hooker đặt tên là *xổ số phần cứng* (*hardware lottery*) [11]. Những sự chọn lọc đó phản hồi trực tiếp vào điều mà các nhà lý thuyết đề xuất kế tiếp. Giữ nguyên hình ảnh duy trì vị trí quỹ đạo Lagrange từ [1], sự ổn định động lực học thuộc về mối quan hệ giữa cả ba vật thể được giữ bên trong một hệ quy chiếu chung, được kiểm tra liên tục. Phác đồ kỹ thuật được triển khai xuyên suốt [Mục 2](#2-the-three-bodies-redefined), [Mục 3](#3-the-directed-cycle-and-the-ratchet), [Mục 4](#4-three-failure-modes-one-per-interface), [Mục 5](#5-the-constellation-as-the-map), [Mục 6](#6-expressiveness-efficacy-and-redundancy-as-measuring-tools), [Mục 7](#7-hardware-as-an-agent-constrains-and-selects), [Mục 8](#8-closing-all-three-gaps-completeness-as-a-moat), [Mục 9](#9-conclusion) và [Mục 10](#10-open-questions-and-falsifiers) sẽ khép kín cả ba cạnh của chu trình đó, bao gồm cả cạnh chọn lọc thị trường nối giữa silicon và toán học.

![Sơ đồ biểu diễn điện toán như một chu trình có hướng giữa Con người, Phần mềm (ngôn ngữ như lý thuyết được mã hóa) và Phần cứng (kết cấu vừa ràng buộc vừa chọn lọc), thể hiện khoảng trống ý định-ngôn ngữ, khoảng trống ngôn ngữ-kết cấu, khoảng trống chọn lọc thị trường và cơ cấu bánh cóc giữ vị trí ở trung tâm được dẫn động bởi Language Constellation, Periodic Stack cùng các biên nhận joule gắn nhãn nguồn gốc.](/figures/three-body-solution/directed-cycle-ratchet.svg)

*Hình 1. Lời giải Bài toán Ba vật thể dưới dạng chu trình có hướng và cơ cấu bánh cóc giữ vị trí. Con người đề xuất ý định và các mô hình hình thức; Phần mềm mã hóa lý thuyết thành các phép chiếu ngôn ngữ có cấu trúc; Phần cứng ràng buộc về mặt vật lý và chọn lọc về mặt thương mại, trả lại các lượt chạy sống sót cùng các lời từ chối do thiếu ô nguyên hàm để hiệu chỉnh lý thuyết. Các khung nét đứt màu đỏ gọi tên ba dạng thức hỏng hóc giao diện; khung trung tâm nêu tên các khí cụ đo lường.*

<div id="2-the-three-bodies-redefined" class="anchor-alias" aria-hidden="true"></div>

## 2. Tái định nghĩa ba vật thể

Để chuyển từ phân tích sự cố tổ chức sang các khí cụ có thể chế tạo được, chúng tôi tái định nghĩa ba vật thể xoay quanh những tạo tác cụ thể trực tiếp mang tải tính toán: **con người**, **phần mềm** (các ngôn ngữ như lý thuyết được mã hóa) và **phần cứng** (kết cấu tính toán vừa ràng buộc vừa chọn lọc). Phép ánh xạ ngược về ba vật thể dựa trên vai trò của bài báo tiền nhiệm (*nhà lý thuyết*, *người chế tạo*, *người sử dụng* [1]) mang lại nhiều thông tin sâu sắc chính tại những chỗ nó **không phải là ánh xạ một-đối-một**:

| Vật thể tái định nghĩa trong phác đồ này | Tạo tác cốt lõi và tác nhân tính | Quan hệ với *Nhà lý thuyết / Người chế tạo / Người sử dụng* ở bài trước [1] | Nơi phép ánh xạ không phải một-đối-một |
|---|---|---|---|
| **1. Con người** | Các chủ thể ủy thác là người và tác tử nắm giữ ý định miền bài toán, mô hình toán học, bao hình an toàn và mục tiêu tác vụ | Trải rộng qua cả *Nhà lý thuyết* (khởi tạo mô hình) và *Người sử dụng* (khởi tạo tác vụ và quan sát kết quả thực địa) | Cùng một con người hoặc tác tử tự hành thường xuyên luân chuyển giữa việc đặc tả mô hình và tiêu thụ đầu ra của nó chỉ trong vài phút; ý định cư trú tại đây trước khi được mã hóa hình thức |
| **2. Phần mềm (Ngôn ngữ như Lý thuyết được mã hóa)** | Văn phạm hình thức, giải tích kiểu và hiệu ứng, các dạng trung gian chuẩn tắc và trình biên dịch hạ bậc | Mã hóa toán học của *Nhà lý thuyết* thành ký pháp khả thực thi do những *Người chế tạo* phần mềm xây dựng và bảo trì | Ngôn ngữ lập trình không phải văn xuôi tự nhiên thuần túy của con người mà cũng chẳng phải silicon trần trụi; nó là Lý thuyết Đóng băng hoạt động như một kênh truyền thông [12] dẫn từ ý định entropy cao sang các chuyển tiếp trạng thái tất định |
| **3. Phần cứng (Kết cấu Ràng buộc và Chọn lọc)** | Transistor, xung nhịp, phân cấp bộ nhớ, đường dữ liệu chuyên dụng và lộ trình sản phẩm của nhà cung cấp | Được chế tạo bởi những *Người chế tạo* silicon, vận hành dưới các bao hình vật lý bởi *Người sử dụng*, đồng thời định hình chương trình nghị sự của *Nhà lý thuyết* [11] | Bài báo tiền nhiệm chỉ điểm qua phần cứng như "một tập hợp các giao diện cần được làm tường minh". Tại đây, phần cứng là vật thể thứ ba trọn vẹn với sàn nhiệt động lực học và sự chọn lọc thương mại chủ động sàng lọc hai vật thể còn lại |

Mỗi cạnh có hướng trong [Hình 1](#1-from-diagnosis-to-prescription) là một giao diện vận hành:

1. **Ý định $\to$ Ngôn ngữ (`People` $\to$ `Software`):** Các yêu cầu miền bài toán, đơn vị vật lý và các bất biến được chiếu vào một văn phạm khả mã hóa và một hạt nhân ngữ nghĩa.
2. **Ngôn ngữ $\to$ Kết cấu (`Software` $\to$ `Hardware`):** Các biểu thức có cấu trúc được hạ bậc qua hợp đồng tập lệnh, thứ tự bộ nhớ hoặc logic khả cấu hình xuống các chuyển mạch vật lý.
3. **Kết cấu $\to$ Lý thuyết (`Hardware` $\to$ `People`):** Những gì silicon thực thi với chi phí thấp, cũng như những gì nó từ chối hiện thực hóa hoặc định giá vượt quá tầm với, sẽ quay trở lại với các nhà lý thuyết người và máy dưới dạng tín hiệu chi phí thực nghiệm, tái định hình thuật toán nào có vẻ khả thi [11].

<div id="3-the-directed-cycle-and-the-ratchet" class="anchor-alias" aria-hidden="true"></div>

## 3. Chu trình có hướng và cơ cấu bánh cóc

Gọi $s_k = (\mathcal{A}_k, \mathcal{G}_k, \mathcal{C}_k)$ là trạng thái của một hệ sinh thái tính toán tại lượt chu trình $k$, trong đó $\mathcal{A}_k$ là tập hợp các giả định giao diện trên cả ba cạnh, $\mathcal{G}_k \subseteq \{1, \dots, 265\}$ là tập con các nguyên hàm tính toán tối giản được hiện thực hóa bằng phần cứng đã kiểm chứng hoặc kết cấu tra cứu thời gian hằng, và $\mathcal{C}_k$ là danh mục định địa chỉ theo nội dung gồm các phân tử phần mềm đã kiểm chứng kèm biên nhận năng lượng gắn nhãn nguồn gốc.

Ở bước chuyển lượt $k \to k+1$, lý thuyết đề xuất các phép trừu tượng ứng viên, ngôn ngữ mã hóa chúng thành các biểu thức có cấu trúc, và phần cứng áp đặt một bộ lọc sinh tồn hợp thành

$$\Phi_{\text{hw}} = \Phi_{\text{phys}} \cap \Phi_{\text{mkt}},$$

trong đó $\Phi_{\text{phys}}$ cưỡng chế các định luật bảo toàn vật lý, khép kín định thời (timing closure) và cận xóa bit của Landauer ($E_L = k_B T \ln 2$ trên mỗi bit không thuận nghịch bị xóa ở nhiệt độ $T$ [13, 14]), còn $\Phi_{\text{mkt}}$ phản ánh những đường dữ liệu nào được các nhà cung cấp lựa chọn đưa vào chế tạo (tape out) và thương mại hóa. Nếu không được gắn khí cụ đo đạc, $\Phi_{\text{mkt}}$ sẽ âm thầm loại bỏ những thiết kế hợp lệ về toán học và tiêu thụ ít năng lượng chỉ bởi phần cứng đương nhiệm thiếu hỗ trợ bản địa cho các nguyên hàm của chúng.

Ngược lại, khi cả ba giao diện đều được trang bị khí cụ kiểm chứng, mỗi lượt đi qua chu trình sẽ vận hành như một **cơ cấu bánh cóc giữ vị trí đơn điệu** $\mathcal{R}(s_k) = s_{k+1}$, tương tự các bánh cóc túc số không thoái lui (non-regression quorum ratchets) được phân tích trong [`/papers/communication-avalanche/`](/papers/communication-avalanche/) [15].

**Định nghĩa 1 (một nấc siết của bánh cóc).** Một chuyển tiếp chu trình $s_k \to s_{k+1}$ cấu thành một nấc siết chặt của bánh cóc trên bộ chuẩn tác vụ cố định $\mathcal{T}$ nếu cả ba điều kiện đo lường được sau đây đồng thời thỏa mãn:

1. **Ít giả định chưa kiểm tra hơn:** Tỷ phần các vị từ giao diện chưa được kiểm tra $u(s_k) = |\mathcal{A}_k^{\text{unexamined}}| / |\mathcal{A}_k|$ giảm xuống ($u(s_{k+1}) \le u(s_k)$), trong khi các phân tử chuẩn tắc đã kiểm chứng trước đó cùng các chứng chỉ tiêu diệt đột biến không bao giờ thoái lui ($\mathcal{C}_k^{\text{verified}} \subseteq \mathcal{C}_{k+1}^{\text{verified}}$).
2. **Độ đầy đủ nguyên hàm cao hơn:** Số ô nguyên hàm đã được lấp đầy và kiểm chứng trong kiểm kê chất nền không bị thu hẹp ($|\mathcal{G}_{k+1}| \ge |\mathcal{G}_k|$), đồng thời các ô khoảng trống vừa được khép kín đều được đăng ký tường minh.
3. **Số joule đến khi hoàn tất thấp hơn:** Trên các tác vụ $t \in \mathcal{T}$ ở cùng mức độ đúng đắn và cùng phân lớp đo xa (`measured_j` chỉ so sánh với `measured_j` trên cùng đường nguồn; `reported_j` chỉ so sánh với `reported_j`), năng lượng đến khi hoàn tất thỏa mãn $J_{k+1}(t) \le J_k(t)$, với bất đẳng thức ngặt trên ít nhất một tác vụ hoặc một giao diện.

**Tiếp cận tính đầy đủ Turing từ các dạng bước toàn phần.** Một sức căng lý thuyết tinh tế xuất hiện khi chúng ta phát biểu rằng bánh cóc siết chặt *hướng tới tính đầy đủ Turing*: trong Reality Code Engine ([`/papers/rce/`](/papers/rce/) [16]), một `Form` chuẩn tắc $P = (S, E, \delta, D, \lambda)$ đòi hỏi các chuyển tiếp đơn bước toàn phần và luôn dừng $\delta : S \times E \to S$, đồng thời chủ đích không đưa vào bất kỳ sự phân kỳ không chốt chặn nào nhằm giữ cho quan hệ tương đương và các vị từ ranh giới luôn khả quyết. Trong bài báo này, "siết bánh cóc hướng tới tính đầy đủ Turing" có nghĩa là **mở rộng đơn điệu họ được đánh chỉ số theo nhiên liệu gồm các chuyển tiếp bước toàn phần đã kiểm chứng phát lại và các nguyên hàm phần cứng** (các biến thể xung nhịp/nhiên liệu tường minh `C2` trên những chân trời hữu hạn tùy ý $B \in \mathbb{N}$), khép dần các khoảng trống biểu đạt và chất nền sao cho mọi vết khả tính có ngân sách vật lý hữu hạn $J_{\max} < \infty$ đều hiện thực hóa được mà không tái du nhập sự không dừng chưa kiểm chứng vào bên trong một bước đơn lẻ. Mối liên hệ giữa tính toàn phần đánh chỉ số theo nhiên liệu và tính phổ quát Turing không bị chặn ở giới hạn ngân sách vô hạn vẫn được giữ làm một câu hỏi mở tường minh tại [Mục 10](#10-open-questions-and-falsifiers).

<div id="4-three-failure-modes-one-per-interface" class="anchor-alias" aria-hidden="true"></div>

## 4. Ba dạng thức hỏng hóc, mỗi giao diện một dạng

Sự ghép nối giữa các tham số mở (môi trường biến đổi, tải công việc tiến hóa, đích phần cứng dịch chuyển) với các tham số đóng (hợp đồng nhị phân đóng băng, quy ước đơn vị gắn cứng, mặt nạ quang khắc silicon cứng nhắc) khiến vòng lặp ba vật thể trở nên giòn gãy. Việc theo đuổi trí tuệ nhân tạo tổng quát (AGI), được định nghĩa vận hành xuyên suốt các môi trường đa dạng và nhiều cấp độ năng lực [17, 18], đòi hỏi tính tổng quát đồng thời trên cả ba vật thể, do đó chắc chắn sẽ va chạm với mọi sai lệch chưa được kiểm tra ([`/papers/three-body/`](/papers/three-body/), Mệnh đề 4 [1]). Việc viết lại từng sai lệch bị phơi bày thành một vị từ do máy đánh giá giúp cô lập ba dạng thức hỏng hóc phân biệt, ứng với từng cạnh của [Hình 1](#1-from-diagnosis-to-prescription):

<div id="41-intent-language-gap-people--software" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Khoảng trống ý định-ngôn ngữ (Con người $\leftrightarrow$ Phần mềm)

**Khoảng trống ý định-ngôn ngữ** bao gồm những giả định bất thành văn giữa điều mà một chủ thể con người hoặc tác tử thực sự muốn nói tới trong miền vật lý hay toán học với điều mà ngôn ngữ lập trình được chọn biểu diễn và kiểm tra một cách tường minh. Nó hợp nhất hai nhóm lỗi từ nhà-lý-thuyết-đến-người-chế-tạo và từ người-sử-dụng-đến-nhà-lý-thuyết của bài báo tiền nhiệm: bỏ sót đơn vị vật lý (`lbf·s` so với `N·s` trong sự cố Mars Climate Orbiter [2]), các bất biến môi trường không được phát biểu [6] và **ngữ nghĩa bị che khuất trong thư viện**. Phân tích thực nghiệm trên `240` văn phạm ngôn ngữ lập trình và kho ngữ liệu sử dụng của `37` ngôn ngữ ([Mục 5](#5-the-constellation-as-the-map)) cho thấy tính đồng thời (concurrency) và kiểm chứng (verification) chỉ chiếm `< 0.5%` số nút cú pháp cấu trúc (lần lượt là `0.06%-0.10%` và `0.14%-0.50%`) bởi các ngôn ngữ phổ thông chôn vùi chúng bên trong những lời gọi thư viện không định kiểu (`spawn`, `lock`, `assert`). Bộ phân tích cú pháp bề mặt chỉ nhìn thấy một lời gọi hàm thông thường trong khi nghĩa vụ về tính đồng thời hoặc an toàn đi qua ranh giới mà không hề được khai báo.

<div id="42-language-fabric-gap-software--hardware" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Khoảng trống ngôn ngữ-kết cấu (Phần mềm $\leftrightarrow$ Phần cứng)

**Khoảng trống ngôn ngữ-kết cấu** bao gồm những giả định bất thành văn giữa hợp đồng thực thi trừu tượng của một ngôn ngữ và những gì trình biên dịch đích cùng kết cấu silicon thực sự tiến hành. Nó bao trùm hiện tượng tràn số nguyên âm thầm khi vượt bao hình quỹ đạo (Ariane 5 [3]), các đợt sửa đổi hợp đồng tập lệnh và khai tử tầng dịch nhị phân (các hồ sơ mở rộng RISC-V [19]; vòng đời dịch nhị phân [1]), các phép thu gọn dấu phẩy động không kết hợp giữa các lịch trình luồng khác nhau, và **độ trôi phép chiếu phi đồng cấu**. Khi các phân tử phần mềm chuẩn tắc đa tầng được chiếu xuống mã bề mặt kế thừa rồi nâng ngược trở lên bằng các bộ dò từ khóa heuristic thay vì các bảng cổng-và-hiệu-ứng bảo toàn cấu trúc, các bit năng lực giả mạo sẽ xuất hiện và các bất biến đã khai báo bị đánh rơi (`0 / 24` lượt khứ hồi giữ nguyên dấu vết chính xác dưới các phép thăm dò ghép chuỗi ngây thơ trước khi áp dụng phép nâng Tree-sitter đồng cấu). Việc khép kín cạnh này đòi hỏi cả hệ thống định kiểu cổng-và-hiệu-ứng hợp thành lẫn quy trình kiểm chứng hạ bậc ISA đối chiếu với ngữ nghĩa chuẩn thẩm quyền theo đúng phương thức đã được chứng minh cho `10,807` đường dẫn Cranelift AArch64 được kiểm chứng trong *Arrival* [20].

<div id="43-market-selection-gap-hardware--mathematics" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Khoảng trống chọn lọc thị trường (Phần cứng $\leftrightarrow$ Toán học)

**Khoảng trống chọn lọc thị trường** nằm trên cạnh quay lui từ phần cứng về lý thuyết toán học, một dạng thức hỏng hóc thứ ba mà bài báo tiền nhiệm chưa gọi tên. Các nhà cung cấp silicon không lấy mẫu đồng đều trên toàn bộ tensor các nguyên hàm toán học; họ phân bổ ngân sách mặt nạ quang khắc, đóng gói vi mạch và đội ngũ trình biên dịch vào lát cắt hẹp đang nắm giữ nhu cầu thương mại đại trà. Ngày nay, lát cắt đó là phép nhân ma trận đặc độ chính xác thấp (`GEMM`) phục vụ các tải công việc mạng nơ-ron tự hồi quy.

`232` ô nguyên hàm còn lại trong Periodic Stack gồm `265` phép toán (các phép hoán vị thuận nghịch, siêu bộ tích lũy chính xác Kulisch, các ngân hàng định tuyến `LUT6` định địa chỉ theo nội dung, phép hội trên dàn/tập thứ tự bộ phận, thẻ năng lực hữu hạn và rào chắn luồng dữ liệu tất định) vẫn chưa được chế tạo trong silicon thương mại đại trà, ngay cả ở những nơi sàn nhiệt động lực học của chúng tiệm cận mức xóa không bit nào. Các nhà nghiên cứu sau đó chạy chuẩn đánh giá những lý thuyết mới trên các GPU tối ưu hóa cho `GEMM`, quan sát thấy tốc độ thời gian thực nghèo nàn ở các thuật toán cấu trúc không được tăng tốc phần cứng, rồi kết luận sai lầm rằng các mô hình ma trận đặc ngẫu nhiên ưu việt hơn về mặt toán học so với các công thức ký hiệu chính xác hoặc tra cứu bảng [11]. Sự ưa chuộng thương mại đã ngụy trang thành tính tối ưu tính toán nền tảng.

<div id="5-the-constellation-as-the-map" class="anchor-alias" aria-hidden="true"></div>

## 5. Constellation trong vai trò tấm bản đồ

Việc vạch lộ trình từ `ý định con người -> ngôn ngữ khả mã hóa -> kết cấu khả tính` đòi hỏi một nền bản đồ học thực nghiệm thay vì những lời biện hộ giai thoại cho từng ngôn ngữ riêng lẻ. [The Language Constellation](/constellation/) cung cấp tấm bản đồ đó bằng năm thành phần tường minh: danh mục `12,117` ngôn ngữ, các phép đo văn phạm chuẩn hóa bằng Tree-sitter và tiên tri trình biên dịch (`HLDS`), các thấu kính phân tích, đa tạp ngữ nghĩa 3 trục và các biên nhận phát lại tất định, tất cả được cô lập phía sau các cổng lục giác cùng những bộ chuyển đổi đã kiểm tra [21].

<div id="51-core-vocabulary-as-a-derivation-function-not-a-dogma" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Từ vựng cốt lõi như một hàm dẫn xuất, không phải giáo điều

Một phát hiện phương pháp luận trọng tâm của nghiên cứu nén liên văn phạm do chúng tôi thực hiện (`411` văn phạm duy nhất đã khử trùng lặp ban đầu bao phủ `263` trên `270` mục định danh của OpenIE với `n = 240` ngôn ngữ lập trình tổng quát, sau đó `ucb-arrive v1.9.0 @ ee516a5` đã khép kín toàn bộ `7` tên còn thiếu trong Constellation gồm `Austral`, `Ezhil`, `Nadeshiko`, `Alusus`, `PARI/GP`, `FORM` và `Cadabra` để đạt `270 / 270` trong sổ cái tiếp nhận chỉ ghi nối thêm `prev_cid`, và `ucb-threebody v2.0.0 @ 26f9f2a` đã mở rộng các văn phạm đo lường `#![no_std]` lên **`350` văn phạm xuyên suốt `24` crate `#![no_std]` `#![forbid(unsafe_code)]` với `0` phần dư `SemanticGenerator`** trong [`/data/threebody-v2-0-conformance.json`](/data/threebody-v2-0-conformance.json) và [`/data/ucb-v2-0-manifest.json`](/data/ucb-v2-0-manifest.json)) là **từ vựng bề mặt bao phủ toàn phần thì phân kỳ trong khi các tập lõi theo ngưỡng tần suất lại bão hòa**:

$$N_{\text{core}}(\theta, \gamma, \mathcal{S}) = \bigl|\{\, c \;:\; \text{df}_{\mathcal{S}}(c) \ge \theta \,\}\bigr|, \qquad N_{\text{cover}}(t, \gamma, n) \approx K_\gamma \cdot n^\beta \quad (\beta \approx 0.79\text{--}0.87).$$

Ở đây $\mathcal{S}$ là mẫu văn phạm, $\gamma \in \{\text{G0}, \text{G1}, \text{GF}, \text{G2}, \text{G3}\}$ là độ mịn chuẩn hóa và $\text{df}_{\mathcal{S}}(c)$ là tần suất tài liệu (tỷ phần văn phạm có khai báo cấu trúc $c$):

| Độ mịn $\gamma$ | Hợp toàn phần $V$ (`n = 240` PL) | Số mũ dưới tuyến tính $\beta$ | $\text{df} \ge 50\%$ | $\text{df} \ge 25\%$ (độ ổn định `20` lần rút mẫu) | $\text{df} \ge 10\%$ | Độ bao phủ trung bình `95%` | Điểm gập MDL hai phần |
|---|---|---|---|---|---|---|---|
| `G0` kiểu nút thô | `14,815` | `0.81` | `3` | `23` | `102` | `10,534` | `1,599` |
| `G1` tên chuẩn tắc | `11,506` | `0.79` | `18` | `45 ± 1` | `123` | `7,692` | `939` |
| `GF` chữ ký vai trò trường | `5,262` | `0.80` | `19` | `44 ± 1` | `70` | `3,433` | `432` |
| `G2` khái niệm + phần dư mở | `3,731` | `0.80` | `24` | `36 ± 0` | `48` | `2,048` | `282` |
| `G3` tầng ngữ nghĩa | `9` | `0.00` | `7` | `9` | `9` | `9` | `9` |

Từ `65%` đến `78%` các cấu trúc bề mặt thô hoặc đã chuẩn tắc hóa chỉ xuất hiện trong duy nhất một văn phạm. Việc đòi hỏi độ bao phủ bề mặt `100%` không gom nhóm sẽ tạo ra một mục tiêu di động phình to theo quy luật $n^\beta$ với mỗi văn phạm mới được đưa vào, trong khi $N_{\text{core}}(\theta, \gamma, \mathcal{S})$ đi ngang và ổn định ngay từ khoảng $n \approx 25$. Dưới hàm dẫn xuất này, **`131` không phải là một tiên đề**: đó là giá trị thực nghiệm của $N_{\text{core}}$ tại $\theta \approx 8.8\%$ trên các tên được khai báo ở mức `G1` (`21` trên `240` văn phạm) và đồng thời khớp với mức bao phủ `99%` tổng lượng sử dụng khái niệm gộp chung ($N_{99} = 120\text{--}137$ tại `G2`) trên `37` ngôn ngữ được phân tích cú pháp qua *Rosetta Code* (`RosettaCodeData @ 1d475861` [22]) cùng `60` kho mã nguồn mở ghim phiên bản, nơi một ngôn ngữ đơn lẻ ở mức trung vị dành `90%` số nút AST của nó cho vỏn vẹn `25-26` cấu trúc (`28-29` khái niệm khi gộp chung) và nhóm `131` cấu trúc khai báo hàng đầu chỉ chia sẻ `63-66` tên với nhóm `131` cấu trúc sử dụng hàng đầu. [Nghiên cứu #35 (`/papers/ideal-language-derivation/`)](/papers/ideal-language-derivation/) làm tường minh sự phân tầng này bằng cách tách biệt `131` tên bề mặt của `census v1` (được giữ nghiêm ngặt như một bảng ánh xạ bề mặt trung gian) khỏi `64` phần tử sinh trình biên dịch `BondWord(u32)` của `N64` và khỏi tập lõi dẫn xuất đánh chỉ số theo sàn tính toán **`candidate L*_φ`** (`count open`, số lượng mở).

<div id="52-the-64-atom-nucleus-port-and-effect-bonding-and-honest-residuals" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Hạt nhân 64 nguyên tử, liên kết cổng-và-hiệu-ứng cùng các phần dư trung thực

Bên dưới cú pháp bề mặt là **Universal Coding Basis (`UCB v2.0.0 @ 26f9f2a` / `N64`)** ([`/papers/universal-coding-basis/`](/papers/universal-coding-basis/) [23]): `64` phần tử sinh ngữ nghĩa trực giao được tổ chức thành `8` tầng khoa học máy tính (`Value`, `Control`, `State`, `Relational`, `Concurrency`, `Capability`, `Interface`, `Verification`), được bao trùm bởi `24` phân tử phần mềm chuẩn tắc (`0` nguyên tử chết) xuyên suốt **`24` crate `#![no_std]` `#![forbid(unsafe_code)]`** (`ucb-dreaming v1.7.0 @ d1e96a2`, `v1.8.0 @ 37af56b`, `ucb-arrive v1.9.0 @ ee516a5` và `ucb-threebody v2.0.0 @ 26f9f2a`) cùng **`350` văn phạm được đo lường**. Cả tập lõi bề mặt `131` cấu trúc (`census v1`) lẫn hạt nhân ngữ nghĩa `64` nguyên tử đều được trình bày tại đây nghiêm ngặt như **những giả thuyết làm việc đang chịu kiểm nghiệm** (`TBS-F4`), tuyệt nhiên không phải những hằng số bất khả xâm phạm.

Hai chốt bảo vệ cấu trúc giữ cho tấm bản đồ này luôn trung thực:

1. **Giải đáp tính tương đối bản thể học ngữ nghĩa (Turner & Eden).** Turner và Eden [24, 25] chứng minh rằng bản thể học của một ngôn ngữ lập trình sẽ dịch chuyển tùy theo việc người ta chọn ngữ nghĩa biểu thị lý thuyết tập hợp hay ngữ nghĩa lý thuyết kiểu kiến thiết. Hạt nhân `N64` hóa giải sự nhập nhằng này bằng cách định kiểu từng nguyên tử $a \in \{0, \dots, 63\}$ thông qua một **từ giao diện** vận hành `32` bit cụ thể $\iota(a) = \langle \sigma, \text{in}, \text{out}, \text{rd}, \text{wr}, \text{ext}\rangle$ (`BondWord(u32)`, đóng gói toàn bộ `64` từ gọn trong `256 B` trên `11` loại `Unit..Any`) dựa trên các chuyển tiếp trạng thái bước nhỏ [26] và bốn liên kết hợp thành (tuần tự `;`, song song rời nhau kiểu Bernstein $\otimes$ [27], vật mang hợp nhất một chủ sở hữu duy nhất $\&$ và chứng nhân kiểm chứng $\langle g \rangle$), được quyết định bằng $O(|\text{term}|)$ phép toán mặt nạ bit mà không cần liệt kê tổ hợp, được bảo chứng bởi `4` mô-đun không tiên đề phụ trong Lean `4.36.0` (`Bond`, `BondCert`, `Arrive`, `Necessity`), `144 / 144` (`100.0% >= 95%`, Clopper-Pearson `0.0206`) đột biến liên kết `BOND-F3` bị tiêu diệt, và `144 / 144` biên nhận chấp thuận khứ hồi `Landed(m, L)` trên `6` ngôn ngữ (`BOND-F5`, [`/data/bonding-arrive-v1-9-conformance.json`](/data/bonding-arrive-v1-9-conformance.json)).
2. **Đo lường không dựng tường rào xét duyệt.** Constellation **chỉ đo lường; nó không bao giờ từ chối hay kiểm duyệt các ngôn ngữ mới đi vào**. Trong đường ống tiếp nhận chỉ ghi nối thêm (`ucb-arrive v1.9.0 @ ee516a5`), bất kỳ kiểu nút văn phạm nào chưa được ánh xạ bởi bảng cấu-trúc-sang-biểu-thức khả nghịch đều được đưa vào một **tập phần dư tường minh, công bố công khai** thay vì bị gập âm thầm vào một giỏ chứa vạn năng nhằm ngụy tạo độ bao phủ `100%` mang tính tautology. Tính đầy đủ có nghĩa là không có bất kỳ điều thiết yếu nào bị vứt bỏ trong im lặng.

<div id="6-expressiveness-efficacy-and-redundancy-as-measuring-tools" class="anchor-alias" aria-hidden="true"></div>

## 6. Tính biểu đạt, hiệu lực và độ dư thừa trong vai trò khí cụ đo lường

Thay vì biến việc so sánh ngôn ngữ thành những cuộc tranh cãi phe phái hay các cổng loại trừ, Lời giải Bài toán Ba vật thể định nghĩa ba tọa độ định lượng trên ngôn ngữ $L$, tác vụ $t$ và kết cấu tính toán $f$:

<div id="61-expressiveness-elf-capped-by-shipped-silicon" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Tính biểu đạt $E(L, f)$: bị chặn trên bởi silicon thương mại hóa

Ở cấp độ ngôn ngữ, tính biểu đạt cân bằng theo tầng $E(L) \in [0, 1]$ đo mức độ bao phủ trung bình của các khái niệm được khai báo ($D_L$) và được sử dụng tích cực ($U_L$, tỷ phần nút $\ge 10^{-4}$) trên bảy tầng ngữ nghĩa phi từ vựng (`control`, `state`, `data`, `concurrency`, `capability`, `interface`, `verification`):

$$E(L) = \frac{1}{7} \sum_{s=1}^{7} \frac{|(D_L \cup U_L) \cap K_s|}{|K_s|}.$$

Điều cốt yếu là **tính biểu đạt hệ thống hiện thực hóa** là một hàm kết hợp của cả ngôn ngữ lẫn kết cấu phần cứng:

$$E(L, f) = \frac{1}{7} \sum_{s=1}^{7} \frac{|(D_L \cup U_L) \cap \text{Native}(f) \cap K_s|}{|K_s|},$$

trong đó $\text{Native}(f)$ là tập con các nguyên hàm được kết cấu $f$ hỗ trợ trực tiếp mà không rơi vào bẫy mô phỏng bằng phần mềm. Sự chọn lọc thị trường của nhà cung cấp ([Mục 4.3](#43-market-selection-gap-hardware--mathematics)) làm co hẹp $\text{Native}(f)$: ngay cả khi một ngôn ngữ biểu đạt mạch lạc các bộ tích lũy khoảng chính xác, con trỏ gắn thẻ năng lực hay rào chắn tất định hạt mịn, tính biểu đạt hiện thực hóa $E(L, f)$ vẫn bị chặn trên bởi những gì các hãng silicon thực sự xuất xưởng, chứ không chỉ bởi những gì vật lý cho phép.

<div id="62-efficacy-flf-landauer-multiples-per-unit-of-meaning" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Hiệu lực $F(L, f)$: bội số Landauer trên mỗi đơn vị ý nghĩa

Việc mở rộng Mệnh đề 5 của [1] (*tính đúng đắn là tiền điều kiện; số joule sắp thứ tự các ứng viên đạt chuẩn*) sang các ngôn ngữ đòi hỏi một mẫu số không bị lỗi thời mỗi khi quang khắc CMOS thu nhỏ kích thước. Theo Landauer [13] và thực nghiệm kiểm chứng của Bérut cùng cộng sự [14] (song hành với các bể nhiệt phản hồi phi cân bằng gần đây [28] và giới hạn xóa thông tin trên DRAM silicon [29]), chúng tôi biểu diễn năng lượng bằng **bội số Landauer** không thứ nguyên tại nhiệt độ bể nhiệt $T$:

$$\Lambda(L, t, f) = \frac{E_{\text{meas}}(L, t, f)}{k_B T \ln 2}, \qquad E_L(300\text{ K}) = 2.870979 \times 10^{-21}\text{ J/bit},$$

được chuẩn hóa trên mỗi **đơn vị ý nghĩa** không thể thay thế lẫn nhau $M(t)$ (số lượng cấu trúc chuẩn tắc hoặc lượng thông tin đầu ra bắt buộc $I(t)$ của đặc tả tác vụ $t$). Phép phân rã $\Lambda(L, t, f) = N_{\text{ops}}(L, t) \cdot \sigma_f$ tách biệt công việc của ngôn ngữ/chuỗi công cụ $N_{\text{ops}}$ khỏi hệ số chất nền $\sigma_f = J_{\text{op}}(f) / E_L$. Hiệu lực tương đối so với mốc chuẩn C trên cùng chất nền $f$ là $F(L, f) = 1 / \rho(L, f)$, trong đó $\rho(L, f) = \Lambda(L, f) / \Lambda(\text{C}, f)$.

Khi áp dụng thấu kính biên tập tường minh $E(L) \ge 0.50 \land \rho(L, f) \le 4.0$ ($F \ge 0.25$) trên đoàn hệ `40` ngôn ngữ thuộc Computer Language Benchmarks Game (`CLBG`) của Pereira và cộng sự [30] (`Haswell i5-4460` `RAPL` CPU + DRAM), kết quả bộc lộ cả khả năng phân tách mạnh mẽ lẫn độ nhạy theo phép tổng hợp cần được trình bày minh bạch:

- **Bảng tổng toàn bộ bộ chuẩn (`Pereira 2021` tổng năng lượng trung bình cộng Bảng 4, `selected21`):** Chọn ra **`21` ngôn ngữ**, gồm `14` ngôn ngữ đo trực tiếp (`C` $\rho = 1.00$ ở mức $2.02 \times 10^{22}$ $E_L$/tác vụ, `Rust` $1.03$, `C++` $1.34$, `Ada` $1.70$, `Java` $1.98$, `Pascal` $2.14$, `Common Lisp` $2.27$, `OCaml` $2.40$, `Fortran` $2.52$, `Swift` $2.79$, `Haskell` $3.10$, `C#` $3.14$, `Go` $3.23$, `Dart` $3.83$) cộng thêm `7` ngôn ngữ đưa vào tạm thời có gắn cờ `needs_measurement` (`D`, `Nim`, `Scala`, `Kotlin`, `Zig`, `Clojure`, `Julia`), đồng thời xếp xuống dưới ngưỡng các ngôn ngữ `F#` ($4.13$), `JavaScript` ($4.45$), `Racket` ($7.91$), `TypeScript` ($21.50$), `PHP` ($29.30$), `Erlang` ($42.23$), `Ruby` ($69.91$), `Python` ($75.88$) và `Perl` ($79.58$).
- **Độ nhạy trung bình nhân trên nhật ký thô (`selected23` trong `ucb-threebody`, [`/data/landauer-v3-40.jsonl`](/data/landauer-v3-40.jsonl)) [31]:** Tính toán lại trung bình nhân Fleming-Wallace trên các nhật ký `RAPL` thô theo từng tác vụ của `greensoftwarelab/Energy-Languages @ 1356528` (`6-10` tác vụ, loại bỏ các lượt tràn bộ đếm để không một bài chuẩn nặng đơn lẻ nào chi phối toàn cục) chọn ra **`23` ngôn ngữ** (`selected23`): `F#` ($4.13 \to 2.67$), `JavaScript` ($4.45 \to 3.26$) và `TypeScript` ($21.50 \to 3.74$ trên `6` tác vụ) đi xuống dưới ngưỡng $\rho = 4.0$, trong khi `Dart` dịch chuyển lên $4.48$, với `Haskell`, `JavaScript`, `TypeScript` và `Dart` nằm ngay trên ranh giới nhạy cảm khi lược bỏ từng tác vụ (leave-one-task-out).
- **Lưu ý phương pháp luận về môi trường thực thi và chuỗi công cụ:** Như van Kempen cùng cộng sự [32] chỉ ra trong các phân tích đối chứng lại, chênh lệch năng lượng giữa các ngôn ngữ phần lớn phản ánh môi trường thực thi (runtime), lưu lượng bộ nhớ và lựa chọn hiện thực hóa hơn là bản thân nhãn cú pháp tách biệt; các ngôn ngữ họ hàng ước tính gián tiếp tuyệt đối không bao giờ được trộn lẫn với số đo `RAPL` trực tiếp hoặc số đo điện trở shunt DC.

<div id="63-redundancy-rl-shannon-and-kolmogorov-proxies" class="anchor-alias" aria-hidden="true"></div>

### 6.3 Độ dư thừa $R(L)$: các xấp xỉ Shannon và Kolmogorov

Tọa độ thứ ba đo lường sự đa dạng bề mặt chỉ bổ sung đường cú pháp (syntactic sugar) [33, 34] chứ không tạo thêm sự phân biệt ngữ nghĩa:

1. **Độ dư thừa cấu trúc Shannon đo được [12]:** Trên các văn phạm đã đo của Constellation với $C(L)$ cấu trúc có mặt và entropy sử dụng cấu trúc $H(L) = -\sum_c p_c \log_2 p_c$, độ dư thừa bề mặt là $R_{\text{Shannon}}(L) = 1 - H(L) / \log_2 C(L)$.
2. **Độ dư thừa thuật toán kiểu Kolmogorov được đề xuất:** Vì entropy Shannon tính trên nhãn nút AST không thể phân biệt liệu mười từ khóa vòng lặp khác nhau có cùng biên dịch về duy nhất một máy trạng thái hay không, chúng tôi đề xuất đại lượng đồng hành mang tính thuật toán $R_K(L; P) = 1 - K(\text{Form}(P)) / |P_L|$, được vận hành hóa ngay từ đầu bằng một **đại lượng đại diện khả tính**:

$$\widehat{R}_K(L; P) = 1 - \frac{\bigl|\text{zstd}\bigl(\text{canon\_dag}(\text{lift}_L(P))\bigr)\bigr|}{\bigl|\text{zstd}(\text{norm\_ast}_L(P))\bigr|},$$

so sánh số byte đã nén của DAG `BondWord` chuẩn tắc với số byte đã nén của AST bề mặt chuẩn hóa trên các kho ngữ liệu tác vụ Rosetta tương ứng (`TBS-F3`). Cả ba tọa độ ($E$, $F$ và $R$) đều là khí cụ giúp nhìn rõ các đánh đổi thiết kế, không bao giờ là bức tường cấm đoán việc dùng một ký pháp có độ dư thừa cao hay định kiểu động ở ranh giới giao tiếp với con người miễn là phép chiếu của nó đáp xuống hạt nhân đã kiểm chứng một cách trọn vẹn.

<div id="7-hardware-as-an-agent-constrains-and-selects" class="anchor-alias" aria-hidden="true"></div>

## 7. Phần cứng với tư cách tác nhân: ràng buộc và chọn lọc

Phần cứng không phải cát vô tri trung lập mà cũng chẳng phải một chi tiết hiện thực hóa thứ yếu. Mỗi dòng chip thương mại đều hiện thân cho một luận đề về việc phép toán nào xứng đáng được cấp đường dây dẫn riêng và phép toán nào phải gánh khoản thuế `100×-10,000×` cho việc nạp lệnh, tệp thanh ghi và lưu lượng DRAM trên các nhân đa dụng. Khi `GEMM` của học sâu thống lĩnh nguồn vốn đầu tư mạo hiểm và vốn của các tập đoàn siêu quy mô, lộ trình phát triển silicon càng đào sâu vào các mảng nhân-tích lũy đặc độ chính xác thấp trong khi bỏ đói phần còn lại của cơ sở tính toán.

<div id="71-verified-historical-precedent-dedicated-fft-silicon" class="anchor-alias" aria-hidden="true"></div>

### 7.1 Tiền lệ lịch sử đã kiểm chứng: silicon chuyên dụng cho FFT

Lịch sử điện toán đã ghi nhận rõ điều gì xảy ra khi một phép biến đổi toán học nền tảng bước ra khỏi các vòng lặp phần mềm đa dụng để đi vào kiến trúc phần cứng chuyên dụng. Dựa nghiêm ngặt trên các số đo định thời sơ cấp đã kiểm chứng:

| Nền tảng và chế độ thực thi | `FFT` phức 32 điểm | `FFT` phức 64 điểm | `FFT` phức 128 điểm | `FFT` phức 256 điểm | Hệ số tăng tốc ở 256 điểm so với `8088` / `68010` | Nguồn sơ cấp |
|---|---|---|---|---|---|---|
| **Intel `8088` @ `4.77 MHz`** (C biên dịch, vi xử lý đa dụng) | - | - | `190 ms` | **`440 ms`** | `1.0×` / `0.25×` | Angus & Whitaker `1987`, tr. `1145` [35] |
| **Motorola `68010` @ `10 MHz`** (C biên dịch, vi xử lý đa dụng) | - | - | `50 ms` | **`110 ms`** | `4.0×` / `1.0×` | Angus & Whitaker `1987`, tr. `1145` [35] |
| **TI `TMS32010` @ `20 MHz`** (`DSP` đơn chip, hợp ngữ viết tay) | **`272 µs`** (*EDN* `1982` [36]) | **`555 µs`** | `7 ms` | **`16 ms`** | **`27.5×`** / **`6.9×`** | TI `SPRU011` `1986`, Bảng `2-3` [37]; [35] |
| **TI `TMS320C25`** (`DSP` đơn chip `CMOS`, vòng lặp cơ số 2 / cơ số 4) | - | **`217 µs`** | - | **`3.44 ms`** (`1.5 ms` cơ số 4) | **`127.9×`** / **`32.0×`** (`293×` cơ số 4) | TI `SPRU011` `1986`, Bảng `2-3`, tr. `2-13` [37] |

Việc chuyển các phép biến đổi Fourier phức cỡ vừa lên những bộ xử lý tín hiệu số `TMS320` đời đầu đã kéo sập độ trễ thực thi từ hàng trăm mili-giây trên các vi xử lý đa dụng xuống chỉ còn vài mili-giây đối với khung `256` điểm (`440 ms` và `110 ms` giảm xuống còn `16 ms` và `3.44 ms`, tức **mức giảm từ `27.5×` đến `127.9×`**) và xuống tới **hàng trăm micro-giây** đối với các khung `32` và `64` điểm (`272 µs` [36]; `555 µs` và `217 µs` [37]), qua đó mở khóa hàng loạt ứng dụng hạ nguồn như mã hóa tiếng nói thời gian thực, sonar, modem và chẩn đoán hình ảnh y khoa.

**Lưu ý phương pháp luận:** Các số đo thời gian của `8088` và `68010` trong Angus và Whitaker [35] đo chương trình C biên dịch năm `1987`, trong khi các số đo của `TMS320` trong `SPRU011` [37] và Cushman [36] là bài chuẩn của nhà sản xuất cho các thường trình hợp ngữ viết tay. Do đó, mỗi tỷ số đều so sánh một **nền tảng cộng với chuỗi công cụ đặc thù của nó**, chứ không phải vật lý transistor trần trụi tách rời. Ngay cả khi nêu rõ lưu ý đó một cách sòng phẳng, bài học cấu trúc vẫn giữ nguyên giá trị: đường dữ liệu bản địa dành cho một nguyên hàm tối giản sẽ làm thay đổi tận gốc những ứng dụng hạ nguồn nào trở nên khả thi về mặt vật lý.

![Biểu đồ hai khung so sánh thời gian thực thi FFT phức 256 điểm trong lịch sử đã kiểm chứng giữa 8088, 68010, TMS32010 và TMS320C25 với bảng kiểm kê Periodic Stack gồm 265 nguyên hàm tối giản thuộc 34 họ (33 ô đã có silicon thương mại so với 232 khoảng trống phần cứng chưa được chế tạo).](/figures/three-body-solution/market-selection-stack-gaps.svg)

*Hình 2. Trái: các số đo thời gian `FFT` sơ cấp đã kiểm chứng ([35, 36, 37]) cho thấy sự sụp giảm độ trễ `27.5×-127.9×` của tổ hợp nền-tảng-cộng-mã khi một thuật toán có được silicon đường dữ liệu chuyên dụng. Phải: kiểm kê chuẩn tắc của Periodic Stack (`265` nguyên hàm thuộc `34` họ đại số: `33` ô silicon đã lấp đầy so với `232` khoảng trống chưa chế tạo), phơi bày khoảng trống chọn lọc thị trường.*

<div id="72-the-periodic-stack-and-provenance-labeled-energy-observability" class="anchor-alias" aria-hidden="true"></div>

### 7.2 Periodic Stack và khả năng quan sát năng lượng gắn nhãn nguồn gốc

Để thấy rõ những gì thị trường lấy `GEMM` làm trung tâm ngày nay đang bỏ lại phía sau, [The Periodic Stack](https://compute.openie.dev/stack) (tham chiếu chuẩn tắc `2026-04-08`) phân loại các phép toán tính toán dọc theo sáu tọa độ đại số và nhiệt động lực học:

- **`265` nguyên hàm tối giản** được tổ chức thành **`34` họ đại số**;
- **`33` ô (`12.5%`) đã có silicon chuyên dụng thương mại**, tập trung dày đặc quanh đại số tuyến tính đặc, số học nguyên chuẩn/dấu phẩy động IEEE, các hàm băm mật mã và đóng khung gói tin;
- **`232` khoảng trống phần cứng tường minh (`87.5%`)**, hỗ trợ các tiên đoán ô trống theo phong cách Mendeleev ở bất cứ nơi nào một ô chưa chế tạo nằm kề sát các ô láng giềng đã có phần cứng trong không gian tọa độ.

Nằm ở nền tảng của mọi phép so sánh chất nền là **nguyên tắc nguồn gốc năng lượng nghiêm ngặt**. Mọi con số trong hệ sinh thái đều mang một trong bốn nhãn không thể hoán đổi cho nhau: `measured_j` (điện trở shunt vật lý gắn ngoài trên đường nguồn DC như `TI INA3221`, `TI INA238` hoặc `TI INA260`, không bao giờ cộng gộp ngang qua các IC shunt khác nhau), `reported_j` (các bộ đếm tích hợp trên chip như `RAPL` hoặc `IOReport`), `est_j` (các mô hình giải tích cổng/điện dung hoặc mô phỏng Monte Carlo) hoặc `unmetered` (chứng minh hình thức và số đếm cú pháp). Chẳng hạn, công trình năm `2026` gần đây về bộ nhớ xoáy siêu dẫn [38] đo mức tiêu tán dưới kích thích liên tục thấp hơn $k_B T \ln 2$ trong khi suy ra công xóa bit từ mô phỏng số (`~5×` sàn Landauer ở tần số `150 kHz`); trong sổ cái của chúng tôi, kết quả đó được ghi nhận nghiêm ngặt là *mô hình hóa* (`est_j`), không bao giờ là `measured_j`. Ở bất cứ đâu một cấu trúc lặp lại chấp nhận một bảng chuẩn tắc hoặc dạng mạch đã kiểm chứng, phép tra cứu tất định (`9.17 nJ` động ròng `measured_j` trên `TI INA3221` trong [`/papers/rce-form-jepa/`](/papers/rce-form-jepa/) [39]; `28.98 nJ` `measured_j` tại `VIN` trên `TI INA238` trong [`/papers/formulaic-mastery-dreaming/`](/papers/formulaic-mastery-dreaming/) [40]) đều đánh bại quá trình sinh token ngẫu nhiên hơn bảy bậc độ lớn, dành riêng suy luận sinh tạo nghiêm ngặt cho các phần dư mới lạ chưa từng gặp.

<div id="8-closing-all-three-gaps-completeness-as-a-moat" class="anchor-alias" aria-hidden="true"></div>

## 8. Khép kín cả ba khoảng trống; tính đầy đủ như một hào lũy cạnh tranh

Hai nguyên lý kỹ thuật chi phối phác đồ này: **công thức thay vì liệt kê** (khám phá và kiểm chứng bất biến chuẩn tắc một lần duy nhất, rồi thực thi hoặc tra cứu nó trong thời gian $O(1)$ thay vì lấy mẫu lại từng token ở mỗi lần gọi [40, 41]) và **chủ nghĩa tối giản** (duy trì hệ cơ sở trực giao nhỏ nhất mà các phép hợp thành định kiểu của nó bao trùm miền mục tiêu mà không gây thất thoát ngữ nghĩa âm thầm [23]).

Việc khép kín cả ba cạnh của [Hình 1](#1-from-diagnosis-to-prescription) ghép đôi từng dạng thức hỏng hóc với một phép kiểm tra bằng máy cụ thể:

1. **Khép kín Ý định $\leftrightarrow$ Ngôn ngữ:** Các đặc tả `EARS` cô lập ngữ cảnh (`Spec` $\perp$ `Impl`) ghép đôi với các cospan thứ nguyên `SI` `7` cơ sở và bao hình thang đo (`ucb-cospan`, bắt lỗi lệch đơn vị ngay tại thời điểm liên kết) cùng lò luyện tiêu diệt `512 / 512` đột biến AST ngữ nghĩa, trong khi `ucb-arrive` ghi nhật ký mọi cấu trúc chưa ánh xạ vào một sổ cái phần dư tường minh.
2. **Khép kín Ngôn ngữ $\leftrightarrow$ Kết cấu:** Kiểm tra cổng-và-hiệu-ứng hợp thành bằng `BondWord(u32)` (`I1` đồng cấu dấu vết, `I2` ghi cục bộ theo tầng, `I3` trung gian hoàn toàn bị chi phối bởi chốt chặn, `I4` định kiểu chứng nhân, `I5` tính duy nhất dạng chuẩn tắc `BLAKE3`) ghép đôi với biên nhận phép chiếu năm thành phần `Landed(m, L)` đòi hỏi phép nâng khứ hồi chính xác theo từng tầng $\pi_\sigma(\text{lift}_L(\text{project}_L(m))) = \pi_\sigma(\text{fp}(m))$, đẳng thức `CID`, tiêu diệt đột biến liên kết trong $L$, bất biến alpha qua `10` phép đổi tên và nhãn nguồn gốc năng lượng `M6`.
3. **Khép kín Phần cứng $\leftrightarrow$ Toán học (tính đầy đủ như một hào lũy cạnh tranh):** Periodic Stack làm cho khoảng trống chọn lọc thị trường hiện rõ: **sự phổ biến thương mại không đồng nghĩa với tính đầy đủ của hệ cơ sở**. Chúng tôi phát biểu luận điểm chiến lược trung tâm đồng thời là tiên đoán có thể kiểm nghiệm của bài báo này: *bất kỳ ai hiện thực hóa các ô nguyên hàm còn thiếu bằng phần cứng khả tính có thể kiểm chứng và tiêu thụ ít năng lượng, trải rộng từ các lớp phủ FPGA (ngân hàng `VAULT16` `LUT6` [41]), các macro ASIC trên xưởng đúc mở (`Liquid Silicon` trên `14` đích chế tạo xuống tới hậu bố cục `SkyWater 130 nm` [42]) cho đến các kết cấu lập lịch tất định, người đó sẽ giành chiến thắng trong tính toán tổng quát cả về số joule đến khi hoàn tất lẫn độ trễ hạ nguồn*. Các kết cấu phần cứng cần được xếp hạng theo số ô khoảng trống của Periodic Stack đã khép kín và số joule hoàn tất đã kiểm chứng, chứ không phải theo chỉ số `TOPS` đỉnh trên một nhân tính toán đơn lẻ vốn đã sẵn người mua.

<div id="81-one-worked-turn-of-the-ratchet-on-existing-receipts" class="anchor-alias" aria-hidden="true"></div>

### 8.1 Một vòng siết bánh cóc hoàn chỉnh trên các biên nhận hiện có

Để minh họa Định nghĩa 1 mà không bịa đặt các con số tương lai, chúng tôi lần theo một nấc siết bánh cóc đã hoàn tất bằng những tạo tác đã được kiểm toán hiện có xuyên suốt [`/papers/rce-form-jepa/`](/papers/rce-form-jepa/) [39], [`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/) [43] và [`/papers/lut-adapt/`](/papers/lut-adapt/) [41]:

- **Đầu vào lượt chu trình ($s_k$):** Một đặc tả đầu vào đi tới dưới dạng tác vụ phần dư chưa từng gặp (tổng hợp lạnh `RepoFormJepa` đo trên điện trở shunt đường nguồn DC vật lý `TI INA3221` của NVIDIA Jetson AGX Thor: **`0.357 J` động ròng `measured_j`**, `3.619 J` tổng gộp; hoặc đối với bài toán lập lịch luồng dữ liệu `167.77M` phần tử trên `8` luồng tại trục `R5`, các lịch trình cơ sở do `LLM` sinh ra tiêu thụ mức `measured_j` trên `TI INA238` cao gấp `5.705×` trong khi bốn lịch trình ứng viên đạt điểm cao hơn lại ẩn chứa nguy cơ tranh chấp bộ nhớ dùng chung hoặc xung đột ngân hàng bộ nhớ [43]).
- **Kiểm tra trên cả ba giao diện:** (i) *Ý định-ngôn ngữ:* các chương trình ứng viên được tước bỏ định danh để đưa về các `Form` De Bruijn (`0.0` độ trôi đổi tên alpha giữa Rust, Python và C) rồi kiểm tra đối chiếu với các đầu dò vào/ra `EARS`; (ii) *Ngôn ngữ-kết cấu:* các bộ phân tích tĩnh R1-R5 của `ucb-fabric` từ chối trọn vẹn `4 / 4` lịch trình điểm cao nhưng nguy hiểm ngay trước khi thực thi [43]; (iii) *Phần cứng-toán học:* tạo tác đã kiểm chứng sống sót được định địa chỉ theo nội dung bằng `BLAKE3` và hạ bậc xuống các khe `SRAM` `LUT6` của `G0` / `VAULT16` thời gian hằng thay vì bị bỏ lại trong không gian token tự hồi quy [39, 41].
- **Đầu ra lượt chu trình ($s_{k+1}$):** Các hiểm họa giao diện chưa kiểm tra trên đường dẫn được chấp nhận giảm xuống `0` (`4 / 4` ứng viên tranh chấp/xung đột bị từ chối); ô nguyên hàm tra cứu/định tuyến của Periodic Stack được vận dụng trực tiếp (kho `SRAM` `Beneš-LUT6` `VAULT16` dung lượng `64.00 KB` phát lại chính xác `1,464 / 1,464` nhiễu loạn đã kết tinh [41]); và năng lượng thực thi lặp lại trên đúng đường nguồn `TI INA3221` đó của Jetson AGX Thor sụt giảm từ **`0.357 J` xuống còn `9.17 nJ` động ròng `measured_j`** (`0.164 µJ` tổng gộp, tức **mức giảm động `38.9M×` theo `measured_j`** trên cùng thiết bị đo, trong khi vẫn giữ tách biệt nghiêm ngặt không trộn lẫn giữa `TI INA3221`, mức `12.226 J` `measured_j` lập lịch trên `TI INA238`, mức `reported_j` từ `RAPL` máy chủ và mức `est_j` giải tích). Mọi lời gọi kế tiếp đều thừa hưởng biên nhận đã kiểm chứng trong thời gian $O(1)$. Toàn bộ sáu tiêu chí bác bỏ (`TBS-F1..TBS-F6`), sự phân tầng hạt nhân khả biểu đạt vĩ mô theo Felleisen [34] và các bảng Landauer `v3` `selected21`/`selected23` đều thực thi tất định trong `ucb-threebody` (`UCB v2.0.0 @ 26f9f2a`, [`/data/threebody-v2-0-conformance.json`](/data/threebody-v2-0-conformance.json), [Phòng thực hành hướng dẫn #23](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar), [Bộ tái lập #25](/replication/#ucb-v2-0-threebody-arrive-lstar)) và hiển thị trực tiếp trên `Commons Scholar v93` (`v0.67.0 @ 3ac6b9b`, `78` công cụ Model Context Protocol (`MCP`), [`https://scholar.askdavidc.ai/threebody`](https://scholar.askdavidc.ai/threebody)), `JouleDB v0.40.0` (`@ 0ecbd2c`, `132` công cụ `MCP`, `CAS` `67` định dạng, Succinct Range Filter (`SURF` / `SuRF`), `FastLanes-1024`, `CDC` `DBSP` `3` bảng, `298.9 ms` trên `TPC`-H `SF = 1.0` và `1.34×` ở `SF = 10.0`, `8 / 8` `PG18` `OLTP` đạt `20.9k TPS`), `MathGround v82.0.0` (`@ 741afa4`, `HMI` `10.6`, `512` công cụ `MCP`, `1,032` trụ cột, `356` đợt sóng, `81` cổng kiểm chứng, `570` chứng minh sáu hạt nhân trong Lean `4.36.0`) và `Wateringhole v0.91.0` (`@ 320bea83`, `221` công cụ, `204` công cụ `MCP`, `102` ứng dụng).

<div id="9-conclusion" class="anchor-alias" aria-hidden="true"></div>

## 9. Kết luận

Ba vật thể của điện toán (con người, phần mềm như lý thuyết được mã hóa và phần cứng như tác nhân vừa ràng buộc vừa chọn lọc) chỉ duy trì được cấu hình ổn định khi mọi giao diện nối giữa chúng đều tường minh, được kiểm tra bằng máy và được định giá bằng những joule gắn nhãn nguồn gốc. Yêu cầu đó mở rộng trực diện sang cả **khoảng trống chọn lọc thị trường** giữa silicon và toán học, nơi sự tập trung của các nhà cung cấp vào một nhân tính toán ăn khách duy nhất đã bỏ lại `232` trên `265` nguyên hàm tính toán không được chế tạo và âm thầm làm lệch hướng những gì lý thuyết thử nghiệm tiếp theo. Việc khép kín những khoảng trống ấy, thay vì chỉ đào sâu thêm lát cắt `GEMM` đương nhiệm, chính là hàm cưỡng bức vật lý dẫn tới trí tuệ tổng quát hiệu quả năng lượng. [The Language Constellation](/constellation/) và [The Periodic Stack](https://compute.openie.dev/stack) cung cấp bộ khí cụ mở cho thấy rõ qua từng vòng quay bao nhiêu phần của chu trình đã khép lại và bao nhiêu phần vẫn còn đang mở chờ được xây dựng.

<div id="10-open-questions-and-falsifiers" class="anchor-alias" aria-hidden="true"></div>

## 10. Các câu hỏi mở và tiêu chí bác bỏ

Toàn bộ sáu tiêu chí bác bỏ đều được ấn định cố định trước khi tiến hành các lượt chạy thực nghiệm nhằm kiểm tra chúng:

| ID | Quan sát đăng ký trước | Điều bị bác bỏ |
|---|---|---|
| **TBS-F1** | Qua các lượt chu trình liên tiếp trên một tải công việc đa vật thể cố định, cả số joule đến khi hoàn tất có cùng nguồn gốc đo $J_k$ lẫn tỷ phần giả định giao diện chưa kiểm tra $u(s_k)$ đều không giảm | Mô hình siết chặt bánh cóc tại [Mục 3](#3-the-directed-cycle-and-the-ratchet) |
| **TBS-F2** | Tính biểu đạt kết hợp ngôn ngữ-kết cấu $E(L, f)$ sắp thứ tự các ngôn ngữ theo kết quả lỗi và năng lượng hạ nguồn không tốt hơn mốc chuẩn tầm thường (chỉ đếm số lượng cấu trúc thô $C(L)$) | Tính biểu đạt tại [Mục 6.1](#61-expressiveness-elf-capped-by-shipped-silicon) trong vai trò khí cụ chẩn đoán |
| **TBS-F3** | Cả độ dư thừa Shannon $R_{\text{Shannon}}(L)$ lẫn đại lượng đại diện DAG chuẩn tắc nén $\widehat{R}_K(L; P)$ đều không phân tách được các ngôn ngữ vượt ra ngoài tỷ số thô giữa bề mặt và cấu trúc $N/C$ | Tọa độ độ dư thừa và đại lượng đại diện Kolmogorov tại [Mục 6.3](#63-redundancy-rl-shannon-and-kolmogorov-proxies) |
| **TBS-F4** | Một nguyên hàm ngữ nghĩa cần thiết cho một chương trình vận hành thực tế đã đo đạc không thể biểu diễn được trên tập lõi bề mặt `131` cấu trúc hoặc không thể định kiểu trên hạt nhân `BondWord` `64` nguyên tử mà không gây thất thoát ngữ nghĩa âm thầm (`BOND-F1` / `BOND-F5`) | Giả thuyết cơ sở `131` cấu trúc / `64` nguyên tử hiện hành được nêu tại [Mục 5](#5-the-constellation-as-the-map) (đòi hỏi hiệu chỉnh lại hệ cơ sở, nhưng không bác bỏ khung đo lường) |
| **TBS-F5** | Một cuộc kiểm toán sự cố thực nghiệm trên vòng lặp tính toán đa vật thể phát hiện ra những hỏng hóc mang tính hệ thống không thể quy về bất kỳ giao diện nào trong ba giao diện (`intent-language`, `language-fabric`, `market-selection`) khi từng vật thể tự thân đã nhất quán nội tại | Mô hình giải thích theo giao diện ba vật thể tại [Mục 2](#2-the-three-bodies-redefined) và [Mục 4](#4-three-failure-modes-one-per-interface) |
| **TBS-F6** | Các kết cấu tính toán hiện thực hóa tỷ phần lớn hơn trong số `232` ô khoảng trống của Periodic Stack không thể hiện bất kỳ lợi thế đo lường được nào về số joule đến khi hoàn tất (`measured_j`) hay độ trễ ứng dụng hạ nguồn so với những kết cấu chỉ đào sâu phép nhân ma trận đặc ở cùng ngân sách diện tích silicon và công suất | Luận điểm tính đầy đủ như một hào lũy cạnh tranh và phác đồ tại [Mục 7](#7-hardware-as-an-agent-constrains-and-selects) cùng [Mục 8](#8-closing-all-three-gaps-completeness-as-a-moat) |

Bốn câu hỏi nền tảng mở đi kèm các tiêu chí bác bỏ này để tiếp tục khảo cứu:

1. **Dạng bước toàn phần đối chiếu với tính đầy đủ đánh chỉ số theo sàn tính toán (được giải quyết trong [Nghiên cứu #35](/papers/ideal-language-derivation/)).** Một `Form` chuẩn tắc của `RCE` cưỡng chế tính dừng trên mọi bước chuyển tiếp và không bổ sung sức mạnh băng ghi nội bộ vô hạn, trong khi văn xuôi kinh điển thường đánh đồng tính biểu đạt với tính đầy đủ Turing năm `1936` ($\varphi_1$). Việc đánh chỉ số tường minh cho tính đầy đủ theo sàn tính toán $\varphi$ của nó sẽ hóa giải sức căng đó: các vành đai kiểm chứng toàn phần của `RCE` (`G0..G4`) và `Linux eBPF` cư trú tại các sàn con khả quyết thời gian hữu hạn, các vòng lặp sự kiện mở cư trú tại sàn hữu hạn trạng thái + tương tác ($\varphi_3$, không bị chặn về thời gian nhưng hữu hạn về trạng thái nội bộ), còn sự chọn lọc thị trường tác động từ bên ngoài như một điều kiện biên tiếp nhận phi ác ý được hiệu chỉnh đối chiếu với `candidate L*_φ`.
2. **Độ mịn của vật thể Phần mềm.** Liệu `Phần mềm = các ngôn ngữ như lý thuyết được mã hóa` có phải là một vật thể đơn nhất rành mạch, hay các dạng thức hỏng hóc thực nghiệm buộc ta phải tách nó thành một hệ bốn vật thể phân biệt giữa *đặc tả ngôn ngữ khai báo* và *trình biên dịch hạ bậc tối ưu hóa*?
3. **Tính toán trực tiếp $E(L, f)$ và $F(L, f)$ không qua ước tính gián tiếp.** Trước thực tế tính đồng thời và kiểm chứng bị che giấu trong thư viện (`< 0.5%` số nút cú pháp) cùng phương sai chuỗi công cụ giữa các bộ chuẩn [32], giao thức tối thiểu nào kết hợp phân tích tĩnh có phân giải lời gọi với bộ đếm phần cứng không cần quyền root (các lệnh `perf` ghép đôi với điện trở shunt DC vật lý) sẽ giúp $E(L, f)$ và $F(L, f)$ chuẩn hóa theo Landauer tính toán trực tiếp được trên toàn bộ `240` ngôn ngữ lập trình với không một hàng ước tính gián tiếp nào?
4. **Cơ chế khuyến khích nhà cung cấp khép kín khoảng trống.** Quy tắc công bố mở, quy định mua sắm dựa trên bộ chuẩn đánh giá hay mô hình kinh tế chuyến thoi silicon đa dự án nào (`SKY130`, `SG13G2`, `GF180`, hoặc các lớp phủ khả tái cấu hình `LUT6`) sẽ khiến việc khép kín các ô khoảng trống trên `Periodic Stack` trở nên rẻ hơn về mặt thương mại đối với một hãng phần cứng so với việc chế tạo thêm một thế hệ ô tính toán `GEMM` đặc nữa?

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Tài liệu tham khảo

<ol data-refs>
<li>Open Interface Engineering, "The Pursuit of AGI Resolves the Three-Body Problem in Computing," 2026. <a href="/papers/three-body/">/papers/three-body/</a></li>
<li>Mars Climate Orbiter Mishap Investigation Board, <i>Phase I Report</i>, National Aeronautics and Space Administration, November 1999. <a href="https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf">https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf</a></li>
<li>J.-L. Lions et al., <i>Ariane 5: Flight 501 Failure, Report by the Inquiry Board</i>, Paris, 19 July 1996. <a href="https://esamultimedia.esa.int/docs/esa-x-1819eng.pdf">https://esamultimedia.esa.int/docs/esa-x-1819eng.pdf</a></li>
<li>H. Wright, "Hyrum's Law," in T. Winters, T. Manshreck, and H. Wright (eds.), <i>Software Engineering at Google</i>, O'Reilly, 2020, ch. 1 and ch. 8. <a href="https://www.hyrumslaw.com/">https://www.hyrumslaw.com/</a></li>
<li>J. Spolsky, "The Law of Leaky Abstractions," <i>Joel on Software</i>, 11 November 2002. <a href="https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/">https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/</a></li>
<li>P. Zave and M. Jackson, "Four dark corners of requirements engineering," <i>ACM Transactions on Software Engineering and Methodology</i> 6(1), pp. 1-30, 1997. doi:<a href="https://doi.org/10.1145/237432.237434">10.1145/237432.237434</a></li>
<li>M. E. Conway, "How do committees invent?," <i>Datamation</i> 14(4), pp. 28-31, April 1968.</li>
<li>D. L. Parnas, "On the criteria to be used in decomposing systems into modules," <i>Communications of the ACM</i> 15(12), pp. 1053-1058, 1972. doi:<a href="https://doi.org/10.1145/361598.361623">10.1145/361598.361623</a></li>
<li>H. Poincaré, "Sur le problème des trois corps et les équations de la dynamique," <i>Acta Mathematica</i> 13, pp. 1-270, 1890.</li>
<li>J. Barrow-Green, <i>Poincaré and the Three Body Problem</i>, History of Mathematics, vol. 11, American Mathematical Society, 1997.</li>
<li>S. Hooker, "The hardware lottery," <i>Communications of the ACM</i> 64(12), pp. 58-65, 2021. doi:<a href="https://doi.org/10.1145/3467017">10.1145/3467017</a></li>
<li>C. E. Shannon, "A mathematical theory of communication," <i>Bell System Technical Journal</i> 27(3), pp. 379-423 and 27(4), pp. 623-656, 1948. doi:<a href="https://doi.org/10.1002/j.1538-7305.1948.tb01338.x">10.1002/j.1538-7305.1948.tb01338.x</a></li>
<li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i> 5(3), pp. 183-191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
<li>A. Bérut, A. Arakelyan, A. Petrosyan, S. Ciliberto, R. Dillenschneider, and E. Lutz, "Experimental verification of Landauer's principle linking information and thermodynamics," <i>Nature</i> 483, pp. 187-189, 2012. doi:<a href="https://doi.org/10.1038/nature10872">10.1038/nature10872</a></li>
<li>Open Interface Engineering, "The Communication Tool Avalanche: Biophysical Thresholds, Attested Multi-Agent Orchestration, and Physical Shunt Telemetry," 2026 (45 Lean 4.36.0 theorems in <code>openie-research-experiments/communication-avalanche/{QuorumRatchet,OrchestrationFlow,EnzymaticSynthesis}.lean</code>). <a href="/papers/communication-avalanche/">/papers/communication-avalanche/</a></li>
<li>Open Interface Engineering, "Reality Code Engine (RCE): Deterministic Total Step Forms and Verified Replay," 2026. <a href="/papers/rce/">/papers/rce/</a></li>
<li>S. Legg and M. Hutter, "Universal intelligence: A definition of machine intelligence," <i>Minds and Machines</i> 17(4), pp. 391-444, 2007. doi:<a href="https://doi.org/10.1007/s11023-007-9079-x">10.1007/s11023-007-9079-x</a></li>
<li>M. R. Morris et al., "Position: Levels of AGI for operationalizing progress on the path to AGI," <i>Proceedings of the 41st International Conference on Machine Learning</i>, PMLR 235, 2024. <a href="https://arxiv.org/abs/2311.02462">https://arxiv.org/abs/2311.02462</a></li>
<li>RISC-V International, <i>The RISC-V Instruction Set Manual, Volume I: Unprivileged Architecture</i>, ratified specification, 2024. <a href="https://riscv.org/technical/specifications/">https://riscv.org/technical/specifications/</a></li>
<li>M. McLoughlin, A. Sheng, C. Fallin, B. Parno, F. Brown, and A. VanHattum, "Scaling instruction-selection verification against authoritative ISA semantics," <i>Proceedings of the ACM on Programming Languages</i> 9(OOPSLA2), Article 418, pp. 4064-4090, 2025. doi:<a href="https://doi.org/10.1145/3764383">10.1145/3764383</a></li>
<li>A. Cockburn, "Hexagonal architecture," Alistair Cockburn practitioner article, 2005. <a href="https://alistair.cockburn.us/hexagonal-architecture/">https://alistair.cockburn.us/hexagonal-architecture/</a></li>
<li>S. Nanz and C. A. Furia, "A comparative study of programming languages in Rosetta Code," <i>Proceedings of the 37th International Conference on Software Engineering (ICSE)</i>, pp. 778-788, 2015. <a href="https://arxiv.org/abs/1409.0252">https://arxiv.org/abs/1409.0252</a></li>
<li>Open Interface Engineering, "The Universal Coding Basis: An Orthogonal 64-Element Computational Nucleus and Deterministic Design Gate for Software Automation (<code>UCB v2.0.0 @ 26f9f2a</code>, <code>24</code> <code>#![no_std]</code> crates, <code>350</code> measured grammars, <code>ucb-arrive</code> <code>BondWord(u32)</code>, and <code>ucb-threebody</code> <code>selected23</code>)," 2026. <a href="/papers/universal-coding-basis/">/papers/universal-coding-basis/</a> · <a href="/papers/ideal-language-derivation/">/papers/ideal-language-derivation/</a> · <a href="/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar">Guided Lab #23</a> · <a href="/replication/#ucb-v2-0-threebody-arrive-lstar">Replication Kit #25</a> · <a href="https://scholar.askdavidc.ai/threebody">https://scholar.askdavidc.ai/threebody</a></li>
<li>R. Turner and A. H. Eden, "Towards a programming language ontology," in G. Dodig-Crnkovic and S. Stuart (eds.), <i>Computation, Information, Cognition: The Nexus and the Liminal</i>, Cambridge Scholars Publishing, pp. 147-159, 2007. <a href="https://eden-study.org/pubs/2007ontology/">https://eden-study.org/pubs/2007ontology/</a></li>
<li>A. H. Eden and R. Turner, "Problems in the ontology of computer programs," <i>Applied Ontology</i> 2(1), pp. 13-36, 2007. doi:<a href="https://doi.org/10.3233/APO-2007-026">10.3233/APO-2007-026</a></li>
<li>G. D. Plotkin, "A structural approach to operational semantics," <i>The Journal of Logic and Algebraic Programming</i> 60-61, pp. 17-139, 2004 (original Aarhus technical report DAIMI FN-19, 1981). doi:<a href="https://doi.org/10.1016/j.jlap.2004.05.001">10.1016/j.jlap.2004.05.001</a></li>
<li>A. J. Bernstein, "Analysis of programs for parallel processing," <i>IEEE Transactions on Electronic Computers</i> EC-15(5), pp. 757-763, 1966. doi:<a href="https://doi.org/10.1109/PGEC.1966.264565">10.1109/PGEC.1966.264565</a></li>
<li>S. Dago and L. Bellon, "Shifting erasure cost below the Landauer bound with a demon-biased thermal bath," <i>Physical Review Letters</i> 137(14), 147101, 2026. doi:<a href="https://doi.org/10.1103/rw6w-bskc">10.1103/rw6w-bskc</a></li>
<li>T. Shimizu, K. Chida, G. Yamahata, and K. Nishiguchi, "Thermodynamic constraints in dynamic random-access memory cells: Experimental verification of energy efficiency limits in information erasure," <i>Physical Review Letters</i> 136(11), 117103, 2026. doi:<a href="https://doi.org/10.1103/1sgm-dhys">10.1103/1sgm-dhys</a></li>
<li>R. Pereira, M. Couto, F. Ribeiro, R. Rua, J. Cunha, J. P. Fernandes, and J. Saraiva, "Ranking programming languages by energy efficiency," <i>Science of Computer Programming</i> 205, 102609, 2021. doi:<a href="https://doi.org/10.1016/j.scico.2021.102609">10.1016/j.scico.2021.102609</a></li>
<li>P. J. Fleming and J. J. Wallace, "How not to lie with statistics: The correct way to summarize benchmark results," <i>Communications of the ACM</i> 29(3), pp. 218-221, 1986. doi:<a href="https://doi.org/10.1145/5666.5673">10.1145/5666.5673</a></li>
<li>N. van Kempen, H. Kwon, D. T. Nguyen, and E. D. Berger, "It's not easy being green: On the energy efficiency of programming languages," <i>Proceedings of the IEEE/ACM International Conference on Automated Software Engineering (ASE)</i>, 2025. doi:<a href="https://doi.org/10.1109/ASE63991.2025.00131">10.1109/ASE63991.2025.00131</a></li>
<li>C. Böhm and G. Jacopini, "Flow diagrams, Turing machines and languages with only two formation rules," <i>Communications of the ACM</i> 9(5), pp. 366-371, 1966. doi:<a href="https://doi.org/10.1145/355592.365646">10.1145/355592.365646</a></li>
<li>M. Felleisen, "On the expressive power of programming languages," <i>Science of Computer Programming</i> 17(1-3), pp. 35-75, 1991. doi:<a href="https://doi.org/10.1016/0167-6423(91)90036-W">10.1016/0167-6423(91)90036-W</a></li>
<li>J. A. S. Angus and M. T. Whitaker, "Parameter extraction using the Winograd Fourier transform," <i>Proceedings of the European Conference on Speech Technology (ECST)</i>, Edinburgh, pp. 1144-1147, 1987. doi:<a href="https://doi.org/10.21437/ECST.1987-59">10.21437/ECST.1987-59</a></li>
<li>R. H. Cushman, "EDN product showcase: ICs and semiconductors," <i>EDN</i>, 16 July 1982 (online publisher reprint; print page unverified). <a href="https://www.edn.com/edn-product-showcase-ics-and-semiconductors/">https://www.edn.com/edn-product-showcase-ics-and-semiconductors/</a></li>
<li>Texas Instruments, <i>TMS320 Family Development Support Reference Guide (SPRU011)</i>, Table 2-3, p. 2-13, 1986. <a href="https://bitsavers.org/components/ti/TMS320xx/tools/TI_TMS320_Development_Support_Reference_Guide_1986.pdf">https://bitsavers.org/components/ti/TMS320xx/tools/TI_TMS320_Development_Support_Reference_Guide_1986.pdf</a></li>
<li>N. Fridman, I. Keren, A. Noah, Y. Zur, M. E. Huber, N. Katz, R. Willa, H. Steinberg, and Y. Anahory, "Approaching Landauer's limit in a single superconducting vortex memory bit," <i>Nature Communications</i> 17, 11101, 2026. doi:<a href="https://doi.org/10.1038/s41467-026-77988-x">10.1038/s41467-026-77988-x</a></li>
<li>Open Interface Engineering, "FormJEPA: Non-Collapse Canonical Program World Models, Federated Training, and Closed-Loop Actuator Verification," 2026. <a href="/papers/rce-form-jepa/">/papers/rce-form-jepa/</a></li>
<li>Open Interface Engineering, "Formulaic Mastery and Code + Simulation Dreaming: Why a World Model Is Still Not a Formula," 2026. <a href="/papers/formulaic-mastery-dreaming/">/papers/formulaic-mastery-dreaming/</a></li>
<li>Open Interface Engineering, "Downward Compilation of Admitted Intelligence into Lookup Tables and Reconfigurable Logic (lut-adapt)," 2026. <a href="/papers/lut-adapt/">/papers/lut-adapt/</a></li>
<li>Open Interface Engineering, "Liquid Silicon: Bit-Exact Portable Hardware Lowering Across Open Foundries and Reconfigurable Fabrics," 2026. <a href="/papers/liquid-silicon/">/papers/liquid-silicon/</a></li>
<li>Open Interface Engineering, "After the Language-to-Machine Mapping Closes: Residual Fabric Utilization, Gear-Leakage Accounting, and Workload Break-Even Falsifiers," 2026. <a href="/papers/residual-fabric-utilization/">/papers/residual-fabric-utilization/</a></li>
</ol>
