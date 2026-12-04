---
title: "RAID Tính toán cho Silicon Lỏng: Phân dải Sandbox theo Năng lực, Túc số Leo thang, Đại số Tuyến tính Mã hóa và Lựa chọn Cơ chế Nhiệt động trên Phần cứng Không đồng nhất"
deck: "Thay thế phép nhân bản năm chiều tĩnh và việc mua sắm theo đỉnh nghìn tỷ phép toán mỗi giây (TOPS) bằng kỷ luật đại số và nhiệt động học của Mảng Dự phòng Độc lập Các Đĩa Tính toán (Computational RAID) cho các máy tính không đồng nhất thuộc sở hữu cá nhân, hợp nhất các sandbox cô lập theo năng lực, thực thi khớp từng bit trực tiếp trên ba hãng phần cứng gồm Apple Arm 64-bit (ARM64), Advanced Micro Devices (AMD) Zen 5 và Intel x86_64, túc số Byzantine leo thang, nhân ma trận mã hóa Reed-Solomon và Lagrange, kiểm chứng Freivalds hạt giống bí mật sau cam kết và phân dải quy hoạch tuyến tính theo thời hạn."
lang: "vi"
source: "computational-raid-liquid-silicon"
complete: true
---

<div id="computational-raid-for-liquid-silicon-capability-sandboxed-striping-escalating-quorums-coded-linear-algebra-and-thermodynamic-scheme-selection-across-heterogeneous-hardware" class="anchor-alias" aria-hidden="true"></div>

