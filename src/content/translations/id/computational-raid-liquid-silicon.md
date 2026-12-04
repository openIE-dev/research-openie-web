---
title: "RAID Komputasional untuk Silikon Cair: Striping Sandbox Berbasis Kapabilitas, Kuorum Berjenjang, Aljabar Linear Terkode, dan Pemilihan Skema Termodinamika Lintas Perangkat Keras Heterogen"
deck: "Mengganti replikasi lima arah statis dan pengadaan berbasis puncak tera-operasi per detik (TOPS) dengan disiplin aljabar dan termodinamika Computational Redundant Array of Independent Disks (RAID) bagi komputer heterogen milik sendiri, yang menyatukan sandbox terisolasi-kapabilitas, eksekusi eksak-bit tiga-vendor secara langsung di Apple Arm 64-bit (ARM64), Advanced Micro Devices (AMD) Zen 5, dan Intel x86_64, kuorum Bizantium berjenjang, perkalian matriks terkode Reed-Solomon dan Lagrange, verifikasi Freivalds berbiji rahasia pasca-komit, serta striping pemrograman linear berbasis tenggat."
lang: "id"
source: "computational-raid-liquid-silicon"
complete: true
---

<div id="computational-raid-for-liquid-silicon-capability-sandboxed-striping-escalating-quorums-coded-linear-algebra-and-thermodynamic-scheme-selection-across-heterogeneous-hardware" class="anchor-alias" aria-hidden="true"></div>

