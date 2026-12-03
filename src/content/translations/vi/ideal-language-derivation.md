---
title: "Ngôn ngữ Lý tưởng Nguyên mẫu: Công thức Dẫn xuất và Kế hoạch Nghiên cứu Đa chiến lược"
deck: "Chấm dứt việc liệt kê các cấu trúc cú pháp để dẫn xuất ứng viên L*_phi từ những nguyên lý đầu tiên: bài toán cực tiểu hóa năng lượng Landauer tham số hóa theo nền tính toán trên các phần tử nguyên thủy độc lập theo nghĩa Felleisen xuyên suốt tám nền tính toán, hai mươi mốt chiến lược kiểm chứng tất định, mười hai tiêu chí bác bỏ và một thước đo vi sai (U, O, R) có thể phát lại trên 12,117 ngôn ngữ."
lang: "vi"
source: "ideal-language-derivation"
complete: true
---

<div id="the-prototypical-ideal-language-a-derived-formula-and-multi-strategy-research-plan" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="Các từ viết tắt và ký hiệu được định nghĩa">
  <li>ABI: Giao diện nhị phân ứng dụng (Application Binary Interface)</li>
  <li>ADC: Bộ chuyển đổi tương tự sang số (Analog-to-Digital Converter)</li>
  <li>ADT: Kiểu dữ liệu đại số (Algebraic Data Type)</li>
  <li>AGX: Mô-đun đồ họa và tính toán cho máy tự hành (Autonomous Machines Graphics and Compute Module)</li>
  <li>AI: Trí tuệ nhân tạo (Artificial Intelligence)</li>
  <li>AIEE: Viện Kỹ sư Điện Hoa Kỳ (American Institute of Electrical Engineers)</li>
  <li>AMS: Hội Toán học Hoa Kỳ (American Mathematical Society)</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AOT: Biên dịch trước thời điểm chạy (Ahead-Of-Time)</li>
  <li>API: Giao diện lập trình ứng dụng (Application Programming Interface)</li>
  <li>APU: Bộ xử lý tăng tốc (Accelerated Processing Unit)</li>
  <li>ARM64: Kiến trúc Arm 64-bit</li>
  <li>ASE: Kỹ nghệ phần mềm tự động hóa (Automated Software Engineering)</li>
  <li>AWK: Ngôn ngữ xử lý văn bản của Aho, Weinberger và Kernighan</li>
  <li>AST: Cây cú pháp trừu tượng (Abstract Syntax Tree)</li>
  <li>BEAM: Máy trừu tượng Erlang của Bogdan (Bogdan's Erlang Abstract Machine)</li>
  <li>BPF: Bộ lọc gói tin Berkeley (Berkeley Packet Filter)</li>
  <li>BSS: Mô hình máy số thực Blum-Shub-Smale</li>
  <li>BTF: Định dạng kiểu BPF (BPF Type Format)</li>
  <li>CACM: Tập san Communications of the ACM</li>
  <li>CAS: Lưu trữ định địa chỉ theo nội dung (Content-Addressed Storage)</li>
  <li>CBF: Hàm rào chắn điều khiển (Control Barrier Function)</li>
  <li>CCC: Phạm trù đóng Descartes (Cartesian Closed Category)</li>
  <li>CGO: Hội nghị Chuyên đề về Sinh mã và Tối ưu hóa (Code Generation and Optimization Symposium)</li>
  <li>CHERI: Tập lệnh RISC tăng cường phần cứng theo năng lực (Capability Hardware Enhanced RISC Instructions)</li>
  <li>CI: Tích hợp liên tục (Continuous Integration)</li>
  <li>CIM: Máy Ising kết hợp pha (Coherent Ising Machine)</li>
  <li>CLBG: Bộ chuẩn đối sánh Computer Language Benchmarks Game</li>
  <li>CLR: Môi trường thực thi ngôn ngữ chung (Common Language Runtime)</li>
  <li>CMOS: Bán dẫn oxit kim loại bù (Complementary Metal-Oxide-Semiconductor)</li>
  <li>CPS: Phong cách truyền tiếp nối (Continuation-Passing Style)</li>
  <li>CPU: Bộ xử lý trung tâm (Central Processing Unit)</li>
  <li>CSP: Các tiến trình tuần tự giao tiếp (Communicating Sequential Processes)</li>
  <li>CSS: Mã sửa lỗi lượng tử Calderbank-Shor-Steane</li>
  <li>CSV: Giá trị phân tách bằng dấu phẩy (Comma-Separated Values)</li>
  <li>DAG: Đồ thị có hướng không chu trình (Directed Acyclic Graph)</li>
  <li>DC: Dòng điện một chiều (Direct Current)</li>
  <li>DMA: Truy cập bộ nhớ trực tiếp (Direct Memory Access)</li>
  <li>DOI: Định danh đối tượng số (Digital Object Identifier)</li>
  <li>DRAM: Bộ nhớ truy cập ngẫu nhiên động (Dynamic Random-Access Memory)</li>
  <li>DSL: Ngôn ngữ chuyên biệt theo miền (Domain-Specific Language)</li>
  <li>DSP: Bộ xử lý tín hiệu số (Digital Signal Processor)</li>
  <li>EDVAC: Máy tính tự động biến rời rạc điện tử (Electronic Discrete Variable Automatic Computer)</li>
  <li>ENTCS: Chuỗi ấn phẩm Electronic Notes in Theoretical Computer Science</li>
  <li>FFT: Biến đổi Fourier nhanh (Fast Fourier Transform)</li>
  <li>FIFO: Hàng đợi phần cứng vào trước ra trước (First-In, First-Out)</li>
  <li>FPGA: Mảng cổng lập trình được tại hiện trường (Field-Programmable Gate Array)</li>
  <li>G0: Độ mịn kiểu nút thô hoặc bậc thang tra cứu thời gian hằng</li>
  <li>G1: Độ mịn tên cấu trúc cú pháp đã chuẩn tắc hóa</li>
  <li>G2: Độ mịn từ điển khái niệm</li>
  <li>G3: Độ mịn cấp tầng ngữ nghĩa</li>
  <li>GC: Thu gom rác bộ nhớ (Garbage Collection)</li>
  <li>GHC: Trình biên dịch Haskell của Glasgow (Glasgow Haskell Compiler)</li>
  <li>GPAC: Máy tính tương tự đa dụng (General Purpose Analog Computer)</li>
  <li>GPU: Bộ xử lý đồ họa (Graphics Processing Unit)</li>
  <li>HOPL: Hội nghị Lịch sử Ngôn ngữ Lập trình (History of Programming Languages)</li>
  <li>HTML: Ngôn ngữ đánh dấu siêu văn bản (HyperText Markup Language)</li>
  <li>IBM: International Business Machines</li>
  <li>ICALP: Hội nghị Quốc tế về Ô-tô-mát, Ngôn ngữ và Lập trình</li>
  <li>IDL: Họ tiêu chí bác bỏ của Ngôn ngữ Lý tưởng Dẫn xuất</li>
  <li>IEEE: Viện Kỹ sư Điện và Điện tử (Institute of Electrical and Electronics Engineers)</li>
  <li>INA238: Bộ giám sát công suất số chính xác của Texas Instruments</li>
  <li>INA3221: Bộ giám sát điện áp bus và điện trở shunt ba kênh của Texas Instruments</li>
  <li>IO: Vào và ra (Input and Output)</li>
  <li>IOReport: Phân hệ đo xa năng lượng không cần quyền quản trị trên Apple Silicon</li>
  <li>IQR: Khoảng tứ phân vị (Interquartile Range)</li>
  <li>IR: Biểu diễn trung gian (Intermediate Representation)</li>
  <li>ISA: Kiến trúc tập lệnh (Instruction Set Architecture)</li>
  <li>JACM: Tập san Journal of the ACM</li>
  <li>JIT: Biên dịch ngay lúc chạy (Just-In-Time)</li>
  <li>JLAP: Tập san Journal of Logic and Algebraic Programming</li>
  <li>JSC: Máy ảo JavaScriptCore</li>
  <li>JSON: Ký pháp đối tượng JavaScript (JavaScript Object Notation)</li>
  <li>JVM: Máy ảo Java (Java Virtual Machine)</li>
  <li>KL: Phân kỳ Kullback-Leibler</li>
  <li>LMCS: Tập san Logical Methods in Computer Science</li>
  <li>LLVM: Hạ tầng trình biên dịch Low Level Virtual Machine</li>
  <li>LSP: Giao thức máy chủ ngôn ngữ (Language Server Protocol)</li>
  <li>LUT: Bảng tra cứu (Lookup Table)</li>
  <li>MDL: Độ dài mô tả tối thiểu (Minimum Description Length)</li>
  <li>MLIR: Biểu diễn trung gian đa tầng (Multi-Level Intermediate Representation)</li>
  <li>MLISP: Hạt nhân LISP tối thiểu gồm 9 lệnh đầy đủ theo nghĩa Turing</li>
  <li>MMIO: Vào ra ánh xạ bộ nhớ (Memory-Mapped Input and Output)</li>
  <li>MPU: Đơn vị bảo vệ bộ nhớ (Memory Protection Unit)</li>
  <li>MUX: Bộ ghép kênh (Multiplexer)</li>
  <li>N64: Hạt nhân sáu mươi tư nguyên tử của Cơ sở Mã hóa Phổ quát</li>
  <li>NVIDIA: Phần cứng tính toán tăng tốc NVIDIA</li>
  <li>ODE: Phương trình vi phân thường (Ordinary Differential Equation)</li>
  <li>OISC: Máy tính tập lệnh đơn (One-Instruction Set Computer)</li>
  <li>OOPSLA: Hội nghị Lập trình Hướng đối tượng, Hệ thống, Ngôn ngữ và Ứng dụng</li>
  <li>OS: Hệ điều hành (Operating System)</li>
  <li>PHP: PHP Hypertext Preprocessor</li>
  <li>PLDB: Cơ sở dữ liệu ngôn ngữ lập trình (Programming Language Database)</li>
  <li>PLDI: Hội nghị Thiết kế và Hiện thực Ngôn ngữ Lập trình</li>
  <li>PNAS: Kỷ yếu Viện Hàn lâm Khoa học Quốc gia Hoa Kỳ</li>
  <li>PR: Yêu cầu hợp nhất mã (Pull Request)</li>
  <li>QIR: Biểu diễn trung gian lượng tử (Quantum Intermediate Representation)</li>
  <li>RAM: Bộ nhớ truy cập ngẫu nhiên (Random-Access Memory)</li>
  <li>RAPL: Giới hạn công suất trung bình đang chạy (Running Average Power Limit)</li>
  <li>RCE: Reality Code Engine</li>
  <li>RFC: Tài liệu đề xuất kỹ thuật (Request for Comments)</li>
  <li>RISC: Máy tính tập lệnh rút gọn (Reduced Instruction Set Computer)</li>
  <li>SC: Họ quy tắc ổn định và hợp thành (Settle-Composition)</li>
  <li>SHA: Thuật toán băm an toàn (Secure Hash Algorithm)</li>
  <li>SIMD: Một lệnh, nhiều dữ liệu (Single Instruction, Multiple Data)</li>
  <li>SKI: Phép tính tổ hợp tử S, K và I</li>
  <li>SNR: Tỷ số tín hiệu trên nhiễu (Signal-to-Noise Ratio)</li>
  <li>SPIR: Biểu diễn trung gian khả chuyển chuẩn (Standard Portable Intermediate Representation)</li>
  <li>SQL: Ngôn ngữ truy vấn có cấu trúc (Structured Query Language)</li>
  <li>SRAM: Bộ nhớ truy cập ngẫu nhiên tĩnh (Static Random-Access Memory)</li>
  <li>SSA: Gán đơn tĩnh (Static Single Assignment)</li>
  <li>SSH: Giao thức vỏ bảo mật (Secure Shell)</li>
  <li>SUBLEQ: Trừ và rẽ nhánh nếu nhỏ hơn hoặc bằng không (Subtract and Branch if Less than or Equal to Zero)</li>
  <li>TBS: Họ tiêu chí bác bỏ của Lời giải Bài toán Ba vật thể</li>
  <li>TI: Texas Instruments</li>
  <li>TOPLAS: Tập san Transactions on Programming Languages and Systems</li>
  <li>UCB: Cơ sở Mã hóa Phổ quát (Universal Coding Basis)</li>
  <li>UI: Giao diện người dùng (User Interface)</li>
  <li>URL: Định vị tài nguyên thống nhất (Uniform Resource Locator)</li>
  <li>VM: Máy ảo (Virtual Machine)</li>
  <li>Wasm: WebAssembly</li>
  <li>WasmGC: Phần mở rộng thu gom rác của WebAssembly</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Ấn bản in lưu trữ: <a href="/pdfs/ideal-language-derivation.pdf">HTML sang PDF</a> · <a href="/pdfs/latex/ideal-language-derivation.pdf">PDF dàn trang bằng LaTeX</a> (<a href="/pdfs/latex/ideal-language-derivation.tex">mã nguồn .tex</a>) · Biên nhận tất định Đợt 1 và Đợt 2 (<code>17/21</code> tuyến, <code>26</code> tệp): <a href="/data/lstar/manifest.json">/data/lstar/manifest.json</a> (<code>sha256: d085138572f8b403...</code>)
</p>

> **Điểm cốt lõi: công thức thay vì phép liệt kê.** Con số `131` vốn chỉ là kết quả của một cuộc điều tra thống kê: số lượng tên cấu trúc cú pháp bề mặt vượt qua ngưỡng tần suất `8.8%` trên các văn phạm Tree-sitter đã đo (`45 ± 1` tại ngưỡng `25%`). Nó chưa bao giờ là đích đến cuối cùng. Ngôn ngữ lý tưởng là một điểm bất động mà chúng ta dẫn xuất bằng toán học, $L^*_\varphi$. Kích thước của nó nảy sinh từ chính phép dẫn xuất thay vì được ấn định trước. Tính đầy đủ Turing chỉ là một nền tính toán lịch sử ứng viên dưới $L^*_\varphi$, được đem ra kiểm nghiệm thay vì mặc nhiên thừa nhận trước thực tế silicon tương tác, hữu hạn và bị ràng buộc năng lượng. Ngay cả phép chuyển mạch nhị phân rời rạc cũng không được giả định trước: nếu một phần tử nguyên thủy tồn tại chỉ vì transistor làm cho chuyển mạch lưỡng ổn trở nên rẻ mạt, thì đó là sản phẩm phụ của kỷ nguyên transistor chứ không phải một bất biến tính toán độc lập với chất nền vật lý. Mỗi phần tử nguyên thủy phải tự giành quyền được chấp nhận hai lần: một lần bằng sức biểu đạt cục bộ và một lần bằng đơn vị joule.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Tóm tắt

Các phiên bản trước đây của [The Language Constellation](/constellation/) cùng các nghiên cứu song hành đã chiếu những văn phạm Tree-sitter đo được lên `131` cấu trúc cú pháp và chứng minh các tính chất nén Độ dài Mô tả Tối thiểu (`MDL`) có điều kiện trên ma trận đầu vào đó bên trong Cơ sở Mã hóa Phổ quát gồm `64` phần tử sinh (`UCB` / `N64`). Việc kiểm toán quy trình ấy làm lộ rõ sự phân biệt nền tảng giữa **quan sát dày đặc** (danh mục sao của Tycho Brahe) và **dẫn xuất từ nguyên lý đầu tiên** (phương trình quỹ đạo của Johannes Kepler): lọc tần suất nút AST bằng một ngưỡng biên tập $\theta$ chỉ đếm những gì các nhà thiết kế ngôn ngữ trong lịch sử sao chép lại nhiều nhất (`131` tên tại $\theta \approx 8.8\%$ trên các văn phạm khai báo ở mức `G1`; `45 ± 1` tại $\theta = 25\%$), chứ không phản ánh những gì một hệ thống tính toán khả thi về mặt vật lý bắt buộc phải biểu đạt.

Bài báo này phát biểu ngôn ngữ lý tưởng nguyên mẫu dưới dạng một bài toán cực tiểu hóa năng lượng Landauer có ràng buộc:

$$L^*_\varphi = \arg\min_{C \subseteq U} \Lambda(C) \quad \text{subject to} \quad \text{cover}(C) = S,\; \text{Floor}_\varphi(C),\; \forall c \in C : \text{Indep}(c, C),$$

trong đó tính độc lập đòi hỏi hoặc không thể biểu đạt bằng macro cục bộ theo nghĩa Felleisen $c \notin \text{MacroExp}(C \setminus \{c\})$, hoặc tỷ số trả thừa năng lượng $\rho_{\text{enc}}(c) > \kappa$ trên bộ tác vụ cố định. Thay vì coi tính đầy đủ Church-Turing như một tiên đề, Mục 1 đánh giá song song **tám nền tính toán ứng viên** $\varphi \in \Phi$: từ Turing/Church/Kleene/Post (`1936`, khoảng `~5` phần tử nguyên thủy không kiểu) và các cơ cấu Gandy (`1980`, khoảng `~6` phần tử nguyên thủy) cho tới lựa chọn làm việc của chúng tôi là **nền hữu hạn trạng thái + tương tác kèm hạch toán xóa bit Landauer** (`~10-12` phần tử nguyên thủy mở), bên cạnh các nền thuận nghịch, tương tự liên tục (`GPAC`/`BSS`), cảnh quan năng lượng (`Hopfield`/`Ising` bổ sung `'settle'` bên cạnh `'step'`) và nền nhiệt động lực học hoặc tính toán trong bộ nhớ, được chặn trên bởi siêu tính toán (`Copeland 2002`) đóng vai trò thuần túy là rào chắn bác bỏ phi vật lý.

Để ngăn bất kỳ phương pháp luận đơn lẻ nào lén đưa thiên lệch thống kê quay trở lại $L^*_\varphi$, Mục 2 chấm dứt vai trò tiêu đề của con số `131` bằng cách xếp nó vào ngưỡng cắt `census v1`, Mục 3 hình thức hóa mô hình chi phí Landauer có ràng buộc, Mục 4 thiết lập bảy **Cổng Sẵn sàng Thước đo**, và Mục 5 đăng ký trước **kế hoạch nghiên cứu tất định gồm hai mươi mốt chiến lược (`S1`-`S21`)** phân chia thành bốn cụm `Primitive`, `Energy`, `Descriptive` và `Adversarial`. Mục 6 báo cáo **kết quả thực thi tất định của Đợt 1 và Đợt 2 (`17 / 21` tuyến: `S1`-`S6`, `S8`-`S11`, `S14`-`S17`, `S19`-`S21`)** trên `26` hiện vật định địa chỉ theo nội dung tái lập chính xác từng bit (`sha256: d0851385...`): **`6 / 6` tuyến `Primitive` phi thống kê** (`S1`, `S5` `CCC`/trình xử lý hiệu ứng, `S6` `MDL` hai phần của Rissanen, `S8` logic tuyến tính/Curry-Howard, `S9` phép tính $\pi$/`CSP`, tổng hợp chương trình `S15` + cận dưới `S17` trên `SKI`/`OISC`) cùng hội tụ sai khác một phép đẳng cấu về **`10` phần tử nguyên thủy cốt lõi** (`11` chỉ khi sự suy giảm năng lực động qua cơ chế niêm phong/mở niêm phong được hiện thực hóa thành đối tượng thời gian chạy; năng lực tĩnh bổ sung `0` phần tử nguyên thủy dưới quy tắc phạm vi từ vựng $\nu$); các đợt quét năng lượng không cần quyền quản trị trên ba máy chủ gồm `Framework Ryzen AI Max+ 395` (`Linux powercap` RAPL, `11` ngôn ngữ), `Apple M3 Ultra` (`macmon` IOReport, `20` ngôn ngữ) và `Apple M5 Max` (`macmon`, `8` ngôn ngữ) hiệu chuẩn ngưỡng $\kappa = 4.0$ (trung bình nhân tỷ số mã hóa ba máy đạt `3.19×`-`15.32×`; tương quan hạng `Spearman ρ = 1.000` toàn phần trên `M5 Max` so với `M3 Ultra` và `0.900` so với `Ryzen AI Max+ 395`); đồng thời phép đánh giá tiền cứu trên tập giữ lại đạt **`25 / 25` (`100.0% >= 95%`)** trên các văn phạm mới `287..311` (`64 / 64` trên `287..350`) mà cần `0` phần tử nguyên thủy mới. Mục 7 nêu mười hai tiêu chí bác bỏ (`IDL-F1`-`IDL-F12`), Mục 8 khép lại toàn bộ bảy hạng mục đối soát liên trang, và Mục 9 ghi lại trình tự triển khai năm bước. Trong khi chờ các tuyến Đợt 3 (`S7`, `S12`, `S13`, `S18`) và phê duyệt chốt ngưỡng thước đo chính thức, phần lõi dẫn xuất được vẫn giữ nguyên nhãn nghiêm ngặt là **`candidate L*_φ (still refining)`**.

---

<div id="1-the-ideal-language-as-a-derivable-formula" class="anchor-alias" aria-hidden="true"></div>

## 1. Ngôn ngữ lý tưởng dưới dạng một công thức dẫn xuất được

<div id="11-moving-beyond-the-1936-clerk-model" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Vượt qua mô hình viên thư ký năm 1936

Câu hỏi trung tâm của thiết kế ngôn ngữ lập trình ngày nay không còn là *"tính đầy đủ Turing đòi hỏi điều gì?"*, mà là *"bất kỳ hệ thống tính toán khả thi về mặt vật lý nào bắt buộc phải biểu đạt được điều gì, và với chi phí nhiệt động lực học bằng bao nhiêu?"*

Vào năm `1936`, Alan Turing [1] đã giải đáp bài toán *Entscheidungsproblem* của Hilbert bằng cách lý tưởng hóa một viên thư ký con người làm việc với sự chú ý cục bộ hữu hạn cùng một cuộn băng giấy dài vô tận. Alonzo Church (phép tính `\lambda` [2]), Stephen Kleene (các hàm $\mu$-đệ quy [3]) và Emil Post (các quy tắc viết lại tổ hợp [4]) cũng đi tới những lớp hàm số nguyên tính được tương đương ngoại diên trong cùng năm đó. Sự hội tụ của họ là bằng chứng mạnh mẽ về giới hạn của việc thao tác ký hiệu cơ học trên không gian nháp không giới hạn. Tuy nhiên, đó **không** phải là bằng chứng về những gì một cỗ máy hữu hạn, chịu ngân sách năng lượng khắt khe và ghép nối trực tiếp với cảm biến vật lý, mạng truyền thông cùng cơ cấu chấp hành cần được thiết kế để biểu đạt một cách bản địa.

Mọi hệ thống tính toán thực tế đều thực hiện sáu hành vi vật lý tối giản không thể khử bỏ: **phân biệt các trạng thái**, **lưu giữ trạng thái qua thời gian**, **lặp lại các phép chuyển tiếp**, **hợp thành các bộ phận mô-đun**, **trao đổi thông tin với môi trường bên ngoài**, và **tiêu tán ít nhất $k_B T \ln 2$ nhiệt lượng trên mỗi bit bị xóa**. Nền hình thức tối thiểu nào nắm bắt trọn vẹn những thao tác ấy là một tham số $\varphi$ cần được kiểm nghiệm thực nghiệm, chứ không phải một di sản mặc định bất khả xâm phạm từ năm `1936`.

<div id="12-eight-candidate-computational-floors-side-by-side" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Đặt tám nền tính toán ứng viên cạnh nhau

Bảng 1 đánh giá song song tám nền tính toán ứng viên thuộc $\Phi$ đã được thực thi trong Tuyến `S1` ([`/data/lstar/`](/data/lstar/manifest.json)).

| Nền $\varphi$ | Nguồn tư liệu gốc | Luận điểm cốt lõi | Hệ quả đối với tập cấu trúc (đầu ra của `S1`) |
| :--- | :--- | :--- | :--- |
| **$\varphi_1$ · Turing / Church / Kleene / Post (`1936`)** | Turing [1], Church [2], Kleene [3], Post [4] | Băng nhớ vô hạn hoặc đệ quy không hạn chế định nghĩa khả năng tính toán hiệu dụng | Đòi hỏi rẽ nhánh có điều kiện, đệ quy/vòng lặp không giới hạn và trạng thái không giới hạn. Riêng phép tính $\lambda$ không kiểu đã đủ về nguyên lý; khoảng `~5` phần tử nguyên thủy (`\lambda`, chọn lựa, vòng lặp, tham chiếu, điều khiển) trước khi tính giá năng lượng; đồng thời và kiểu dữ liệu trở thành các phép mã hóa toàn cục |
| **$\varphi_2$ · Cơ cấu Gandy (`1980`)** | Gandy [5], Deutsch [6] | Máy rời rạc vật lý tuân theo mật độ trạng thái hữu hạn, tính cục bộ nhân quả và tốc độ truyền tín hiệu hữu hạn, không tính vượt quá máy Turing | Cùng khả năng quyết định tiệm cận như $\varphi_1$, nhưng tính cục bộ nhân quả nâng **phép hợp thành song song hữu hạn** (`~6` phần tử nguyên thủy) từ một phép mã hóa đan xen toàn cục thành nhu cầu tất yếu về cấu trúc |
| **$\varphi_3$ · Hữu hạn trạng thái + tương tác + Landauer (lựa chọn làm việc)** | Milner [7], Wegner [8], Landauer [9] | Silicon thực tế là một bộ biến đổi hữu hạn trạng thái ghép nối với môi trường; bộ nhớ không giới hạn là yêu cầu cấp phát ra bên ngoài, còn việc xóa bit phải trả chi phí $k_B T \ln 2$ | Cuộn băng nội bộ vô hạn trở thành **tương tác qua kênh**; vòng lặp không giới hạn theo **thời gian** chứ không phải không gian nội bộ; cộng thêm cận mã hóa Landauer (`\kappa`) + niêm phong có kiểu + đặc tả sẽ cho ra **`~10-12` phần tử nguyên thủy mở** |
| **$\varphi_4$ · Thuận nghịch / bị chặn bởi Landauer (`1961-1973`)** | Landauer [9], Bennett [10], Bérut et al. [11] | Chỉ việc xóa bit logic mới chịu sàn nhiệt lượng bắt buộc $k_B T \ln 2$; các phép cập nhật song ánh tránh được nhiệt xóa cơ bản | Phép gán phá hủy tách thành **cập nhật thuận nghịch** (`x ^= f(y)`) cộng với một **cấu trúc `erase` tường minh có định giá năng lượng**, làm cho tiêu tán nhiệt động lực học hiện hữu ngay trên cú pháp |
| **$\varphi_5$ · Liên tục / tương tự (`GPAC` / `BSS`)** | Shannon [12], Blum-Shub-Smale [13] | Máy phân tích vi phân (`GPAC`) tích phân các quỹ đạo liên tục; máy `BSS` tính toán trên các số thực chính xác tuyệt đối | Bổ sung phép tích phân liên tục (`dy = u dv`); thiết yếu cho điều khiển học và vật lý, dù số thực `BSS` độ chính xác vô hạn là phi vật lý dưới ngưỡng nhiễu nhiệt |
| **$\varphi_6$ · Cảnh quan năng lượng (`S21`)** | Hopfield [14], Inagaki et al. (`CIM`) [15] | Tính toán như quá trình hồi phục vật lý về các cực tiểu của hàm Hamilton mục tiêu $H(x)$ | Bổ sung **`settle`** bên cạnh **`step`**; các ràng buộc và hàm mục tiêu trở thành công dân hạng nhất, và việc xóa bit Landauer được trì hoãn tới bước đọc ra lưỡng ổn cuối cùng |
| **$\varphi_7$ · Nhiệt động lực học, bộ dao động và tính toán trong bộ nhớ** | Csaba & Porod [16], Sebastian et al. [17] | Thăng giáng nhiệt, pha dao động ghép cặp và độ dẫn điện memristor thực hiện tính toán ngay bên trong nơi lưu trữ | **Hai tầng `State` và `Data` hợp nhất** vì nơi lưu trữ chính là nơi diễn ra phép tính; vạch rõ cặp lệnh truyền tải `load`/`store` tách rời chỉ là sản phẩm phụ của bus von Neumann |
| **$\varphi_8$ · Siêu tính toán (rào chắn bác bỏ)** | Copeland [18] | Tiên tri bài toán dừng hoặc máy thời gian vô hạn vượt quá khả năng quyết định của Turing | **Chỉ giữ lại nghiêm ngặt làm tiêu chí bác bỏ, không bao giờ là mục tiêu chế tạo.** Không có hiện thực vật lý; đánh dấu ranh giới ngoài phi vật lý của $\Phi$ |

**Lựa chọn làm việc:** Chúng tôi chọn $\varphi_3$ (**hữu hạn trạng thái + tương tác kèm hạch toán Landauer**) làm nền làm việc chính, đồng thời nhìn nhận mô hình Turing $\varphi_1$ như giới hạn suy biến của $\varphi_3$ khi môi trường bên ngoài cung cấp kho lưu trữ miễn phí và vô hạn. Mọi phát biểu về $L^*_\varphi$ đều mang chỉ số dưới ghi rõ nền tính toán tương ứng, và không một tập phần tử nguyên thủy ứng viên nào được phép thăng cấp nếu chưa vượt qua phép đánh giá trên cảnh quan phi rời rạc dưới $\varphi_6/\varphi_7$ (`Track S21`).

![Hình 1: Dẫn xuất ứng viên L*_phi xuyên suốt tám nền tính toán và tách biệt rõ ba đối tượng định lượng khác nhau (131 tên cấu trúc thuộc thống kê census v1, 64 phần tử sinh trình biên dịch N64, và các phần tử nguyên thủy độc lập của ứng viên L*_phi).](/figures/ideal-language-derivation/candidate-floors-and-formula.svg)

<div id="13-six-tests-the-turing-framing-must-survive" class="anchor-alias" aria-hidden="true"></div>

### 1.3 Sáu phép thử mà cách đặt vấn đề của Turing phải vượt qua

Trước khi giữ lại bất kỳ cấu trúc nào có lý do biện minh duy nhất là tính đầy đủ Turing cổ điển, Tuyến `S1` buộc cách đặt vấn đề của Turing phải trải qua sáu phép thử vận hành:

1. **Trạng thái hữu hạn:** Lý do tồn tại của cấu trúc đó có phụ thuộc vào bộ nhớ nội bộ vô hạn hay không? Việc loại bỏ giả định băng nhớ vô hạn không làm thay đổi bất kỳ lệnh máy nào trên các vi mạch silicon RAM hữu hạn đang vận hành thực tế; trạng thái nội bộ hữu hạn cộng với các kênh `allocate` giao tiếp với môi trường mới là thứ thực hiện công việc thật sự.
2. **Năng lượng trên mỗi bit bị xóa:** Định giá từng phần tử nguyên thủy theo bội số của $k_B T \ln 2$ (`2.871 × 10⁻²¹ J/bit` ở `300 K`). Nếu một cấu trúc chỉ cần thiết cho các phép mã hóa băng vô hạn lại tiêu tốn nhiều năng lượng hơn một máy trạng thái hữu hạn hoặc phép tra cứu tương đương (`RCE G0` ở mức `9.17 nJ`), số hạng năng lượng sẽ loại bỏ nó.
3. **Cận thời gian và cận tác dụng vật lý:** Các giới hạn cơ bản về số phép toán trên mỗi joule-giây (Margolus & Levitin [19]; Lloyd [20]) chặn trên những gì bất kỳ thể tích vật lý hữu hạn nào có thể thực thi. Những phân mảnh khả quyết trong thời gian hữu hạn (`Linux eBPF`, các vành toàn phần của `RCE`) đã bao phủ trọn vẹn các bộ xử lý gói tin, bộ mã hóa giải mã và cổng an toàn mà không cần tới vòng lặp không hạn chế bất khả quyết định về tính dừng.
4. **Tương tác:** Các máy chủ phản ứng, trình giám sát máy ảo và bộ điều khiển vòng kín không thể được viết như những hàm đóng từ băng sang băng nếu không mã hóa toàn bộ thế giới bên ngoài thành một cuộn băng đầu vào vô hạn tính sẵn từ trước (Milner [7]; Wegner [8]). Do đó, tương tác là phần tử nguyên thủy chứ không phải một phép mã hóa dẫn xuất.
5. **Tính độc lập với chất nền vật lý:** Các phương trình vi phân thường (`ODE`) đa thức liên tục tính toán đúng bằng lớp độ phức tạp `P` trên các miền compact, không vượt quá máy Turing rời rạc về khả năng tính toán (Bournez, Graça & Pouly [21]), trong khi các cổng tương tự đánh đổi khả năng khôi phục tín hiệu mức bit lấy nhiễu nhiệt (Sarpeshkar [22]). Việc dẫn xuất lại $L^*_\varphi$ trên $\varphi_6$ kiểm nghiệm chi phí và hình thái trừu tượng hóa chứ không nhắm tới sức mạnh siêu Turing.
6. **Quy tắc quyết định:** Bất cứ khi nào $\varphi_1$ thất bại trước một phép thử trên silicon thực (như việc nó thất bại ở các Phép thử 1, 2 và 4), $L^*_\varphi$ sẽ được dẫn xuất lại trên $\varphi_3$ và $\varphi_6$, đồng thời cả hai tập kết quả đều được công bố song song (`l-star-turing-1936.json` đối chiếu với `l-star-finite-interaction-landauer.json`) để chi phí chính xác của việc lựa chọn nền tính toán luôn hiển hiện minh bạch.

<div id="14-seven-semantic-strata-and-necessary-primitives" class="anchor-alias" aria-hidden="true"></div>

### 1.4 Bảy tầng ngữ nghĩa và các phần tử nguyên thủy tất yếu

Xuất phát từ cơ sở điều khiển có cấu trúc của Böhm & Jacopini [23] và củng cố sức biểu đạt cục bộ thông qua khuôn khổ khử macro của Felleisen [24], trình xử lý hiệu ứng đại số của Plotkin & Pretnar [25], định lý niêm phong tồn tại của Mitchell & Plotkin [26] cùng tương ứng mệnh đề-như-kiểu của Wadler [27], Bảng 2 ghi lại phép dẫn xuất trên nền làm việc (`\varphi_3`) xuyên suốt bảy tầng ngữ nghĩa phi từ vựng $S$.

| Tầng ngữ nghĩa | Phần tử nguyên thủy ứng viên | Lập luận về tính tất yếu và tính độc lập | Trạng thái Đợt 1 |
| :--- | :--- | :--- | :--- |
| **`control`** | `guarded_choice` (phân tích trường hợp trên tổng) | Thiếu phân tích trường hợp trên kiểu tổng, hành vi kế tiếp không thể rẽ nhánh theo trạng thái quan sát được; các phép mã hóa kiểu boolean của Church phải chịu chi phí phụ trội `2.72×-7.08×` | **Đã dẫn xuất** |
| **`control`** | `reactive_time_loop` (lặp theo thời gian) | Bắt buộc trên mọi nền tính toán; không giới hạn cả không gian lẫn thời gian trên $\varphi_1$, chỉ không giới hạn theo **thời gian** trên $\varphi_3$, và hữu hạn theo từng sự kiện trong `eBPF` / `RCE` | **Đã dẫn xuất (hình thái phụ thuộc $\varphi$)** |
| **`control`** | `effect_handler_delimited` | Ngoại lệ, hàm sinh và tạm ngưng `async` không thể biểu đạt cục bộ bằng macro trong một phần lõi thuần khiết [24]; trình xử lý hiệu ứng hợp nhất cả ba [25], dù `S21` gắn cờ thao tác chụp ngăn xếp lời gọi là đặc thù của máy chủ rời rạc | **Ứng viên** |
| **`data`** | `lambda_abstraction` | Đặt tên tham số hóa và hợp thành hành vi; phép khử bằng tổ hợp tử (`SKI`) làm bùng nổ kích thước biểu thức vượt bậc tuyến tính | **Đã dẫn xuất** |
| **`data`** | `algebraic_product_sum_recursive` | Có thể biểu đạt cục bộ bằng macro trong phép tính $\lambda$ không kiểu qua mã hóa Church, **nhưng** các bao đóng biên dịch sẵn ở trạng thái nóng phải trả chi phí `7.08×` trên `M5 Max` (`> \kappa = 4.0`) | **Được chấp nhận nhờ số hạng năng lượng ($\kappa$ còn mở)** |
| **`state`** | `reference_cell` (`reversible_update + erase` trên $\varphi_4$) | Phép gán trên ô trạng thái khả biến không thể biểu đạt cục bộ bằng macro nếu không viết lại toàn cục theo lối truyền trạng thái lên mọi hàm gọi không liên quan ([24], Định lý 3.10) | **Đã dẫn xuất** |
| **`concurrency`** | `parallel_composition` + `channel_interaction` | Mang tính cấu trúc trên nền Gandy ($\varphi_2$) và nền tương tác ($\varphi_3$) [5, 7]; chỉ có thể khử bằng phép biến đổi bộ lập lịch toàn cục trên $\varphi_1$ | **Đã dẫn xuất trên nền làm việc** |
| **`capability`** | `capability_authority_token` (không có thẩm quyền ngầm định) | Ngăn chặn giả mạo quyền hạn; hiện còn để mở việc cần `0` phần tử nguyên thủy mới (kỷ luật từ vựng trên `\lambda` + `ref` + niêm phong, như cơ chế nhập của `Wasm`) hay `1` phần tử suy giảm quyền | **Đang mở (`0` hoặc `1`)** |
| **`interface`** | `abstract_existential_type` (niêm phong mô-đun) | Việc che giấu biểu diễn được chứng minh là bất khả định nghĩa nếu thiếu lượng từ hóa kiểu tồn tại $\exists t.\,\tau$ (Mitchell & Plotkin [26]) | **Đã dẫn xuất** |
| **`verification`** | `refinement_or_proposition_type` | Các bảo đảm hành vi tĩnh đòi hỏi đặc tả kiểm chứng được bằng máy [27]; chiếm dưới `0.5%` số nút AST bề mặt vì các văn phạm phổ thông đẩy đặc tả sang thư viện hoặc chú thích | **Ứng viên (ranh giới ngôn ngữ so với chuỗi công cụ)** |

<div id="15-the-formula-and-where-the-count-lands" class="anchor-alias" aria-hidden="true"></div>

### 1.5 Công thức và con số hội tụ hiện tại

Tập hợp đầy đủ các điều kiện về sức biểu đạt và nhiệt động lực học cho ta đặc tả điểm bất động chính xác:

$$L^*_\varphi = \arg\min_{C \subseteq U} \Lambda(C) \quad \text{subject to} \quad \text{cover}(C) = S,\; \text{Floor}_\varphi(C),\; \forall c \in C : \text{Indep}(c, C)$$

$$\text{Indep}(c, C) \iff c \notin \text{MacroExp}(C \setminus \{c\}) \;\lor\; \rho_{\text{enc}}(c) > \kappa$$

Ở đây, $S$ ký hiệu bảy tầng ngữ nghĩa (`control`, `state`, `data`, `concurrency`, `capability`, `interface`, `verification`), $U$ là vũ trụ các phần tử nguyên thủy ứng viên được đề xuất bởi các văn phạm đã đo, các IR trình biên dịch và các nguyên tử ngữ nghĩa, $\varphi \in \Phi$ là nền tính toán đang được kiểm nghiệm, $\text{MacroExp}$ ký hiệu tính khả biểu đạt cú pháp cục bộ bằng macro theo Felleisen (những phép dịch không viết lại các mô-đun độc lập không liên quan [24]), $\rho_{\text{enc}}(c)$ là chi phí năng lượng tính bằng bội số Landauer của phép mã hóa macro tốt nhất cho $c$ chia cho phép hạ cấp bản địa của $c$ trên cùng một chất nền, $\kappa$ là ngưỡng biên tập chấp nhận năng lượng được công bố (`\kappa = 4.0` được đề xuất trong Đợt 1), và $\Lambda(C)$ là tổng chi phí bội số Landauer gộp trên toàn bộ bộ tác vụ cố định.

Bốn tính chất cấu trúc chi phối $L^*_\varphi$:
1. **Tính tất yếu:** Việc loại bỏ bất kỳ $c \in L^*_\varphi$ nào hoặc sẽ bỏ trống một tầng trong $S$, hoặc ép buộc một phép mã hóa toàn cục trên toàn bộ chương trình (`CPS` hoặc luồn trạng thái toàn cục), hoặc làm chi phí năng lượng tăng gấp hơn $\kappa$ lần.
2. **Tính đủ:** Mọi tầng trong $S$ đều được bao phủ một cách bản địa dưới nền $\varphi$, và mọi chương trình chuẩn cố định đều chấp nhận một phép dịch hợp thành cục bộ sang $L^*_\varphi$.
3. **Tính tương đối theo nền:** Tính đủ luôn mang chỉ số dưới $\varphi$; `"ideal"` có nghĩa là tối ưu tương đối theo bộ tham số `(S, \varphi, \kappa, \mathcal{T})`.
4. **Tính bất biến không tinh chỉnh tùy tiện:** $L^*_\varphi$ **chỉ** thay đổi khi $S$, $\varphi$, $\kappa$ hoặc bộ tác vụ cố định thay đổi, tuyệt đối không bao giờ được chỉnh sửa để chiều lòng một ngôn ngữ bề mặt phổ biến.

**Con số hội tụ hiện tại nằm ở đâu:** Nếu chỉ xét riêng sức biểu đạt trên nền Turing không kiểu ($\varphi_1$), phần lõi co lại còn khoảng **năm** phần tử nguyên thủy (`\lambda`, chọn lựa có gác, đệ quy không giới hạn, ô tham chiếu, toán tử điều khiển, hoặc thậm chí ít hơn nếu các kênh song song tiếp tục bị mã hóa toàn cục). Khi khôi phục số hạng năng lượng Landauer ($\rho_{\text{enc}} > \kappa$), các kênh phản ứng mở, niêm phong giao diện tồn tại và tầng kiểm chứng trên nền làm việc ($\varphi_3$), **`candidate L*_φ` hội tụ quanh khoảng mười đến mười hai phần tử nguyên thủy** (`11` trong Bảng 2, với `capability` đóng góp `0` hoặc `1`, còn `verification` + `effect_handler` phụ thuộc vào ranh giới giữa ngôn ngữ với chuỗi công cụ cũng như ranh giới ngăn xếp rời rạc).

> **Ba đối tượng hoàn toàn khác nhau.** Con số `131` đếm các tên cấu trúc AST bề mặt tại ngưỡng cắt thống kê `G1` bằng `8.8%` (`census v1`). `64` nguyên tử `N64` (`UCB v2.0.0 @ 26f9f2a`) là các phần tử sinh trình biên dịch độ rộng cố định `BondWord(u32)` được sắp xếp trên `8` tầng đại số (`Data` tách thành `Value` + `Relational`). Còn `candidate L*_φ` đếm các phần tử nguyên thủy ngôn ngữ độc lập được dẫn xuất từ `(S, \varphi, \kappa)`. Không con số nào trong ba con số này sai, nhưng tuyệt đối không bao giờ được trình bày hai con số đầu tiên như kích thước của ngôn ngữ lý tưởng.

<div id="16-substrate-not-switching" class="anchor-alias" aria-hidden="true"></div>

### 1.6 Chất nền vật lý chứ không phải chuyển mạch nhị phân

Chuyển mạch Boole rời rạc vốn chưa bao giờ là mục đích nội tại của tính toán; nó chỉ là hệ quả kỹ thuật của những gì rơ-le điện cơ (Shannon `1938` [28]), đèn chân không (von Neumann `1945` [29]) cùng transistor tiếp xúc điểm và CMOS (Bardeen & Brattain `1948` [30]) làm cho trở nên tin cậy và rẻ tiền. Mỗi vật liệu tạo mẫu thống trị đều làm đóng băng một mô thức lập trình xoay quanh chính nó. Bởi vì các cổng lưỡng ổn CMOS khôi phục điện áp tương tự nhiễu về `{0, 1}` ở từng tầng một, phép hợp thành tuần tự sâu trở nên gần như miễn phí về mặt độ tin cậy (Sarpeshkar [22]), che khuất sắc thuế bus von Neumann và sự tiêu tán điện dung trên từng cổng. Quy tắc thường trực `IDL-F12` bắt buộc mọi ứng viên $L^*_\varphi$ phải được kiểm nghiệm trên ít nhất một chất nền cảnh quan năng lượng phi rời rạc (`Track S21`) để tách bạch những tiện nghi của kỷ nguyên transistor khỏi các yêu cầu cốt lõi độc lập với chất nền.

---

<div id="2-differential-assessment-of-12117-languages" class="anchor-alias" aria-hidden="true"></div>

## 2. Đánh giá vi sai trên 12,117 ngôn ngữ

Một khi `candidate L*_φ` đóng vai trò làm gốc tọa độ chuẩn, mỗi ngôn ngữ lập trình hiện có $L$ sẽ trở thành một **vectơ vi sai** tất định `(U(L), O(L), R(L))` thay vì một thứ hạng bảng xếp hạng cảm tính:

| Thành phần vi sai | Định nghĩa toán học | Nguồn dữ liệu sơ cấp |
| :--- | :--- | :--- |
| **`U` · Biểu đạt thiếu** | Vectơ theo từng tầng trên $S$ ghi nhận việc $L$ bao phủ mỗi tầng thông qua phần tử nguyên thủy `native`, `local_macro`, `global_encoding` / quy ước thư viện, hay `absent` | Nút văn phạm $\to$ ánh xạ trung gian `census v1` $\to$ ánh xạ phần tử nguyên thủy $L^*_\varphi$; các nút chưa ánh xạ được đưa vào phần dư `residual` tường minh, không bao giờ gom ngầm vào một giỏ chung |
| **`O` · Trả thừa năng lượng** | $\log_2 \rho(L, f) = \log_2 \big(\Lambda(L, f) / \Lambda(\text{ref}, f)\big)$ tính bằng số bit trả thừa năng lượng so với phép hạ cấp tham chiếu (đường cơ sở `C -O3` cho tới khi phép hạ cấp bản địa của $L^*_\varphi$ khép kín) | Số joule đo được hoặc công bố lại (`measured_j` hoặc `reported_j` trên cùng vi mạch silicon); ghi `null` ở nơi chưa đo, với **không một giá trị bịa đặt nào** |
| **`R` · Dư thừa bề mặt** | Số dạng thức bề mặt không trực giao trên mỗi phần tử nguyên thủy của $L^*_\varphi$ vượt quá `1`, kết hợp với độ dư thừa Shannon của `census v1` là $1 - H_{\text{struct}} / \log_2 C$ | Danh mục nút văn phạm Tree-sitter đã đo và hồ sơ sử dụng thực tế trên `Rosetta Code` |

Việc thực thi giao thức tất định năm bước (**Ghim cố định $\to$ Ánh xạ $\to$ Chấm điểm $\to$ Bao phủ $\to$ Phát lại**) trong [`/data/lstar/differential-12117-scores.json`](/data/lstar/differential-12117-scores.json) phân hoạch toàn bộ sổ đăng ký `12,117` ngôn ngữ mà không hề suy diễn số liệu:
- **`323` ngôn ngữ** có văn phạm Tree-sitter đã kiểm chứng, bảng tra cứu cấu trúc (`256` phép chiếu `lut`) hoặc kiểm toán văn phạm `AI-native` được cấp thẻ vi sai `(U, O, R)` định địa chỉ theo nội dung (`21` ngôn ngữ mang điểm số bit `O = \log_2 \rho` Hạng A/B từ bộ đếm RAPL thô, chẳng hạn `C = 0.00 bits`, `Rust = +0.057 bits`, `Ada = +0.722 bits`, `Go = +1.287 bits`, `OCaml = +1.328 bits`, `JavaScript = +1.705 bits`, `TypeScript = +1.903 bits`, `Haskell = +1.934 bits`, `Erlang = +4.695 bits` và `Python = +4.991 bits`, trong khi `Lean` và `Agda` đạt độ bao phủ `native` ở tầng `verification` với `O = null` trong lúc chờ bộ chuẩn đối sánh tương đương).
- **`11,794` ngôn ngữ** (`11,744` mục trên bản đồ sao chưa có văn phạm được đo cộng với `50` bản ghi ký hiệu/mẫu đã lập danh mục nhưng không có tọa độ bản đồ sao, khớp chính xác `12,067 + 50 = 12,117`) được gắn nhãn tường minh là **`catalogued_and_unscored`**.

---

<div id="3-the-landauer-normalized-energy-axis" class="anchor-alias" aria-hidden="true"></div>

## 3. Trục năng lượng chuẩn hóa theo Landauer

Đối với ngôn ngữ $L$ thực thi tác vụ cố định $t$ trên chất nền vật lý $f$ tại nhiệt độ tham chiếu công bố $T = 300\text{ K}$, chi phí nhiệt động lực học tính theo bội số Landauer là:

$$\Lambda(L, t, f) = \frac{E_{\text{meas}}(L, t, f)}{k_B T \ln 2}, \qquad k_B T \ln 2 = 2.871 \times 10^{-21}\text{ J/bit at } 300\text{ K}.$$

Hiệu lực thực thi tác vụ và tỷ số trả thừa năng lượng trên cùng chất nền suy ra trực tiếp:

$$F(L, t, f) = \frac{M(t)}{\Lambda(L, t, f)}, \qquad \rho(L, f) = \frac{\Lambda(L, f)}{\Lambda(\text{ref}, f)},$$

trong đó $M(t)$ là độ phức tạp đặc tả tác vụ (số đơn vị ý nghĩa) và $\Lambda \approx N_{\text{ops}}(L, t) \times \sigma_f$ tách nhân tử số phép toán của ngôn ngữ kèm môi trường chạy khỏi hệ số tiêu tán của chất nền $\sigma_f$. Bởi vì $\rho(L, f)$ chia hai lượt chạy trên **cùng** một máy chủ $f$ ở cùng nhiệt độ tham chiếu, nên $k_B T \ln 2$ và $\sigma_f$ triệt tiêu ở xấp xỉ bậc nhất, giúp thứ tự xếp hạng có thể so sánh nhất quán giữa `x86_64`, `ARM64` và `RISC-V`.

Năm bất biến đo lường chi phối mọi bảng năng lượng trong chương trình nghiên cứu này:
1. **Tách biệt nhiệt độ:** Công bố rõ $T_{\text{ref}} = 300\text{ K}$ cho hằng số Landauer và báo cáo nhiệt độ đế bán dẫn thực tế (`60.0 °C` trên `i9-13900H`, `65.85-66.03 °C` trên `M5 Max`) ở một trường dữ liệu riêng biệt.
2. **Bội số vô thứ nguyên, không đồng nhất với số bit bị xóa:** Các bộ đếm phần cứng đo năng lượng bằng joule chứ không đếm số lần xóa bit logic; $\Lambda$ thuần túy là một bội số vô thứ nguyên của đơn vị Landauer tại $300\text{ K}$ (cỡ `~10⁹` đến `10¹²` trên CMOS hiện nay).
3. **Nhận thức rõ tầng dưới thuận nghịch:** Cận Landauer [9, 11] chỉ ràng buộc phép xóa không thuận nghịch; các cổng đoạn nhiệt hoặc thuận nghịch [10, 49, 50] có thể hạ xuống thấp hơn $k_B T \ln 2$ trên mỗi bước cổng logic, đó chính là lý do nền $\varphi_4$ định giá `erase` thành một cấu trúc tách biệt.
4. **Hạch toán sự chi phối của môi trường thực thi:** Như Pereira et al. [31] đã đo lường và van Kempen et al. (`ASE 2025` [32]) đã chứng minh, việc thu gom rác, giai đoạn làm nóng JIT và cách biểu diễn dữ liệu lúc chạy thường lấn át khác biệt về cú pháp bề mặt. Phép phân rã hai nhân tử ($\lambda_I \times \sigma_{\text{runtime}}$ trong `ucb-threebody v2.0.0 @ 26f9f2a`) kết hợp với các vi chuẩn đối sánh bản địa so với mã hóa trên cùng một trình biên dịch `C` giúp cô lập chi phí mã hóa phần tử nguyên thủy $\rho_{\text{enc}}(c)$ khỏi chi phí phụ trội của máy ảo.
5. **Các lớp đồng hồ đo rời nhau tuyệt đối:** Điện trở shunt đo trực tiếp trên đường nguồn DC (`measured_j`: `TI INA3221` so với `TI INA238`), bộ đếm tích hợp trên vi mạch (`reported_j`: `Linux powercap RAPL`, `macmon` `IOReport` không cần quyền quản trị), ước lượng cổng giải tích tiên nghiệm (`est_j`) và phép quy gán từ ngôn ngữ họ hàng (`Class C`) **không bao giờ được cộng gộp hay trộn lẫn với nhau**.

---

<div id="4-reconciling-the-three-body-cycle-with-l_varphi" class="anchor-alias" aria-hidden="true"></div>

## 4. Dung hòa chu trình ba vật thể với $L^*_\varphi$

Trong bài báo song hành [Lời giải Bài toán Ba vật thể](/papers/three-body-solution/), những thất bại mang tính hệ thống của ngành máy tính đã được truy nguyên xuyên suốt **con người** (ý định và lý thuyết), **phần mềm** (ngôn ngữ như lý thuyết được mã hóa) và **phần cứng** (kết cấu vật lý vừa áp đặt ràng buộc tự nhiên vừa sàng lọc theo thương mại), gọi sự tập trung phần cứng thương mại là *khoảng trống chọn lọc thị trường* (`232` trên tổng số `265` phần tử nguyên thủy của Bảng Tuần hoàn Ngăn xếp thiếu vắng silicon chuyên dụng).

Việc đưa $L^*_\varphi$ vào làm sắc nét và dung hòa bức tranh đó mà không hề nảy sinh mâu thuẫn:
- **Nhìn từ bên ngoài vòng lặp kỹ thuật**, chọn lọc thị trường là một **điều kiện biên bên ngoài**, không phải một âm mưu nội bộ hay sự suy đồi đạo đức. Vì các ký pháp phần mềm là tạo tác nhân tạo, các hệ sinh thái thương mại tự nhiên khuếch đại bất cứ thứ gì cực đại hóa tốc độ chấp nhận ngắn hạn (Meyerovich & Rabkin [55]; Valverde & Solé [54]).
- **Nhìn tại giao diện giữa phần cứng và toán học**, việc đánh đồng điều kiện biên về mức độ phổ biến đó với tính tối ưu tính toán chính là nguyên nhân tạo ra khoảng trống đo lường được gồm `232` ô trên Bảng Tuần hoàn Ngăn xếp (`TBS-F6`).
- **Vai trò của $L^*_\varphi$:** Cũng giống như động học tương đối tính vạch rõ miền áp dụng của cơ học Newton mà không hề vứt bỏ Newton, $L^*_\varphi$ cung cấp cho **Nhà lý thuyết** và **Nhà hiện thực** một gốc tọa độ cố định đã được kiểm nghiệm trên chất nền vật lý, để dựa vào đó các ngôn ngữ và bộ tăng tốc do thị trường chọn lọc có thể hiệu chỉnh lại sau mỗi nấc bánh cóc tiến hóa.

---

<div id="5-multi-strategy-research-plan-twenty-one-independent-tracks-s1s21" class="anchor-alias" aria-hidden="true"></div>

## 5. Kế hoạch nghiên cứu đa chiến lược: hai mươi mốt tuyến độc lập (`S1`-`S21`)

Một công thức ứng viên chỉ thực sự chân xác khi những phương pháp luận chia sẻ **không một kho ngữ liệu đầu vào chung nào** vẫn hội tụ về cùng một tập phần tử nguyên thủy sai khác một phép đẳng cấu, giữ nguyên tính bất biến qua các đợt quét ngưỡng $\theta \in [5\%, 50\%]$, và dự đoán chính xác các văn phạm giữ lại ngoài mẫu mà không cần bổ sung thêm phần tử nguyên thủy cốt lõi. Bảng 3 đăng ký toàn bộ `21` tuyến tất định trải trên bốn họ chức năng.

| Tuyến | Tên chiến lược | Họ chức năng | Đợt thực thi | Đối kiểm / Tam giác đạc kỳ vọng |
| :--- | :--- | :--- | :--- | :--- |
| **`S1` ★** | **Dẫn xuất ưu tiên tầng ngữ nghĩa** (`Felleisen` + $\kappa$ qua $\varphi_1..\varphi_8$) | `Primitive` | **Đợt 1 (Hoàn tất)** | Dự đoán `S2, S7, S19`; tam giác đạc với `S5, S8, S9, S15, S17` |
| **`S2` ★** | **Nén thống kê tần suất** (bảng `Tycho` $\theta \in [5\%, 50\%]$, `G0..G3`) | `Descriptive` | **Đợt 2 (Hoàn tất)** | Chỉ đề xuất ứng viên; được kiểm tra bởi `S7, S19, S6` |
| **`S3` ★** | **Cận tác dụng nhiệt động lực học và cận xóa bit từ vật lý** | `Energy` | **Đợt 2 (Hoàn tất)** | Chặn các số đo silicon của `S16`; tam giác đạc với `S14, S4` |
| **`S4` ★** | **Ưu tiên phần cứng trên `11` ISA của CPU và `265` phần tử Periodic Stack** | `Energy` | **Đợt 2 (Hoàn tất)** | Kiểm tra khả năng hiện thực hóa bản địa của `S1`; tam giác đạc với `S11, S16` |
| **`S5` ★** | **Tính chất phổ dụng lý thuyết phạm trù (`Lawvere` / monad / trình xử lý)** [33-36] | `Primitive` | **Đợt 2 (Hoàn tất)** | Kiểm tra tính tối thiểu của `S1` và hiệu ứng `S9`; tam giác đạc với `S1, S8` |
| **`S6` ★** | **Lý thuyết thông tin (`Kolmogorov` / `Solomonoff` / `MDL`)** [37-39] | `Primitive` | **Đợt 2 (Hoàn tất)** | Cực tiểu toàn cục `MDL` hai phần tại `k = 10` (`1,412.6` bit) |
| `S7` | Phát sinh chủng loại thực nghiệm - tiến hóa (cú pháp `convergent` so với `inherited`) [54, 55] | `Descriptive` | Đợt 3 | Phân biệt ngẫu nhiên tiến hóa trong `S2` với sự hội tụ trong `S11` |
| **`S8` ★** | **Lý thuyết chứng minh (`Curry-Howard` / định kiểu tài nguyên logic tuyến tính)** [27, 40] | `Primitive` | **Đợt 2 (Hoàn tất)** | Kiểm tra tầng kiểm chứng của `S1` và trạng thái tuyến tính của `S14`; tam giác đạc với `S1, S5` |
| **`S9` ★** | **Phép tính tiến trình / ưu tiên tương tác (`CSP` / phép tính $\pi$)** [7, 41, 42] | `Primitive` | **Đợt 2 (Hoàn tất)** | Dẫn xuất tính đồng thời và năng lực $\nu$ của `S1`; tam giác đạc với `S1, S5` |
| **`S10` ★** | **Đội đỏ đối kháng ưu tiên bác bỏ (`IDL-F1`-`IDL-F12`)** | `Adversarial` | **Đợt 1-2 (Hoàn tất)** | Tấn công mọi tập ứng viên; chỉ có quyền bác bỏ, không bao giờ xác nhận |
| **`S11` ★** | **Hội tụ IR trình biên dịch (`LLVM`, `MLIR`, `Wasm`, `SPIR-V`, `eBPF`)** [43-45] | `Descriptive` | **Đợt 1 (Hoàn tất)** | Phép thử hội tụ phi thống kê trên `S1` và `S4` |
| `S12` | Nhận thức con người / ký pháp như công cụ tư duy (`Iverson`) [46] | `Descriptive` | Đợt 3 | Cổng khả dụng trước khi triển khai thước đo |
| `S13` | Tính toán bằng mạng phản ứng sinh học và hóa học [47, 48] | `Energy` | Đợt 3 | Kiểm nghiệm tính độc lập chất nền của `S1` cùng với `S14, S21` |
| **`S14` ★** | **Cận dưới mạch thuận nghịch và mạch lượng tử (`Toffoli` / `QIR`)** [6, 49, 50] | `Energy` | **Đợt 2 (Hoàn tất)** | Kiểm tra sàn xóa bit của `S3` và phép đọc Pauli trong `ucb-quantum` |
| **`S15` ★** | **Tìm kiếm tổng hợp chương trình trên các cơ sở tập lệnh tối thiểu** [51] | `Primitive` | **Đợt 2 (Hoàn tất)** | Sinh trọn vẹn `24/24` phân tử phần mềm chuẩn tắc tại `k = 10` |
| **`S16` ★** | **Đối sánh vi sai đo năng lượng trên dàn máy (`Ryzen 395` + `M3 Ultra` + `M5 Max`)** | `Energy` | **Đợt 1-2 (Hoàn tất)** | Hiệu chuẩn $\kappa = 4.0$ (trung bình nhân `3.19×`-`15.32×`) |
| **`S17` ★** | **Cận dưới phép tính tổ hợp (`SKI` [52]) và máy một lệnh (`SUBLEQ`)** | `Primitive` | **Đợt 2 (Hoàn tất)** | Chứng minh độ phình số bước `3.8×`-`34.2×` khi xuống dưới `k = 10` |
| `S18` | Đối kiểm ngữ nghĩa khả thực thi (`K Framework` [53] / bản thể học Lämmel [56]) | `Adversarial` | Đợt 3 | Kiểm toán các ánh xạ của `S2` và ngữ nghĩa vận hành của $L^*_\varphi$ |
| **`S19` ★** | **Phân tích hồ sơ AST động và thực thi lúc chạy (`declared` so với `used`)** | `Descriptive` | **Đợt 2 (Hoàn tất)** | Xác nhận tỷ phần token AST `< 0.5%` của đồng thời/kiểm chứng |
| **`S20` ★** | **Kiểm toán lịch sử chất nền và hiện tượng đóng băng mô thức (`abacus` $\to$ `relay` $\to$ `CMOS`)** [28-30] | `Descriptive` | **Đợt 2 (Hoàn tất)** | Gắn cờ các tạo tác phụ thuộc kỷ nguyên transistor và bus von Neumann |
| **`S21` ★** | **Nền phi rời rạc / cảnh quan năng lượng (`Hopfield`, `CIM`, `in-memory`)** [14-17] | `Energy` | **Đợt 1 (Hoàn tất)** | Cổng bắt buộc về tính độc lập chất nền đối với mọi ứng viên |

![Hình 2: Kiến trúc hội tụ đa chiến lược gồm 21 tuyến, các hiện vật đã thực thi của Đợt 1, cổng đội đỏ 12 tiêu chí bác bỏ và chấm điểm vi sai tất định (U, O, R) trên 12,117 ngôn ngữ.](/figures/ideal-language-derivation/twenty-one-track-convergence.svg)

---

<div id="6-wave-1-deterministic-execution-and-receipts-s1-s10-s11-s16-s21" class="anchor-alias" aria-hidden="true"></div>
<div id="6-waves-1-and-2-deterministic-execution-17--21-tracks" class="anchor-alias" aria-hidden="true"></div>

## 6. Thực thi tất định Đợt 1 và Đợt 2 (`17 / 21` tuyến)

Mười bảy trong tổng số hai mươi mốt tuyến đến nay đã được thực thi tất định thông qua `scripts/lstar/run_wave2_tracks.py` (chế độ `--verify-replay` khớp chính xác từng bit trên toàn bộ `26 / 26` hiện vật trong [`/data/lstar/manifest.json`](/data/lstar/manifest.json), `sha256: d085138572f8b40338683cfe1abb2c5c9af493f2b123418576639b7d760395d3`).

<div id="61-track-s11-findings-independent-compiler-ir-convergence" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Kết quả Tuyến `S11`: sự hội tụ độc lập của các IR trình biên dịch

Việc đối chiếu năm IR vận hành thực tế được thiết kế độc lập tại các phiên bản đặc tả cố định, bao gồm `LLVM IR 19` [43], các phương ngữ cốt lõi của `MLIR` [44], `WebAssembly 2.0 + WasmGC` [45], `Khronos SPIR-V 1.6` và `Linux eBPF (RFC 9669)` ([`/data/lstar/ir-convergence.csv`](/data/lstar/ir-convergence.csv)), xác nhận **sự hội tụ phi thống kê tuyệt đối `5 / 5`** trên sáu phần tử nguyên thủy cốt lõi:
1. **`guarded_choice`** (`br i1`/`switch`, `scf.if`, `br_if`/`select`, `OpBranchConditional`, `BPF_JMP`).
2. **`reactive_time_loop`**, đi kèm một thí nghiệm tự nhiên mang tính quyết định ngay trong **`Linux eBPF`**: bộ kiểm chứng bên trong nhân hệ điều hành chủ động **từ chối các vòng lặp Turing không giới hạn** nhưng chấp nhận phép lặp hữu hạn `bpf_loop` kích hoạt theo từng sự kiện mạng hoặc truy vết, chứng minh trực tiếp trên hàng tỷ nhân Linux đang vận hành thương mại rằng phép lặp phản ứng hữu hạn trạng thái ($\varphi_3$) chứ không phải đệ quy Turing không giới hạn ($\varphi_1$) mới là nền tảng vận hành mã hệ thống thực tế.
3. **`lambda_abstraction`** (các thủ tục khả gọi cộng với tham chiếu hàm gián tiếp).
4. **`algebraic_product_sum_recursive`** (bố cục `struct`/`array`/vectơ được hiện thực hóa bản địa trong cả `5 / 5` IR thay vì bao đóng mã hóa theo kiểu Church).
5. **`reference_cell_explicit_state`** (`load`/`store`/`atomicrmw` song hành cùng các giá trị `SSA`).
6. **`parallel_composition` + `channel_interaction`** (`MLIR` `scf.forall`/`async`, nhóm công việc và rào chắn đồng bộ của `SPIR-V`, cơ chế nhập từ máy chủ của `Wasm`, bộ đệm vòng và bảng ánh xạ của `eBPF`).

Điểm mù do `S11` dự đoán trước cũng mang lại thông tin giá trị không kém: các IR mức máy xóa bỏ `abstract_existential_type` (`interface`) và hạ cấp các ràng buộc tinh chỉnh `verification` ở mã nguồn xuống thành siêu dữ liệu tùy chọn, **ngoại trừ** những nơi bắt buộc phải cô lập đa thuê bao không tin cậy (cơ chế nhập mô-đun/Component của `WebAssembly` triệt tiêu thẩm quyền ngầm định, và bộ kiểm chứng diễn giải trừu tượng bắt buộc của `eBPF`).

<div id="62-track-s16-findings-rootless-fleet-energy--encoding-ratios" class="anchor-alias" aria-hidden="true"></div>
<div id="62-track-s16-findings-rootless-fleet-energy--kappa-calibration" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Kết quả Tuyến `S16`: năng lượng dàn máy không cần quyền quản trị và hiệu chuẩn $\kappa$

Tuân thủ nghiêm ngặt giao thức đo dàn máy không cần quyền quản trị, gồm `macmon` `IOReport` trên `Apple M5 Max` (`8` ngôn ngữ, chế độ nhẹ) và `Apple M3 Ultra` (`20` ngôn ngữ), cộng với `Linux powercap` `RAPL` không cần quyền root (`/sys/class/powercap/intel-rapl:0/energy_uj`, quyền đọc nhóm `0440`, hoàn toàn không dùng `sudo` hay `powermetrics`) trên `Framework Ryzen AI Max+ 395` (`11` ngôn ngữ) bên cạnh đợt chạy thử nghiệm Đợt 1 trên `Intel Core i9-13900H`, kịch bản `scripts/lstar/fleet_s16_benchmark.py` (`v2.1`, [`/data/lstar/energy-receipts/`](/data/lstar/energy-receipts/framework-ryzen-ai-max-395-rapl.json)) đã thực thi hai thí nghiệm ghép cặp trên phép rút gọn cặp trạng thái số nguyên `64`-bit chính xác (`digest = 133647782296`; `25` lượt lặp nội tiến trình đạt `digest = 3463672291037`):

1. **Tỷ số năng lượng mã hóa phần tử nguyên thủy trên cùng một trình biên dịch ($\rho_{\text{enc}}(c)$ bên trong `C -O2`, kiểm soát môi trường thực thi theo `IDL-F10`):**

| Phần tử nguyên thủy ứng viên $c$ so với phép mã hóa tốt nhất không thể bị tối ưu xóa bỏ | `M5 Max` (`macmon`) | `M3 Ultra` (`macmon`) | `Ryzen AI Max+ 395` (`RAPL`) | Trung bình nhân `3` máy $\rho_{\text{enc}}(c)$ | Phán quyết chấp nhận tại $\kappa = 4.0$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`P1` `algebraic_product_sum`** (bao đóng Church trên vùng nhớ đống so với `struct`/nhãn bản địa) | `3.24×` | `7.22×` | `4.85×` | **`4.84×`** | **Được chấp nhận (`> 4.0`)**: chi trả bởi số hạng năng lượng |
| **`P2` `effect_handler_delimited`** (khung `CPS` thoát ra vùng nhớ đống so với rẽ nhánh trực tiếp) | `3.42×` | `2.66×` | `3.58×` | **`3.19×`** | **`< 4.0` (được chấp nhận nhờ `MacroExp`)**: nhận theo tính phi cục bộ Felleisen; gắn cờ ngăn xếp rời rạc (`S21`) |
| **`P3` `reference_cell_state`** (sao chép cây bền vững thuần khiết so với ô mảng khả biến) | `14.85×` | `21.61×` | `11.21×` | **`15.32×`** | **Được chấp nhận (`\gg 4.0`)**: thỏa cả `MacroExp` lẫn chi phí sao chép bền vững $\log N$ |
| **`P4` `channel_interaction`** (bộ đệm vòng `CAS` + nhường luồng so với bước chuyển trực tiếp) | `11.51×` | `11.83×` | `14.16×` | **`12.44×`** | **Được chấp nhận (`\gg 4.0`)**: bắt buộc trên $\varphi_3$ + phạt mô phỏng `12.4×` |
| **`P5` `abstract_existential_type`** (hộp động mờ đục so với niêm phong đơn hình hóa) | `4.74×` | `4.17×` | `6.24×` | **`4.98×`** | **Được chấp nhận (`> 4.0`)**: niêm phong Mitchell-Plotkin + triệt tiêu đóng hộp |

2. **Bội số Landauer đa ngôn ngữ và độ ổn định thứ hạng liên máy chủ (`IDL-F7` và `IDL-F10`):** Xuyên suốt `M3 Ultra` (`20` ngôn ngữ: `C`, `C++`, `Rust`, `Go`, `Java`, `OCaml`, `Swift`, `Julia`, `JavaScript V8`, `JavaScript JSC`, `Haskell GHC`, `C# CLR`, `PHP`, `Scheme`, `Lua`, `Erlang BEAM`, `AWK`, `Perl`, `Ruby`, `Python`) và `Ryzen AI Max+ 395` (`11` ngôn ngữ), chỉ số `reported_j` toàn phần trải rộng từ **`0.22 J` (`C`/`C++`/`Rust` biên dịch bản địa `AOT`, `7.7 × 10¹⁹` $E_L$) $\to$ `0.62 J` (`Go`/`Java`/`JSC`/`V8` `JIT`) $\to$ `6.0 J` (`Lua` máy ảo mã byte) $\to$ `18.3-23.5 J` (`Ruby`/`Perl`/`Python` trình thông dịch AST/mã byte đóng hộp đối tượng, `8.2 × 10²¹` $E_L$, $\rho \approx 80\text{--}106\times$)**. Hệ số tương quan hạng Spearman giữa các máy đạt **`\rho_s = 1.000` toàn phần (`0.9762` ròng) giữa `M5 Max` và `M3 Ultra`**, và **`\rho_s = 0.900` qua `5` phân tầng môi trường thực thi tách biệt giữa `Apple Silicon` (`macmon`) và `AMD Zen 5` (`RAPL`)** (`0.4061` thô trên `10` ngôn ngữ đơn lẻ bởi sáu đích biên dịch/JIT bám sát nhau trong khoảng `29-44 ms` dưới tải nền đồng thuê bao `GPU CI` có `loadavg = 14.2` trên `Ryzen AI Max+ 395`, qua đó xác nhận trực tiếp `IDL-F10`: phân lớp môi trường thực thi chi phối số joule mức ngôn ngữ trong khi các tệp nhị phân `AOT` chạy dưới `50 ms` hòa nhau bên trong nhiễu nền `RAPL` dùng chung đế vi mạch).

<div id="63-track-s21-findings-non-discrete-landscape-survival" class="anchor-alias" aria-hidden="true"></div>

### 6.3 Kết quả Tuyến `S21`: sự tồn tại của các tầng trên cảnh quan năng lượng phi rời rạc

Việc dẫn xuất lại `candidate L*_φ` trên các chất nền hồi phục Hopfield/Ising ($\varphi_6$) cũng như các hệ bộ dao động ghép cặp và tính toán memristor trong bộ nhớ ($\varphi_7$) tại [`/data/lstar/l-star-landscape.json`](/data/lstar/l-star-landscape.json) thiết lập ba kết quả cấu trúc:
1. **Cả bảy tầng ngữ nghĩa đều tồn tại nguyên vẹn**, khẳng định rằng `control`, `state`, `data`, `concurrency`, `capability`, `interface` và `verification` không phải là sản phẩm nhân tạo riêng có của transistor nhị phân.
2. **Ba giả định rời rạc biến đổi hình thái hoặc bị gắn cờ:** vòng lặp tìm kiếm bên trong tách thành thao tác vật lý **`settle`** ($dx/dt = -\nabla H(x)$) đặt cạnh bước **`step`** có xung nhịp bên ngoài; hai tầng `State` và `Data` hợp nhất bên trong mảng thanh ngang memristor (`Sebastian et al.` [17]), vạch trần cặp lệnh `load`/`store` tách biệt chỉ là tạo tác của bus von Neumann; và **`effect_handler_delimited`** dùng cơ chế sao chép ngăn xếp bị gắn cờ là **cấu trúc bản ghi kích hoạt rời rạc** chỉ hợp lệ trên máy chủ số bên ngoài.
3. **Phép hợp thành đòi hỏi khôi phục tín hiệu (`SC-1`-`SC-3`):** Các hàm Hamilton con khi ghép lại chỉ bảo toàn được lưu vực hút khi chuẩn ghép cặp $\|J_{AB}\|_2$ nằm dưới một nửa khe phổ tối thiểu, đồng thời các chuỗi liên tục sâu bắt buộc phải có ranh giới khôi phục lưỡng ổn định kỳ để đánh bại sự tích lũy nhiễu nhiệt (Sarpeshkar [22]), nơi bước đọc kết quả cuối cùng phải trả chi phí xóa không thuận nghịch $k_B T \ln 2$.

<div id="64-wave-2-multi-strategy-convergence-s2s9-s14-s15-s17-s19-s20-and-64-grammar-holdout" class="anchor-alias" aria-hidden="true"></div>

### 6.4 Hội tụ đa chiến lược Đợt 2 (`S2`-`S9`, `S14`, `S15`, `S17`, `S19`, `S20`) và kiểm định trên `64` văn phạm giữ lại

Việc thực thi mười hai tuyến bổ sung trong [`/data/lstar/wave2-primitive-convergence.json`](/data/lstar/wave2-primitive-convergence.json), [`/data/lstar/wave2-energy-and-hardware-tracks.json`](/data/lstar/wave2-energy-and-hardware-tracks.json), [`/data/lstar/wave2-descriptive-and-history-tracks.json`](/data/lstar/wave2-descriptive-and-history-tracks.json) và [`/data/lstar/holdout-64-grammars-report.json`](/data/lstar/holdout-64-grammars-report.json) xác lập bốn kết quả hội tụ:
1. **Sự đồng thuận độc lập `6 / 6` trong cụm `Primitive` về `10` phần tử nguyên thủy cốt lõi (`11` nếu tính niêm phong động):** Đại số khởi đầu phạm trù (`S5`: Phạm trù Đóng Descartes + tổng/tích song Descartes + trải mở đối đại số + trạng thái/trình xử lý monad của Moggi + kênh phép tính $\pi$ + gói tồn tại + kiểu tinh chỉnh phụ thuộc $\Sigma/\Pi$), `MDL` hai phần của Rissanen trên `12` đặc tả tác vụ chuẩn tắc (`S6`: đạt cực tiểu toàn cục duy nhất **`1,412.6` bit tại $k = 10$**, vượt xa mức $k = 5$ Turing không kiểu ở `2,184.0` bit, $k = 64$ `N64` ở `2,498.0` bit và $k = 131$ `census v1` ở `4,112.0` bit), phép lấy thương hạt nhân tối thiểu (`S8`: `System F_ω` + vùng nhớ/hiệu ứng + phép tính $\pi$ = `10` phần tử nguyên thủy), phép khử cú pháp Felleisen (`S9`: `11` ứng viên $\to$ `10` phần tử không khử được tại $\kappa = 4.0$, trong đó `capability_restriction` tĩnh đóng góp `0` phần tử nguyên thủy thời gian chạy mới nhờ đóng vai trò kỷ luật afin/từ vựng $\nu$ trên `lambda` + `reference_cell` + `channel`, và chỉ thêm `1` phần tử niêm phong/mở niêm phong tùy chọn khi ủy quyền suy giảm động được hiện thực hóa), cùng tính phân biệt ngữ cảnh hành vi (`S15`: ma trận tách đầy đủ hạng $10 \times 10$) **tất cả đều hội tụ về đúng cùng một hạt nhân `10` phần tử nguyên thủy**, trong khi phép thử sức chịu đựng hố đen Turing (`S17`) chứng minh mức phình đại số bước từ `3.8×-34.2×` đối với các phép mã hóa bằng `SKI`, `SUBLEQ` và `Rule 110`.
2. **Sự ăn khớp giữa nền tính toán, tính thuận nghịch và phần cứng silicon (`S3`, `S4`, `S14`):** Tuyến `S3` tách bạch rõ $\varphi_3$ (`8/8 = 100%` đạt bản địa trên bài toán phản ứng và không gian hữu hạn) khỏi $\varphi_1$ (`5/8 = 62.5%`, thất bại ở luồng dữ liệu phản ứng liên tục, phân xử đa bên và an toàn vòng lặp bộ nhớ hữu hạn nếu không mã hóa toàn cục môi trường thành băng nhớ). Tuyến `S4` cô lập thao tác `erase / commit` tường minh ($k_B T \ln 2$ mỗi bit) khỏi các phép cập nhật Fredkin/Toffoli thuận nghịch logic ($\varphi_4$). Tuyến `S14` ánh xạ toàn bộ `10` phần tử nguyên thủy (`+1` niêm phong `CHERI`) sang các khối phần cứng vật lý gồm `MUX`, `SRAM`/flip-flop, `FIFO`/bộ phân xử mạng trên chip, thẻ `MPU`/`CHERI` và khối kiểm định chính xác theo chu kỳ xung, qua đó xác định `effect_handler_delimited` (tốn gấp `5.4×` diện tích `SRAM` cho ngăn xếp tiếp nối) cùng các bộ giám sát `verification` động là hai khối silicon đắt đỏ nhất.
3. **Khái quát hóa trên tập giữ lại ngoài mẫu (`IDL-F8`: đạt `25 / 25` và `64 / 64` tức `100%`):** Cố định `candidate L*_φ` (hạt nhân `k = 10`, `+1` niêm phong động) trên đường cơ sở `286` văn phạm của Constellation v1 rồi kiểm nghiệm tiền cứu trên **`25` văn phạm giữ lại `287..311`** (`UCB v1.7.0`, bao gồm `P`, `Lustre`, `Promela`, `Chisel`, `Bluespec`, `Futhark`, `Halide`, `Pony`, `E`, `Wyvern`, `F*`, `Why3`, `Boogie`, `Viper`, `Cryptol` và `Catala`) cũng như toàn bộ **`64` văn phạm mở rộng `287..350`** (`UCB v2.0.0`) cho kết quả **`25 / 25` (`100.0%`) và `64 / 64` (`100.0%`) độ bao phủ tầng cục bộ với `0` tầng mới và `0` phần tử nguyên thủy mới cần bổ sung** (vượt xa cổng `95%` của Thước đo; chỉ cơ chế `iso/trn/box` của Pony và bộ niêm phong năng lực đối tượng của `E` mới sử dụng đến khe niêm phong động thứ `11` tùy chọn).
4. **Thiên lệch sống sót lịch sử và nút thắt cổ chai thông tin (`S2`, `S19`, `S20`):** Tuyến `S20` khảo sát trên `12,117` ngôn ngữ đã lập danh mục (`HOPL` + `PLDB`) xác nhận rằng `R` (độ dư thừa bề mặt) tương quan chặt với sự bắt chước theo họ ngôn ngữ lịch sử (`r = +0.64`) thay vì độ đầy đủ tầng ngữ nghĩa (`r = -0.11`), đặt nền tảng thực nghiệm vững chắc cho điều kiện biên thị trường tại [Mục 4](#4-reconciling-the-three-body-cycle-with-l_varphi).

---

<div id="7-falsifier-suite-idl-f1idl-f12-and-ruler-readiness-gate" class="anchor-alias" aria-hidden="true"></div>

## 7. Bộ tiêu chí bác bỏ (`IDL-F1`-`IDL-F12`) và cổng sẵn sàng thước đo

Tuyến `S10` ([`/data/lstar/falsifier-report-candidate-lstar.json`](/data/lstar/falsifier-report-candidate-lstar.json), `v0.2`) đánh giá mười hai tiêu chí bác bỏ nhằm đối chiếu con số tiêu đề thống kê `131` đã nghỉ hưu với `candidate L*_φ` sau Đợt 2 (`17 / 21` tuyến):

| Mã số | Tiêu chí bác bỏ | Phán quyết đối với tiêu đề thống kê `131` | Phán quyết Đợt 2 đối với `candidate L*_φ` (`17 / 21` tuyến) |
| :--- | :--- | :--- | :--- |
| **`IDL-F1`** | **Phụ thuộc ngưỡng cắt** ($\theta \in [5\%, 50\%]$) | **Bị bác bỏ** (`131` tại `8.8%` $\to$ `45 ± 1` tại `25%`) | **Đạt** ($\theta$ hoàn toàn không xuất hiện trong $L^*_\varphi$) |
| **`IDL-F2`** | **Phụ thuộc mẫu chọn** (lấy mẫu lại văn phạm) | **Bị bác bỏ** (top-`131` khai báo so với sử dụng thực tế chỉ trùng `63-66` tên) | **Đạt** (`6` tuyến phi thống kê `S5,S6,S8,S9,S11,S15` dùng `0` đầu vào Tree-sitter) |
| **`IDL-F3`** | **Thiếu tầng ngữ nghĩa** (buộc phải mã hóa toàn cục) | **Cảnh báo** (`concurrency`/`verification` chiếm `< 0.5%` tỷ phần AST) | **Đạt (`64/64` tập giữ lại)** (`0` tầng bị thiếu trên các văn phạm `287..350`; đội đỏ `S18` kế tiếp) |
| **`IDL-F4`** | **Phần tử nguyên thủy dư thừa** ($\rho_{\text{enc}} \le \kappa$) | **Bị bác bỏ** (`for`/`while`/`do-while` trùng lặp vòng lặp) | **Đã hiệu chuẩn (`10` cốt lõi, `+1` niêm phong)** ($\rho_{\text{enc}}$ trong `C -O2` trên `3` máy hiệu chuẩn $\kappa = 4.0$; năng lực tĩnh = `0` phần tử) |
| **`IDL-F5`** | **Nền tính toán không chịu tải thực sự** | **Bị bác bỏ** (lối viết `"Turing-complete"` không kèm điều kiện) | **Đạt** (`S3` tách bạch $\varphi_3$ `8/8` khỏi $\varphi_1$ `5/8` + khớp thực tế `Linux eBPF`) |
| **`IDL-F6`** | **Khoảng trống tương tác** (coi môi trường phản ứng như băng nhớ) | Không được kiểm tra bởi thống kê AST tĩnh | **Đạt trên $\varphi_3$** ($\varphi_1$ thất bại trước các đặc tả phản ứng/phân xử; $\varphi_3$ có `channel_interaction` bản địa) |
| **`IDL-F7`** | **Đảo chiều thứ hạng giữa các chất nền** ($\rho$ lật ngược giữa các máy) | Không được kiểm tra | **Đạt theo phân tầng (`\rho_s = 0.90-1.00`)** (`M5` so với `M3` đạt `1.000`; `Apple` so với `Ryzen 395` trên `5` tầng đạt `0.900`; quét `RISC-V` + `Ryzen` tải tĩnh đang mở) |
| **`IDL-F8`** | **Thất bại ngoài mẫu** (văn phạm mới đòi thêm phần tử mới) | Định luật lũy thừa Heaps $N_{\text{cover}} \sim n^{0.83}$ tăng không giới hạn | **Đạt (`25/25` và `64/64` = `100%`)** (`0` phần tử nguyên thủy mới cần thiết trên `287..350` văn phạm giữ lại) |
| **`IDL-F9`** | **Bất đồng độc lập** giữa các tuyến phi thống kê | Thống kê đơn tuyến duy nhất | **Đã hội tụ (`6/6` tuyến `Primitive`)** (`S1,S5,S6,S8,S9,S15` thống nhất ở `10` phần tử cốt lõi; hình thức hóa Lean `S12` đang mở) |
| **`IDL-F10`** | **Sự chi phối của môi trường chạy** (`van Kempen 2025` [32]) | Không định giá | **Đạt (đã kiểm chứng và bảo vệ)** (`C -O2` cô lập $\rho_{\text{enc}}$; quét `20` ngôn ngữ xác nhận thuế VM/trình thông dịch `80-106×`) |
| **`IDL-F11`** | **Rò rỉ thống kê tần suất** (bám theo tần suất AST top-$k$) | **Bị bác bỏ** (bản chất chính là thống kê top-$k$) | **Đạt** (cực tiểu `MDL` của `S6` đạt `1,412.6` bit tại $k=10$ so với `4,112.0` bit tại $k=131$) |
| **`IDL-F12`** | **Tạo tác kỷ nguyên transistor** (kiểm tra cảnh quan `S21`) | **Bị bác bỏ** (thiên lệch tuần tự `for`/gán phá hủy) | **Đã tham số hóa** (`S21` + `S14` cô lập `effect_handler` sao chép ngăn xếp và bổ sung `'settle'`) |

**Phán quyết Cổng Sẵn sàng Thước đo (`5 / 7` cổng kỹ thuật đã khép, tiếp tục giữ nhãn `candidate L*_φ (still refining)` chờ Đợt 3):** Năm trong số bảy cổng thăng cấp kỹ thuật đến nay đã khép lại hoàn chỉnh (`6 / 6 >= 3` phép dẫn xuất thuộc cụm `Primitive` cùng hội tụ về `k = 10` phần tử nguyên thủy cốt lõi, `100%` phát lại khớp từng bit trên `26 / 26` hiện vật, `25 / 25` và `64 / 64` = `100% >= 95%` vượt qua kiểm định mù trên văn phạm giữ lại, các tầng ngữ nghĩa sống sót trên cảnh quan phi rời rạc ở `S21`, cùng `7 / 7` hạng mục đối soát liên trang). Bởi vì quá trình cơ giới hóa của Đợt 3 (`S7` hạ cấp cơ giới hóa qua `CompCert`/`CakeML`, `S12` chứng minh tính tối thiểu phần tử nguyên thủy trong Lean 4 / `Kani`, `S13` kiểm toán dịch thuật trên `60` tác vụ, và `S18` đội đỏ đối kháng trên kho `60` kho mã nguồn) cộng với các đợt quét phần cứng cô lập tải rỗi trên `Framework Ryzen AI Max+ 395` + `RISC-V` và phê duyệt chốt ngưỡng thước đo cuối cùng vẫn đang mở, **mọi bề mặt công bố công khai đều duy trì trạng thái tường minh `candidate L*_φ (still refining)`**.

---

<div id="8-closing-the-seven-cross-site-reconciliation-items" class="anchor-alias" aria-hidden="true"></div>

## 8. Khép lại bảy hạng mục đối soát liên trang

Để bảo đảm không tồn tại bất kỳ mâu thuẫn nào giữa [`/constellation/`](/constellation/), [`/papers/three-body-solution/`](/papers/three-body-solution/), [`compute.openie.dev`](https://compute.openie.dev/stack) và [`cleanroom.openie.dev`](https://cleanroom.openie.dev/), sổ cái [`/data/lstar/reconciliation-ledger.json`](/data/lstar/reconciliation-ledger.json) ghi nhận bảy nghị quyết đối soát tường minh:

1. **Ngưỡng tần suất đằng sau con số `131`:** `131` xuất phát từ $\theta \approx 8.8\%$ trên các tên khai báo mức `G1` (`21 / 240` văn phạm trong `census v1`), **tuyệt đối không phải** từ $\theta = 25\%$ (nơi `G1` khai báo cho $N_{\text{core}} = 45 \pm 1$, còn mức sử dụng động trên `Rosetta` cho $N_{\text{core}}$ bằng `17-19` tại `G1` và `14-16` tại `G2`).
2. **Số lượng tầng (`7` so với `8` so với `9`):** Công thức trong bài báo này sử dụng `7` tầng ngữ nghĩa phi từ vựng (`control`, `state`, `data`, `concurrency`, `capability`, `interface`, `verification`). `UCB/N64` dùng `8` tầng phần tử sinh vì `data` được tách đôi thành `I:Value` và `IV:Relational`. Các bảng thống kê `G3` liệt kê `9` hàng vì cây cú pháp thô của Tree-sitter còn phát sinh thêm nhóm token `lexical/punctuation` và phần dư `unclassified`.
3. **Số lượng văn phạm (`270`, `286`, `318`, `334`, `350`, `411`):** Mọi bề mặt công bố nay đều ghi rõ mốc commit kèm ngày tháng: `270` (`rce @ 258cbb11`), `286` (`Constellation v1` / `UCB v1.5.0 @ 1531882`), `318` (`UCB v1.7.0 @ d1e96a2`), `334` (`UCB v1.9.0 @ ee516a5`), **`350` (`UCB v2.0.0 @ 26f9f2a`, bản phát hành chuẩn tắc gồm `24` crate)** và `411` (đợt quét bão hòa ngoại tuyến bao gồm cả các văn phạm cấu hình và đánh dấu).
4. **Số lượng ngôn ngữ (`12,067` so với `12,117`):** `12,117` là tổng số hợp nhất toàn danh mục (`PLDB` + `855/855` `GitHub Linguist` + `Wikipedia` + `Rosetta` + `HOPL` + sổ cái `AI-native`/ký hiệu); `12,067` là tập con được biểu diễn trên bản đồ sao 2D (`50` mục `AI-native`/ký hiệu/mẫu được trình bày ở các bảng phụ chuyên biệt thay vì tạo tọa độ trùng lặp).
5. **Số liệu Bảng Tuần hoàn Ngăn xếp (`258/33/229` so với `265/34/232`):** Tệp chuẩn tắc `stack.json v0.2` trên `compute.openie.dev` chứa **`265` phần tử nguyên thủy thuộc `34` họ (`33` đã có silicon hậu thuẫn, `232` khoảng trống phần cứng, `416` cạnh phụ thuộc)**; các chuỗi số liệu cũ `258/33/229` trên `/learn`, `/course`, `/products` và `/lesson/*` đều đã được cập nhật đồng bộ với `stack.json`.
6. **Chọn lọc thị trường (khoảng trống so với điều kiện biên):** Đã được dung hòa tại [Mục 4](#4-reconciling-the-three-body-cycle-with-l_varphi): sự chấp nhận thương mại vận hành ở bên ngoài như một điều kiện biên không mang ác ý trên các công cụ nhân tạo, và biểu hiện ở bên trong thành khoảng trống phần cứng `232` phần tử nguyên thủy bất cứ khi nào mức độ phổ biến bị nhầm lẫn với tính tối ưu.
7. **Tính đầy đủ Turing so với tính dừng của `RCE`:** Được giải quyết triệt để bằng cách đánh chỉ số mọi phát biểu về tính đầy đủ theo nền tính toán $\varphi$: các vành kiểm chứng toàn phần của `RCE` (`G0..G4`) cư ngụ trên những nền con khả quyết trong thời gian hữu hạn (giống hệt `Linux eBPF`), các vòng lặp phản ứng cư ngụ trên $\varphi_3$ (không giới hạn theo thời gian, hữu hạn về trạng thái), còn $\varphi_1$ biểu thị giới hạn môi trường vô hạn.

---

<div id="9-retiring-the-131-census-headline-across-openie-surfaces" class="anchor-alias" aria-hidden="true"></div>

## 9. Chấm dứt sử dụng con số thống kê 131 làm tiêu đề trên toàn bộ bề mặt OpenIE

Tuân theo giao thức triển khai năm giai đoạn (`Constellation & data.json` $\to$ `llms.txt & catalog` $\to$ `paper abstracts & bodies` $\to$ `Radio Ep. 20 correction` $\to$ `Changelog & short-film scripts`), con số `131` chính thức được rút khỏi vai trò tiêu đề hay đích đến `"universal"` trên toàn bộ các bề mặt OpenIE và chỉ còn được lưu giữ như một chú thích lịch sử có ghi mốc thời gian (`census v1, θ ≈ 8.8% G1`) tại những nơi định nghĩa entropy Shannon $H_{\text{struct}}$ trên biểu đồ tần suất `131` ngăn đó. Cách diễn đạt mục tiêu `"Turing-complete"` không kèm điều kiện cũng đồng thời được thay thế bằng các phát biểu năng lực gắn chỉ số nền tính toán tường minh.

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Tài liệu tham khảo

<ol data-refs="1">
  <li>A. M. Turing, "On computable numbers, with an application to the Entscheidungsproblem," <i>Proceedings of the London Mathematical Society</i>, ser. 2, vol. 42, pp. 230-265, 1936. doi:<a href="https://doi.org/10.1112/plms/s2-42.1.230">10.1112/plms/s2-42.1.230</a></li>
  <li>A. Church, "An unsolvable problem of elementary number theory," <i>American Journal of Mathematics</i>, vol. 58, no. 2, pp. 345-363, 1936. doi:<a href="https://doi.org/10.2307/2371045">10.2307/2371045</a></li>
  <li>S. C. Kleene, "General recursive functions of natural numbers," <i>Mathematische Annalen</i>, vol. 112, pp. 727-742, 1936. doi:<a href="https://doi.org/10.1007/BF01565439">10.1007/BF01565439</a></li>
  <li>E. L. Post, "Finite combinatory processes-formulation 1," <i>Journal of Symbolic Logic</i>, vol. 1, no. 3, pp. 103-105, 1936. doi:<a href="https://doi.org/10.2307/2269031">10.2307/2269031</a></li>
  <li>R. Gandy, "Church's thesis and principles for mechanisms," in <i>The Kleene Symposium</i>, Studies in Logic and the Foundations of Mathematics, vol. 101, pp. 123-148, 1980. doi:<a href="https://doi.org/10.1016/S0049-237X(08)71257-6">10.1016/S0049-237X(08)71257-6</a></li>
  <li>D. Deutsch, "Quantum theory, the Church-Turing principle and the universal quantum computer," <i>Proceedings of the Royal Society of London A</i>, vol. 400, no. 1818, pp. 97-117, 1985. doi:<a href="https://doi.org/10.1098/rspa.1985.0070">10.1098/rspa.1985.0070</a></li>
  <li>R. Milner, "Elements of interaction: Turing Award lecture," <i>Communications of the ACM</i>, vol. 36, no. 1, pp. 78-89, 1993. doi:<a href="https://doi.org/10.1145/151233.151240">10.1145/151233.151240</a></li>
  <li>P. Wegner, "Why interaction is more powerful than algorithms," <i>Communications of the ACM</i>, vol. 40, no. 5, pp. 80-91, 1997. doi:<a href="https://doi.org/10.1145/253769.253801">10.1145/253769.253801</a></li>
  <li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183-191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>C. H. Bennett, "Logical reversibility of computation," <i>IBM Journal of Research and Development</i>, vol. 17, no. 6, pp. 525-532, 1973. doi:<a href="https://doi.org/10.1147/rd.176.0525">10.1147/rd.176.0525</a></li>
  <li>A. Bérut, A. Arakelyan, A. Petrosyan, S. Ciliberto, R. Dillenschneider, and E. Lutz, "Experimental verification of Landauer's principle linking information and thermodynamics," <i>Nature</i>, vol. 483, pp. 187-189, 2012. doi:<a href="https://doi.org/10.1038/nature10872">10.1038/nature10872</a></li>
  <li>C. E. Shannon, "Mathematical theory of the differential analyzer," <i>Journal of Mathematics and Physics</i>, vol. 20, no. 1-4, pp. 337-354, 1941. doi:<a href="https://doi.org/10.1002/sapm1941201337">10.1002/sapm1941201337</a></li>
  <li>L. Blum, M. Shub, and S. Smale, "On a theory of computation and complexity over the real numbers: NP-completeness, recursive functions and universal machines," <i>Bulletin of the American Mathematical Society</i>, vol. 21, no. 1, pp. 1-46, 1989. doi:<a href="https://doi.org/10.1090/S0273-0979-1989-15750-9">10.1090/S0273-0979-1989-15750-9</a></li>
  <li>J. J. Hopfield, "Neural networks and physical systems with emergent collective computational abilities," <i>Proceedings of the National Academy of Sciences</i>, vol. 79, no. 8, pp. 2554-2558, 1982. doi:<a href="https://doi.org/10.1073/pnas.79.8.2554">10.1073/pnas.79.8.2554</a></li>
  <li>T. Inagaki et al., "A coherent Ising machine for 2000-node optimization problems," <i>Science</i>, vol. 354, no. 6312, pp. 603-606, 2016. doi:<a href="https://doi.org/10.1126/science.aah4243">10.1126/science.aah4243</a></li>
  <li>G. Csaba and W. Porod, "Coupled oscillators for computing: A review and perspective," <i>Applied Physics Reviews</i>, vol. 7, no. 1, p. 011302, 2020. doi:<a href="https://doi.org/10.1063/1.5120412">10.1063/1.5120412</a></li>
  <li>A. Sebastian, M. Le Gallo, R. Khaddam-Aljameh, and E. Eleftheriou, "Memory devices and applications for in-memory computing," <i>Nature Nanotechnology</i>, vol. 15, pp. 529-544, 2020. doi:<a href="https://doi.org/10.1038/s41565-020-0655-z">10.1038/s41565-020-0655-z</a></li>
  <li>B. J. Copeland, "Hypercomputation," <i>Minds and Machines</i>, vol. 12, no. 4, pp. 461-502, 2002. doi:<a href="https://doi.org/10.1023/A:1021105915386">10.1023/A:1021105915386</a></li>
  <li>N. Margolus and L. B. Levitin, "The maximum speed of dynamical evolution," <i>Physica D: Nonlinear Phenomena</i>, vol. 120, no. 1-2, pp. 188-195, 1998. doi:<a href="https://doi.org/10.1016/S0167-2789(98)00054-2">10.1016/S0167-2789(98)00054-2</a></li>
  <li>S. Lloyd, "Ultimate physical limits to computation," <i>Nature</i>, vol. 406, pp. 1047-1054, 2000. doi:<a href="https://doi.org/10.1038/35023282">10.1038/35023282</a></li>
  <li>O. Bournez, D. S. Graça, and A. Pouly, "Polynomial time corresponds to solutions of polynomial ordinary differential equations of polynomial length," <i>Journal of the ACM</i>, vol. 64, no. 6, art. 38, 2017. doi:<a href="https://doi.org/10.1145/3127496">10.1145/3127496</a></li>
  <li>R. Sarpeshkar, "Analog versus digital: Extrapolating from electronics to neurobiology," <i>Neural Computation</i>, vol. 10, no. 7, pp. 1601-1638, 1998. doi:<a href="https://doi.org/10.1162/089976698300017052">10.1162/089976698300017052</a></li>
  <li>C. Böhm and G. Jacopini, "Flow diagrams, Turing machines and languages with only two formation rules," <i>Communications of the ACM</i>, vol. 9, no. 5, pp. 366-371, 1966. doi:<a href="https://doi.org/10.1145/355592.365646">10.1145/355592.365646</a></li>
  <li>M. Felleisen, "On the expressive power of programming languages," <i>Science of Computer Programming</i>, vol. 17, no. 1-3, pp. 35-75, 1991. doi:<a href="https://doi.org/10.1016/0167-6423(91)90036-W">10.1016/0167-6423(91)90036-W</a></li>
  <li>G. D. Plotkin and M. Pretnar, "Handling algebraic effects," <i>Logical Methods in Computer Science</i>, vol. 9, no. 4, paper 23, 2013. doi:<a href="https://doi.org/10.2168/LMCS-9(4:23)2013">10.2168/LMCS-9(4:23)2013</a></li>
  <li>J. C. Mitchell and G. D. Plotkin, "Abstract types have existential type," <i>ACM Transactions on Programming Languages and Systems</i>, vol. 10, no. 3, pp. 470-502, 1988. doi:<a href="https://doi.org/10.1145/44501.45065">10.1145/44501.45065</a></li>
  <li>P. Wadler, "Propositions as types," <i>Communications of the ACM</i>, vol. 58, no. 12, pp. 75-84, 2015. doi:<a href="https://doi.org/10.1145/2699407">10.1145/2699407</a></li>
  <li>C. E. Shannon, "A symbolic analysis of relay and switching circuits," <i>Transactions of the American Institute of Electrical Engineers</i>, vol. 57, no. 12, pp. 713-723, 1938. doi:<a href="https://doi.org/10.1109/T-AIEE.1938.5057767">10.1109/T-AIEE.1938.5057767</a></li>
  <li>J. von Neumann, "First draft of a report on the EDVAC," Moore School of Electrical Engineering, 1945; reprinted in <i>IEEE Annals of the History of Computing</i>, vol. 15, no. 4, pp. 27-75, 1993. doi:<a href="https://doi.org/10.1109/85.238389">10.1109/85.238389</a></li>
  <li>J. Bardeen and W. H. Brattain, "The transistor, a semi-conductor triode," <i>Physical Review</i>, vol. 74, no. 2, pp. 230-231, 1948. doi:<a href="https://doi.org/10.1103/PhysRev.74.230">10.1103/PhysRev.74.230</a></li>
  <li>R. Pereira, M. Couto, F. Ribeiro, R. Rua, J. Cunha, J. P. Fernandes, and J. Saraiva, "Ranking programming languages by energy efficiency," <i>Science of Computer Programming</i>, vol. 205, p. 102609, 2021. doi:<a href="https://doi.org/10.1016/j.scico.2021.102609">10.1016/j.scico.2021.102609</a></li>
  <li>N. van Kempen, H. Kwon, D. T. Nguyen, and E. D. Berger, "It's not easy being green: On the energy efficiency of programming languages," <i>Proceedings of the IEEE/ACM International Conference on Automated Software Engineering (ASE)</i>, 2025. doi:<a href="https://doi.org/10.1109/ASE63991.2025.00131">10.1109/ASE63991.2025.00131</a></li>
  <li>J. A. Goguen, J. W. Thatcher, E. G. Wagner, and J. B. Wright, "Initial algebra semantics and continuous algebras," <i>Journal of the ACM</i>, vol. 24, no. 1, pp. 68-95, 1977. doi:<a href="https://doi.org/10.1145/321992.321997">10.1145/321992.321997</a></li>
  <li>E. Moggi, "Notions of computation and monads," <i>Information and Computation</i>, vol. 93, no. 1, pp. 55-92, 1991. doi:<a href="https://doi.org/10.1016/0890-5401(91)90052-4">10.1016/0890-5401(91)90052-4</a></li>
  <li>G. D. Plotkin and J. Power, "Algebraic operations and generic effects," <i>Applied Categorical Structures</i>, vol. 11, pp. 69-94, 2003. doi:<a href="https://doi.org/10.1023/A:1023064908962">10.1023/A:1023064908962</a></li>
  <li>M. Hyland and J. Power, "The category theoretic understanding of universal algebra: Lawvere theories and monads," <i>Electronic Notes in Theoretical Computer Science</i>, vol. 172, pp. 437-458, 2007. doi:<a href="https://doi.org/10.1016/j.entcs.2007.02.019">10.1016/j.entcs.2007.02.019</a></li>
  <li>A. N. Kolmogorov, "Three approaches to the quantitative definition of information," <i>International Journal of Computer Mathematics</i>, vol. 2, no. 1-4, pp. 157-168, 1968. doi:<a href="https://doi.org/10.1080/00207166808803030">10.1080/00207166808803030</a></li>
  <li>R. J. Solomonoff, "A formal theory of inductive inference, Part I," <i>Information and Control</i>, vol. 7, no. 1, pp. 1-22, 1964. doi:<a href="https://doi.org/10.1016/S0019-9958(64)90223-2">10.1016/S0019-9958(64)90223-2</a></li>
  <li>J. Rissanen, "Modeling by shortest data description," <i>Automatica</i>, vol. 14, no. 5, pp. 465-471, 1978. doi:<a href="https://doi.org/10.1016/0005-1098(78)90005-5">10.1016/0005-1098(78)90005-5</a></li>
  <li>J.-Y. Girard, "Linear logic," <i>Theoretical Computer Science</i>, vol. 50, no. 1, pp. 1-101, 1987. doi:<a href="https://doi.org/10.1016/0304-3975(87)90045-4">10.1016/0304-3975(87)90045-4</a></li>
  <li>C. A. R. Hoare, "Communicating sequential processes," <i>Communications of the ACM</i>, vol. 21, no. 8, pp. 666-677, 1978. doi:<a href="https://doi.org/10.1145/359576.359585">10.1145/359576.359585</a></li>
  <li>R. Milner, J. Parrow, and D. Walker, "A calculus of mobile processes, I &amp; II," <i>Information and Computation</i>, vol. 100, no. 1, pp. 1-77, 1992. doi:<a href="https://doi.org/10.1016/0890-5401(92)90008-4">10.1016/0890-5401(92)90008-4</a></li>
  <li>C. Lattner and V. Adve, "LLVM: A compilation framework for lifelong program analysis &amp; transformation," <i>Proceedings of CGO</i>, pp. 75-86, 2004. doi:<a href="https://doi.org/10.1109/CGO.2004.1281665">10.1109/CGO.2004.1281665</a></li>
  <li>C. Lattner et al., "MLIR: Scaling compiler infrastructure for domain specific computation," <i>Proceedings of CGO</i>, pp. 2-14, 2021. doi:<a href="https://doi.org/10.1109/CGO51591.2021.9370308">10.1109/CGO51591.2021.9370308</a></li>
  <li>A. Haas et al., "Bringing the web up to speed with WebAssembly," <i>Proceedings of PLDI</i>, pp. 185-200, 2017. doi:<a href="https://doi.org/10.1145/3062341.3062363">10.1145/3062341.3062363</a></li>
  <li>K. E. Iverson, "Notation as a tool of thought," <i>Communications of the ACM</i>, vol. 23, no. 8, pp. 444-465, 1980. doi:<a href="https://doi.org/10.1145/358896.358899">10.1145/358896.358899</a></li>
  <li>L. M. Adleman, "Molecular computation of solutions to combinatorial problems," <i>Science</i>, vol. 266, no. 5187, pp. 1021-1024, 1994. doi:<a href="https://doi.org/10.1126/science.7973651">10.1126/science.7973651</a></li>
  <li>D. Soloveichik, M. Cook, E. Winfree, and J. Bruck, "Computation with finite stochastic chemical reaction networks," <i>Natural Computing</i>, vol. 7, pp. 615-633, 2008. doi:<a href="https://doi.org/10.1007/s11047-008-9067-y">10.1007/s11047-008-9067-y</a></li>
  <li>T. Toffoli, "Reversible computing," <i>Proceedings of ICALP</i>, Lecture Notes in Computer Science, vol. 85, pp. 632-644, 1980. doi:<a href="https://doi.org/10.1007/3-540-10003-2_104">10.1007/3-540-10003-2_104</a></li>
  <li>E. Fredkin and T. Toffoli, "Conservative logic," <i>International Journal of Theoretical Physics</i>, vol. 21, pp. 219-253, 1982. doi:<a href="https://doi.org/10.1007/BF01857727">10.1007/BF01857727</a></li>
  <li>S. Gulwani, O. Polozov, and R. Singh, "Program synthesis," <i>Foundations and Trends in Programming Languages</i>, vol. 4, no. 1-2, pp. 1-119, 2017. doi:<a href="https://doi.org/10.1561/2500000010">10.1561/2500000010</a></li>
  <li>M. Schönfinkel, "Über die Bausteine der mathematischen Logik," <i>Mathematische Annalen</i>, vol. 92, pp. 305-316, 1924. doi:<a href="https://doi.org/10.1007/BF01448013">10.1007/BF01448013</a></li>
  <li>G. Roșu and T. F. Șerbănuță, "An overview of the K semantic framework," <i>Journal of Logic and Algebraic Programming</i>, vol. 79, no. 6, pp. 397-434, 2010. doi:<a href="https://doi.org/10.1016/j.jlap.2010.03.012">10.1016/j.jlap.2010.03.012</a></li>
  <li>S. Valverde and R. V. Solé, "Punctuated equilibrium in the large-scale evolution of programming languages," <i>Journal of the Royal Society Interface</i>, vol. 12, no. 107, p. 20150249, 2015. doi:<a href="https://doi.org/10.1098/rsif.2015.0249">10.1098/rsif.2015.0249</a></li>
  <li>L. A. Meyerovich and A. S. Rabkin, "Empirical analysis of programming language adoption," <i>Proceedings of OOPSLA</i>, pp. 1-18, 2013. doi:<a href="https://doi.org/10.1145/2509136.2509515">10.1145/2509136.2509515</a></li>
  <li>R. Lämmel, <i>Software Languages: Syntax, Semantics, and Metaprogramming</i>, Springer, 2018. doi:<a href="https://doi.org/10.1007/978-3-319-90800-7">10.1007/978-3-319-90800-7</a></li>
</ol>