*{{revision}}. Các nghiên cứu song hành thuộc nhánh Lỏng: [Ngôn ngữ Lỏng (Nghiên cứu #36)](/papers/liquid-language/) · [Kiến trúc Kênh Cảm giác (Nghiên cứu #37)](/papers/sensory-channel-collapse-bci-intent/) · [Từ Silicon Ảo Đến Liquid Silicon](/papers/liquid-silicon/). Biên nhận có thể tái lập: [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json).*

<ul id="terms" class="sr-only" aria-label="Các từ viết tắt và ký hiệu được định nghĩa">
  <li>ABI: Giao diện Nhị phân Ứng dụng (Application Binary Interface)</li>
  <li>ABFT: Chịu lỗi Dựa trên Thuật toán (Algorithm-Based Fault Tolerance)</li>
  <li>AI: Trí tuệ Nhân tạo (Artificial Intelligence)</li>
  <li>ALU: Đơn vị Số học và Logic (Arithmetic Logic Unit)</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AMU: Bộ đếm năng lượng Đơn vị Giám sát Hoạt động Apple (Apple Activity Monitor Unit)</li>
  <li>ANE: Bộ máy Thần kinh Apple (Apple Neural Engine)</li>
  <li>API: Giao diện Lập trình Ứng dụng (Application Programming Interface)</li>
  <li>APU: Đơn vị Xử lý Tăng tốc (Accelerated Processing Unit)</li>
  <li>ARM64: Kiến trúc Tập lệnh Arm 64-bit</li>
  <li>ASIC: Mạch Tích hợp Chuyên dụng theo Ứng dụng (Application-Specific Integrated Circuit)</li>
  <li>ASPLOS: Architectural Support for Programming Languages and Operating Systems</li>
  <li>AST: Cây Cú pháp Trừu tượng (Abstract Syntax Tree)</li>
  <li>AVX: Advanced Vector Extensions</li>
  <li>AVX2: Advanced Vector Extensions 2</li>
  <li>BCI: Giao diện Não-Máy tính (Brain-Computer Interface)</li>
  <li>BF16: Biểu diễn dấu phẩy động Brain Floating Point 16-bit</li>
  <li>BFT: Chịu lỗi Byzantine (Byzantine Fault Tolerance)</li>
  <li>BLAKE3: Hàm băm cây mật mã 256-bit</li>
  <li>BOINC: Berkeley Open Infrastructure for Network Computing</li>
  <li>BOS: Token Bắt đầu Chuỗi (Beginning-of-Sequence)</li>
  <li>BPE: Mã hóa Cặp Byte (Byte Pair Encoding)</li>
  <li>CALM: Nhất quán như Tính Đơn điệu Logic (Consistency As Logical Monotonicity)</li>
  <li>CAP: Bộ mô tả Năng lực (Capability descriptor)</li>
  <li>CapDL: Ngôn ngữ Phân phối Năng lực seL4 (seL4 Capability Distribution Language)</li>
  <li>CAS: Lưu trữ Định địa chỉ theo Nội dung (Content-Addressed Storage)</li>
  <li>CC: Đồng bộ Đệm (Cache-Coherent)</li>
  <li>ccNUMA: Truy cập Bộ nhớ Không Đồng nhất Đồng bộ Đệm (Cache-Coherent Non-Uniform Memory Access)</li>
  <li>CEGIS: Tổng hợp Quy nạp Dẫn hướng bằng Phản ví dụ (Counterexample-Guided Inductive Synthesis)</li>
  <li>CENTAUR: Bộ tăng tốc tính toán trong bộ nhớ độ chính xác hỗn hợp siêu hiệu quả công bố tại IEEE A-SSCC 2025</li>
  <li>CIM: Tính toán trong Bộ nhớ (Compute-In-Memory)</li>
  <li>CLI: Giao diện Dòng lệnh (Command-Line Interface)</li>
  <li>CMOS: Bán dẫn Oxit Kim loại Bù (Complementary Metal-Oxide-Semiconductor)</li>
  <li>CODATA: Ủy ban Dữ liệu thuộc Hội đồng Khoa học Quốc tế</li>
  <li>CPU: Bộ xử lý Trung tâm (Central Processing Unit)</li>
  <li>CRAID: Tiền tố họ tiêu chí bác bỏ của RAID Tính toán</li>
  <li>CSPRNG: Bộ sinh Số Giả ngẫu nhiên An toàn về Mật mã (Cryptographically Secure Pseudorandom Number Generator)</li>
  <li>CXL: Compute Express Link</li>
  <li>DAC: Design Automation Conference</li>
  <li>DC: Dòng điện Một chiều (Direct Current)</li>
  <li>DISC: International Symposium on Distributed Computing</li>
  <li>DMA: Truy cập Bộ nhớ Trực tiếp (Direct Memory Access)</li>
  <li>DRAM: Bộ nhớ Truy cập Ngẫu nhiên Động (Dynamic Random-Access Memory)</li>
  <li>DSA: DeepSeek Sparse Attention</li>
  <li>DSM: Bộ nhớ Dùng chung Phân tán (Distributed Shared Memory)</li>
  <li>ECC: Bộ nhớ Mã Sửa Lỗi (Error-Correcting Code)</li>
  <li>EPFL: École Polytechnique Fédérale de Lausanne</li>
  <li>ETH: Eidgenössische Technische Hochschule Zürich</li>
  <li>FHE: Mã hóa Đồng cấu Toàn phần (Fully Homomorphic Encryption)</li>
  <li>FLOPS: Phép toán Dấu phẩy động Mỗi Giây (Floating-Point Operations Per Second)</li>
  <li>FMA: Nhân-Cộng Hợp nhất (Fused Multiply-Add)</li>
  <li>FP16: Dấu phẩy động IEEE-754 16-bit</li>
  <li>FP32: Dấu phẩy động IEEE-754 32-bit</li>
  <li>FPGA: Mảng Cổng Lập trình được tại Hiện trường (Field-Programmable Gate Array)</li>
  <li>FTO: Tự do Hoạt động (Freedom-to-Operate), ranh giới sáng chế và nghệ thuật tiền nhiệm</li>
  <li>FUSE: Hệ thống Tệp trong Không gian Người dùng (Filesystem in Userspace)</li>
  <li>GB: Gigabyte</li>
  <li>GDSII: Định dạng mặt nạ quang khắc wafer Graphic Data System II</li>
  <li>GEMM: Nhân Ma trận Tổng quát (General Matrix Multiplication)</li>
  <li>GF: Trường Galois (trường nguyên tố hữu hạn)</li>
  <li>GGUF: Định dạng vùng chứa mô hình lượng tử hóa GPT-Generated Unified Format</li>
  <li>GPU: Đơn vị Xử lý Đồ họa (Graphics Processing Unit)</li>
  <li>HBM: Bộ nhớ Băng thông Cao (High Bandwidth Memory)</li>
  <li>HBM2: Bộ nhớ Băng thông Cao thế hệ 2</li>
  <li>HBM2e: Bộ nhớ Băng thông Cao thế hệ 2 mở rộng</li>
  <li>HC1: Bộ xử lý suy luận Llama mask-ROM nối dây cứng của Taalas</li>
  <li>HPC: Tính toán Hiệu năng Cao (High-Performance Computing)</li>
  <li>HTML: Ngôn ngữ Đánh dấu Siêu văn bản (HyperText Markup Language)</li>
  <li>HTP: Bộ xử lý Tensor Qualcomm Hexagon</li>
  <li>HTTP: Giao thức Truyền Siêu văn bản (Hypertext Transfer Protocol)</li>
  <li>HVX: Phần mở rộng Vectơ Qualcomm Hexagon</li>
  <li>IEEE: Viện Kỹ sư Điện và Điện tử</li>
  <li>INA238: Bộ giám sát công suất số chính xác của Texas Instruments</li>
  <li>IO: Vào/Ra (Input/Output)</li>
  <li>IOKit: Khung trình điều khiển thiết bị nhân macOS</li>
  <li>IP: Giao thức Internet (Internet Protocol)</li>
  <li>IPC: Giao tiếp Liên Tiến trình (Inter-Process Communication)</li>
  <li>ISA: Kiến trúc Tập lệnh (Instruction Set Architecture)</li>
  <li>JSON: Ký pháp Đối tượng JavaScript (JavaScript Object Notation)</li>
  <li>KB: Kilobyte</li>
  <li>KLU: Bộ giải mạch trực tiếp thưa Clark Kent LU</li>
  <li>KV: Bộ nhớ đệm chú ý Khóa-Giá trị (Key-Value)</li>
  <li>LAN: Mạng Cục bộ (Local-Area Network)</li>
  <li>LCC: Tính toán Mã hóa Lagrange (Lagrange Coded Computing)</li>
  <li>LIQB1: Định dạng Truyền dẫn Nhị phân Ngôn ngữ Lỏng 64 byte phiên bản 1</li>
  <li>LLM: Mô hình Ngôn ngữ Lớn (Large Language Model)</li>
  <li>LP: Quy hoạch Tuyến tính (Linear Programming)</li>
  <li>LRAT: Định dạng chứng minh Hằng đúng Bất đối xứng Phân giải Tuyến tính</li>
  <li>LUT: Bảng Tra cứu (Lookup Table)</li>
  <li>LUT4: Bảng Tra cứu Bốn Bit</li>
  <li>M3U: Apple M3 Ultra</li>
  <li>MAC: Phép toán Nhân-Tích lũy (Multiply-Accumulate)</li>
  <li>MB: Megabyte</li>
  <li>MCP: Giao thức Ngữ cảnh Mô hình (Model Context Protocol)</li>
  <li>MDS: Mã đại số Khoảng cách Tách biệt Tối đa (Maximum Distance Separable)</li>
  <li>MEEK: Bộ kiểm tra thực thi cấp lõi không đồng nhất công bố tại DAC 2025</li>
  <li>MICRO: IEEE/ACM International Symposium on Microarchitecture</li>
  <li>MLX: Khung mảng và học máy của Apple Silicon</li>
  <li>MMIO: Vào/Ra Ánh xạ Bộ nhớ (Memory-Mapped Input/Output)</li>
  <li>MOESI: Giao thức nhất quán bộ đệm Modified-Owned-Exclusive-Shared-Invalid</li>
  <li>MOSFET: Transistor Hiệu ứng Trường Bán dẫn Oxit Kim loại</li>
  <li>MOSIX: Hệ điều hành Đa máy tính cho UNIX</li>
  <li>MT: Đa luồng (Multi-Thread)</li>
  <li>NEON: Phần mở rộng kiến trúc SIMD Nâng cao của Arm</li>
  <li>NPU: Đơn vị Xử lý Thần kinh (Neural Processing Unit)</li>
  <li>NUMA: Truy cập Bộ nhớ Không Đồng nhất (Non-Uniform Memory Access)</li>
  <li>NVIDIA: Hãng điện toán tăng tốc NVIDIA Corporation</li>
  <li>OOM: Trạng thái hủy do Hết Bộ nhớ (Out-of-Memory)</li>
  <li>OS: Hệ điều hành (Operating System)</li>
  <li>OSDI: USENIX Symposium on Operating Systems Design and Implementation</li>
  <li>OSS: Phần mềm Nguồn mở (Open-Source Software)</li>
  <li>PASS: Phép kiểm tra tiêu chí bác bỏ đăng ký trước đã đạt</li>
  <li>PD: Miền Bảo vệ seL4 (seL4 Protection Domain)</li>
  <li>PID: Định danh Tiến trình (Process Identifier)</li>
  <li>PMIC: Mạch Tích hợp Quản lý Nguồn (Power Management Integrated Circuit)</li>
  <li>POSIX: Giao diện Hệ điều hành Khả chuyển (Portable Operating System Interface)</li>
  <li>QCM6490: Hệ thống trên vi mạch công nghiệp Qualcomm Dragonwing</li>
  <li>QF: Phi Lượng tử hóa (Quantifier-Free)</li>
  <li>QNN: Bộ công cụ Mạng Nơ-ron Qualcomm (Qualcomm Neural Network SDK)</li>
  <li>QUIC: Giao thức truyền tải mã hóa ghép kênh trên nền UDP</li>
  <li>RAID: Mảng Dự phòng Độc lập Các Đĩa (được tổng quát hóa ở đây thành RAID Tính toán)</li>
  <li>RAIS: Mảng Dự phòng Độc lập Các Máy chủ (kiến trúc chuyển đổi dự phòng lưu trữ/máy chủ)</li>
  <li>RAM: Bộ nhớ Truy cập Ngẫu nhiên (Random-Access Memory)</li>
  <li>RAPL: Bộ đếm năng lượng phần cứng Giới hạn Công suất Trung bình Chạy (Running Average Power Limit)</li>
  <li>RDMA: Truy cập Bộ nhớ Trực tiếp Từ xa (Remote Direct Memory Access)</li>
  <li>RISC: Máy tính Tập lệnh Rút gọn (Reduced Instruction Set Computer)</li>
  <li>RMS: Căn bậc hai Trung bình Bình phương (Root Mean Square)</li>
  <li>ROM: Bộ nhớ Chỉ đọc (Read-Only Memory)</li>
  <li>RPC: Gọi Thủ tục Từ xa (Remote Procedure Call)</li>
  <li>RRNS: Hệ Thặng dư Dự phòng (Redundant Residue Number System)</li>
  <li>RUP: Lan truyền Đơn vị Ngược (Reverse Unit Propagation)</li>
  <li>RV32G: Tập lệnh đa dụng RISC-V 32-bit</li>
  <li>SAT: Khả thỏa mãn Boole (Boolean Satisfiability)</li>
  <li>SC26: International Conference for High Performance Computing, Networking, Storage, and Analysis 2026</li>
  <li>SDC: Hỏng Dữ liệu Ngầm (Silent Data Corruption)</li>
  <li>SGI: Silicon Graphics, Inc.</li>
  <li>SHA: Thuật toán Băm An toàn (Secure Hash Algorithm)</li>
  <li>SHM: Bộ nhớ Dùng chung (Shared Memory)</li>
  <li>SIGBUS: Tín hiệu lỗi bảo vệ đường truyền POSIX</li>
  <li>SIGSEGV: Tín hiệu lỗi vi phạm phân đoạn POSIX</li>
  <li>SIMD: Một Lệnh Nhiều Dữ liệu (Single Instruction Multiple Data)</li>
  <li>SLA: Thỏa thuận Mức Dịch vụ (Service-Level Agreement)</li>
  <li>SLS: Kho Lưu trữ Đơn mức (Single-Level Store)</li>
  <li>SNN: Mạng Nơ-ron Xung (Spiking Neural Network)</li>
  <li>SNR: Tỷ số Tín hiệu trên Nhiễu (Signal-to-Noise Ratio)</li>
  <li>SPEF: Định dạng Trao đổi Ký sinh Chuẩn (Standard Parasitic Exchange Format)</li>
  <li>SPICE: Chương trình Mô phỏng Mạch Tích hợp (Simulation Program with Integrated Circuit Emphasis)</li>
  <li>SRAM: Bộ nhớ Truy cập Ngẫu nhiên Tĩnh (Static Random-Access Memory)</li>
  <li>SSCC: Hội nghị Mạch Rắn Châu Á IEEE (IEEE A-SSCC)</li>
  <li>SSH: Giao thức Secure Shell</li>
  <li>SSI: Ảnh Hệ thống Đơn (Single System Image)</li>
  <li>SWIM: Giao thức Thành viên Nhóm Tiến trình kiểu Lây nhiễm Nhất quán Yếu Khả mở rộng</li>
  <li>TB: Terabyte</li>
  <li>TB4: Kết nối Thunderbolt 4</li>
  <li>TB5: Kết nối Thunderbolt 5 (80/120 Gbps)</li>
  <li>TCP: Giao thức Điều khiển Truyền vận (Transmission Control Protocol)</li>
  <li>TDP: Công suất Thiết kế Nhiệt (Thermal Design Power)</li>
  <li>TFLOPS: Nghìn tỷ Phép toán Dấu phẩy động Mỗi Giây</li>
  <li>TI: Texas Instruments</li>
  <li>TOPS: Nghìn tỷ Phép toán Mỗi Giây</li>
  <li>UC: Đại học California (University of California)</li>
  <li>UCB: Cơ sở Mã hóa Phổ quát (Universal Coding Basis)</li>
  <li>UIUC: Đại học Illinois Urbana-Champaign</li>
  <li>ULP: Đơn vị ở Vị trí Cuối cùng (Unit in the Last Place)</li>
  <li>UMA: Kiến trúc Bộ nhớ Hợp nhất (Unified Memory Architecture)</li>
  <li>UN: Liên Hợp Quốc (United Nations)</li>
  <li>UNIX: Dòng hệ điều hành đa người dùng của Bell Labs</li>
  <li>USB: Bus Nối tiếp Phổ quát (Universal Serial Bus)</li>
  <li>USB4: Bus Nối tiếp Phổ quát Thế hệ 4</li>
  <li>UTC: Giờ Phối hợp Quốc tế (Coordinated Universal Time)</li>
  <li>VFS: Hệ thống Tệp Ảo (Virtual Filesystem)</li>
  <li>VM: Máy Ảo (Virtual Machine)</li>
  <li>WAI: Giao diện Thế giới-Tác tử (World-Agent Interface)</li>
  <li>WAI2: Giao diện Thế giới-Tác tử phiên bản 2</li>
  <li>WAIOS: Chất nền Vận hành Bất biến Phần cứng (Hardware-Invariant Operating Substrate)</li>
  <li>WAN: Mạng Diện rộng (Wide-Area Network)</li>
  <li>WASI: Giao diện Hệ thống WebAssembly (WebAssembly System Interface)</li>
  <li>WASM: WebAssembly</li>
  <li>WGSL: Ngôn ngữ Đổ bóng WebGPU (WebGPU Shading Language)</li>
  <li>WLIQKV01: Nhãn ma thuật khung truyền dẫn bộ nhớ đệm KV số nguyên phân tách</li>
  <li>WPP: Triển vọng Dân số Thế giới (World Population Prospects)</li>
  <li>XNU: Nhân lai macOS</li>
  <li>ZC1: Định dạng vùng mở rộng Không Sao chép phiên bản 1</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Ấn bản in lưu trữ: <a href="/pdfs/computational-raid-liquid-silicon.pdf">HTML sang PDF</a> · Biên nhận tất định &amp; đa nhà cung cấp trực tiếp (<code>11 / 11</code> tệp, đã kiểm chứng SHA-256 qua <code>--verify-replay</code>): <a href="/data/liquid-raid/manifest.json">/data/liquid-raid/manifest.json</a> (<code>sha256: b2d976cf9ce3a85f...</code>) · Mã băm 3 nhà cung cấp trực tiếp: <a href="/data/liquid-raid/live-cross-vendor-digests.json">/data/liquid-raid/live-cross-vendor-digests.json</a>
</p>

> **Nguyên tắc chủ đạo: Quyền tiếp cận tính toán là sản phẩm. Hào độc quyền thì không.** Trên tổng dân số ước tính **`8.301 tỷ`** người vào giữa năm 2026 (`UN WPP 2024`), hàng tỷ máy tính xách tay, máy tính để bàn, máy trạm và mô-đun biên có năng lực mạnh đang nằm rỗi hoặc bị khóa sau các ốc đảo phần mềm đơn nhà cung cấp, trong khi các trung tâm dữ liệu tập trung phân phối hạn ngạch suy luận tiên phong đằng sau các điểm nghẽn nguồn cung phần cứng và chuyên biệt hóa `2.5 kW` mỗi máy chủ. Open Interface Engineering xây dựng **RAID Tính toán** để phần cứng thuộc sở hữu riêng luôn ở lại vô điều kiện với chủ nhân của nó, các sandbox năng lực từ chối theo mặc định (miền bảo vệ `seL4` và hộp chứa `WASI`) đóng vai trò là đơn vị lập lịch duy nhất thay cho quyền root trên máy chủ, và quá trình thực thi chịu lỗi xuyên qua các hãng sản xuất chip đối thủ chỉ tiêu tốn **`1.006×` đến `1.503×`** năng lượng của một lượt chạy đơn lẻ ở những nơi áp dụng kiểm chứng đại số hoặc chẵn lẻ, thay vì mức **`5.000×`** của phép nhân bản Byzantine vét cạn.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Tóm tắt

Việc kết hợp các máy tính không đồng nhất thành một cụm tính toán tin cậy, thông lượng cao đã nhiều lần thất bại ở hai thái cực đối lập: các nhân Ảnh Hệ thống Đơn (`SSI`) trong suốt sụp đổ khi lỗi trang hạt mịn hoặc kích hoạt tâm thu phải băng qua các kết nối mạng cục bộ chậm hơn từ `250×` đến `14,124×` so với đường dây trên gói chip, trong khi khả năng chịu lỗi Byzantine (`BFT`) ngây thơ nhân năng lượng tính toán lên `2f + 1` lần (`5.0×` ở $f = 2$) và đổ vỡ hoàn toàn dưới sai lệch dấu phẩy động `1-4 ULP` giữa các hãng chip. Ngược lại, ủy thác tính toán bằng mật mã học (`FHE` và `zkML`) thổi phồng năng lượng của bên chứng minh lên **$10^3\times$ đến $10^5\times$**, khiến tính toán riêng tư hằng ngày trở nên vượt quá khả năng chi trả.

Nghiên cứu này hình thức hóa và kiểm chứng thực nghiệm **RAID Tính toán cho Silicon Lỏng**: một kỷ luật cô lập bằng sandbox năng lực ánh xạ các khái niệm dự phòng mảng lưu trữ kinh điển (`RAID 0`, `RAID 1`, `RAID 5`, `RAID 6`, quét nền `Scrub` và chuyển đổi dự phòng `Hot Spare`) lên các cấu xạ tính toán số nguyên chính xác ($H_{\text{proc}} = 0$). Thay thế các phép xấp xỉ tổng hợp `TDP × mức sử dụng` (nâng cấp đo lường từ xa `Pha 0`) và chuỗi thử nghiệm tĩnh (`"mill-core-step-canonical"`) bằng **thực thi trực tiếp trên phần cứng đa nhà cung cấp (`Pha 1`)** qua ba kiến trúc silicon vật lý: **`Apple M3 Ultra`** (`arm64` macOS, `IOReport` không cần root qua `macmon pipe`), **`AMD Ryzen AI Max+ 395`** (`x86_64` Linux, `RAPL` `energy_uj` + hwmon `amdgpu`), và **`Intel Core i9-13900H`** (`x86_64` Linux, `RAPL` `energy_uj`), cả năm tải công việc được đánh giá (`W1` cánh bướm Givens Pythagoras chuẩn tắc `(3,4,5)` và chuỗi nối tiếp `8` bộ ba, `W2` `GEMM` `int8`/tam phân `512×512`, `W3` `GEMM` chia ô cỡ `4096`, và `W4` giải mã tự hồi quy `64` token) đều phát ra **mã băm `SHA-256` và `BLAKE3` giống hệt nhau `100%`** trên cả ba hãng bán dẫn đồng thời đảo chiều bên thắng về năng lượng từ **`4.4×` đến `6.0×`** tùy hình thái tải. Qua **`10,000` phép thử tiêm lỗi tất định cho mỗi giả thuyết (`H0` đến `H4` cộng Kiểm chứng Âm)**, túc số leo thang `Compare-3 -> 3-of-5` (`H0`) giảm năng lượng so với `Always-5` tới **`39.90%` đồng nhất / `72.89%` sắp theo joule** (`0 / 10,000` lỗi bị bỏ lọt); `GEMM` mã hóa `MDS` Reed-Solomon (`H1`) chạy ở mức **`0.301×` ($K=8, N=12$) và `0.400×` ($K=4, N=8$)** năng lượng gương `5` chiều (`0 / 10,000` sai hỏng Byzantine hoặc mất dữ liệu bị bỏ lọt); kiểm tra Freivalds hạt giống bí mật sau cam kết (`H2`) bắt trọn **`10,000 / 10,000` (`100%`)** ma trận giả mạo trong không gian rỗng vốn qua mặt `ABFT` Huang-Abraham vectơ cố định (`100%` chấp nhận sai) ở mức **`1.0057×`** ($n = 4096$) năng lượng chạy đơn; phân dải quy hoạch tuyến tính (`LP`) theo năng lực (`H3`) giải thích mức sụt giảm tốc độ `40 -> 22 tok/s` trên `3` nút của `mac-ssi` khi dung lượng còn dư và tiết kiệm **`45.02%` năng lượng (thời gian hoàn tất nhanh gấp `2.53×`)** so với chia đều dưới thời hạn ngặt nghèo; nhiễu loạn `1.5×` trên một chip đơn lẻ (`H4`) tuân đúng cận cụm $1 + 0.5/N$ (**`+10.00%` tại $N = 5$** so với `+50.0%` trên một chip, `100%` bất biến mã băm); và trình biên dịch chính sách có thứ tự `7` bước định tuyến nghiêm ngặt **`10,000 / 10,000`** hạt nhân phân tích cú pháp/cam kết rẽ nhánh về trạng thái `parity_eligible = false`.

| Nhãn | Phạm vi nhận thức luận và đo lường từ xa (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) |
| :--- | :--- |
| **Đo thực tế (Cụm trực tiếp)** | Các lượt thực thi tái lập được của Open Interface Engineering kèm mã băm mật mã (`SHA-256` + `BLAKE3`). Đo lường phần cứng trong nghiên cứu này thuộc chặt chẽ về `reported_j` (`IOReport` không cần root trên `macOS` qua `macmon pipe` trên `Apple M3 Ultra`; `powercap` `intel-rapl:0/energy_uj` của `Linux` và hwmon `amdgpu` trên `AMD Zen 5` và `Intel Core i9-13900H`), tuyệt đối không cộng gộp hay đánh đồng với điện trở shunt DC bên ngoài `measured_j` (`TI INA238` trên `Jetson Thor`), `est_j` từ mô hình `SPICE`, hay các lượt phát lại phần mềm `unmetered`. |
| **Tài liệu / Đã công bố** | Các phép đo hệ thống, chịu lỗi hoặc mạch điện được bình duyệt do các tác giả độc lập công bố trên giàn thử nghiệm riêng của họ (`uBFT`, `Chop Chop`, `Contagion`, `HeteroMosaic`, `ParaVerser`, `MEEK`, `CENTAUR`, `Occamy`). |
| **Hãng công bố** | Thông số kỹ thuật silicon, giá bán hoặc mức công suất tủ máy do nhà cung cấp công bố (`Apple`, `AMD` / `Taalas`, `Marvell` / `Penguin Solutions`), gắn cờ tường minh các tuyên bố không chính thức chưa kiểm chứng khi tài liệu gốc bỏ qua. |
| **Dự phóng** | Các cận mở rộng giải tích phụ thuộc vào các tham số nêu rõ (như mức tăng thế hệ `Apple M6` hoặc mẫu số nhân khẩu học giữa năm 2026 từ `UN WPP 2024`). |

---

<div id="1-ownership-capability-boundaries-and-forty-years-of-single-system-image-lessons" class="anchor-alias" aria-hidden="true"></div>

## 1. Quyền sở hữu, Ranh giới Năng lực và Bài học Bốn mươi Năm về Ảnh Hệ thống Đơn

<div id="11-why-compute-access-beats-artificial-moatsand-how-private-data-changes-the-cost-equation" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Vì sao Quyền tiếp cận Tính toán Thắng thế Hào Độc quyền, và Dữ liệu Riêng tư Thay đổi Phương trình Chi phí ra sao

Việc coi điều phối tính toán là một tầng thu tô độc quyền lặp lại sai lầm cốt lõi của tình trạng khóa chặt đám mây: người dùng phải từ bỏ quyền kiểm soát cả phần cứng lẫn ngữ cảnh riêng tư của mình chỉ để thuê lại các điểm cuối xử lý theo lô. Dưới kiến trúc Liquid Silicon, **quyền tiếp cận tính toán là sản phẩm và hào độc quyền thì không**:

1. **Phần cứng thuộc sở hữu luôn nằm dưới chủ quyền của chủ nhân cục bộ.** Việc tham gia vào một cụm gia đình, phòng thí nghiệm, doanh nghiệp hay cộng đồng không bao giờ chuyển giao thông tin xác thực root hoặc quyền hiển thị hệ thống tệp `POSIX` xung quanh. Mọi bên tham gia đều giữ quyền thu hồi đơn phương tức thì (`revoke_cdt_and_zeroize`).
2. **Các sandbox năng lực từ chối theo mặc định là đơn vị lập lịch duy nhất.** Công việc chỉ đến dưới dạng các cấu xạ có giới hạn `LIQB1` `64` byte ([`/papers/liquid-language/`](/papers/liquid-language/)) hoặc `WAIOS-SLS-ZC1` ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)) thực thi bên trong các miền bảo vệ `seL4` (`perms = "r"` trên vùng dữ liệu đầu vào, không có socket mạng xung quanh) hoặc các hộp chứa `wasm32-wasip1` tất định.
3. **Nhiệt động học thẳng thắn của dữ liệu riêng tư (thuế mật mã `10^3×-10^5×` so với kiểm chứng trước tại chỗ `~1.01×`).** Khi dữ liệu đầu vào mang tính công khai hoặc được chia sẻ trong cụm cục bộ tin cậy của chính chủ sở hữu (như các máy Mac và máy trạm Linux trong một studio), công việc phân mảnh tự do qua các nút bằng mã chẵn lẻ `MDS` hoặc túc số leo thang. Khi đầu vào chứa trạng thái cá nhân, lâm sàng hoặc cảm giác `BCI` nhạy cảm ([`/papers/sensory-channel-collapse-bci-intent/`](/papers/sensory-channel-collapse-bci-intent/)), việc đẩy các mảnh thô ra nút bên thứ ba không tin cậy sẽ làm rò rỉ văn bản rõ, trong khi bọc `GEMM` đặc bên trong Mã hóa Đồng cấu Toàn phần (`FHE`) hoặc chứng minh học máy không tiết lộ thông tin (`zkML`) lại thổi phồng năng lượng và độ trễ lên **$10^3\times$ đến $10^5\times$** [1]. RAID Tính toán nêu rõ ranh giới này thay vì che giấu nó: các tải công việc riêng tư ở lại trên phần cứng do chủ sở hữu kiểm soát (sử dụng trọng số công khai hoặc các Nhân Nghiền công khai tải về qua `CAS`) và dựa vào quét kiểm chứng Freivalds tại chỗ `~1.01×` hoặc cô lập năng lực trong vùng an toàn tin cậy thay vì đốt `10,000×` joule của bên chứng minh trên các nút ngang hàng không tin cậy.

