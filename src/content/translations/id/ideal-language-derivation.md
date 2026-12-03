---
title: "Bahasa Ideal Prototipikal: Rumus Turunan dan Rencana Penelitian Multistrategi"
deck: "Menghentikan pencacahan konstruksi dan menurunkan candidate L*_phi dari prinsip-prinsip pertama: suatu minimisasi Landauer berparameter-lantai atas primitif independen ala Felleisen melintasi delapan lantai komputasi, dua puluh satu strategi verifikasi deterministik, dua belas penguji falsifikasi, serta penggaris diferensial (U, O, R) yang dapat diputar ulang pada 12,117 bahasa."
lang: "id"
source: "ideal-language-derivation"
complete: true
---

<div id="the-prototypical-ideal-language-a-derived-formula-and-multi-strategy-research-plan" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="Akronim dan singkatan yang didefinisikan">
  <li>ABI: Antarmuka Biner Aplikasi (Application Binary Interface)</li>
  <li>ADC: Pengubah Analog-ke-Digital (Analog-to-Digital Converter)</li>
  <li>ADT: Tipe Data Aljabar (Algebraic Data Type)</li>
  <li>AGX: Modul Grafis dan Komputasi Mesin Otonom</li>
  <li>AI: Kecerdasan Buatan (Artificial Intelligence)</li>
  <li>AIEE: Institut Insinyur Listrik Amerika</li>
  <li>AMS: Perhimpunan Matematika Amerika (American Mathematical Society)</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AOT: Kompilasi mendahului waktu jalan (Ahead-Of-Time)</li>
  <li>API: Antarmuka Pemrograman Aplikasi (Application Programming Interface)</li>
  <li>APU: Unit Pemrosesan Dipercepat (Accelerated Processing Unit)</li>
  <li>ARM64: Arsitektur Arm 64-bit</li>
  <li>ASE: Rekayasa Perangkat Lunak Terotomatisasi (Automated Software Engineering)</li>
  <li>AWK: Bahasa pemrosesan teks Aho, Weinberger, dan Kernighan</li>
  <li>AST: Pohon Sintaks Abstrak (Abstract Syntax Tree)</li>
  <li>BEAM: Mesin Abstrak Erlang rancangan Bogdan</li>
  <li>BPF: Penyaring Paket Berkeley (Berkeley Packet Filter)</li>
  <li>BSS: Model mesin bilangan riil Blum-Shub-Smale</li>
  <li>BTF: Format Tipe BPF</li>
  <li>CACM: Communications of the ACM</li>
  <li>CAS: Penyimpanan Beralamat-Konten (Content-Addressed Storage)</li>
  <li>CBF: Fungsi Penghalang Kendali (Control Barrier Function)</li>
  <li>CCC: Kategori Tertutup Kartesian (Cartesian Closed Category)</li>
  <li>CGO: Simposium Pembangkitan dan Optimisasi Kode</li>
  <li>CHERI: Instruksi RISC yang Ditingkatkan Perangkat Keras Kapabilitas</li>
  <li>CI: Integrasi Berkelanjutan (Continuous Integration)</li>
  <li>CIM: Mesin Ising Koheren (Coherent Ising Machine)</li>
  <li>CLBG: Computer Language Benchmarks Game</li>
  <li>CLR: Lingkungan Jalan Bahasa Umum (Common Language Runtime)</li>
  <li>CMOS: Semikonduktor Oksida-Logam Komplementer</li>
  <li>CPS: Gaya Pengoperan Kontinuasi (Continuation-Passing Style)</li>
  <li>CPU: Unit Pemrosesan Pusat (Central Processing Unit)</li>
  <li>CSP: Proses Sekuensial Berkomunikasi (Communicating Sequential Processes)</li>
  <li>CSS: Kode pengoreksi galat kuantum Calderbank-Shor-Steane</li>
  <li>CSV: Nilai Terpisah-Koma (Comma-Separated Values)</li>
  <li>DAG: Graf Asiklik Berarah (Directed Acyclic Graph)</li>
  <li>DC: Arus Searah (Direct Current)</li>
  <li>DMA: Akses Memori Langsung (Direct Memory Access)</li>
  <li>DOI: Pengidentifikasi Objek Digital (Digital Object Identifier)</li>
  <li>DRAM: Memori Akses-Acak Dinamik</li>
  <li>DSL: Bahasa Spesifik-Ranah (Domain-Specific Language)</li>
  <li>DSP: Prosesor Sinyal Digital (Digital Signal Processor)</li>
  <li>EDVAC: Komputer Otomatis Variabel Diskret Elektronik</li>
  <li>ENTCS: Electronic Notes in Theoretical Computer Science</li>
  <li>FFT: Transformasi Fourier Cepat (Fast Fourier Transform)</li>
  <li>FIFO: Antrean perangkat keras Masuk-Pertama, Keluar-Pertama</li>
  <li>FPGA: Susunan Gerbang Terprogram-Lapangan (Field-Programmable Gate Array)</li>
  <li>G0: Granularitas tipe simpul mentah atau anak tangga pencarian waktu konstan</li>
  <li>G1: Granularitas nama konstruksi terkanonisasi</li>
  <li>G2: Granularitas leksikon konsep</li>
  <li>G3: Granularitas tingkat-stratum</li>
  <li>GC: Pengumpulan Sampah Memori (Garbage Collection)</li>
  <li>GHC: Kompilator Haskell Glasgow (Glasgow Haskell Compiler)</li>
  <li>GPAC: Komputer Analog Tujuan Umum (General Purpose Analog Computer)</li>
  <li>GPU: Unit Pemrosesan Grafis (Graphics Processing Unit)</li>
  <li>HOPL: Sejarah Bahasa Pemrograman (History of Programming Languages)</li>
  <li>HTML: Bahasa Markah Hiperteks (HyperText Markup Language)</li>
  <li>IBM: International Business Machines</li>
  <li>ICALP: Kolokium Internasional tentang Automata, Bahasa, dan Pemrograman</li>
  <li>IDL: Keluarga penguji falsifikasi Bahasa Turunan Ideal</li>
  <li>IEEE: Institut Insinyur Listrik dan Elektronik</li>
  <li>INA238: Pemantau daya digital presisi dari Texas Instruments</li>
  <li>INA3221: Pemantau pirau dan tegangan bus tiga kanal dari Texas Instruments</li>
  <li>IO: Masukan dan Keluaran (Input and Output)</li>
  <li>IOReport: Subsistem telemetri energi tanpa hak root pada Apple Silicon</li>
  <li>IQR: Rentang Antarkuartil (Interquartile Range)</li>
  <li>IR: Representasi Antara (Intermediate Representation)</li>
  <li>ISA: Arsitektur Set Instruksi (Instruction Set Architecture)</li>
  <li>JACM: Journal of the ACM</li>
  <li>JIT: Kompilasi Tepat-Saat-Jalan (Just-In-Time)</li>
  <li>JLAP: Journal of Logic and Algebraic Programming</li>
  <li>JSC: Mesin virtual JavaScriptCore</li>
  <li>JSON: Notasi Objek JavaScript (JavaScript Object Notation)</li>
  <li>JVM: Mesin Virtual Java (Java Virtual Machine)</li>
  <li>KL: Divergensi Kullback-Leibler</li>
  <li>LMCS: Logical Methods in Computer Science</li>
  <li>LLVM: Infrastruktur kompilator Low Level Virtual Machine</li>
  <li>LSP: Protokol Peladen Bahasa (Language Server Protocol)</li>
  <li>LUT: Tabel Pencarian (Lookup Table)</li>
  <li>MDL: Panjang Deskripsi Minimum (Minimum Description Length)</li>
  <li>MLIR: Representasi Antara Multi-Tingkat (Multi-Level Intermediate Representation)</li>
  <li>MLISP: Inti LISP minimal 9-perintah yang lengkap secara Turing</li>
  <li>MMIO: Masukan dan Keluaran Terpetakan-Memori</li>
  <li>MPU: Unit Perlindungan Memori (Memory Protection Unit)</li>
  <li>MUX: Multiplekser</li>
  <li>N64: Inti enam puluh empat atom Basis Pengodean Universal</li>
  <li>NVIDIA: Perangkat keras komputasi dipercepat NVIDIA</li>
  <li>ODE: Persamaan Diferensial Biasa (Ordinary Differential Equation)</li>
  <li>OISC: Komputer Set Satu-Instruksi (One-Instruction Set Computer)</li>
  <li>OOPSLA: Pemrograman Berorientasi-Objek, Sistem, Bahasa, dan Aplikasi</li>
  <li>OS: Sistem Operasi (Operating System)</li>
  <li>PHP: PHP Hypertext Preprocessor</li>
  <li>PLDB: Basis Data Bahasa Pemrograman (Programming Language Database)</li>
  <li>PLDI: Desain dan Implementasi Bahasa Pemrograman</li>
  <li>PNAS: Proceedings of the National Academy of Sciences</li>
  <li>PR: Permintaan Tarik (Pull Request)</li>
  <li>QIR: Representasi Antara Kuantum (Quantum Intermediate Representation)</li>
  <li>RAM: Memori Akses-Acak (Random-Access Memory)</li>
  <li>RAPL: Batas Daya Rerata Berjalan (Running Average Power Limit)</li>
  <li>RCE: Reality Code Engine</li>
  <li>RFC: Permintaan Komentar (Request for Comments)</li>
  <li>RISC: Komputer Set Instruksi Tereduksi</li>
  <li>SC: Keluarga aturan Komposisi-Penetapan (Settle-Composition)</li>
  <li>SHA: Algoritma Hash Aman (Secure Hash Algorithm)</li>
  <li>SIMD: Instruksi Tunggal, Data Jamak</li>
  <li>SKI: Kalkulus kombinator S, K, dan I</li>
  <li>SNR: Nisbah Sinyal-terhadap-Derau (Signal-to-Noise Ratio)</li>
  <li>SPIR: Representasi Antara Portabel Standar</li>
  <li>SQL: Bahasa Kueri Terstruktur (Structured Query Language)</li>
  <li>SRAM: Memori Akses-Acak Statik</li>
  <li>SSA: Penugasan Tunggal Statik (Static Single Assignment)</li>
  <li>SSH: Cangkang Aman (Secure Shell)</li>
  <li>SUBLEQ: Kurangkan dan Bercabang jika Kurang dari atau Sama dengan Nol</li>
  <li>TBS: Keluarga penguji falsifikasi Solusi Tiga-Benda</li>
  <li>TI: Texas Instruments</li>
  <li>TOPLAS: Transactions on Programming Languages and Systems</li>
  <li>UCB: Basis Pengodean Universal (Universal Coding Basis)</li>
  <li>UI: Antarmuka Pengguna (User Interface)</li>
  <li>URL: Penunjuk Sumber Daya Seragam (Uniform Resource Locator)</li>
  <li>VM: Mesin Virtual (Virtual Machine)</li>
  <li>Wasm: WebAssembly</li>
  <li>WasmGC: Ekstensi pengumpulan sampah memori pada WebAssembly</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Edisi cetak arsip: <a href="/pdfs/ideal-language-derivation.pdf">HTML-ke-PDF</a> · <a href="/pdfs/latex/ideal-language-derivation.pdf">PDF Tata-Letak LaTeX</a> (<a href="/pdfs/latex/ideal-language-derivation.tex">sumber .tex</a>) · Tanda terima deterministik Gelombang-1 &amp; Gelombang-2 (<code>17/21</code> jalur, <code>26</code> berkas): <a href="/data/lstar/manifest.json">/data/lstar/manifest.json</a> (<code>sha256: d085138572f8b403...</code>)
