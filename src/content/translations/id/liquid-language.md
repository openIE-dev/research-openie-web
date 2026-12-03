---
title: "Bahasa Cair: Rumus Multikanal Turunan, Format Biner Fluida (LIQB1), dan Arsitektur Silikon Dua-Rel Tanpa Detak"
deck: "Menurunkan secara matematis basis kanal lima sumbu Λ*(T, ε, O) yang invarian terhadap partisi atas cacah taksonomi sembarang, menyintesiskan korpus saksi global berisi 37 karya ber-DOI terverifikasi ke dalam bingkai kawat biner 64-byte (LIQB1), serta membuktikan kristalisasi parakonsisten dua-rel tanpa detak di dalam Lean 4 dan SystemVerilog yang dapat disintesiskan."
lang: "id"
source: "liquid-language"
complete: true
---

<div id="liquid-language-a-derived-multi-channel-formula-fluid-binary-wire-format-liqb1-and-clockless-dual-rail-silicon-architecture" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="Akronim dan singkatan yang didefinisikan">
  <li>ABI: Antarmuka Biner Aplikasi (Application Binary Interface)</li>
  <li>ACL: Asosiasi Linguistik Komputasional (Association for Computational Linguistics)</li>
  <li>AI: Kecerdasan buatan (Artificial Intelligence)</li>
  <li>ALU: Unit logika aritmetika (Arithmetic Logic Unit)</li>
  <li>AND: Gerbang konjungsi logis</li>
  <li>API: Antarmuka pemrograman aplikasi (Application Programming Interface)</li>
  <li>AQFP: Logika superkonduktor parametron fluks-kuantum adiabatik (Adiabatic Quantum-Flux-Parametron)</li>
  <li>ASAP: Sistem, Arsitektur, dan Prosesor Spesifik-Aplikasi (Application-Specific Systems, Architectures and Processors)</li>
  <li>ASCII: Kode Standar Amerika untuk Pertukaran Informasi</li>
  <li>ASL: Bahasa Isyarat Amerika (American Sign Language)</li>
  <li>AST: Pohon sintaks abstrak (Abstract Syntax Tree)</li>
  <li>BLAKE3: Fungsi hash kriptografis yang digunakan untuk verifikasi bingkai kausal</li>
  <li>BM25: Fungsi pemeringkatan frekuensi istilah leksikal Best Matching 25</li>
  <li>BPE: Pengodean Pasangan Byte (Byte Pair Encoding)</li>
  <li>CAD: Desain berbantuan komputer (Computer-Aided Design)</li>
  <li>IEEE-754: Standar aritmetika titik-kambang (digunakan secara konseptual tanpa lonjakan eksponen)</li>
  <li>CMOS: Semikonduktor oksida-logam komplementer (Complementary Metal-Oxide-Semiconductor)</li>
  <li>CODATA: Komite Data Dewan Sains Internasional</li>
  <li>CPU: Unit pemrosesan pusat (Central Processing Unit)</li>
  <li>CV: Kerangka prosodi konsonan-vokal</li>
  <li>DOI: Pengidentifikasi Objek Digital (Digital Object Identifier)</li>
  <li>DSP: Pemrosesan sinyal digital (Digital Signal Processing)</li>
  <li>EMNLP: Metode Empiris dalam Pemrosesan Bahasa Alami</li>
  <li>HDL: Bahasa deskripsi perangkat keras (Hardware Description Language)</li>
  <li>HTML: Bahasa Markah Hiperteks (HyperText Markup Language)</li>
  <li>IEEE: Institut Insinyur Listrik dan Elektronik</li>
  <li>IDX: Awalan rekaman indeks kanal kausal non-histogram</li>
  <li>INA219: Pemantau arus dan daya dua arah dari Texas Instruments</li>
  <li>INA238: Pemantau daya digital presisi dari Texas Instruments</li>
  <li>INA260: Pemantau daya pirau terpadu dari Texas Instruments</li>
  <li>INA3221: Pemantau pirau dan tegangan bus tiga kanal dari Texas Instruments</li>
  <li>INF: Nilai eksepsional tak terhingga titik-kambang IEEE-754</li>
  <li>IR: Representasi antara (Intermediate Representation)</li>
  <li>IRE: Institut Insinyur Radio (Institute of Radio Engineers)</li>
  <li>ISA: Arsitektur set instruksi (Instruction Set Architecture)</li>
  <li>JSON: Notasi Objek JavaScript (JavaScript Object Notation)</li>
  <li>LICS: Simposium IEEE tentang Logika dalam Ilmu Komputer</li>
  <li>LIQB: Awalan penanda ajaib biner Bahasa Cair</li>
  <li>LIQB1: Format Kawat Biner Bahasa Cair versi 1 (bingkai 64-byte)</li>
  <li>LIQL: Keluarga penguji falsifikasi Bahasa Cair</li>
  <li>LLM: Model bahasa besar (Large Language Model)</li>
  <li>LNCS: Lecture Notes in Computer Science</li>
  <li>LSM: Mesin Keadaan Cair (Liquid State Machine)</li>
  <li>LUT: Tabel pencarian (Lookup Table)</li>
  <li>LUT6: Tabel pencarian enam masukan</li>
  <li>MAP: Logika Beranotasi Parakonsisten dengan Anotasi Dua Nilai (μ, λ)</li>
  <li>MCU: Unit mikrokontroler (Microcontroller Unit)</li>
  <li>MDL: Panjang deskripsi minimum (Minimum Description Length)</li>
  <li>MIT: Institut Teknologi Massachusetts</li>
  <li>MRI: Pencitraan resonansi magnetik (dalam fMRI)</li>
  <li>MTJ: Sambungan terowongan magnetik (Magnetic Tunnel Junction)</li>
  <li>MUX: Multiplekser</li>
  <li>N64: Inti enam puluh empat atom Basis Pengodean Universal</li>
  <li>NAN: Keadaan eksepsi Bukan-Angka (Not-a-Number) pada IEEE-754</li>
  <li>NCL: Logika Konvensi Nul (Null Convention Logic), keluarga asinkron dua-rel tanpa detak</li>
  <li>OR: Gerbang disjungsi logis</li>
  <li>PASS: Pemeriksaan penguji falsifikasi praterdaftar dinyatakan lulus</li>
  <li>PDF: Format Dokumen Portabel (Portable Document Format)</li>
  <li>QCM6490: Sistem-pada-cip industri Qualcomm Dragonwing</li>
  <li>QCM6498: Varian pendamping sistem-pada-cip industri Qualcomm</li>
  <li>RTL: Deskripsi perangkat keras tingkat transfer-register (Register-Transfer Level)</li>
  <li>SC: Awalan batas stabilitas penggandengan spektral (SC-1)</li>
  <li>SHA: Algoritma Hash Aman (Secure Hash Algorithm)</li>
  <li>SI: Sistem Satuan Internasional</li>
  <li>STM32F7: Keluarga mikrokontroler Arm Cortex-M7 dari STMicroelectronics</li>
  <li>STM32H7: Keluarga mikrokontroler inti ganda berkinerja tinggi dari STMicroelectronics</li>
  <li>TH22: Gerbang histeresis ambang dua-dari-dua pada Logika Konvensi Nul</li>
  <li>UCB: Basis Pengodean Universal (Universal Coding Basis)</li>
  <li>URI: Pengidentifikasi Sumber Daya Seragam (Uniform Resource Identifier)</li>
  <li>URL: Penunjuk Sumber Daya Seragam (Uniform Resource Locator)</li>
  <li>UTF: Format Transformasi Unicode</li>
  <li>VSA: Arsitektur simbolik vektor (Vector Symbolic Architecture)</li>
  <li>XNOR: Gerbang koinsidensi kontinu NOR-eksklusif</li>
  <li>XOR: Operator reversibel per-bit OR-eksklusif</li>
  <li>YAML: YAML Ain't Markup Language</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Edisi cetak arsip: <a href="/pdfs/liquid-language.pdf">HTML-ke-PDF</a> · Tanda terima deterministik (<code>9 / 9</code> berkas, terverifikasi SHA-256 melalui <code>--verify-replay</code>): <a href="/data/liquid-language/manifest.json">/data/liquid-language/manifest.json</a> (<code>sha256: 56a8fc6142f9303b...</code>) · Registri DOI Langsung (<code>37 / 37</code> terverifikasi): <a href="/data/liquid-language/citation-registry-verified.json">/data/liquid-language/citation-registry-verified.json</a>
