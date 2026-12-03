---
title: "Ngôn ngữ Lỏng: Công thức Đa kênh Dẫn xuất, Định dạng Nhị phân Lưu chất (LIQB1) và Kiến trúc Silicon Hai đường ray Không xung nhịp"
deck: "Dẫn xuất toán học cơ sở kênh năm trục Λ*(T, ε, O) bất biến đối với phân hoạch trước mọi phép đếm phân loại tùy ý, tổng hợp kho tư liệu đối chứng toàn cầu gồm 37 công trình đã kiểm chứng DOI vào khung truyền dẫn nhị phân 64 byte (LIQB1), và chứng minh cơ chế kết tinh cận nhất quán hai đường ray không xung nhịp trong Lean 4 cùng SystemVerilog khả tổng hợp."
lang: "vi"
source: "liquid-language"
complete: true
---

<div id="liquid-language-a-derived-multi-channel-formula-fluid-binary-wire-format-liqb1-and-clockless-dual-rail-silicon-architecture" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="Các từ viết tắt và ký hiệu được định nghĩa">
  <li>ABI: Giao diện nhị phân ứng dụng (Application Binary Interface)</li>
  <li>ACL: Hiệp hội Ngôn ngữ học Tính toán (Association for Computational Linguistics)</li>
  <li>AI: Trí tuệ nhân tạo (Artificial Intelligence)</li>
  <li>ALU: Đơn vị số học và logic (Arithmetic Logic Unit)</li>
  <li>AND: Cổng hội logic</li>
  <li>API: Giao diện lập trình ứng dụng (Application Programming Interface)</li>
  <li>AQFP: Logic siêu dẫn đoạn nhiệt parametron từ thông lượng tử (Adiabatic Quantum-Flux-Parametron)</li>
  <li>ASAP: Hội nghị Hệ thống, Kiến trúc và Bộ xử lý Chuyên dụng theo Ứng dụng</li>
  <li>ASCII: Chuẩn mã Hoa Kỳ trao đổi thông tin (American Standard Code for Information Interchange)</li>
  <li>ASL: Ngôn ngữ ký hiệu Hoa Kỳ (American Sign Language)</li>
  <li>AST: Cây cú pháp trừu tượng (Abstract Syntax Tree)</li>
  <li>BLAKE3: Hàm băm mật mã dùng để kiểm chứng nhân quả khung truyền dẫn</li>
  <li>BM25: Hàm xếp hạng từ vựng theo tần suất từ Best Matching 25</li>
  <li>BPE: Mã hóa cặp byte (Byte Pair Encoding)</li>
  <li>CAD: Thiết kế hỗ trợ bởi máy tính (Computer-Aided Design)</li>
  <li>IEEE-754: Chuẩn số học dấu phẩy động (được đối chiếu về mặt khái niệm mà không chịu đột biến số mũ)</li>
  <li>CMOS: Bán dẫn oxit kim loại bù (Complementary Metal-Oxide-Semiconductor)</li>
  <li>CODATA: Ủy ban Dữ liệu thuộc Hội đồng Khoa học Quốc tế</li>
  <li>CPU: Bộ xử lý trung tâm (Central Processing Unit)</li>
  <li>CV: Khung sườn ngôn điệu phụ âm - nguyên âm (Consonant-Vowel)</li>
  <li>DOI: Định danh đối tượng số (Digital Object Identifier)</li>
  <li>DSP: Xử lý tín hiệu số (Digital Signal Processing)</li>
  <li>EMNLP: Hội nghị Các Phương pháp Thực nghiệm trong Xử lý Ngôn ngữ Tự nhiên</li>
  <li>HDL: Ngôn ngữ mô tả phần cứng (Hardware Description Language)</li>
  <li>HTML: Ngôn ngữ đánh dấu siêu văn bản (HyperText Markup Language)</li>
  <li>IEEE: Viện Kỹ sư Điện và Điện tử (Institute of Electrical and Electronics Engineers)</li>
  <li>IDX: Tiền tố bản ghi chỉ mục kênh nhân quả phi biểu đồ tần suất</li>
  <li>INA219: Bộ giám sát dòng điện và công suất hai chiều của Texas Instruments</li>
  <li>INA238: Bộ giám sát công suất số chính xác của Texas Instruments</li>
  <li>INA260: Bộ giám sát công suất tích hợp điện trở shunt của Texas Instruments</li>
  <li>INA3221: Bộ giám sát điện áp bus và điện trở shunt ba kênh của Texas Instruments</li>
  <li>INF: Giá trị ngoại lệ vô cực dấu phẩy động IEEE-754</li>
  <li>IR: Biểu diễn trung gian (Intermediate Representation)</li>
  <li>IRE: Viện Kỹ sư Vô tuyến (Institute of Radio Engineers)</li>
  <li>ISA: Kiến trúc tập lệnh (Instruction Set Architecture)</li>
  <li>JSON: Ký pháp đối tượng JavaScript (JavaScript Object Notation)</li>
  <li>LICS: Hội nghị Chuyên đề IEEE về Logic trong Khoa học Máy tính</li>
  <li>LIQB: Tiền tố nhãn ma thuật nhị phân của Ngôn ngữ Lỏng</li>
  <li>LIQB1: Định dạng Truyền dẫn Nhị phân Ngôn ngữ Lỏng phiên bản 1 (khung 64 byte)</li>
  <li>LIQL: Họ tiêu chí bác bỏ của Ngôn ngữ Lỏng</li>
  <li>LLM: Mô hình ngôn ngữ lớn (Large Language Model)</li>
  <li>LNCS: Chuỗi ấn phẩm Lecture Notes in Computer Science</li>
  <li>LSM: Máy trạng thái lỏng (Liquid State Machine)</li>
  <li>LUT: Bảng tra cứu (Lookup Table)</li>
  <li>LUT6: Bảng tra cứu sáu đầu vào</li>
  <li>MAP: Logic chú giải cận nhất quán với chú giải hai giá trị (μ, λ)</li>
  <li>MCU: Vi điều khiển (Microcontroller Unit)</li>
  <li>MDL: Độ dài mô tả tối thiểu (Minimum Description Length)</li>
  <li>MIT: Viện Công nghệ Massachusetts (Massachusetts Institute of Technology)</li>
  <li>MRI: Chụp cộng hưởng từ (trong fMRI)</li>
  <li>MTJ: Tiếp giáp xuyên hầm từ (Magnetic Tunnel Junction)</li>
  <li>MUX: Bộ ghép kênh (Multiplexer)</li>
  <li>N64: Hạt nhân sáu mươi tư nguyên tử của Cơ sở Mã hóa Phổ quát</li>
  <li>NAN: Trạng thái ngoại lệ Không-phải-số (Not-a-Number) trong IEEE-754</li>
  <li>NCL: Logic Quy ước Rỗng (Null Convention Logic), họ mạch bất đồng bộ hai đường ray không xung nhịp</li>
  <li>OR: Cổng tuyển logic</li>
  <li>PASS: Phép kiểm tra tiêu chí bác bỏ đăng ký trước đã đạt</li>
  <li>PDF: Định dạng tài liệu di động (Portable Document Format)</li>
  <li>QCM6490: Hệ thống trên vi mạch công nghiệp Qualcomm Dragonwing</li>
  <li>QCM6498: Mã vi mạch hệ thống công nghiệp song hành của Qualcomm</li>
  <li>RTL: Mô tả phần cứng cấp truyền thanh ghi (Register-Transfer Level)</li>
  <li>SC: Tiền tố cận ổn định ghép phổ (ví dụ SC-1)</li>
  <li>SHA: Thuật toán băm an toàn (Secure Hash Algorithm)</li>
  <li>SI: Hệ đơn vị quốc tế (International System of Units)</li>
  <li>STM32F7: Họ vi điều khiển Arm Cortex-M7 của STMicroelectronics</li>
  <li>STM32H7: Họ vi điều khiển lõi kép hiệu năng cao của STMicroelectronics</li>
  <li>TH22: Cổng trễ ngưỡng hai-trên-hai trong Logic Quy ước Rỗng</li>
  <li>UCB: Cơ sở Mã hóa Phổ quát (Universal Coding Basis)</li>
  <li>URI: Định danh tài nguyên thống nhất (Uniform Resource Identifier)</li>
  <li>URL: Định vị tài nguyên thống nhất (Uniform Resource Locator)</li>
  <li>UTF: Định dạng chuyển đổi Unicode (Unicode Transformation Format)</li>
  <li>VSA: Kiến trúc ký hiệu vectơ (Vector Symbolic Architecture)</li>
  <li>XNOR: Cổng trùng phùng liên tục NOR loại trừ</li>
  <li>XOR: Toán tử thuận nghịch từng bit OR loại trừ</li>
  <li>YAML: YAML Ain't Markup Language</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Ấn bản in lưu trữ: <a href="/pdfs/liquid-language.pdf">HTML sang PDF</a> · Biên nhận tất định (<code>9 / 9</code> tệp, đã kiểm chứng SHA-256 qua <code>--verify-replay</code>): <a href="/data/liquid-language/manifest.json">/data/liquid-language/manifest.json</a> (<code>sha256: 56a8fc6142f9303b...</code>) · Sổ đăng ký DOI trực tiếp (<code>37 / 37</code> đã kiểm chứng): <a href="/data/liquid-language/citation-registry-verified.json">/data/liquid-language/citation-registry-verified.json</a>