</p>

> **Intisari: rumus di atas pencacahan.** Angka `131` adalah hasil sensus: jumlah nama konstruksi permukaan yang melampaui ambang batas frekuensi `8.8%` di seluruh tata bahasa Tree-sitter terukur (`45 ± 1` pada `25%`). Angka tersebut tidak pernah dimaksudkan sebagai tujuan akhir. Bahasa ideal adalah suatu titik tetap yang kita turunkan secara matematis, yakni $L^*_\varphi$. Ukurannya lahir dari hasil penurunan tersebut alih-alih dipilih terlebih dahulu. Kelengkapan Turing hanyalah salah satu kandidat lantai historis di bawah $L^*_\varphi$, yang diuji alih-alih diasumsikan begitu saja terhadap silikon yang interaktif, berhingga, dan berbatas energi. Pensaklaran biner diskret pun tidak diandaikan sejak awal: apabila suatu primitif bertahan semata-mata karena transistor membuat pensaklaran bistabil menjadi murah, primitif tersebut merupakan artefak era transistor dan bukan invarian komputasi yang mandiri dari substrat. Setiap primitif wajib meraih kelayakan masuk dua kali: sekali melalui daya ungkap lokal dan sekali lagi melalui joule.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Abstrak

Iterasi terdahulu dari [The Language Constellation](/constellation/) dan studi-studi pendampingnya memproyeksikan tata bahasa Tree-sitter terukur ke atas `131` konstruksi sintaktik serta membuktikan sifat pemampatan Panjang Deskripsi Minimum (`MDL`) bersyarat atas matriks masukan tersebut di dalam Basis Pengodean Universal `64`-pembangkit (`UCB` / `N64`). Mengaudit jalur pipa tersebut menyingkap pembedaan mendasar antara **pengamatan rapat** (katalog bintang Tycho Brahe) dan **penurunan dari prinsip-prinsip pertama** (persamaan orbit Johannes Kepler): menyaring frekuensi simpul AST dengan ambang batas editorial $\theta$ hanya menghitung apa yang paling sering disalin oleh para perancang bahasa historis (`131` nama pada $\theta \approx 8.8\%$ di atas tata bahasa terdeklarasi `G1`; `45 ± 1` pada $\theta = 25\%$), bukan apa yang wajib diungkapkan oleh sistem komputasi yang dapat diwujudkan secara fisik.

Makalah ini merumuskan bahasa ideal prototipikal sebagai persoalan minimisasi energi Landauer terkendala,

$$L^*_\varphi = \arg\min_{C \subseteq U} \Lambda(C) \quad \text{subject to} \quad \text{cover}(C) = S,\; \text{Floor}_\varphi(C),\; \forall c \in C : \text{Indep}(c, C),$$

dengan syarat kemandirian yang menuntut ketakterungkapan-makro ala Felleisen $c \notin \text{MacroExp}(C \setminus \{c\})$ atau nisbah kelebihan bayar energi $\rho_{\text{enc}}(c) > \kappa$ di seluruh rangkaian tugas tersemat. Alih-alih memperlakukan kelengkapan Church-Turing sebagai aksioma, Bagian 1 mengevaluasi **delapan kandidat lantai komputasi** $\varphi \in \Phi$ secara berdampingan: mulai dari Turing/Church/Kleene/Post (`1936`, `~5` primitif tak bertipe) dan mekanisme Gandy (`1980`, `~6` primitif) hingga pilihan kerja kami, yaitu **lantai keadaan-hingga + interaksi dengan pembukuan penghapusan Landauer** (`~10-12` primitif terbuka), berdampingan dengan lantai reversibel, analog kontinu (`GPAC`/`BSS`), lanskap-energi (`Hopfield`/`Ising` yang menambahkan `'settle'` di samping `'step'`), serta lantai termodinamik/dalam-memori, yang dipagari di bagian atas oleh hiperkomputasi (`Copeland 2002`) secara ketat semata-mata sebagai penguji falsifikasi non-fisik.

Untuk mencegah metodologi tunggal mana pun menyelundupkan kembali bias sensus ke dalam $L^*_\varphi$, Bagian 2 memensiunkan `131` sebagai batas potong `census v1`, Bagian 3 memformalkan model biaya Landauer terkendala, Bagian 4 menyelaraskan siklus tiga-benda serta menetapkan tujuh **Gerbang Kesiapan Penggaris**, dan Bagian 5 mendaftarkan **rencana penelitian deterministik dua puluh satu strategi (`S1`-`S21`)** yang dipartisi ke dalam gugus `Primitive`, `Energy`, `Descriptive`, dan `Adversarial`. Bagian 6 melaporkan **eksekusi deterministik Gelombang 1 dan 2 (`17 / 21` jalur: `S1`-`S6`, `S8`-`S11`, `S14`-`S17`, `S19`-`S21`)** di seluruh `26` artefak beralamat-konten yang dapat direproduksi secara identik per-bit (`sha256: d0851385...`): **`6 / 6` jalur `Primitive` non-sensus** (`S1`, `S5` `CCC`/penangan efek, `S6` `MDL` dua-bagian Rissanen, `S8` logika linier/Curry-Howard, `S9` kalkulus-$\pi$/`CSP`, sintesis `S15` + batas bawah `SKI`/`OISC` `S17`) berkonvergensi hingga isomorfisme pada **`10` primitif inti** (`11` hanya apabila pelemahan penyegel/pembuka-segel kapabilitas dinamik direifikasi; kapabilitas statik menambahkan `0` primitif di bawah pelingkupan-$\nu$ leksikal); penyapuan energi tiga-inang tanpa hak root melintasi `Framework Ryzen AI Max+ 395` (RAPL `Linux powercap`, `11` bahasa, bersama uji rintis `Intel i9-13900H`), `Apple M3 Ultra` (IOReport `macmon`, `20` bahasa), dan `Apple M5 Max` (`macmon`, `8` bahasa) mengkalibrasi $\kappa = 4.0$ (nisbah pengodean rerata geometrik tiga-inang sebesar `3.19×`-`15.32×`; `Spearman ρ = 1.000` kotor pada `M5 Max` dibandingkan dengan `M3 Ultra` serta `0.900` dibandingkan dengan `Ryzen AI Max+ 395`); serta evaluasi uji-tahan prospektif melampaui **`25 / 25` (`100.0% >= 95%`)** pada tata bahasa baru yang masuk `287..311` (`64 / 64` di sepanjang `287..350`) dengan `0` primitif baru yang diperlukan. Bagian 7 menyatakan dua belas penguji falsifikasi (`IDL-F1`-`IDL-F12`), Bagian 8 menutup ketujuh butir rekonsiliasi lintas-situs, dan Bagian 9 mencatat urutan pengguliran lima-langkah. Sambil menunggu jalur Gelombang-3 (`S7`, `S12`, `S13`, `S18`) serta persetujuan eksplisit pembekuan ambang penggaris, inti turunan ini tetap diberi label secara ketat sebagai **`candidate L*_φ (still refining)`**.

---

<div id="1-the-ideal-language-as-a-derivable-formula" class="anchor-alias" aria-hidden="true"></div>

## 1. Bahasa Ideal sebagai Rumus yang Dapat Diturunkan

<div id="11-moving-beyond-the-1936-clerk-model" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Melampaui Model Juru Tulis 1936

Pertanyaan utama dalam perancangan bahasa pemrograman bukan lagi *"apa yang dituntut oleh kelengkapan Turing?"*, melainkan *"apa yang wajib diungkapkan oleh sistem komputasi mana pun yang dapat diwujudkan secara fisik, dan berapa biaya termodinamiknya?"*

Pada tahun `1936`, Alan Turing [1] menjawab *Entscheidungsproblem* Hilbert dengan mengidealkan seorang juru tulis manusia yang bekerja dengan perhatian lokal berhingga serta pasokan pita kertas yang tak terbatas. Alonzo Church (kalkulus-`\lambda` [2]), Stephen Kleene (fungsi $\mu$-rekursif [3]), dan Emil Post (aturan penulisan-ulang kombinatorik [4]) tiba pada kelas fungsi bilangan bulat terhitung yang setara secara ekstensional pada tahun yang sama. Konvergensi mereka merupakan bukti kuat mengenai batas-batas manipulasi simbol mekanis di atas ruang coretan tak terbatas. Namun konvergensi tersebut **bukan** bukti mengenai apa yang seharusnya diungkapkan secara bawaan oleh mesin berhingga yang beranggaran energi serta tergandeng pada sensor fisik, jaringan, dan aktuator.

Setiap sistem komputasi nyata menjalankan enam tindakan fisik tak-tereduksi: sistem tersebut **membedakan keadaan**, **mempertahankan keadaan melintasi waktu**, **mengulang transisi**, **menyusun bagian-bagian modular**, **bertukar informasi dengan lingkungan eksternal**, dan **mendisipasikan setidaknya $k_B T \ln 2$ panas untuk setiap bit yang dihapus**. Lantai formal minimal mana pun yang merangkum operasi-operasi tersebut merupakan parameter teruji $\varphi$, bukan warisan tahun `1936` yang diterima tanpa dipertanyakan.

<div id="12-eight-candidate-computational-floors-side-by-side" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Delapan Kandidat Lantai Komputasi Secara Berdampingan

Tabel 1 mengevaluasi delapan kandidat lantai di dalam $\Phi$ yang dieksekusi pada Jalur `S1` ([`/data/lstar/`](/data/lstar/manifest.json)).