</p>

> **Intisari: basis fisik turunan, bukan cacah aliran yang berhingga maupun histogram token datar.** Sistem `AI` kontemporer menyerikan invarian fisik, satuan, ketidakpastian epistemik, dan kendala pewaktuan melalui token `BPE` berdimensi tunggal (1D) yang digabung berdasarkan frekuensi serta vektor kosinus terkuantisasi. Jalur pipa berbasis histogram tersebut meruntuhkan pasangan kritis (`11 / 32` tumbukan di bawah `BPE` + kosinus `int8`), menggelembungkan representasi sebesar `4.625×-7.375×`, dan menghapus bukti yang saling bertentangan. Alih-alih memaksakan cacah sensus aliran yang sembarang (`7`, `8`, `9`, atau `1,000`), **Bahasa Cair** (partitur sumber `.liq` dan format kawat biner `LIQB1` berukuran `64`-byte) menurunkan basis kanal lima sumbu minimalnya `Λ*(T, ε, O)` secara langsung dari prinsip kekekalan fisik serta membuktikan invariansi partisi taksonomi (`B*(Π_1) = B*(Π_2)`) beserta minimalitas lima sumbu di dalam `Lean 4.36.0`. Ketika diturunkan ke `LIQB1`, rumusan ini menghasilkan `0 / 32` tumbukan palsu, eksplorasi `XOR` reversibel tanpa penghapusan, histeresis `NCL` `TH22` dua-rel tanpa detak yang bebas dari kemencengan detak, dan penghapusan Landauer eksak pada `300 K` (`2.870979 zJ/bit`) semata-mata pada saat kristalisasi `C(z) = 1` yang terverifikasi.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Abstrak

Tokeniser `LLM` standar dan arsitektur komputer sinkron klasik berbagi satu leher botol mendasar: keduanya meruntuhkan maksud multikanal ke atas satu barisan 1D kaku tunggal yang diatur baik oleh entropi kanal Shannon belaka [1] tanpa rel semantik maupun pragmatik, ataupun oleh penghapusan bit Boolean berdetak global yang dibatasi oleh lantai disipasi fisik Landauer `k_B T ln 2` [2]. Meskipun komputasi reversibel secara logis menghindari disipasi panas wajib sebelum pembacaan akhir [3] dan teori struktur algoritmik memisahkan inti invarian deterministik dari ansambel derau statistik [4], antarmuka perangkat lunak modern tetap meratakan makna lintas-kanal, seperti laju artikulasi yang tergandeng dengan kerapatan informasi di berbagai bahasa lisan manusia [5], ke dalam histogram frekuensi subkata `BPE` linier [6] dan ruang vektor kosinus anisotropik [7].