*{{revision}}. Studi jalur Cair pendamping: [Bahasa Cair (Studi #36)](/papers/liquid-language/) · [Arsitektur Kanal Sensorik (Studi #37)](/papers/sensory-channel-collapse-bci-intent/) · [Dari Silikon Virtual ke Liquid Silicon](/papers/liquid-silicon/). Tanda terima yang dapat direproduksi: [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json).*

<ul id="terms" class="sr-only" aria-label="Akronim dan singkatan yang didefinisikan">
  <li>ABI: Antarmuka Biner Aplikasi (Application Binary Interface)</li>
  <li>ABFT: Toleransi Kesalahan Berbasis Algoritma (Algorithm-Based Fault Tolerance)</li>
  <li>AI: Kecerdasan Buatan (Artificial Intelligence)</li>
  <li>ALU: Unit Logika Aritmetika (Arithmetic Logic Unit)</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AMU: Unit Pemantau Aktivitas Apple (Apple Activity Monitor Unit), pencacah energi</li>
  <li>ANE: Mesin Saraf Apple (Apple Neural Engine)</li>
  <li>API: Antarmuka Pemrograman Aplikasi (Application Programming Interface)</li>
  <li>APU: Unit Pemrosesan Terakselerasi (Accelerated Processing Unit)</li>
  <li>ARM64: Arsitektur Set Instruksi Arm 64-bit</li>
  <li>ASIC: Sirkuit Terpadu Spesifik-Aplikasi (Application-Specific Integrated Circuit)</li>
  <li>ASPLOS: Architectural Support for Programming Languages and Operating Systems</li>
  <li>AST: Pohon Sintaks Abstrak (Abstract Syntax Tree)</li>
  <li>AVX: Advanced Vector Extensions</li>
  <li>AVX2: Advanced Vector Extensions 2</li>
  <li>BCI: Antarmuka Otak-Komputer (Brain-Computer Interface)</li>
  <li>BF16: Representasi titik-kambang Brain Floating Point 16-bit</li>
  <li>BFT: Toleransi Kesalahan Bizantium (Byzantine Fault Tolerance)</li>
  <li>BLAKE3: Fungsi hash pohon kriptografis 256-bit</li>
  <li>BOINC: Berkeley Open Infrastructure for Network Computing</li>
  <li>BOS: Token Awal-Barisan (Beginning-of-Sequence)</li>
  <li>BPE: Pengodean Pasangan Byte (Byte Pair Encoding)</li>
  <li>CALM: Konsistensi sebagai Monotonisitas Logis (Consistency As Logical Monotonicity)</li>
  <li>CAP: Deskriptor kapabilitas (Capability descriptor)</li>
  <li>CapDL: Bahasa Distribusi Kapabilitas seL4 (seL4 Capability Distribution Language)</li>
  <li>CAS: Penyimpanan Beralamat-Konten (Content-Addressed Storage)</li>
  <li>CC: Koheren-Tembolok (Cache-Coherent)</li>
  <li>ccNUMA: Akses Memori Tak-Seragam Koheren-Tembolok (Cache-Coherent Non-Uniform Memory Access)</li>
  <li>CEGIS: Sintesis Induktif Berpandu Contoh-Penyangkal (Counterexample-Guided Inductive Synthesis)</li>
  <li>CENTAUR: Akselerator komputasi-dalam-memori presisi campuran ultra-efisien yang dilaporkan pada IEEE A-SSCC 2025</li>
  <li>CIM: Komputasi-dalam-Memori (Compute-In-Memory)</li>
  <li>CLI: Antarmuka Baris Perintah (Command-Line Interface)</li>
  <li>CMOS: Semikonduktor Oksida-Logam Komplementer (Complementary Metal-Oxide-Semiconductor)</li>
  <li>CODATA: Komite Data Dewan Sains Internasional</li>
  <li>CPU: Unit Pemrosesan Pusat (Central Processing Unit)</li>
  <li>CRAID: Awalan keluarga penguji falsifikasi RAID Komputasional</li>
  <li>CSPRNG: Pembangkit Bilangan Acak Semu Aman secara Kriptografis (Cryptographically Secure Pseudorandom Number Generator)</li>
  <li>CXL: Compute Express Link</li>
  <li>DAC: Design Automation Conference</li>
  <li>DC: Arus Searah (Direct Current)</li>
  <li>DISC: International Symposium on Distributed Computing</li>
  <li>DMA: Akses Memori Langsung (Direct Memory Access)</li>
  <li>DRAM: Memori Akses Acak Dinamis (Dynamic Random-Access Memory)</li>
  <li>DSA: DeepSeek Sparse Attention</li>
  <li>DSM: Memori Bersama Terdistribusi (Distributed Shared Memory)</li>
  <li>ECC: Memori Kode Pengoreksi Galat (Error-Correcting Code)</li>
  <li>EPFL: École Polytechnique Fédérale de Lausanne</li>
  <li>ETH: Eidgenössische Technische Hochschule Zürich</li>
  <li>FHE: Enkripsi Homomorfik Penuh (Fully Homomorphic Encryption)</li>
  <li>FLOPS: Operasi Titik-Kambang Per Detik (Floating-Point Operations Per Second)</li>
  <li>FMA: Kali-Tambah Terpadu (Fused Multiply-Add)</li>
  <li>FP16: Titik-kambang IEEE-754 16-bit</li>
  <li>FP32: Titik-kambang IEEE-754 32-bit</li>
  <li>FPGA: Larik Gerbang Terprogram Lapangan (Field-Programmable Gate Array)</li>
  <li>FTO: Kebebasan Beroperasi (Freedom-to-Operate), batas paten dan seni terdahulu</li>
  <li>FUSE: Sistem Berkas di Ruang Pengguna (Filesystem in Userspace)</li>
  <li>GB: Gigabita</li>
  <li>GDSII: Format fotomasker wafer Graphic Data System II</li>
  <li>GEMM: Perkalian Matriks Umum (General Matrix Multiplication)</li>
  <li>GF: Medan Galois (medan prima hingga)</li>
  <li>GGUF: Wadah model terkuantisasi GPT-Generated Unified Format</li>
  <li>GPU: Unit Pemrosesan Grafis (Graphics Processing Unit)</li>
  <li>HBM: Memori Lebar Pita Tinggi (High Bandwidth Memory)</li>
  <li>HBM2: Memori Lebar Pita Tinggi generasi 2</li>
  <li>HBM2e: Memori Lebar Pita Tinggi generasi 2 diperluas</li>
  <li>HC1: Prosesor inferensi Llama mask-ROM berkawat-keras dari Taalas</li>
  <li>HPC: Komputasi Berkinerja Tinggi (High-Performance Computing)</li>
  <li>HTML: Bahasa Markah Hiperteks (HyperText Markup Language)</li>
  <li>HTP: Prosesor Tensor Qualcomm Hexagon</li>
  <li>HTTP: Protokol Transfer Hiperteks (Hypertext Transfer Protocol)</li>
  <li>HVX: Ekstensi Vektor Qualcomm Hexagon</li>
  <li>IEEE: Institut Insinyur Listrik dan Elektronik</li>
  <li>INA238: Pemantau daya digital presisi dari Texas Instruments</li>
  <li>IO: Masukan/Keluaran (Input/Output)</li>
  <li>IOKit: Kerangka kerja penggerak peranti kernel macOS</li>
  <li>IP: Protokol Internet (Internet Protocol)</li>
  <li>IPC: Komunikasi Antarproses (Inter-Process Communication)</li>
  <li>ISA: Arsitektur Set Instruksi (Instruction Set Architecture)</li>
  <li>JSON: Notasi Objek JavaScript (JavaScript Object Notation)</li>
  <li>KB: Kilobita</li>
  <li>KLU: Pemecah sirkuit langsung jarang Clark Kent LU</li>
  <li>KV: Tembolok atensi Kunci-Nilai (Key-Value)</li>
  <li>LAN: Jaringan Area Lokal (Local-Area Network)</li>
  <li>LCC: Komputasi Terkode Lagrange (Lagrange Coded Computing)</li>
  <li>LIQB1: Format Kawat Biner Bahasa Cair versi 1 berukuran 64-byte</li>
  <li>LLM: Model Bahasa Besar (Large Language Model)</li>
  <li>LP: Pemrograman Linear (Linear Programming)</li>
  <li>LRAT: Format bukti Linear Resolution Asymmetric Tautology</li>
  <li>LUT: Tabel Pencarian (Lookup Table)</li>
  <li>LUT4: Tabel Pencarian Empat Bit</li>
  <li>M3U: Apple M3 Ultra</li>
  <li>MAC: Operasi Kali-Akumulasi (Multiply-Accumulate)</li>
  <li>MB: Megabita</li>
  <li>MCP: Protokol Konteks Model (Model Context Protocol)</li>
  <li>MDS: Kode aljabar Maximum Distance Separable</li>
  <li>MEEK: Pemeriksa eksekusi tingkat-inti heterogen yang dilaporkan pada DAC 2025</li>
  <li>MICRO: IEEE/ACM International Symposium on Microarchitecture</li>
  <li>MLX: Kerangka kerja larik dan pembelajaran mesin Apple Silicon</li>
  <li>MMIO: Masukan/Keluaran Terpetakan-Memori (Memory-Mapped Input/Output)</li>
  <li>MOESI: Protokol koherensi-tembolok Modified-Owned-Exclusive-Shared-Invalid</li>
  <li>MOSFET: Transistor Efek-Medan Semikonduktor Oksida-Logam</li>
  <li>MOSIX: Sistem Operasi Multikomputer untuk UNIX</li>
  <li>MT: Multi-Utas (Multi-Thread)</li>
  <li>NEON: Ekstensi arsitektur SIMD Lanjutan Arm</li>
  <li>NPU: Unit Pemrosesan Saraf (Neural Processing Unit)</li>
  <li>NUMA: Akses Memori Tak-Seragam (Non-Uniform Memory Access)</li>
  <li>NVIDIA: Vendor komputasi terakselerasi NVIDIA Corporation</li>
  <li>OOM: Kondisi gagal Kehabisan Memori (Out-of-Memory)</li>
  <li>OS: Sistem Operasi (Operating System)</li>
  <li>OSDI: USENIX Symposium on Operating Systems Design and Implementation</li>
  <li>OSS: Perangkat Lunak Sumber Terbuka (Open-Source Software)</li>
  <li>PASS: Pemeriksaan penguji falsifikasi praterdaftar dinyatakan lulus</li>
  <li>PD: Ranah Proteksi seL4 (seL4 Protection Domain)</li>
  <li>PID: Pengidentifikasi Proses (Process Identifier)</li>
  <li>PMIC: Sirkuit Terpadu Manajemen Daya (Power Management Integrated Circuit)</li>
  <li>POSIX: Portable Operating System Interface</li>
  <li>QCM6490: Sistem-pada-cip industri Qualcomm Dragonwing</li>
  <li>QF: Bebas-Kuantifier (Quantifier-Free)</li>
  <li>QNN: SDK Jaringan Saraf Qualcomm (Qualcomm Neural Network SDK)</li>
  <li>QUIC: Protokol transport terenkripsi termultipleks berbasis UDP</li>
  <li>RAID: Redundant Array of Independent Disks (diperluas di sini menjadi RAID Komputasional)</li>
  <li>RAIS: Redundant Array of Independent Servers (arsitektur failover penyimpanan/server)</li>
  <li>RAM: Memori Akses Acak (Random-Access Memory)</li>
  <li>RAPL: Pencacah energi perangkat keras Running Average Power Limit</li>
  <li>RDMA: Akses Memori Langsung Jarak Jauh (Remote Direct Memory Access)</li>
  <li>RISC: Komputer Set Instruksi Tereduksi (Reduced Instruction Set Computer)</li>
  <li>RMS: Akar Kuadrat Rata-Rata (Root Mean Square)</li>
  <li>ROM: Memori Baca-Saja (Read-Only Memory)</li>
  <li>RPC: Panggilan Prosedur Jarak Jauh (Remote Procedure Call)</li>
  <li>RRNS: Sistem Bilangan Residu Redundan (Redundant Residue Number System)</li>
  <li>RUP: Propagasi Unit Terbalik (Reverse Unit Propagation)</li>
  <li>RV32G: Set instruksi serbaguna RISC-V 32-bit</li>
  <li>SAT: Keterpenuhan Boolean (Boolean Satisfiability)</li>
  <li>SC26: International Conference for High Performance Computing, Networking, Storage, and Analysis 2026</li>
  <li>SDC: Kerusakan Data Senyap (Silent Data Corruption)</li>
  <li>SGI: Silicon Graphics, Inc.</li>
  <li>SHA: Algoritma Hash Aman (Secure Hash Algorithm)</li>
  <li>SHM: Memori Bersama (Shared Memory)</li>
  <li>SIGBUS: Sinyal kesalahan proteksi galat-bus POSIX</li>
  <li>SIGSEGV: Sinyal kesalahan pelanggaran segmentasi POSIX</li>
  <li>SIMD: Satu Instruksi Banyak Data (Single Instruction Multiple Data)</li>
  <li>SLA: Perjanjian Tingkat Layanan (Service-Level Agreement)</li>
  <li>SLS: Penyimpanan Satu-Tingkat (Single-Level Store)</li>
  <li>SNN: Jaringan Saraf Berdenyut (Spiking Neural Network)</li>
  <li>SNR: Rasio Sinyal-terhadap-Derau (Signal-to-Noise Ratio)</li>
  <li>SPEF: Format Pertukaran Parasitik Standar (Standard Parasitic Exchange Format)</li>
  <li>SPICE: Program Simulasi dengan Penekanan Sirkuit Terpadu</li>
  <li>SRAM: Memori Akses Acak Statis (Static Random-Access Memory)</li>
  <li>SSCC: Konferensi Sirkuit Zat-Padat Asia IEEE (IEEE A-SSCC)</li>
  <li>SSH: Protokol Secure Shell</li>
  <li>SSI: Citra Sistem Tunggal (Single System Image)</li>
  <li>SWIM: Protokol Keanggotaan Grup Proses Bergaya-Infeksi Konsisten-Lemah yang Dapat Diskalakan</li>
  <li>TB: Terabita</li>
  <li>TB4: Interkoneksi Thunderbolt 4</li>
  <li>TB5: Interkoneksi Thunderbolt 5 (80/120 Gbps)</li>
  <li>TCP: Protokol Kendali Transmisi (Transmission Control Protocol)</li>
  <li>TDP: Daya Desain Termal (Thermal Design Power)</li>
  <li>TFLOPS: Tera Operasi Titik-Kambang Per Detik</li>
  <li>TI: Texas Instruments</li>
  <li>TOPS: Tera-Operasi Per Detik</li>
  <li>UC: Universitas California (University of California)</li>
  <li>UCB: Basis Pengodean Universal (Universal Coding Basis)</li>
  <li>UIUC: Universitas Illinois Urbana-Champaign</li>
  <li>ULP: Unit di Tempat Terakhir (Unit in the Last Place)</li>
  <li>UMA: Arsitektur Memori Terpadu (Unified Memory Architecture)</li>
  <li>UN: Perserikatan Bangsa-Bangsa (United Nations)</li>
  <li>UNIX: Silsilah sistem operasi multipengguna Bell Labs</li>
  <li>USB: Bus Serial Universal (Universal Serial Bus)</li>
  <li>USB4: Bus Serial Universal Generasi 4</li>
  <li>UTC: Waktu Universal Terkoordinasi (Coordinated Universal Time)</li>
  <li>VFS: Sistem Berkas Virtual (Virtual Filesystem)</li>
  <li>VM: Mesin Virtual (Virtual Machine)</li>
  <li>WAI: Antarmuka Dunia-Agen (World-Agent Interface)</li>
  <li>WAI2: Antarmuka Dunia-Agen versi 2</li>
  <li>WAIOS: Substrat Operasi Invarian-Perangkat Keras (Hardware-Invariant Operating Substrate)</li>
  <li>WAN: Jaringan Area Luas (Wide-Area Network)</li>
  <li>WASI: Antarmuka Sistem WebAssembly (WebAssembly System Interface)</li>
  <li>WASM: WebAssembly</li>
  <li>WGSL: Bahasa Pembuat Bayangan WebGPU (WebGPU Shading Language)</li>
  <li>WLIQKV01: Penanda ajaib bingkai kawat tembolok-KV bilangan bulat terdisagregasi</li>
  <li>WPP: Prospek Populasi Dunia (World Population Prospects)</li>
  <li>XNU: Kernel hibrida macOS</li>
  <li>ZC1: Format ekstensi Salin-Nol versi-1</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Edisi cetak arsip: <a href="/pdfs/computational-raid-liquid-silicon.pdf">HTML-ke-PDF</a> · Tanda terima deterministik &amp; lintas-vendor langsung (<code>11 / 11</code> berkas, terverifikasi SHA-256 melalui <code>--verify-replay</code>): <a href="/data/liquid-raid/manifest.json">/data/liquid-raid/manifest.json</a> (<code>sha256: b2d976cf9ce3a85f...</code>) · Intisari 3-vendor langsung: <a href="/data/liquid-raid/live-cross-vendor-digests.json">/data/liquid-raid/live-cross-vendor-digests.json</a>
</p>

> **Prinsip pengatur: Akses komputasi adalah produknya. Parit monopoli bukanlah produk.** Di tengah perkiraan **`8.301 miliar`** penduduk pada pertengahan 2026 (`UN WPP 2024`), miliaran laptop, desktop, stasiun kerja, dan modul tepi yang mumpuni menganggur atau terkunci di balik silo perangkat lunak vendor tunggal, sementara pusat data terpusat menjatah inferensi terdepan di balik kemacetan pasokan perangkat keras dan spesialisasi `2.5 kW`-per-server. Open Interface Engineering membangun **RAID Komputasional** agar logam milik sendiri tetap mutlak berada di tangan pemiliknya, sandbox kapabilitas tolak-secara-bawaan (ranah proteksi `seL4` dan kapsul `WASI`) berfungsi sebagai satu-satunya unit penjadwalan alih-alih akses root inang, dan eksekusi toleran-kesalahan lintas pembuat cip pesaing memakan biaya **`1.006×` hingga `1.503×`** energi eksekusi tunggal di mana verifikasi aljabar atau paritas berlaku, alih-alih replikasi Bizantium brute-force sebesar **`5.000×`**.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Abstrak

Menggabungkan komputer heterogen menjadi suatu himpunan yang andal dan berkapasitas tinggi berulang kali gagal pada dua ekstrem yang berlawanan: kernel Citra Sistem Tunggal (`SSI`) transparan runtuh ketika kesalahan halaman berbutir halus atau aktivasi sistolik melintasi interkoneksi jaringan area lokal yang `250×` hingga `14,124×` lebih lambat dibandingkan kawat pada-paket, sementara toleransi kesalahan Bizantium (`BFT`) naif mengalikan energi komputasi dengan `2f + 1` (`5.0×` pada $f = 2$) dan pecah sepenuhnya di bawah pergeseran titik-kambang lintas-vendor `1-4 ULP`. Sebaliknya, alih daya kriptografis (`FHE` dan `zkML`) menggelembungkan energi pembukti sebesar **$10^3\times$ hingga $10^5\times$**, sehingga komputasi privat sehari-hari menjadi tak terjangkau.

Studi ini memformalkan dan memvalidasi secara empiris **RAID Komputasional untuk Silikon Cair**: suatu disiplin ber-sandbox kapabilitas yang memetakan konsep redundansi larik penyimpanan klasik (`RAID 0`, `RAID 1`, `RAID 5`, `RAID 6`, `Scrub` latar belakang, dan failover `Hot Spare`) ke atas morfisme komputasional bilangan-bulat eksak ($H_{\text{proc}} = 0$). Dengan mengganti hampiran sintetis `TDP × utilisasi` (peningkatan telemetri `Fase 0`) dan string uji (`"mill-core-step-canonical"`) dengan **eksekusi perangkat keras multi-vendor langsung (`Fase 1`)** di tiga arsitektur silikon fisik, yaitu **`Apple M3 Ultra`** (`arm64` macOS, `IOReport` tanpa-root via `macmon pipe`), **`AMD Ryzen AI Max+ 395`** (`x86_64` Linux, `RAPL` `energy_uj` + hwmon `amdgpu`), dan **`Intel Core i9-13900H`** (`x86_64` Linux, `RAPL` `energy_uj`), seluruh lima beban kerja yang dievaluasi (`W1` kupu-kupu Givens Pythagoras kanonik `(3,4,5)` dan berantai `8`-tripel, `W2` `GEMM` `int8`/terner `512×512`, `W3` `GEMM` berubin skala-`4096`, serta `W4` dekode autoregresif `64`-token) memancarkan **intisari `SHA-256` dan `BLAKE3` yang 100% identik** di ketiga pembuat cip sekaligus membalik pemenang energi sebesar **`4.4×` hingga `6.0×`** di berbagai bentuk beban kerja. Di sepanjang **`10,000` uji injeksi-kesalahan deterministik per hipotesis (`H0` hingga `H4` ditambah Kontrol Negatif)**, kuorum berjenjang `Compare-3 -> 3-of-5` (`H0`) memangkas energi `Always-5` sebesar **`39.90%` homogen / `72.89%` terurut-joule** (`0 / 10,000` kesalahan terlewat); `GEMM` terkode Reed-Solomon `MDS` (`H1`) berjalan pada **`0.301×` ($K=8, N=12$) dan `0.400×` ($K=4, N=8$)** dari energi cermin `5`-arah (`0 / 10,000` kerusakan Bizantium atau penghapusan terlewat); pemeriksaan Freivalds berbiji rahasia pasca-komit (`H2`) menangkap **`10,000 / 10,000` (`100%`)** matriks palsu ruang-nul yang mengecoh `ABFT` Huang-Abraham vektor-tetap (`100%` lolos palsu) pada **`1.0057×`** ($n = 4096$) energi eksekusi tunggal; striping `LP` berukuran-kapabilitas (`H3`) menjelaskan pelambatan `40 -> 22 tok/s` `3`-simpul pada `mac-ssi` di bawah kapasitas longgar dan menghemat **`45.02%` energi (rentang-waktu selesai `2.53×` lebih cepat)** dibandingkan pembagian-rata di bawah tenggat ketat; guncangan cip tunggal `1.5×` (`H4`) mematuhi batas himpunan eksak $1 + 0.5/N$ (**`+10.00%` pada $N = 5$** vs. `+50.0%` cip-tunggal, `100%` invariansi intisari); dan sebuah kompilator kebijakan terurut `7`-langkah merutekan **`10,000 / 10,000`** kernel pengurai/komit bercabang secara ketat ke `parity_eligible = false`.

| Label | Cakupan epistemik dan telemetri (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) |
| :--- | :--- |
| **Terukur (Armada Langsung)** | Eksekusi Open Interface Engineering yang dapat direproduksi dengan intisari kriptografis (`SHA-256` + `BLAKE3`). Telemetri perangkat keras dalam studi ini secara ketat termasuk dalam `reported_j` (`IOReport` tanpa-root `macOS` via `macmon pipe` pada `Apple M3 Ultra`; `powercap` `Linux` `intel-rapl:0/energy_uj` dan hwmon `amdgpu` pada `AMD Zen 5` dan `Intel Core i9-13900H`), tidak pernah dijumlahkan atau disamakan dengan pirau DC eksternal `measured_j` (`TI INA238` pada `Jetson Thor`), `est_j` model `SPICE`, atau pemutaran ulang perangkat lunak `unmetered`. |
| **Literatur / Dilaporkan** | Pengukuran sistem, toleransi kesalahan, atau sirkuit tertelaah sejawat yang dilaporkan oleh penulis eksternal pada bangku uji mereka sendiri (`uBFT`, `Chop Chop`, `Contagion`, `HeteroMosaic`, `ParaVerser`, `MEEK`, `CENTAUR`, `Occamy`). |
| **Dilaporkan Perusahaan** | Spesifikasi silikon, harga, atau selubung rak yang diungkapkan vendor (`Apple`, `AMD` / `Taalas`, `Marvell` / `Penguin Solutions`), dengan secara eksplisit menandai klaim informal tak-terverifikasi apabila pengungkapan primer melewatkannya. |
| **Proyeksi** | Batas penskalaan analitis yang dikondisikan pada parameter yang dinyatakan (seperti peningkatan generasi `Apple M6` atau denominator demografis pertengahan 2026 `UN WPP 2024`). |

---

<div id="1-ownership-capability-boundaries-and-forty-years-of-single-system-image-lessons" class="anchor-alias" aria-hidden="true"></div>

## 1. Kepemilikan, Batas Kapabilitas, dan Pelajaran Empat Puluh Tahun Citra Sistem Tunggal

<div id="11-why-compute-access-beats-artificial-moatsand-how-private-data-changes-the-cost-equation" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Mengapa Akses Komputasi Mengalahkan Parit Buatan, dan Bagaimana Data Privat Mengubah Persamaan Biaya

Memperlakukan orkestrasi komputasi sebagai lapisan penarik sewa eksklusif mengulangi kesalahan sentral penguncian awan: pengguna menyerahkan penguasaan atas perangkat keras sekaligus konteks privat mereka demi menyewa kembali titik akhir kelompok. Di bawah arsitektur Liquid Silicon, **akses komputasi adalah produknya dan parit monopoli bukanlah produk**:

1. **Logam milik sendiri tetap berada di bawah kedaulatan pemilik lokal.** Partisipasi dalam suatu himpunan rumah tangga, laboratorium, perusahaan, atau sipil tidak pernah memindahkan kredensial root maupun visibilitas sistem berkas `POSIX` ambien. Setiap partisipan mempertahankan pencabutan sepihak seketika (`revoke_cdt_and_zeroize`).
2. **Sandbox kapabilitas tolak-secara-bawaan merupakan satu-satunya unit penjadwalan.** Pekerjaan tiba hanya sebagai morfisme berbatas `LIQB1` `64`-byte ([`/papers/liquid-language/`](/papers/liquid-language/)) atau `WAIOS-SLS-ZC1` ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)) yang dieksekusi di dalam ranah proteksi `seL4` (`perms = "r"` pada ekstensi masukan, nol soket jaringan ambien) atau kapsul `wasm32-wasip1` deterministik.
3. **Termodinamika data privat yang jujur (pajak kriptografis `10^3×-10^5×` vs. verifikasi-dulu lokal `~1.01×`).** Ketika masukan bersifat publik atau dibagikan di dalam armada lokal tepercaya milik seorang pemilik (seperti Mac dan stasiun kerja Linux milik sebuah studio), pekerjaan terpecah bebas melintasi simpul melalui paritas `MDS` atau kuorum berjenjang. Ketika masukan memuat keadaan pribadi, klinis, atau sensorik `BCI` yang sensitif ([`/papers/sensory-channel-collapse-bci-intent/`](/papers/sensory-channel-collapse-bci-intent/)), mengalihdayakan pecahan mentah ke simpul pihak ketiga tak tepercaya membocorkan teks terang, sedangkan membungkus `GEMM` padat di dalam Enkripsi Homomorfik Penuh (`FHE`) atau bukti pembelajaran mesin nol-pengetahuan (`zkML`) menggelembungkan energi dan latensi sebesar **$10^3\times$ hingga $10^5\times$** [1]. RAID Komputasional menyatakan batas ini secara gamblang alih-alih menyembunyikannya: beban kerja privat tetap berada di atas logam kendali-pemilik (menggunakan bobot publik atau Inti Giling publik yang diambil melalui `CAS`) dan mengandalkan penyapuan Freivalds lokal `~1.01×` atau isolasi kapabilitas enklave-tepercaya daripada membakar `10,000×` joule pembukti di rekan tak tepercaya.