<div id="12-historical-audit-nine-single-system-image-ssi-and-pool-architectures-19852026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Kiểm toán Lịch sử: Chín Kiến trúc Ảnh Hệ thống Đơn (`SSI`) và Cụm Tính toán (`1985-2026`)

Trước khi thiết kế một cụm tính toán phân tán, cần đối diện thẳng thắn với năm mươi năm lịch sử hệ điều hành. Mọi hệ thống tìm cách bắt các máy tính rời rạc giả vờ dùng chung RAM nano-giây đồng nhất qua dây dẫn phổ thông đều đụng phải cùng một bức tường vật lý; mọi hệ thống tồn tại bền bỉ đều tôn trọng các ranh giới ghép nối tường minh:

| Hệ thống & thời kỳ | Cơ chế kiến trúc | Nơi thành công | Nguyên nhân chững lại hoặc nơi nằm ranh giới vật lý |
| :--- | :--- | :--- | :--- |
| **`MOSIX`** (`1985-2018`) [2] | Di trú tiến trình UNIX/Linux trong suốt ở mức nhân (`fork` + cân bằng tải động) | Các tiến trình lô nặng CPU hạt thô di trú trơn tru qua các cụm đại học | Luồng dùng chung bộ nhớ, vùng `mmap`, ngữ cảnh GPU và socket `IPC` đang mở ghim chặt tiến trình vào nút gốc |
| **`Sprite`** (`UC Berkeley`, `1988`) [3] | Hệ thống tệp mạng dùng chung + trục xuất/di trú tiến trình sang máy trạm để bàn đang rỗi | Thu hoạch chu kỳ máy trạm rỗi với cơ chế đệm tệp từ xa tốc độ cao | Mọi lời gọi hệ thống từ xa phải chuyển tiếp về máy trạm gốc, tạo nút thắt cổ chai ở bộ điều phối dưới tải nặng I/O |
| **`Amoeba`** (`1990`) [4] | Vi nhân + đối tượng năng lực mật mã + cụm bộ xử lý tủ máy dùng chung | Bảo mật năng lực sạch sẽ (`port + rights + random check field`) và `RPC` nhanh | Đòi hỏi từ bỏ ứng dụng `POSIX`; thiếu bộ nhớ bộ tăng tốc không sao chép hay mã hóa lỗi đại số |
| **`Plan 9`** (`Bell Labs`, `1990-1995`) [5] | Không gian tên theo từng tiến trình gắn kết máy chủ `CPU`, lưu trữ và thiết bị từ xa qua `9P` | Sống sót về mặt khái niệm trong các namespace của Linux và `WASI` nhờ giữ sự phân tán tường minh | Chưa từng thử phân mảnh tensor dưới mức nhân, lập kế hoạch tập làm việc GPU, hay kiểm chứng silicon Byzantine |
| **`Kerrighed` / `OpenSSI`** (`2001-2010`) [6] | Ảo giác một nhân Linux đầy đủ (`PID`, `IPC`, `DSM` lỗi trang bằng phần mềm) | Chạy được các kịch bản đa tiến trình nguyên bản như một máy ảo duy nhất | Sụp đổ dưới sự biến động sâu của các bản vá nhân Linux và hiệu ứng bóng bàn lỗi trang `4 KB` (`false sharing`) qua Ethernet |
| **`SGI Altix`** (`NUMAlink`, `2003-2011`) | Kết cấu phần cứng `ccNUMA` đồng bộ bộ đệm độc quyền trải rộng hàng trăm socket | Nạp dòng đệm từ xa dưới một micro-giây cho mã bộ nhớ dùng chung `HPC` | Chi phí kết cấu độc quyền cực đắt và **không có cô lập lỗi**: một lỗi `ECC` hoặc nhân không thể khôi phục làm sập toàn bộ cụm `SSI` nhiều tủ |
| **`HTCondor`** (`1988-nay`) [7] | Khớp nối năng lực ClassAd + lưu điểm/di trú toàn bộ công việc qua máy rỗi | Tuổi thọ vận hành thực tế `38` năm tại các phòng thí nghiệm quốc gia trên các tác vụ độc lập hạt thô | Lập lịch cả công việc lớn (`hàng phút đến hàng giờ`), không phù hợp cho suy luận tương tác dưới một giây hay ô ma trận mã hóa |
| **`BOINC`** (`2004-nay`) [8] | Cụm tình nguyện toàn cầu dùng nhân bản dư thừa đa máy chủ (`Compare-2/3`) | Kiểm chứng khả năng gom cụm phần cứng tiêu dùng không tin cậy trên hàng triệu máy | Giới hạn ở các tác vụ song song tầm thường; sai lệch dấu phẩy động IEEE-754 buộc phải dùng bộ xác thực tùy biến mờ (`homogeneous redundancy`) |
| **`mac-ssi`** (`OpenIE`, `2026`, `Đo thực tế`) | Điều phối toàn tiến trình `ssi run`; bộ lập kế hoạch phân mảnh tập làm việc Metal `ssi serve` (`75%-93%` `RAM`); `DSM` `MOESI` `SIGBUS` `ssi-memory`; bộ máy Metal đơn nút `g52` | Cụm `4` máy Mac `608 GB`; `120B-Q3` đạt **`40 tok/s` (`M3 Ultra` `1` nút)** & `22 tok/s` (`3` nút); `DSM` `MOESI` kiểm chứng phần cứng ở **`177 MB/s`**; tốc độ nhân đơn nút `DSA` `g52` | Chứng minh bằng thực nghiệm rằng chia nhỏ mô hình `66 GB` vốn nằm gọn trong `1` nút ra `3` nút làm mất **`45%` tốc độ (`40 -> 22 tok/s`)**, và `DSM` qua `TCP` `177 MB/s` thấp hơn **`14,124×`** so với `UltraFusion` `2.5 TB/s` |

Phán quyết lịch sử hoàn toàn rõ ràng: **bộ máy Metal đơn nút `g52` của `mac-ssi` và cơ chế đặt việc hạt thô `ssi run` thành công vì đúng lý do vật lý đã giúp `Plan 9`, `HTCondor` và `BOINC` thành công, trong khi cách phân mảnh đường ống `3` nút ngây thơ đối với một mô hình nằm gọn trong `1` nút bị mất tốc độ vì đúng lý do đã làm `DSM` lỗi trang của `Kerrighed` đình trệ.** Vật lý kết nối nghiêm cấm việc đối xử với một sợi cáp `10 GB/s` như silicon `2,500 GB/s`.

---

<div id="2-computational-raid-matrix-granularity-boundaries-and-freedom-to-operate" class="anchor-alias" aria-hidden="true"></div>

## 2. Ma trận RAID Tính toán, Ranh giới Độ mịn và Tự do Hoạt động

<div id="21-mapping-storage-raid-onto-exact-ring-computational-morphisms" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Ánh xạ RAID Lưu trữ lên Các Cấu xạ Tính toán trên Vành Chính xác

RAID lưu trữ kinh điển (Patterson, Gibson và Katz, 1988 [9]) thay thế các đĩa đơn đắt đỏ của máy tính lớn bằng các mảng ổ đĩa phổ thông được điều chỉnh bởi các quy tắc phân dải, sao gương, chẵn lẻ và quét kiểm tra tường minh. Việc tổng quát hóa RAID từ các khối byte thụ động sang các **cấu xạ tính toán** chủ động $y = F(x)$ đòi hỏi một tiền đề nền tảng đã xác lập trong Liquid Silicon ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)): **các vành số nguyên/hữu tỷ chính xác ($H_{\text{proc}} = 0$)** để những nhà sản xuất silicon độc lập phát ra đầu ra trùng khớp từng bit trên cùng đầu vào. Một khi $H_{\text{proc}} = 0$ thỏa mãn, sáu cấp độ **RAID Tính toán** riêng biệt hiện ra (`Hình 1`):