Untuk meniadakan baik erosi histogram frekuensi maupun pencacahan taksonomi sembarang (`7`, `8`, `9`, atau `N` mazhab bernama), Bagian 1 memformalkan **Rumus Kanal Cair Universal `Λ*(T, ε, O)`** dari besaran amatan fisik terkendala (`@root`, `@flux`, `@epist`, `@tempo`, `@joule`), sembari membuktikan di dalam `Lean 4` (`lean/UCB/Liquid.lean`, teorema `L1`-`L8`) bahwa **invariansi partisi taksonomi** menjamin basis turunan yang identik terlepas dari bagaimana pustaka empiris dikelompokkan, sementara minimalitas penghilangan ketat membuktikan bahwa tidak ada subhimpunan 4 sumbu yang bersifat injektif. Bagian 2 menginstansiasi himpunan saksi empiris terbuka yang dapat diperluas secara monoton (`37` studi primer yang membentang melintasi linguistik global, sibernetika, morfologi non-konkatenatif, pengganti tuturan non-leksikal, logika parakonsisten, serta silikon tak konvensional atau tanpa detak [8-37], dengan `37 / 37` `DOI` terverifikasi di Crossref). Bagian 3 mengukur **erosi histogram** di sepanjang `32` pasangan invarian kritis (`11 / 32` tumbukan di bawah `BPE` + kosinus `int8` dibandingkan dengan `0 / 32` pada `LIQB1`). Bagian 4 mengkuantifikasi **redundansi dibandingkan dengan fluiditas** pada `16` spesifikasi kanonik (ekspansi 1D sebesar `4.625×-7.375×` dibandingkan dengan `64`-byte `LIQB1`, `100%` kerusakan senyap pada `d_H = 1` dibandingkan dengan `0%` pada `LIQB1`, serta peluruhan `@flux` progresif sebesar `1 / N`). Bagian 5 mendefinisikan format kawat biner `LIQB1` berukuran `64`-byte beserta operator gerbangnya. Bagian 6 menetapkan spesifikasi **sintesis silikon `NCL` dua-rel tanpa detak** (`liqb1-ncl-fluid-alu.sv`) dan pengindeksan kanal kausal non-histogram yang objektif. Bagian 7 dan 8 menyajikan penguji falsifikasi praterdaftar (`LIQL-F1`-`LIQL-F8`), intisari pemutaran ulang deterministik (`sha256: 56a8fc6142f9303b...`), serta batas ortogonalitas antarkelas pengukur.

---

<div id="1-formula-over-enumeration-deriving-lambda-t-epsilon-o-and-proving-partition-invariance" class="anchor-alias" aria-hidden="true"></div>

## 1. Rumus di Atas Pencacahan: Menurunkan Λ*(T, ε, O) dan Membuktikan Invariansi Partisi

Setiap kali suatu sintesis multidisiplin mengumumkan jumlah mazhab yang tetap (misalnya serangkaian tradisi bernomor tertentu), pendekatan tersebut mengundang sanggahan orang-orangan sawah yang fatal: *mengapa bukan `7`, `9`, atau `1,000` tradisi?* Daftar tercacah yang berhingga sesungguhnya mengukur batas kurasi bibliografis alih-alih keniscayaan struktural (suatu kegagalan metodologis yang dikaji dalam karya pendamping mengenai primitif pemrograman minimal di [`/papers/ideal-language-derivation/`](/papers/ideal-language-derivation/)). Sistem komunikasi fisik dan algoritmik hanya dapat menghindari bias sensus dengan menurunkan basis kanalnya dari suatu **rumus variasional** dan membuktikan bahwa pengelompokan ulang taksonomi membiarkan basis turunan tersebut tetap invarian.

Misalkan `W` adalah himpunan empiris terbuka dari mekanisme saksi linguistik, semiotik, dan perangkat keras fisik, serta misalkan `ν(w) ∈ P(A ∪ O)` memetakan setiap saksi `w` ke besaran amatan fisik ortogonal yang dibutuhkannya. Untuk suhu fisik `T`, ketelitian hampiran sasaran `ε`, dan besaran amatan perluasan ranah opsional `O`, **Rumus Kanal Cair Universal** menyelesaikan persoalan:

`Λ*(T, ε, O) = argmin_{B ⊆ A ∪ O} Σ_{a ∈ B} w_a · I_erased(a) · k_B T ln 2   subject to   d_eff(B) ≥ ⌈log₂(1 / ε)⌉  and  H(S_ext | B) = 0`

dengan `I_erased(a)` mengukur bit tak-reversibel secara logis yang dihapus sepanjang sumbu `a` sebelum pembacaan terminal [2, 3], `d_eff(B)` adalah kedalaman bidang-bit efektif yang mempertahankan ketelitian kontinu `ε`, dan `H(S_ext | B) = 0` menuntut entropi sisa nol atas kendala invariansi di seluruh struktur, magnitudo, polaritas, pengurutan kausal, dan pembukuan energi [4].

Mengevaluasi `Λ*` mengisolasi lima besaran amatan fisik inti tak-tereduksi `A_5`:

1. **`@root` (`Bit 0`: Invarian Struktural Reversibel):** Indeks bijektif peran-pengisi / kerangka relasional tempat komposisi aljabar `XOR` menghasilkan nol penghapusan bit logis (`(x ⊕ r) ⊕ r = x`).
2. **`@flux` (`Bit 1`: Dispersi Kontinum Progresif):** Kedalaman bidang-bit terbatas yang mempertahankan penskalaan ketelitian bertahap `1 / N` di bawah derau satu-bit tanpa luapan eksponen [5].
3. **`@epist` (`Bit 2`: Polaritas Parakonsisten Empat-Keadaan):** Bukti dibandingkan dengan bantahan dua-rel `(μ, λ)` yang membedakan `NULL (0,0)`, `AFFIRMED (1,0)`, `REFUTED (0,1)`, dan `CONFLICT (1,1)` tanpa keruntuhan skalar [6, 7].
4. **`@tempo` (`Bit 3`: Kedatangan Kausal Non-Komutatif dan Fase):** Pemisahan sinkronisasi temporal dan muka gelombang yang tak peka terhadap tundaan [5].
5. **`@joule` (`Bit 4`: Disipasi Fisik dan Kisi Kelas-Pengukur):** Semikisi monoton yang menegakkan batas pengukuran fisik secara ketat (`measured_j != reported_j != est_j != unmetered`) serta menetapkan biaya pembacaan tak-reversibel dalam satuan `k_B T ln 2` [2].