| Lantai $\varphi$ | Sumber Primer | Klaim Inti | Implikasi Himpunan Konstruksi (Keluaran `S1`) |
| :--- | :--- | :--- | :--- |
| **$\varphi_1$ · Turing / Church / Kleene / Post (`1936`)** | Turing [1], Church [2], Kleene [3], Post [4] | Pita tak terbatas atau rekursi tak dibatasi mendefinisikan keterhitungan efektif | Membutuhkan percabangan bersyarat, rekursi/simpal tak terbatas, dan keadaan tak terbatas. Kalkulus $\lambda$ tak bertipe saja sudah memadai secara prinsip; `~5` primitif (`\lambda`, pilihan, simpal, ref, kendali) sebelum penghargaan energi; konkurensi dan tipe menjadi pengodean global |
| **$\varphi_2$ · Mekanisme Gandy (`1980`)** | Gandy [5], Deutsch [6] | Mesin diskret fisik mematuhi kerapatan keadaan berhingga, lokalitas kausal, dan laju sinyal terbatas, tanpa menghitung melebihi mesin Turing | Keterputusan asimtotik yang sama dengan $\varphi_1$, tetapi lokalitas kausal mengangkat **komposisi paralel terbatas** (`~6` primitif) dari sekadar pengodean penyisipan global menjadi keniscayaan struktural |
| **$\varphi_3$ · Keadaan-Hingga + Interaksi + Landauer (Pilihan Kerja)** | Milner [7], Wegner [8], Landauer [9] | Silikon nyata adalah transduser keadaan-hingga yang tergandeng ke lingkungan; penyimpanan tak terbatas adalah permintaan alokasi eksternal, dan penghapusan bit membayar $k_B T \ln 2$ | Pita internal tak terbatas berubah menjadi **interaksi kanal**; simpal bersifat tak terbatas dalam **waktu**, bukan ruang internal; penambahan batas pengodean Landauer (`\kappa`) + penyegelan bertipe + spesifikasi menghasilkan **`~10-12` primitif terbuka** |
| **$\varphi_4$ · Reversibel / Berbatas-Landauer (`1961-1973`)** | Landauer [9], Bennett [10], Bérut dkk. [11] | Hanya penghapusan bit logis yang memikul lantai wajib $k_B T \ln 2$; pembaruan bijektif menghindari panas penghapusan mendasar | Penugasan destruktif terurai menjadi **pembaruan reversibel** (`x ^= f(y)`) ditambah **konstruksi `erase` eksplisit berbiaya**, yang membuat disipasi termodinamik tampak langsung pada sintaks |
| **$\varphi_5$ · Kontinu / Analog (`GPAC` / `BSS`)** | Shannon [12], Blum-Shub-Smale [13] | Penganalisis diferensial (`GPAC`) mengintegrasikan lintasan kontinu; mesin `BSS` menghitung di atas bilangan riil eksak | Menambahkan integrasi kontinu (`dy = u dv`); penting bagi kendali dan fisika, meskipun bilangan riil `BSS` berketelitian tak-hingga bersifat non-fisik di bawah derau termal |
| **$\varphi_6$ · Lanskap Energi (`S21`)** | Hopfield [14], Inagaki dkk. (`CIM`) [15] | Komputasi sebagai relaksasi fisik menuju titik minimum suatu Hamiltonian sasaran $H(x)$ | Menambahkan **`settle`** di samping **`step`**; kendala dan fungsi sasaran menjadi warga kelas satu, dan penghapusan Landauer ditangguhkan hingga pembacaan bistabil terminal |
| **$\varphi_7$ · Termodinamik, Osilator & Dalam-Memori** | Csaba & Porod [16], Sebastian dkk. [17] | Fluktuasi termal, fase tergandeng, dan konduktansi memristif menghitung secara langsung di dalam ruang penyimpanan | **Stratum `State` dan `Data` menyatu** karena penyimpanan adalah tempat berlangsungnya komputasi; menandai perpindahan `load`/`store` terpisah sebagai artefak bus von Neumann |
| **$\varphi_8$ · Hiperkomputasi (Pagar Penguji Falsifikasi)** | Copeland [18] | Orakel penghentian atau mesin waktu-tak-hingga yang melampaui keterputusan Turing | **Dipertahankan secara ketat sebagai penguji falsifikasi, tidak pernah sebagai sasaran bangun.** Tidak memiliki perwujudan fisik; menandai pagar luar non-fisik dari $\Phi$ |

**Pilihan kerja:** Kami mengadopsi $\varphi_3$ (**keadaan-hingga + interaksi dengan pembukuan Landauer**) sebagai lantai kerja utama, sembari mengenali model Turing $\varphi_1$ sebagai batas singular dari $\varphi_3$ ketika lingkungan eksternal memasok penyimpanan gratis tanpa batas. Setiap klaim atas $L^*_\varphi$ selalu mencantumkan subskrip lantainya secara eksplisit, dan tidak ada himpunan kandidat primitif yang boleh dipromosikan tanpa terlebih dahulu lulus evaluasi lanskap non-diskret di bawah $\varphi_6/\varphi_7$ (`Track S21`).

![Gambar 1: Menurunkan candidate L*_phi di sepanjang delapan lantai komputasi serta memisahkan tiga objek kuantitatif yang berbeda (131 nama sensus v1, 64 pembangkit kompilator N64, dan primitif independen candidate L*_phi).](/figures/ideal-language-derivation/candidate-floors-and-formula.svg)

<div id="13-six-tests-the-turing-framing-must-survive" class="anchor-alias" aria-hidden="true"></div>

### 1.3 Enam Pengujian yang Harus Dilalui Kerangka Turing

Sebelum mempertahankan konstruksi apa pun yang satu-satunya pembenarannya adalah kelengkapan Turing klasik, Jalur `S1` menghadapkan kerangka Turing pada enam pengujian operasional:

1. **Keadaan berhingga:** Apakah pembenaran suatu konstruksi bergantung pada memori internal tak terhingga? Menghapus asumsi pita tak-hingga mengubah tepat nol instruksi pada silikon ber-RAM berhingga yang dipasarkan; keadaan internal terbatas ditambah kanal `allocate` lingkunganlah yang menjalankan pekerjaan sesungguhnya.
2. **Energi per bit terhapus:** Hargai setiap primitif dalam kelipatan $k_B T \ln 2$ (`2.871 × 10⁻²¹ J/bit` pada `300 K`). Apabila suatu konstruksi yang hanya diperlukan oleh pengodean pita tak-terbatas menghabiskan lebih banyak energi dibandingkan mesin keadaan terbatas atau padanan pencariannya (`RCE G0` pada `9.17 nJ`), suku energi akan menolaknya.
3. **Batas waktu dan aksi fisik:** Batas-batas fundamental atas jumlah operasi per joule-detik (Margolus & Levitin [19]; Lloyd [20]) membatasi apa yang dapat dieksekusi oleh volume fisik berhingga mana pun. Fragmen waktu-terbatas yang terputuskan (`Linux eBPF`, cincin total `RCE`) telah mencakup mesin paket, kodek, dan gerbang keselamatan tanpa simpal tak dibatasi yang tak-terputuskan penghentiannya.
4. **Interaksi:** Peladen reaktif, hipervisor, dan pengendali simpal-tertutup tidak dapat ditulis sebagai fungsi tertutup dari-pita-ke-pita tanpa mengodekan seluruh dunia luar sebagai pita masukan tak-hingga yang telah dihitung sebelumnya (Milner [7]; Wegner [8]). Oleh sebab itu, interaksi bersifat primitif, bukan hasil pengodean.
5. **Kemandirian substrat:** Persamaan diferensial biasa (`ODE`) polinomial kontinu menghitung tepat kelas kompleksitas `P` di atas ranah kompak, tanpa melampaui mesin Turing diskret dalam keterhitungan (Bournez, Graça & Pouly [21]), sementara gerbang analog mempertukarkan pemulihan sinyal tingkat-bit dengan derau termal (Sarpeshkar [22]). Menurunkan ulang $L^*_\varphi$ pada $\varphi_6$ menguji biaya dan bentuk abstraksi, bukan daya hiper-Turing.
6. **Aturan keputusan:** Setiap kali $\varphi_1$ gagal dalam suatu pengujian pada silikon nyata (sebagaimana $\varphi_1$ gagal pada Pengujian 1, 2, dan 4), $L^*_\varphi$ diturunkan ulang pada $\varphi_3$ dan $\varphi_6$, lalu kedua himpunan diterbitkan secara berdampingan (`l-star-turing-1936.json` dibandingkan dengan `l-star-finite-interaction-landauer.json`) agar biaya eksak dari pemilihan suatu lantai senantiasa tampak jelas.

<div id="14-seven-semantic-strata-and-necessary-primitives" class="anchor-alias" aria-hidden="true"></div>

### 1.4 Tujuh Strata Semantik dan Primitif yang Diperlukan

Berangkat dari garis dasar kendali terstruktur Böhm & Jacopini [23] dan memperkuat daya ungkap lokal melalui kerangka ketereliminasian-makro Felleisen [24], penangan efek aljabar Plotkin & Pretnar [25], teorema penyegelan eksistensial Mitchell & Plotkin [26], serta korespondensi proposisi-sebagai-tipe Wadler [27], Tabel 2 mencatat penurunan pada lantai kerja (`\varphi_3`) di ketujuh strata semantik non-leksikal $S$.

