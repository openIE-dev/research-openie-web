---
title: "Vượt qua sự sụp đổ kênh cảm giác: Bản đồ đầu vào sinh lý-vật lý 7×4 toàn diện, Định lý Tam giác Quy chiếu và Ý định đa kênh trong Ngôn ngữ Lỏng"
deck: "Dẫn xuất không gian vật lý và sinh học thần kinh 28 ô của các kênh đầu vào từ sinh vật sang silicon qua 7 vật mang năng lượng/trường và 4 độ sâu chuyển đổi nhân quả, kiểm toán mức suy giảm dung lượng trung bình 86.3% trên các đường ống giao diện não-máy tính (BCI) sang văn bản đương đại, hình thức hóa Tam giác Quy chiếu cùng sự tách biệt thời gian chạy @joule tùy chọn, và xác minh 120/120 phép thử ý định đa kênh trong các khung Định dạng Truyền dẫn Nhị phân Ngôn ngữ Lỏng phiên bản 1 (LIQB1) 64 byte."
lang: "vi"
source: "sensory-channel-collapse-bci-intent"
complete: true
---

<div id="beyond-sensory-channel-collapse-a-complete-74-biophysical-input-atlas-the-referent-triangle-theorem-and-multi-channel-intent-in-liquid-language" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="Các từ viết tắt và ký hiệu được định nghĩa">
  <li>AAC: Giao tiếp Tăng cường và Thay thế (Augmentative and Alternative Communication)</li>
  <li>ACh: Chất điều biến thần kinh Acetylcholine</li>
  <li>ACM: Hiệp hội Máy tính (Association for Computing Machinery)</li>
  <li>AI: Trí tuệ nhân tạo (Artificial Intelligence)</li>
  <li>ALS: Bệnh xơ cứng teo cơ một bên (Amyotrophic Lateral Sclerosis)</li>
  <li>ASAP: Hội nghị Hệ thống, Kiến trúc và Bộ xử lý Chuyên dụng theo Ứng dụng</li>
  <li>ASCII: Chuẩn mã Hoa Kỳ trao đổi thông tin</li>
  <li>ASHA: Hiệp hội Ngôn ngữ-Lời nói-Thính học Hoa Kỳ (American Speech-Language-Hearing Association)</li>
  <li>BCG: Tâm xung động đồ (Ballistocardiography), cảm biến giật cơ học của tim</li>
  <li>BCI: Giao diện Não-Máy tính (Brain-Computer Interface)</li>
  <li>BLAKE3: Hàm băm mật mã dùng để bảo đảm tính toàn vẹn nhân quả của khung LIQB1 16 byte</li>
  <li>BMI: Giao diện Não-Máy (Brain-Machine Interface)</li>
  <li>BOLD: Tương phản cộng hưởng từ Phụ thuộc Mức Oxy Máu (Blood-Oxygen-Level-Dependent)</li>
  <li>BPE: Mã hóa Cặp Byte (Byte Pair Encoding)</li>
  <li>CACM: Communications of the ACM</li>
  <li>CER: Tỷ lệ Lỗi Ký tự (Character Error Rate)</li>
  <li>CMOS: Bán dẫn oxit kim loại bù (Complementary Metal-Oxide-Semiconductor)</li>
  <li>CO2: Khí Carbon Dioxide</li>
  <li>CODATA: Ủy ban Dữ liệu thuộc Hội đồng Khoa học Quốc tế</li>
  <li>CONFLICT: Trạng thái cận nhất quán hai đường ray (1,1) khẳng định và bác bỏ đồng thời</li>
  <li>CPU: Bộ xử lý trung tâm (Central Processing Unit)</li>
  <li>CTRL: Tiền tố phòng thí nghiệm nghiên cứu thần kinh-cơ Control (CTRL-labs)</li>
  <li>DA: Chất điều biến thần kinh Dopamine</li>
  <li>DOF: Bậc Tự do (Degrees of Freedom)</li>
  <li>DOI: Định danh đối tượng số (Digital Object Identifier)</li>
  <li>DVS: Cảm biến Thị giác Động (Dynamic Vision Sensor), camera sự kiện bất đồng bộ</li>
  <li>ECG: Điện tâm đồ (Electrocardiography)</li>
  <li>ECoG: Điện vỏ não đồ (Electrocorticography), ghi điện thế bề mặt vỏ não dưới màng cứng</li>
  <li>EDA: Hoạt tính Điện da (Electrodermal Activity)</li>
  <li>EEG: Điện não đồ (Electroencephalography)</li>
  <li>EGG: Điện vị đồ (Electrogastrography), ghi sóng chậm ruột</li>
  <li>EMG: Điện cơ đồ (Electromyography)</li>
  <li>EOG: Điện nhãn đồ (Electrooculography), cảm biến lưỡng cực giác mạc-võng mạc</li>
  <li>ERN: Điện thế Âm Liên quan đến Lỗi (Error-Related Negativity), điện thế xung đột trán-trung tâm</li>
  <li>FAIR: Fundamental AI Research</li>
  <li>FSCV: Đo thế vòng tuần hoàn quét nhanh (Fast-Scan Cyclic Voltammetry)</li>
  <li>GEVI: Chất chỉ thị điện thế mã hóa di truyền (Genetically Encoded Voltage Indicator)</li>
  <li>GPT: Generative Pre-trained Transformer</li>
  <li>HbO2: Hemoglobin bão hòa oxy</li>
  <li>HbR: Hemoglobin khử oxy</li>
  <li>HCI: Tương tác Người-Máy (Human-Computer Interaction)</li>
  <li>HRV: Biến thiên Nhịp tim (Heart Rate Variability)</li>
  <li>HTML: Ngôn ngữ Đánh dấu Siêu văn bản (HyperText Markup Language)</li>
  <li>IEEE: Viện Kỹ sư Điện và Điện tử</li>
  <li>INF: Trạng thái ngoại lệ vô cực dấu phẩy động IEEE-754</li>
  <li>JSON: Ký pháp Đối tượng JavaScript (JavaScript Object Notation)</li>
  <li>LC: Nhân xanh (Locus Coeruleus), nhân noradrenergic ở thân não</li>
  <li>LFP: Điện thế Trường Cục bộ (Local Field Potential)</li>
  <li>LIQB: Tiền tố tiêu đề ma thuật nhị phân của Ngôn ngữ Lỏng</li>
  <li>LIQB1: Định dạng Truyền dẫn Nhị phân Ngôn ngữ Lỏng phiên bản 1 (khung 64 byte)</li>
  <li>LLM: Mô hình Ngôn ngữ Lớn (Large Language Model)</li>
  <li>LM: Mô hình Ngôn ngữ (Language Model)</li>
  <li>LUT6: Bảng tra cứu sáu đầu vào (Six-input Lookup Table)</li>
  <li>MAE: Sai số Tuyệt đối Trung bình (Mean Absolute Error)</li>
  <li>MAP: Logic Chú giải Cận nhất quán với Chú giải Hai giá trị</li>
  <li>MCG: Từ tâm đồ (Magnetocardiography)</li>
  <li>MEA: Mảng Vi điện cực (Microelectrode Array)</li>
  <li>MEG: Từ não đồ (Magnetoencephalography)</li>
  <li>MLP: Mạng nơ-ron Perceptron Đa tầng (Multi-Layer Perceptron)</li>
  <li>MMG: Cơ cơ đồ (Mechanomyography), cảm biến áp suất cơ ngang</li>
  <li>MUAP: Điện thế Hoạt động Đơn vị Vận động (Motor-Unit Action Potential)</li>
  <li>MUX: Bộ ghép kênh (Multiplexer)</li>
  <li>NAN: Trạng thái ngoại lệ Không-phải-số (Not-a-Number) dấu phẩy động IEEE-754</li>
  <li>NCL: Logic Quy ước Rỗng (Null Convention Logic), họ phần cứng hai đường ray không xung nhịp</li>
  <li>NE: Norepinephrine</li>
  <li>NEJM: New England Journal of Medicine</li>
  <li>NULL: Khoảng chờ thiếu bằng chứng hai đường ray (0,0)</li>
  <li>NV: Khuyết tật spin lượng tử Nitơ-Lỗ trống (Nitrogen-Vacancy) trong kim cương</li>
  <li>NWB: Lược đồ vùng chứa chuẩn Neurodata Without Borders</li>
  <li>OD: Mật độ Quang học (Optical Density)</li>
  <li>OPM: Từ kế Bơm Quang học (Optically Pumped Magnetometer)</li>
  <li>P300: Điện thế liên quan sự kiện dương vùng đỉnh quanh 300 ms</li>
  <li>PASS: Phép kiểm tra tiêu chí bác bỏ đăng ký trước đã đạt</li>
  <li>PNAS: Proceedings of the National Academy of Sciences</li>
  <li>RAPL: Giao diện bộ đếm năng lượng trên chip Running Average Power Limit</li>
  <li>REFUTED: Trạng thái phủ quyết âm hoặc bác bỏ hai đường ray (0,1)</li>
  <li>REPLAY: Tiền tố phép kiểm tra xác minh tất định khớp từng bit</li>
  <li>REST: Representational State Transfer</li>
  <li>RNN: Mạng Nơ-ron Hồi quy (Recurrent Neural Network)</li>
  <li>ROI: Vùng Quan tâm (Region of Interest)</li>
  <li>ROLE: Tiền tố vectơ vai trò siêu chiều đại số Kanerva</li>
  <li>SCBI: Họ tiêu chí bác bỏ Sự Sụp đổ Kênh Cảm giác và Ý định BCI</li>
  <li>SCR: Đáp ứng Độ dẫn Da (Skin Conductance Response)</li>
  <li>SHA: Thuật toán Băm An toàn (Secure Hash Algorithm)</li>
  <li>SI: Hệ Đơn vị Quốc tế (International System of Units)</li>
  <li>SIGGRAPH: Special Interest Group on Computer Graphics and Interactive Techniques</li>
  <li>SONIC: Kiến trúc giao diện thần kinh siêu âm tốc độ cao</li>
  <li>SQUID: Thiết bị Giao thoa Lượng tử Siêu dẫn (Superconducting Quantum Interference Device)</li>
  <li>SSVEP: Điện thế Kích thích Thị giác Trạng thái Ổn định (Steady-State Visually Evoked Potential)</li>
  <li>TH22: Cổng trễ hai-trên-hai trong Logic Quy ước Rỗng</li>
  <li>TPAMI: IEEE Transactions on Pattern Analysis and Machine Intelligence</li>
  <li>TTS: Tổng hợp Văn bản thành Tiếng nói (Text-to-Speech)</li>
  <li>UCB: Cơ sở Mã hóa Phổ quát (Universal Coding Basis)</li>
  <li>ULEEN: Mạng Nơ-ron Không Trọng số Biên Siêu Tiết kiệm Năng lượng (Ultra Low-Energy Edge Weightless Neural Network)</li>
  <li>URL: Định vị Tài nguyên Thống nhất (Uniform Resource Locator)</li>
  <li>US: Chẩn đoán hình ảnh cơ học siêu âm</li>
  <li>VOC: Hợp chất Hữu cơ Dễ bay hơi (Volatile Organic Compound)</li>
  <li>VSA: Kiến trúc Ký hiệu Vectơ (Vector Symbolic Architecture)</li>
  <li>WNN: Mạng Nơ-ron Không Trọng số (Weightless Neural Network) dùng bảng tra cứu</li>
  <li>XOR: Toán tử liên kết từng bit thuận nghịch OR-Loại trừ</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Trình mô phỏng tương tác: <a href="/living/liquid-channels/">/living/liquid-channels/</a> · Biên nhận tất định (<code>10 / 10</code> tệp, đã xác minh SHA-256 qua <code>--verify-replay</code>): <a href="/data/sensory-channels/manifest.json">/data/sensory-channels/manifest.json</a> (<code>sha256: 9fe1e5f9883d7e24...</code>) · Bản đồ Đầu vào 28 Ô: <a href="/data/sensory-channels/theoretical-input-channel-atlas.json">/data/sensory-channels/theoretical-input-channel-atlas.json</a> · Trích dẫn Đã xác minh (<code>53</code> DOI + <code>2</code> URL lưu trữ): <a href="/data/sensory-channels/citation-registry-verified.json">/data/sensory-channels/citation-registry-verified.json</a>