| Cấp RAID Tính toán | Tương đồng lưu trữ | Cơ chế tính toán trên cấu xạ $H_{\text{proc}} = 0$ | Khả năng chịu lỗi Byzantine / nút chậm | Năng lượng tính toán danh định so với `1×` chạy đơn | Lớp hạt nhân đủ điều kiện |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`RAID 0`** · *Phân dải `LP` theo Năng lực* | Phân dải khối | Phân hoạch các ô/lô độc lập $x_i$ qua quy hoạch tuyến tính $\min \sum x_i (e_{\text{comp},i} + e_{\text{move},i})$ thỏa $x_i / r_i \le D$ | $f = 0$ (bộ tăng tốc cho thời hạn & tràn bộ nhớ; ghép cặp với `Scrub` hoặc `RAID 5`) | `1.00×` cục bộ; `1.05×` dưới $D$ ngặt nghèo (`45.0%` thấp hơn chia đều) | Các ô song song dữ liệu, tiền nạp lô, hoặc mô hình vượt quá tập làm việc một máy ($W_{\text{mem}} > M_1$) |
| **`RAID 1`** · *Túc số Leo thang* | Sao gương đĩa | `Compare-3` trên 3 hãng khác nhau; chỉ leo thang lên `3-of-5` (`resolve_bft_quorum_5`) khi sai lệch mã băm | Chữa lành $f = 2$ lỗi Byzantine tùy ý/cấu kết (cụm `2f + 1 = 5`) | **`3.005×`** (giảm **`39.9%` đồng nhất / `72.9%` không đồng nhất** so với `Always-5` `5.0×`) | **Phổ quát** trên mọi hạt nhân tất định, gồm trình phân tích cú pháp rẽ nhánh, cổng `SAT`/`LRAT` và cam kết `seL4` |
| **`RAID 5`** · *Chẵn lẻ Mã hóa `MDS`* | Dải chẵn lẻ đơn/đa tầng | Mã khối hàng hệ thống Reed-Solomon / Cauchy `MDS` $N = K + 2f$ trên $\mathbb{F}_{2^{61}-1}$ [10, 11] + giải mã Berlekamp-Welch [12] | Chữa lành $f$ sai hỏng Byzantine bất định vị trí **hoặc** $2f$ mất mát nút chậm trong `0` lần thử lại | **`1.503×`** ($K=8,N=12$) đến **`2.002×`** ($K=4,N=8$) ở $f = 2$ | Các toán tử tuyến tính và song tuyến tính (`int8` / `GEMM` tam phân, tích chập, phép chiếu `KV`; $\deg = 1$) |
| **`RAID 6`** · *`LCC` Lagrange* | Chẵn lẻ đa thức kép/tổng quát | `Lagrange Coded Computing` [13] tính đa thức bậc $\deg$ $F$ tại $N \ge (K-1)\deg + S + 2A + 1$ điểm | Chữa lành đồng thời $A$ đối thủ Byzantine **và** $S$ nút chậm | **`2.750×`** tại $K=4, \deg=2, A=2, S=0$ ($N = 11$) | Hạt nhân đa thức bậc giới hạn (chuẩn bậc hai $\deg = 2$ / dạng song tuyến tính; chuyển sang `RAID 1` ở $\deg \ge 3$) |
| **`Scrub`** · *Freivalds Hạt giống Bí mật* | Quét kiểm tra nền | Một nút tính $C = AB$; bộ kiểm chứng kiểm tra $A(Br^{(t)}) \equiv Cr^{(t)} \pmod{2^{61}-1}$ với $2f+1$ hạt giống bí mật sau cam kết [14] | Bắt **mọi** ma trận giả mạo với xác suất $1 - (2^{61}-1)^{-(2f+1)}$, leo thang khi lỗi | **`1.0057×`** ($n = 4096$) đến **`1.031×`** ($n = 512$) ở $p_{\text{fault}} = 10^{-3}$ | Tác vụ tính nặng-kiểm nhẹ bất đối xứng (`GEMM`, `SAT`->`LRAT`, tổng hợp->kiểm tra nhân chứng `CEGIS`) |
| **`Hot Spare`** · *Phát lại `CAS` & Lá chắn* | Dựng lại từ ổ dự phòng | Vùng mở rộng `WAIOS-SLS-ZC1` `BLAKE3` theo nội dung (gắn kết `2.92 ns`) + thay thế cụm không đồng nhất $1 + (\alpha - 1)/N$ | Chuyển đổi dự phòng phi trạng thái tức thì xuyên qua nút `ARM64` và `x86_64` | `0` tính toán chờ; lá chắn phương sai cụm `1 + 0.5/N` | Nhân Nghiền phi trạng thái/có điểm kiểm tra, kỹ năng `SLS` hóa rắn và bộ nhớ đệm `WLIQKV01` phân tách |

![Hình 1: Phân loại RAID Tính toán, Bội số Năng lượng và Bốn Cấp Độ mịn Thực thi](/figures/computational-raid/raid-compute-taxonomy-and-granularity.svg)

<div id="22-four-level-coupling-granularity-principle-instruction-kernel-function-program" class="anchor-alias" aria-hidden="true"></div>

### 2.2 Nguyên lý Độ mịn Ghép nối Bốn Cấp (`Lệnh / Hạt nhân / Hàm / Chương trình`)

Việc một phần tử nguyên thủy RAID Tính toán thắng thế hay suy giảm hiệu năng được chi phối bởi tỷ số giữa khối lượng số học và lượng truyền tải qua kết nối ở bốn mức độ mịn vật lý:

1. **Cấp 1: Lệnh / Dòng Đệm / `DSM` Lỗi Trang (`< 1 ns` tính toán so với `10-200 µs` lỗi qua dây):** Một chip `Apple M3 Ultra` truyền dữ liệu qua cầu nối trên gói `UltraFusion` ở tốc độ **`2,500 GB/s`** (`2.5 TB/s`). Cáp `Thunderbolt 5` (`TB5`) trực tiếp chỉ đạt `80 Gbps` (**`10 GB/s` mỗi chiều**, tức một **vực thẳm băng thông `250×`**), `USB4` (`30 Gbps`) đạt **`3.75 GB/s`** (vực thẳm `667×`), còn `DSM` lỗi trang `MOESI` `SIGBUS` của `mac-ssi` qua `IP`/`TCP` chỉ đạt **`177 MB/s`** (**thấp hơn `14,124×` so với `UltraFusion`**). Hệ quả là khả năng chịu lỗi ở cấp độ lệnh bắt buộc phải nằm trên đế chip thông qua hệ mô-đun `RRNS` `6` kênh $\{241, 247, 251, 253, 255, 256\}$ ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)), tuyệt đối không đi qua socket mạng.
2. **Cấp 2: Hạt nhân Toán tử Hạt thô (Ô `GEMM` `n >= 4096` hoặc Lớp Tràn Dung lượng):** Một phép `GEMM` $n \times n$ thực hiện $2n^3$ phép toán trên $3n^2$ byte (cường độ số học $O(n)$). Việc phân mảnh qua `TB5` hay `USB4` làm mất tốc độ và năng lượng bất cứ khi nào mô hình đã nằm gọn trong tập làm việc GPU của một máy chủ (`mac-ssi` `120B-Q3` `40 -> 22 tok/s`), nhưng thắng áp đảo khi hoặc **tràn dung lượng bộ nhớ** ($W_{\text{mem}} > M_1$, chẳng hạn các mô hình `400B-600B` trên `608 GB`) hoặc **thời hạn độ trễ ngặt nghèo** ($D < W / r_1$) đòi hỏi thông lượng các ô song song kết hợp cùng `Scrub` (`Freivalds`) hoặc `RAID 5` (`MDS` chẵn lẻ).
3. **Cấp 3: Hàm Năng lực / Cấu xạ Kỹ năng (Sandbox `LIQB1` / `WAIOS-SLS-ZC1`):** Các cấu xạ tự chứa (đầu vào `64 B` đến `256 KB`, biên nhận `BLAKE3` `32 B`) thực thi trong miền bảo vệ `seL4` hoặc hộp chứa `WASI` là **vùng tối ưu chính** cho túc số leo thang `RAID 1`, các phần tiếp tục suy đoán $K = 4$ và phát lại xuyên ISA `Hot Spare`.
4. **Cấp 4: Toàn Chương trình / Đơn vị Công việc Lô (`ssi run`, `HTCondor`, `BOINC`):** Không có rào chắn mạng giữa chừng khi thực thi; việc đặt toàn bộ công việc lên máy chủ rỗi có năng lượng thấp nhất phát sinh chi phí phụ trợ kết nối gần bằng không.

<div id="23-freedom-to-operate-fto-boundary-storageserver-rais-vs-algebraic-coded-compute" class="anchor-alias" aria-hidden="true"></div>

### 2.3 Ranh giới Tự do Hoạt động (`FTO`): `RAIS` Lưu trữ/Máy chủ so với Tính toán Mã hóa Đại số

Ranh giới kỹ thuật và pháp lý rạch ròi phân tách cơ chế dự phòng thiết bị lưu trữ/máy chủ với RAID Tính toán đại số:

- **Dự phòng thiết bị lưu trữ và máy chủ ảo (`RAIS`):** Bằng sáng chế đã cấp `US 12,710,880 B2` và đơn tiếp nối `US 2026/0377069 A1` chuyển nhượng cho *Deeply Human Inc.* ("Redundant Array of Independent Servers") đề cập đến việc phân phối và tái tạo **các khối dữ liệu lưu trữ, phân vùng trạng thái máy chủ ảo và các dải chẵn lẻ của bộ điều khiển lưu trữ** qua các thiết bị máy chủ nối mạng như một giải pháp thay thế chuyển đổi dự phòng phần cứng/lưu trữ cho RAID cấp đĩa.
- **RAID Tính toán đại số trên các cấu xạ vành chính xác:** Không một phần tử nguyên thủy nào trong nghiên cứu này phân dải các phân vùng đĩa thụ động hay ảnh khối máy ảo. Thay vào đó, RAID Tính toán đặt nền tảng trực tiếp trên **khoa học máy tính toán học thuộc phạm vi công cộng hàng thập kỷ qua**: kiểm chứng đồng nhất thức đa thức ma trận ngẫu nhiên (`Freivalds`, `1979` [14]), nội suy đa thức trên trường hữu hạn và giải mã định vị lỗi (`Reed & Solomon`, `1960` [10]; `Berlekamp & Welch`, `1986` [12]), tổng kiểm tra ma trận `ABFT` (`Huang & Abraham`, `1984` [15]), đại số tuyến tính phân tán mã hóa MDS (`Lee et al.`, `2018` [11]), `Lagrange Coded Computing` (`Yu et al.`, `2019` [13]), và vi nhân năng lực được kiểm chứng hình thức (`seL4`, `Klein et al.`, `2009` [16]). Việc vận hành trên các cấu xạ phi trạng thái giới hạn theo năng lực với kiểm chứng biên nhận `BLAKE3` và lập lịch năng lượng Landauer chiếm lĩnh một miền toán học trực giao dựa trên nghệ thuật tiền nhiệm.

---

<div id="3-thermodynamic-selection-rule-crossover-inequalities-and-the-7-step-policy-compiler" class="anchor-alias" aria-hidden="true"></div>

## 3. Quy tắc Lựa chọn Nhiệt động, Các Bất đẳng thức Chuyển giao và Trình biên dịch Chính sách 7 Bước

<div id="31-landauer-multiple-objective-equations-12-and-three-exact-crossover-inequalities" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Mục tiêu Bội số Landauer (`Phương trình 1-2`) và Ba Bất đẳng thức Chuyển giao Chính xác

Để xếp hạng các cơ chế chịu lỗi mà không dùng mẹo tùy tiện, mọi cơ chế ứng viên $s$ thỏa mãn hợp đồng lỗi/nút chậm mục tiêu $(f, S)$ và ranh giới bảo mật $\mathcal{C}$ đều được định giá theo **Bội số Landauer** không thứ nguyên $\Lambda_s$ so với sàn nhiệt động lực học cam kết bit ở nhiệt độ phòng (`300 K`) theo `CODATA 2022` ($k_B T_{\text{amb}} \ln 2 = 2.870979\text{ zJ/bit}$) [17]:

$$
\Lambda_s = \frac{E_s}{B \cdot k_B T_{\text{amb}} \ln 2} \tag{1}
$$

trong đó $B$ ký hiệu số bit đầu ra hữu ích được cam kết cho bên gọi và $E_s$ là tổng năng lượng kỳ vọng của cơ chế $s$ trong một lớp đo lường đồng nhất duy nhất (`measured_j`, `reported_j`, hoặc `est_j`). Trong số các cơ chế hợp lệ $\mathcal{S}_{\text{valid}}(f, S, \mathcal{C})$ đáp ứng trần lỗi không bị phát hiện còn sót $\varepsilon_{\text{accept}}$ và thời hạn độ trễ $D$, cơ chế tối ưu $s^*$ giải bài toán:

$$
s^* = \arg\min_{s \in \mathcal{S}_{\text{valid}}(f, S, \mathcal{C})} \Lambda_s \quad \text{subject to} \quad P_{\text{undetected}}(s) \le \varepsilon_{\text{accept}}, \quad T_{\text{makespan}}(s) \le D \tag{2}
$$

Đánh giá Phương trình `(2)` thu được **ba bất đẳng thức chuyển giao dạng đóng** (`/data/liquid-raid/policy-compiler-and-landauer.json`):

1. **Bất đẳng thức 1: Kiểm chứng trước (`Scrub`) vượt trội Chẵn lẻ Mã hóa (`RAID 5`) bất cứ khi nào tồn tại phép kiểm chứng bất đối xứng rẻ:**
   $$E_{\text{single}} + (2f + 1)E_{\text{verify}} + p_{\text{fault}} E_{\text{recover}} < \frac{K + 2f}{K} E_{\text{single}} + E_{\text{encode}} + p_{\text{fault}} E_{\text{decode}}$$
   Với `GEMM` $n \times n$ tại $n = 4096$, $f = 2$, và $p_{\text{fault}} = 10^{-3}$, $(2f+1) = 5$ phép kiểm tra Freivalds tiêu tốn $\frac{15}{4096} E_{\text{single}} = 0.00366 E_{\text{single}}$ cộng $0.002 E_{\text{single}}$ chi phí khôi phục kỳ vọng = **`1.0057×`**, đánh bại `MDS` $K = 8, N = 12$ (`1.503×`) tới **`33.1%`** và sao gương `5` chiều tĩnh (`5.000×`) tới **`79.89%`**.
2. **Bất đẳng thức 2: Chẵn lẻ Mã hóa (`RAID 5` / `RAID 6` `LCC`) vượt trội Sao gương Leo thang (`RAID 1`) khi phép kiểm chứng đòi hỏi tính lại và bậc đa thức $\deg$ nhỏ:**
   $$\frac{(K - 1)\deg + S + 2f + 1}{K} E_{\text{single}} + E_{\text{codec}} < \Bigl(3 + 2\bigl(1 - (1 - p_{\text{fault}})^3\bigr)\Bigr) E_{\text{single}}$$
   Khi không tồn tại bộ kiểm chứng dưới bậc ba (ví dụ luồng ma trận-vectơ hoặc khối đa thức đa tầng nơi phép kiểm tra đầu ra ngang bằng phép tính đầy đủ), `MDS` tuyến tính ($\deg = 1, S = 0, f = 2 \implies (K+4)/K = 1.50\times\text{-}2.00\times$) và `LCC` bậc hai ($\deg = 2, K = 4, f = 2 \implies 11/4 = 2.75\times$) thắng `Compare-3 -> 5` (`3.005×`), trong khi đa thức bậc ba trở lên ($\deg \ge 3 \implies 14/4 = 3.50\times > 3.005\times$) và các nhánh phi đa thức chuyển sang **`RAID 1` Sao gương Leo thang**.