| Stratum | Kandidat Primitif | Argumen Keniscayaan & Kemandirian | Status Gelombang-1 |
| :--- | :--- | :--- | :--- |
| **`control`** | `guarded_choice` (analisis kasus atas jumlah) | Tanpa analisis kasus atas tipe jumlah, perilaku selanjutnya tidak dapat bercabang mengikuti keadaan teramati; pengodean Boolean Church membayar beban lebih sebesar `2.72×-7.08×` | **Diturunkan** |
| **`control`** | `reactive_time_loop` (iterasi melintasi waktu) | Diperlukan pada setiap lantai; tak terbatas dalam ruang+waktu pada $\varphi_1$, tak terbatas dalam **waktu saja** pada $\varphi_3$, terbatas per kejadian pada `eBPF` / `RCE` | **Diturunkan (bentuk bergantung pada $\varphi$)** |
| **`control`** | `effect_handler_delimited` | Eksepsi, pembangkit, dan penangguhan `async` tidak terungkapkan secara makro lokal di dalam inti murni [24]; penangan menyatukan ketiganya [25], meskipun `S21` menandai penangkapan tumpukan-panggilan sebagai spesifik-inang-diskret | **Kandidat** |
| **`data`** | `lambda_abstraction` | Penamaan parametrik dan komposisi perilaku; eliminasi kombinator (`SKI`) meledakkan ukuran suku secara super-linier | **Diturunkan** |
| **`data`** | `algebraic_product_sum_recursive` | Terungkapkan secara makro lokal dalam kalkulus $\lambda$ tak bertipe lewat pengodean Church, **tetapi** pengodean penutupan terkompilasi hangat membayar `7.08×` pada `M5 Max` (`> \kappa = 4.0`) | **Diterima lewat suku energi ($\kappa$ terbuka)** |
| **`state`** | `reference_cell` (`reversible_update + erase` pada $\varphi_4$) | Penugasan sel keadaan dapat-ubah tidak terungkapkan secara makro lokal tanpa penulisan ulang pengoperan-keadaan global pada pemanggil tak terkait ([24], Teorema 3.10) | **Diturunkan** |
| **`concurrency`** | `parallel_composition` + `channel_interaction` | Bersifat struktural pada lantai Gandy ($\varphi_2$) dan interaksi ($\varphi_3$) [5, 7]; hanya dapat direduksi melalui transformasi penjadwal global pada $\varphi_1$ | **Diturunkan pada lantai kerja** |
| **`capability`** | `capability_authority_token` (tanpa wewenang ambien) | Mencegah pemalsuan wewenang; masih terbuka apakah membutuhkan `0` primitif baru (disiplin leksikal di atas `\lambda` + `ref` + penyegelan, seperti impor `Wasm`) atau `1` primitif pelemahan | **Terbuka (`0` atau `1`)** |
| **`interface`** | `abstract_existential_type` (penyegelan modul) | Penyembunyian representasi terbukti tak terdefinisikan tanpa kuantifikasi tipe eksistensial $\exists t.\,\tau$ (Mitchell & Plotkin [26]) | **Diturunkan** |
| **`verification`** | `refinement_or_proposition_type` | Jaminan perilaku statik menuntut spesifikasi yang dapat diperiksa mesin [27]; mencakup di bawah `0.5%` simpul AST permukaan karena tata bahasa arus utama menggeser spesifikasi ke pustaka atau komentar | **Kandidat (bahasa dibandingkan dengan rantai-alat)** |

<div id="15-the-formula-and-where-the-count-lands" class="anchor-alias" aria-hidden="true"></div>

### 1.5 Rumus dan Di Mana Cacahnya Berlabuh Saat Ini

Mengumpulkan syarat daya ungkap dan syarat termodinamik menghasilkan spesifikasi titik-tetap eksak berikut:

$$L^*_\varphi = \arg\min_{C \subseteq U} \Lambda(C) \quad \text{subject to} \quad \text{cover}(C) = S,\; \text{Floor}_\varphi(C),\; \forall c \in C : \text{Indep}(c, C)$$

$$\text{Indep}(c, C) \iff c \notin \text{MacroExp}(C \setminus \{c\}) \;\lor\; \rho_{\text{enc}}(c) > \kappa$$

Di sini $S$ melambangkan tujuh strata semantik (`control`, `state`, `data`, `concurrency`, `capability`, `interface`, `verification`), $U$ adalah semesta kandidat primitif yang diusulkan oleh tata bahasa terukur, IR kompilator, dan atom semantik, $\varphi \in \Phi$ adalah lantai komputasi yang diuji, $\text{MacroExp}$ melambangkan keterungkapan-makro sintaktik lokal ala Felleisen (terjemahan yang tidak menulis ulang modul-modul tak terkait [24]), $\rho_{\text{enc}}(c)$ adalah biaya energi kelipatan-Landauer dari pengodean makro terbaik atas $c$ dibagi dengan penurunan bawaan atas $c$ pada substrat yang sama, $\kappa$ adalah ambang batas penerimaan energi editorial yang diterbitkan (`\kappa = 4.0` yang diusulkan pada Gelombang 1), dan $\Lambda(C)$ adalah biaya agregat kelipatan-Landauer di seluruh rangkaian tugas tersemat.

Empat sifat struktural mengatur $L^*_\varphi$:
1. **Keniscayaan:** Menghapus sembarang $c \in L^*_\varphi$ akan membiarkan suatu stratum di dalam $S$ tidak tercakup, memaksa pengodean global seluruh-program (`CPS` atau perutean keadaan global), atau melipatgandakan biaya energi melampaui $\kappa$.
2. **Kecukupan:** Setiap stratum di dalam $S$ tercakup secara bawaan di bawah lantai $\varphi$, dan setiap program tolok ukur tersemat menerima terjemahan komposisional lokal ke dalam $L^*_\varphi$.
3. **Relativitas lantai:** Kecukupan senantiasa menyandang subskrip $\varphi$; `"ideal"` berarti optimal relatif terhadap `(S, \varphi, \kappa, \mathcal{T})`.
4. **Invariansi anti-penalaan-ulang:** $L^*_\varphi$ berubah **hanya** apabila $S$, $\varphi$, $\kappa$, atau rangkaian tugas tersemat berubah, tidak pernah demi menyanjung suatu bahasa permukaan yang populer.

**Di mana cacahnya berlabuh saat ini:** Di bawah daya ungkap semata pada lantai Turing tak bertipe ($\varphi_1$), inti tersebut menyusut menjadi kira-kira **lima** primitif (`\lambda`, pilihan berpenjaga, rekursi tak terbatas, sel referensi, operator kendali, atau bahkan lebih sedikit apabila kanal paralel tetap dikodekan). Mengembalikan suku energi Landauer ($\rho_{\text{enc}} > \kappa$), kanal reaktif terbuka, penyegelan antarmuka eksistensial, dan verifikasi pada lantai kerja ($\varphi_3$) menempatkan **`candidate L*_φ` di kisaran sepuluh hingga dua belas primitif** (`11` pada Tabel 2, dengan `capability` menyumbang `0` atau `1`, sementara `verification` + `effect_handler` bergantung pada batas antara bahasa-dan-rantai-alat serta batas tumpukan diskret).

> **Tiga objek yang berbeda.** Angka `131` menghitung nama konstruksi AST permukaan pada batas potong sensus `G1` sebesar `8.8%` (`census v1`). Keenam puluh empat (`64`) atom `N64` (`UCB v2.0.0 @ 26f9f2a`) adalah pembangkit kompilator `BondWord(u32)` selebar tetap yang disusun melintasi `8` strata aljabar (`Data` dibelah menjadi `Value` + `Relational`). Adapun `candidate L*_φ` menghitung primitif bahasa independen yang diturunkan dari `(S, \varphi, \kappa)`. Tidak satu pun dari ketiga angka ini keliru, dan tidak satu pun dari dua angka pertama boleh disajikan sebagai ukuran bahasa ideal.

<div id="16-substrate-not-switching" class="anchor-alias" aria-hidden="true"></div>

### 1.6 Substrat, Bukan Pensaklaran

Pensaklaran Boolean diskret tidak pernah menjadi tujuan hakiki dari komputasi; melainkan konsekuensi rekayasa dari apa yang berhasil dibuat andal dan murah oleh relai elektromekanis (Shannon `1938` [28]), tabung hampa (von Neumann `1945` [29]), serta transistor kontak-titik dan CMOS (Bardeen & Brattain `1948` [30]). Setiap bahan purwarupa yang dominan membekukan suatu paradigma pemrograman di sekeliling dirinya sendiri. Karena gerbang bistabil CMOS memulihkan tegangan analog berderau kembali ke `{0, 1}` pada setiap tahap, komposisi sekuensial mendalam menjadi nyaris gratis (Sarpeshkar [22]), sehingga menyembunyikan pajak bus von Neumann dan disipasi kapasitansi per-gerbang. Aturan tetap `IDL-F12` mewajibkan setiap kandidat $L^*_\varphi$ diuji pada setidaknya satu substrat lanskap-energi non-diskret (`Track S21`) agar kenyamanan warisan era transistor dapat dipisahkan dari kebutuhan yang mandiri terhadap substrat.

---

<div id="2-differential-assessment-of-12117-languages" class="anchor-alias" aria-hidden="true"></div>

## 2. Penilaian Diferensial atas 12,117 Bahasa

Begitu `candidate L*_φ` berfungsi sebagai titik asal acuan, setiap bahasa pemrograman yang ada $L$ berubah menjadi suatu **vektor delta** deterministik `(U(L), O(L), R(L))` alih-alih peringkat papan skor ad-hoc:

| Komponen Delta | Definisi Matematis | Sumber Data Primer |
| :--- | :--- | :--- |
| **`U` · Kurang-ungkap** | Vektor per-stratum di atas $S$ yang mencatat apakah $L$ mencakup setiap stratum melalui primitif `native`, `local_macro`, `global_encoding` / konvensi pustaka, atau `absent` | Simpul tata bahasa $\to$ peta antara `census v1` $\to$ peta primitif $L^*_\varphi$; simpul tak terpetakan masuk ke `residual` eksplisit, tidak pernah ke penampung senyap |
| **`O` · Kelebihan bayar** | $\log_2 \rho(L, f) = \log_2 \big(\Lambda(L, f) / \Lambda(\text{ref}, f)\big)$ dalam satuan bit kelebihan bayar energi di atas penurunan acuan (garis dasar `C -O3` hingga penurunan bawaan $L^*_\varphi$ rampung) | Joule terukur atau dinyatakan ulang (`measured_j` atau `reported_j` pada silikon identik); bernilai `null` jika belum diukur, dengan **nol nilai karangan** |
| **`R` · Permukaan redundan** | Bentuk permukaan tak-ortogonal per primitif $L^*_\varphi$ yang melebihi `1`, dipasangkan dengan redundansi Shannon `census v1` sebesar $1 - H_{\text{struct}} / \log_2 C$ | Inventaris simpul tata bahasa Tree-sitter terukur dan profil pemakaian `Rosetta Code` |

Menjalankan protokol deterministik lima-langkah (**Sematkan $\to$ Petakan $\to$ Nilai $\to$ Cakup $\to$ Putar Ulang**) di dalam [`/data/lstar/differential-12117-scores.json`](/data/lstar/differential-12117-scores.json) mempartisi seluruh registri `12,117` bahasa tanpa rekayasa data:
- **`323` bahasa** dengan tata bahasa Tree-sitter terverifikasi, tabel pencarian konstruksi (`256` proyeksi `lut`), atau audit tata bahasa `AI-native` memperoleh kartu delta `(U, O, R)` beralamat-konten (`21` di antaranya menyandang skor bit `O = \log_2 \rho` RAPL mentah Kelas-A/B, seperti `C = 0.00 bits`, `Rust = +0.057 bits`, `Ada = +0.722 bits`, `Go = +1.287 bits`, `OCaml = +1.328 bits`, `JavaScript = +1.705 bits`, `TypeScript = +1.903 bits`, `Haskell = +1.934 bits`, `Erlang = +4.695 bits`, dan `Python = +4.991 bits`, sementara `Lean` dan `Agda` meraih cakupan `verification` `native` dengan `O = null` sembari menunggu kesetaraan tolok ukur tersemat).
- **`11,794` bahasa** (`11,744` entri peta bintang tanpa tata bahasa terukur ditambah `50` rekaman simbolik/templat terkatalog tanpa koordinat peta bintang, yang menyelaraskan `12,067 + 50 = 12,117`) diberi label eksplisit sebagai **`catalogued_and_unscored`**.