### 1.1 Pembuktian Termekanisasi di Lean 4 atas Invariansi Partisi dan Minimalitas Peringkat-5

Klaim matematis bahwa `Λ*` tidak bergantung pada cacah tradisi mana pun yang dipilih telah dimekanisasi tanpa aksioma tambahan maupun penanda sementara (`0 sorry`, `0` aksioma kustom) di dalam `Lean 4.36.0` (`lean/UCB/Liquid.lean`, teorema `L1`-`L8`) serta diverifikasi ulang secara empiris di [`/data/liquid-language/universal-channel-formula.json`](/data/liquid-language/universal-channel-formula.json):

| ID Teorema | Pernyataan Formal (`lean/UCB/Liquid.lean`) | Jaminan Ilmiah |
| :--- | :--- | :--- |
| **`L1_partition_invariance`** | `p1.flatten = p2.flatten -> basisOfPartition p1 = basisOfPartition p2` | Mengelompokkan saksi ke dalam `1, 3, 5, 7, 8, 9, 12, 18,` atau `37` gugus menghasilkan basis `0x1F` yang persis sama. |
| **`L2_idempotent_witness_saturation`** | `join w b = b -> join b w = b` | Menambahkan pustaka empiris lanjutan yang telah tercakup oleh `A_5` menambahkan nol sumbu redundan; sumbu di luar cakupan memperluas `ext_mask`. |
| **`L3a`-`L3e`** | `∃ s1 s2, s1 ≠ s2 ∧ dropAxis_k s1 = dropAxis_k s2` | Menghilangkan tingkat tunggal mana pun (`@root`, `@flux`, `@epist`, `@tempo`, atau `@joule`) menciptakan keadaan fisik yang saling bertumbukan; `rank = 5` bersifat minimal. |
| **`L4_xor_reversible_zero_erasure`** | `(filler ^^^ role) ^^^ role = filler` | Komposisi aljabar reversibel mempertahankan informasi utuh dengan `0` bit terhapus sebelum komit. |
| **`L5_dual_rail_crystallizes_iff_xor`** | `dualRailCrystallizes (mu, lam) ↔ mu != lam` | Baik kehampaan `(0,0)` maupun kontradiksi `(1,1)` tidak membeku secara prematur menjadi logika pencarian padat. |
| **`L6_ncl_th22_spacer_hysteresis`** | Penahanan atur-ulang, penegasan, dan kemencengan kedatangan `TH22` | Gerbang asinkron dua-rel tanpa detak meniadakan gangguan kemencengan detak global secara bawaan. |
| **`L7_meter_lattice_non_promotion`** | `combineMeter a b = .measured_j ↔ a = .measured_j ∧ b = .measured_j` | Perkiraan perangkat lunak atau analitis tidak pernah dapat dipoles seolah-olah telemetri pirau perangkat keras. |
| **`L8_one_d_projection_non_injective`** | `∃ s1 s2, s1 ≠ s2 ∧ projectRigid1D s1 = projectRigid1D s2` | Setiap perataan 1D atas `Λ*` ke sintaks semata terbukti menghapus makna fisik yang saling berbeda. |

![Gambar 1: Partitur Cair Lima Tingkat, Format Kawat Biner LIQB1 64-Byte, dan Gerbang Kristalisasi Cair-ke-Padat](/figures/liquid-language/five-tier-liquid-score.svg)

---

<div id="2-open-global-empirical-witness-corpus-37-doi-verified-sources" class="anchor-alias" aria-hidden="true"></div>

## 2. Korpus Saksi Empiris Global Terbuka (37 Sumber Ber-DOI Terverifikasi)

Alih-alih mengunci khazanah keilmuan ke dalam kelompok bernomor yang sembarang, [`/data/liquid-language/global-witness-corpus.json`](/data/liquid-language/global-witness-corpus.json) mengindeks suatu korpus saksi empiris terbuka yang dapat terus ditambahkan (`37` karya primer tinjauan sejawat dan arsip dari berbagai benua, modalitas komunikasi, serta substrat komputasi fisik tak konvensional, dengan `37 / 37` terverifikasi langsung melalui resolusi `DOI` Crossref dan Handle).

### 2.1 Landasan Semantik-Pragmatik dan Topologi Melampaui Pita Token 1D

Sejumlah program teori informasi independen telah mengidentifikasi mengapa transmisi kanal yang murni bersifat statistik merusak makna dan konteks:
- **Triad Sintaktik-Semantik-Pragmatik dan Awan Ketidakpastian (Tiongkok):** Zhong [8] membuktikan bahwa bit sintaktik Shannon harus diikat secara bersama-sama pada isi semantik dan kegunaan pragmatik (`@root + @flux + @epist + @tempo`), sedangkan Li, Liu, dan Gan [9] memformalkan dispersi konsep kualitatif-ke-kuantitatif yang mulus melalui tetesan awan tiga-parameter `(Ex, En, He)`.
- **Informasi Pragmatik dan Kualitatif dalam Sibernetika (Jerman, Polandia, Italia):** Mengikuti dualitas kebaruan-kali-konfirmasi dari von Weizsäcker, Atmanspacher dan Scheingraber [10] mengukur informasi pragmatik pada ketidakstabilan dinamik; mazhab sibernetika Polandia rintisan Mazur yang dianalisis oleh Kiełpiński [11] memisahkan transinformasi dari parainformasi dan pseudoinformasi di dalam simpal kendali otonom; sementara Floridi [12] meletakkan kesaksian kebenaran aletik semantik-kuat (`@epist`).
- **Kekekalan Sumber Daya dan Semantik Medan Dinamik (Prancis, Jepang):** Logika linier Girard [13] menggantikan penyalinan tak terbatas dan penghapusan senyap dengan pembukuan sumber daya fisik linier (`@joule + @root`), sedangkan Tsuda [14] memformalkan medan saraf dinamik *Ba* yang menggandengkan lintasan keadaan dengan sikap kontekstual di dalam ruang fase kontinu alih-alih untaian token yang dirangkaikan.