</p>

> **Điểm cốt lõi: một cơ sở vật lý dẫn xuất được, không phải phép đếm hữu hạn các trường phái hay biểu đồ tần suất token phẳng.** Các hệ thống `AI` đương đại tuần tự hóa những bất biến vật lý, đơn vị đo lường, độ bất định nhận thức luận và ràng buộc định thời qua các token `BPE` một chiều gộp theo tần suất cùng các vectơ cosin lượng tử hóa. Đường ống dựa trên biểu đồ tần suất ấy làm sụp đổ các cặp đối nghịch trọng yếu (`11 / 32` trường hợp va chạm dưới `BPE` + cosin `int8`), làm phình biểu diễn từ `4.625×-7.375×` và xóa sạch bằng chứng mâu thuẫn. Thay vì áp đặt một con số kiểm đếm tùy ý các trường phái học thuật (`7`, `8`, `9` hay `1,000`), **Ngôn ngữ Lỏng** (bản phổ mã nguồn `.liq` và định dạng truyền dẫn nhị phân `LIQB1` rộng `64` byte) dẫn xuất cơ sở kênh tối thiểu năm trục `Λ*(T, ε, O)` trực tiếp từ các nguyên lý bảo toàn vật lý, đồng thời chứng minh tính bất biến đối với phân hoạch phân loại (`B*(Π_1) = B*(Π_2)`) cùng tính tối thiểu năm trục bên trong `Lean 4.36.0`. Khi hạ cấp xuống `LIQB1`, kiến trúc này đạt `0 / 32` va chạm giả, cho phép thăm dò `XOR` thuận nghịch không xóa bit, vận hành cơ chế trễ `NCL` `TH22` hai đường ray không xung nhịp hoàn toàn không bị lệch pha đồng hồ, và chỉ trả chi phí xóa bit Landauer chính xác ở `300 K` (`2.870979 zJ/bit`) duy nhất tại thời điểm kết tinh `C(z) = 1` đã được kiểm chứng.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Tóm tắt

Các bộ tách token chuẩn của `LLM` và những kiến trúc máy tính đồng bộ cổ điển cùng chia sẻ một nút thắt cổ chai mang tính nền tảng: cả hai đều ép phẳng ý định đa kênh xuống một chuỗi 1D cứng nhắc duy nhất, bị chi phối hoặc bởi entropy kênh thuần túy theo Shannon [1] thiếu vắng đường ray ngữ nghĩa lẫn ngữ dụng, hoặc bởi cơ chế xóa bit Boole định nhịp toàn cục chịu giới hạn bởi sàn tiêu tán vật lý Landauer `k_B T ln 2` [2]. Mặc dù tính toán thuận nghịch về mặt logic tránh được sự tỏa nhiệt bắt buộc trước bước đọc kết quả cuối cùng [3] và lý thuyết cấu trúc thuật toán đã tách bạch phần lõi bất biến tất định khỏi các tập hợp nhiễu thống kê [4], các giao diện phần mềm hiện đại vẫn tiếp tục san phẳng ý nghĩa liên kênh, chẳng hạn tốc độ phát âm gắn kết chặt với mật độ thông tin xuyên suốt các ngôn ngữ nói của nhân loại [5], thành những biểu đồ tần suất từ phụ `BPE` tuyến tính [6] và các không gian vectơ cosin dị hướng [7].

Nhằm triệt tiêu đồng thời cả hiện tượng xói mòn do biểu đồ tần suất lẫn lối liệt kê phân loại tùy tiện (`7`, `8`, `9` hay `N` trường phái được gọi tên), Mục 1 hình thức hóa **Công thức Kênh Lỏng Phổ quát `Λ*(T, ε, O)`** từ các đại lượng quan sát vật lý có ràng buộc (`@root`, `@flux`, `@epist`, `@tempo`, `@joule`), chứng minh trong `Lean 4` (`lean/UCB/Liquid.lean`, các định lý từ `L1` đến `L8`) rằng **tính bất biến đối với phân hoạch phân loại** bảo đảm thu được đúng cùng một cơ sở dẫn xuất bất kể tư liệu thực nghiệm được gom nhóm ra sao, trong khi tính tối thiểu nghiêm ngặt theo phép lược bỏ chứng minh không một tập con 4 trục nào giữ được tính đơn ánh. Mục 2 khởi tạo tập đối chứng thực nghiệm mở và mở rộng đơn điệu (`37` công trình nghiên cứu gốc trải rộng trên ngôn ngữ học toàn cầu, điều khiển học, hình thái học phi nối tiếp, hệ thống thay thế lời nói phi từ vựng, logic cận nhất quán và phần cứng silicon phi truyền thống hoặc không xung nhịp [8-37], với `37 / 37` mã `DOI` được kiểm chứng qua Crossref). Mục 3 đo lường **sự xói mòn do biểu đồ tần suất** trên `32` cặp bất biến trọng yếu (`11 / 32` va chạm dưới `BPE` + cosin `int8` so với `0 / 32` trong `LIQB1`). Mục 4 định lượng **độ dư thừa đối sánh với tính lưu chất** qua `16` đặc tả chuẩn tắc (độ phình 1D từ `4.625×-7.375×` so với khung `LIQB1` `64` byte, `100%` hỏng dữ liệu ngầm tại `d_H = 1` so với `0%` trong `LIQB1`, và độ suy giảm lũy tiến `1 / N` trên `@flux`). Mục 5 định nghĩa định dạng truyền dẫn nhị phân `LIQB1` rộng `64` byte cùng các toán tử cổng. Mục 6 đặc tả **quy trình tổng hợp silicon `NCL` hai đường ray không xung nhịp** (`liqb1-ncl-fluid-alu.sv`) và cơ chế đánh chỉ mục kênh nhân quả khách quan phi biểu đồ tần suất. Mục 7 và Mục 8 trình bày các tiêu chí bác bỏ đăng ký trước (`LIQL-F1`-`LIQL-F8`), mã băm phát lại tất định (`sha256: 56a8fc6142f9303b...`) và các ranh giới trực giao giữa những lớp đồng hồ đo năng lượng.

---

<div id="1-formula-over-enumeration-deriving-lambda-t-epsilon-o-and-proving-partition-invariance" class="anchor-alias" aria-hidden="true"></div>

## 1. Công thức thay vì phép liệt kê: dẫn xuất Λ*(T, ε, O) và chứng minh tính bất biến đối với phân hoạch