<div id="12-historical-audit-nine-single-system-image-ssi-and-pool-architectures-19852026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Audit Historis: Sembilan Arsitektur Citra Sistem Tunggal (`SSI`) dan Himpunan (`1985-2026`)

Sebelum merancang himpunan komputasi terdistribusi, lima puluh tahun sejarah sistem operasi harus dihadapi dengan jujur. Setiap sistem yang mencoba membuat komputer-komputer terpisah berpura-pura berbagi RAM nanodetik seragam melalui kabel komoditas menabrak dinding fisik yang sama; setiap sistem yang bertahan lama menghormati batas penggandengan yang eksplisit:

| Sistem & era | Mekanisme arsitektural | Tempat keberhasilannya | Alasan kemacetan atau letak batas fisiknya |
| :--- | :--- | :--- | :--- |
| **`MOSIX`** (`1985-2018`) [2] | Migrasi proses UNIX/Linux transparan tingkat-kernel (`fork` + penyeimbangan beban dinamis) | Proses batch terikat-CPU berbutir kasar bermigrasi mulus melintasi klaster universitas | Utas memori-bersama, wilayah `mmap`, konteks GPU, dan soket `IPC` aktif memaku proses ke simpul asalnya |
| **`Sprite`** (`UC Berkeley`, `1988`) [3] | Sistem berkas jaringan bersama + pengusiran/migrasi proses ke stasiun kerja desktop menganggur | Memanen siklus stasiun kerja menganggur dengan penembolokan berkas jarak jauh yang cepat | Setiap panggilan sistem jarak jauh diteruskan kembali ke stasiun kerja asal, menciptakan leher botol koordinator di bawah beban padat I/O |
| **`Amoeba`** (`1990`) [4] | Mikrokernel + objek kapabilitas kriptografis + himpunan prosesor rak bersama | Keamanan kapabilitas yang bersih (`port + rights + random check field`) dan `RPC` cepat | Mengharuskan meninggalkan aplikasi `POSIX`; tidak memiliki memori akselerator salin-nol maupun pengodean kesalahan aljabar |
| **`Plan 9`** (`Bell Labs`, `1990-1995`) [5] | Ruang nama per-proses yang memasang server `CPU`, penyimpanan, dan peranti jarak jauh melalui `9P` | Bertahan secara konseptual ke dalam ruang nama Linux dan `WASI` dengan menjaga distribusi tetap eksplisit | Tidak pernah mencoba pemecahan tensor sub-kernel, perencanaan himpunan kerja GPU, atau verifikasi silikon Bizantium |
| **`Kerrighed` / `OpenSSI`** (`2001-2010`) [6] | Ilusi satu-kernel-Linux penuh (`PID`, `IPC`, `DSM` kesalahan-halaman perangkat lunak) | Menjalankan skrip multiproses tak-termodifikasi seolah satu mesin virtual | Runtuh di bawah gejolak tambalan kernel Linux yang dalam dan ping-pong kesalahan-halaman `4 KB` (`false sharing`) melintasi Ethernet |
| **`SGI Altix`** (`NUMAlink`, `2003-2011`) | Fabrik `ccNUMA` koheren-tembolok perangkat keras eksklusif yang membentang ratusan soket | Muatan baris-tembolok jarak jauh sub-mikrodetik untuk kode memori-bersama `HPC` | Biaya fabrik eksklusif yang ekstrem dan **nol pembatasan kesalahan**: satu kesalahan `ECC` atau kernel tak-terpulihkan menjatuhkan seluruh `SSI` multi-rak |
| **`HTCondor`** (`1988-sekarang`) [7] | Pencocokan kapabilitas ClassAd + titik-simpan/migrasi seluruh-pekerjaan di atas mesin menganggur | Umur panjang produksi `38`-tahun di laboratorium nasional pada pekerjaan independen berbutir kasar | Menjadwalkan pekerjaan utuh (`menit-jam`), bukan inferensi interaktif sub-detik atau ubin matriks terkode |
| **`BOINC`** (`2004-sekarang`) [8] | Himpunan sukarelawan planet menggunakan replikasi multi-inang redundan (`Compare-2/3`) | Memvalidasi penghimpunan perangkat keras konsumen tak tepercaya melintasi jutaan inang | Terbatas pada tugas paralel yang mudah dipisah; ketidaksesuaian float IEEE-754 memaksa validator ad-hoc kabur (`homogeneous redundancy`) |
| **`mac-ssi`** (`OpenIE`, `2026`, `Terukur`) | Pengiriman seluruh-proses `ssi run`; perencana pecahan himpunan-kerja Metal `ssi serve` (`75%-93%` `RAM`); `DSM` `MOESI` `SIGBUS` `ssi-memory`; mesin Metal simpul-tunggal `g52` | Himpunan `4`-Mac `608 GB`; `120B-Q3` pada **`40 tok/s` (`M3 Ultra` `1`-simpul)** & `22 tok/s` (`3`-simpul); `DSM` `MOESI` terverifikasi-perangkat-keras pada **`177 MB/s`**; kecepatan kernel simpul-tunggal `DSA` `g52` | Membuktikan secara empiris bahwa memecah model `66 GB` yang muat di dalam `1` simpul melintasi `3` simpul kehilangan **`45%` kecepatan (`40 -> 22 tok/s`)**, dan `DSM` `TCP` `177 MB/s` duduk **`14,124×` di bawah** `UltraFusion` `2.5 TB/s` |

Putusan historisnya jelas: **mesin Metal simpul-tunggal `g52` milik `mac-ssi` dan penempatan kasar `ssi run` berhasil karena alasan fisik yang persis sama dengan keberhasilan `Plan 9`, `HTCondor`, dan `BOINC`, sedangkan pemecahan pipa `3`-simpul naif terhadap model yang muat di `1`-simpul kehilangan kecepatan karena alasan yang persis sama dengan kemacetan `DSM` kesalahan-halaman `Kerrighed`.** Fisika interkoneksi melarang memperlakukan kabel `10 GB/s` sebagai silikon `2,500 GB/s`.