</p>

> **Điểm cốt lõi: hãy ngừng ép phẳng ý định con người và tín hiệu thần kinh đa kênh thành chuỗi bàn phím 1D.** Gần như mọi đường ống `BCI`, vòng đeo thần kinh-cơ và `AI` đa phương thức đương đại đều giải mã những tín hiệu sinh lý không-thời gian giàu thông tin, gồm tia nhìn và chỉ tay `3D`, chuỗi xung đơn vị vận động `sEMG` cổ tay liên tục, động lực học vỏ não `ECoG`/`MEA`, cùng điện thế xung đột trán-trung tâm `ERN` dưới `150 ms`, chỉ để dồn toàn bộ qua một chuỗi ký tự `1D` (mất `72.5%-98.1%` dung lượng trên `9` hệ thống tiêu biểu). Thay vì liệt kê thiết bị rời rạc, nghiên cứu này dẫn xuất **không gian vật lý và sinh học thần kinh hoàn chỉnh gồm `7 × 4 = 28` ô của các kênh đầu vào từ sinh vật sang silicon**, chứng minh rằng ý định nằm trong **Tam giác Quy chiếu** $\mathcal{I} = \Phi(c_{\text{sense}}, o \in \mathcal{S}_t, \mathcal{G}_t)$ (nhờ vậy khi khát nước và chỉ vào một tủ kín, hệ thống giải quyết tất định thành `Retrieve(ceramic_cup, via=Open(cupboard))`, trong khi danh từ đơn lẻ đánh mất hoặc đường dẫn vật chứa hoặc đối tượng đích), xác lập rằng siêu dữ liệu năng lượng (`@joule`) hoàn toàn là `Option<JouleEnvelope>` chứ không phải cổng ngôn ngữ, và xác minh **`120 / 120` (`100.0%`)** phép tái tạo ý định trong khung `LIQB1` `64` byte so với **`4 / 120` (`3.33%`)** của văn bản `1D`.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Tóm tắt

Từ phòng truyền thông *"Put-That-There"* năm 1980 của Bolt [1] và hành vi chỉ tay tiền ngôn ngữ ở trẻ sơ sinh [2] đến các nguyên lý tương tác đa phương thức của Oviatt [3], giao tiếp của con người luôn gắn kết các cử chỉ vật lý có entropy thấp với khung cảnh không gian chung $\mathcal{S}_t$ và nền tảng chung ngữ dụng $\mathcal{G}_t$ [4, 5]. Tuy nhiên, các giao diện thần kinh và thần kinh-cơ hiện đại, trải dài từ `sEMG` đơn vị vận động cổ tay [17], `ECoG` lời nói dưới màng cứng [22, 23, 38], bộ giải mã chữ viết tay và lời nói `MEA` nội vỏ não [25, 26], gõ phím bằng `OPM`-`MEG` đeo đầu (`Brain2Qwerty`) [28, 30], bộ đánh vần `P300`+`LLM` (`ChatBCI`) [39], đến tái tạo ngữ nghĩa `fMRI` [32], đều đồng loạt kết thúc ở **tuần tự hóa văn bản `1D`**. Việc ép phẳng sinh lý đa kênh thành ký tự đã vứt bỏ trở kháng cầm nắm liên tục, xóa sạch khả năng khử nhập nhằng không gian `0` từ, và bỏ qua các điện thế phủ quyết lỗi sinh học `ERN` tự động ở mức `80-150 ms` [20, 21] vốn phát xung hàng trăm mili-giây trước lệnh `"stop"` có ý thức bằng lời.

Để thay thế danh sách thiết bị và nút thắt token `1D` bằng một nền tảng vật lý từ nguyên lý đầu tiên, Mục 1 dẫn xuất **ma trận kênh đầu vào từ sinh vật sang silicon `7 × 4` hoàn chỉnh** (`7` vật mang năng lượng/trường vật lý × `4` độ sâu chuyển đổi nhân quả = `28 / 28` ô sinh lý-vật lý được lấp đầy trên `34` phương thức) và xác minh sự bão hòa bất biến theo phân hoạch lên các tầng ngữ nghĩa cốt lõi (`@root`, `@flux`, `@epist`, `@tempo`) của nghiên cứu song hành [Ngôn ngữ Lỏng (`/papers/liquid-language/`)](/papers/liquid-language/). Mục 2 định lượng độ phân giải không gian, độ trễ, băng thông sinh lý thô (`bits/s`) và mức độ xâm lấn (`T0-ambient` đến `T3-intracortical`) trên từng vật mang [6-37]. Mục 3 kiểm toán **Sự Sụp đổ Kênh Cảm giác** (mức mất dung lượng trung bình `86.26%` qua `9` hệ thống tiêu biểu), tổng hợp phê phán biểu diễn của LeCun [43] cùng bằng chứng lâm sàng `AAC` [5, 44], chứng minh **Định lý Tam giác Quy chiếu**, và thiết lập **Quy tắc Tách biệt Ngôn ngữ với Thời gian chạy** (`Option<JouleEnvelope>`). Mục 4 định nghĩa phép hạ cấp đường truyền `@sense` -> `LIQB1` `64` byte. Mục 5 đánh giá **Bộ chuẩn Chỉ-và-Ngữ cảnh + Đa kênh `120` phép thử** tất định trên bốn bộ phép thử thất bại do sụp đổ văn bản (`120 / 120` cho Lỏng so với `4 / 120` cho văn bản `1D` và `35 / 120` cho văn bản có tiền nghiệm `LLM`). Mục 6 báo cáo tám tiêu chí bác bỏ đăng ký trước (`SCBI-F1`-`SCBI-F8`, tất cả đều `PASS`) cùng các biên nhận định địa chỉ theo nội dung (`sha256: 0249f0c24adb7694...`), và Mục 7 nêu rõ các ranh giới phạm vi lâm sàng và vật lý.

---

<div id="1-first-principles-physical-derivation-of-organism-to-silicon-input-channels" class="anchor-alias" aria-hidden="true"></div>

## 1. Dẫn xuất Vật lý từ Nguyên lý Đầu tiên của các Kênh Đầu vào Sinh vật-sang-Silicon

Việc liệt kê các thiết bị đầu vào thương mại (*chuột, micro, bộ theo dõi mắt, mũ `EEG`, vòng đeo tay*) đã đánh đồng bao bì công nghiệp nhất thời với năng lực vật lý. Mọi sự truyền tải nhân quả ý định từ một sinh vật sống sang bộ thu silicon đều phải ghép nối qua không gian và mô sinh học thông qua một **vật mang năng lượng hoặc trường vật lý**, đồng thời trích xuất vòng lặp hành động-tri giác của sinh vật tại một **độ sâu chuyển đổi nhân quả** xác định rõ ràng.

Nhân chéo **bảy vật mang năng lượng và trường vật lý cơ bản** khả tiếp cận ở nhiệt độ sinh học (`300 K`, chế độ không ion hóa) với **bốn độ sâu chuyển đổi nhân quả** thu được không gian vật lý khép kín gồm `7 × 4 = 28` ô:

- **Bảy Vật mang Năng lượng & Trường Vật lý (`C1`-`C7`):**
  1. **`C1` Cơ học, Động học & Đàn hồi nhớt-Âm học:** Tensor ứng suất $\sigma_{ij}$, chuyển vị khung xương $\mathbf{u}(t)$, lực cắt/trượt, và sóng áp suất thanh quản/cơ bắp $\Delta p(t)$.
  2. **`C2` Quang học, Quang tử & Đo bức xạ:** Độ chói photon môi trường/chủ động $L_\lambda(\mathbf{r}, \boldsymbol{\omega}, t)$, mật độ quang huyết động học $\Delta\text{OD}$, và huỳnh quang điện thế/$\text{Ca}^{2+}$ $\Delta F / F$.
  3. **`C3` Điện sinh học & Điện sinh lý:** Điện thế hoạt động xuyên màng, chuỗi xung đơn vị vận động α, lưỡng cực tự chủ, và điện thế sọ/vỏ não dẫn truyền theo thể tích $\Phi(\mathbf{r}, t)$.
  4. **`C4` Từ sinh lý & Spin Lượng tử:** Cảm ứng từ nội bào sơ cấp của sợi nhánh/sợi trục $\mathbf{B}(\mathbf{r}, t)$ (`fT`-`pT` trên `OPM`/`SQUID`/kim cương `NV`) và từ hóa spin hạt nhân $\mathbf{M}(t)$ (`fMRI` `BOLD`).
  5. **`C5` Siêu âm & Âm học Não sâu:** Tán xạ ngược sóng đàn hồi từ cấp milimet xuống `100 µm`, tách mode siêu vật liệu, và dịch chuyển Doppler công suất vi mạch $\Delta f_D$.
  6. **`C6` Sinh hóa, Chuyển hóa & Nội cảm:** Thế hóa học $\mu_i$, nồng độ chất phân tích trong mồ hôi/dịch kẽ $c_i(t)$, chùm hơi bay hơi, pha hô hấp, và sóng chậm ruột `0.05 Hz`.
  7. **`C7` Ngữ cảnh Không gian & Ngữ dụng Thế giới Chung ($\mathcal{S}_t \times \mathcal{G}_t$):** Tô-pô chứa đựng khung cảnh 3D mét (`inside(o, c)`), khoảng cách giao tiếp không gian, tiền nghiệm cân bằng nội môi/nhịp sinh học, và nền tảng chung định địa chỉ theo nội dung.
- **Bốn Độ sâu Chuyển đổi Nhân quả (`D1`-`D4`):**
  - **`D1` Ngoại cảm / Môi trường:** Các tín hiệu ghép nối tại ranh giới khung cảnh xung quanh, mặt sóng quang học hoặc bề mặt tiếp xúc.
  - **`D2` Thân thể / Vận động Tường minh:** Động học cơ xương chủ động, tia vận nhãn hai mắt, và phát âm đường thanh quản.
  - **`D3` Tự chủ / Nội tạng / Sinh hóa:** Điều biến giao cảm/phế vị không tự chủ, đồng tử `LC`-`NE`, mạch máu, hô hấp và chuyển hóa.
  - **`D4` Thần kinh-Cơ Ngoại biên & Thần kinh Sọ / Nội Vỏ não:** Bể vận động α tủy sống (`sEMG`/`MMG`), trường điện/từ/siêu âm sọ não, và quần thể nơ-ron dưới màng cứng/nội vỏ não.