Bất cứ khi nào một công trình tổng hợp liên ngành tuyên bố một con số cố định các trường phái (chẳng hạn ấn định một số lượng truyền thống nhất định), nó lập tức tự chuốc lấy một phản bác chí mạng: *tại sao không phải là `7`, `9` hay `1,000` truyền thống?* Những danh sách liệt kê hữu hạn thực chất chỉ đo ranh giới tuyển chọn thư mục của người biên soạn chứ không phản ánh tính tất yếu về mặt cấu trúc (một sai lầm phương pháp luận đã được mổ xẻ trong công trình song hành về các phần tử nguyên thủy lập trình tối thiểu tại [`/papers/ideal-language-derivation/`](/papers/ideal-language-derivation/)). Các hệ thống truyền thông vật lý và thuật toán chỉ có thể thoát khỏi thiên lệch kiểm đếm bằng cách dẫn xuất cơ sở kênh từ một **công thức biến phân** và chứng minh rằng mọi phép chia nhóm phân loại lại đều giữ nguyên cơ sở đã dẫn xuất.

Gọi `W` là tập thực nghiệm mở gồm các cơ chế đối chứng thuộc ngôn ngữ học, ký hiệu học và phần cứng vật lý, đồng thời gọi `ν(w) ∈ P(A ∪ O)` là ánh xạ đưa mỗi nhân chứng thực nghiệm `w` tới tập các đại lượng quan sát vật lý trực giao mà nó đòi hỏi. Với nhiệt độ vật lý `T`, độ chính xác xấp xỉ mục tiêu `ε` và tập đại lượng quan sát mở rộng miền tùy chọn `O`, **Công thức Kênh Lỏng Phổ quát** giải bài toán tối ưu:

`Λ*(T, ε, O) = argmin_{B ⊆ A ∪ O} Σ_{a ∈ B} w_a · I_erased(a) · k_B T ln 2   subject to   d_eff(B) ≥ ⌈log₂(1 / ε)⌉  and  H(S_ext | B) = 0`

trong đó `I_erased(a)` đo số bit bất thuận nghịch về mặt logic bị xóa dọc theo trục `a` trước bước đọc kết quả cuối cùng [2, 3], `d_eff(B)` là độ sâu mặt phẳng bit hiệu dụng bảo toàn độ chính xác liên tục `ε`, còn `H(S_ext | B) = 0` đòi hỏi entropy dư bằng không trên các ràng buộc bất biến xuyên suốt cấu trúc, độ lớn, phân cực nhận thức, thứ tự nhân quả và hạch toán năng lượng [4].

Việc giải `Λ*` cô lập đúng năm đại lượng quan sát vật lý cốt lõi tối giản không thể khử bỏ `A_5`:

1. **`@root` (`Bit 0`: bất biến cấu trúc thuận nghịch):** Chỉ mục song ánh vai trò - giá trị lấp đầy / khung xương quan hệ, nơi phép hợp thành đại số `XOR` không gây ra bất kỳ sự xóa bit logic nào (`(x ⊕ r) ⊕ r = x`).
2. **`@flux` (`Bit 1`: tán sắc miền liên tục lũy tiến):** Độ sâu mặt phẳng bit bị chặn giúp bảo toàn quy luật suy giảm độ chính xác êm dịu `1 / N` dưới nhiễu đơn bit mà không gặp tràn số mũ [5].
3. **`@epist` (`Bit 2`: phân cực cận nhất quán bốn trạng thái):** Hai đường ray đối chứng bằng chứng thuận và bằng chứng bác bỏ `(μ, λ)` phân biệt rạch ròi `NULL (0,0)`, `AFFIRMED (1,0)`, `REFUTED (0,1)` và `CONFLICT (1,1)` mà không ép sụp đổ thành một vô hướng đơn lẻ [6, 7].
4. **`@tempo` (`Bit 3`: thời điểm đến nhân quả phi giao hoán và pha):** Tách bạch mặt sóng bất nhạy trễ và đồng bộ hóa thời gian [5].
5. **`@joule` (`Bit 4`: tiêu tán vật lý và dàn các lớp đồng hồ đo):** Nửa dàn đơn điệu áp đặt ranh giới đo lường vật lý nghiêm ngặt (`measured_j != reported_j != est_j != unmetered`) và định giá bước đọc bất thuận nghịch theo đơn vị `k_B T ln 2` [2].

### 1.1 Chứng minh cơ giới hóa trong Lean 4 về tính bất biến đối với phân hoạch và tính tối thiểu hạng 5

Khẳng định toán học rằng `Λ*` hoàn toàn không phụ thuộc vào số lượng truyền thống được chọn đã được chứng minh cơ giới hóa không dùng tiên đề phụ hay chỗ trống bỏ ngỏ (`0 sorry`, `0` tiên đề tự đặt) trong `Lean 4.36.0` (`lean/UCB/Liquid.lean`, các định lý từ `L1` đến `L8`) và được tái kiểm chứng thực nghiệm trong [`/data/liquid-language/universal-channel-formula.json`](/data/liquid-language/universal-channel-formula.json):

| Mã định lý | Phát biểu hình thức (`lean/UCB/Liquid.lean`) | Bảo đảm khoa học |
| :--- | :--- | :--- |
| **`L1_partition_invariance`** | `p1.flatten = p2.flatten -> basisOfPartition p1 = basisOfPartition p2` | Gom nhóm các nhân chứng thực nghiệm thành `1, 3, 5, 7, 8, 9, 12, 18` hay `37` cụm đều cho ra chính xác cùng một cơ sở `0x1F`. |
| **`L2_idempotent_witness_saturation`** | `join w b = b -> join b w = b` | Bổ sung thêm các tư liệu thực nghiệm nằm trong phạm vi bao phủ của `A_5` tạo ra `0` trục dư thừa; các trục ngoại vi sẽ mở rộng `ext_mask`. |
| **`L3a`-`L3e`** | `∃ s1 s2, s1 ≠ s2 ∧ dropAxis_k s1 = dropAxis_k s2` | Lược bỏ bất kỳ tầng đơn lẻ nào (`@root`, `@flux`, `@epist`, `@tempo` hoặc `@joule`) đều gây va chạm các trạng thái vật lý phân biệt; `rank = 5` là tối thiểu. |
| **`L4_xor_reversible_zero_erasure`** | `(filler ^^^ role) ^^^ role = filler` | Phép hợp thành đại số thuận nghịch bảo toàn trọn vẹn thông tin với `0` bit bị xóa trước cổng cam kết. |
| **`L5_dual_rail_crystallizes_iff_xor`** | `dualRailCrystallizes (mu, lam) ↔ mu != lam` | Cả trạng thái rỗng `(0,0)` lẫn mâu thuẫn `(1,1)` đều không bị đóng băng sớm thành logic tra cứu rắn. |
| **`L6_ncl_th22_spacer_hysteresis`** | Giữ trạng thái đặt lại, kích hoạt và lệch thời điểm đến của `TH22` | Các cổng bất đồng bộ hai đường ray không xung nhịp triệt tiêu tận gốc nhiễu xung giả do lệch pha đồng hồ toàn cục. |
| **`L7_meter_lattice_non_promotion`** | `combineMeter a b = .measured_j ↔ a = .measured_j ∧ b = .measured_j` | Ước lượng phần mềm hoặc giải tích không bao giờ có thể được hợp thức hóa thành số đo điện trở shunt phần cứng. |
| **`L8_one_d_projection_non_injective`** | `∃ s1 s2, s1 ≠ s2 ∧ projectRigid1D s1 = projectRigid1D s2` | Bất kỳ phép ép phẳng 1D nào từ `Λ*` xuống riêng cú pháp đều chắc chắn xóa mất các ý nghĩa vật lý khác biệt. |