---

<div id="2-computational-raid-matrix-granularity-boundaries-and-freedom-to-operate" class="anchor-alias" aria-hidden="true"></div>

## 2. Matriks RAID Komputasional, Batas Granularitas, dan Kebebasan Beroperasi

<div id="21-mapping-storage-raid-onto-exact-ring-computational-morphisms" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Memetakan RAID Penyimpanan ke Morfisme Komputasional Gelanggang-Eksak

RAID penyimpanan klasik (Patterson, Gibson, dan Katz, 1988 [9]) menggantikan cakram mainframe mahal tunggal dengan larik penggerak komoditas yang diatur oleh aturan striping, pencerminan, paritas, dan penyapuan eksplisit. Menggeneralisasi RAID dari blok byte pasif ke **morfisme komputasional** aktif $y = F(x)$ memerlukan satu prasyarat fondasional yang ditetapkan dalam Liquid Silicon ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)): **gelanggang bilangan bulat/rasional eksak ($H_{\text{proc}} = 0$)** sehingga vendor silikon independen memancarkan keluaran identik-bit pada masukan yang identik. Begitu $H_{\text{proc}} = 0$ berlaku, enam tingkat **RAID Komputasional** yang berbeda muncul (`Gambar 1`):

| Tingkat RAID Komputasional | Analog penyimpanan | Mekanisme komputasi di atas morfisme $H_{\text{proc}} = 0$ | Toleransi Bizantium / pemlambat | Energi komputasi nominal vs. eksekusi tunggal `1×` | Kelas kernel yang memenuhi syarat |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`RAID 0`** · *Stripe `LP` Kapabilitas* | Striping blok | Mempartisi ubin/kelompok independen $x_i$ via program linear $\min \sum x_i (e_{\text{comp},i} + e_{\text{move},i})$ dgn. $x_i / r_i \le D$ | $f = 0$ (akselerator tenggat & limpahan-memori; pasangkan dengan `Scrub` atau `RAID 5`) | `1.00×` lokal; `1.05×` di bawah $D$ ketat (`45.0%` di bawah bagi-rata) | Ubin paralel-data, pra-isi kelompok, atau model yang melampaui himpunan kerja inang-tunggal ($W_{\text{mem}} > M_1$) |
| **`RAID 1`** · *Kuorum Berjenjang* | Pencerminan cakram | `Compare-3` melintasi 3 vendor berbeda; eskalasi ke `3-of-5` (`resolve_bft_quorum_5`) hanya saat ketidakcocokan intisari | Memulihkan $f = 2$ kesalahan Bizantium sembarang/bersekongkol (himpunan `2f + 1 = 5`) | **`3.005×`** (pangkas **`39.9%` homo / `72.9%` hetero** vs. `Always-5` `5.0×`) | **Universal** di semua kernel deterministik, termasuk pengurai bercabang, gerbang `SAT`/`LRAT`, dan komit `seL4` |
| **`RAID 5`** · *Paritas Terkode `MDS`* | Stripe paritas tunggal/majemuk | Pengodean blok-baris Reed-Solomon / Cauchy `MDS` sistematis $N = K + 2f$ di atas $\mathbb{F}_{2^{61}-1}$ [10, 11] + dekode Berlekamp-Welch [12] | Memulihkan $f$ kerusakan Bizantium tak dikenal **atau** $2f$ penghapusan pemlambat dalam `0` ulangan | **`1.503×`** ($K=8,N=12$) hingga **`2.002×`** ($K=4,N=8$) pada $f = 2$ | Operator linear dan bilinear (`int8` / `GEMM` terner, konvolusi, proyeksi `KV`; $\deg = 1$) |
| **`RAID 6`** · *`LCC` Lagrange* | Paritas polinomial ganda/tergeneralisasi | `Lagrange Coded Computing` [13] mengevaluasi polinomial berderajat-$\deg$ $F$ pada $N \ge (K-1)\deg + S + 2A + 1$ titik | Memulihkan $A$ penyerang Bizantium **dan** $S$ pemlambat secara serentak | **`2.750×`** pada $K=4, \deg=2, A=2, S=0$ ($N = 11$) | Kernel polinomial berderajat-terbatas (norma kuadratik $\deg = 2$ / bentuk bilinear; beralih ke `RAID 1` pada $\deg \ge 3$) |
| **`Scrub`** · *Freivalds Berbiji-Rahasia* | Penyapuan media latar | Satu pekerja menghitung $C = AB$; pemverifikasi memeriksa $A(Br^{(t)}) \equiv Cr^{(t)} \pmod{2^{61}-1}$ untuk $2f+1$ biji rahasia pasca-komit [14] | Menangkap **setiap** matriks palsu dengan peluang $1 - (2^{61}-1)^{-(2f+1)}$, bereskalasi saat gagal | **`1.0057×`** ($n = 4096$) hingga **`1.031×`** ($n = 512$) pada $p_{\text{fault}} = 10^{-3}$ | Tugas berat-komputasi namun murah-verifikasi asimetris (`GEMM`, `SAT`->`LRAT`, sintesis->pemeriksaan saksi `CEGIS`) |
| **`Hot Spare`** · *Putar Ulang & Perisai `CAS`* | Pembangunan ulang penggerak cadangan | Ekstensi `WAIOS-SLS-ZC1` `BLAKE3` beralamat-konten (ikat `2.92 ns`) + substitusi himpunan heterogen $1 + (\alpha - 1)/N$ | Failover nirkeadaan seketika melintasi simpul `ARM64` dan `x86_64` | `0` komputasi siaga; perisai varians armada `1 + 0.5/N` | Inti Giling nirkeadaan/bertitik-simpan, keahlian `SLS` padat, dan tembolok `WLIQKV01` terdisagregasi |

![Gambar 1: Taksonomi RAID Komputasional, Pengali Energi, dan Granularitas Eksekusi Empat Tingkat](/figures/computational-raid/raid-compute-taxonomy-and-granularity.svg)

<div id="22-four-level-coupling-granularity-principle-instruction-kernel-function-program" class="anchor-alias" aria-hidden="true"></div>

### 2.2 Prinsip Granularitas Penggandengan Empat Tingkat (`Instruksi / Kernel / Fungsi / Program`)

Apakah suatu primitif RAID Komputasional menang atau mengalami regresi diatur oleh rasio kerja aritmetika terhadap transfer interkoneksi di empat granularitas fisik:

1. **Tingkat 1: Instruksi / Baris-Tembolok / `DSM` Kesalahan-Halaman (`< 1 ns` komputasi vs. `10-200 µs` kesalahan kawat):** Sebuah `Apple M3 Ultra` memindahkan data melintasi interposer pada-paket `UltraFusion`-nya pada **`2,500 GB/s`** (`2.5 TB/s`). Kabel `Thunderbolt 5` (`TB5`) langsung menghantarkan `80 Gbps` (**`10 GB/s` dua arah**, sebuah **tebing lebar pita `250×`**), `USB4` (`30 Gbps`) menghantarkan **`3.75 GB/s`** (tebing `667×`), dan `DSM` kesalahan-halaman `MOESI` `SIGBUS` milik `mac-ssi` di atas `IP`/`TCP` mencapai **`177 MB/s`** (**`14,124×` di bawah `UltraFusion`**). Oleh karena itu, toleransi kesalahan tingkat-instruksi mutlak berada pada-die melalui modulus `RRNS` `6`-kanal $\{241, 247, 251, 253, 255, 256\}$ ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)), tidak pernah melintasi soket jaringan.
2. **Tingkat 2: Kernel Operator Kasar (Ubin `GEMM` `n >= 4096` atau Lapisan Limpahan-Kapasitas):** Suatu `GEMM` $n \times n$ menjalankan $2n^3$ operasi di atas $3n^2$ byte (intensitas aritmetika $O(n)$). Pemecahan melintasi `TB5` atau `USB4` kehilangan kecepatan dan energi kapan pun model sudah muat di dalam himpunan kerja GPU satu inang (`mac-ssi` `120B-Q3` `40 -> 22 tok/s`), tetapi menang telak ketika salah satu dari **kapasitas memori melimpah** ($W_{\text{mem}} > M_1$, seperti model `400B-600B` di atas `608 GB`) atau **tenggat latensi ketat** ($D < W / r_1$) membutuhkan throughput ubin paralel yang dipasangkan dengan `Scrub` (`Freivalds`) atau `RAID 5` (`MDS` paritas).
3. **Tingkat 3: Fungsi Kapabilitas / Morfisme Keahlian (Sandbox `LIQB1` / `WAIOS-SLS-ZC1`):** Morfisme swakandung (masukan `64 B` hingga `256 KB`, tanda terima `BLAKE3` `32 B`) yang dieksekusi di dalam ranah proteksi `seL4` atau kapsul `WASI` merepresentasikan **titik manis utama** bagi kuorum berjenjang `RAID 1`, kelanjutan spekulatif $K = 4$, dan pemutaran ulang lintas-ISA `Hot Spare`.
4. **Tingkat 4: Seluruh Program / Unit Kerja Batch (`ssi run`, `HTCondor`, `BOINC`):** Nol penghalang jaringan di tengah eksekusi; penempatan seluruh pekerjaan ke inang menganggur berenergi terendah menimbulkan beban tambahan interkoneksi mendekati nol.

<div id="23-freedom-to-operate-fto-boundary-storageserver-rais-vs-algebraic-coded-compute" class="anchor-alias" aria-hidden="true"></div>

### 2.3 Batas Kebebasan Beroperasi (`FTO`): `RAIS` Penyimpanan/Server vs. Komputasi Terkode Aljabar

Demarkasi teknis dan hukum yang jelas memisahkan redundansi server penyimpanan/peranti dari RAID Komputasional aljabar:

- **Redundansi peranti penyimpanan dan server virtual (`RAIS`):** Paten terkabul `US 12,710,880 B2` dan kelanjutan `US 2026/0377069 A1` yang dialihkan kepada *Deeply Human Inc.* ("Redundant Array of Independent Servers") membahas pendistribusian dan rekonstruksi **blok data tersimpan, volume keadaan server-virtual, serta stripe paritas pengendali-penyimpanan** melintasi peranti server terhubung-jaringan sebagai pengganti failover perangkat keras/penyimpanan bagi RAID tingkat-cakram.
- **RAID Komputasional aljabar pada morfisme gelanggang-eksak:** Tak satu pun primitif dalam studi ini melakukan striping volume cakram pasif atau citra blok mesin virtual. Sebaliknya, RAID Komputasional bertumpu langsung pada **ilmu komputer matematika ranah-publik berusia puluhan tahun**: verifikasi matriks identitas-polinomial teracak (`Freivalds`, `1979` [14]), interpolasi polinomial medan-hingga dan pendekodean pelokasi-galat (`Reed & Solomon`, `1960` [10]; `Berlekamp & Welch`, `1986` [12]), `ABFT` jumlah-periksa matriks (`Huang & Abraham`, `1984` [15]), aljabar linear terdistribusi terkode `MDS` (`Lee et al.`, `2018` [11]), `Lagrange Coded Computing` (`Yu et al.`, `2019` [13]), dan mikrokernel kapabilitas terverifikasi formal (`seL4`, `Klein et al.`, `2009` [16]). Beroperasi di atas morfisme berbatas-kapabilitas nirkeadaan dengan verifikasi tanda terima `BLAKE3` dan penjadwalan energi Landauer menempati ranah matematika ortogonal yang berlandaskan seni terdahulu.