3. **Bất đẳng thức 3: Phân dải `LP` theo Năng lực (`RAID 0`) chỉ kích hoạt khi tràn dung lượng hoặc thời hạn ngặt nghèo:**
   $$\text{Stripe to node } i > 1 \iff \bigl(W_{\text{mem}} > M_1\bigr) \;\lor\; \left(\frac{W}{r_1} > D\right), \quad x^* = \arg\min_{x \ge 0} \sum_{i=1}^{m} x_i (e_{\text{comp},i} + e_{\text{move},i}) \;\;\text{s.t.}\;\; \frac{x_i}{r_i} \le D,\; \sum_{i=1}^{m} x_i = W$$
   Vì $\sum_i (x_i / W)(e_{\text{comp},i} + e_{\text{move},i}) \ge \min_i e_{\text{comp},i}$, phân dải qua các liên kết từ xa có $e_{\text{move},i} > 0$ **không bao giờ** làm giảm năng lượng không ràng buộc khi nút $1$ đã sở hữu $e_{\text{comp},1}$ thấp nhất và đáp ứng thời hạn $D$.

<div id="32-seven-step-ordered-policy-compiler-contract---energy---latency---supply" class="anchor-alias" aria-hidden="true"></div>

### 3.2 Trình biên dịch Chính sách Có thứ tự Bảy Bước (`Hợp đồng -> Năng lượng -> Độ trễ -> Nguồn cung`)

Môi trường chạy biên dịch mọi bộ mô tả hạt nhân `.liq` hoặc `WAIOS-SLS-ZC1` qua một đường ống từ điển `7` bước tất định cưỡng chế thứ tự ưu tiên nghiêm ngặt (**`1. Hợp đồng & Năng lực -> 2. Năng lượng -> 3. Độ trễ -> 4. Nguồn cung`**):