![Hình 1: Bản phổ lỏng năm tầng, định dạng truyền dẫn nhị phân LIQB1 rộng 64 byte và cổng kết tinh từ lỏng sang rắn](/figures/liquid-language/five-tier-liquid-score.svg)

---

<div id="2-open-global-empirical-witness-corpus-37-doi-verified-sources" class="anchor-alias" aria-hidden="true"></div>

## 2. Kho tư liệu đối chứng thực nghiệm toàn cầu mở (37 nguồn đã kiểm chứng DOI)

Thay vì khép kín học thuật vào một câu lạc bộ đánh số tùy tiện, [`/data/liquid-language/global-witness-corpus.json`](/data/liquid-language/global-witness-corpus.json) lập chỉ mục một kho tư liệu đối chứng thực nghiệm mở và cho phép nối thêm liên tục (`37` công trình nghiên cứu gốc có bình duyệt và lưu trữ học thuật trải khắp các châu lục, phương thức giao tiếp và chất nền tính toán vật lý phi truyền thống, với `37 / 37` công trình đã được kiểm chứng trực tiếp qua hệ thống phân giải `DOI` của Crossref và Handle).

### 2.1 Nền tảng ngữ nghĩa - ngữ dụng và các tô-pô vượt ra ngoài băng token 1D

Nhiều chương trình nghiên cứu lý thuyết thông tin độc lập đã chỉ rõ vì sao truyền dẫn kênh thuần túy thống kê lại làm đứt gãy ý nghĩa và ngữ cảnh:
- **Bộ ba cú pháp - ngữ nghĩa - ngữ dụng và đám mây bất định (Trung Quốc):** Zhong [8] chứng minh rằng các bit cú pháp Shannon bắt buộc phải gắn kết đồng thời với nội dung ngữ nghĩa và hữu ích ngữ dụng (`@root + @flux + @epist + @tempo`), trong khi Li, Liu và Gan [9] hình thức hóa sự tán sắc khái niệm trơn tru từ định tính sang định lượng thông qua các giọt đám mây ba tham số `(Ex, En, He)`.
- **Thông tin ngữ dụng và thông tin định tính trong điều khiển học (Đức, Ba Lan, Ý):** Kế thừa tính đối ngẫu độ mới nhân độ xác nhận của von Weizsäcker, Atmanspacher và Scheingraber [10] đo lường thông tin ngữ dụng tại các điểm mất ổn định động lực học; trường phái điều khiển học Ba Lan của Mazur do Kiełpiński phân tích [11] tách bạch thông tin chuyển tiếp khỏi cận thông tin và giả thông tin trong các vòng điều khiển tự chủ; còn Floridi [12] xác lập cơ chế chứng thực chân lý ngữ nghĩa mạnh (`@epist`).
- **Bảo toàn tài nguyên và ngữ nghĩa trường động (Pháp, Nhật Bản):** Logic tuyến tính của Girard [13] thay thế phép sao chép vô hạn và xóa ngầm bằng cơ chế hạch toán tài nguyên vật lý tuyến tính (`@joule + @root`), trong khi Tsuda [14] hình thức hóa các trường thần kinh động *Ba* ghép nối quỹ đạo trạng thái với lập trường ngữ cảnh trong không gian pha liên tục thay vì chuỗi token nối đuôi nhau.

### 2.2 Các hệ thống mã hóa của con người phi nối tiếp, đa phương thức và phi từ vựng

Giao tiếp tự nhiên và hình thức của nhân loại đã tiến hóa nhiều chiến lược đa dạng, minh chứng rằng văn bản tuyến tính 1D chỉ là một phép chiếu có suy hao của tín hiệu đa kênh:
- **Ngữ pháp quan hệ, vị từ luận Kỳ-na giáo, hình thái học Semit đa băng và hình học nét khu biệt:** Phép phục dựng hình thức của Kiparsky đối với *Vyākaraṇa* của Pāṇini [15] tách rời đồ thị cấu trúc quan hệ *kāraka* khỏi trật tự từ tuyến tính (`@root`); Priest [16] hình thức hóa các phát biểu chân lý tham số hóa *Syādvāda / Saptabhaṅgī* của Kỳ-na giáo bảo toàn đầy đủ các trạng thái khẳng định, bác bỏ, cả hai và bất định (`@epist`); Kiraz [17] mô hình hóa hình thái học gốc từ và khuôn phi tuyến tiếng Ả Rập/Syriac bằng các băng ô-tô-mát hữu hạn trạng thái song song đồng bộ (`@root + @tempo`); và Taylor [18] phân tích hệ chữ *Hunminjeongeum* của Triều Tiên nơi hình học cấu âm vật lý ánh xạ trực tiếp thành các bit nét khu biệt dưới cấp tự dạng.
- **Các hệ thống thị giác - không gian bằng ký hiệu tay, tiếng trống, tiếng huýt sáo, thắt nút dây và trợ từ bằng chứng:** Brentari [19] chứng minh rằng các ngôn ngữ ký hiệu (`ASL` và các ngôn ngữ cùng loại) truyền tải đồng thời nhiều cơ quan cấu âm bằng tay đồng bộ với các tầng ngữ pháp ngôn điệu không dùng tay (`@root + @flux + @tempo`). Seifart et al. [20] đo lường cách trống thân gỗ xẻ rãnh *Manguaré* của người *Bora* vùng Amazon nén phát ngôn lời nói thành các khoảng nhịp nguyên âm - nguyên âm và thanh điệu từ vựng (`@flux + @tempo`), trong khi nghiên cứu liên văn hóa kinh điển của Stern về các hệ thống thay thế lời nói [21] ghi nhận rõ vì sao việc cắt cụt các kênh phổ lại buộc thông điệp phải giãn nở bù trừ gấp `5×-8×`. Rialland [22] và Carreiras et al. [23] (chụp ảnh thần kinh fMRI trên ngôn ngữ huýt sáo *Silbo Gomero*) chứng minh rằng mạng mạch ngôn ngữ của não bộ giải mã một cách bản địa các biến điệu tần số liên tục phi từ vựng. Hyland [24] tư liệu hóa cách các sợi dây thắt nút *Khipu* vùng Andes mã hóa đồng thời nhiều tầng thanh ghi màu sắc, chiều xoắn/chập sợi và kiểu nút vượt xa chữ viết phẳng 1D (`@root + @flux + @epist`). Barnes [25] xác lập cách tiếng *Tuyuca* vùng Amazon nhúng bắt buộc một đường ray bằng chứng nhận thức năm mức vào mọi động từ chia ngôi (`@epist`), và Levinson [26] chứng minh tính bất biến của khung quy chiếu hình học xuyên ngôn ngữ (`@root + @flux`).

### 2.3 Logic phi cổ điển và tính toán vật lý trên silicon không xung nhịp, không dấu phẩy động IEEE