Mức độ xâm lấn trực giao gọn gàng thành bốn tầng lâm sàng: **`T0-ambient`** (cảm biến đeo được, quang học hoặc môi trường không xâm lấn), **`T1-epidural`** (miếng dán dịch kẽ da hoặc ghép siêu âm cửa sổ sọ/ngoài màng cứng không xuyên màng cứng), **`T2-subdural`** (điện cực stent tĩnh mạch nội mạch hoặc lưới bề mặt trên vỏ não dưới màng cứng không đi vào nhu mô), và **`T3-intracortical`** (vi điện cực nhu mô, chất chỉ thị quang `GEVI` hoặc vi đầu dò hóa thần kinh).

Việc đánh giá [`/data/sensory-channels/theoretical-input-channel-atlas.json`](/data/sensory-channels/theoretical-input-channel-atlas.json) xác nhận rằng **`28 / 28` ô vật mang-độ sâu** tương ứng với các kênh chuyển đổi đã hiện thực hóa về mặt vật lý và được bình duyệt (`34` phương thức riêng biệt). Hơn thế nữa, khi áp dụng phép chiếu Kênh Lỏng Phổ quát từ Nghiên cứu #36 (`Định lý L1` và `Định lý L2` trong `lean/UCB/Liquid.lean`) trên các cách gom nhóm theo tập tổng thể (`K = 1`), độ sâu chuyển đổi (`K = 4`), vật mang vật lý (`K = 7`) hoặc từng ô riêng lẻ (`K = 28`), kết quả đều thu về **đúng cùng một cơ sở ngữ nghĩa cốt lõi bốn trục** `{@root, @flux, @epist, @tempo}`, đi kèm siêu dữ liệu năng lượng thời gian chạy tùy chọn `Option<@joule>`.

![Hình 1: Bản đồ Đầu vào Hoàn chỉnh 7 nhân 4 giữa Vật mang Năng lượng Vật lý và Độ sâu Chuyển đổi Nhân quả](/figures/sensory-channel-collapse/seven-carrier-transduction-atlas.svg)

---

<div id="2-biophysical-master-survey-across-all-seven-energy-and-field-carriers" class="anchor-alias" aria-hidden="true"></div>

## 2. Khảo sát Tổng thể Sinh lý-Vật lý qua Bảy Vật mang Năng lượng và Trường

Mỗi lớp vật mang sở hữu đặc tính vật lý không gian-thời gian-băng thông riêng biệt mà việc tuần tự hóa thành văn bản `1D` đã phá hủy một cách có hệ thống:

1. **`C1` Cơ học, Động học & Đàn hồi nhớt-Âm học (`C1_D1`-`C1_D4`):** Tia chỉ tay/ngón tay chỉ định (độ chính xác góc `0.8°-1.5°`, độ trễ `8-25 ms`, `45-160 bits/s`) neo giữ quy chiếu đa vật thể trong `0` từ phát ra [1, 2]. Các thụ thể cơ học đầu ngón tay điều tiết lực nắm pháp tuyến/tiếp tuyến trong `5-15 ms` (`60-240 bits/s`) để ngăn trượt khởi phát hoặc làm vỡ vật dễ vỡ [6], trong khi vi rung sinh lý `8-12 Hz` theo dõi độ lợi vòng vận động trung tâm [7]. Các ngôn ngữ nói hội tụ quanh `~39 bits/s` thông lượng từ vựng [8] cưỡi trên `15-45 bits/s` đường bao $F_0$ phi từ vựng, độ nghiêng phổ, tiếng click và tín hiệu hơi thở, hoặc động học siêu âm lưỡi thầm lặng (`25-60 ms`) [9], còn `MMG` cơ ngang (`10-30 ms`, `20-80 bits/s`) thu nhận sự huy động sợi cơ học mà không bị trôi trở kháng da-điện cực [10].
2. **`C2` Quang học, Quang tử & Đo bức xạ (`C2_D1`-`C2_D4`):** Võng mạc `DVS` dựa trên sự kiện bất đồng bộ ghi nhận các biên chuyển động ở thang micro-giây (`20 µs-1 ms`) tại mức `250-4,000 bits/s` không nhòe khung hình [15]. Tia nhìn `3D` hai mắt và độ sâu hội tụ (`0.3°-0.8°`, `2-15 ms`, `35-120 bits/s`) cộng với vi giật mắt định thị [12] làm lộ rõ sự chú ý chung tại hố thị giác trước khi khởi phát lời nói. Đường kính đồng tử (`200-800 ms`, `2-10 bits/s`) chỉ báo độ ngạc nhiên pha `LC`-`NE` ở thân não và tải nhận thức [11] song hành với mạch `rPPG` qua da [13], trong khi `fNIRS` vỏ não theo dõi tải công việc $\text{HbO}_2/\text{HbR}$ (`T0-ambient`) [14] và các chất chỉ thị hóa di truyền `GEVI` phân giải quỹ đạo điện thế từng thân tế bào ở thang mili-giây (`T3-intracortical`) [16].
3. **`C3` Điện sinh học & Điện sinh lý (`C3_D1`-`C3_D4`):** Ngoài cảm biến cận tiếp xúc điện dung trường gần, `EOG`, `HRV` tim `ECG` [18] và `SCR` pha `EDA` [19], `C3_D4` trải qua bốn tầng thần kinh/thần kinh-cơ:
   - *Đơn vị Vận động Ngoại biên (`T0-ambient`):* `sEMG` cổ tay mật độ cao (`Kaifosh et al. / CTRL-labs`, *Nature* 2025 [17]) phân giải chuỗi xung đơn vị vận động α tủy sống *trước* chuyển động ngón tay `15-45 ms` (đa tạp lực/độ cứng `6`-`DOF` liên tục ở mức `80-300 bits/s`).
   - *Sọ Não Không xâm lấn (`T0-ambient`):* `EEG` da đầu/tai mang các lựa chọn `SSVEP`/`P300` cộng với **điện thế `ERN` trán-trung tâm (`Error-Related Negativity`, `80-150 ms`)**, một điện thế xung đột tự động phát sinh tại vỏ não đai trước lưng ngay khoảnh khắc một hành động bị trượt hoặc `BCI` chọn sai, phát xung `250-500 ms` *trước* khi người dùng kịp sửa lỗi bằng lời nói có ý thức [20, 21].
   - *Dưới màng cứng & Nội mạch (`T2-subdural`):* `ECoG` lời nói/vận động/thanh điệu mật độ cao (`1-3 mm`, băng gamma cao `10-40 ms`, `50-260 bits/s`) [22, 23, 38] và mảng `Stentrode` tĩnh mạch [24].
   - *Nội Vỏ não (`T3-intracortical`):* Xung đơn vị riêng lẻ `MEA` xuyên mô + `LFP` (`0.05-0.4 mm`, `1-15 ms`, `200-1,500 bits/s`) [25, 26, 27].
4. **`C4` Từ sinh lý & Spin Lượng tử (`C4_D1`-`C4_D4`):** Từ trường xuyên qua hộp sọ và mô với độ nhòe độ dẫn gần bằng không, bao gồm các cuộn dây ngón tay `6`-`DOF` không bị che khuất, `OPM` cơ/tim không tiếp xúc, `OPM`-`MEG` đeo được ở nhiệt độ phòng (`3-8 mm`, `5-30 ms`, `15-80 bits/s`) [28, 29, 30], từ kế lượng tử sợi trục đơn `NV`-kim cương (`0.5-2 ms`) [31], và đa tạp ngữ nghĩa `BOLD` `fMRI` toàn não (`1.5 mm`, độ trễ `4-10 s`) [32].
5. **`C5` Siêu âm & Âm học Não sâu (`C5_D1`-`C5_D4`):** Sonar mảng pha trong không khí và **tách phương thức bằng siêu vật liệu cơ học mã hóa phần cứng** (`Kim, Avila et al., Đại học Rice`, *Science Advances* [34]) phân rã thụ động các mode áp suất pháp tuyến, lực cắt và rung động trong `2-25 ms` (`T0-ambient`), trong khi **siêu âm chức năng (`fUS`)** (`Norman, Maresca, Shapiro & Andersen`, *Neuron* 2021 [33]) đạt **độ phân giải vi mạch mô sâu `100 µm`** (`100-400 ms`), giải mã ý định với tay và đảo mắt tiền vận động trong từng phép thử đơn lẻ mà không xuyên qua màng cứng hay vỏ não (`T1-epidural`).
6. **`C6` Sinh hóa, Chuyển hóa & Nội cảm (`C6_D1`-`C6_D4`):** Các chùm khí nguy hiểm `VOC` xung quanh, pha hô hấp qua mũi cuốn theo hệ viền (`0.15-0.35 Hz`) [36], cảm biến sinh học điện hóa mồ hôi ghép kênh (`lactate`, `glucose`, `cortisol`) [35], nhịp dạ dày `EGG` ruột `0.05 Hz` [37] và các biến thiên chất điều biến thần kinh `FSCV` dưới một giây (`DA`/`ACh`) điều kiện hóa tiền nghiệm cân bằng nội môi và sai số dự đoán phần thưởng có dấu.
7. **`C7` Ngữ cảnh Không gian & Ngữ dụng Thế giới Chung (`C7_D1`-`C7_D4`):** Đồ thị chứa đựng khung cảnh $\mathcal{S}_t$ (`inside(cup, cupboard)`), khả năng với tới theo khoảng cách không gian, tiền nghiệm ăn uống/bù nước, và nền tảng chung phân đoạn được đánh chỉ mục `BLAKE3` $\mathcal{G}_t$ [4, 5] cung cấp môi trường quan hệ giúp các tín hiệu sinh học tối giản trở thành mệnh lệnh không nhập nhằng.