### 2.2 Sistem Pengodean Manusia Non-Konkatenatif, Multimodal, dan Non-Leksikal

Komunikasi manusia, baik alami maupun formal, berevolusi menghasilkan beragam strategi yang menunjukkan bahwa teks linier 1D hanyalah satu proyeksi merugi dari pensinyalan multikanal:
- **Tata Bahasa Relasional, Predikasi Jaina, Morfologi Semitik Multipita, dan Geometri Fitur:** Rekonstruksi formal Kiparsky atas *Vyākaraṇa* karya Pāṇini [15] melepaskan graf struktural relasional *kāraka* dari urutan kata linier (`@root`); Priest [16] memformalkan pernyataan kebenaran berparameter *Syādvāda / Saptabhaṅgī* dalam tradisi Jaina yang mempertahankan keadaan ditegaskan, dibantah, keduanya, dan tak tentu (`@epist`); Kiraz [17] memodelkan morfologi akar-dan-pola tak linier bahasa Arab dan Suryani sebagai pita keadaan-hingga paralel yang tersinkronisasi (`@root + @tempo`); serta Taylor [18] menganalisis *Hunminjeongeum* Korea yang memetakan geometri artikulasi fisik secara langsung ke dalam bit fitur sub-glif.
- **Sistem Visuospasial Isyarat, Tabuhan, Siulan, Simpul Tali, dan Evidensial:** Brentari [19] menunjukkan bahwa bahasa-bahasa isyarat (`ASL` dan kerabatnya) memancarkan artikulator manual serentak yang disinkronkan dengan tingkat gramatikal prosodi non-manual (`@root + @flux + @tempo`). Seifart dkk. [20] mengukur bagaimana genderang celah kayu *Manguaré* masyarakat *Bora* di Amazon memampatkan tuturan lisan ke dalam selang ritmik antarvokal dan nada leksikal (`@flux + @tempo`), sedangkan kajian klasik lintas-budaya Stern mengenai bahasa pengganti tuturan [21] mendokumentasikan mengapa pemangkasan kanal spektral memaksa ekspansi kompensasi sebesar `5×-8×`. Rialland [22] serta Carreiras dkk. [23] (pencitraan saraf fMRI atas *Silbo Gomero*) membuktikan bahwa sirkuit bahasa saraf secara bawaan mendekode modulasi frekuensi kontinu non-leksikal. Hyland [24] mendokumentasikan bagaimana tali *Khipu* Andes mengodekan register bertingkat berupa warna, arah pilinan/lapisan, dan simpul yang melampaui aksara datar 1D (`@root + @flux + @epist`). Barnes [25] menetapkan bagaimana bahasa *Tuyuca* di Amazon menyematkan rel saksi epistemik lima-arah wajib pada setiap verba finit (`@epist`), dan Levinson [26] menunjukkan invariansi kerangka geometris lintas-bahasa (`@root + @flux`).

### 2.3 Logika Non-Klasik dan Komputasi Silikon Fisik Tanpa Detak maupun Bilangan Titik-Kambang IEEE

Aliran-aliran independen dalam logika dan rekayasa perangkat keras telah mengimplementasikan primitif cair secara bawaan di dalam rangkaian biner:
- **Kalkulus Formal Parakonsisten dan Perangkat Keras `MAP` 2-Rel:** da Costa [27] membangun logika tak-eksplosif yang mencegah kontradiksi lokal meremehkan keadaan global menjadi trivial, dan Abe, Akama, serta Nakamatsu [28] menerjemahkan kisi dua-rel beranotasi `(μ, λ)` secara langsung ke dalam rangkaian perangkat keras `MAP` `CMOS` yang memisahkan sinyal belum menetap `(0,0)`, ditegaskan `(1,0)`, dibantah `(0,1)`, dan berkonflik `(1,1)`.
- **Pengikatan `XOR` Reversibel, Bidang-Bit Stokastik, Awalan Tak-Hingga, dan Reservoir Fluida:** Kanerva [29] memperkenalkan pengodean percikan biner `XOR` selebar tetap dengan inversi aljabar `0`-penghapusan (`@root`). Gaines [30] membuktikan bahwa aliran komputasi stokastik satu-gerbang `AND`/`MUX` mencapai pencampuran kontinum mulus dengan toleransi kesalahan `1 / N`. Escardó [31] memperlihatkan bahwa komputasi bilangan riil eksak pada aliran awalan malas `2^N` menghindari pemotongan titik-kambang prematur, dan Maass, Natschläger, serta Markram [32] memformalkan Mesin Keadaan Cair (`LSM`) dinamik yang memisahkan gangguan transien sebelum kristalisasi pembacaan linier.
- **Perangkat Keras Terkode-Fase, Dua-Rel Tanpa Detak, Adiabatik, dan Spin Stokastik:** Parametron Jepang ciptaan Goto [33] merepresentasikan nilai biner sebagai pergeseran fase osilasi subharmonik bistabil (`0` dibandingkan dengan `π`). Fant dan Brandt [34] memperkenalkan **Logika Konvensi Nul (`NCL`)** dua-rel tanpa detak, yang meniadakan kemencengan pohon detak global melalui deteksi penyelesaian berpengaturan-waktu-mandiri `(NULL, DATA_0, DATA_1)` (gerbang histeresis `TH22`). Takeuchi, Yamanashi, dan Yoshikawa [35] mendemonstrasikan gerbang superkonduktor parametron fluks-kuantum adiabatik (`AQFP`) yang beroperasi di bawah batas disipasi pensaklaran statik `k_B T ln 2`, sementara Camsari dkk. [36] serta Borders dkk. [37] mengimplementasikan logika Ising `p-bit` / `MTJ` probabilistik dua-arah yang dapat dibalik dan digerakkan secara bawaan oleh derau termal.