---

<div id="3-the-landauer-normalized-energy-axis" class="anchor-alias" aria-hidden="true"></div>

## 3. Sumbu Energi Ternormalisasi-Landauer

Bagi suatu bahasa $L$ yang mengeksekusi tugas tersemat $t$ di atas substrat fisik $f$ pada suhu acuan terdeklarasi $T = 300\text{ K}$, biaya termodinamik dalam kelipatan Landauer adalah:

$$\Lambda(L, t, f) = \frac{E_{\text{meas}}(L, t, f)}{k_B T \ln 2}, \qquad k_B T \ln 2 = 2.871 \times 10^{-21}\text{ J/bit at } 300\text{ K}.$$

Keefektifan tugas serta nisbah kelebihan bayar pada substrat yang sama diturunkan secara langsung:

$$F(L, t, f) = \frac{M(t)}{\Lambda(L, t, f)}, \qquad \rho(L, f) = \frac{\Lambda(L, f)}{\Lambda(\text{ref}, f)},$$

dengan $M(t)$ menyatakan kompleksitas spesifikasi tugas (satuan makna) dan $\Lambda \approx N_{\text{ops}}(L, t) \times \sigma_f$ memfaktorkan cacah operasi bahasa-dan-waktu-jalan dari faktor disipasi substrat $\sigma_f$. Karena $\rho(L, f)$ membagi dua eksekusi pada inang $f$ yang **sama** dan pada suhu acuan yang sama, suku $k_B T \ln 2$ dan $\sigma_f$ saling meniadakan hingga orde pertama, sehingga urutan peringkat dapat diperbandingkan melintasi `x86_64`, `ARM64`, dan `RISC-V`.

Lima invarian pengukuran mengatur setiap tabel energi di dalam program penelitian ini:
1. **Pemisahan suhu:** Deklarasikan $T_{\text{ref}} = 300\text{ K}$ untuk konstanta Landauer dan laporkan suhu keping silikon aktual (`60.0 °C` pada `i9-13900H`, `65.85-66.03 °C` pada `M5 Max`) pada ruas terpisah.
2. **Kelipatan, bukan klaim bit terhapus:** Pencacah perangkat keras mengukur joule, bukan penghapusan bit logis; $\Lambda$ secara ketat merupakan kelipatan tak berdimensi dari satuan Landauer pada $300\text{ K}$ (`~10⁹` hingga `10¹²` pada CMOS masa kini).
3. **Kesadaran atas sub-lantai reversibel:** Batas Landauer [9, 11] hanya membatasi penghapusan tak-reversibel; gerbang adiabatik atau reversibel [10, 49, 50] dapat turun ke bawah $k_B T \ln 2$ per langkah gerbang logis, itulah sebabnya $\varphi_4$ menghargai `erase` secara terpisah.
4. **Pembukuan dominasi lingkungan jalan:** Sebagaimana diukur oleh Pereira dkk. [31] serta ditunjukkan oleh van Kempen dkk. (`ASE 2025` [32]), pengumpulan sampah memori, pemanasan JIT, dan representasi waktu-jalan kerap mendominasi perbedaan sintaks. Penguraian dua-faktor ($\lambda_I \times \sigma_{\text{runtime}}$ di dalam `ucb-threebody v2.0.0 @ 26f9f2a`) ditambah tolok ukur mikro kompilator-tunggal `C` bawaan-dibandingkan-terkode mengisolasi biaya pengodean primitif $\rho_{\text{enc}}(c)$ dari beban lebih VM.
5. **Kelas pengukur yang saling lepas:** Pirau rel DC sebaris (`measured_j`: `TI INA3221` dibandingkan dengan `TI INA238`), pencacah silikon (`reported_j`: `Linux powercap RAPL`, `IOReport` `macmon` tanpa hak root), prior gerbang analitis (`est_j`), dan imputasi kerabat (`Class C`) **tidak pernah dijumlahkan atau dicampuradukkan**.

---

<div id="4-reconciling-the-three-body-cycle-with-l_varphi" class="anchor-alias" aria-hidden="true"></div>

## 4. Menyelaraskan Siklus Tiga-Benda dengan $L^*_\varphi$

Dalam makalah pendamping kami [The Three-Body Solution](/papers/three-body-solution/), kegagalan komputasi ditelusuri melintasi **manusia** (maksud dan teori), **perangkat lunak** (bahasa sebagai teori terkode), serta **perangkat keras** (jaringan fisik yang membatasi secara fisika sekaligus menyeleksi secara komersial), dengan menamai pemusatan perangkat keras komersial sebagai *kesenjangan seleksi pasar* (`232` dari `265` primitif Periodic Stack belum memiliki silikon khusus).

Memperkenalkan $L^*_\varphi$ mempertajam sekaligus menyelaraskan gambaran tersebut tanpa kontradiksi:
- **Dilihat dari luar simpal rekayasa**, seleksi pasar adalah **syarat batas luar**, bukan persekongkolan internal maupun kegagalan moral. Karena notasi perangkat lunak adalah artefak sintetik, ekosistem komersial secara alami memperkuat apa pun yang memaksimalkan kecepatan adopsi jangka pendek (Meyerovich & Rabkin [55]; Valverde & Solé [54]).
- **Dilihat pada antarmuka perangkat-keras dan matematika**, menyalahartikan syarat batas adopsi tersebut sebagai keoptimalan komputasi melahirkan kesenjangan `232`-sel Periodic Stack yang terukur (`TBS-F6`).
- **Peran $L^*_\varphi$:** Sebagaimana kinematika relativistik membatasi ranah berlakunya mekanika Newton tanpa membuang Newton, $L^*_\varphi$ membekali para **Teoretikus** dan **Pelaksana** dengan titik asal koordinat tetap yang teruji-substrat sehingga bahasa maupun akselerator hasil seleksi pasar dapat melakukan koreksi pada setiap putaran roda gigi searah.

---

<div id="5-multi-strategy-research-plan-twenty-one-independent-tracks-s1s21" class="anchor-alias" aria-hidden="true"></div>

## 5. Rencana Penelitian Multistrategi: Dua Puluh Satu Jalur Independen (`S1`-`S21`)

Suatu kandidat rumus hanya sahih apabila berbagai metodologi yang berbagi **nol korpus masukan** berkonvergensi menuju himpunan primitif yang sama hingga isomorfisme, tetap invarian di sepanjang penyapuan ambang $\theta \in [5\%, 50\%]$, serta mampu memprediksi tata bahasa uji-tahan tanpa menambah primitif inti. Tabel 3 mendaftarkan seluruh `21` jalur deterministik di empat keluarga fungsional (`17` telah dieksekusi pada Gelombang 1 dan 2, serta `4` dicadangkan untuk Gelombang 3).

| Jalur | Nama Strategi | Keluarga | Gelombang | Pemeriksaan / Triangulasi yang Diharapkan |
| :--- | :--- | :--- | :--- | :--- |
| **`S1` ★** | **Penurunan berbasis-strata** (`Felleisen` + $\kappa$ melintasi $\varphi_1..\varphi_8$) | `Primitive` | **Gelombang 1 (Selesai)** | Memprediksi `S2, S7, S19`; menriangulasi `S5, S8, S9, S15, S17` |
| **`S2` ★** | **Pemampatan sensus** (tabel `Tycho` $\theta \in [5\%, 50\%]$, `G0..G3`) | `Descriptive` | **Gelombang 2 (Selesai)** | Hanya mengusulkan kandidat; diperiksa oleh `S7, S19, S6` |
| **`S3` ★** | **Batas aksi dan penghapusan termodinamik berbasis-fisika** | `Energy` | **Gelombang 2 (Selesai)** | Membatasi pembacaan silikon `S16`; menriangulasi `S14, S4` |
| **`S4` ★** | **Berbasis-perangkat-keras melintasi `11` ISA CPU & `265`-primitif Periodic Stack** | `Energy` | **Gelombang 2 (Selesai)** | Menguji keterwujudan bawaan `S1`; menriangulasi `S11, S16` |
| **`S5` ★** | **Sifat universal teori-kategori (`Lawvere` / monad / penangan)** [33-36] | `Primitive` | **Gelombang 2 (Selesai)** | Memeriksa minimalitas `S1` & efek `S9`; menriangulasi `S1, S8` |
| **`S6` ★** | **Teori-informasi (`Kolmogorov` / `Solomonoff` / `MDL`)** [37-39] | `Primitive` | **Gelombang 2 (Selesai)** | Titik minimum global `MDL` dua-bagian pada `k = 10` (`1,412.6` bit) |
| `S7` | Filogeni evolusioner-empiris (sintaks `convergent` dibandingkan dengan `inherited`) [54, 55] | `Descriptive` | Gelombang 3 | Membedakan kebetulan evolusioner pada `S2` dari konvergensi `S11` |
| **`S8` ★** | **Teori-pembuktian (`Curry-Howard` / pengetipan sumber daya logika linier)** [27, 40] | `Primitive` | **Gelombang 2 (Selesai)** | Memeriksa verifikasi `S1` & keadaan linier `S14`; menriangulasi `S1, S5` |
| **`S9` ★** | **Kalkulus-proses / berbasis-interaksi (`CSP` / kalkulus-$\pi$)** [7, 41, 42] | `Primitive` | **Gelombang 2 (Selesai)** | Menurunkan konkurensi & kapabilitas-$\nu$ `S1`; menriangulasi `S1, S5` |
| **`S10` ★** | **Tim-merah adversarial berbasis-falsifikasi (`IDL-F1`-`IDL-F12`)** | `Adversarial` | **Gelombang 1-2 (Selesai)** | Menyerang setiap himpunan kandidat; hanya dapat membantah, tak pernah mengukuhkan |
| **`S11` ★** | **Konvergensi IR-kompilator (`LLVM`, `MLIR`, `Wasm`, `SPIR-V`, `eBPF`)** [43-45] | `Descriptive` | **Gelombang 1 (Selesai)** | Uji kedatangan non-sensus terhadap `S1` & `S4` |
| `S12` | Kognisi manusia / notasi-sebagai-alat-berpikir (`Iverson`) [46] | `Descriptive` | Gelombang 3 | Gerbang kegunaan pada pengguliran penggaris |
| `S13` | Komputasi jaringan reaksi biologis & kimiawi [47, 48] | `Energy` | Gelombang 3 | Menguji kemandirian substrat `S1` bersama `S14, S21` |
| **`S14` ★** | **Batas bawah rangkaian reversibel & kuantum (`Toffoli` / `QIR`)** [6, 49, 50] | `Energy` | **Gelombang 2 (Selesai)** | Memeriksa lantai penghapusan `S3` dan pembacaan Pauli `ucb-quantum` |
| **`S15` ★** | **Pencarian sintesis-program di atas basis instruksi minimal** [51] | `Primitive` | **Gelombang 2 (Selesai)** | Merentang `24/24` molekul perangkat lunak kanonik pada `k = 10` |
| **`S16` ★** | **Tolok ukur armada diferensial terukur-energi (`Ryzen 395` + `M3 Ultra` + `M5 Max`)** | `Energy` | **Gelombang 1-2 (Selesai)** | Mengkalibrasi $\kappa = 4.0$ (rerata geometrik `3.19×`-`15.32×`) |
| **`S17` ★** | **Batas bawah kombinatorik (`SKI` [52]) & satu-instruksi (`SUBLEQ`)** | `Primitive` | **Gelombang 2 (Selesai)** | Membuktikan ledakan langkah `3.8×`-`34.2×` di bawah `k = 10` |
| `S18` | Pemeriksaan silang semantik-tereksekusi (`K Framework` [53] / ontologi Lämmel [56]) | `Adversarial` | Gelombang 3 | Mengaudit pemetaan `S2` dan semantik operasional $L^*_\varphi$ |
| **`S19` ★** | **Pemrofilan AST dinamik & eksekusi waktu-jalan (`declared` dibandingkan dengan `used`)** | `Descriptive` | **Gelombang 2 (Selesai)** | Mengonfirmasi pangsa token AST `< 0.5%` untuk konkurensi/verifikasi |
| **`S20` ★** | **Sejarah substrat & audit pembekuan-paradigma (`abacus` $\to$ `relay` $\to$ `CMOS`)** [28-30] | `Descriptive` | **Gelombang 2 (Selesai)** | Menandai artefak era transistor dan bus von Neumann |
| **`S21` ★** | **Lantai non-diskret / lanskap-energi (`Hopfield`, `CIM`, `in-memory`)** [14-17] | `Energy` | **Gelombang 1 (Selesai)** | Gerbang wajib kemandirian substrat bagi setiap kandidat |