1. **Bước 1 (`Cổng Hợp đồng / Năng lực`):** Xác minh các giới hạn tài nguyên `seL4` `CapDL` hoặc `WASI` tường minh; từ chối tức khắc quyền `POSIX` xung quanh (`admitted = false`).
2. **Bước 2 (`Cổng Tất định Vành Chính xác`):** Kiểm tra $H_{\text{proc}} = 0$. Các hạt nhân dấu phẩy động có độ trôi kết hợp `ULP` không thể dùng bỏ phiếu mã băm chính xác đa nhà cung cấp và bị ghim vào thực thi đơn kiến trúc hoặc các cận khoảng ([`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)).
3. **Bước 3 (`Cổng Bảo mật`):** Nếu đầu vào mang nhãn riêng tư/nhạy cảm, cấm phân mảnh ra bên ngoài không tin cậy; chọn `Scrub` tại chỗ trên phần cứng thuộc sở hữu (`~1.01×`) trừ khi ngân sách `FHE`/`zkML` tường minh ($10^3\text{-}10^5\times$) được cấp phép.
4. **Bước 4 (`Cổng Tuyến tính Đại số & Đủ điều kiện Chẵn lẻ`):** Kiểm tra entropy rẽ nhánh AST và bậc đa thức. Mọi nhánh phụ thuộc dữ liệu (`if`, phép kẹp giá trị, luồng điều khiển bảng tra cứu, hợp nhất bộ tách token, bước `SAT`/`LRAT`) đều ép **`parity_eligible = false`**, loại trừ vô điều kiện `RAID 5` và `RAID 6`.
5. **Bước 5 (`Tối thiểu hóa Năng lượng Landauer`):** Trong tất cả các cơ chế vượt qua Bước 1-4, chọn $s^*$ làm cực tiểu $\Lambda_s$ (`Scrub` $<$ `MDS` $<$ `deg-2 LCC` $<$ `Escalating Compare-3->5` $<$ `Static Always-5`).
6. **Bước 6 (`Phân dải LP theo Thời hạn`):** Giải Bất đẳng thức 3 (`solve_capability_lp`), chỉ đánh thức các nút từ xa theo thứ tự tăng dần của $e_{\text{comp},i} + e_{\text{move},i}$ vừa đủ để khép kín $D$ và $M_i$.
7. **Bước 7 (`Đa dạng Nguồn cung Đa Nhà cung cấp & Dự phòng Nóng`):** Phân bổ các hãng silicon riêng biệt (`Apple`, `AMD`, `Intel`, `NVIDIA`, `Qualcomm`) vào các khe túc số độc lập sao cho không một lỗi vi kiến trúc tương quan hay cú sốc nguồn cung đơn chip nào làm tổn hại cả cụm.

---

<div id="4-live-three-vendor-hardware-execution-phase-0-telemetry-phase-1-digests" class="anchor-alias" aria-hidden="true"></div>

## 4. Thực thi Trực tiếp trên Phần cứng Ba Nhà cung cấp (`Đo lường Pha 0` & `Mã băm Pha 1`)

<div id="41-replacing-tdp-utilization-phase-0-and-fixture-strings-phase-1-on-live-fleet-metal" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Thay thế `TDP × Mức sử dụng` (`Pha 0`) và Chuỗi Mẫu (`Pha 1`) trên Phần cứng Cụm Trực tiếp

Các ước lượng cụm sơ bộ trước đây thường xấp xỉ năng lượng qua `TDP × mức sử dụng` và kiểm thử các bộ tổ hợp túc số `#![no_std]` độc lập trong `ucb-silicon` trên các chuỗi mẫu tất định (`"mill-core-step-canonical"`). Để khép kín đồng thời cả hai khoảng trống:

- **`Pha 0` (Đo lường Bộ đếm Phần cứng Không cần Root):** Trên `macOS arm64`, bộ kiểm thử của chúng tôi truyền trực tiếp luồng đo năng lượng phần cứng `IOReport` `100 ms` không cần quyền root qua `macmon pipe` (`chip_power`, `cpu_power`, `gpu_power`, `sys_power` -> `reported_j`). Trên `Linux x86_64`, hệ thống đọc các bộ đếm microjoule gói phần cứng chính xác trước và sau khi thực thi hạt nhân từ `/sys/class/powercap/intel-rapl:0/energy_uj` cùng thông số `amdgpu` `25 ms` từ `/sys/class/hwmon/*/power1_average` (`reported_j`), dọn sạch mọi tệp biên dịch tạm trong `/tmp` khi thoát.
- **`Pha 1` (Thực thi Trực tiếp `W1`-`W4` & Túc số Ba Nhà cung cấp):** Vào ngày `2026-12-03 UTC`, các hạt nhân số nguyên C11 giống hệt nhau (`-O3`, `ARM64 NEON` gốc trên `Apple clang 21.0.0` so với `x86_64 AVX2` trên `Ubuntu clang 21.1.8`) đã được thực thi trực tiếp qua `SSH` trên ba máy vật lý từ ba hãng silicon đối thủ (`/data/liquid-raid/live-cross-vendor-digests.json`):
  1. **Nhà cung cấp 1 (`Apple`):** `Mac-Studio-M3-Ultra-256GB.local` (`Darwin 27.2.0 arm64`, **`Apple M3 Ultra`**, `256 GiB` `UMA`).
  2. **Nhà cung cấp 2 (`AMD`):** `framework-128gb-0001` (`Linux 7.0.0-44-generic x86_64`, **`AMD Ryzen AI Max+ 395 w/ Radeon 8060S`**, `128 GiB`).
  3. **Nhà cung cấp 3 (`Intel`):** `djc-asus-rog` (`Linux 7.0.0-43-generic x86_64`, **`13th Gen Intel Core i9-13900H`**).

| Tải công việc Trực tiếp (`Pha 1`) | `Apple M3 Ultra` (`arm64` `IOReport` `reported_j`) | `AMD Ryzen AI Max+ 395` (`x86_64` `RAPL` `reported_j`) | `Intel Core i9-13900H` (`x86_64` `RAPL` `reported_j`) | `BLAKE3` & `SHA-256` Giống hệt Trực tiếp 3 Hãng (`0` Bit Lệch) |
| :--- | :--- | :--- | :--- | :--- |
| **`W1` Cánh bướm `(3,4,5)` Chuẩn tắc** (`dim = 4096`, `12` lớp, `32 KB`) | **`0.027 ms`** (`0.0028 J` `reported_j`) | `0.095 ms` (`0.0888 J` `reported_j`) | `0.075 ms` (`0.1182 J` `reported_j`) | `BLAKE3`: `bd46d6925ab260c7...` · `SHA-256`: `e9a284015ea76a99...` (**3/3 + Python Chính xác**) |
| **`W1` Cánh bướm `8` Bộ ba Nối tiếp** (`dim = 4096`, `25,000` lượt nối chuỗi) | **`906.69 ms`** (**`99.31 J`**, `3.97 mJ/pass`) | `5,737.56 ms` (`331.15 J`, `13.25 mJ/pass`) | `5,509.07 ms` (`307.61 J`, `12.30 mJ/pass`) | `BLAKE3`: `8211a656f4e2e71d...` · `SHA-256`: `572ddcff86c5ac60...` (**3/3 Chính xác**) |
| **`W2` `Int8 × Ternary GEMM`** (`n = 512`, `160` lượt, `1.05 MB`) | **`360.31 ms`** (**`37.65 J`**, **`0.235 J/GEMM`**) | `2,822.83 ms` (`224.79 J`, `1.405 J/GEMM`) | `3,092.31 ms` (`105.98 J`, `0.662 J/GEMM`) | `BLAKE3`: `b65079d3e187634f...` · `SHA-256`: `97727dd81e7eefdd...` (**3/3 Chính xác**) |
| **`W3` `Int8 × Ternary GEMM` Chia ô** (ô `512 × 4096 × 4096`, `2` lượt, `8.39 MB`) | **`391.41 ms`** (**`37.33 J`**, **`18.66 J/tile`**) | `2,129.22 ms` (`130.59 J`, `65.30 J/tile`) | `2,478.74 ms` (`109.73 J`, `54.86 J/tile`) | `BLAKE3`: `b607557df922a974...` · `SHA-256`: `f15262d9b22491bf...` (**3/3 Chính xác**) |
| **`W4` Giải mã Nhân Nghiền `64` Token** (`d = 512`, `vocab = 4096`, `120` luồng = `7,680` tok) | `8,981.39 ms` (`922.39 J`, `120.1 mJ/tok`) | `5,761.30 ms` (`363.51 J`, `47.3 mJ/tok`) | **`5,167.70 ms`** (**`209.30 J`**, **`27.3 mJ/tok`**) | `BLAKE3`: `18db1da15ca03b7f...` · `SHA-256`: `de87a83f8651ec3a...` (**3/3 Chính xác**, token `[8,7,7,0,0,9,8,12...]`) |

Hai kết quả thực nghiệm nổi bật ngay lập tức (`Hình 2`):

1. **Đóng kín túc số 3 nhà cung cấp thực `3-of-4` ($f = 1$) và `3-of-5` ($f = 2$) (`10,000 / 10,000` phép thử):** Bởi vì `Apple`, `AMD` và `Intel` độc lập tạo ra mã băm `256` bit giống hệt nhau trên cả năm tải công việc (và `W1` khớp từng làn với tham chiếu Python thuần độc lập: `[497, 2661, -3975, 12552, -44752, -1273, -17272, 71496]`), việc đưa trực tiếp ba mã băm vật lý thực đó vào `resolve_bft_quorum_4` (`3` nhà cung cấp trực tiếp + `1` lỗi Byzantine) và `resolve_bft_quorum_5` (`3` nhà cung cấp trực tiếp + `2` lỗi Byzantine cấu kết hoặc độc lập đồng thời) chữa lành **`10,000 / 10,000` (`100.0%`)** hoán vị khe ngẫu nhiên đồng thời từ chối `100%` các ca chia rẽ `2-of-4` và vi phạm ba lỗi `2-of-5`.
2. **Bằng chứng thực tế cho thấy Đỉnh `TOPS` thất bại qua các hình thái tải:** `Apple M3 Ultra` thống trị các tải công việc `GEMM` có thể vectơ hóa SIMD và cánh bướm rộng `4096` (`W1`-`W3`) với **tốc độ tường nhanh hơn `5.4×` đến `7.8×`** và **`reported_j` thấp hơn `3.3×` đến `6.0×`** (`0.235 J` so với `1.405 J` trên `W2`). Thế nhưng ở `W4`, một vòng lặp tự hồi quy tuần tự thuần đơn lõi bị nghẽn bởi phép chia nguyên cắt cụt `64` bit, các lõi `x86_64` xung nhịp cao (`Intel Core i9-13900H` ở **`209.30 J`** và `AMD Ryzen AI Max+ 395` ở **`363.51 J`**) đánh bại `M3 Ultra` (`922.39 J`, nơi việc giữ tỉnh gói `UMA` `256 GB` `32` lõi chỉ cho một luồng vô hướng tiêu tốn `~102.7 W` công suất chip) với **`reported_j` thấp hơn `4.41×` và `2.54×`**. Chỉ các bảng `reported_j` / `measured_j` trực tiếp đánh chỉ mục theo tải công việc, chứ tuyệt đối không phải Đỉnh `TOPS`, mới điều hướng được cả `W3` lẫn `W4` về cực tiểu năng lượng thực sự của chúng.

![Hình 2: Biên nhận Trùng khớp Từng Bit trên Phần cứng Ba Nhà cung cấp Trực tiếp và Bộ chuẩn Tiêm Lỗi H0-H4](/figures/computational-raid/live-cross-vendor-quorum-and-falsifiers.svg)

---

<div id="5-falsifiable-evaluation-h0h4-and-negative-control-10000-trials-each" class="anchor-alias" aria-hidden="true"></div>

## 5. Đánh giá Có thể Bác bỏ: `H0`-`H4` và Kiểm chứng Âm (Mỗi mục `10,000` Phép thử)

Mọi giả thuyết trong `scripts/liquid-raid/run_computational_raid_experiments.py` (`master_seed = 20261203`, `10,000` phép thử mỗi cơ chế, phát lại tất định được xác minh qua `--verify-replay`) đều kiểm định một cổng định lượng cụ thể:

<div id="51-h0-escalating-mirror-compare-3---escalate-5-vs-always-5" class="anchor-alias" aria-hidden="true"></div>

### 5.1 `H0` Sao gương Leo thang (`Compare-3 -> Escalate-5` so với `Always-5`)

Dưới mô hình đe dọa Byzantine $f = 2$ trên một cụm `5` nhà cung cấp, việc ban đầu chỉ chạy `2` bản sao là không an toàn trước sự cấu kết vì hai nút Byzantine thông đồng có thể thống nhất trên một mã băm giả mạo. Việc chạy **`3` nút nhà cung cấp độc lập (`Compare-3`)** bịt kín lỗ hổng này bằng số học chuồng bồ câu: nếu có tối đa $f = 2$ nút trong cụm `5` nút bị lỗi, bất kỳ `3` nút đồng thuận nào cũng chứa ít nhất $3 - 2 = 1$ nút trung thực, khiến đồng thuận nhất trí `3` chiều trở nên chính xác mà không có chấp nhận sai. Chỉ khi Giai đoạn 1 ghi nhận sự bất đồng thì bộ điều phối mới đánh thức nút `4` và `5` để thực thi `resolve_bft_quorum_5` (`/data/liquid-raid/h0-escalating-mirror.json`):

- **`SDC` danh định ($p_{\text{fault}} = 10^{-3}$):** Leo thang ở `26 / 10,000` phép thử (`3.0052×` so với `5.000×` năng lượng đồng nhất = **giảm `39.90%`**, vượt ngưỡng `>= 35%`; và **giảm `72.89%` `reported_j`** [`1.196 J` so với `4.413 J`] khi sắp xếp `3` máy chủ có mức joule thấp nhất trước), với **`0 / 10,000` lỗi không bị phát hiện**.
- **Tấn công Byzantine `f = 2` cấu kết `5%` đối kháng + lỗi ngẫu nhiên $10^{-2}$:** Leo thang ở `765 / 10,000` phép thử, vẫn tiết kiệm **`36.94%` đồng nhất** và **`67.49%` không đồng nhất** với **`0 / 10,000` lỗi không bị phát hiện**. (Trong các cụm $f = 1$ không cấu kết, `Compare-2 -> Escalate-3` dùng `2.0022` bản sao = **thấp hơn `49.95%` so với `BFT` `4` chiều** và `33.26%` so với `Always-3`.)

<div id="52-h1-coded-parity-mds-coded-integerternary-gemm-over-mathbbf261-1" class="anchor-alias" aria-hidden="true"></div>

### 5.2 `H1` Chẵn lẻ Mã hóa (`GEMM` Số nguyên/Tam phân Mã hóa `MDS` trên $\mathbb{F}_{2^{61}-1}$)

Phân hoạch các kích hoạt `int8` $A$ thành $K$ khối hàng và tính các mảnh đa thức $\tilde{A}_s = \sum_{m=0}^{K-1} A_m x_s^m \pmod{2^{61}-1}$ trên $N = K + 2f$ nút thợ ($f = 2$) cho phép mỗi nút chỉ phải tính `1 / K` của một `GEMM`. Khi nhận về, một phép chiếu cột ngẫu nhiên mới $r \in \mathbb{F}_{2^{61}-1}^{n}$ thu gọn các hội chứng ma trận thành một từ mã Reed-Solomon 1D được giải qua bộ định vị lỗi Berlekamp-Welch (`berlekamp_welch_locate_2_errors`) theo sau bởi nội suy Lagrange chính xác (`/data/liquid-raid/h1-coded-matmul-mds.json`):

- **`K = 4, N = 8` ($f = 2$ lỗi Byzantine hoặc $2f = 4$ nút chậm):** Tiêu tốn **`2.0020×`** số phép toán `GEMM` đơn = **`0.4004×` năng lượng sao gương `5` chiều** (tiết kiệm `59.96%`, vượt ngưỡng `<= 0.5×`), khôi phục số nguyên có dấu chính xác trên **`10,000 / 10,000`** phép thử Byzantine không rõ vị trí và mất `4` mảnh (`0` sai hỏng không bị phát hiện).
- **`K = 8, N = 12` ($f = 2$ lỗi Byzantine hoặc $2f = 4$ nút chậm):** Tiêu tốn **`1.5029×`** số phép toán `GEMM` đơn = **`0.3006×` năng lượng sao gương `5` chiều** (tiết kiệm `69.94%`), tiếp tục đạt **`10,000 / 10,000`** lượt khôi phục khớp từng bit (`0` sai hỏng không bị phát hiện).

<div id="53-h2-verify-first-secret-seed-freivalds-vs-forged-huangabraham-abft" class="anchor-alias" aria-hidden="true"></div>

### 5.3 `H2` Kiểm chứng Trước (`Freivalds Hạt giống Bí mật` so với `ABFT Huang-Abraham` Bị giả mạo)

`ABFT` Huang-Abraham cổ điển [15] kiểm tra tổng hàng và tổng cột bằng một **vectơ trọng số cố định công khai** $\mathbf{1} = (1, \dots, 1)^T$. Qua `10,000` phép thử đối kháng (`/data/liquid-raid/h2-freivalds-verify-first.json`), kẻ tấn công chèn các nhiễu loạn bàn cờ $2 \times 2$ cân bằng ($\Delta_{i_1,j_1} = +\delta, \Delta_{i_1,j_2} = -\delta, \Delta_{i_2,j_1} = -\delta, \Delta_{i_2,j_2} = +\delta$) nằm đồng thời trong cả không gian rỗng phải và trái của $\mathbf{1}$:

- **`ABFT` Huang-Abraham vectơ cố định:** Chịu **`10,000 / 10,000` (`100.0%`) chấp nhận sai**; mọi ma trận bị làm hỏng đều âm thầm vượt qua cả hai bất biến tổng hàng và tổng cột.
- **Freivalds hạt giống bí mật sau cam kết ($2f + 1 = 5$ phép kiểm tra $\pmod{2^{61}-1}$):** Do $r^{(1)}, \dots, r^{(5)}$ được rút từ CSPRNG *sau khi* nút thợ đã cam kết $C'$, kẻ tấn công chỉ có xác suất qua mặt tối đa $(2^{61}-1)^{-5} = 1.53 \times 10^{-92}$. Freivalds hạt giống bí mật bắt gọn **`10,000 / 10,000` (`100.0%`)** ma trận giả mạo (`0` chấp nhận sai) ở mức **`1.0057×`** năng lượng chạy đơn với $n = 4096$ (`18.768 J` so với `18.663 J` trên `M3 Ultra`, **thấp hơn `79.89%` so với `Always-5`**) và **`1.0313×`** ở $n = 512$ (vượt xa ngưỡng `<< 1.2×`).

<div id="54-h3-capability-sized-lp-striping-vs-equal-split-and-mac-ssi-grounding" class="anchor-alias" aria-hidden="true"></div>

### 5.4 `H3` Phân dải `LP` Theo Năng lực so với Chia đều và Đối chiếu Thực tế `mac-ssi`

Việc giải bài toán `LP` năng lực trên các tốc độ `W3` thực đo của cụm (`Apple M3 Ultra` máy chủ `UltraFusion` cục bộ ở `5.110 tiles/s`, `18.663 J/tile`; `Apple M5 Max` qua `TB5` `10 GB/s` ở `3.450 tiles/s`, `21.820 J/tile` gồm `0.42 J` năng lượng di chuyển qua `TB5`; `AMD Ryzen AI Max+ 395` qua `USB4` `30 Gbps` ở `0.939 tiles/s`, `66.247 J/tile` gồm `0.95 J` năng lượng di chuyển; `/data/liquid-raid/h3-lp-capability-striping.json`) chứng minh cả hai vế của Bất đẳng thức 3:

1. **Thời hạn lỏng ($W = 100$ ô, $D = 25.0\text{ s} \ge 19.57\text{ s}$):** `LP` giao **`100.0%` cho `M3 Ultra` và `0.0%` cho các nút từ xa** (`1,866.3 J`), giải thích định lượng vì sao `mac-ssi` `ssi serve` tụt từ **`40 tok/s` (`M3 Ultra` `1` nút)** xuống **`22 tok/s` (`ggml-rpc` `3` nút)** khi `Super-120B-Q3` (`~66 GB`) vốn đã nằm gọn trong tập làm việc Metal `~238 GB` của một Studio `256 GB`.
2. **Thời hạn ngặt nghèo ($W = 100$ ô, $D = 14.0\text{ s} < 19.57\text{ s}$):** Thực thi trên một nút không thể đáp ứng $D$. Cách chia đều ngây thơ `Equal-Split` (`33.33` ô mỗi nút) bị kẹt sau nút chậm nhất (thời gian hoàn tất `35.49 s` = **`2.818 tiles/s`**, trễ `SLA` `14.0 s`!) trong khi đốt tới `3,557.7 J`. `LP` theo năng lực giao `71.54` ô cho `M3 Ultra`, `28.46` ô cho `M5 Max` (`TB5`), và `0.0` cho nút `USB4`, đáp ứng chính xác $D = 14.0\text{ s}$ (**`7.143 tiles/s` = nhanh gấp `2.535×` cận dưới của chia đều**) ở mức **`1,956.1 J` (giảm `45.02%` năng lượng**, và **tiết kiệm trung bình `44.83%`** trên `10,000` thời hạn ngặt nghèo ngẫu nhiên, vượt xa ngưỡng `> 15%`).

<div id="55-h4-15-single-chip-swap-shield-and-10000-trial-branchy-negative-control" class="anchor-alias" aria-hidden="true"></div>

### 5.5 `H4` Lá chắn Hoán đổi Một Chip `1.5×` và Kiểm chứng Âm Nhánh rẽ `10,000` Phép thử

- **`H4` (Lá chắn Nhiễu loạn Cụm `1 + 0.5/N`, `/data/liquid-raid/h4-chip-swap-shield.json`):** Cho `1` nút chịu mức tăng tốc thế hệ `1.5×` hoặc suy giảm/thay thế nguồn cung `1/1.5×` (`0.667×`) làm dao động một kiến trúc đơn chip ($N = 1$) tới **`+50.00%` / `-33.33%`** (dao động `>= 30%`). Trên một cụm Liquid RAID phân dải theo năng lực gồm $N$ nút, năng lực cụm tuân theo $1 + (\alpha - 1)/N$: **`+16.67%` / `-11.11%` ở $N = 3$** và **`+10.00%` / `-6.67%` ở $N = 5$**, với **`10,000 / 10,000` (`100.0%`) bất biến mã băm chuẩn `BLAKE3`**. Ngay cả mức tăng dự phóng `~10%-12%` `1T` và `~21%-27%` `MT` của `Apple M6` so với `M5` cũng chỉ làm dịch chuyển một cụm `5` nút khoảng `+4.2%-5.4%`, vô hiệu hóa thế độc quyền ép nâng cấp của một nhà cung cấp đơn lẻ.
- **Kiểm chứng Âm (`Loại trừ Chẵn lẻ Hạt nhân Rẽ nhánh`):** Kiểm thử `10,000` hạt nhân rẽ nhánh phi tuyến (`json_wai2_strict_parser`, `sel4_capdl_commit_gate`, `bpe_branch_tokenizer`, `rup_lrat_clause_checker`, `conditional_cinder_rollback`), Bước 4 của trình biên dịch chính sách đặt **`parity_eligible = false` trên `10,000 / 10,000` (`100.0%`)** (`0` định tuyến sai), trong khi việc ép buộc chẵn lẻ tuyến tính $g(x_1 + x_2) \stackrel{?}{=} g(x_1) + g(x_2)$ lên các toán tử rẽ nhánh từng khúc thất bại ở **`10,000 / 10,000` (`100.0%`)** phép kiểm tra đại số.
- **Kiểm tra Sai phân Đặc tả Phòng sạch & Phép dò Lỗi lấy mẫu Đo lường Đột biến:** Mở rộng Mục 5 với hai phép dò bác bỏ cấu trúc xác nhận rõ điều mà bỏ phiếu lúc chạy bắt được và điều nó không thể bắt: (1) một bộ tham chiếu Phòng sạch Python/C89 độc lập (`2,000 / 2,000` khớp `Freivalds` + `LCC` `K=4,N=8`) ghép cặp với các lỗi cấp đặc tả được tiêm từ Knight & Leveson [28] (`3,000` phép thử) chứng minh bỏ phiếu `N=3` lúc chạy bỏ sót **`3,000 / 3,000` (`100%`)** lỗi đồng dạng do dùng chung đặc tả (ví dụ ranh giới lệch một đơn vị hoặc phép kẹp `i32` ngầm), trong khi kiểm chứng sai phân `Spec ⊥ Impl` bắt được **`3,000 / 3,000` (`100%`)** ([`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json)); và (2) mô phỏng một sóng vuông tính toán đột biến `2 ms` `120 W` / `18 ms` `15 W` (`255.0 J` năng lượng thực) chứng minh việc lấy mẫu kiểu thăm dò `10-50 Hz` (kiểu `nvidia-smi`, Yang, Adamek & Armour [29]; `MLPerf Power` [30]; `Hawkeye` [31]; `Gupta et al.` [32]; `Schöne et al.` [33]) chịu sai số trùng phổ lên tới **`370.59%`**, trong khi các bộ tích lũy tích phân `reported_j` giữ sai số trong khoảng **`0.0016%`** và điện trở shunt phần cứng `10 kHz` nằm trong **`0.0%`** ([`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json)).

![Hình 3: Lựa chọn Cơ chế Theo Bội số Landauer, Trình biên dịch Chính sách Có thứ tự 7 Bước và Bảng tiêu chí Mua sắm Hậu TOPS](/figures/computational-raid/landauer-policy-compiler-and-procurement.svg)

---

<div id="6-post-tops-hardware-procurement-rubric-and-2026-frontier-landscape" class="anchor-alias" aria-hidden="true"></div>

## 6. Bảng tiêu chí Mua sắm Phần cứng Hậu `TOPS` và Bức tranh Tiên phong 2026

<div id="61-replacing-peak-tops-with-a-five-axis-procurement-rubric" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Thay thế Đỉnh `TOPS` bằng Bảng tiêu chí Mua sắm Năm Trục

Đỉnh `TOPS` bỏ qua khả năng lưu trú bộ nhớ, các vực thẳm kết nối, chi phí kiểm chứng và công suất nhàn rỗi của gói chip. RAID Tính toán thay thế Đỉnh `TOPS` bằng năm tọa độ mua sắm đo được (`Hình 3`):

1. **Joule Đã xác minh trên mỗi Tác vụ ($J_{\text{verified}}$ theo Lớp Tải công việc):** Đo `measured_j` hoặc `reported_j` bao gồm cả chi phí kiểm chứng Freivalds/MDS/túc số trên cả ô dày đặc (`W3`) và luồng điều khiển tuần tự (`W4`).
2. **Đô la Tập làm việc Bộ tăng tốc Khả dụng (`$ / Working-Set GB`):** Như `plan_shards` của `mac-ssi` đã chứng minh trên phần cứng, Metal trên macOS giới hạn tập làm việc bộ đệm GPU khả dụng ở `75%-93%` `RAM` vật lý trừ đi khoảng dự phòng `KV` và bộ nhớ nháp. Mua sắm phải định giá theo **gigabyte tập làm việc không bị `OOM` thực sự dùng được**, không bao giờ theo `RAM` ghi trên nhãn, và phải tuân thủ số học chính xác: một **`Apple M5 Ultra` Mac Studio `512 GB` (`$22,299`, `Hãng công bố`)** tương đương bộ nhớ thô của **`8` máy `M5 Pro` Mac mini `64 GB` (`8 × 64 GB = 512 GB`; còn `5 × 64 GB = 320 GB`, không phải `512 GB`)**, đồng thời tránh được `7` vực thẳm băng thông `TB5` bên ngoài `250×` bất cứ khi nào một mô hình `350B-450B` nằm gọn trong một gói `UltraFusion` `512 GB` duy nhất!
3. **Tỷ số Băng thông Gói-trên-Kết cấu & Năng lượng Di chuyển ($B_{\text{pkg}} / B_{\text{link}}, e_{\text{move}}$):** Đối chiếu `UltraFusion` trên gói `2.5 TB/s` với `TB5` trực tiếp `10 GB/s` (`hop_limit = 1` cho `RDMA`, không qua hub) và các cụm bộ nhớ quang học quy mô tủ máy như **cụm bộ nhớ `CXL` quang tử `16 TB` của `Marvell` / `Penguin Solutions` tại `SC26`** (`Hãng công bố`).
4. **Đo lường Không cần Root & Thông lượng Số nguyên Vành Chính xác:** Yêu cầu có các đường đo `IOReport`, `RAPL` hoặc `INA238` truy cập được song hành với các đường ống `int8`/`int32`/`int64` tốc độ cao không mắc tính phi kết hợp của `FMA` dấu phẩy động.
5. **Tính Độc lập Lỗi Đa Nhà cung cấp (`>= 3` Hãng Silicon Riêng biệt):** Không bao giờ lấp đầy mọi khe của một túc số `RAID 1` hay `RAID 5` từ một xưởng đúc, vi kiến trúc hay hậu kỳ trình biên dịch duy nhất.

<div id="62-situating-computational-raid-against-20242026-research-and-silicon-milestones" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Định vị RAID Tính toán so với các Cột mốc Nghiên cứu và Silicon 2024-2026

| Bộ chuẩn / Hệ thống 2024-2026 | Chỉ số chính & phân lớp công bố | Quan hệ cấu trúc với RAID Tính toán |
| :--- | :--- | :--- |
| **`Taalas HC1` (`AMD` mua lại `$2.9B`, 17/11/2026)** [18] | `53B` transistor, diện tích quang khắc `815 mm²`, trọng số mask-`ROM` `3/6` bit, `2.5 kW/server` (`Hãng công bố`; các con số không chính thức `200 W/chip` vẫn **chưa kiểm chứng**) | Chứng minh giới hạn vật lý của chuyên biệt hóa không nạp trọng số (`~17,000 tok/s`), nhưng đánh đổi **toàn bộ tính lưu chất** (mọi chỉnh sửa trọng số đều đòi hỏi mặt nạ wafer mới); Nhân Nghiền Lỏng + `RAID` đạt được chuyên biệt hóa lúc chạy ngay trên silicon đa dụng thuộc sở hữu cá nhân |
| **`HeteroMosaic`** (`UIUC-ChenLab`, `MICRO 2026`) [19] | Mô hình hóa cận trên kiến trúc trên các bức khảm bộ tăng tốc không đồng nhất (`Tài liệu / Đã công bố`) | Thiết lập các trần lập lịch không đồng nhất lý thuyết trong mô phỏng; RAID Tính toán bổ sung mã băm `H_proc = 0` trực tiếp đa nhà cung cấp trên phần cứng thật, chi phí phạt di chuyển `TB5`/`USB4` và cơ chế khôi phục Byzantine |
| **`EPFL uBFT`** (`ASPLOS 2023`) [20] & **`Chop Chop`** (`OSDI 2024`) [21] | `uBFT`: nhân bản máy trạng thái BFT độ trễ đuôi `RDMA` **`~10 µs`**; `Chop Chop`: sắp thứ tự BFT **`43.6M msg/s`** ở độ trễ lô **`3.6 s`** (`Tài liệu / Đã công bố`) | Giải quyết **đồng thuận/sắp thứ tự thông điệp** ở hai cực đối lập độ trễ-với-thông lượng, nhưng vẫn bắt buộc các bản sao phải thực thi chuyển đổi trạng thái `2f + 1` lần; `RAID 5` (`MDS`) và `Scrub` (`Freivalds`) cắt giảm *phần thực thi tính toán* từ `5×` xuống còn `1.006×-1.503×` |
| **`Contagion`** (`DISC 2019`) [22] | Đồng thuận Byzantine xác suất không lãnh đạo trong **`O(log N)`** mẫu thông điệp không cần khóa toàn cục tất định (`Tài liệu / Đã công bố`) | Bổ trợ cho lan truyền bán dàn `CALM` khi mở rộng việc truyền tin biên nhận `Compare-3 -> 5` sang các cụm ngang hàng lớn mà không vướng nút thắt bộ điều phối |
| **`ParaVerser`** (`2025`) [23] & **`MEEK`** (`DAC 2025`) [24] | Kiểm tra thực thi cấp lõi đa lõi/không đồng nhất (`MEEK`) và kiểm chứng đa dạng song song (`ParaVerser`) chống `SDC` trên silicon (`Tài liệu / Đã công bố`) | Bắt `SDC` nội chip thông qua các lõi kiểm tra cục bộ; RAID Tính toán nâng tầm kiểm tra lên quy mô xuyên suốt các hãng chip độc lập (`Apple + AMD + Intel`) và mã đại số `GF(2^{61}-1)` |
| **`CENTAUR`** (`IEEE A-SSCC 2025`) [25] & **`Occamy`** (`ETH Zürich`, `2024-2025`) [26] | `CENTAUR`: khối `CIM` độ chính xác hỗn hợp **`38.5 TFLOPS/W`**; `Occamy`: **`432` lõi `RV32G`** hai chiplet + `HBM2e` (`Tài liệu / Đã công bố`) | Các chiplet tính toán có $\Lambda_s$ siêu thấp thế hệ kế tiếp và các vi xử lý nhiều lõi `RISC-V` mở lắp thẳng vào Bước 5 và Bước 7 của trình biên dịch chính sách RAID Tính toán mà không cần viết lại hợp đồng `.liq` |

---

<div id="7-pre-registered-falsifiers-craid-f0craid-f6-and-reproducible-manifest" class="anchor-alias" aria-hidden="true"></div>

## 7. Các Tiêu chí Bác bỏ Đăng ký trước (`CRAID-F0`-`CRAID-F6`) và Danh mục Tái lập

Toàn bộ `7` tiêu chí bác bỏ đăng ký trước và `11` hiện vật JSON định địa chỉ theo nội dung dưới `/data/liquid-raid/` đều tái lập khớp từng bit qua `python3 scripts/liquid-raid/run_computational_raid_experiments.py --verify-replay` (`REPLAY_OK: 11/11`, tệp kê khai `sha256: b2d976cf9ce3a85f4e3456f76c1e3efc95311bbb6e9b22ebae5bde828e713041`):

| Mã Tiêu chí | Giả thuyết & Ngưỡng Bác bỏ Cụ thể | Kết quả Đo được (`10,000` Phép thử / Phần cứng Trực tiếp) | Phán quyết |
| :--- | :--- | :--- | :--- |
| **`CRAID-F0`** | Thực thi trực tiếp `W1`-`W4` trên `Apple ARM64`, `AMD Zen 5` và `Intel x86_64` phải khớp `0` bit (`SHA-256` & `BLAKE3`) và chữa lành `10,000 / 10,000` túc số mã băm trực tiếp `3-of-4` và `3-of-5` | `5 / 5` tải công việc trực tiếp khớp từng bit qua `3` hãng + tham chiếu Python; `10,000 / 10,000` lượt chữa lành `BFT`; thu nhận đầy đủ `reported_j` từ `IOReport` & `RAPL` | `PASS` |
| **`CRAID-F1`** | `H0` `Compare-3 -> Escalate-5` phải cắt giảm năng lượng `Always-5` tối thiểu `>= 35%` với `0 / 10,000` lỗi không bị phát hiện dưới kịch bản cấu kết $f \le 2$ | Giảm **`39.90%` đồng nhất** & **`72.89%` sắp theo joule** ($p = 10^{-3}$); `36.94%` dưới `5%` cấu kết chủ động; `0 / 10,000` bỏ lọt | `PASS` |
| **`CRAID-F2`** | `H1` `GEMM` mã hóa `MDS` ($K=4,N=8$ & $K=8,N=12$) phải chạy ở mức `<= 0.5×` năng lượng sao gương `5` chiều với `0 / 10,000` sai hỏng bị bỏ lọt | **`0.4004×`** ($K=4,N=8$) và **`0.3006×`** ($K=8,N=12$) so với sao gương `5` chiều; **`0 / 10,000`** lỗi Byzantine hay mất `4` mảnh | `PASS` |
| **`CRAID-F3`** | `H2` các ma trận giả mạo không gian rỗng phải đánh lừa được `ABFT` vectơ cố định trong khi Freivalds hạt giống bí mật `2f+1` bắt trọn `10,000 / 10,000` ở mức `< 1.2×` năng lượng | `ABFT` cố định: **`10,000 / 10,000` chấp nhận sai (`100%`)**; Freivalds bí mật: **bắt trọn `10,000 / 10,000`** ở **`1.0057×`** ($n=4096$) / **`1.0313×`** ($n=512$) | `PASS` |
| **`CRAID-F4`** | `H3` `LP` năng lực phải gán `0` dải từ xa dưới $D$ lỏng và đánh bại chia đều hơn `> 15%` năng lượng + thông lượng cao hơn dưới $D$ ngặt | `0%` từ xa dưới $D$ lỏng (chẩn đoán `mac-ssi` `40 -> 22 tok/s`); **giảm `45.02%` năng lượng** (trung bình quét `10k` là `44.83%`) & **thông lượng `2.535×`** so với chia đều | `PASS` |
| **`CRAID-F5`** | `H4` hoán đổi chip `1.5×` / `0.667×` phải làm $N=1$ dao động `>= 30%` trong khi chặn $N=3, 5$ ở mức $1 + (\alpha - 1)/N$ với `100%` bất biến mã băm | $N=1$: `+50.0% / -33.3%`; $N=3$: **`+16.67% / -11.11%`**; $N=5$: **`+10.00% / -6.67%`**; **`10,000 / 10,000` mã `BLAKE3` chính xác** | `PASS` |
| **`CRAID-F6`** | Kiểm chứng Âm: trình biên dịch `7` bước phải định tuyến `10,000 / 10,000` hạt nhân phân tích cú pháp/cam kết rẽ nhánh về `parity_eligible = false` | **`0 / 10,000` định tuyến sai** (`100%` `parity_eligible = false`); ép chẵn lẻ tuyến tính thất bại `10,000 / 10,000` phép kiểm tra đại số | `PASS` |

| Đường dẫn Hiện vật (`/data/liquid-raid/`) | Kích thước (`B`) | Tiền tố `SHA-256` | Nội dung Khoa học & Phần cứng |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-raid/live-cross-vendor-digests.json`](/data/liquid-raid/live-cross-vendor-digests.json) | `16,285` | `25f9f065b9b77afc...` | Biên nhận phần cứng `SSH` trực tiếp (`Apple M3 Ultra`, `AMD Ryzen AI Max+ 395`, `Intel Core i9-13900H`), `reported_j` `IOReport`/`RAPL`, túc số mã băm trực tiếp `3-of-4` & `3-of-5` `10,000` phép thử |
| [`/data/liquid-raid/h0-escalating-mirror.json`](/data/liquid-raid/h0-escalating-mirror.json) | `2,469` | `f3218a9a963ad503...` | `H0` `Compare-3 -> Escalate-5` so với `Always-5` (tiết kiệm `39.90%` đồng nhất / `72.89%` không đồng nhất, `0 / 10,000` bỏ lọt) |
| [`/data/liquid-raid/h1-coded-matmul-mds.json`](/data/liquid-raid/h1-coded-matmul-mds.json) | `1,633` | `a32a8c9c6f12880b...` | `H1` `GEMM` mã hóa `MDS` Reed-Solomon trên $\mathbb{F}_{2^{61}-1}$ (`0.3006×` & `0.4004×` của `5` chiều, Berlekamp-Welch `10,000 / 10,000`) |
| [`/data/liquid-raid/h2-freivalds-verify-first.json`](/data/liquid-raid/h2-freivalds-verify-first.json) | `1,074` | `757719cf0f02eb46...` | `H2` `10,000` ma trận giả mạo không gian rỗng (`100%` thất bại của `ABFT` cố định so với `100%` bắt lỗi của Freivalds hạt giống bí mật ở `1.0057×`) |
| [`/data/liquid-raid/h3-lp-capability-striping.json`](/data/liquid-raid/h3-lp-capability-striping.json) | `2,946` | `57c59402349ee3cf...` | Bộ giải `LP` năng lực `H3`, năng lượng di chuyển `TB5`/`USB4`, chẩn đoán `mac-ssi` `40 -> 22 tok/s`, `10,000` phép thử thời hạn ngặt |
| [`/data/liquid-raid/h4-chip-swap-shield.json`](/data/liquid-raid/h4-chip-swap-shield.json) | `1,932` | `c84507a1f1d33120...` | Quét nhiễu loạn hoán đổi một chip `H4` `1.5×` và `1/1.5×` trên $N = 1, 3, 5$ (`100%` bất biến mã băm chuẩn) |
| [`/data/liquid-raid/policy-compiler-and-landauer.json`](/data/liquid-raid/policy-compiler-and-landauer.json) | `3,214` | `48dc7747ca9b1227...` | Bội số Landauer `300 K` $\Lambda_s$, `3` bất đẳng thức chuyển giao, trình biên dịch `7` bước và Kiểm chứng Âm rẽ nhánh `10,000` phép thử |
| [`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json) | - | Đã đăng ký trong manifest | Kiểm tra bộ tham chiếu Phòng sạch `2,000` phép thử + chứng minh `Spec ⊥ Impl` lỗi đồng dạng Knight & Leveson `3,000` phép thử |
| [`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json) | - | Đã đăng ký trong manifest | Trùng phổ `2 ms` `120 W` / `18 ms` `15 W` (`370.59%` thăm dò thô so với `0.0016%` bộ đếm tích phân) |
| [`/data/liquid-raid/falsifier-report-craid.json`](/data/liquid-raid/falsifier-report-craid.json) | `3,189` | `881454e59bdf442f...` | Sổ cái phán quyết xác minh chính `CRAID-F0`-`CRAID-F6` (`7 / 7 PASS`) |
| [`/data/liquid-raid/manifest.json`](/data/liquid-raid/manifest.json) | - | `b2d976cf9ce3a85f...` | Tệp kê khai `SHA-256` và `BLAKE3` định địa chỉ theo nội dung trên toàn bộ `10` hiện vật dữ liệu |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Tài liệu tham khảo

<ol data-refs="1">
  <li>C. Gentry, "Fully homomorphic encryption using ideal lattices," in <i>Proceedings of the 41st Annual ACM Symposium on Theory of Computing (STOC)</i>, pp. 169-178, 2009. doi:<a href="https://doi.org/10.1145/1536414.1536440">10.1145/1536414.1536440</a></li>
  <li>A. Barak and A. Shiloh, "A distributed load-balancing policy for a multicomputer," <i>Software: Practice and Experience</i>, vol. 15, no. 9, pp. 901-913, 1985. doi:<a href="https://doi.org/10.1002/spe.4380150905">10.1002/spe.4380150905</a></li>
  <li>J. K. Ousterhout, A. R. Cherenson, F. Douglis, M. N. Nelson, and B. B. Welch, "The Sprite network operating system," <i>IEEE Computer</i>, vol. 21, no. 2, pp. 23-36, 1988. doi:<a href="https://doi.org/10.1109/2.16">10.1109/2.16</a></li>
  <li>A. S. Tanenbaum, R. van Renesse, H. van Staveren, G. J. Sharp, and S. J. Mullender, "Experiences with the Amoeba distributed operating system," <i>Communications of the ACM</i>, vol. 33, no. 12, pp. 46-63, 1990. doi:<a href="https://doi.org/10.1145/96267.96281">10.1145/96267.96281</a></li>
  <li>R. Pike, D. Presotto, S. Dorward, B. Flandrena, K. Thompson, H. Trickey, and P. Winterbottom, "Plan 9 from Bell Labs," <i>Computing Systems</i>, vol. 8, no. 3, pp. 221-254, 1995.</li>
  <li>C. Morin, R. Lottiaux, G. Vallée, P. Gallard, G. Utard, R. Badrinath, and L. Rilling, "Kerrighed: A single system image cluster operating system for high performance computing," in <i>Euro-Par 2003 Parallel Processing</i>, Springer LNCS vol. 2790, pp. 1291-1294, 2003. doi:<a href="https://doi.org/10.1007/978-3-540-45209-6_175">10.1007/978-3-540-45209-6_175</a></li>
  <li>M. J. Litzkow, M. Livny, and M. W. Mutka, "Condor - A hunter of idle workstations," in <i>Proceedings of the 8th International Conference on Distributed Computing Systems (ICDCS)</i>, pp. 104-111, 1988. doi:<a href="https://doi.org/10.1109/DCS.1988.12507">10.1109/DCS.1988.12507</a></li>
  <li>D. P. Anderson, "BOINC: A system for public-resource computing and storage," in <i>Proceedings of the 5th IEEE/ACM International Workshop on Grid Computing</i>, pp. 4-10, 2004. doi:<a href="https://doi.org/10.1109/GRID.2004.14">10.1109/GRID.2004.14</a></li>
  <li>D. A. Patterson, G. Gibson, and R. H. Katz, "A case for redundant arrays of inexpensive disks (RAID)," in <i>Proceedings of ACM SIGMOD</i>, pp. 109-116, 1988. doi:<a href="https://doi.org/10.1145/50202.50214">10.1145/50202.50214</a></li>
  <li>I. S. Reed and G. Solomon, "Polynomial codes over certain finite fields," <i>Journal of the Society for Industrial and Applied Mathematics</i>, vol. 8, no. 2, pp. 300-304, 1960. doi:<a href="https://doi.org/10.1137/0108018">10.1137/0108018</a></li>
  <li>K. Lee, M. Lam, R. Pedarsani, D. Papailiopoulos, and K. Ramchandran, "Speeding up distributed machine learning using codes," <i>IEEE Transactions on Information Theory</i>, vol. 64, no. 3, pp. 1514-1529, 2018. doi:<a href="https://doi.org/10.1109/TIT.2017.2736066">10.1109/TIT.2017.2736066</a></li>
  <li>E. R. Berlekamp and L. R. Welch, "Error correction for algebraic block codes," U.S. Patent 4,633,470, Dec. 30, 1986 (expired into public domain).</li>
  <li>Q. Yu, S. Li, N. Raviv, S. M. M. Kalan, M. Soltanolkotabi, and S. A. Avestimehr, "Lagrange coded computing: Optimal design for resiliency, security, and privacy," in <i>Proceedings of AISTATS</i>, PMLR vol. 89, pp. 1215-1225, 2019. arXiv:<a href="https://arxiv.org/abs/1806.00939">1806.00939</a></li>
  <li>R. Freivalds, "Fast probabilistic algorithms," in <i>Mathematical Foundations of Computer Science (MFCS)</i>, Springer LNCS vol. 74, pp. 57-69, 1979. doi:<a href="https://doi.org/10.1007/3-540-09526-8_5">10.1007/3-540-09526-8_5</a></li>
  <li>K.-H. Huang and J. A. Abraham, "Algorithm-based fault tolerance for matrix operations," <i>IEEE Transactions on Computers</i>, vol. C-33, no. 6, pp. 518-528, 1984. doi:<a href="https://doi.org/10.1109/TC.1984.1676475">10.1109/TC.1984.1676475</a></li>
  <li>G. Klein et al., "seL4: Formal verification of an OS kernel," in <i>Proceedings of the ACM SIGOPS 22nd Symposium on Operating Systems Principles (SOSP)</i>, pp. 207-220, 2009. doi:<a href="https://doi.org/10.1145/1629575.1629596">10.1145/1629575.1629596</a></li>
  <li>R. Landauer, "Irreversibility and Heat Generation in the Computing Process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183-191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>Advanced Micro Devices (AMD) and Taalas Inc., "AMD acquisition of Taalas ($2.9B, Nov. 17, 2026) and HC1 53B-transistor 815 mm² mask-ROM 3/6-bit inference server disclosures (2.5 kW/server)," corporate and technical disclosures, 2025-2026.</li>
  <li>UIUC ChenLab, "HeteroMosaic: Upper-bound modeling and scheduling across heterogeneous accelerator mosaics," in <i>Proceedings of the 59th IEEE/ACM International Symposium on Microarchitecture (MICRO)</i>, 2026.</li>
  <li>M. K. Aguilera, R. Guerraoui, A. Murat, A. Xygkis, I. Zablotchi, et al., "uBFT: Microsecond-scale BFT using disaggregated memory," in <i>Proceedings of ACM ASPLOS</i>, vol. 2, pp. 862-877, 2023. doi:<a href="https://doi.org/10.1145/3575693.3575732">10.1145/3575693.3575732</a></li>
  <li>M. Chambon, R. Guerraoui, M. Pavlovic, and A. Xygkis, "Chop Chop: Byzantine atomic broadcast to the network limit," in <i>18th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 429-447, 2024.</li>
  <li>R. Guerraoui, P. Kuznetsov, M. Monti, M. Pavlovic, and D.-A. Seredinschi, "Scalable Byzantine reliable broadcast ( and Contagion probabilistic consensus)," in <i>33rd International Symposium on Distributed Computing (DISC)</i>, LIPIcs vol. 146, pp. 22:1-22:16, 2019. doi:<a href="https://doi.org/10.4230/LIPIcs.DISC.2019.22">10.4230/LIPIcs.DISC.2019.22</a></li>
  <li>ParaVerser Authors, "ParaVerser: Parallelized diverse verification for silent data corruption resilience," architecture and dependability technical report, 2025.</li>
  <li>MEEK Authors, "MEEK: Low-overhead heterogeneous core execution checking against silent data corruption," in <i>Proceedings of the 62nd ACM/IEEE Design Automation Conference (DAC)</i>, 2025.</li>
  <li>CENTAUR Authors, "CENTAUR: A 38.5-TFLOPS/W energy-efficient compute-in-memory accelerator," in <i>Proceedings of the IEEE Asian Solid-State Circuits Conference (A-SSCC)</i>, 2025.</li>
  <li>G. Paulin, P. Scheffler, T. Benz, M. Cavalcante, T. Fischer, M. Eggimann, Y. Zhang, N. Wistoff, L. Bertaccini, L. Colagrande, G. Ottavi, F. K. Gürkaynak, D. Rossi, and L. Benini, "Occamy: A 432-core 28.1-DP-GFLOP/s/W 83%-FPU-utilization dual-chiplet, dual-HBM2E RISC-V-based accelerator for stencil and sparse linear algebra Computations in 12-nm FinFET," <i>IEEE Journal of Solid-State Circuits</i>, vol. 60, no. 1, pp. 181-195, 2025. doi:<a href="https://doi.org/10.1109/JSSC.2024.3443235">10.1109/JSSC.2024.3443235</a></li>
  <li>United Nations Department of Economic and Social Affairs, Population Division, <i>World Population Prospects 2024 (WPP 2024)</i>, mid-2026 global population series (8.301 billion), 2024; Marvell Technology and Penguin Solutions, "16 TB optical CXL photonic memory pool demonstration," <i>Supercomputing (SC26)</i> disclosures, Nov. 2026.</li>
  <li>J. C. Knight and N. G. Leveson, "An experimental evaluation of the assumption of independence in multiversion programming," <i>IEEE Transactions on Software Engineering</i>, vol. SE-12, no. 1, pp. 96-109, 1986. doi:<a href="https://doi.org/10.1109/TSE.1986.6312924">10.1109/TSE.1986.6312924</a></li>
  <li>Z. Yang, K. Adamek, and W. Armour, "Part-time Power Measurements: nvidia-smi's Lack of Attention," <i>arXiv</i>:2312.02741, 2023. doi:<a href="https://doi.org/10.48550/arXiv.2312.02741">10.48550/arXiv.2312.02741</a></li>
  <li>A. Tschand et al., "MLPerf Power: Benchmarking the Energy Efficiency of Machine Learning Systems from Microwatts to Megawatts for Sustainable AI," <i>arXiv</i>:2410.12032, 2024. doi:<a href="https://doi.org/10.48550/arXiv.2410.12032">10.48550/arXiv.2410.12032</a></li>
  <li>E. Badash et al., "Hawkeye: Reproducing GPU-Level Non-Determinism," <i>arXiv</i>:2603.20421, 2026. doi:<a href="https://doi.org/10.48550/arXiv.2603.20421">10.48550/arXiv.2603.20421</a></li>
  <li>S. Gupta, J. Hellings, S. Rahnama, X. Yao, and M. Sadoghi, "Dissecting BFT Consensus: In Trusted Components we Trust!," <i>arXiv</i>:2202.01354, 2022. doi:<a href="https://doi.org/10.48550/arXiv.2202.01354">10.48550/arXiv.2202.01354</a></li>
  <li>R. Sch&ouml;ne, T. Ilsche, M. Bielert, F. Velten, M. Schmidl, and D. Hackenberg, "Energy Efficiency Aspects of the AMD Zen 2 Architecture," <i>arXiv</i>:2108.00808, 2021. doi:<a href="https://doi.org/10.48550/arXiv.2108.00808">10.48550/arXiv.2108.00808</a></li>
</ol>