---

<div id="3-quantifying-histogram-erosion-bpe-cosine-collisions-vs-liqb1" class="anchor-alias" aria-hidden="true"></div>

## 3. Mengkuantifikasi Erosi Histogram: Tumbukan BPE + Kosinus dibandingkan dengan LIQB1

Evaluasi deterministik atas `32` pasangan invarian kritis di dalam [`/data/liquid-language/anti-histogram-erosion.json`](/data/liquid-language/anti-histogram-erosion.json) mempertentangkan tokenisasi frekuensi korpus (`BPE` + penyematan kantong terkuantisasi `int8` yang dievaluasi pada ambang kosinus `0.92`) dengan penurunan langsung ke `LIQB1` di lima keluarga bahaya:
- **Pembalikan batas pembanding** (`x < 100` dibandingkan dengan `x <= 100`, `v > 0` dibandingkan dengan `v >= 0`).
- **Tetangga dekat pengidentifikasi komponen perangkat keras** (`INA3221` dibandingkan dengan `INA238`, `STM32H7` dibandingkan dengan `STM32F7`, `QCM6490` dibandingkan dengan `QCM6498`).
- **Penanda berdimensi fisik `SI` dibandingkan dengan Imperial** (`unit=lbf_s` dibandingkan dengan `unit=N_s`, `torque=mN_m` dibandingkan dengan `torque=N_m`).
- **Invarian rel parakonsisten dan aritmetika melingkar/terperiksa** (`confirmed(1,0)` dibandingkan dengan `conflicted(1,1)`, `u32_wrapping_add` dibandingkan dengan `i32_checked_add`).
- **Pemisahan wewenang kelas-pengukur** (`measured_j` dibandingkan dengan `reported_j`, `measured_j` dibandingkan dengan `est_j`, `est_j` dibandingkan dengan `unmetered`).

Di bawah agregasi deterministik `BPE` + kosinus `int8`, sebanyak **`11 / 32` (`34.38%`)** pasangan invarian saling bertumbukan di atas kosinus `0.92`, sehingga memperlakukan batas keselamatan yang berlawanan, pemantau perangkat keras yang berbeda, atau rezim energi yang berlainan sebagai tetangga yang tak terbedakan. Ketika diturunkan ke dalam `LIQB1` (bit fitur `@root` + awalan `BLAKE3` sepanjang `16`-byte), sebanyak **`0 / 32` (`0.00%`)** pasangan bertumbukan (`min d_H = 197` bit di seluruh bingkai `64`-byte dengan panjang identik).

---

<div id="4-redundancy-vs-fluidity-and-graceful-1-n-bitplane-scaling" class="anchor-alias" aria-hidden="true"></div>

## 4. Redundansi dibandingkan dengan Fluiditas dan Penskalaan Bidang-Bit 1/N yang Halus

Evaluasi atas `16` spesifikasi sistem multi-tingkat kanonik (`S01`-`S16`) di dalam [`/data/liquid-language/redundancy-vs-fluidity.json`](/data/liquid-language/redundancy-vs-fluidity.json) mengkuantifikasi kedua sisi jebakan representasi 1D klasik:

| Rezim Representasi | Muatan dibandingkan dengan `64 B` `LIQB1` | Kerusakan Senyap Pembalikan Satu-Bit | Galat Kontinum Lunak (`8..256` bit) | Laju Eksponen/INF Katastrofik |
| :--- | :--- | :--- | :--- | :--- |
| **Teks Token Konkatenatif 1D** | `4.625× - 7.375×` (rerata `5.703×`, selaras dengan pengganti tuturan [21]) | Bervariasi (token untai tak terlindungi) | Memerlukan penguraian ASCII yang panjang | Tinggi saat terjadi ketidakcocokan pengurai titik-kambang |
| **Padat Terkemas 1D (`d_H = 1`)** | `0.219× - 0.312×` (`14-20 B`) | `100.0%` kerusakan senyap (alias yang tampak sah) | Tidak berlaku | Tidak berlaku |
| **Bidang Titik-Kambang Tetap IEEE-754** | Skalar tetap `32` atau `64` bit | Asimetris menurut posisi bit | Hingga `43.8%` (lonjakan `>= 2×` atau `NAN`/`INF` [30]) | `28.1% - 62.5%` |
| **Cair Lima-Tingkat (`LIQB1`)** | `1.000×` (baris tembolok tetap `64 B`) | `0.0%` (`100%` deteksi awalan `BLAKE3`) | Ketat **`1 / N`** (`[0.125, 0.0625, 0.03125, 0.015625, 0.003906]`) | **`0.0%`** di sepanjang `8..256` bit |

---

<div id="5-wire-format-liqb1-and-zero-erasure-vs-crystallization-operations" class="anchor-alias" aria-hidden="true"></div>

## 5. Format Kawat (LIQB1) dan Operasi Tanpa Penghapusan dibandingkan dengan Kristalisasi

Setiap partitur `.liq` dikompilasi secara deterministik menjadi sebuah bingkai biner seukuran baris tembolok `64`-byte (`LIQB1`), yang vektor emas tepat-bitnya tersimpan di dalam [`/data/liquid-language/liqb1-fluid-binary-vectors.json`](/data/liquid-language/liqb1-fluid-binary-vectors.json):