---

<div id="3-thermodynamic-selection-rule-crossover-inequalities-and-the-7-step-policy-compiler" class="anchor-alias" aria-hidden="true"></div>

## 3. Aturan Pemilihan Termodinamika, Pertidaksamaan Persilangan, dan Kompilator Kebijakan 7-Langkah

<div id="31-landauer-multiple-objective-equations-12-and-three-exact-crossover-inequalities" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Objektif Kelipatan Landauer (`Persamaan 1-2`) dan Tiga Pertidaksamaan Persilangan Eksak

Untuk memeringkat skema toleransi-kesalahan tanpa heuristik sembarang, setiap skema kandidat $s$ yang memenuhi kontrak kesalahan/pemlambat sasaran $(f, S)$ dan batas kerahasiaan $\mathcal{C}$ diberi harga oleh **Kelipatan Landauer** nir-dimensi $\Lambda_s$ relatif terhadap lantai komitmen-bit termodinamika suhu-ruang (`300 K`) `CODATA 2022` ($k_B T_{\text{amb}} \ln 2 = 2.870979\text{ zJ/bit}$) [17]:

$$
\Lambda_s = \frac{E_s}{B \cdot k_B T_{\text{amb}} \ln 2} \tag{1}
$$

di mana $B$ menyatakan jumlah bit keluaran berguna yang dikomitkan ke pemanggil dan $E_s$ adalah total energi ekspektasian skema $s$ di dalam satu kelas telemetri homogen tunggal (`measured_j`, `reported_j`, atau `est_j`). Di antara skema yang valid $\mathcal{S}_{\text{valid}}(f, S, \mathcal{C})$ yang memenuhi langit-langit kesalahan tak-terdeteksi residual $\varepsilon_{\text{accept}}$ dan tenggat latensi $D$, skema optimal $s^*$ menyelesaikan:

$$
s^* = \arg\min_{s \in \mathcal{S}_{\text{valid}}(f, S, \mathcal{C})} \Lambda_s \quad \text{subject to} \quad P_{\text{undetected}}(s) \le \varepsilon_{\text{accept}}, \quad T_{\text{makespan}}(s) \le D \tag{2}
$$

Mengevaluasi Persamaan `(2)` menghasilkan **tiga pertidaksamaan persilangan bentuk-tertutup** (`/data/liquid-raid/policy-compiler-and-landauer.json`):

1. **Pertidaksamaan 1: Verifikasi-Dulu (`Scrub`) mendominasi Paritas Terkode (`RAID 5`) kapan pun verifikasi asimetris murah tersedia:**
   $$E_{\text{single}} + (2f + 1)E_{\text{verify}} + p_{\text{fault}} E_{\text{recover}} < \frac{K + 2f}{K} E_{\text{single}} + E_{\text{encode}} + p_{\text{fault}} E_{\text{decode}}$$
   Untuk `GEMM` $n \times n$ pada $n = 4096$, $f = 2$, dan $p_{\text{fault}} = 10^{-3}$, $(2f+1) = 5$ pemeriksaan Freivalds berbiaya $\frac{15}{4096} E_{\text{single}} = 0.00366 E_{\text{single}}$ ditambah pemulihan ekspektasian $0.002 E_{\text{single}}$ = **`1.0057×`**, mengalahkan `MDS` $K = 8, N = 12$ (`1.503×`) sebesar **`33.1%`** dan pencerminan `5`-arah statis (`5.000×`) sebesar **`79.89%`**.
2. **Pertidaksamaan 2: Paritas Terkode (`RAID 5` / `RAID 6` `LCC`) mendominasi Cermin Berjenjang (`RAID 1`) ketika verifikasi menuntut evaluasi ulang dan derajat polinomial $\deg$ kecil:**
   $$\frac{(K - 1)\deg + S + 2f + 1}{K} E_{\text{single}} + E_{\text{codec}} < \Bigl(3 + 2\bigl(1 - (1 - p_{\text{fault}})^3\bigr)\Bigr) E_{\text{single}}$$
   Apabila tidak ada pemverifikasi sub-kubik (misalnya aliran matriks-vektor atau blok polinomial multilapis di mana pemeriksaan keluaran sama dengan evaluasi penuh), `MDS` linear ($\deg = 1, S = 0, f = 2 \implies (K+4)/K = 1.50\times\text{-}2.00\times$) dan `LCC` kuadratik ($\deg = 2, K = 4, f = 2 \implies 11/4 = 2.75\times$) mengalahkan `Compare-3 -> 5` (`3.005×`), sedangkan polinomial kubik atau lebih tinggi ($\deg \ge 3 \implies 14/4 = 3.50\times > 3.005\times$) dan cabang non-polinomial menyeberang ke **`RAID 1` Cermin Berjenjang**.
3. **Pertidaksamaan 3: Striping `LP` Kapabilitas (`RAID 0`) aktif semata-mata pada limpahan kapasitas atau tenggat ketat:**
   $$\text{Stripe to node } i > 1 \iff \bigl(W_{\text{mem}} > M_1\bigr) \;\lor\; \left(\frac{W}{r_1} > D\right), \quad x^* = \arg\min_{x \ge 0} \sum_{i=1}^{m} x_i (e_{\text{comp},i} + e_{\text{move},i}) \;\;\text{s.t.}\;\; \frac{x_i}{r_i} \le D,\; \sum_{i=1}^{m} x_i = W$$
   Karena $\sum_i (x_i / W)(e_{\text{comp},i} + e_{\text{move},i}) \ge \min_i e_{\text{comp},i}$, striping melintasi tautan jarak jauh dengan $e_{\text{move},i} > 0$ **tidak pernah** menurunkan energi tak-terkendala apabila simpul $1$ sudah memegang $e_{\text{comp},1}$ terendah dan memenuhi tenggat $D$.

<div id="32-seven-step-ordered-policy-compiler-contract---energy---latency---supply" class="anchor-alias" aria-hidden="true"></div>

### 3.2 Kompilator Kebijakan Terurut Tujuh-Langkah (`Kontrak -> Energi -> Latensi -> Pasokan`)

Waktu-jalan mengompilasi setiap deskriptor kernel `.liq` atau `WAIOS-SLS-ZC1` melalui pipa leksikografis `7`-langkah deterministik yang menegakkan urutan prioritas ketat (**`1. Kontrak & Kapabilitas -> 2. Energi -> 3. Latensi -> 4. Pasokan`**):