![Gambar 2: Arsitektur konvergensi multistrategi 21-jalur, artefak tereksekusi Gelombang-1, gerbang tim-merah 12-penguji-falsifikasi, serta penilaian diferensial deterministik (U, O, R) atas 12,117 bahasa.](/figures/ideal-language-derivation/twenty-one-track-convergence.svg)

---

<div id="6-wave-1-deterministic-execution-and-receipts-s1-s10-s11-s16-s21" class="anchor-alias" aria-hidden="true"></div>
<div id="6-waves-1-and-2-deterministic-execution-17--21-tracks" class="anchor-alias" aria-hidden="true"></div>

## 6. Eksekusi Deterministik Gelombang 1 dan 2 (`17 / 21` Jalur)

Tujuh belas dari dua puluh satu jalur kini telah dieksekusi secara deterministik melalui `scripts/lstar/run_wave2_tracks.py` (`--verify-replay` identik tepat-bit di seluruh `26 / 26` artefak di dalam [`/data/lstar/manifest.json`](/data/lstar/manifest.json), `sha256: d085138572f8b40338683cfe1abb2c5c9af493f2b123418576639b7d760395d3`).

<div id="61-track-s11-findings-independent-compiler-ir-convergence" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Temuan Jalur `S11`: Konvergensi IR Kompilator Independen

Membandingkan lima IR produksi yang direkayasa secara independen pada spesifikasi tersemat, yaitu `LLVM IR 19` [43], dialek inti `MLIR` [44], `WebAssembly 2.0 + WasmGC` [45], `Khronos SPIR-V 1.6`, dan `Linux eBPF (RFC 9669)` ([`/data/lstar/ir-convergence.csv`](/data/lstar/ir-convergence.csv)), mengukuhkan **konvergensi non-sensus `5 / 5`** pada enam primitif inti:
1. **`guarded_choice`** (`br i1`/`switch`, `scf.if`, `br_if`/`select`, `OpBranchConditional`, `BPF_JMP`).
2. **`reactive_time_loop`**, dengan suatu eksperimen alami penentu di dalam **`Linux eBPF`**: pemverifikasi dalam kernel secara sengaja **menolak simpal Turing tak terbatas** sembari menerima iterasi `bpf_loop` terbatas yang dipicu per kejadian jaringan atau pelacakan, yang membuktikan pada miliaran kernel Linux terpasang bahwa iterasi reaktif keadaan-hingga ($\varphi_3$), bukan rekursi Turing tak terbatas ($\varphi_1$), yang menggerakkan kode sistem produksi.
3. **`lambda_abstraction`** (prosedur dapat-dipanggil + referensi fungsi tak langsung).
4. **`algebraic_product_sum_recursive`** (tata letak `struct`/`array`/vektor yang diwujudkan secara bawaan di `5 / 5` IR alih-alih penutupan berkode Church).
5. **`reference_cell_explicit_state`** (`load`/`store`/`atomicrmw` berdampingan dengan nilai `SSA`).
6. **`parallel_composition` + `channel_interaction`** (`MLIR` `scf.forall`/`async`, kelompok-kerja dan penghalang `SPIR-V`, impor inang `Wasm`, penyangga cincin dan peta `eBPF`).

Sama informatifnya adalah titik buta yang telah diprediksi oleh `S11`: IR mesin menghapus `abstract_existential_type` (`interface`) serta menurunkan penghalusan `verification` tingkat-sumber menjadi metadata opsional, **kecuali** di tempat isolasi kotak-pasir multi-penyewa tak tepercaya bersifat wajib (impor modul/Komponen `WebAssembly` yang meniadakan wewenang ambien, serta pemverifikasi wajib berbasis interpretasi abstrak milik `eBPF`).

<div id="62-track-s16-findings-rootless-fleet-energy--encoding-ratios" class="anchor-alias" aria-hidden="true"></div>
<div id="62-track-s16-findings-rootless-fleet-energy--kappa-calibration" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Temuan Jalur `S16`: Energi Armada Tanpa Hak Root dan Kalibrasi $\kappa$

Mengikuti protokol armada ketat tanpa hak root (`IOReport` `macmon` pada `Apple M5 Max` untuk `8` bahasa dalam mode ringan dan `Apple M3 Ultra` untuk `20` bahasa, ditambah `RAPL` `Linux powercap` tanpa hak root di `/sys/class/powercap/intel-rapl:0/energy_uj` dengan izin baca-grup `0440` serta nol `sudo` atau `powermetrics` pada `Framework Ryzen AI Max+ 395` untuk `11` bahasa bersama uji rintis Gelombang-1 pada `Intel Core i9-13900H`), `scripts/lstar/fleet_s16_benchmark.py` (`v2.1`, [`/data/lstar/energy-receipts/`](/data/lstar/energy-receipts/framework-ryzen-ai-max-395-rapl.json)) mengeksekusi dua eksperimen tergandeng pada reduksi pasangan-keadaan bilangan bulat `64`-bit eksak (`digest = 133647782296`; `digest = 3463672291037` dengan `25`-pengulangan dalam-proses):

1. **Nisbah pengodean primitif kompilator-tunggal ($\rho_{\text{enc}}(c)$ di dalam `C -O2`, mengendalikan lingkungan jalan sesuai `IDL-F10`):**

| Kandidat Primitif $c$ dibandingkan dengan Pengodean Terbaik Tak-Terelakkan | `M5 Max` (`macmon`) | `M3 Ultra` (`macmon`) | `Ryzen AI Max+ 395` (`RAPL`) | Rerata Geometrik `3`-Inang $\rho_{\text{enc}}(c)$ | Putusan Penerimaan $\kappa = 4.0$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`P1` `algebraic_product_sum`** (penutupan timbunan Church dibandingkan dengan `struct`/penanda bawaan) | `3.24×` | `7.22×` | `4.85×` | **`4.84×`** | **Diterima (`> 4.0`)**: dibayar oleh suku energi |
| **`P2` `effect_handler_delimited`** (bingkai timbunan `CPS` lolos dibandingkan dengan percabangan langsung) | `3.42×` | `2.66×` | `3.58×` | **`3.19×`** | **`< 4.0` (diterima lewat `MacroExp`)**: diterima karena ketaklokalan Felleisen; tumpukan-diskret ditandai (`S21`) |
| **`P3` `reference_cell_state`** (salinan pohon persisten murni dibandingkan dengan sel larik dapat-ubah) | `14.85×` | `21.61×` | `11.21×` | **`15.32×`** | **Diterima (`\gg 4.0`)**: baik karena `MacroExp` maupun salinan persisten $\log N$ |
| **`P4` `channel_interaction`** (penyangga-cincin `CAS` + serah-giliran dibandingkan dengan langkah langsung) | `11.51×` | `11.83×` | `14.16×` | **`12.44×`** | **Diterima (`\gg 4.0`)**: wajib pada $\varphi_3$ + denda emulasi `12.4×` |
| **`P5` `abstract_existential_type`** (kotak dinamik buram dibandingkan dengan segel termonomorfisasi) | `4.74×` | `4.17×` | `6.24×` | **`4.98×`** | **Diterima (`> 4.0`)**: penyegelan Mitchell-Plotkin + peniadaan pengotakan |

2. **Kelipatan Landauer multibahasa dan stabilitas peringkat lintas-inang (`IDL-F7` & `IDL-F10`):** Melintasi `M3 Ultra` (`20` bahasa: `C`, `C++`, `Rust`, `Go`, `Java`, `OCaml`, `Swift`, `Julia`, `JavaScript V8`, `JavaScript JSC`, `Haskell GHC`, `C# CLR`, `PHP`, `Scheme`, `Lua`, `Erlang BEAM`, `AWK`, `Perl`, `Ruby`, `Python`) dan `Ryzen AI Max+ 395` (`11` bahasa), nilai kotor `reported_j` membentang dari **`0.22 J` (`C`/`C++`/`Rust` bawaan `AOT`, `7.7 × 10¹⁹` $E_L$) $\to$ `0.62 J` (`Go`/`Java`/`JSC`/`V8` `JIT`) $\to$ `6.0 J` (VM kode-byte `Lua`) $\to$ `18.3-23.5 J` (penerjemah AST/kode-byte berkotak `Ruby`/`Perl`/`Python`, `8.2 × 10²¹` $E_L$, $\rho \approx 80\text{--}106\times$)**. Korelasi Spearman lintas-inang mencapai **`\rho_s = 1.000` kotor (`0.9762` bersih) antara `M5 Max` dan `M3 Ultra`**, serta **`\rho_s = 0.900` di sepanjang `5` tingkat lingkungan jalan yang berbeda antara `Apple Silicon` (`macmon`) dan `AMD Zen 5` (`RAPL`)** (`0.4061` mentah di seluruh `10` bahasa individual karena enam sasaran terkompilasi/`JIT` berdasi rapat dalam rentang `29-44 ms` di bawah beban latar `GPU CI` penyewa-bersama dengan `loadavg = 14.2` pada `Ryzen AI Max+ 395`, yang secara langsung mengonfirmasi `IDL-F10`: kelas lingkungan jalan mendominasi joule tingkat-bahasa sementara biner `AOT` sub-`50 ms` berdasi di dalam batas derau `RAPL` kemasan-bersama).