Nhiều dòng nghiên cứu độc lập trong logic học và kỹ thuật phần cứng đã hiện thực hóa các phần tử nguyên thủy lỏng ngay trong mạch nhị phân:
- **Các phép tính hình thức cận nhất quán và phần cứng `MAP` hai đường ray:** da Costa [27] xây dựng các hệ logic không bùng nổ nhằm ngăn mâu thuẫn cục bộ làm tầm thường hóa toàn bộ trạng thái hệ thống, còn Abe, Akama và Nakamatsu [28] chuyển dịch trực tiếp các dàn chú giải hai đường ray `(μ, λ)` thành mạch phần cứng `MAP` `CMOS` tách biệt bốn tín hiệu chưa ngã ngũ `(0,0)`, khẳng định `(1,0)`, bác bỏ `(0,1)` và xung đột `(1,1)`.
- **Liên kết `XOR` thuận nghịch, mặt phẳng bit ngẫu nhiên, tiền tố vô hạn và bể chứa lưu chất:** Kanerva [29] giới thiệu phép mã hóa phân tán nhị phân `XOR` độ rộng cố định với khả năng nghịch đảo đại số tốn `0` bit xóa (`@root`). Gaines [30] chứng minh các luồng tính toán ngẫu nhiên chỉ dùng một cổng đơn `AND`/`MUX` đạt được sự pha trộn liên tục mượt mà kèm khả năng chịu lỗi `1 / N`. Escardó [31] chỉ ra rằng tính toán số thực chính xác trên các luồng tiền tố lười `2^N` tránh được việc cắt cụt dấu phẩy động quá sớm, và Maass, Natschläger cùng Markram [32] hình thức hóa Máy Trạng thái Lỏng (`LSM`) động giúp phân tách các nhiễu loạn quá độ trước bước kết tinh đọc ra tuyến tính.
- **Phần cứng mã hóa pha, hai đường ray không xung nhịp, đoạn nhiệt và spin ngẫu nhiên:** Phần tử Parametron Nhật Bản của Goto [33] biểu diễn giá trị nhị phân bằng độ dịch pha dao động phân họa lưỡng ổn (`0` so với `π`). Fant và Brandt [34] giới thiệu **Logic Quy ước Rỗng (`NCL`)** hai đường ray không xung nhịp, loại bỏ hoàn toàn độ lệch cây xung nhịp toàn cục nhờ cơ chế tự phát hiện hoàn tất `(NULL, DATA_0, DATA_1)` (các cổng trễ ngưỡng `TH22`). Takeuchi, Yamanashi và Yoshikawa [35] trình diễn các cổng siêu dẫn parametron từ thông lượng tử đoạn nhiệt (`AQFP`) vận hành bên dưới cận tiêu tán chuyển mạch tĩnh `k_B T ln 2`, trong khi Camsari et al. [36] và Borders et al. [37] hiện thực hóa logic Ising xác suất hai chiều khả nghịch `p-bit` / `MTJ` được dẫn động tự nhiên bởi nhiễu nhiệt.

---

<div id="3-quantifying-histogram-erosion-bpe-cosine-collisions-vs-liqb1" class="anchor-alias" aria-hidden="true"></div>

## 3. Định lượng sự xói mòn do biểu đồ tần suất: va chạm BPE + cosin so với LIQB1

Phép đánh giá tất định trên `32` cặp bất biến trọng yếu trong [`/data/liquid-language/anti-histogram-erosion.json`](/data/liquid-language/anti-histogram-erosion.json) đối chiếu quy trình tách token theo tần suất kho ngữ liệu (`BPE` + nhúng túi từ lượng tử hóa `int8` đánh giá tại ngưỡng cosin `0.92`) với phép hạ cấp trực tiếp sang `LIQB1` xuyên suốt năm họ nguy cơ:
- **Đảo ngược biên của toán tử so sánh** (`x < 100` so với `x <= 100`, `v > 0` so với `v >= 0`).
- **Láng giềng gần của mã linh kiện phần cứng** (`INA3221` so với `INA238`, `STM32H7` so với `STM32F7`, `QCM6490` so với `QCM6498`).
- **Nhãn thứ nguyên vật lý hệ `SI` so với hệ Anh - Mỹ** (`unit=lbf_s` so với `unit=N_s`, `torque=mN_m` so với `torque=N_m`).
- **Bất biến đường ray cận nhất quán và số học quay vòng so với số học có kiểm tra tràn** (`confirmed(1,0)` so với `conflicted(1,1)`, `u32_wrapping_add` so với `i32_checked_add`).
- **Tách bạch thẩm quyền giữa các lớp đồng hồ đo** (`measured_j` so với `reported_j`, `measured_j` so với `est_j`, `est_j` so với `unmetered`).

Dưới phép gộp tất định `BPE` + cosin `int8`, tới **`11 / 32` (`34.38%`)** cặp bất biến bị va chạm vượt ngưỡng cosin `0.92`, tức coi những cận an toàn trái ngược nhau, các vi mạch giám sát khác nhau hoặc các chế độ đo năng lượng khác hẳn nhau như những láng giềng không thể phân biệt. Khi được hạ cấp xuống `LIQB1` (các bit nét khu biệt `@root` + tiền tố `BLAKE3` dài `16` byte), chỉ có **`0 / 32` (`0.00%`)** cặp bị va chạm (`min d_H = 197` bit giữa các khung `64` byte có cùng độ dài).

---

<div id="4-redundancy-vs-fluidity-and-graceful-1-n-bitplane-scaling" class="anchor-alias" aria-hidden="true"></div>

## 4. Độ dư thừa so với tính lưu chất và sự suy giảm êm dịu 1/N theo mặt phẳng bit

Đánh giá `16` đặc tả hệ thống đa tầng chuẩn tắc (`S01`-`S16`) trong [`/data/liquid-language/redundancy-vs-fluidity.json`](/data/liquid-language/redundancy-vs-fluidity.json) giúp định lượng trọn vẹn cả hai vế của cái bẫy biểu diễn 1D cổ điển:

| Chế độ biểu diễn | Tải trọng so với `64 B` `LIQB1` | Hỏng ngầm khi lật một bit đơn | Sai số miền liên tục mềm (`8..256` bit) | Tỷ lệ đột biến số mũ / INF thảm khốc |
| :--- | :--- | :--- | :--- | :--- |
| **Văn bản token nối tiếp 1D** | `4.625× - 7.375×` (trung bình `5.703×`, khớp với hệ thay thế lời nói [21]) | Biến thiên (token chuỗi không được bảo vệ) | Đòi hỏi phân tích cú pháp ASCII dài dòng | Cao khi bộ phân tích số thực lệch chuẩn |
| **Đóng gói đặc 1D (`d_H = 1`)** | `0.219× - 0.312×` (`14-20 B`) | `100.0%` hỏng ngầm (tạo bí danh trông hợp lệ) | Không áp dụng | Không áp dụng |
| **Mặt phẳng dấu phẩy động cố định IEEE-754** | Vô hướng cố định `32` hoặc `64` bit | Bất đối xứng theo vị trí bit | Lên tới `43.8%` (nhảy vọt `>= 2×` hoặc sinh `NAN`/`INF` [30]) | `28.1% - 62.5%` |
| **Ngôn ngữ Lỏng năm tầng (`LIQB1`)** | `1.000×` (`64 B` vừa khít một dòng bộ nhớ đệm) | `0.0%` (`100%` phát hiện nhờ tiền tố `BLAKE3`) | Tuân thủ nghiêm ngặt **`1 / N`** (`[0.125, 0.0625, 0.03125, 0.015625, 0.003906]`) | **`0.0%`** trên toàn dải `8..256` bit |

---

<div id="5-wire-format-liqb1-and-zero-erasure-vs-crystallization-operations" class="anchor-alias" aria-hidden="true"></div>

## 5. Định dạng truyền dẫn (LIQB1) và các phép toán không xóa bit so với kết tinh

Mọi bản phổ `.liq` đều biên dịch tất định thành một khung nhị phân `64` byte vừa khít dòng bộ nhớ đệm (`LIQB1`), với các vectơ chuẩn chính xác từng bit được lưu giữ tại [`/data/liquid-language/liqb1-fluid-binary-vectors.json`](/data/liquid-language/liqb1-fluid-binary-vectors.json):

| Độ lệch byte | Độ rộng | Tầng kênh | Nội dung trường dữ liệu |
| :--- | :--- | :--- | :--- |
| `0..8` | `8 B` | Phần đầu | Nhãn ma thuật `LIQB\x01\x00\x00\x00` + phiên bản lược đồ |
| `8..16` | `8 B` | `@root` | Các bit tổ hợp tử nét khu biệt `L*_φ`, tầng ngữ nghĩa, toán tử quan hệ, mã đơn vị `SI` |
| `16..24` | `8 B` | `@flux` | Từ mật độ liên tục mặt phẳng bit ngẫu nhiên (mã hóa trọng số Hamming `1 / N`) |
| `24..32` | `8 B` | `@epist` (μ) | Mặt nạ bit bằng chứng khẳng định dương |
| `32..40` | `8 B` | `@epist` (λ) | Mặt nạ bit bằng chứng bác bỏ âm |
| `40..48` | `8 B` | `@tempo` + `@joule` | Chỉ số pha, cận phổ `SC-1`, mã lớp đồng hồ đo, trần Landauer, chính sách độ nhớt |
| `48..64` | `16 B` | Toàn vẹn | Tiền tố kiểm chứng nhân quả `BLAKE3` tách biệt theo miền |