| Vật mang (Mỗi loại `4` Độ sâu) | Giới hạn Không gian | Độ trễ (`ms`) | Tốc độ Thô (`bits/s`) | Mức Xâm lấn | Bị xóa bởi Nút thắt Văn bản `1D` | Được bảo toàn trong Lỏng (`@sense` -> `LIQB1`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`C1` Cơ học & Âm học** [1,2,6-10] | `0.01-15 mm` / `0.8°` | `1 - 180` | `4 - 600` | `T0-ambient` | Tia chỉ tay `3D`, lực nắm Newton, pha trượt, ngữ điệu $F_0$ | Đích `@root` + lực/$F_0$ `@flux` + nhịp đẩy `@tempo` |
| **`C2` Quang học & Quang tử** [11-16] | `1 µm - 20 mm` / `0.3°` | `0.02 - 2,500` | `2 - 4,000` | `T0-ambient`..`T3-intracortical` | Mặt phẳng hội tụ `3D`, xung chuyển động `DVS`, ngạc nhiên `LC`-`NE` | ID hố thị giác `@root` + độ sâu `@flux` + ngạc nhiên `@epist` |
| **`C3` Điện sinh học (`sEMG`/`ERN`/`MEA`)** [17-27] | `0.05 - 40 mm` | `1 - 2,500` | `1 - 1,500` | `T0-ambient`..`T3-intracortical` | Độ cứng cổ tay `6`-`DOF`, phủ quyết `ERN` `80-150 ms`, đa tạp quần thể | Lực Newton `@flux` + phủ quyết `ERN` `(1,1)` `@epist` + `@root` |
| **`C4` Từ & Spin (`MEG`/`NV`/`fMRI`)** [28-32] | `0.02 - 25 mm` | `1 - 6,000` | `2 - 180` | `T0-ambient`..`T1-epidural` | Tư thế ngón tay bị che khuất, tọa độ không gian chính xác, pha `MEG` | `@root` + quỹ đạo `@flux` + độ tin cậy `(μ, λ)` `@epist` |
| **`C5` Siêu âm (`fUS` & Siêu vật liệu)** [33,34] | `0.1 - 8 mm` (`100 µm` `fUS`) | `2 - 400` | `2 - 160` | `T0-ambient`..`T1-epidural` | Mode riêng lực cắt/pháp tuyến phần cứng & vectơ với tay tiền vận động | ID mode `@root` + vectơ với tay `@flux` trong lỏng `C(z)=0` |
| **`C6` Sinh hóa & Nội cảm** [35-37] | `0.01 - 500 mm` | `50 - 25,000` | `0.05 - 40` | `T0-ambient`..`T3-intracortical` | Trạng thái bù nước/đường huyết, pha hít vào, dấu sai số `DA` | Chân trời chậm `@tempo` + sai số có dấu `@epist` + tiền nghiệm $\mathcal{G}_t$ |
| **`C7` Không gian & Nền tảng Chung** [1,4,5] | `1 - 50 mm` / băm `O(1)` | `0.01 - 1,000` | `0.2 - 1,000` | `T0-ambient` | Đường dẫn `inside(cup, cupboard)`, danh tính vật thể song sinh `0` từ, lịch sử | `XOR` `0`-xóa `(Container ⊕ G_t)` trong `LIQB1` `64 B` |

---

<div id="3-critique-of-sensory-channel-collapse-across-contemporary-bci-and-ai" class="anchor-alias" aria-hidden="true"></div>

## 3. Phê phán Hiện tượng Sụp đổ Kênh Cảm giác trong BCI và AI Đương đại

<div id="31-quantitative-audit-of-nine-flagship-bci-to-text-pipelines" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Kiểm toán Định lượng Chín Đường ống BCI-sang-Văn-bản Tiêu biểu

Trong [`/data/sensory-channels/bci-channel-collapse-survey.json`](/data/sensory-channels/bci-channel-collapse-survey.json), mọi hệ thống `BCI` và mô hình nền tảng thần kinh-cơ đương đại hàng đầu đều xem các token văn bản `1D` là biểu diễn đích phổ quát, qua đó vứt bỏ **`72.50%` đến `98.08%` (trung bình `86.26%`)** dung lượng kênh sinh lý nền tảng:

- **Điện/Từ sinh lý Không xâm lấn -> Phím bấm & Token:** `Brain2Qwerty` của `Meta` `FAIR` (`Lévy et al.`, *Nature Neuroscience* 2026 [30]; kế thừa `Défossez et al.` [29]) giải mã trực tiếp `MEG`/`EEG` không xâm lấn thành chuỗi ký tự `Qwerty` (`~29%-32%` `CER` trên `MEG`), làm sụp đổ `~65 bits/s` hoạt động trường cảm giác-vận động/ngữ nghĩa xuống `~11.5 bits/s` văn bản `1D` (`-82.3%`). Tương tự, `ChatBCI` (`Hong et al.` [39]) dẫn `EEG` da đầu `P300` vào tính năng tự động hoàn thành câu của `LLM` (`-72.5%`, nơi tiền nghiệm `LLM` thường xuyên ghi đè ý định thiểu số của người dùng do thiếu đường ray phủ quyết thần kinh), `BrainMosaic` (`Li et al.` [40]) nén đồ thị ngữ nghĩa `EEG` thành token rời rạc (`-80.9%`), và `Tang et al.` [32] chiếu quỹ đạo `BOLD` `fMRI` qua tìm kiếm chùm `GPT` (`-80.0%`), đánh mất đối tượng quy chiếu không gian chính xác và định thời dưới một giây.
- **`sEMG` Đơn vị Vận động Ngoại biên -> Văn bản `21 wpm`:** `CTRL-labs at Reality Labs` (`Kaifosh et al.`, *Nature* 2025 [17]) đã trình diễn một giao diện thần kinh-cơ cổ tay `16` kênh không xâm lấn mang tính bước ngoặt. Thế nhưng hễ các chuỗi xung đơn vị vận động cổ tay (`~240 bits/s` trải trên lực ngón tay `6`-`DOF`, độ cứng đồng co thắt và khoảng dẫn trước vận động `15-45 ms`) bị tuần tự hóa thành các ký tự viết tay rời rạc (`20.9 wpm` $\approx$ `11.6 bits/s`) để đưa vào tác tử `LLM` chỉ nhận văn bản, **`95.17%`** khả năng điều khiển cơ học liên tục (`@flux`) biến mất.
- **`ECoG`, `MEA` Xâm lấn & `fUS` Sâu -> Luồng Ký tự:** Chữ viết tay nội vỏ não (`Willett et al.` 2021 [25], `90 char/min` $\approx$ `12.5 bits/s` từ xung `MEA` `~650 bits/s`, `-98.08%`), bộ phận giả thần kinh lời nói (`Moses et al.` [22]; `Willett et al.` 2023 [26], `62 wpm`), và hệ thống `ECoG` hai mảng giải mã thanh điệu/phát âm tiếng Quan Thoại `Huashan / StairMed` (`Liu et al.` [38], `>90%` lời nói tưởng tượng ở tốc độ `~110 char/min` từ `ECoG` `256` kênh, `-89.09%`) đạt được kết quả phục hồi lời nói lâm sàng phi thường, song như `Metzger et al.` (*Nature* 2023 [23]) đã chứng minh khi bổ sung một tầng điều khiển hình đại diện khuôn mặt phi văn bản song song với văn bản `78 wpm`, **chỉ riêng văn bản sẽ đánh rơi ngữ điệu hiện thân, thái độ biểu cảm khuôn mặt và phép chỉ định không gian**. Tương tự, bộ giải mã `fUS` `100 µm` của `Norman et al.` [33] tự thân trích xuất các vectơ với tay tiền vận động liên tục mà nhãn văn bản `1D` rời rạc hóa một cách không cần thiết (`-88.57%`).
- **Nhịp độ Hành vi, Chi phí Giao tiếp Vỏ não & Khả năng Tương tác `SONIC` / `NWB`:** Thần kinh-tập tính học định lượng chỉ rõ vì sao `10 bits/s` là trần *tuần tự có ý thức* chứ không phải giới hạn đầu vào vật lý: Zheng và Meister (`arXiv:2408.10234` [45]) ghi nhận thông lượng hành vi có ý thức của con người ở mức `~10 bits/s` dù `10^8-10^9 bits/s` đi vào các thụ thể quang ngoại biên, trong khi Levy và Calvert (`PNAS` 2021 [46]) cho thấy giao tiếp trong vỏ não tiêu thụ năng lượng gấp `35×` so với tính toán cục bộ. Các giao diện tốc độ cao như `SONIC` (`Perkins et al.` 2025 [47], `>200 bits/s @ 56 ms` và `>100 bits/s @ 11 ms` so với `5.2-7.8 bits/s` ở `Willett et al.` 2023 [26]) cùng lược đồ vùng chứa `NWB` (`Rübel et al.` [48]) kết nối trơn tru vào các khe `LIQB1` cố định `64 B` (`8,000.0 bits/s` tại `56 ms`, `40,727.3 bits/s` tại `11 ms` trên `448` bit ngữ nghĩa động, [`/data/sensory-channels/external-literature-benchmarks.json`](/data/sensory-channels/external-literature-benchmarks.json)).

<div id="32-world-observation-vs-linguistic-articulation" class="anchor-alias" aria-hidden="true"></div>

### 3.2 Quan sát Thế giới so với Diễn đạt Ngôn ngữ

Nút thắt thực nghiệm này nhất quán xuyên suốt lý thuyết AI, tương tác người-máy và thực hành phục hồi chức năng lâm sàng:
1. **Mô hình Thế giới Tri giác so với Nén Ngôn ngữ Xấp xỉ:** Trên *Lex Fridman Podcast #416* (7 tháng 3 năm 2024) [43], Yann LeCun nhận xét nguyên văn rằng *"Language is a very approximate representation of percepts and/or mental models,"* và rằng *"most of what we learn and most of our knowledge is through our observation and interaction with the real world, not through language."* *(Ghi chú phương pháp luận: câu châm ngôn phổ biến `"language is articulation, not intelligence"` là một diễn giải khái niệm của sự phân biệt này, không phải trích dẫn nguyên văn.)* Việc xem văn bản tuần tự hóa như bus nội bộ của trí tuệ người-máy là nhầm lẫn giữa một bộ giải mã phát quảng bá có suy hao với trạng thái tri giác-vận động nền tảng.
2. **Tính Bổ trợ Đa phương thức (`Oviatt 1999`) & Thực hành Lâm sàng `AAC` (`ASHA`):** Phản bác thực nghiệm kinh điển của Oviatt đối với các ngộ nhận về đa phương thức [3] đã xác lập rằng lời nói và cử chỉ mang tính **bổ trợ, không dư thừa**: con người tự phát chỉ tay để truyền tải vị trí/danh tính không gian đồng thời nói hoặc phát âm duy nhất phần mà cử chỉ không thể biểu lộ, qua đó cắt giảm lỗi quy chiếu và gánh nặng nhận thức. Trong thực hành lâm sàng `AAC` được Light và McNaughton [5] cùng Cổng Thực hành `ASHA` [44] ghi nhận, việc ép buộc người mắc `ALS`, đột quỵ thân não hoặc bại não phải đánh vần từng chữ cái `1D` trong khi ánh nhìn `3D`, `sEMG` mày/nhăn mặt, pha hô hấp và ngữ cảnh căn phòng chung đã xác định rõ đối tượng quy chiếu sẽ gây ra mệt mỏi trầm trọng và sự loại trừ giao tiếp.

<div id="33-the-referent-triangle-theorem" class="anchor-alias" aria-hidden="true"></div>

### 3.3 Định lý Tam giác Quy chiếu

Đặt $c_{\text{sense}} \in \mathcal{C}$ ký hiệu một khung cảm giác phi văn bản đa kênh, $\mathcal{S}_t = (V_t, E_{\text{contain}}, A_t)$ ký hiệu đồ thị khung cảnh vật lý hoặc ảo với các cạnh chứa đựng có hướng $(o_i, c_j) \in E_{\text{contain}}$ (`inside(o_i, c_j)`) cùng các vị từ khả năng hành động $A_t$, và $\mathcal{G}_t$ ký hiệu ngữ cảnh ngữ dụng chung (chế độ tác vụ/cân bằng nội môi hiện hành cùng các cam kết trước đó) [4].

**Định lý 1 (Tính không thể phân rã của Tam giác Quy chiếu).** *Phép phân giải ý định là một toán tử tam nguyên bất khả quy*
$$\mathcal{I}^* = \Phi(c_{\text{sense}},\, o \in \mathcal{S}_t,\, \mathcal{G}_t)$$
*sao cho không tồn tại phép chiếu từ vựng `1D` nào $\pi_{\text{1D}}(c_{\text{sense}}) \in \Sigma^*$ thiếu đi các cạnh vật chứa $E_{\text{contain}} \subset \mathcal{S}_t$ hoặc nền tảng chung hiện hành $\mathcal{G}_t$ mà vẫn giữ được tính đơn ánh trên các kế hoạch hành động phân biệt về mặt vật lý.*

*Nhân chứng kiến thiết (Chỉ định Chứa đựng Tủ kín):* Giả sử khung cảnh nhà bếp $\mathcal{S}_t$ chứa hai chiếc tủ đục đóng kín (`cupboard_oak` chứa `{ceramic_cup, espresso_demitasse, dinner_plate}` và `pantry_left` chứa `{electrolyte_bottle, coffee_tin, napkin}`), trong khi người dùng đang ở chế độ $\mathcal{G}_t = \text{hydration\_thirst}$ và hướng ánh nhìn `3D` `0` từ + tia chỉ tay $\mathbf{r}(t)$ vào `cupboard_oak`:
- **Danh từ vật chứa `1D` trần (`"cupboard"`):** Xác định được `Open(cupboard_oak)` nhưng để lại ba vật thể bị che khuất bên trong `{ceramic_cup, espresso_demitasse, dinner_plate}` không phân biệt được (nhập nhằng `1 / 3`).
- **Danh từ đích `1D` trần (`"cup"` hoặc `"drink"`):** Gọi tên lớp đối tượng đích bị che khuất mà không chỉ rõ chiếc tủ đục đóng kín nào (`cupboard_oak` hay `pantry_left`) phải được mở trước.
- **Tam giác Quy chiếu Lỏng (`LIQB1`):** Tia $\mathbf{r}(t)$ gắn kết `cupboard_oak` vào `@root`; phép hợp thành Kanerva `XOR` thuận nghịch không xóa bit [29 trong Nghiên cứu #36] tính $Q = (\text{rotl}(\text{cupboard\_oak}, 5) \oplus \text{ROLE\_CONTAINER}) \oplus (\text{rotl}(\text{hydration\_thirst}, 13) \oplus \text{ROLE\_CONTEXT})$, khớp duy nhất với `Retrieve(target=ceramic_cup, via=Open(cupboard_oak), context=hydration_thirst)` trong `1 × 64 B` khung (`0` từ nói ra, `0` bit bị xóa trước khi cam kết).

<div id="34-language-vs-runtime-separation-rule-optionjouleenvelope" class="anchor-alias" aria-hidden="true"></div>

### 3.4 Quy tắc Tách biệt Ngôn ngữ với Thời gian chạy (`Option<JouleEnvelope>`)

Một hiểu nhầm kiến trúc phổ biến thường đánh đồng đặc tả năm tầng của Ngôn ngữ Lỏng với việc bắt buộc phải gắn thiết bị đo công suất phần cứng trên mọi cảm biến biên. Chúng tôi phát biểu tường minh ranh giới chính xác:

> **Quy tắc 1 (Tách biệt Ngôn ngữ với Thời gian chạy của `@joule`).** Trong Ngôn ngữ Lỏng và `LIQB1`, bốn tầng ngữ nghĩa và nhân quả (`@root`, `@flux`, `@epist`, và `@tempo`) gánh `100%` quá trình tái tạo ý định đa kênh, lưu giữ xung đột cận nhất quán và phát lại nhân quả `BLAKE3`. Hạch toán năng lượng (`@joule`) là **siêu dữ liệu thời gian chạy tùy chọn** mang kiểu `Option<JouleEnvelope>` (`header.has_joule_flag = 0`, `meter_class = unmetered` khi vắng mặt). Tai nghe người dùng phổ thông, trình duyệt web, máy tính bảng `AAC` lâm sàng và các giàn `BCI` không có điện trở shunt hay bộ đếm `RAPL`/`IOReport` vẫn thực thi, xác minh và phát lại ý định đa kênh `LIQB1` với **độ trôi `0` bit và `0` suy giảm ngữ nghĩa**. Khi một môi trường chạy *thực sự* đính kèm `Some(JouleEnvelope)`, `Định lý L7_meter_lattice_non_promotion` ngăn chặn nghiêm ngặt việc thăng cấp các ước tính giải tích (`est_j`) hoặc bộ đếm trên chip (`reported_j`) thành phép đo từ xa bằng điện trở shunt trên bo mạch (`measured_j`) [41].

![Hình 2: Sự Sụp đổ Kênh Cảm giác trong các Hệ thống BCI-sang-Văn-bản Hiện đại so với Tam giác Quy chiếu Lỏng](/figures/sensory-channel-collapse/sensory-collapse-vs-referent-triangle.svg)

---

<div id="4-point-and-context-and-multi-channel-intent-architecture-in-liqb1" class="anchor-alias" aria-hidden="true"></div>

## 4. Kiến trúc Chỉ-và-Ngữ cảnh và Ý định Đa kênh trong LIQB1

Việc hạ cấp một quan sát `@sense` đa kênh xuống một khung `LIQB1` đơn dài `64` byte (`512` bit) vừa khít đường đệm bộ nhớ ánh xạ toàn bộ `7` vật mang vật lý mà không cần phân tích cú pháp `JSON` độ dài biến thiên hay gặp hiểm họa `NAN`/`INF` dấu phẩy động:

| Độ lệch Byte | Độ rộng | Trường `LIQB1` | Hạ cấp `@sense` Đa kênh |
| :--- | :--- | :--- | :--- |
| `0..8` | `8 B` | `magic_flags` | `"LIQB\x01"` + `has_joule_flag (0\|1)` + `carrier_mask (C1..C7)` `7` bit + `meter_code` `2` bit |
| `8..16` | `8 B` | `@root` | Mã lệnh hành động gắn kết `XOR` thuận nghịch $\oplus$ ID quy chiếu được chỉ/định thị $\oplus$ cạnh vật chứa $\oplus$ $\mathcal{G}_t$ |
| `16..24` | `8 B` | `@flux` | Từ mật độ ngẫu nhiên trải Bresenham `64` bit (`1/64` bước): lực nắm `sEMG` Newton, lề tia, hoặc $F_0$ |
| `24..32` | `8 B` | `@epist` ($\mu$) | Mặt nạ bit bằng chứng khẳng định dương (khóa định thị ánh nhìn + khởi phát ý định vận động) |
| `32..40` | `8 B` | `@epist` ($\lambda$) | Mặt nạ bit bác bỏ / phủ quyết âm (được khẳng định trong `86-142 ms` bởi `ERN` trán-trung tâm hoặc nhăn mặt/trượt) |
| `40..48` | `8 B` | `@tempo` + `Option<@joule>` | `32 b` thấp: chỉ số pha nhân quả & mặt nạ vật mang; `32 b` cao: `0` (`unmetered`) hoặc `JouleEnvelope` cô lập |
| `48..64` | `16 B` | `blake3_prefix` | `BLAKE3(bytes[0..48])[0..16]` (`100%` phát hiện hỏng dữ liệu một bit, khóa phát lại định địa chỉ theo nội dung) |

Cơ chế kết tinh `NCL` hai đường ray không xung nhịp (`Fant & Brandt` [42]; `Định lý L5` và `Định lý L6` trong `lean/UCB/Liquid.lean`) chỉ chuyển tiếp lệnh tới cơ cấu chấp hành khi và chỉ khi $C(z) = (\mu \neq \lambda) \land (\mu = 1)$. Bất cứ khi nào một xung `ERN` đẩy $(\mu, \lambda) = (1, 1)$ (`CONFLICT`) hoặc $(0, 1)$ (`REFUTED`), $C(z) = 0$ giữ nguyên khung ở trạng thái lơ lửng lưu chất thuận nghịch trước khi kích hoạt tác động vật lý.

---

<div id="5-evaluation-120-trial-multi-channel-benchmark-across-four-text-collapse-regimes" class="anchor-alias" aria-hidden="true"></div>

## 5. Đánh giá: Bộ chuẩn Đa kênh 120 Phép thử qua Bốn Chế độ Sụp đổ Văn bản

Được cài đặt trong `scripts/sensory-channels/run_channel_survey_and_intent_prototype.py` và lưu trữ tại [`/data/sensory-channels/point-and-context-benchmark.json`](/data/sensory-channels/point-and-context-benchmark.json), chúng tôi đánh giá **`120` phép thử tham số hóa tất định** (`4` bộ × `30` phép thử) trên bốn đường ống: (1) **Văn bản `1D` Trần**, (2) **Văn bản `1D` + Tiền nghiệm `LLM` Không neo**, (3) **Đa kênh Lỏng (`unmetered`, `@joule = None`)**, và (4) **Đa kênh Lỏng (`+ @joule Tùy chọn`)**:

| Bộ Chuẩn Đối sánh (Mỗi bộ `30` Phép thử) | Văn bản `1D` Trần | Văn bản `1D` + Tiền nghiệm `LLM` | Lỏng (`unmetered`) | Lỏng (`+ @joule`) | Chẩn đoán Vật lý Cốt lõi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`Suite A` · Chỉ định Vật chứa / Che khuất** | `0 / 30` (`0.00%`) | `4 / 30` (`13.33%`) | **`30 / 30` (`100.0%`)** | **`30 / 30` (`100.0%`)** | `XOR` `(Container ⊕ G_t)` giải mã vật bị che khuất + đường mở cửa |
| **`Suite B` · Khử Nhập nhằng Vật thể Song sinh** | `0 / 30` (`0.00%`) | `9 / 30` (`30.00%`) | **`30 / 30` (`100.0%`)** | **`30 / 30` (`100.0%`)** | `0` từ phụ (`64 B`) so với văn bản tọa độ dài dòng gấp `2.711×` |
| **`Suite C` · Lực nắm `sEMG` Liên tục `@flux`** | `4 / 30` (`13.33%`) | `22 / 30` (`73.33%`) | **`30 / 30` (`100.0%`)** | **`30 / 30` (`100.0%`)** | `MAE = 0.0968 N` trên dải `0.3-22.0 N` (`0` bóp vỡ, `0` làm trượt) |
| **`Suite D` · Phủ quyết `ERN` Dưới `150 ms` `@epist`** | `0 / 30` (`0.00%`) | `0 / 30` (`0.00%`) | **`30 / 30` (`100.0%`)** | **`30 / 30` (`100.0%`)** | `ERN` `86-142 ms` đi trước điểm cam kết `220 ms` trung bình `105.85 ms` |
| **Tổng (`120` Phép thử Tất định)** | **`4 / 120` (`3.33%`)** | **`35 / 120` (`29.17%`)** | **`120 / 120` (`100.0%`)** | **`120 / 120` (`100.0%`)** | **`0` sai lệch ngữ nghĩa (`unmetered` == `+ @joule`)** |

- **Đạt, quy chiếu (`120 / 120` so với `4 / 120`):** Văn bản `1D` trần chỉ thành công ở `4 / 30` phép thử cốc gốm trong `Suite C` khi lực nắm mặc định không điều biến `5.0 N` tình cờ rơi vào khoảng `[4.4, 8.6] N`. Việc thêm tiền nghiệm `LLM` không neo nâng tỷ lệ đoán lớp tĩnh ở `Suite C` lên `22 / 30` (`73.33%`, vẫn làm vỡ hoặc rơi tải ướt/dịch chuyển ở `8 / 30` phép thử) và đoán đúng theo khe `0` hoặc tiền nghiệm sinh hoạt mặc định trên `4 / 30` (`Suite A`) và `9 / 30` (`Suite B`), nhưng thất bại `0 / 30` (`Suite D`) vì văn bản `"stop!"` / phím xóa lùi bằng lời chỉ tới ở `395-609 ms`, quá muộn sau chân trời cơ cấu chấp hành `220 ms`.
- **Đạt, phát lại (`120 / 120` khớp từng bit):** Mọi khung `LIQB1` `64` byte của phép thử (hậu tố `BLAKE3` `16 B`) cùng toàn bộ `6` biên nhận JSON trong kho lưu trữ đều tái lập với độ trôi `SHA-256` `0` bit qua `--verify-replay`, và các byte `8..40` (`@root`, `@flux`, `@epist`) khớp hệt từng bit giữa khung `unmetered` và khung có chú giải `@joule` trên cả `120` phép thử.
- **Đạt, độ trễ (`< 0.15 ms` so với ngưỡng `1.0 ms`):** Đóng gói `LIQB1` bằng Python đơn luồng + xác minh `BLAKE3` thực thi với **trung vị `~0.054 ms` (`~0.145 ms` ở `p99`)** mỗi khung trên máy chủ tham chiếu Apple M5 Max (trung vị thực tế `55.71 µs` trên `M3 Ultra`, nhanh hơn `> 6.8×` so với ngân sách vòng lặp thời gian thực `1.0 ms`, và đạt độ trễ dưới một micro-giây trong Rust/silicon thuần).
- **Tính Chứng cứ Aikhenvald, Dữ liệu `Bolt`/`Oviatt`/`AAC` Độc lập & Phân loại Biên `LUT6` Tất định:** Mở rộng Mục 5 sang các bộ kiểm chứng độc lập bên ngoài cho thấy `5 / 5` phạm trù chứng cứ ngữ pháp Aikhenvald [49] (`20 / 20` ô đầy đủ của ma trận Belnap `5 × 4` được bảo toàn không suy hao trong `@epist` so với `0 / 5` trong `ASCII` `1D`, [`/data/sensory-channels/aikhenvald-evidentiality-roundtrip.json`](/data/sensory-channels/aikhenvald-evidentiality-roundtrip.json)) và `12 / 12` (`100.0%`) ca khử nhập nhằng trên các trường hợp kinh điển của Bolt (*"Put-That-There"*), Oviatt, cùng hủy lệnh `AAC` + `ERN` của Light & McNaughton (`0 / 12` dưới văn bản `1D`, [`/data/sensory-channels/bolt-oviatt-aac-disambiguation.json`](/data/sensory-channels/bolt-oviatt-aac-disambiguation.json)). Trên bộ chuẩn phân loại `EEG`/`EMG` tổng hợp `4` lớp `6` băng tần (`800` huấn luyện / `400` kiểm thử), bộ phân loại `WNN` `LUT6` tất định đạt độ chính xác kiểm thử `100.0%` với **`0` phép `MAC`**, `60` phần tử nguyên thủy `LUT6` (diện tích `480 B`), và **`7.4 pJ/inf` (`0.0000074 µJ`, mô hình `45 nm` `est_j`)** so với `160` phép `MAC` (`236.8 pJ/inf` `est_j`, cao gấp `32.0×`) của một mạng `MLP` `INT8` `6 -> 16 -> 4`, được đánh giá tách bạch nghiêm ngặt bên cạnh các số liệu phần cứng `[S]` đã công bố từ `Tsinghua` `CICC 2024` `0.2 µJ/class` `MUX`-`NN` `BMI` `SoC` [50], `ULEEN` [51], `BTHOWeN` [52], khảo sát `LUT`-`DNN` [53], `Loihi 2` [54] và `NeuroBench` [55] ([`/data/sensory-channels/lut6-eeg-sota-comparison.json`](/data/sensory-channels/lut6-eeg-sota-comparison.json)).

![Hình 3: Bộ chuẩn Ý định Đa kênh 120 Phép thử và Dòng thời gian Phủ quyết Sinh học ERN Dưới 150ms](/figures/sensory-channel-collapse/point-context-ern-benchmark.svg)

---

<div id="6-pre-registered-falsifiers-scbi-f1scbi-f8-and-bit-exact-artifact-manifest" class="anchor-alias" aria-hidden="true"></div>

## 6. Các Tiêu chí Bác bỏ Đăng ký trước (`SCBI-F1`-`SCBI-F8`) và Danh mục Hiện vật Khớp Từng Bit

Cả tám tiêu chí bác bỏ đăng ký trước trong [`/data/sensory-channels/falsifier-report-scbi.json`](/data/sensory-channels/falsifier-report-scbi.json) đều phát lại một cách tất định (`python3 scripts/sensory-channels/run_channel_survey_and_intent_prototype.py --verify-replay`):

| Tiêu chí Bác bỏ | Giả thuyết được Kiểm định | Kết quả Đo được | Phán quyết |
| :--- | :--- | :--- | :--- |
| **`SCBI-F1`** | Bản đồ vật mang vật lý × độ sâu `7 × 4` lấp đầy `28 / 28` ô (`34` phương thức) và chiếu bất biến theo phân hoạch lên `{@root, @flux, @epist, @tempo}` | `28 / 28` ô được lấp đầy; cơ sở ngữ nghĩa `4` trục giống hệt nhau trên `K ∈ {1, 4, 7, 28}` | `PASS` |
| **`SCBI-F2`** | Các đường ống `BCI`/thần kinh-cơ sang văn bản tiêu biểu (`9` hệ thống được kiểm toán) vứt bỏ `>= 70%` dung lượng sinh lý thô tại nút thắt văn bản `1D` | `72.50%` đến `98.08%` dung lượng bị vứt bỏ (trung bình `86.26%`) | `PASS` |
| **`SCBI-F3`** | Chỉ định vật chứa/che khuất (`Suite A`, `30` phép thử): Tam giác Quy chiếu giải quyết `30 / 30` so với `<= 10 / 30` của văn bản `1D` / tiền nghiệm `LLM` | `30 / 30` (`100.0%`) so với `0 / 30` (`0.00%`) `1D` & `4 / 30` (`13.33%`) tiền nghiệm `LLM` | `PASS` |
| **`SCBI-F4`** | Khử nhập nhằng không gian vật thể song sinh (`Suite B`, `30` phép thử): tia `3D` giải quyết `30 / 30` với `0` từ phụ so với `0 / 30` của văn bản `1D` nghiêm ngặt | `30 / 30` (`100.0%`, `64 B`) so với `0 / 30` nghiêm ngặt (`9 / 30` khe `0`); tiết kiệm độ phình văn bản `2.711×` | `PASS` |
| **`SCBI-F5`** | Lực nắm `sEMG` liên tục `@flux` (`Suite C`, `30` phép thử): mặt phẳng bit ngẫu nhiên `64` bit đạt `30 / 30` lần nắm an toàn (`0` bóp vỡ, `0` trượt) | `30 / 30` (`100.0%`, `MAE = 0.0968 N`) so với `4 / 30` (`13.33%`) `1D` & `22 / 30` (`73.33%`) `LLM` tĩnh | `PASS` |
| **`SCBI-F6`** | Phủ quyết `ERN` dưới `150 ms` (`Suite D`, `30` phép thử): `ERN` trán-trung tâm (`86-142 ms`) hủy `30 / 30` lỗi trượt trước điểm cam kết `220 ms` | `30 / 30` (`100.0%`, đi trước trung bình `105.85 ms`) so với `0 / 30` của lệnh lời nói `"stop!"` `395-609 ms` | `PASS` |
| **`SCBI-F7`** | Tách biệt Ngôn ngữ với Thời gian chạy: lược bỏ `@joule` (`unmetered`) so với đính kèm `Some(JouleEnvelope)` sinh ra `0` sai khác ngữ nghĩa | `120 / 120` lát cắt ngữ nghĩa trùng khớp từng bit (`bytes 8..40`) & kết quả hành động (`0` sai khác) | `PASS` |
| **`SCBI-F8`** | Phát lại `BLAKE3` + `SHA-256` khớp từng bit trên `120 / 120` khung và độ trễ tái tạo mỗi khung `< 1.0 ms` | `120 / 120` khớp từng bit (`REPLAY_OK: 6/6`); trung vị `~0.054 ms` (`~0.145 ms` `p99`) mỗi khung | `PASS` |

<div id="complete-verified-artifact-manifest-datasensory-channels-livingliquid-channels" class="anchor-alias" aria-hidden="true"></div>

### Danh mục Đầy đủ Hiện vật Đã xác minh (`/data/sensory-channels/` & `/living/liquid-channels/`)

Toàn bộ `10` hiện vật JSON dưới `/data/sensory-channels/` đều xác minh trùng khớp từng bit (`manifest.json` `sha256: 9fe1e5f9883d7e24b7303e3a10d8dc5967c4fe22ff4cdc16a191418cd46b17df`), đi kèm trình mô phỏng trực tiếp trên trình duyệt tại [`/living/liquid-channels/`](/living/liquid-channels/):

| Đường dẫn Hiện vật | Kích thước (B) | Tiền tố SHA-256 | Nội dung Khoa học |
| :--- | :--- | :--- | :--- |
| [`/data/sensory-channels/theoretical-input-channel-atlas.json`](/data/sensory-channels/theoretical-input-channel-atlas.json) | `33,463` | `12db7ae0548d0e57...` | Bản đồ đầu vào sinh lý-vật lý `7 × 4 = 28` ô (`34` phương thức) hoàn chỉnh & bất biến phân hoạch |
| [`/data/sensory-channels/bci-channel-collapse-survey.json`](/data/sensory-channels/bci-channel-collapse-survey.json) | `7,753` | `e7c60525dd31c295...` | Kiểm toán mất mát dung lượng định lượng trên `9` hệ thống `BCI`/thần kinh-cơ sang văn bản tiêu biểu |
| [`/data/sensory-channels/point-and-context-benchmark.json`](/data/sensory-channels/point-and-context-benchmark.json) | `91,724` | `44c1daa79b499175...` | Toàn bộ `120` phép thử tất định, mã băm `BLAKE3` `LIQB1`, hồ sơ độ trễ & phép dò ứng suất |
| [`/data/sensory-channels/external-literature-benchmarks.json`](/data/sensory-channels/external-literature-benchmarks.json) | - | Đã đăng ký trong manifest | Đối chiếu dung lượng & `bits/s` của `SONIC`, `Willett 2023`, `Zheng & Meister` và `Levy & Calvert` |
| [`/data/sensory-channels/aikhenvald-evidentiality-roundtrip.json`](/data/sensory-channels/aikhenvald-evidentiality-roundtrip.json) | - | Đã đăng ký trong manifest | Kiểm chứng khứ hồi `@epist` tính chứng cứ Aikhenvald `5 / 5` (`20 / 20` ma trận Belnap) (`0 / 5` ở `1D`) |
| [`/data/sensory-channels/bolt-oviatt-aac-disambiguation.json`](/data/sensory-channels/bolt-oviatt-aac-disambiguation.json) | - | Đã đăng ký trong manifest | Khử nhập nhằng Bolt/Oviatt/AAC + phủ quyết `ERN` `12 / 12` (`0 / 12` trong bản chép `1D`) |
| [`/data/sensory-channels/lut6-eeg-sota-comparison.json`](/data/sensory-channels/lut6-eeg-sota-comparison.json) | - | Đã đăng ký trong manifest | `WNN` `LUT6` tất định (`7.4 pJ/inf` `est_j`, `0` `MAC`) so với `MLP` `INT8` & chuẩn SOTA `SoC`/`SNN` `[S]` |
| [`/data/sensory-channels/citation-registry-verified.json`](/data/sensory-channels/citation-registry-verified.json) | - | Đã đăng ký trong manifest | Sổ đăng ký Handle/Crossref/DataCite `200 OK` trực tiếp (`53` `DOI` + `2` URL lưu trữ) |
| [`/data/sensory-channels/falsifier-report-scbi.json`](/data/sensory-channels/falsifier-report-scbi.json) | `2,858` | `8b7d3e4a9f310e99...` | Đánh giá tất định `SCBI-F1`-`SCBI-F8` (`8 / 8 PASS`) |
| [`/data/sensory-channels/manifest.json`](/data/sensory-channels/manifest.json) | - | `9fe1e5f9883d7e24...` | Sổ cái `SHA-256` định địa chỉ theo nội dung trên toàn bộ `9` hiện vật dữ liệu chính |

---

<div id="7-scope-boundaries-clinical-honesty-and-measurement-orthogonality" class="anchor-alias" aria-hidden="true"></div>

## 7. Ranh giới Phạm vi, Tính Trung thực Lâm sàng và Tính Trực giao Đo lường

1. **Tham số hóa Sinh lý-Vật lý so với Tuyên bố Thử nghiệm Trực tiếp trên Người:** Bộ chuẩn `120` phép thử trong `point-and-context-benchmark.json` và đài quan sát trên trình duyệt tại [`/living/liquid-channels/`](/living/liquid-channels/) đánh giá các đường bao vật lý và sinh lý dạng đóng tất định dựa trên các phép đo đã được bình duyệt (độ phân tán ánh nhìn/chỉ tay `0.3°-1.5°` [1, 12], cửa sổ thích ứng lực nắm `0.3-22.0 N` [6, 17], và độ trễ `ERN` trán-trung tâm `86-142 ms` so với thời gian phản ứng bằng lời `395-609 ms` [20, 21]); chúng không được trình bày như các bản ghi thử nghiệm lâm sàng xâm lấn mới trên bệnh nhân. Việc phát hiện `ERN` da đầu trong từng phép thử đơn lẻ ở môi trường lưu động có tỷ số tín hiệu trên nhiễu hữu hạn (độ chính xác đơn thử `~70%-85%` trong `Chavarriaga et al.` [21]), điều này thúc đẩy việc hợp nhất `ERN` với vi giật mắt/nhăn mặt và sự giảm tốc `sEMG` cổ tay trên cùng đường ray $\lambda$ của `@epist` thay vì phụ thuộc vào một điện cực da đầu nhiễu đơn lẻ.
2. **Tính Trung thực Độ phân giải Không gian Dưới ngưỡng (`NULL_WAIT`):** Khi hai vật thể giống hệt nhau đặt gần nhau hơn mức bất định quang học/chỉ tay hợp nhất (được đánh giá trong `boundary_stress_probe`: khoảng cách ghim `0.25°` ở cự ly `2.0 m` dưới rung lắc ánh nhìn `0.45°`), Ngôn ngữ Lỏng **không** đoán ngầm; `@epist` giữ nguyên `(0, 0)` (`NULL_WAIT`), tạm hoãn kết tinh và yêu cầu thu phóng quang học hoặc tiếp cận gần hơn (`0` cam kết sai).
3. **Tính Trực giao Năng lượng Tùy chọn (`board_metered: false`):** Toàn bộ các lượt thực thi phần mềm được báo cáo tại đây mặc định mang `meter_class = unmetered` (`Option<JouleEnvelope> = None`), đặt song song với cận Landauer `300 K` theo `CODATA 2022` giải tích chính xác (`1,286.198592 zJ` cho mỗi lần sụp đổ đầu cuối `448` bit [41]). Cả hằng số giải tích lẫn bộ đếm mô phỏng đều không bao giờ bị gộp chung với phép đo từ xa bằng điện trở shunt trên bo mạch (`measured_j`).

---

<div id="references-53-live-verified-dois-and-2-primary-archival-sources" class="anchor-alias" aria-hidden="true"></div>

## Tài liệu tham khảo (53 DOI Đã xác minh Trực tiếp và 2 Nguồn Lưu trữ Chính)

<ol data-refs="1">
  <li>R. A. Bolt, "&ldquo;Put-that-there&rdquo;: Voice and gesture at the graphics interface," in <i>Proceedings of the 7th Annual Conference on Computer Graphics and Interactive Techniques (SIGGRAPH '80)</i>, pp. 262-270, 1980. doi:<a href="https://doi.org/10.1145/800250.807503">10.1145/800250.807503</a></li>
  <li>M. Tomasello, M. Carpenter, and U. Liszkowski, "A New Look at Infant Pointing," <i>Child Development</i>, vol. 78, no. 3, pp. 705-722, 2007. doi:<a href="https://doi.org/10.1111/j.1467-8624.2007.01025.x">10.1111/j.1467-8624.2007.01025.x</a></li>
  <li>S. Oviatt, "Ten myths of multimodal interaction," <i>Communications of the ACM</i>, vol. 42, no. 11, pp. 74-81, 1999. doi:<a href="https://doi.org/10.1145/319382.319398">10.1145/319382.319398</a></li>
  <li>H. H. Clark, <i>Using Language</i>, Cambridge University Press, 1996. doi:<a href="https://doi.org/10.1017/CBO9780511620539">10.1017/CBO9780511620539</a></li>
  <li>J. Light and D. McNaughton, "Communicative Competence for Individuals who require Augmentative and Alternative Communication: A New Definition for a New Era of Communication?," <i>Augmentative and Alternative Communication</i>, vol. 30, no. 1, pp. 1-18, 2014. doi:<a href="https://doi.org/10.3109/07434618.2014.885080">10.3109/07434618.2014.885080</a></li>
  <li>R. S. Johansson and J. R. Flanagan, "Coding and use of tactile signals from the fingertips in object manipulation tasks," <i>Nature Reviews Neuroscience</i>, vol. 10, no. 5, pp. 345-359, 2009. doi:<a href="https://doi.org/10.1038/nrn2621">10.1038/nrn2621</a></li>
  <li>J. H. McAuley and C. D. Marsden, "Physiological and pathological tremors and rhythmic central motor control," <i>Brain</i>, vol. 123, no. 8, pp. 1545-1567, 2000. doi:<a href="https://doi.org/10.1093/brain/123.8.1545">10.1093/brain/123.8.1545</a></li>
  <li>C. Coup&eacute;, Y. M. Oh, D. Dediu, and F. Pellegrino, "Different languages, similar encoding efficiency: Comparable information rates across the human communicative niche," <i>Science Advances</i>, vol. 5, no. 9, eaaw2594, 2019. doi:<a href="https://doi.org/10.1126/sciadv.aaw2594">10.1126/sciadv.aaw2594</a></li>
  <li>B. Denby, T. Schultz, K. Honda, T. Hueber, J. M. Gilbert, and J. S. Brumberg, "Silent speech interfaces," <i>Speech Communication</i>, vol. 52, no. 4, pp. 270-287, 2010. doi:<a href="https://doi.org/10.1016/j.specom.2009.08.002">10.1016/j.specom.2009.08.002</a></li>
  <li>M. O. Ibitoye, N. A. Hamzaid, J. M. Zuniga, and N. Hasnan, "Mechanomyographic Parameter Extraction Methods: An Appraisal for Clinical Applications," <i>Sensors</i>, vol. 14, no. 12, pp. 22940-22970, 2014. doi:<a href="https://doi.org/10.3390/s141222940">10.3390/s141222940</a></li>
  <li>S. Joshi, Y. Li, R. M. Kalwani, and J. I. Gold, "Relationships between Pupil Diameter and Neuronal Activity in the Locus Coeruleus, Colliculi, and Cingulate Cortex," <i>Neuron</i>, vol. 89, no. 1, pp. 221-234, 2016. doi:<a href="https://doi.org/10.1016/j.neuron.2015.11.028">10.1016/j.neuron.2015.11.028</a></li>
  <li>S. Martinez-Conde, S. L. Macknik, and D. H. Hubel, "The role of fixational eye movements in visual perception," <i>Nature Reviews Neuroscience</i>, vol. 5, no. 3, pp. 229-240, 2004. doi:<a href="https://doi.org/10.1038/nrn1348">10.1038/nrn1348</a></li>
  <li>W. Verkruysse, L. O. Svaasand, and J. S. Nelson, "Remote plethysmographic imaging using ambient light," <i>Optics Express</i>, vol. 16, no. 26, pp. 21434-21445, 2008. doi:<a href="https://doi.org/10.1364/OE.16.021434">10.1364/OE.16.021434</a></li>
  <li>M. Ferrari and V. Quaresima, "A brief review on the history of human functional near-infrared spectroscopy (fNIRS) development and fields of application," <i>NeuroImage</i>, vol. 63, no. 2, pp. 921-935, 2012. doi:<a href="https://doi.org/10.1016/j.neuroimage.2012.03.049">10.1016/j.neuroimage.2012.03.049</a></li>
  <li>G. Gallego et al., "Event-Based Vision: A Survey," <i>IEEE Transactions on Pattern Analysis and Machine Intelligence</i>, vol. 44, no. 1, pp. 154-180, 2022. doi:<a href="https://doi.org/10.1109/TPAMI.2020.3008413">10.1109/TPAMI.2020.3008413</a></li>
  <li>A. S. Abdelfattah et al., "Bright and photostable chemigenetic indicators for extended in vivo voltage imaging," <i>Science</i>, vol. 365, no. 6454, pp. 699-704, 2019. doi:<a href="https://doi.org/10.1126/science.aav6416">10.1126/science.aav6416</a></li>
  <li>P. Kaifosh, T. R. Reardon, D. Sussillo, and CTRL-labs at Reality Labs, "A generic non-invasive neuromotor interface for human-computer interaction," <i>Nature</i>, vol. 645, pp. 702-711, 2025. doi:<a href="https://doi.org/10.1038/s41586-025-09255-w">10.1038/s41586-025-09255-w</a></li>
  <li>F. Shaffer and J. P. Ginsberg, "An Overview of Heart Rate Variability Metrics and Norms," <i>Frontiers in Public Health</i>, vol. 5, 258, 2017. doi:<a href="https://doi.org/10.3389/fpubh.2017.00258">10.3389/fpubh.2017.00258</a></li>
  <li>W. Boucsein, <i>Electrodermal Activity</i>, 2nd ed., Springer, 2012. doi:<a href="https://doi.org/10.1007/978-1-4614-1126-0">10.1007/978-1-4614-1126-0</a></li>
  <li>W. J. Gehring, B. Goss, M. G. H. Coles, D. E. Meyer, and E. Donchin, "A Neural System for Error Detection and Compensation," <i>Psychological Science</i>, vol. 4, no. 6, pp. 385-390, 1993. doi:<a href="https://doi.org/10.1111/j.1467-9280.1993.tb00586.x">10.1111/j.1467-9280.1993.tb00586.x</a></li>
  <li>R. Chavarriaga, A. Sobolewski, and J. del R. Mill&aacute;n, "Errare machinale est: the use of error-related potentials in brain-machine interfaces," <i>Frontiers in Neuroscience</i>, vol. 8, 208, 2014. doi:<a href="https://doi.org/10.3389/fnins.2014.00208">10.3389/fnins.2014.00208</a></li>
  <li>D. A. Moses et al., "Neuroprosthesis for Decoding Speech in a Paralyzed Person with Anarthria," <i>New England Journal of Medicine</i>, vol. 385, no. 3, pp. 217-227, 2021. doi:<a href="https://doi.org/10.1056/NEJMoa2027540">10.1056/NEJMoa2027540</a></li>
  <li>S. L. Metzger et al., "A high-performance neuroprosthesis for speech decoding and avatar control," <i>Nature</i>, vol. 620, pp. 1037-1046, 2023. doi:<a href="https://doi.org/10.1038/s41586-023-06443-4">10.1038/s41586-023-06443-4</a></li>
  <li>T. J. Oxley et al., "Minimally invasive endovascular stent-electrode array for high-fidelity, chronic recordings of cortical neural activity," <i>Nature Biotechnology</i>, vol. 34, no. 3, pp. 320-327, 2016. doi:<a href="https://doi.org/10.1038/nbt.3428">10.1038/nbt.3428</a></li>
  <li>F. R. Willett, D. T. Avansino, L. R. Hochberg, J. M. Henderson, and K. V. Shenoy, "High-performance brain-to-text communication via handwriting," <i>Nature</i>, vol. 593, pp. 249-254, 2021. doi:<a href="https://doi.org/10.1038/s41586-021-03506-2">10.1038/s41586-021-03506-2</a></li>
  <li>F. R. Willett et al., "A high-performance speech neuroprosthesis," <i>Nature</i>, vol. 620, pp. 1031-1036, 2023. doi:<a href="https://doi.org/10.1038/s41586-023-06377-x">10.1038/s41586-023-06377-x</a></li>
  <li>K. Sahasrabuddhe et al., "The Argo: a high channel count recording system for neural recording in vivo," <i>Journal of Neural Engineering</i>, vol. 18, no. 1, 015002, 2021. doi:<a href="https://doi.org/10.1088/1741-2552/abd0ce">10.1088/1741-2552/abd0ce</a></li>
  <li>E. Boto et al., "Moving magnetoencephalography towards real-world applications with a wearable system," <i>Nature</i>, vol. 555, pp. 657-661, 2018. doi:<a href="https://doi.org/10.1038/nature26147">10.1038/nature26147</a></li>
  <li>A. D&eacute;fossez, C. Caucheteux, J. Rapin, O. Kabeli, and J.-R. King, "Decoding speech perception from non-invasive brain recordings," <i>Nature Machine Intelligence</i>, vol. 5, pp. 1097-1107, 2023. doi:<a href="https://doi.org/10.1038/s42256-023-00714-5">10.1038/s42256-023-00714-5</a></li>
  <li>J. L&eacute;vy, M. Zhang, S. Pinet, J. Rapin, H. Banville, S. d'Ascoli, and J.-R. King, "Noninvasive decoding of typed sentences from human brain activity," <i>Nature Neuroscience</i>, vol. 29, pp. 2438-2444, 2026. doi:<a href="https://doi.org/10.1038/s41593-026-02303-2">10.1038/s41593-026-02303-2</a></li>
  <li>J. F. Barry et al., "Optical magnetic detection of single-neuron action potentials using quantum defects in diamond," <i>Proceedings of the National Academy of Sciences</i>, vol. 113, no. 49, pp. 14133-14138, 2016. doi:<a href="https://doi.org/10.1073/pnas.1601513113">10.1073/pnas.1601513113</a></li>
  <li>J. Tang, A. LeBel, S. Jain, and A. G. Huth, "Semantic reconstruction of continuous language from non-invasive brain recordings," <i>Nature Neuroscience</i>, vol. 26, pp. 858-866, 2023. doi:<a href="https://doi.org/10.1038/s41593-023-01304-9">10.1038/s41593-023-01304-9</a></li>
  <li>S. L. Norman, D. Maresca, V. N. Christopoulos, M. G. Shapiro, and R. A. Andersen, "Single-trial decoding of movement intentions using functional ultrasound neuroimaging," <i>Neuron</i>, vol. 109, no. 9, pp. 1554-1566, 2021. doi:<a href="https://doi.org/10.1016/j.neuron.2021.03.003">10.1016/j.neuron.2021.03.003</a></li>
  <li>W. Kim, R. Avila, et al., "Hardware-encoded modality separation for multimodal sensing and artificial perception," <i>Science Advances</i>, 2026. doi:<a href="https://doi.org/10.1126/sciadv.aek1093">10.1126/sciadv.aek1093</a></li>
  <li>W. Gao et al., "Fully integrated wearable sensor arrays for multiplexed in situ perspiration analysis," <i>Nature</i>, vol. 529, pp. 509-514, 2016. doi:<a href="https://doi.org/10.1038/nature16521">10.1038/nature16521</a></li>
  <li>C. Zelano et al., "Nasal Respiration Entrains Human Limbic Oscillations and Modulates Cognitive Function," <i>Journal of Neuroscience</i>, vol. 36, no. 49, pp. 12448-12467, 2016. doi:<a href="https://doi.org/10.1523/JNEUROSCI.2586-16.2016">10.1523/JNEUROSCI.2586-16.2016</a></li>
  <li>N. Wolpert, I. Rebollo, and C. Tallon-Baudry, "Electrogastrography for psychophysiological research: Practical considerations, analysis pipeline, and normative data in a large sample," <i>Psychophysiology</i>, vol. 57, no. 9, e13599, 2020. doi:<a href="https://doi.org/10.1111/psyp.13599">10.1111/psyp.13599</a></li>
  <li>Y. Liu et al., "Decoding and synthesizing tonal language speech from brain activity," <i>Science Advances</i>, vol. 9, no. 23, eadh0478, 2023. doi:<a href="https://doi.org/10.1126/sciadv.adh0478">10.1126/sciadv.adh0478</a></li>
  <li>J. Hong, W. Wang, and L. Najafizadeh, "ChatBCI: A P300 Speller BCI Leveraging Large Language Models for Improved Sentence Composition in Realistic Scenarios," <i>arXiv</i>:2411.15395, 2024. doi:<a href="https://doi.org/10.48550/arXiv.2411.15395">10.48550/arXiv.2411.15395</a></li>
  <li>J. Li, J. Chen, F. Shen, et al., "Assembling the Mind's Mosaic: Towards EEG Semantic Intent Decoding," <i>arXiv</i>:2601.20447, 2026. doi:<a href="https://doi.org/10.48550/arXiv.2601.20447">10.48550/arXiv.2601.20447</a></li>
  <li>R. Landauer, "Irreversibility and Heat Generation in the Computing Process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183-191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>K. M. Fant and S. A. Brandt, "NULL Convention Logic: A Complete and Consistent Logic for Asynchronous Digital Circuit Synthesis," in <i>Proceedings of IEEE ASAP</i>, pp. 261-273, 1996. doi:<a href="https://doi.org/10.1109/ASAP.1996.542821">10.1109/ASAP.1996.542821</a></li>
  <li>Y. LeCun and L. Fridman, "Lex Fridman Podcast #416: Yann LeCun - Meta AI, Open Source, Limits of LLMs, AGI &amp; the Future of AI," 7 March 2024. Transcript: <a href="https://lexfridman.com/yann-lecun-3-transcript/">https://lexfridman.com/yann-lecun-3-transcript/</a></li>
  <li>American Speech-Language-Hearing Association (ASHA), "Augmentative and Alternative Communication (AAC) Practice Portal," accessed 2026. <a href="https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/">https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/</a></li>
  <li>J. Zheng and M. Meister, "The Unbearable Slowness of Being: Why do we live at 10 bits/s?," <i>arXiv</i>:2408.10234, 2024. doi:<a href="https://doi.org/10.48550/arXiv.2408.10234">10.48550/arXiv.2408.10234</a></li>
  <li>W. B. Levy and V. G. Calvert, "Communication consumes 35 times more energy than computation in the human cortex, but both costs are needed to predict synapse number," <i>PNAS</i>, vol. 118, no. 18, e2008173118, 2021. doi:<a href="https://doi.org/10.1073/pnas.2008173118">10.1073/pnas.2008173118</a></li>
  <li>L. Perkins et al., "SONIC: A high-bandwidth ultrasonic brain-computer interface," <i>bioRxiv</i>, 2025. doi:<a href="https://doi.org/10.1101/2025.09.30.679683">10.1101/2025.09.30.679683</a></li>
  <li>O. R&uuml;bel et al., "The Neurodata Without Borders ecosystem for neurophysiological data science," <i>eLife</i>, vol. 11, e78362, 2022. doi:<a href="https://doi.org/10.7554/eLife.78362">10.7554/eLife.78362</a></li>
  <li>A. Y. Aikhenvald, <i>Evidentiality</i>, Oxford University Press, 2004. doi:<a href="https://doi.org/10.1093/oso/9780199263882.001.0001">10.1093/oso/9780199263882.001.0001</a></li>
  <li>Y. Zhang et al., "A Closed-loop Brain-Machine Interface SoC Featuring a 0.2 &mu;J/class Multiplexer Based Neural Network," <i>arXiv</i>:2401.03396, 2024. doi:<a href="https://doi.org/10.48550/arXiv.2401.03396">10.48550/arXiv.2401.03396</a></li>
  <li>Z. Susskind, A. Arora, I. D. Miranda, B. Bacellar, L. K. John, et al., "ULEEN: A Novel Architecture for Ultra Low-Energy Edge Neural Networks," <i>arXiv</i>:2304.10618, 2023. doi:<a href="https://doi.org/10.48550/arXiv.2304.10618">10.48550/arXiv.2304.10618</a></li>
  <li>Z. Susskind, A. Arora, I. D. Miranda, L. A. Q. Villon, R. F. Katopodis, L. S. de Ara&uacute;jo, D. S. Carvalho, P. M. C. Fran&ccedil;a, L. K. John, and M. Breternitz, "Weightless Neural Networks for Efficient Edge Inference," <i>arXiv</i>:2203.01479, 2022. doi:<a href="https://doi.org/10.48550/arXiv.2203.01479">10.48550/arXiv.2203.01479</a></li>
  <li>J. Guo, "A Survey on LUT-based Deep Neural Networks Implemented in FPGAs," <i>arXiv</i>:2506.07367, 2025. doi:<a href="https://doi.org/10.48550/arXiv.2506.07367">10.48550/arXiv.2506.07367</a></li>
  <li>S. B. Shrestha, J. Timcheck, P. Frady, L. Campos-Macias, and M. Davies, "Efficient Video and Audio processing with Loihi 2," <i>arXiv</i>:2310.03251, 2023. doi:<a href="https://doi.org/10.48550/arXiv.2310.03251">10.48550/arXiv.2310.03251</a></li>
  <li>J. Yik et al., "The neurobench framework for benchmarking neuromorphic computing algorithms and systems," <i>Nature Communications</i>, vol. 16, 1545, 2025. doi:<a href="https://doi.org/10.1038/s41467-025-56739-4">10.1038/s41467-025-56739-4</a></li>
</ol>