1. **Langkah 1 (`Gerbang Kontrak / Kapabilitas`):** Verifikasi batas sumber daya `seL4` `CapDL` atau `WASI` yang eksplisit; tolak otoritas `POSIX` ambien seketika (`admitted = false`).
2. **Langkah 2 (`Gerbang Determinisme Gelanggang-Eksak`):** Periksa $H_{\text{proc}} = 0$. Kernel titik-kambang dengan pergeseran asosiatif `ULP` tidak dapat menggunakan pemungutan suara hash lintas-vendor eksak dan dipaku ke eksekusi arsitektur tunggal atau batas interval ([`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)).
3. **Langkah 3 (`Gerbang Kerahasiaan`):** Jika masukan membawa tag privat/sensitif, larang pemecahan eksternal tak tepercaya; pilih `Scrub` logam-milik-sendiri lokal (`~1.01×`) kecuali anggaran `FHE`/`zkML` eksplisit ($10^3\text{-}10^5\times$) diotorisasi.
4. **Langkah 4 (`Gerbang Linearitas Aljabar & Kelayakan-Paritas`):** Periksa entropi cabang AST dan derajat polinomial. Setiap cabang bergantung-data (`if`, clamp, aliran kendali tabel-pencarian, penggabungan tokeniser, langkah `SAT`/`LRAT`) memaksa **`parity_eligible = false`**, sehingga menyingkirkan `RAID 5` dan `RAID 6` tanpa syarat.
5. **Langkah 5 (`Minimisasi Energi Landauer`):** Di antara seluruh skema yang lolos Langkah 1-4, pilih $s^*$ yang meminimalkan $\Lambda_s$ (`Scrub` $<$ `MDS` $<$ `deg-2 LCC` $<$ `Escalating Compare-3->5` $<$ `Static Always-5`).
6. **Langkah 6 (`Striping LP Tenggat`):** Selesaikan Pertidaksamaan 3 (`solve_capability_lp`), membangunkan simpul jarak jauh secara ketat dalam urutan naik $e_{\text{comp},i} + e_{\text{move},i}$ hanya sampai $D$ dan $M_i$ tertutup.
7. **Langkah 7 (`Keberagaman Pasokan & Cadangan-Panas Multi-Vendor`):** Tetapkan vendor silikon yang berbeda (`Apple`, `AMD`, `Intel`, `NVIDIA`, `Qualcomm`) ke slot kuorum independen sehingga tidak ada eratum mikroarsitektural berkorelasi atau guncangan pasokan cip tunggal yang membahayakan himpunan.

---

<div id="4-live-three-vendor-hardware-execution-phase-0-telemetry-phase-1-digests" class="anchor-alias" aria-hidden="true"></div>

## 4. Eksekusi Perangkat Keras Tiga-Vendor Langsung (`Telemetri Fase 0` & `Intisari Fase 1`)

<div id="41-replacing-tdp-utilization-phase-0-and-fixture-strings-phase-1-on-live-fleet-metal" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Mengganti `TDP × Utilisasi` (`Fase 0`) dan String Uji (`Fase 1`) di Atas Logam Armada Langsung

Estimasi klaster awal terdahulu sering menghampiri energi melalui `TDP × utilisasi` dan menguji kombinator kuorum `#![no_std]` mandiri dalam `ucb-silicon` pada string uji deterministik (`"mill-core-step-canonical"`). Untuk menutup kedua celah secara serentak:

- **`Fase 0` (Telemetri Pencacah Perangkat Keras Tanpa-Root):** Pada `macOS arm64`, sabuk uji kami mengalirkan telemetri energi perangkat keras `IOReport` `100 ms` secara tanpa-root melalui `macmon pipe` (`chip_power`, `cpu_power`, `gpu_power`, `sys_power` -> `reported_j`). Pada `Linux x86_64`, ia membaca pencacah mikrojoule paket perangkat keras eksak sebelum dan sesudah eksekusi kernel dari `/sys/class/powercap/intel-rapl:0/energy_uj` bersama telemetri `amdgpu` `25 ms` `/sys/class/hwmon/*/power1_average` (`reported_j`), seraya membersihkan seluruh artefak kompilasi sementara di `/tmp` saat keluar.
- **`Fase 1` (Eksekusi & Kuorum `W1`-`W4` Tiga-Vendor Langsung):** Pada `2026-12-03 UTC`, kernel bilangan bulat C11 yang identik (`-O3`, `ARM64 NEON` asli pada `Apple clang 21.0.0` vs. `x86_64 AVX2` pada `Ubuntu clang 21.1.8`) dieksekusi langsung melalui `SSH` di tiga mesin fisik dari tiga vendor silikon pesaing (`/data/liquid-raid/live-cross-vendor-digests.json`):
  1. **Vendor 1 (`Apple`):** `Mac-Studio-M3-Ultra-256GB.local` (`Darwin 27.2.0 arm64`, **`Apple M3 Ultra`**, `256 GiB` `UMA`).
  2. **Vendor 2 (`AMD`):** `framework-128gb-0001` (`Linux 7.0.0-44-generic x86_64`, **`AMD Ryzen AI Max+ 395 w/ Radeon 8060S`**, `128 GiB`).
  3. **Vendor 3 (`Intel`):** `djc-asus-rog` (`Linux 7.0.0-43-generic x86_64`, **`13th Gen Intel Core i9-13900H`**).

| Beban Kerja Langsung (`Fase 1`) | `Apple M3 Ultra` (`arm64` `IOReport` `reported_j`) | `AMD Ryzen AI Max+ 395` (`x86_64` `RAPL` `reported_j`) | `Intel Core i9-13900H` (`x86_64` `RAPL` `reported_j`) | `BLAKE3` & `SHA-256` Identik 3-Vendor Langsung (Pergeseran `0`-Bit) |
| :--- | :--- | :--- | :--- | :--- |
| **`W1` Kupu-kupu Kanonik `(3,4,5)`** (`dim = 4096`, `12` lapis, `32 KB`) | **`0.027 ms`** (`0.0028 J` `reported_j`) | `0.095 ms` (`0.0888 J` `reported_j`) | `0.075 ms` (`0.1182 J` `reported_j`) | `BLAKE3`: `bd46d6925ab260c7...` · `SHA-256`: `e9a284015ea76a99...` (**3/3 + Python Eksak**) |
| **`W1` Kupu-kupu `8`-Tripel Berkelanjutan** (`dim = 4096`, `25,000` lintasan berantai) | **`906.69 ms`** (**`99.31 J`**, `3.97 mJ/pass`) | `5,737.56 ms` (`331.15 J`, `13.25 mJ/pass`) | `5,509.07 ms` (`307.61 J`, `12.30 mJ/pass`) | `BLAKE3`: `8211a656f4e2e71d...` · `SHA-256`: `572ddcff86c5ac60...` (**3/3 Eksak**) |
| **`W2` `Int8 × Ternary GEMM`** (`n = 512`, `160` lintasan, `1.05 MB`) | **`360.31 ms`** (**`37.65 J`**, **`0.235 J/GEMM`**) | `2,822.83 ms` (`224.79 J`, `1.405 J/GEMM`) | `3,092.31 ms` (`105.98 J`, `0.662 J/GEMM`) | `BLAKE3`: `b65079d3e187634f...` · `SHA-256`: `97727dd81e7eefdd...` (**3/3 Eksak**) |
| **`W3` `Int8 × Ternary GEMM` Berubin** (ubin `512 × 4096 × 4096`, `2` lintasan, `8.39 MB`) | **`391.41 ms`** (**`37.33 J`**, **`18.66 J/tile`**) | `2,129.22 ms` (`130.59 J`, `65.30 J/tile`) | `2,478.74 ms` (`109.73 J`, `54.86 J/tile`) | `BLAKE3`: `b607557df922a974...` · `SHA-256`: `f15262d9b22491bf...` (**3/3 Eksak**) |
| **`W4` Dekode Inti-Giling `64`-Token** (`d = 512`, `vocab = 4096`, `120` aliran = `7,680` tok) | `8,981.39 ms` (`922.39 J`, `120.1 mJ/tok`) | `5,761.30 ms` (`363.51 J`, `47.3 mJ/tok`) | **`5,167.70 ms`** (**`209.30 J`**, **`27.3 mJ/tok`**) | `BLAKE3`: `18db1da15ca03b7f...` · `SHA-256`: `de87a83f8651ec3a...` (**3/3 Eksak**, token `[8,7,7,0,0,9,8,12...]`) |

Dua hasil empiris langsung menonjol (`Gambar 2`):

1. **Penutupan kuorum 3-vendor nyata `3-of-4` ($f = 1$) dan `3-of-5` ($f = 2$) (`10,000 / 10,000` uji):** Karena `Apple`, `AMD`, dan `Intel` secara independen menghasilkan intisari `256`-bit yang identik di seluruh lima beban kerja (dan `W1` cocok dengan rujukan Python murni independen jalur-demi-jalur: `[497, 2661, -3975, 12552, -44752, -1273, -17272, 71496]`), menyuapkan ketiga intisari vendor fisik langsung tersebut secara langsung ke `resolve_bft_quorum_4` (`3` vendor langsung + `1` kesalahan Bizantium) dan `resolve_bft_quorum_5` (`3` vendor langsung + `2` kesalahan Bizantium yang bersekongkol atau independen secara serentak) memulihkan **`10,000 / 10,000` (`100.0%`)** permutasi slot acak sambil menolak `100%` pembelahan `2-of-4` dan pelanggaran tiga-kesalahan `2-of-5`.
2. **Bukti langsung bahwa Puncak `TOPS` gagal di berbagai bentuk beban kerja:** `Apple M3 Ultra` mendominasi `GEMM` yang dapat divektorkan SIMD dan beban kerja kupu-kupu selebar-`4096` (`W1`-`W3`) sebesar **`5.4×` hingga `7.8×` kecepatan dinding** dan **`3.3×` hingga `6.0×` `reported_j` lebih rendah** (`0.235 J` vs. `1.405 J` pada `W2`). Namun pada `W4`, yaitu lingkar autoregresif serial berinti-tunggal ketat yang tercekik oleh pembagian bilangan bulat pemotong `64`-bit, inti `x86_64` ber-boost tinggi (`Intel Core i9-13900H` pada **`209.30 J`** dan `AMD Ryzen AI Max+ 395` pada **`363.51 J`**) mengalahkan `M3 Ultra` (`922.39 J`, di mana menjaga paket `UMA` `256 GB` `32`-inti tetap terjaga bagi satu utas skalar membakar `~102.7 W` daya cip) sebesar **`4.41×` dan `2.54×` `reported_j` lebih rendah**. Hanya tabel `reported_j` / `measured_j` terindeks-beban-kerja langsung, tidak pernah Puncak `TOPS`, yang merutekan `W3` maupun `W4` ke minimum energi sejatinya.

![Gambar 2: Tanda Terima Identitas-Bit Perangkat Keras Tiga-Vendor Langsung dan Tolok Ukur Injeksi-Kesalahan H0-H4](/figures/computational-raid/live-cross-vendor-quorum-and-falsifiers.svg)

---

<div id="5-falsifiable-evaluation-h0h4-and-negative-control-10000-trials-each" class="anchor-alias" aria-hidden="true"></div>

## 5. Evaluasi Terfalsifikasi: `H0`-`H4` dan Kontrol Negatif (`10,000` Uji Masing-Masing)

Setiap hipotesis dalam `scripts/liquid-raid/run_computational_raid_experiments.py` (`master_seed = 20261203`, `10,000` uji per skema, pemutaran ulang deterministik terverifikasi melalui `--verify-replay`) menguji gerbang kuantitatif yang konkret:

<div id="51-h0-escalating-mirror-compare-3---escalate-5-vs-always-5" class="anchor-alias" aria-hidden="true"></div>

### 5.1 `H0` Cermin Berjenjang (`Compare-3 -> Escalate-5` vs. `Always-5`)

Di bawah model ancaman Bizantium $f = 2$ melintasi himpunan `5`-vendor, menjalankan hanya `2` replika pada awalnya tidak aman terhadap persekongkolan karena dua simpul Bizantium yang bersekongkol dapat bersepakat atas suatu intisari palsu. Menjalankan **`3` simpul vendor independen (`Compare-3`)** menutup celah tersebut lewat aritmetika lubang-merpati: jika paling banyak $f = 2$ simpul dalam himpunan `5`-simpul mengalami kesalahan, sembarang `3` simpul yang bulat suara memuat paling sedikit $3 - 2 = 1$ simpul jujur, menjadikan kesepakatan bulat suara `3`-arah eksak tanpa penerimaan palsu. Hanya ketika Tahap 1 mengamati ketidaksepakatan, koordinator membangunkan simpul `4` dan `5` untuk mengeksekusi `resolve_bft_quorum_5` (`/data/liquid-raid/h0-escalating-mirror.json`):

- **`SDC` Nominal ($p_{\text{fault}} = 10^{-3}$):** Bereskalasi pada `26 / 10,000` uji (`3.0052×` vs. `5.000×` energi homogen = **`39.90%` pengurangan**, melampaui gerbang `>= 35%`; serta **`72.89%` pengurangan `reported_j`** [`1.196 J` vs. `4.413 J`] saat mengurutkan `3` inang armada berjoule terendah terlebih dahulu), dengan **`0 / 10,000` kesalahan tak terdeteksi**.
- **Serangan Bizantium `f = 2` bersekongkol `5%` yang bermusuhan + kesalahan acak $10^{-2}$:** Bereskalasi pada `765 / 10,000` uji, tetap menghemat **`36.94%` energi homogen** dan **`67.49%` heterogen** dengan **`0 / 10,000` kesalahan tak terdeteksi**. (Dalam himpunan non-persekongkolan $f = 1$, `Compare-2 -> Escalate-3` memakai `2.0022` replika = **`49.95%` di bawah `BFT` `4`-arah** dan `33.26%` di bawah `Always-3`.)

<div id="52-h1-coded-parity-mds-coded-integerternary-gemm-over-mathbbf261-1" class="anchor-alias" aria-hidden="true"></div>

### 5.2 `H1` Paritas Terkode (`GEMM` Bilangan Bulat/Terner Terkode `MDS` di atas $\mathbb{F}_{2^{61}-1}$)

Mempartisi aktivasi `int8` $A$ menjadi $K$ blok-baris dan mengevaluasi pecahan polinomial $\tilde{A}_s = \sum_{m=0}^{K-1} A_m x_s^m \pmod{2^{61}-1}$ melintasi $N = K + 2f$ pekerja ($f = 2$) memungkinkan setiap pekerja menghitung `1 / K` dari suatu `GEMM`. Saat kembali, suatu proyeksi kolom acak segar $r \in \mathbb{F}_{2^{61}-1}^{n}$ meruntuhkan sindrom matriks menjadi kata-kode Reed-Solomon 1D yang diselesaikan melalui pelokalan galat Berlekamp-Welch (`berlekamp_welch_locate_2_errors`) diikuti interpolasi Lagrange eksak (`/data/liquid-raid/h1-coded-matmul-mds.json`):

- **`K = 4, N = 8` ($f = 2$ Bizantium atau $2f = 4$ pemlambat):** Berbiaya **`2.0020×`** operasi `GEMM`-tunggal = **`0.4004×` dari energi cermin `5`-arah** (penghematan `59.96%`, gerbang `<= 0.5×` lulus), memulihkan bilangan bulat bertanda eksak pada **`10,000 / 10,000`** uji penghapusan `4`-pecahan dan Bizantium lokasi-tak-dikenal (`0` kerusakan tak terdeteksi).
- **`K = 8, N = 12` ($f = 2$ Bizantium atau $2f = 4$ pemlambat):** Berbiaya **`1.5029×`** operasi `GEMM`-tunggal = **`0.3006×` dari energi cermin `5`-arah** (penghematan `69.94%`), kembali mencapai **`10,000 / 10,000`** pemulihan tepat-bit (`0` kerusakan tak terdeteksi).

<div id="53-h2-verify-first-secret-seed-freivalds-vs-forged-huangabraham-abft" class="anchor-alias" aria-hidden="true"></div>

### 5.3 `H2` Verifikasi-Dulu (`Freivalds Berbiji-Rahasia` vs. `ABFT Huang-Abraham` Palsu)

`ABFT` Huang-Abraham klasik [15] memeriksa jumlah baris dan kolom menggunakan **vektor bobot tetap yang diketahui publik** $\mathbf{1} = (1, \dots, 1)^T$. Di sepanjang `10,000` uji adversarial (`/data/liquid-raid/h2-freivalds-verify-first.json`), penyerang menyuntikkan perturbasi papan-catur $2 \times 2$ seimbang ($\Delta_{i_1,j_1} = +\delta, \Delta_{i_1,j_2} = -\delta, \Delta_{i_2,j_1} = -\delta, \Delta_{i_2,j_2} = +\delta$) yang terletak di dalam ruang-nul kanan maupun kiri dari $\mathbf{1}$:

- **`ABFT` Huang-Abraham vektor-tetap:** Menderita **`10,000 / 10,000` (`100.0%`) lolos palsu**; setiap matriks rusak lolos dari kedua invarian jumlah-baris dan jumlah-kolom secara diam-diam.
- **Freivalds berbiji rahasia pasca-komit ($2f + 1 = 5$ pemeriksaan $\pmod{2^{61}-1}$):** Karena $r^{(1)}, \dots, r^{(5)}$ ditarik dari CSPRNG *setelah* pekerja mengomitkan $C'$, penyerang memiliki peluang kesahihan paling tinggi $(2^{61}-1)^{-5} = 1.53 \times 10^{-92}$. Freivalds berbiji rahasia menangkap **`10,000 / 10,000` (`100.0%`)** matriks palsu (`0` lolos palsu) pada **`1.0057×`** energi eksekusi tunggal untuk $n = 4096$ (`18.768 J` vs. `18.663 J` pada `M3 Ultra`, **`79.89%` di bawah `Always-5`**) dan **`1.0313×`** pada $n = 512$ (gerbang `<< 1.2×`).

<div id="54-h3-capability-sized-lp-striping-vs-equal-split-and-mac-ssi-grounding" class="anchor-alias" aria-hidden="true"></div>

### 5.4 `H3` Striping `LP` Berukuran-Kapabilitas vs. Bagi-Rata dan Penambatan `mac-ssi`

Menyelesaikan `LP` kapabilitas di seluruh laju `W3` armada terukur (`Apple M3 Ultra` inang `UltraFusion` lokal pada `5.110 tiles/s`, `18.663 J/tile`; `Apple M5 Max` melalui `TB5` `10 GB/s` pada `3.450 tiles/s`, `21.820 J/tile` termasuk energi pemindahan `TB5` `0.42 J`; `AMD Ryzen AI Max+ 395` melalui `USB4` `30 Gbps` pada `0.939 tiles/s`, `66.247 J/tile` termasuk energi pemindahan `0.95 J`; `/data/liquid-raid/h3-lp-capability-striping.json`) mendemonstrasikan kedua paruh Pertidaksamaan 3:

1. **Tenggat longgar ($W = 100$ ubin, $D = 25.0\text{ s} \ge 19.57\text{ s}$):** `LP` menetapkan **`100.0%` ke `M3 Ultra` dan `0.0%` ke simpul jarak jauh** (`1,866.3 J`), menjelaskan secara kuantitatif mengapa `mac-ssi` `ssi serve` turun dari **`40 tok/s` (`M3 Ultra` `1`-simpul)** menjadi **`22 tok/s` (`ggml-rpc` `3`-simpul)** ketika `Super-120B-Q3` (`~66 GB`) sudah muat di dalam himpunan kerja Metal `~238 GB` satu Studio `256 GB`.
2. **Tenggat ketat ($W = 100$ ubin, $D = 14.0\text{ s} < 19.57\text{ s}$):** Eksekusi simpul-tunggal tidak dapat memenuhi $D$. `Equal-Split` naif (`33.33` ubin masing-masing) macet di belakang simpul terlambat (rentang-waktu selesai `35.49 s` = **`2.818 tiles/s`**, meleset dari `SLA` `14.0 s`!) sambil membakar `3,557.7 J`. `LP` kapabilitas menetapkan `71.54` ubin ke `M3 Ultra`, `28.46` ubin ke `M5 Max` (`TB5`), dan `0.0` ke simpul `USB4`, memenuhi $D = 14.0\text{ s}$ secara eksak (**`7.143 tiles/s` = `2.535×` lebih cepat daripada batas-min bagi-rata**) pada **`1,956.1 J` (`45.02%` pengurangan energi**, dan **`44.83%` penghematan rata-rata** di `10,000` tenggat ketat acak, jauh di atas gerbang `> 15%`).

<div id="55-h4-15-single-chip-swap-shield-and-10000-trial-branchy-negative-control" class="anchor-alias" aria-hidden="true"></div>

### 5.5 `H4` Perisai Tukar Cip-Tunggal `1.5×` dan Kontrol Negatif Bercabang `10,000`-Uji

- **`H4` (Perisai Perturbasi Armada `1 + 0.5/N`, `/data/liquid-raid/h4-chip-swap-shield.json`):** Mengenakan percepatan generasional `1.5×` atau pelambatan/substitusi pasokan `1/1.5×` (`0.667×`) pada `1` simpul mengayunkan arsitektur cip-tunggal ($N = 1$) sebesar **`+50.00%` / `-33.33%`** (ayunan `>= 30%`). Di sepanjang himpunan RAID Cair ber-stripe kapabilitas $N$-simpul, kapasitas armada mematuhi $1 + (\alpha - 1)/N$: **`+16.67%` / `-11.11%` pada $N = 3$** dan **`+10.00%` / `-6.67%` pada $N = 5$**, dengan **`10,000 / 10,000` (`100.0%`) invariansi intisari `BLAKE3` emas**. Bahkan proyeksi peningkatan `Apple M6` sekitar `~10%-12%` `1T` dan `~21%-27%` `MT` atas `M5` hanya menggeser himpunan `5`-simpul sebesar `+4.2%-5.4%`, menetralkan tebusan pemutakhiran vendor-tunggal.
- **Kontrol Negatif (`Pengecualian Paritas Kernel Bercabang`):** Menguji `10,000` kernel bercabang non-linear (`json_wai2_strict_parser`, `sel4_capdl_commit_gate`, `bpe_branch_tokenizer`, `rup_lrat_clause_checker`, `conditional_cinder_rollback`), Langkah 4 dari kompilator kebijakan menetapkan **`parity_eligible = false` pada `10,000 / 10,000` (`100.0%`)** (`0` salah rute), sedangkan memaksakan paritas linear $g(x_1 + x_2) \stackrel{?}{=} g(x_1) + g(x_2)$ ke atas operator bercabang-sesepenggal gagal pada **`10,000 / 10,000` (`100.0%`)** pemeriksaan aljabar.
- **Pemeriksaan Diferensial Spesifikasi Ruang-Bersih & Kuar Pengaliasan Telemetri Meledak:** Memperluas Bagian 5 dengan dua kuar falsifikasi struktural mengonfirmasi baik apa yang ditangkap pemungutan suara waktu-jalan maupun apa yang tidak dapat ditangkapnya: (1) suatu orakel rujukan Python/C89 Ruang-Bersih independen (`2,000 / 2,000` pencocokan `Freivalds` + `K=4,N=8` `LCC`) yang dipasangkan dengan kutu tingkat-spesifikasi tersuntik dari Knight & Leveson [28] (`3,000` uji) membuktikan pemungutan suara `N=3` waktu-jalan melewatkan **`3,000 / 3,000` (`100%`)** kutu mode-bersama spesifikasi-bersama (misalnya batas selisih-satu atau clamp `i32` senyap), sedangkan verifikasi diferensial `Spec ⊥ Impl` menangkap **`3,000 / 3,000` (`100%`)** ([`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json)); dan (2) menyimulasikan gelombang persegi komputasi meledak `2 ms` `120 W` / `18 ms` `15 W` (`255.0 J` energi sejati) membuktikan polling `10-50 Hz` (gaya-`nvidia-smi`, Yang, Adamek & Armour [29]; `MLPerf Power` [30]; `Hawkeye` [31]; `Gupta et al.` [32]; `Schöne et al.` [33]) menderita galat pengaliasan hingga **`370.59%`**, sedangkan akumulator `reported_j` integral tetap berada di dalam **`0.0016%`** dan pirau perangkat keras `10 kHz` di dalam **`0.0%`** ([`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json)).

![Gambar 3: Pemilihan Skema Kelipatan Landauer, Kompilator Kebijakan Terurut 7-Langkah, dan Rubrik Pengadaan Pasca-TOPS](/figures/computational-raid/landauer-policy-compiler-and-procurement.svg)

---

<div id="6-post-tops-hardware-procurement-rubric-and-2026-frontier-landscape" class="anchor-alias" aria-hidden="true"></div>

## 6. Rubrik Pengadaan Perangkat Keras Pasca-TOPS dan Lanskap Terdepan 2026

<div id="61-replacing-peak-tops-with-a-five-axis-procurement-rubric" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Mengganti Puncak `TOPS` dengan Rubrik Pengadaan Lima-Sumbu

Puncak `TOPS` mengabaikan keterhimpunan memori, tebing interkoneksi, biaya verifikasi, dan daya paket menganggur. RAID Komputasional mengganti Puncak `TOPS` dengan lima koordinat pengadaan yang terukur (`Gambar 3`):

1. **Joule Terverifikasi per Tugas ($J_{\text{verified}}$ menurut Kelas Beban Kerja):** Ukur `measured_j` atau `reported_j` termasuk verifikasi Freivalds/MDS/kuorum baik pada ubin padat (`W3`) maupun kendali serial (`W4`).
2. **Dolar Himpunan-Kerja Akselerator yang Dapat Dipakai (`$ / Working-Set GB`):** Sebagaimana `plan_shards` milik `mac-ssi` membuktikan di perangkat keras, Metal macOS membatasi himpunan kerja penyangga GPU yang dapat dipakai pada `75%-93%` `RAM` fisik dikurangi ruang-kepala `KV` dan scratch. Pengadaan harus menghargai **gigabita himpunan-kerja non-`OOM` yang dapat dipakai**, bukan `RAM` stiker mentah, serta menegakkan aritmetika eksak: sebuah **`Apple M5 Ultra` Mac Studio dengan `512 GB` (`$22,299`, `Dilaporkan Perusahaan`)** menyamai memori mentah dari **`8` `M5 Pro` Mac mini `64 GB` (`8 × 64 GB = 512 GB`; sedangkan `5 × 64 GB = 320 GB`, bukan `512 GB`)**, sekaligus menghindari `7` tebing lebar pita `250×` `TB5` eksternal kapan pun model `350B-450B` muat di dalam satu paket `UltraFusion` `512 GB`!
3. **Rasio Lebar Pita Paket-ke-Fabrik & Energi Pemindahan ($B_{\text{pkg}} / B_{\text{link}}, e_{\text{move}}$):** Kontraskan `UltraFusion` pada-paket `2.5 TB/s` terhadap `TB5` langsung `10 GB/s` (`hop_limit = 1` untuk `RDMA`, nol hub) dan himpunan memori optik skala-rak seperti **himpunan memori `CXL` fotonik `16 TB` `SC26` `Marvell` / `Penguin Solutions`** (`Dilaporkan Perusahaan`).
4. **Telemetri Tanpa-Root & Throughput Bilangan Bulat Gelanggang-Eksak:** Wajibkan rel `IOReport`, `RAPL`, atau `INA238` yang dapat diakses bersama pipa `int8`/`int32`/`int64` cepat yang bebas dari non-asosiatif `FMA` float.
5. **Independensi Kesalahan Lintas-Vendor (`>= 3` Pembuat Silikon Berbeda):** Jangan pernah mengisi seluruh slot kuorum `RAID 1` atau `RAID 5` dari satu pabrik pengecoran, mikroarsitektur, atau ujung-belakang kompilator tunggal.

<div id="62-situating-computational-raid-against-20242026-research-and-silicon-milestones" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Menempatkan RAID Komputasional terhadap Tonggak Riset dan Silikon 2024-2026

| Tolok Ukur / Sistem 2024-2026 | Metrik utama & kelas pengungkapan | Hubungan struktural dengan RAID Komputasional |
| :--- | :--- | :--- |
| **`Taalas HC1` (akuisisi `AMD` `$2.9B`, 17 Nov 2026)** [18] | `53B` transistor, reticle `815 mm²`, bobot mask-`ROM` `3/6-bit`, `2.5 kW/server` (`Dilaporkan Perusahaan`; angka informal `200 W/chip` tetap **tak terverifikasi**) | Membuktikan batas fisik spesialisasi nol-ambil (`~17,000 tok/s`), tetapi mengorbankan **seluruh fluiditas** (setiap suntingan bobot memerlukan masker wafer baru); Inti Giling Cair + `RAID` menangkap spesialisasi waktu-jalan pada silikon milik sendiri serbaguna |
| **`HeteroMosaic`** (`UIUC-ChenLab`, `MICRO 2026`) [19] | Pemodelan batas-atas arsitektural atas mosaik akselerator heterogen (`Literatur / Dilaporkan`) | Menetapkan langit-langit penjadwalan heterogen teoretis dalam simulasi; RAID Komputasional menambahkan intisari lintas-vendor `H_proc = 0` fisik langsung, penalti pemindahan `TB5`/`USB4`, dan pemulihan Bizantium |
| **`EPFL uBFT`** (`ASPLOS 2023`) [20] & **`Chop Chop`** (`OSDI 2024`) [21] | `uBFT`: latensi-ekor `RDMA` BFT replikasi mesin-keadaan **`~10 µs`**; `Chop Chop`: pengurutan BFT **`43.6M msg/s`** pada latensi batch **`3.6 s`** (`Literatur / Dilaporkan`) | Menyelesaikan **konsensus/pengurutan-pesan** pada kutub latensi-vs-throughput yang berlawanan, namun tetap mewajibkan replika mengeksekusi transisi keadaan `2f + 1` kali; `RAID 5` (`MDS`) dan `Scrub` (`Freivalds`) memangkas *eksekusi komputasi* dari `5×` turun menjadi `1.006×-1.503×` |
| **`Contagion`** (`DISC 2019`) [22] | Kesepakatan Bizantium probabilistik tanpa-pemimpin dalam **`O(log N)`** sampel pesan tanpa kunci global deterministik (`Literatur / Dilaporkan`) | Melengkapi diseminasi semilattice `CALM` saat menskalakan gosip tanda terima `Compare-3 -> 5` ke himpunan rekan besar tanpa leher botol koordinator |
| **`ParaVerser`** (`2025`) [23] & **`MEEK`** (`DAC 2025`) [24] | Pemeriksaan eksekusi tingkat-inti multi-inti/heterogen (`MEEK`) dan verifikasi beragam paralel (`ParaVerser`) terhadap `SDC` silikon (`Literatur / Dilaporkan`) | Menangkap `SDC` intra-cip melalui inti pemeriksa lokal; RAID Komputasional mengangkat pemeriksaan melintasi pembuat cip independen (`Apple + AMD + Intel`) dan kode `GF(2^{61}-1)` aljabar |
| **`CENTAUR`** (`IEEE A-SSCC 2025`) [25] & **`Occamy`** (`ETH Zürich`, `2024-2025`) [26] | `CENTAUR`: makro `CIM` presisi-campuran **`38.5 TFLOPS/W`**; `Occamy`: **`432` inti `RV32G`** ciplet-ganda + `HBM2e` (`Literatur / Dilaporkan`) | Ciplet komputasi ber-$\Lambda_s$ ultra-rendah generasi berikutnya dan banyak-inti `RISC-V` terbuka masuk langsung ke Langkah 5 dan Langkah 7 kompilator kebijakan RAID Komputasional tanpa menulis ulang kontrak `.liq` |

---

<div id="7-pre-registered-falsifiers-craid-f0craid-f6-and-reproducible-manifest" class="anchor-alias" aria-hidden="true"></div>

## 7. Penguji Falsifikasi Praterdaftar (`CRAID-F0`-`CRAID-F6`) dan Manifes Reproduktif

Seluruh `7` penguji falsifikasi praterdaftar dan `11` artefak JSON beralamat-konten di bawah `/data/liquid-raid/` bereproduksi secara identik bit-demi-bit melalui `python3 scripts/liquid-raid/run_computational_raid_experiments.py --verify-replay` (`REPLAY_OK: 11/11`, manifes `sha256: b2d976cf9ce3a85f4e3456f76c1e3efc95311bbb6e9b22ebae5bde828e713041`):

| ID Penguji Falsifikasi | Hipotesis & Gerbang Penyangkalan Konkret | Hasil Terukur (`10,000` Uji / Perangkat Keras Langsung) | Putusan |
| :--- | :--- | :--- | :--- |
| **`CRAID-F0`** | Eksekusi `W1`-`W4` langsung di `Apple ARM64`, `AMD Zen 5`, dan `Intel x86_64` harus cocok `0`-bit (`SHA-256` & `BLAKE3`) serta memulihkan `10,000 / 10,000` kuorum intisari-langsung `3-of-4` dan `3-of-5` | `5 / 5` beban kerja langsung tepat-bit lintas `3` vendor + ref Python; `10,000 / 10,000` pemulihan `BFT`; `reported_j` `IOReport` & `RAPL` tertangkap | `PASS` |
| **`CRAID-F1`** | `H0` `Compare-3 -> Escalate-5` harus memangkas energi `Always-5` sebesar `>= 35%` dengan `0 / 10,000` kesalahan tak terdeteksi di bawah persekongkolan $f \le 2$ | Pengurangan **`39.90%` homogen** & **`72.89%` terurut-joule** ($p = 10^{-3}$); `36.94%` di bawah persekongkolan aktif `5%`; `0 / 10,000` terlewat | `PASS` |
| **`CRAID-F2`** | `H1` `GEMM` terkode `MDS` ($K=4,N=8$ & $K=8,N=12$) harus berjalan pada `<= 0.5×` energi cermin `5`-arah dengan `0 / 10,000` kerusakan terlewat | **`0.4004×`** ($K=4,N=8$) dan **`0.3006×`** ($K=8,N=12$) dari cermin `5`-arah; **`0 / 10,000`** kegagalan Bizantium atau `4`-penghapusan | `PASS` |
| **`CRAID-F3`** | `H2` matriks palsu ruang-nul harus mengecoh `ABFT` vektor-tetap sementara Freivalds berbiji rahasia `2f+1` menangkap `10,000 / 10,000` pada energi `< 1.2×` | `ABFT` tetap: **`10,000 / 10,000` lolos palsu (`100%`)**; Freivalds rahasia: **`10,000 / 10,000` tertangkap** pada **`1.0057×`** ($n=4096$) / **`1.0313×`** ($n=512$) | `PASS` |
| **`CRAID-F4`** | `H3` `LP` kapabilitas harus menetapkan `0` stripe jarak jauh di bawah $D$ longgar dan mengalahkan bagi-rata dengan energi `> 15%` + throughput lebih tinggi di bawah $D$ ketat | `0%` jarak jauh di bawah $D$ longgar (mendiagnosis `mac-ssi` `40 -> 22 tok/s`); **`45.02%` pangkas energi** (rata-rata sapuan-`10k` `44.83%`) & **`2.535×` throughput** atas bagi-rata | `PASS` |
| **`CRAID-F5`** | `H4` tukar cip `1.5×` / `0.667×` harus mengayunkan $N=1$ sebesar `>= 30%` sambil membatasi $N=3, 5$ ke $1 + (\alpha - 1)/N$ dengan `100%` invariansi intisari | $N=1$: `+50.0% / -33.3%`; $N=3$: **`+16.67% / -11.11%`**; $N=5$: **`+10.00% / -6.67%`**; **`10,000 / 10,000` `BLAKE3` eksak** | `PASS` |
| **`CRAID-F6`** | Kontrol Negatif: kompilator `7`-langkah harus merutekan `10,000 / 10,000` kernel pengurai/komit bercabang ke `parity_eligible = false` | **`0 / 10,000` salah rute** (`100%` `parity_eligible = false`); paritas linear paksa gagal `10,000 / 10,000` pemeriksaan aljabar | `PASS` |

| Jalur Artefak (`/data/liquid-raid/`) | Ukuran (`B`) | Awalan `SHA-256` | Muatan Ilmiah & Perangkat Keras |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-raid/live-cross-vendor-digests.json`](/data/liquid-raid/live-cross-vendor-digests.json) | `16,285` | `25f9f065b9b77afc...` | Tanda terima perangkat keras `SSH` langsung (`Apple M3 Ultra`, `AMD Ryzen AI Max+ 395`, `Intel Core i9-13900H`), `reported_j` `IOReport`/`RAPL`, kuorum intisari-langsung `3-of-4` & `3-of-5` `10,000`-uji |
| [`/data/liquid-raid/h0-escalating-mirror.json`](/data/liquid-raid/h0-escalating-mirror.json) | `2,469` | `f3218a9a963ad503...` | `H0` `Compare-3 -> Escalate-5` vs. `Always-5` (penghematan `39.90%` homo / `72.89%` hetero, `0 / 10,000` terlewat) |
| [`/data/liquid-raid/h1-coded-matmul-mds.json`](/data/liquid-raid/h1-coded-matmul-mds.json) | `1,633` | `a32a8c9c6f12880b...` | `H1` `GEMM` terkode Reed-Solomon `MDS` di atas $\mathbb{F}_{2^{61}-1}$ (`0.3006×` & `0.4004×` dari `5`-arah, Berlekamp-Welch `10,000 / 10,000`) |
| [`/data/liquid-raid/h2-freivalds-verify-first.json`](/data/liquid-raid/h2-freivalds-verify-first.json) | `1,074` | `757719cf0f02eb46...` | `H2` `10,000` matriks palsu ruang-nul (`100%` kegagalan `ABFT` tetap vs. `100%` tangkapan Freivalds berbiji rahasia pada `1.0057×`) |
| [`/data/liquid-raid/h3-lp-capability-striping.json`](/data/liquid-raid/h3-lp-capability-striping.json) | `2,946` | `57c59402349ee3cf...` | Pemecah `LP` kapabilitas `H3`, energi pemindahan `TB5`/`USB4`, diagnosis `mac-ssi` `40 -> 22 tok/s`, `10,000` uji tenggat ketat |
| [`/data/liquid-raid/h4-chip-swap-shield.json`](/data/liquid-raid/h4-chip-swap-shield.json) | `1,932` | `c84507a1f1d33120...` | Sapuan perturbasi cip-tunggal `H4` `1.5×` dan `1/1.5×` melintasi $N = 1, 3, 5$ (`100%` invariansi intisari emas) |
| [`/data/liquid-raid/policy-compiler-and-landauer.json`](/data/liquid-raid/policy-compiler-and-landauer.json) | `3,214` | `48dc7747ca9b1227...` | Kelipatan Landauer `300 K` $\Lambda_s$, `3` pertidaksamaan persilangan, kompilator `7`-langkah, dan Kontrol Negatif bercabang `10,000`-uji |
| [`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json) | - | Terdaftar di manifes | Pemeriksaan orakel Ruang-Bersih `2,000`-uji + pembuktian `Spec ⊥ Impl` mode-bersama Knight & Leveson `3,000`-uji |
| [`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json) | - | Terdaftar di manifes | Pengaliasan `2 ms` `120 W` / `18 ms` `15 W` (`370.59%` polling kasar vs. `0.0016%` pencacah integral) |
| [`/data/liquid-raid/falsifier-report-craid.json`](/data/liquid-raid/falsifier-report-craid.json) | `3,189` | `881454e59bdf442f...` | Buku besar putusan verifikasi induk `CRAID-F0`-`CRAID-F6` (`7 / 7 PASS`) |
| [`/data/liquid-raid/manifest.json`](/data/liquid-raid/manifest.json) | - | `b2d976cf9ce3a85f...` | Manifes `SHA-256` dan `BLAKE3` beralamat-konten di seluruh `10` artefak data |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Referensi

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