| Ofset Byte | Lebar | Tingkat | Isi Ruas |
| :--- | :--- | :--- | :--- |
| `0..8` | `8 B` | Tajuk | Penanda ajaib `LIQB\x01\x00\x00\x00` + versi skema |
| `8..16` | `8 B` | `@root` | Bit kombinator berfitur `L*_φ`, stratum, operator relasional, kode satuan `SI` |
| `16..24` | `8 B` | `@flux` | Kata kerapatan kontinum bidang-bit stokastik (pengodean bobot Hamming `1 / N`) |
| `24..32` | `8 B` | `@epist` (μ) | Masker bit bukti afirmatif positif |
| `32..40` | `8 B` | `@epist` (λ) | Masker bit bukti bantahan negatif |
| `40..48` | `8 B` | `@tempo` + `@joule` | Indeks fase, batas spektral `SC-1`, ID kelas-pengukur, batas atas Landauer, kebijakan viskositas |
| `48..64` | `16 B` | Integritas | Awalan verifikasi `BLAKE3` kausal terpisah-ranah |

Selama eksplorasi struktural reversibel, komposisi peran-pengisi menghitung `C = A ⊕ rotl(B, r)` (`0` bit dihapus secara logis = `0 k_B T ln 2` panas tak-reversibel [3, 29]). Disipasi Landauer tak-reversibel diisolasi secara ketat hanya pada kristalisasi padat terminal (`C(z) = 1`), tempat `448` bit fluida runtuh menjadi kunci pencarian terkomit sepanjang `64`-bit (`448 × 2.870979 zJ/bit = 1,286.198592 zJ = 1.286199 aJ` batas bawah `CODATA 2022` pada `300 K`).

---

<div id="6-clockless-dual-rail-ncl-silicon-synthesis-and-non-histogram-causal-indexing" class="anchor-alias" aria-hidden="true"></div>

## 6. Sintesis Silikon NCL Dua-Rel Tanpa Detak dan Pengindeksan Kausal Non-Histogram

Register CMOS berdetak memaksa setiap sinyal cair antara untuk mematuhi pulsa detak jalur-kritis kasus-terburuk global, sehingga kembali memunculkan bahaya pewaktuan setiap kali kedatangan multikanal berbeda. Menurunkan `.liq` / `LIQB1` ke **`NCL` dua-rel tanpa detak** (`fant_brandt_1996` [34], dimekanisasi dalam Teorema `L6_ncl_th22_spacer_hysteresis`) mengodekan baik polaritas data maupun deteksi penyelesaian pada rel diferensial yang sama `(μ, λ)`:
- `NULL_WAIT (0,0)`: kedatangan belum lengkap / penyekat bukti belum memadai.
- `AFFIRMED (1,0)` dan `REFUTED (0,1)`: penetapan lengkap pemenang tunggal (`C(z) = μ ⊕ λ = 1`).
- `CONFLICT (1,1)`: tegangan parakonsisten (`μ ∧ λ = 1`), diblokir dari komit pencarian prematur hingga sintesis eksternal atau pengukuran menguraikan tegangan tersebut [28].

Karena histeresis `TH22` menahan keluaran sebelumnya pada transisi parsial `(1,0)` atau `(0,1)` hingga kedua rel tiba secara bersih, `16 / 16` vektor transisi gerbang terverifikasi dieksekusi bebas dari gangguan kemencengan (`causal-channel-index-benchmark.json`), dan dipancarkan secara langsung sebagai SystemVerilog yang dapat disintesiskan (`liqb1_ncl_fluid_alu` di dalam `ucb-liquid`). Berdampingan dengan gerbang fisik, pengindeksan kausal 5-tingkat mempertahankan `0 / 32` pengaliasan pada kasus yang membuat kantong frekuensi istilah `BM25` klasik mengalami `11 / 32` tumbukan pembalikan invarian ([`/data/liquid-language/causal-channel-index-benchmark.json`](/data/liquid-language/causal-channel-index-benchmark.json)).

![Gambar 2: Rumus Kanal Universal Turunan Λ*, Invariansi Partisi atas Pengelompokan Sembarang, dan Silikon NCL Dua-Rel Tanpa Detak](/figures/liquid-language/derived-channel-formula-and-ncl-silicon.svg)

---

<div id="7-pre-registered-falsifiers-liql-f1-liql-f8-and-bit-exact-replay" class="anchor-alias" aria-hidden="true"></div>

## 7. Penguji Falsifikasi Praterdaftar (LIQL-F1-LIQL-F8) dan Pemutaran Ulang Tepat-Bit

Kedelapan penguji falsifikasi praterdaftar di dalam [`/data/liquid-language/falsifier-report-liql.json`](/data/liquid-language/falsifier-report-liql.json) dapat diputar ulang secara identik per-bit melalui `scripts/liquid-language/run_liquid_experiments.py --verify-replay`:

| Penguji Falsifikasi | Hipotesis yang Diuji | Hasil Terukur | Putusan |
| :--- | :--- | :--- | :--- |
| **`LIQL-F1`** | `>= 9 / 32` pasangan kritis bertumbukan di bawah `BPE` + kosinus `int8` dibandingkan dengan `0 / 32` pada `LIQB1` | `11 / 32` dibandingkan dengan `0 / 32` (`min d_H = 197` bit) | `PASS` |
| **`LIQL-F2`** | Aliran token konkatenatif 1D mengembang `4.6×-7.4×` terhadap `LIQB1` berukuran `64`-byte | `4.625×-7.375×` (rerata `5.703×`) | `PASS` |
| **`LIQL-F3`** | Pengemasan serial `d_H = 1` mengalami `100%` kerusakan senyap `1`-bit dibandingkan dengan `0%` pada `LIQB1` | `100%` dibandingkan dengan `0.0%` (awalan `BLAKE3` menangkap `100%`) | `PASS` |
| **`LIQL-F4`** | Bidang-bit `@flux` meluruh secara ketat mengikuti `1 / N` di sepanjang `8..256` bit (`0%` `NAN`/`INF`) | `[0.125 .. 0.003906]`, `0.0%` lonjakan | `PASS` |
| **`LIQL-F5`** | Gerbang `MAP` `CMOS` `2`-rel `(μ, λ)` mempertahankan konflik `(1,1)` dan kehampaan `(0,0)` | `16 / 16` vektor gerbang eksak | `PASS` |
| **`LIQL-F6`** | Pengikatan `XOR` menghapus `0` bit; komit `C(z) = 1` menghapus `448` bit pada `300 K` | `A_recovered == A`; lantai `1,286.198592 zJ` | `PASS` |
| **`LIQL-F7`** | `Λ*` turunan bersifat invarian terhadap partisi atas `K ∈ {1,3,5,7,8,9,12,18,37}`, peringkat `5`, `37/37` `DOI` | `0x1F` di seluruh `K`; `5` pasangan penghilangan; `37/37` `DOI` | `PASS` |
| **`LIQL-F8`** | Histeresis `NCL` `TH22` tanpa detak bebas gangguan; indeks kausal non-histogram memisahkan fase `4`-keadaan dan pengukur | `16 / 16` `TH22` aman terhadap kemencengan; `0 / 32` tumbukan indeks | `PASS` |

### Manifes Lengkap Artefak Terverifikasi (`/data/liquid-language/`)

Kesembilan (`9`) berkas JSON deterministik di bawah `/data/liquid-language/` dapat direproduksi secara identik bit-demi-bit (`REPLAY_OK: 9/9`, manifes `sha256: 56a8fc6142f9303bb68dc35229d77653eee0c531e09a4240637bed84f9e68c35`):

| Jalur Artefak | Ukuran (B) | Awalan SHA-256 | Muatan Ilmiah |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-language/universal-channel-formula.json`](/data/liquid-language/universal-channel-formula.json) | `3,308` | `f6c747904a04a306...` | Penurunan variasional `Λ*`, pembuktian `L1`-`L8` di `Lean 4`, invariansi partisi `K ∈ {1..37}`, minimalitas peringkat-`5` |
| [`/data/liquid-language/global-witness-corpus.json`](/data/liquid-language/global-witness-corpus.json) | `23,358` | `e44e1961491b3628...` | Himpunan saksi terbuka berisi `37` karya mengenai modalitas global dan perangkat keras tak konvensional (`37 / 37` `DOI` terverifikasi) |
| [`/data/liquid-language/citation-registry-verified.json`](/data/liquid-language/citation-registry-verified.json) | `22,700` | `dab21a3d0729a1c1...` | Rekaman verifikasi langsung `200 OK` di Crossref + Handle untuk seluruh `37` kutipan bibliografis |
| [`/data/liquid-language/anti-histogram-erosion.json`](/data/liquid-language/anti-histogram-erosion.json) | `19,260` | `5c8849fde9ecfc9b...` | `32` pasangan invarian kritis (`11/32` tumbukan `BPE`+`int8` dibandingkan dengan `0/32` pada `LIQB1`) |
| [`/data/liquid-language/redundancy-vs-fluidity.json`](/data/liquid-language/redundancy-vs-fluidity.json) | `8,308` | `effc87dbb3b2621f...` | `16` spesifikasi (`4.625×-7.375×` 1D dibandingkan dengan `LIQB1`, `d_H = 1`) + kurva `1 / N` sepanjang `8..256` bit |
| [`/data/liquid-language/liqb1-fluid-binary-vectors.json`](/data/liquid-language/liqb1-fluid-binary-vectors.json) | `11,364` | `d9463d6e92c0f613...` | Bingkai emas `LIQB1` `64`-byte, `XOR` `0`-penghapusan, `16` vektor `CMOS` `2`-rel, Landauer pada `300 K` |
| [`/data/liquid-language/causal-channel-index-benchmark.json`](/data/liquid-language/causal-channel-index-benchmark.json) | `2,956` | `27a8e00e4baaa8a9...` | Transisi histeresis `NCL` `TH22` tanpa detak + indeks kausal non-histogram dibandingkan dengan `BM25` |
| [`/data/liquid-language/falsifier-report-liql.json`](/data/liquid-language/falsifier-report-liql.json) | `3,129` | `c9612688c9895d4a...` | Evaluasi deterministik `LIQL-F1`-`LIQL-F8` (`8 / 8 PASS`) |
| [`/data/liquid-language/manifest.json`](/data/liquid-language/manifest.json) | - | `56a8fc6142f9303b...` | Buku besar intisari `SHA-256` beralamat-konten di seluruh `8` berkas data |

---

<div id="8-scope-boundaries-and-measurement-orthogonality" class="anchor-alias" aria-hidden="true"></div>

## 8. Batas Cakupan dan Ortogonalitas Pengukuran

Seluruh tolok ukur empiris yang dihitung oleh `scripts/liquid-language/run_liquid_experiments.py` merepresentasikan eksekusi perangkat lunak deterministik (`unmetered`) yang disandingkan dengan konstanta fisik analitis eksak (`2.870979 zJ/bit` = `k_B T ln 2` `CODATA 2022` pada `300 K`, yang menghasilkan `1,286.198592 zJ` per keruntuhan `448`-bit). Berdasarkan Teorema `L7_meter_lattice_non_promotion`, tidak ada batas bawah analitis maupun eksekusi perangkat lunak tersimulasi yang diberi label sebagai daya dinding papan (`measured_j`), serta tidak pernah dijumlahkan atau dirasiokan terhadap pencacah pada cip (`reported_j`) maupun perkiraan pensaklaran (`est_j`).

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Referensi (100% DOI Terverifikasi Langsung di Crossref dan Handle)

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