Trong suốt quá trình thăm dò cấu trúc thuận nghịch, phép hợp thành vai trò - giá trị lấp đầy tính `C = A ⊕ rotl(B, r)` (`0` bit bị xóa về mặt logic = `0 k_B T ln 2` nhiệt bất thuận nghịch [3, 29]). Sự tiêu tán Landauer bất thuận nghịch bị cô lập nghiêm ngặt chỉ tại cổng kết tinh rắn cuối cùng (`C(z) = 1`), nơi `448` bit lưu chất sụp đổ thành một khóa tra cứu đã cam kết dài `64` bit (`448 × 2.870979 zJ/bit = 1,286.198592 zJ = 1.286199 aJ`, cận dưới `CODATA 2022` ở `300 K`).

---

<div id="6-clockless-dual-rail-ncl-silicon-synthesis-and-non-histogram-causal-indexing" class="anchor-alias" aria-hidden="true"></div>

## 6. Tổng hợp silicon NCL hai đường ray không xung nhịp và đánh chỉ mục nhân quả phi biểu đồ tần suất

Các thanh ghi CMOS dùng xung nhịp cưỡng bức mọi tín hiệu lỏng trung gian phải phục tùng một xung đồng hồ toàn cục tính theo đường tới hạn tệ nhất, làm tái xuất hiện nguy cơ sai lệch định thời bất cứ khi nào thời điểm đến giữa các kênh khác nhau. Việc hạ cấp `.liq` / `LIQB1` xuống **`NCL` hai đường ray không xung nhịp** (`fant_brandt_1996` [34], được cơ giới hóa trong Định lý `L6_ncl_th22_spacer_hysteresis`) mã hóa đồng thời cả phân cực dữ liệu lẫn tín hiệu phát hiện hoàn tất ngay trên cùng cặp đường ray vi sai `(μ, λ)`:
- `NULL_WAIT (0,0)`: vách ngăn báo tín hiệu chưa đến đủ / chưa đủ bằng chứng.
- `AFFIRMED (1,0)` và `REFUTED (0,1)`: trạng thái phân định hoàn tất với một bên thắng duy nhất (`C(z) = μ ⊕ λ = 1`).
- `CONFLICT (1,1)`: căng thẳng cận nhất quán (`μ ∧ λ = 1`), bị khóa không cho phép cam kết tra cứu sớm cho tới khi phép tổng hợp bên ngoài hoặc phép đo mới phân giải được xung đột [28].

Bởi vì cơ chế trễ `TH22` giữ nguyên đầu ra trước đó trước các chuyển tiếp từng phần `(1,0)` hoặc `(0,1)` cho tới khi cả hai đường ray đều cập bến sạch sẽ, cả `16 / 16` vectơ chuyển tiếp cổng đã kiểm chứng đều vận hành không hề sinh xung nhiễu lệch pha (`causal-channel-index-benchmark.json`), và được xuất trực tiếp thành mã SystemVerilog khả tổng hợp (`liqb1_ncl_fluid_alu` trong `ucb-liquid`). Song hành cùng các cổng vật lý, bộ chỉ mục nhân quả 5 tầng giữ vững tỷ lệ trùng nhập danh `0 / 32` tại đúng nơi các túi tần suất từ `BM25` cổ điển hứng chịu `11 / 32` ca va chạm đảo ngược bất biến ([`/data/liquid-language/causal-channel-index-benchmark.json`](/data/liquid-language/causal-channel-index-benchmark.json)).

![Hình 2: Công thức Kênh Phổ quát dẫn xuất Λ*, tính bất biến đối với phân hoạch trên các cách chia nhóm tùy ý và kiến trúc silicon NCL hai đường ray không xung nhịp](/figures/liquid-language/derived-channel-formula-and-ncl-silicon.svg)

---

<div id="7-pre-registered-falsifiers-liql-f1-liql-f8-and-bit-exact-replay" class="anchor-alias" aria-hidden="true"></div>

## 7. Các tiêu chí bác bỏ đăng ký trước (`LIQL-F1`-`LIQL-F8`) và phát lại khớp từng bit

Cả tám tiêu chí bác bỏ đăng ký trước trong [`/data/liquid-language/falsifier-report-liql.json`](/data/liquid-language/falsifier-report-liql.json) đều được phát lại trùng khớp từng bit thông qua lệnh `scripts/liquid-language/run_liquid_experiments.py --verify-replay`:

| Tiêu chí bác bỏ | Giả thuyết được kiểm định | Kết quả đo được | Phán quyết |
| :--- | :--- | :--- | :--- |
| **`LIQL-F1`** | `>= 9 / 32` cặp trọng yếu va chạm dưới `BPE` + cosin `int8` so với `0 / 32` trong `LIQB1` | `11 / 32` so với `0 / 32` (`min d_H = 197` bit) | `PASS` |
| **`LIQL-F2`** | Chuỗi token nối tiếp 1D phình to `4.6×-7.4×` so với khung `LIQB1` `64` byte | `4.625×-7.375×` (trung bình `5.703×`) | `PASS` |
| **`LIQL-F3`** | Đóng gói tuần tự `d_H = 1` chịu `100%` lỗi hỏng ngầm `1` bit so với `0%` trong `LIQB1` | `100%` so với `0.0%` (tiền tố `BLAKE3` bắt được `100%`) | `PASS` |
| **`LIQL-F4`** | Mặt phẳng bit `@flux` suy giảm đúng theo `1 / N` trên dải `8..256` bit (`0%` `NAN`/`INF`) | `[0.125 .. 0.003906]`, `0.0%` đột biến | `PASS` |
| **`LIQL-F5`** | Các cổng `MAP` `CMOS` `2` đường ray `(μ, λ)` bảo toàn xung đột `(1,1)` và rỗng `(0,0)` | Khớp chính xác `16 / 16` vectơ cổng | `PASS` |
| **`LIQL-F6`** | Liên kết `XOR` xóa `0` bit; cam kết `C(z) = 1` xóa `448` bit ở `300 K` | `A_recovered == A`; sàn nhiệt `1,286.198592 zJ` | `PASS` |
| **`LIQL-F7`** | `Λ*` dẫn xuất bất biến phân hoạch trên `K ∈ {1,3,5,7,8,9,12,18,37}`, hạng `5`, `37/37` `DOI` | Đạt `0x1F` trên mọi `K`; `5` cặp lược bỏ; `37/37` `DOI` | `PASS` |
| **`LIQL-F8`** | Cổng trễ `NCL` `TH22` không xung nhịp sạch nhiễu; chỉ mục nhân quả phi biểu đồ tách `4` trạng thái pha và đồng hồ đo | `16 / 16` `TH22` an toàn trước lệch pha; `0 / 32` va chạm chỉ mục | `PASS` |

### Danh mục đầy đủ các hiện vật đã kiểm chứng (`/data/liquid-language/`)

Toàn bộ `9` tệp JSON tất định nằm dưới thư mục `/data/liquid-language/` đều tái lập khớp từng bit (`REPLAY_OK: 9/9`, mã băm tệp kê khai `sha256: 56a8fc6142f9303bb68dc35229d77653eee0c531e09a4240637bed84f9e68c35`):