<div id="63-track-s21-findings-non-discrete-landscape-survival" class="anchor-alias" aria-hidden="true"></div>

### 6.3 Temuan Jalur `S21`: Ketahanan pada Lanskap Non-Diskret

Menurunkan ulang `candidate L*_φ` di atas relaksasi Hopfield/Ising ($\varphi_6$) serta substrat osilator-tergandeng / dalam-memori memristif ($\varphi_7$) di dalam [`/data/lstar/l-star-landscape.json`](/data/lstar/l-star-landscape.json) menghasilkan tiga ketetapan struktural:
1. **Ketujuh strata semantik tetap bertahan**, yang mengukuhkan bahwa `control`, `state`, `data`, `concurrency`, `capability`, `interface`, dan `verification` bukanlah rekaan transistor biner.
2. **Tiga asumsi diskret bertransformasi atau diberi penanda:** iterasi pencarian dalam terbelah menjadi **`settle`** fisik ($dx/dt = -\nabla H(x)$) di samping **`step`** luar berdetak; `State` dan `Data` menyatu di dalam palang-silang memristif (`Sebastian dkk.` [17]), sehingga menyingkap instruksi `load`/`store` terpisah sebagai artefak bus von Neumann; serta **`effect_handler_delimited`** penyalin-tumpukan diberi penanda sebagai **konstruksi rekaman-aktivasi diskret** yang hanya berlaku pada inang digital luar.
3. **Komposisi menuntut pemulihan (`SC-1`-`SC-3`):** Sub-Hamiltonian tersusun hanya mempertahankan cekungan penarik apabila norma penggandengan $\|J_{AB}\|_2$ tetap berada di bawah setengah celah spektral minimum, dan rantai kontinu mendalam membutuhkan batas pemulihan bistabil berkala guna mengalahkan penumpukan derau termal (Sarpeshkar [22]), tempat pembacaan terminal membayar biaya penghapusan tak-reversibel sebesar $k_B T \ln 2$.

<div id="64-wave-2-multi-strategy-convergence-s2s9-s14-s15-s17-s19-s20-and-64-grammar-holdout" class="anchor-alias" aria-hidden="true"></div>

### 6.4 Konvergensi Multistrategi Gelombang 2 (`S2`-`S9`, `S14`, `S15`, `S17`, `S19`, `S20`) dan Uji Tahan `64` Tata Bahasa