| Đường dẫn hiện vật | Kích thước (B) | Tiền tố SHA-256 | Nội dung khoa học |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-language/universal-channel-formula.json`](/data/liquid-language/universal-channel-formula.json) | `3,308` | `f6c747904a04a306...` | Dẫn xuất biến phân `Λ*`, chứng minh `L1`-`L8` trong `Lean 4`, bất biến phân hoạch `K ∈ {1..37}`, tính tối thiểu hạng `5` |
| [`/data/liquid-language/global-witness-corpus.json`](/data/liquid-language/global-witness-corpus.json) | `23,358` | `e44e1961491b3628...` | Tập đối chứng mở gồm `37` công trình toàn cầu về phương thức giao tiếp và phần cứng phi truyền thống (`37 / 37` `DOI` đã kiểm chứng) |
| [`/data/liquid-language/citation-registry-verified.json`](/data/liquid-language/citation-registry-verified.json) | `22,700` | `dab21a3d0729a1c1...` | Hồ sơ kiểm chứng trực tiếp `200 OK` qua Crossref + Handle cho toàn bộ `37` tài liệu trích dẫn |
| [`/data/liquid-language/anti-histogram-erosion.json`](/data/liquid-language/anti-histogram-erosion.json) | `19,260` | `5c8849fde9ecfc9b...` | `32` cặp bất biến trọng yếu (`11/32` va chạm dưới `BPE`+`int8` so với `0/32` trong `LIQB1`) |
| [`/data/liquid-language/redundancy-vs-fluidity.json`](/data/liquid-language/redundancy-vs-fluidity.json) | `8,308` | `effc87dbb3b2621f...` | `16` đặc tả (`4.625×-7.375×` 1D so với `LIQB1`, `d_H = 1`) + đường cong `1 / N` trên `8..256` bit |
| [`/data/liquid-language/liqb1-fluid-binary-vectors.json`](/data/liquid-language/liqb1-fluid-binary-vectors.json) | `11,364` | `d9463d6e92c0f613...` | Các khung chuẩn `LIQB1` `64` byte, `XOR` tốn `0` bit xóa, `16` vectơ `CMOS` `2` đường ray, cận Landauer ở `300 K` |
| [`/data/liquid-language/causal-channel-index-benchmark.json`](/data/liquid-language/causal-channel-index-benchmark.json) | `2,956` | `27a8e00e4baaa8a9...` | Chuyển tiếp trễ `NCL` `TH22` không xung nhịp + chỉ mục nhân quả phi biểu đồ tần suất đối sánh với `BM25` |
| [`/data/liquid-language/falsifier-report-liql.json`](/data/liquid-language/falsifier-report-liql.json) | `3,129` | `c9612688c9895d4a...` | Đánh giá tất định `LIQL-F1`-`LIQL-F8` (`8 / 8 PASS`) |
| [`/data/liquid-language/manifest.json`](/data/liquid-language/manifest.json) | - | `56a8fc6142f9303b...` | Sổ cái mã băm `SHA-256` định địa chỉ theo nội dung trên cả `8` tệp dữ liệu |

---

<div id="8-scope-boundaries-and-measurement-orthogonality" class="anchor-alias" aria-hidden="true"></div>

## 8. Ranh giới phạm vi và tính trực giao đo lường

Mọi bộ chuẩn đối sánh thực nghiệm do `scripts/liquid-language/run_liquid_experiments.py` tính toán đều đại diện cho các lượt thực thi phần mềm tất định (`unmetered`) đặt cạnh những hằng số vật lý giải tích chính xác (`2.870979 zJ/bit` = `k_B T ln 2` theo `CODATA 2022` ở `300 K`, mang lại `1,286.198592 zJ` cho mỗi lần sụp đổ `448` bit). Theo Định lý `L7_meter_lattice_non_promotion`, không một cận dưới giải tích hay lượt chạy mô phỏng phần mềm nào được gắn nhãn là công suất nguồn đo trên bo mạch (`measured_j`), cũng như không bao giờ được cộng gộp hay lập tỷ số chéo với bộ đếm tích hợp trên vi mạch (`reported_j`) hoặc ước lượng chuyển mạch (`est_j`).

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Tài liệu tham khảo (100% DOI được kiểm chứng trực tiếp qua Crossref và Handle)

<ol data-refs="1">
  <li>C. E. Shannon, "A Mathematical Theory of Communication," <i>Bell System Technical Journal</i>, vol. 27, no. 3, pp. 379-423, 1948. doi:<a href="https://doi.org/10.1002/j.1538-7305.1948.tb01338.x">10.1002/j.1538-7305.1948.tb01338.x</a></li>
  <li>R. Landauer, "Irreversibility and Heat Generation in the Computing Process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183-191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>C. H. Bennett, "Logical Reversibility of Computation," <i>IBM Journal of Research and Development</i>, vol. 17, no. 6, pp. 525-532, 1973. doi:<a href="https://doi.org/10.1147/rd.176.0525">10.1147/rd.176.0525</a></li>
  <li>A. N. Kolmogorov, "Three Approaches to the Quantitative Definition of Information," <i>International Journal of Computer Mathematics</i>, vol. 2, no. 1-4, pp. 157-168, 1968. doi:<a href="https://doi.org/10.1080/00207166808803030">10.1080/00207166808803030</a></li>
  <li>C. Coupé, Y. M. Oh, D. Dediu, and F. Pellegrino, "Different languages, similar encoding efficiency: Comparable information rates across the human communicative niche," <i>Science Advances</i>, vol. 5, no. 9, eaaw2594, 2019. doi:<a href="https://doi.org/10.1126/sciadv.aaw2594">10.1126/sciadv.aaw2594</a></li>
  <li>R. Sennrich, B. Haddow, and A. Birch, "Neural Machine Translation of Rare Words with Subword Units," in <i>Proceedings of ACL</i>, pp. 1715-1725, 2016. doi:<a href="https://doi.org/10.18653/v1/P16-1162">10.18653/v1/P16-1162</a></li>
  <li>K. Ethayarajh, "How Contextual are Contextualized Word Representations? Comparing the Geometry of BERT, ELMo, and GPT-2 Embeddings," in <i>Proceedings of EMNLP-IJCNLP</i>, pp. 55-65, 2019. doi:<a href="https://doi.org/10.18653/v1/D19-1006">10.18653/v1/D19-1006</a></li>
  <li>Y. Zhong, "A theory of semantic information," <i>China Communications</i>, vol. 14, no. 1, pp. 1-17, 2017. doi:<a href="https://doi.org/10.1109/CC.2017.7839754">10.1109/CC.2017.7839754</a></li>
  <li>D. Li, C. Liu, and W. Gan, "A new cognitive model: Cloud model," <i>International Journal of Intelligent Systems</i>, vol. 24, no. 3, pp. 357-375, 2009. doi:<a href="https://doi.org/10.1002/int.20340">10.1002/int.20340</a></li>
  <li>H. Atmanspacher and H. Scheingraber, "Pragmatic information and dynamical instabilities in a multimode continuous-wave dye laser," <i>Canadian Journal of Physics</i>, vol. 68, no. 7-8, pp. 728-737, 1990. doi:<a href="https://doi.org/10.1139/p90-105">10.1139/p90-105</a></li>
  <li>K. Kiełpiński, "Informacja pozorna i fałszywa w jakościowej teorii informacji (Marian Mazur's Qualitative Information Theory)," <i>Cybersecurity and Law</i>, vol. 10, no. 2, 2023. doi:<a href="https://doi.org/10.35467/cal/169305">10.35467/cal/169305</a></li>
  <li>L. Floridi, "Outline of a Theory of Strongly Semantic Information," <i>Minds and Machines</i>, vol. 14, no. 2, pp. 197-222, 2004. doi:<a href="https://doi.org/10.1023/B:MIND.0000021684.50925.c9">10.1023/B:MIND.0000021684.50925.c9</a></li>
  <li>J.-Y. Girard, "Linear logic," <i>Theoretical Computer Science</i>, vol. 50, no. 1, pp. 1-101, 1987. doi:<a href="https://doi.org/10.1016/0304-3975(87)90045-4">10.1016/0304-3975(87)90045-4</a></li>
  <li>I. Tsuda, "Toward an interpretation of dynamic neural activity in terms of chaotic dynamical systems," <i>Behavioral and Brain Sciences</i>, vol. 24, no. 5, pp. 793-810, 2001. doi:<a href="https://doi.org/10.1017/S0140525X01000097">10.1017/S0140525X01000097</a></li>
  <li>P. Kiparsky, "On the Architecture of Pāṇini's Grammar," in <i>Sanskrit Computational Linguistics</i>, LNCS, Springer, pp. 33-94, 2009. doi:<a href="https://doi.org/10.1007/978-3-642-00155-0_2">10.1007/978-3-642-00155-0_2</a></li>
  <li>G. Priest, "Jaina Logic: A Contemporary Perspective," <i>History and Philosophy of Logic</i>, vol. 29, no. 3, pp. 263-278, 2008. doi:<a href="https://doi.org/10.1080/01445340701690233">10.1080/01445340701690233</a></li>
  <li>G. A. Kiraz, "Multitiered Nonlinear Morphology Using Multitape Finite Automata: A Case Study on Syriac and Arabic," <i>Computational Linguistics</i>, vol. 26, no. 1, pp. 77-105, 2000. doi:<a href="https://doi.org/10.1162/089120100561647">10.1162/089120100561647</a></li>
  <li>I. Taylor, "The Korean Writing System: An Alphabet? A Syllabary? A Logography?," in <i>Processing of Visible Language</i>, Springer, pp. 67-82, 1980. doi:<a href="https://doi.org/10.1007/978-1-4684-1068-6_5">10.1007/978-1-4684-1068-6_5</a></li>
  <li>D. Brentari, <i>A Prosodic Model of Sign Language Phonology</i>, MIT Press, 1998. doi:<a href="https://doi.org/10.7551/mitpress/5644.001.0001">10.7551/mitpress/5644.001.0001</a></li>
  <li>F. Seifart, J. Meyer, S. Grawunder, and L. Dentel, "Reducing language to rhythm: Amazonian Bora drummed language exploits speech rhythm for long-distance communication," <i>Royal Society Open Science</i>, vol. 5, 170354, 2018. doi:<a href="https://doi.org/10.1098/rsos.170354">10.1098/rsos.170354</a></li>
  <li>T. Stern, "Drum and Whistle Languages: An Analysis of Speech Surrogates," <i>American Anthropologist</i>, vol. 59, no. 3, pp. 487-506, 1957. doi:<a href="https://doi.org/10.1525/aa.1957.59.3.02a00070">10.1525/aa.1957.59.3.02a00070</a></li>
  <li>A. Rialland, "Phonological and phonetic aspects of whistled languages," <i>Phonology</i>, vol. 22, no. 2, pp. 237-271, 2005. doi:<a href="https://doi.org/10.1017/S0952675705000552">10.1017/S0952675705000552</a></li>
  <li>M. Carreiras, J. López, F. Rivero, and D. Corina, "Neural processing of a whistled language," <i>Nature</i>, vol. 433, pp. 31-32, 2005. doi:<a href="https://doi.org/10.1038/433031a">10.1038/433031a</a></li>
  <li>S. Hyland, "Writing with Twisted Cords: The Inscriptive Capacity of Andean Khipus," <i>Current Anthropology</i>, vol. 58, no. 3, pp. 412-419, 2017. doi:<a href="https://doi.org/10.1086/691682">10.1086/691682</a></li>
  <li>J. Barnes, "Evidentials in the Tuyuca Verb," <i>International Journal of American Linguistics</i>, vol. 50, no. 3, pp. 255-271, 1984. doi:<a href="https://doi.org/10.1086/465835">10.1086/465835</a></li>
  <li>S. C. Levinson, <i>Space in Language and Cognition: Explorations in Cognitive Diversity</i>, Cambridge University Press, 2003. doi:<a href="https://doi.org/10.1017/CBO9780511613609">10.1017/CBO9780511613609</a></li>
  <li>N. C. A. da Costa, "On the theory of inconsistent formal systems," <i>Notre Dame Journal of Formal Logic</i>, vol. 15, no. 4, pp. 497-510, 1974. doi:<a href="https://doi.org/10.1305/ndjfl/1093891487">10.1305/ndjfl/1093891487</a></li>
  <li>J. M. Abe, S. Akama, and K. Nakamatsu, <i>Introduction to Annotated Logics: Foundations for Paracomplete and Paraconsistent Reasoning</i>, Springer, 2015. doi:<a href="https://doi.org/10.1007/978-3-319-17912-4">10.1007/978-3-319-17912-4</a></li>
  <li>P. Kanerva, "Binary spatter-coding of ordered k-tuples," in <i>Artificial Neural Networks (ICANN 96)</i>, LNCS vol. 1112, pp. 869-873, 1996. doi:<a href="https://doi.org/10.1007/3-540-61510-5_146">10.1007/3-540-61510-5_146</a></li>
  <li>B. R. Gaines, "Stochastic Computing Systems," in <i>Advances in Information Systems Science</i>, vol. 2, pp. 37-172, 1969. doi:<a href="https://doi.org/10.1007/978-1-4899-5841-9_2">10.1007/978-1-4899-5841-9_2</a></li>
  <li>M. H. Escardó, "Infinite sets that admit fast exhaustive search," in <i>Proceedings of the 22nd IEEE Symposium on Logic in Computer Science (LICS)</i>, pp. 443-452, 2007. doi:<a href="https://doi.org/10.1109/LICS.2007.25">10.1109/LICS.2007.25</a></li>
  <li>W. Maass, T. Natschläger, and H. Markram, "Real-Time Computing Without Stable States: A New Framework for Neural Computation Based on Perturbations," <i>Neural Computation</i>, vol. 14, no. 11, pp. 2531-2560, 2002. doi:<a href="https://doi.org/10.1162/089976602760407955">10.1162/089976602760407955</a></li>
  <li>E. Goto, "The Parametron, a Digital Computing Element which Utilizes Parametric Oscillation," <i>Proceedings of the IRE</i>, vol. 47, no. 8, pp. 1304-1316, 1959. doi:<a href="https://doi.org/10.1109/JRPROC.1959.287195">10.1109/JRPROC.1959.287195</a></li>
  <li>K. M. Fant and S. A. Brandt, "NULL Convention Logic: A Complete and Consistent Logic for Asynchronous Digital Circuit Synthesis," in <i>Proceedings of IEEE ASAP</i>, pp. 261-273, 1996. doi:<a href="https://doi.org/10.1109/ASAP.1996.542821">10.1109/ASAP.1996.542821</a></li>
  <li>N. Takeuchi, Y. Yamanashi, and N. Yoshikawa, "Energy efficiency of adiabatic superconductor logic," <i>Superconductor Science and Technology</i>, vol. 28, no. 1, 015003, 2015. doi:<a href="https://doi.org/10.1088/0953-2048/28/1/015003">10.1088/0953-2048/28/1/015003</a></li>
  <li>K. Y. Camsari, R. Faria, B. M. Sutton, and S. Datta, "Stochastic p-Bits for Invertible Logic," <i>Physical Review X</i>, vol. 7, no. 3, 031014, 2017. doi:<a href="https://doi.org/10.1103/PhysRevX.7.031014">10.1103/PhysRevX.7.031014</a></li>
  <li>W. A. Borders, A. Z. Pervaiz, S. Fukami, K. Y. Camsari, H. Ohno, and S. Datta, "Integer factorization using stochastic magnetic tunnel junctions," <i>Nature</i>, vol. 573, pp. 390-393, 2019. doi:<a href="https://doi.org/10.1038/s41586-019-1557-9">10.1038/s41586-019-1557-9</a></li>
</ol>