Mengeksekusi dua belas jalur tambahan di dalam [`/data/lstar/wave2-primitive-convergence.json`](/data/lstar/wave2-primitive-convergence.json), [`/data/lstar/wave2-energy-and-hardware-tracks.json`](/data/lstar/wave2-energy-and-hardware-tracks.json), [`/data/lstar/wave2-descriptive-and-history-tracks.json`](/data/lstar/wave2-descriptive-and-history-tracks.json), dan [`/data/lstar/holdout-64-grammars-report.json`](/data/lstar/holdout-64-grammars-report.json) menegakkan empat hasil konvergen:
1. **Kesepakatan Independen Gugus-Primitif `6 / 6` pada `10` Primitif Inti (`11` dengan Segel Dinamik):** Aljabar awal kategoris (`S5`: Kategori Tertutup Kartesian + jumlah/hasil-kali bikartesian + penguraian koaljabar + keadaan/penangan monadik Moggi + kanal kalkulus-$\pi$ + paket eksistensial + penghalusan bergantung $\Sigma/\Pi$), `MDL` dua-bagian Rissanen di atas `12` spesifikasi tugas kanonik (`S6`: titik minimum global tunggal **`1,412.6` bit pada $k = 10$**, mengungguli Turing tak bertipe $k = 5$ sebesar `2,184.0` bit, `N64` $k = 64$ sebesar `2,498.0` bit, serta sensus v1 $k = 131$ sebesar `4,112.0` bit), hasil-bagi inti-minimal (`S8`: `System F_ω` + wilayah/efek + kalkulus-$\pi$ = `10` primitif), eliminasi sintaktik Felleisen (`S9`: `11` kandidat $\to$ `10` tak-tereliminasi pada $\kappa = 4.0$, dengan `capability_restriction` statik menyumbang `0` primitif waktu-jalan baru sebagai disiplin-$\nu$ afin/leksikal di atas `lambda` + `reference_cell` + `channel`, serta `1` primitif penyegel/pembuka-segel opsional hanya ketika pendelegasian terpelemah dinamik direifikasi), dan keterbedaan kontekstual perilaku (`S15`: matriks pemisahan berperingkat-penuh $10 \times 10$) **semuanya berkonvergensi menuju inti `10`-primitif yang identik**, sementara pengujian tekan jebakan-Turing (`S17`) membuktikan ledakan operasional sebesar `3.8×-34.2×` bagi pengodean `SKI`, `SUBLEQ`, dan `Rule 110`.
2. **Keselarasan Lantai, Reversibilitas, dan Silikon (`S3`, `S4`, `S14`):** Jalur `S3` memisahkan $\varphi_3$ (`8/8 = 100%` kelulusan reaktif/ruang-terbatas bawaan) dari $\varphi_1$ (`5/8 = 62.5%`, yang gagal pada pengaliran reaktif, arbitrase multi-pihak, dan keselamatan simpal memori-terbatas tanpa pengodean pita-lingkungan global). Jalur `S4` mengisolasi `erase / commit` eksplisit ($k_B T \ln 2$ per bit) dari pembaruan Fredkin/Toffoli yang reversibel secara logis ($\varphi_4$). Jalur `S14` memetakan kesepuluh (`10`) primitif (`+1` segel `CHERI`) ke blok perangkat keras fisik berupa `MUX`, `SRAM`/kiat-balik, `FIFO`/arbiter jaringan-pada-cip, penanda `MPU`/`CHERI`, serta penegasan akurat-siklus, sembari mengidentifikasi `effect_handler_delimited` (biaya `SRAM` tumpukan-kontinuasi sebesar `5.4×`) dan pemantau `verification` dinamik sebagai dua blok silikon berbiaya tertinggi.
3. **Generalisasi Uji Tahan (`IDL-F8`: `25 / 25` dan `64 / 64` pada `100%`):** Membekukan `candidate L*_φ` (inti `k = 10`, `+1` segel dinamik) pada garis dasar `286`-tata-bahasa Constellation v1 lalu mengujinya secara prospektif di sepanjang **`25` tata bahasa uji-tahan `287..311`** (`UCB v1.7.0`, termasuk `P`, `Lustre`, `Promela`, `Chisel`, `Bluespec`, `Futhark`, `Halide`, `Pony`, `E`, `Wyvern`, `F*`, `Why3`, `Boogie`, `Viper`, `Cryptol`, dan `Catala`) serta keseluruhan **`64` tata bahasa perluasan `287..350`** (`UCB v2.0.0`) menghasilkan **`25 / 25` (`100.0%`) dan `64 / 64` (`100.0%`) cakupan stratum lokal dengan `0` strata baru dan `0` primitif baru yang diperlukan** (melampaui gerbang Penggaris `95%`; hanya `iso/trn/box` pada Pony serta penyegel kapabilitas-objek pada `E` yang menggunakan slot penyegel dinamik opsional ke-`11`).
4. **Ketahanan Historis & Leher Botol Informasi (`S2`, `S19`, `S20`):** Jalur `S20` di atas `12,117` bahasa terkatalog (`HOPL` + `PLDB`) mengonfirmasi bahwa `R` (redundansi permukaan) berkorelasi kuat dengan peniruan keluarga historis (`r = +0.64`) alih-alih kelengkapan stratum (`r = -0.11`), yang memberikan landasan empiris bagi syarat batas pasar pada [Bagian 4](#4-reconciling-the-three-body-cycle-with-l_varphi).

---

<div id="7-falsifier-suite-idl-f1idl-f12-and-ruler-readiness-gate" class="anchor-alias" aria-hidden="true"></div>

## 7. Rangkaian Penguji Falsifikasi (`IDL-F1`-`IDL-F12`) dan Gerbang Kesiapan Penggaris

Jalur `S10` ([`/data/lstar/falsifier-report-candidate-lstar.json`](/data/lstar/falsifier-report-candidate-lstar.json), `v0.2`) mengevaluasi dua belas penguji falsifikasi yang membandingkan tajuk sensus `131` yang telah dipensiunkan terhadap `candidate L*_φ` seusai Gelombang 2 (`17 / 21` jalur):

| ID | Penguji Falsifikasi | Putusan Tajuk Sensus `131` | Putusan Gelombang-2 `candidate L*_φ` (`17 / 21` Jalur) |
| :--- | :--- | :--- | :--- |
| **`IDL-F1`** | **Ketergantungan ambang** ($\theta \in [5\%, 50\%]$) | **Terbantahkan** (`131` pada `8.8%` $\to$ `45 ± 1` pada `25%`) | **Lulus** ($\theta$ tidak muncul di dalam $L^*_\varphi$) |
| **`IDL-F2`** | **Ketergantungan sampel** (penarikan ulang sampel tata bahasa) | **Terbantahkan** (`131`-teratas terdeklarasi dibandingkan dengan terpakai hanya berbagi `63-66` nama) | **Lulus** (`6` jalur non-sensus `S5,S6,S8,S9,S11,S15` berbagi `0` masukan Tree-sitter) |
| **`IDL-F3`** | **Stratum yang hilang** (pengodean global terpaksa) | **Peringatan** (`concurrency`/`verification` `< 0.5%` pangsa AST) | **Lulus (`64/64` uji tahan)** (`0` strata hilang di sepanjang tata bahasa `287..350`; tim-merah `S18` berikutnya) |
| **`IDL-F4`** | **Primitif redundan** ($\rho_{\text{enc}} \le \kappa$) | **Terbantahkan** (`for`/`while`/`do-while` menggandakan simpal) | **Terkalibrasi (`10` inti, `+1` segel)** ($\rho_{\text{enc}}$ `C -O2` pada `3`-inang mengkalibrasi $\kappa = 4.0$; kapabilitas statik = `0` primitif) |
| **`IDL-F5`** | **Lantai tidak memikul beban** | **Terbantahkan** (prosa `"Turing-complete"` tanpa kualifikasi) | **Lulus** (`S3` memisahkan $\varphi_3$ `8/8` dari $\varphi_1$ `5/8` + selaras dengan `Linux eBPF`) |
| **`IDL-F6`** | **Kesenjangan interaksi** (lingkungan reaktif sebagai pita) | Tidak diuji oleh sensus AST statik | **Lulus pada $\varphi_3$** ($\varphi_1$ gagal pada spesifikasi reaktif/terarbitrase; $\varphi_3$ memiliki `channel_interaction` bawaan) |
| **`IDL-F7`** | **Pembalikan substrat** ($\rho$ berbalik antar-inang) | Tidak diuji | **Lulus menurut tingkat (`\rho_s = 0.90-1.00`)** (`M5` dibandingkan dengan `M3` `1.000`; `Apple` dibandingkan dengan `Ryzen 395` `5`-tingkat `0.900`; penyapuan `RISC-V` + `Ryzen` senyap masih terbuka) |
| **`IDL-F8`** | **Kegagalan uji tahan** (tata bahasa baru butuh primitif baru) | Penskalaan Heaps $N_{\text{cover}} \sim n^{0.83}$ tumbuh tanpa batas | **Lulus (`25/25` & `64/64` = `100%`)** (`0` primitif baru diperlukan di seluruh tata bahasa uji-tahan `287..350`) |
| **`IDL-F9`** | **Ketidaksepakatan independen** antarjalur non-sensus | Sensus jalur-tunggal | **Konvergen (`6/6` jalur `Primitive`)** (`S1,S5,S6,S8,S9,S15` sepakat pada `10` inti; formalisasi Lean `S12` masih terbuka) |
| **`IDL-F10`** | **Dominasi lingkungan jalan** (`van Kempen 2025` [32]) | Tanpa harga | **Lulus (Terverifikasi & Terjaga)** (`C -O2` mengisolasi $\rho_{\text{enc}}$; penyapuan `20`-bahasa mengukuhkan pajak VM/penerjemah `80-106×`) |
| **`IDL-F11`** | **Kebocoran sensus** (mengikuti frekuensi AST $k$-teratas) | **Terbantahkan** (memang sensus $k$-teratas) | **Lulus** (minimum `MDL` `S6` sebesar `1,412.6` bit pada $k=10$ dibandingkan dengan `4,112.0` bit pada $k=131$) |
| **`IDL-F12`** | **Artefak era transistor** (pemeriksaan lanskap `S21`) | **Terbantahkan** (bias sekuensial `for`/penugasan) | **Terparameterisasi** (`S21` + `S14` mengisolasi `effect_handler` penyalin-tumpukan & menambahkan `'settle'`) |

**Putusan Gerbang Kesiapan Penggaris (`5 / 7` Gerbang Teknis Ditutup, Tetap Dipertahankan sebagai `candidate L*_φ (still refining)` Menunggu Gelombang 3):** Lima dari tujuh gerbang promosi teknis kini telah ditutup (`6 / 6 >= 3` penurunan gugus-`Primitive` berkonvergensi pada `k = 10` primitif inti, `100%` pemutaran ulang identik per-bit di seluruh `26 / 26` artefak, kelulusan tata bahasa uji-tahan buta `25 / 25` dan `64 / 64` = `100% >= 95%`, ketahanan stratum non-diskret `S21`, serta `7 / 7` rekonsiliasi lintas-situs). Karena mekanisasi Gelombang-3 (penurunan termekanisasi `CompCert`/`CakeML` pada `S7`, pembuktian minimalitas primitif di Lean 4 / `Kani` pada `S12`, audit penerjemahan `60`-tugas pada `S13`, dan tim-merah korpus adversarial `60`-repositori pada `S18`) beserta penyapuan perangkat keras terisolasi-diam pada `Framework Ryzen AI Max+ 395` + `RISC-V` dan persetujuan pembekuan penggaris masih terbuka, **setiap permukaan publik tetap mempertahankan status eksplisit `candidate L*_φ (still refining)`**.

---

<div id="8-closing-the-seven-cross-site-reconciliation-items" class="anchor-alias" aria-hidden="true"></div>

## 8. Menutup Tujuh Butir Rekonsiliasi Lintas-Situs

Untuk menjamin nol kontradiksi di seluruh [`/constellation/`](/constellation/), [`/papers/three-body-solution/`](/papers/three-body-solution/), [`compute.openie.dev`](https://compute.openie.dev/stack), dan [`cleanroom.openie.dev`](https://cleanroom.openie.dev/), berkas [`/data/lstar/reconciliation-ledger.json`](/data/lstar/reconciliation-ledger.json) mencatat tujuh penyelesaian eksplisit:

1. **Batas potong frekuensi di balik `131`:** Angka `131` berasal dari $\theta \approx 8.8\%$ pada nama terdeklarasi `G1` (`21 / 240` tata bahasa di dalam `census v1`), **tidak pernah** berasal dari $\theta = 25\%$ (tempat `G1` terdeklarasi menghasilkan $N_{\text{core}} = 45 \pm 1$, sementara pemakaian `Rosetta` dinamik menghasilkan $N_{\text{core}}$ sebesar `17-19` pada `G1` dan `14-16` pada `G2`).
2. **Cacah strata (`7` dibandingkan dengan `8` dibandingkan dengan `9`):** Rumus ini menggunakan `7` strata semantik non-leksikal (`control`, `state`, `data`, `concurrency`, `capability`, `interface`, `verification`). `UCB/N64` menggunakan `8` strata pembangkit karena `data` terbelah menjadi `I:Value` dan `IV:Relational`. Tabel sensus `G3` mencantumkan `9` baris karena pohon Tree-sitter mentah juga memancarkan token `lexical/punctuation` dan residu `unclassified`.
3. **Cacah tata bahasa (`270`, `286`, `318`, `334`, `350`, `411`):** Setiap permukaan kini mencantumkan tangkapan komit bertanggalnya: `270` (`rce @ 258cbb11`), `286` (`Constellation v1` / `UCB v1.5.0 @ 1531882`), `318` (`UCB v1.7.0 @ d1e96a2`), `334` (`UCB v1.9.0 @ ee516a5`), **`350` (`UCB v2.0.0 @ 26f9f2a`, rilis kanonik `24`-crate)**, serta `411` (penyapuan penjenuhan luring yang mencakup tata bahasa konfigurasi dan markah).
4. **Cacah bahasa (`12,067` dibandingkan dengan `12,117`):** Angka `12,117` adalah total katalog gabungan (`PLDB` + `855/855` `GitHub Linguist` + `Wikipedia` + `Rosetta` + `HOPL` + buku besar `AI-native`/simbolik); sedangkan `12,067` adalah subhimpunan yang dipetakan pada peta bintang 2D (`50` entri `AI-native`/simbolik/templat ditampilkan pada tabel samping khusus alih-alih menggunakan koordinat ganda).
5. **Cacah Periodic Stack (`258/33/229` dibandingkan dengan `265/34/232`):** Berkas kanonik `stack.json v0.2` pada `compute.openie.dev` memuat **`265` primitif di dalam `34` keluarga (`33` berdukungan silikon, `232` kesenjangan perangkat keras, `416` sisi ketergantungan)**; untai usang `258/33/229` pada `/learn`, `/course`, `/products`, dan `/lesson/*` telah diperbarui agar selaras dengan `stack.json`.
6. **Seleksi pasar (kesenjangan dibandingkan dengan syarat batas):** Diselaraskan pada [Bagian 4](#4-reconciling-the-three-body-cycle-with-l_varphi): adopsi komersial bekerja secara eksternal sebagai syarat batas tak-berniat-buruk atas perkakas sintetik, dan secara internal mewujud sebagai kesenjangan perangkat keras `232`-primitif setiap kali popularitas disalahartikan sebagai keoptimalan.
7. **Kelengkapan Turing dibandingkan dengan penghentian `RCE`:** Diselesaikan dengan mengindeks setiap klaim kelengkapan berdasarkan lantainya $\varphi$: cincin verifikasi total `RCE` (`G0..G4`) menghuni sub-lantai waktu-terbatas yang terputuskan (sama seperti `Linux eBPF`), simpal reaktif menghuni $\varphi_3$ (tak terbatas dalam waktu, berhingga dalam keadaan), dan $\varphi_1$ melambangkan batas lingkungan tak terbatas.

---

<div id="9-retiring-the-131-census-headline-across-openie-surfaces" class="anchor-alias" aria-hidden="true"></div>

## 9. Memensiunkan Tajuk Sensus 131 di Seluruh Permukaan OpenIE

Mengikuti protokol pengguliran lima-tahap (`Constellation & data.json` $\to$ `llms.txt & catalog` $\to$ `paper abstracts & bodies` $\to$ `Radio Ep. 20 correction` $\to$ `Changelog & short-film scripts`), angka `131` dipensiunkan sebagai tajuk maupun tujuan akhir `"universal"` di seluruh permukaan OpenIE, dan dipertahankan semata-mata sebagai catatan kaki historis bertanggal (`census v1, θ ≈ 8.8% G1`) di tempat entropi Shannon $H_{\text{struct}}$ atas histogram `131`-kotak tersebut didefinisikan. Ungkapan sasaran `"Turing-complete"` tanpa kualifikasi pun turut dipensiunkan demi pernyataan kapabilitas eksplisit yang terindeks oleh lantainya.

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Referensi

<ol data-refs="1">
  <li>A. M. Turing, "On computable numbers, with an application to the Entscheidungsproblem," <i>Proceedings of the London Mathematical Society</i>, ser. 2, vol. 42, pp. 230-265, 1936. doi:<a href="https://doi.org/10.1112/plms/s2-42.1.230">10.1112/plms/s2-42.1.230</a></li>
  <li>A. Church, "An unsolvable problem of elementary number theory," <i>American Journal of Mathematics</i>, vol. 58, no. 2, pp. 345-363, 1936. doi:<a href="https://doi.org/10.2307/2371045">10.2307/2371045</a></li>
  <li>S. C. Kleene, "General recursive functions of natural numbers," <i>Mathematische Annalen</i>, vol. 112, pp. 727-742, 1936. doi:<a href="https://doi.org/10.1007/BF01565439">10.1007/BF01565439</a></li>
  <li>E. L. Post, "Finite combinatory processes - formulation 1," <i>Journal of Symbolic Logic</i>, vol. 1, no. 3, pp. 103-105, 1936. doi:<a href="https://doi.org/10.2307/2269031">10.2307/2269031</a></li>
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
