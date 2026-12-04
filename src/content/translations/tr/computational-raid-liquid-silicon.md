---
title: "Sıvı Silikon için Hesaplamalı RAID: Heterojen Donanım Üzerinde Yetenek Korumalı Şeritleme, Kademeli Yeter Sayılar, Kodlanmış Doğrusal Cebir ve Termodinamik Şema Seçimi"
deck: "Statik beşli çoğaltma ve tepe saniye başına trilyon işlem (TOPS) odaklı tedarikin yerine sahip olunan heterojen bilgisayarlar için bir Hesaplamalı Bağımsız Disklerin Yedekli Dizisi (RAID) cebirsel ve termodinamik disiplininin konulması - yetenek yalıtımlı kum havuzlarını, Apple 64 bit Arm (ARM64), Advanced Micro Devices (AMD) Zen 5 ve Intel x86_64 üzerinde canlı üç üreticili bit-özdeş yürütmeyi, kademeli Bizans yeter sayılarını, Reed-Solomon ve Lagrange kodlu matris çarpımını, taahhüt sonrası gizli tohumlu Freivalds doğrulamasını ve doğrusal programlama teslim süresi şeritlemesini birleştirmek."
lang: "tr"
source: "computational-raid-liquid-silicon"
complete: true
---

<div id="computational-raid-for-liquid-silicon-capability-sandboxed-striping-escalating-quorums-coded-linear-algebra-and-thermodynamic-scheme-selection-across-heterogeneous-hardware" class="anchor-alias" aria-hidden="true"></div>

*{{revision}}. Eşlik eden Sıvı izleği çalışmaları: [Sıvı Dil (Çalışma #36)](/papers/liquid-language/) · [Duyusal Kanal Mimarisi (Çalışma #37)](/papers/sensory-channel-collapse-bci-intent/) · [Sanal Silikondan Sıvı Silikona](/papers/liquid-silicon/). Yeniden üretilebilir makbuzlar: [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json).*

<ul id="terms" class="sr-only" aria-label="Tanımlanan kısaltmalar ve simgeler">
  <li>ABI: Uygulama İkili Arayüzü (Application Binary Interface)</li>
  <li>ABFT: Algoritma Tabanlı Hata Toleransı (Algorithm-Based Fault Tolerance)</li>
  <li>AI: Yapay Zeka (Artificial Intelligence)</li>
  <li>ALU: Aritmetik-Mantık Birimi (Arithmetic Logic Unit)</li>
  <li>AMD: Advanced Micro Devices şirketi</li>
  <li>AMU: Apple Etkinlik İzleyici Birimi enerji sayacı</li>
  <li>ANE: Apple Sinir Motoru (Apple Neural Engine)</li>
  <li>API: Uygulama Programlama Arayüzü (Application Programming Interface)</li>
  <li>APU: Hızlandırılmış İşlemci Birimi (Accelerated Processing Unit)</li>
  <li>ARM64: 64 bit Arm Buyruk Kümesi Mimarisi</li>
  <li>ASIC: Uygulamaya Özgü Tümleşik Devre (Application-Specific Integrated Circuit)</li>
  <li>ASPLOS: Programlama Dilleri ve İşletim Sistemleri için Mimari Destek Konferansı</li>
  <li>AST: Soyut Sözdizimi Ağacı (Abstract Syntax Tree)</li>
  <li>AVX: Gelişmiş Vektör Uzantıları (Advanced Vector Extensions)</li>
  <li>AVX2: Gelişmiş Vektör Uzantıları 2</li>
  <li>BCI: Beyin-Bilgisayar Arayüzü (Brain-Computer Interface)</li>
  <li>BF16: Beyin Kayan Nokta 16 bit gösterimi (Brain Floating Point)</li>
  <li>BFT: Bizans Hata Toleransı (Byzantine Fault Tolerance)</li>
  <li>BLAKE3: 256 bit kriptografik ağaç özet fonksiyonu</li>
  <li>BOINC: Ağ Hesaplaması için Berkeley Açık Altyapısı</li>
  <li>BOS: Dizi Başlangıcı belirteci (Beginning-of-Sequence)</li>
  <li>BPE: Bayt Çifti Kodlaması (Byte Pair Encoding)</li>
  <li>CALM: Mantıksal Monotonluk Olarak Tutarlılık (Consistency As Logical Monotonicity)</li>
  <li>CAP: Yetenek tanımlayıcısı (Capability descriptor)</li>
  <li>CapDL: seL4 Yetenek Dağıtım Dili (seL4 Capability Distribution Language)</li>
  <li>CAS: İçerik Adresli Depolama (Content-Addressed Storage)</li>
  <li>CC: Önbellek Tutarlı (Cache-Coherent)</li>
  <li>ccNUMA: Önbellek Tutarlı Tekdüze Olmayan Bellek Erişimi</li>
  <li>CEGIS: Karşı-Örnek Güdümlü Tümevarımsal Sentez</li>
  <li>CENTAUR: IEEE A-SSCC 2025 konferansında sunulan ultra verimli karma duyarlıklı bellek içi hesaplama hızlandırıcısı</li>
  <li>CIM: Bellek İçi Hesaplama (Compute-In-Memory)</li>
  <li>CLI: Komut Satırı Arayüzü (Command-Line Interface)</li>
  <li>CMOS: Tamamlayıcı Metal-Oksit-Yarıiletken</li>
  <li>CODATA: Uluslararası Bilim Konseyi Veri Komitesi</li>
  <li>CPU: Merkezi İşlem Birimi (Central Processing Unit)</li>
  <li>CRAID: Hesaplamalı RAID yanlışlayıcı ailesi öneki</li>
  <li>CSPRNG: Kriptografik Olarak Güvenli Sözde Rastgele Sayı Üreteci</li>
  <li>CXL: Compute Express Link ara bağlantısı</li>
  <li>DAC: Tasarım Otomasyonu Konferansı (Design Automation Conference)</li>
  <li>DC: Doğru Akım (Direct Current)</li>
  <li>DISC: Uluslararası Dağıtık Hesaplama Sempozyumu</li>
  <li>DMA: Doğrudan Bellek Erişimi (Direct Memory Access)</li>
  <li>DRAM: Dinamik Rastgele Erişimli Bellek</li>
  <li>DSA: DeepSeek Seyrek Dikkati (DeepSeek Sparse Attention)</li>
  <li>DSM: Dağıtık Paylaşımlı Bellek (Distributed Shared Memory)</li>
  <li>ECC: Hata Düzeltme Kodlu bellek (Error-Correcting Code)</li>
  <li>EPFL: Lozan Federal Politeknik Okulu (École Polytechnique Fédérale de Lausanne)</li>
  <li>ETH: Zürih Federal Teknoloji Enstitüsü (Eidgenössische Technische Hochschule Zürich)</li>
  <li>FHE: Tam Homomorfik Şifreleme (Fully Homomorphic Encryption)</li>
  <li>FLOPS: Saniyedeki Kayan Nokta İşlemi Sayısı</li>
  <li>FMA: Birleşik Çarpma-Toplama (Fused Multiply-Add)</li>
  <li>FP16: 16 bit IEEE-754 kayan nokta</li>
  <li>FP32: 32 bit IEEE-754 kayan nokta</li>
  <li>FPGA: Alanda Programlanabilir Kapı Dizisi</li>
  <li>FTO: Çalışma Özgürlüğü patent ve önceki teknik sınırı (Freedom-to-Operate)</li>
  <li>FUSE: Kullanıcı Uzayında Dosya Sistemi (Filesystem in Userspace)</li>
  <li>GB: Gigabayt</li>
  <li>GDSII: Graphic Data System II plaka fotomaskesi biçimi</li>
  <li>GEMM: Genel Matris Çarpımı (General Matrix Multiplication)</li>
  <li>GF: Galois Cismi (sonlu asal cisim)</li>
  <li>GGUF: GPT-Generated Unified Format nicemlenmiş model kapsayıcısı</li>
  <li>GPU: Grafik İşlem Birimi (Graphics Processing Unit)</li>
  <li>HBM: Yüksek Bant Genişlikli Bellek (High Bandwidth Memory)</li>
  <li>HBM2: İkinci nesil Yüksek Bant Genişlikli Bellek</li>
  <li>HBM2e: Genişletilmiş ikinci nesil Yüksek Bant Genişlikli Bellek</li>
  <li>HC1: Taalas sabit donanımlı maske-ROM Llama çıkarım işlemcisi</li>
  <li>HPC: Yüksek Başarımlı Hesaplama (High-Performance Computing)</li>
  <li>HTML: Hiper Metin İşaretleme Dili</li>
  <li>HTP: Qualcomm Hexagon Tensör İşlemcisi (Hexagon Tensor Processor)</li>
  <li>HTTP: Hiper Metin Aktarım İletişim Kuralı</li>
  <li>HVX: Qualcomm Hexagon Vektör Uzantıları</li>
  <li>IEEE: Elektrik ve Elektronik Mühendisleri Enstitüsü</li>
  <li>INA238: Texas Instruments hassas sayısal güç izleyicisi</li>
  <li>IO: Giriş/Çıkış (Input/Output)</li>
  <li>IOKit: macOS çekirdek aygıt sürücüsü çatısı</li>
  <li>IP: İnternet Protokolü (Internet Protocol)</li>
  <li>IPC: Süreçler Arası İletişim (Inter-Process Communication)</li>
  <li>ISA: Buyruk Kümesi Mimarisi (Instruction Set Architecture)</li>
  <li>JSON: JavaScript Nesne Gösterimi</li>
  <li>KB: Kilobayt</li>
  <li>KLU: Clark Kent LU seyrek doğrudan devre çözücüsü</li>
  <li>KV: Anahtar-Değer dikkat önbelleği (Key-Value)</li>
  <li>LAN: Yerel Alan Ağı (Local-Area Network)</li>
  <li>LCC: Lagrange Kodlu Hesaplama (Lagrange Coded Computing)</li>
  <li>LIQB1: Sıvı Dil 64 baytlık İkili Tel Biçimi sürüm 1</li>
  <li>LLM: Büyük Dil Modeli (Large Language Model)</li>
  <li>LP: Doğrusal Programlama (Linear Programming)</li>
  <li>LRAT: Doğrusal Çözünürlük Asimetrik Totoloji kanıt biçimi</li>
  <li>LUT: Başvuru Tablosu (Lookup Table)</li>
  <li>LUT4: Dört bitlik başvuru tablosu</li>
  <li>M3U: Apple M3 Ultra</li>
  <li>MAC: Çarpma-Biriktirme işlemi (Multiply-Accumulate)</li>
  <li>MB: Megabayt</li>
  <li>MCP: Model Bağlam Protokolü (Model Context Protocol)</li>
  <li>MDS: En Büyük Ayrılabilir Mesafeli cebirsel kod (Maximum Distance Separable)</li>
  <li>MEEK: DAC 2025 konferansında bildirilen heterojen çekirdek düzeyinde yürütme denetleyicisi</li>
  <li>MICRO: IEEE/ACM Uluslararası Mikro Mimari Sempozyumu</li>
  <li>MLX: Apple Silicon dizi ve makine öğrenmesi çatısı</li>
  <li>MMIO: Belleğe Eşlenmiş Giriş/Çıkış (Memory-Mapped Input/Output)</li>
  <li>MOESI: Modified-Owned-Exclusive-Shared-Invalid önbellek tutarlılığı protokolü</li>
  <li>MOSFET: Metal-Oksit-Yarıiletken Alan Etkili Transistör</li>
  <li>MOSIX: UNIX için Çoklu Bilgisayar İşletim Sistemi</li>
  <li>MT: Çoklu İş Parçacığı (Multi-Thread)</li>
  <li>NEON: Arm Gelişmiş SIMD mimari uzantısı</li>
  <li>NPU: Sinirsel İşlem Birimi (Neural Processing Unit)</li>
  <li>NUMA: Tekdüze Olmayan Bellek Erişimi</li>
  <li>NVIDIA: NVIDIA Corporation hızlandırılmış hesaplama üreticisi</li>
  <li>OOM: Bellek Dışı kalma durdurma koşulu (Out-of-Memory)</li>
  <li>OS: İşletim Sistemi (Operating System)</li>
  <li>OSDI: USENIX İşletim Sistemleri Tasarımı ve Gerçekleştirimi Sempozyumu</li>
  <li>OSS: Açık Kaynaklı Yazılım (Open-Source Software)</li>
  <li>PASS: Ön kayıtlı yanlışlayıcı denetimi başarıyla geçildi</li>
  <li>PD: seL4 Koruma Alanı (seL4 Protection Domain)</li>
  <li>PID: Süreç Tanımlayıcısı (Process Identifier)</li>
  <li>PMIC: Güç Yönetimi Tümleşik Devresi</li>
  <li>POSIX: Taşınabilir İşletim Sistemi Arayüzü</li>
  <li>QCM6490: Qualcomm Dragonwing endüstriyel yonga üstü sistem</li>
  <li>QF: Niceleyicisiz mantık (Quantifier-Free)</li>
  <li>QNN: Qualcomm Sinir Ağı Yazılım Geliştirme Kiti</li>
  <li>QUIC: UDP tabanlı çoğullamalı şifreli aktarım protokolü</li>
  <li>RAID: Bağımsız Disklerin Yedekli Dizisi (burada Hesaplamalı RAID olarak genelleştirilmiştir)</li>
  <li>RAIS: Bağımsız Sunucuların Yedekli Dizisi (depolama/sunucu yük devretme mimarisi)</li>
  <li>RAM: Rastgele Erişimli Bellek</li>
  <li>RAPL: Çalışan Ortalama Güç Sınırı donanım enerji sayacı</li>
  <li>RDMA: Uzaktan Doğrudan Bellek Erişimi</li>
  <li>RISC: İndirgenmiş Buyruk Kümesi Bilgisayarı</li>
  <li>RMS: Karekök Ortalama (Root Mean Square)</li>
  <li>ROM: Salt Okunur Bellek (Read-Only Memory)</li>
  <li>RPC: Uzaktan Yordam Çağrısı (Remote Procedure Call)</li>
  <li>RRNS: Yedekli Kalan Sayı Sistemi (Redundant Residue Number System)</li>
  <li>RUP: Ters Birim Yayılımı (Reverse Unit Propagation)</li>
  <li>RV32G: 32 bit RISC-V genel amaçlı buyruk kümesi</li>
  <li>SAT: Boole Sağlanabilirlik Problemi (Boolean Satisfiability)</li>
  <li>SC26: 2026 Uluslararası Yüksek Başarımlı Hesaplama, Ağ, Depolama ve Analiz Konferansı</li>
  <li>SDC: Sessiz Veri Bozulması (Silent Data Corruption)</li>
  <li>SGI: Silicon Graphics, Inc.</li>
  <li>SHA: Güvenli Özet Algoritması (Secure Hash Algorithm)</li>
  <li>SHM: Paylaşımlı Bellek (Shared Memory)</li>
  <li>SIGBUS: POSIX veri yolu hatası koruma arızası sinyali</li>
  <li>SIGSEGV: POSIX bölütleme ihlali arıza sinyali</li>
  <li>SIMD: Tek Buyruk Çoklu Veri (Single Instruction Multiple Data)</li>
  <li>SLA: Hizmet Düzeyi Sözleşmesi (Service-Level Agreement)</li>
  <li>SLS: Tek Düzeyli Depo (Single-Level Store)</li>
  <li>SNN: Dikenli Sinir Ağı (Spiking Neural Network)</li>
  <li>SNR: Sinyal-Gürültü Oranı (Signal-to-Noise Ratio)</li>
  <li>SPEF: Standart Parazitik Değişim Biçimi</li>
  <li>SPICE: Tümleşik Devre Vurgulu Benzetim Programı</li>
  <li>SRAM: Statik Rastgele Erişimli Bellek</li>
  <li>SSCC: IEEE Asya Katı Hal Devreleri Konferansı (A-SSCC)</li>
  <li>SSH: Güvenli Kabuk protokolü (Secure Shell)</li>
  <li>SSI: Tek Sistem Görüntüsü (Single System Image)</li>
  <li>SWIM: Ölçeklenebilir Zayıf Tutarlıklı Salgın Tarzı Süreç Grubu Üyelik Protokolü</li>
  <li>TB: Terabayt</li>
  <li>TB4: Thunderbolt 4 ara bağlantısı</li>
  <li>TB5: Thunderbolt 5 (80/120 Gbps) ara bağlantısı</li>
  <li>TCP: İletim Denetim Protokolü (Transmission Control Protocol)</li>
  <li>TDP: Isıl Tasarım Gücü (Thermal Design Power)</li>
  <li>TFLOPS: Saniyede Trilyon Kayan Nokta İşlemi</li>
  <li>TI: Texas Instruments</li>
  <li>TOPS: Saniyede Trilyon İşlem (Tera-Operations Per Second)</li>
  <li>UC: Kaliforniya Üniversitesi (University of California)</li>
  <li>UCB: Evrensel Kodlama Tabanı (Universal Coding Basis)</li>
  <li>UIUC: Illinois Üniversitesi Urbana-Champaign</li>
  <li>ULP: Son Basamaktaki Birim (Unit in the Last Place)</li>
  <li>UMA: Birleşik Bellek Mimarisi (Unified Memory Architecture)</li>
  <li>UN: Birleşmiş Milletler (United Nations)</li>
  <li>UNIX: Bell Labs çok kullanıcılı işletim sistemi soyu</li>
  <li>USB: Evrensel Seri Veri Yolu (Universal Serial Bus)</li>
  <li>USB4: Evrensel Seri Veri Yolu Nesil 4</li>
  <li>UTC: Eşgüdümlü Evrensel Zaman</li>
  <li>VFS: Sanal Dosya Sistemi (Virtual Filesystem)</li>
  <li>VM: Sanal Makine (Virtual Machine)</li>
  <li>WAI: Dünya-Ajan Arayüzü (World-Agent Interface)</li>
  <li>WAI2: Dünya-Ajan Arayüzü sürüm 2</li>
  <li>WAIOS: Donanımdan Bağımsız İşletim Altlığı</li>
  <li>WAN: Geniş Alan Ağı (Wide-Area Network)</li>
  <li>WASI: WebAssembly Sistem Arayüzü</li>
  <li>WASM: WebAssembly yürütülebilir biçimi</li>
  <li>WGSL: WebGPU Gölgelendirici Dili (WebGPU Shading Language)</li>
  <li>WLIQKV01: Ayrıştırılmış tamsayı KV-önbellek tel çerçevesi sihirli başlığı</li>
  <li>WPP: Birleşmiş Milletler Dünya Nüfus Beklentileri (World Population Prospects)</li>
  <li>XNU: macOS melez çekirdeği</li>
  <li>ZC1: Sıfır Kopyalı sürüm-1 kapsam biçimi (Zero-Copy version-1)</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Arşiv baskı sürümü: <a href="/pdfs/computational-raid-liquid-silicon.pdf">HTML'den PDF'e</a> · Deterministik ve canlı üreticiler arası makbuzlar (<code>11 / 11</code> dosya, <code>--verify-replay</code> ile SHA-256 doğrulamalı): <a href="/data/liquid-raid/manifest.json">/data/liquid-raid/manifest.json</a> (<code>sha256: b2d976cf9ce3a85f...</code>) · Canlı 3 üretici özetleri: <a href="/data/liquid-raid/live-cross-vendor-digests.json">/data/liquid-raid/live-cross-vendor-digests.json</a>
</p>

> **Yönetici ilke - Hesaplama erişimi ürünün kendisidir. Bir hendek değildir.** 2026 ortasında tahmini **`8.301 milyar`** insan arasında (`UN WPP 2024`), milyarlarca yetenekli dizüstü bilgisayar, masaüstü bilgisayar, iş istasyonu ve uç modül atıl durumda beklemekte veya tek üreticili yazılım silolarının ardında kilitli kalmaktadır; bu sırada merkezi veri merkezleri donanım tedarik darboğazları ve sunucu başına `2.5 kW` uzmanlaşma nedeniyle öncü çıkarımı karneyle dağıtmaktadır. Open Interface Engineering **Hesaplamalı RAID** mimarisini şu amaçla kurar: sahip olunan donanım koşulsuz olarak sahibinde kalsın, ana makine kök erişimi yerine varsayılan olarak reddeden yetenek kum havuzları (`seL4` koruma alanları ve `WASI` kapsülleri) çizelgelemenin tek birimi olsun ve rakip yonga üreticileri arasındaki hata toleranslı yürütme, kaba kuvvet Bizans çoğaltmasının **`5.000×`** maliyeti yerine cebirsel doğrulamanın veya eşliğin geçerli olduğu yerlerde tek çalıştırma enerjisinin yalnızca **`1.006×` ila `1.503×`** katına mal olsun.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Özet

Heterojen bilgisayarları güvenilir, yüksek iş çıkarma hızlı bir havuzda birleştirmek iki karşıt uçta defalarca başarısız olmuştur: saydam Tek Sistem Görüntüsü (`SSI`) çekirdekleri, ince taneli sayfa hataları veya sistolik etkinleştirmeler paket içi hatlardan `250×` ila `14,124×` daha yavaş yerel alan ara bağlantılarını geçtiğinde çökerken, saf Bizans hata toleransı (`BFT`) hesaplama enerjisini `2f + 1` ile çarpar ($f = 2$ iken `5.0×`) ve `1-4 ULP` düzeyindeki üreticiler arası kayan nokta sapması altında tamamen kırılır. Buna karşılık kriptografik dış kaynak kullanımı (`FHE` ve `zkML`) kanıtlayıcı enerjisini **$10^3\times$ ila $10^5\times$** artırarak günlük özel hesaplamayı erişilemez kılar.

Bu çalışma **Sıvı Silikon için Hesaplamalı RAID** yapısını biçimselleştirir ve ampirik olarak doğrular: klasik depolama dizisi yedeklilik kavramlarını (`RAID 0`, `RAID 1`, `RAID 5`, `RAID 6`, arka plan `Scrub` ve `Hot Spare` yük devretme) tam tamsayılı hesaplama morfizmlerine ($H_{\text{proc}} = 0$) eşleyen yetenek-kum-havuzlu bir disiplin. Yapay `TDP × kullanım` yaklaşımlarını (`Evre 0` telemetri güncellemesi) ve sabit denek dizgilerini (`"mill-core-step-canonical"`) üç fiziksel silikon mimarisi üzerinde **canlı çok üreticili donanım yürütmesiyle (`Evre 1`)** değiştirerek - **`Apple M3 Ultra`** (`arm64` macOS, `macmon pipe` aracılığıyla köksüz `IOReport`), **`AMD Ryzen AI Max+ 395`** (`x86_64` Linux, `RAPL` `energy_uj` + `amdgpu` hwmon) ve **`Intel Core i9-13900H`** (`x86_64` Linux, `RAPL` `energy_uj`) - değerlendirilen beş iş yükünün tamamı (`W1` kurallı `(3,4,5)` ve sürekli `8` üçlü Pisagor Givens kelebekleri, `W2` `512×512` `int8`/üçlü `GEMM`, `W3` `4096` ölçekli karolu `GEMM` ve `W4` `64` belirteçli özbağlanımlı çözme) üç yonga üreticisinde de **%100 özdeş `SHA-256` ve `BLAKE3` özetleri** yayarken iş yükü biçimlerine göre enerji kazananlarını **`4.4×` ila `6.0×`** oranında tersine çevirir. **Hipotez başına `10,000` deterministik hata-enjeksiyon denemesi (`H0`'dan `H4`'e artı Negatif Kontrol)** genelinde: kademeli `Compare-3 -> 3-of-5` yeter sayıları (`H0`), `Always-5` enerjisini **türdeş olarak `%39.90` / joule-sıralı olarak `%72.89`** azaltır (`0 / 10,000` kaçırılan hata); Reed-Solomon `MDS` kodlu `GEMM` (`H1`), `5`'li ayna enerjisinin **`0.301×` ($K=8, N=12$) ve `0.400×` ($K=4, N=8$)** düzeyinde çalışır (`0 / 10,000` kaçırılan Bizans veya silme bozulması); taahhüt sonrası gizli tohumlu Freivalds denetimleri (`H2`), sabit vektörlü Huang-Abraham `ABFT`'yi (`%100` yanlış kabul) aldatan sıfır-uzayda sahtelenmiş matrislerin **`10,000 / 10,000`'ini (`%100`)** tek çalıştırma enerjisinin **`1.0057×`** ($n = 4096$) düzeyinde yakalar; yetenek-boyutlu `LP` şeritlemesi (`H3`), gevşek kapasite altında `mac-ssi`'nin `40 -> 22 tok/s` `3` düğümlü yavaşlamasını açıklar ve sıkı teslim süreleri altında eşit bölmeye göre **`%45.02` enerji tasarrufu (`2.53×` daha hızlı tamamlanma süresi)** sağlar; tek yongalı `1.5×` şokları (`H4`) tam $1 + 0.5/N$ havuz sınırına uyar (tek yongadaki `+%50.0`'ye karşı **$N = 5$'te `+%10.00`**, `%100` özet değişmezliği); ve `7` adımlı sıralı politika derleyicisi **`10,000 / 10,000`** dallanmalı ayrıştırıcı/taahhüt çekirdeğini kesin olarak `parity_eligible = false` yoluna yönlendirir.

| Etiket | Epistemik ve telemetri kapsamı (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) |
| :--- | :--- |
| **Ölçülen (Canlı Filo)** | Kriptografik özetlerle (`SHA-256` + `BLAKE3`) yeniden üretilebilir Open Interface Engineering yürütmeleri. Bu çalışmadaki donanım telemetrisi kesinlikle `reported_j` sınıfına aittir (`Apple M3 Ultra` üzerinde `macmon pipe` aracılığıyla `macOS` köksüz `IOReport`; `AMD Zen 5` ve `Intel Core i9-13900H` üzerinde `Linux` `powercap` `intel-rapl:0/energy_uj` ve `amdgpu` hwmon) ve hiçbir zaman harici DC şönt `measured_j` (`Jetson Thor` üzerinde `TI INA238`), `SPICE` modeli `est_j` veya `unmetered` yazılım tekrarlarıyla toplanmaz ya da karıştırılmaz. |
| **Literatür / Bildirilen** | Kendi test düzeneklerinde dış yazarlar tarafından bildirilen hakemli sistem, hata toleransı veya devre ölçümleri (`uBFT`, `Chop Chop`, `Contagion`, `HeteroMosaic`, `ParaVerser`, `MEEK`, `CENTAUR`, `Occamy`). |
| **Şirket Bildirimi** | Üretici tarafından açıklanan silikon teknik özellikleri, fiyatlandırma veya raf zarfları (`Apple`, `AMD` / `Taalas`, `Marvell` / `Penguin Solutions`); birincil açıklamaların atladığı doğrulanmamış gayri resmi iddialar açıkça işaretlenmiştir. |
| **Projeksiyon** | Belirtilen parametrelere dayalı analitik ölçekleme sınırları (`Apple M6` nesilsel artış veya `UN WPP 2024` 2026 ortası demografik paydaları gibi). |

---

<div id="1-ownership-capability-boundaries-and-forty-years-of-single-system-image-lessons" class="anchor-alias" aria-hidden="true"></div>

## 1. Mülkiyet, Yetenek Sınırları ve Kırk Yıllık Tek Sistem Görüntüsü Dersleri

<div id="11-why-compute-access-beats-artificial-moatsand-how-private-data-changes-the-cost-equation" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Hesaplama Erişimi Neden Yapay Hendekleri Yener ve Özel Veriler Maliyet Denklemini Nasıl Değiştirir

Hesaplama orkestrasyonunu tescilli bir kira çıkarma katmanı olarak ele almak, bulut kilitlenmesinin temel hatasını tekrarlar: kullanıcılar toplu uç noktaları geri kiralamak için hem donanımlarının hem de özel bağlamlarının velayetini devreder. Sıvı Silikon mimarisi altında **hesaplama erişimi ürünün kendisidir ve bir hendek değildir**:

1. **Sahip olunan donanım yerel sahip egemenliği altında kalır.** Bir ev, laboratuvar, kurumsal veya sivil havuza katılım hiçbir zaman kök kimlik bilgileri veya ortam `POSIX` dosya sistemi görünürlüğü aktarmaz. Her katılımcı anlık tek taraflı iptal hakkını (`revoke_cdt_and_zeroize`) korur.
2. **Varsayılan olarak reddeden yetenek kum havuzları çizelgelemenin tek birimidir.** İş yalnızca `seL4` koruma alanları (`perms = "r"` girdi kapsamlarında, sıfır ortam ağ soketi) veya deterministik `wasm32-wasip1` kapsülleri içinde yürütülen sınırlı `64` baytlık `LIQB1` ([`/papers/liquid-language/`](/papers/liquid-language/)) veya `WAIOS-SLS-ZC1` ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)) morfizmleri olarak gelir.
3. **Samimi özel-veri termodinamiği (`10^3×-10^5×` kriptografik vergi vs. `~1.01×` yerel önce-doğrula).** Girdiler açık olduğunda veya bir sahibin güvenilir yerel filosu içinde (örneğin bir stüdyonun Mac ve Linux iş istasyonları) paylaşıldığında, iş `MDS` eşliği veya kademeli yeter sayılar aracılığıyla düğümler arasında serbestçe şeritlenir. Girdiler hassas kişisel, klinik veya `BCI` duyusal durumu ([`/papers/sensory-channel-collapse-bci-intent/`](/papers/sensory-channel-collapse-bci-intent/)) içerdiğinde ise ham parçaları güvenilmeyen üçüncü taraf düğümlere dış kaynak olarak vermek düz metni sızdırır; yoğun `GEMM` işlemlerini Tam Homomorfik Şifreleme (`FHE`) veya sıfır-bilgi makine öğrenmesi kanıtları (`zkML`) içine sarmak ise enerji ve gecikmeyi **$10^3\times$ ila $10^5\times$** şişirir [1]. Hesaplamalı RAID bu sınırı gizlemek yerine açıkça belirtir: özel iş yükleri sahip denetimindeki donanımda kalır (`CAS` aracılığıyla getirilen açık ağırlıklar veya açık Mill Core'ları kullanarak) ve güvenilmeyen eşler üzerinde `10,000×` kanıtlayıcı joule'ü yakmak yerine yerel `~1.01×` Freivalds temizlemesine veya güvenilir yerleşim bölgesi yetenek yalıtımına dayanır.

<div id="12-historical-audit-nine-single-system-image-ssi-and-pool-architectures-19852026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Tarihsel Denetim: Dokuz Tek Sistem Görüntüsü (`SSI`) ve Havuz Mimarisi (`1985-2026`)

Dağıtık bir hesaplama havuzu tasarlamadan önce elli yıllık işletim sistemi tarihiyle dürüstçe yüzleşilmelidir. Ayrı bilgisayarların sıradan kablolar üzerinden tekdüze nanosaniyelik RAM paylaşıyormuş gibi davranmasını sağlamaya çalışan her sistem aynı fiziksel duvara çarpmıştır; ayakta kalan her sistem ise açık bağlaşım sınırlarına saygı göstermiştir:

| Sistem ve dönem | Mimari mekanizma | Nerede başarılı oldu | Neden duraksadı veya fiziksel sınırı nerede |
| :--- | :--- | :--- | :--- |
| **`MOSIX`** (`1985-2018`) [2] | Çekirdek düzeyinde saydam UNIX/Linux süreç göçü (`fork` + dinamik yük dengeleme) | İri taneli CPU-bağımlı toplu süreçler üniversite kümeleri boyunca temiz göç etti | Paylaşımlı bellek iş parçacıkları, `mmap` bölgeleri, GPU bağlamları ve etkin `IPC` soketleri süreçleri ana düğüme çiviledi |
| **`Sprite`** (`UC Berkeley`, `1988`) [3] | Paylaşımlı ağ dosya sistemi + atıl masaüstü iş istasyonlarına süreç tahliyesi/göçü | Hızlı uzak dosya önbelleklemesi ile atıl iş istasyonu döngülerini topladı | Her uzak sistem çağrısı ana iş istasyonuna geri iletilerek I/O ağırlıklı yüklerde eşgüdümcü darboğazları yarattı |
| **`Amoeba`** (`1990`) [4] | Mikroçekirdek + kriptografik yetenek nesneleri + paylaşımlı raf işlemci havuzu | Temiz yetenek güvenliği (`port + rights + random check field`) ve hızlı `RPC` | `POSIX` uygulamalarının terk edilmesini gerektirdi; sıfır kopyalı hızlandırıcı belleği veya cebirsel hata kodlamasından yoksundu |
| **`Plan 9`** (`Bell Labs`, `1990-1995`) [5] | `9P` üzerinden uzak `CPU`, depolama ve aygıt sunucularını bağlayan süreç başı ad alanları | Dağıtımı açık tutarak kavramsal olarak Linux ad alanlarında ve `WASI` içinde yaşadı | Çekirdek altı tensör parçalama, GPU çalışma kümesi planlama veya Bizans silikon doğrulamasına hiç girişmedi |
| **`Kerrighed` / `OpenSSI`** (`2001-2010`) [6] | Tam tek-Linux-çekirdeği yanılsaması (`PID`'ler, `IPC`, yazılım sayfa-hatası `DSM`) | Değiştirilmemiş çok süreçli betikleri tek bir sanal makine gibi çalıştırdı | Derin Linux çekirdek yaması çalkantısı ve Ethernet üzerinden `4 KB` sayfa-hatası ping-pongu (`false sharing`) altında çöktü |
| **`SGI Altix`** (`NUMAlink`, `2003-2011`) | Yüzlerce soketi kapsayan tescilli donanım önbellek-tutarlı `ccNUMA` dokusu | `HPC` paylaşımlı bellek kodları için mikrosaniye altı uzak önbellek-satırı yüklemeleri | Aşırı tescilli doku maliyeti ve **sıfır hata yalıtımı**: kurtarılamaz tek bir `ECC` veya çekirdek hatası tüm çok raflı `SSI`'yi çökertti |
| **`HTCondor`** (`1988-günümüz`) [7] | ClassAd yetenek eşleştirmesi + atıl makineler üzerinde tüm-iş denetim noktası/göçü | Ulusal laboratuvarlarda bağımsız iri işler üzerinde `38` yıllık üretim ömrü | Saniye altı etkileşimli çıkarım veya kodlu matris karoları yerine tüm işleri (`dakikalar-saatler`) çizelgeler |
| **`BOINC`** (`2004-günümüz`) [8] | Yedekli çok ana makineli çoğaltma (`Compare-2/3`) kullanan gezegensel gönüllü havuzu | Milyonlarca ana makine üzerinde güvenilmeyen tüketici donanımı havuzlamasını doğruladı | Utandırıcı biçimde paralel görevlerle sınırlı kaldı; IEEE-754 kayan nokta tutarsızlıkları bulanık amaca özel doğrulayıcıları (`homogeneous redundancy`) zorladı |
| **`mac-ssi`** (`OpenIE`, `2026`, `Measured`) | `ssi run` tüm-süreç dağıtımı; `ssi serve` Metal çalışma kümesi parça planlayıcısı (`%75-%93` `RAM`); `ssi-memory` `SIGBUS` `MOESI` `DSM`; `g52` tek düğümlü Metal motoru | `608 GB` `4`-Mac havuzu; `120B-Q3` **`40 tok/s` (`1`-düğümlü `M3 Ultra`)** ve `22 tok/s` (`3`-düğümlü); `MOESI` `DSM` **`177 MB/s`** hızında donanım doğrulamalı; `g52` `DSA` tek düğüm çekirdek hızı | `1` düğüm içine sığan `66 GB` bir modeli `3` düğüme bölmenin **`%45` hız kaybettiğini (`40 -> 22 tok/s`)** ve `177 MB/s` `TCP` `DSM`'nin `2.5 TB/s` `UltraFusion` hattının **`14,124×` altında** kaldığını ampirik olarak kanıtladı |

Tarihsel hüküm açıktır: **`mac-ssi`'nin `g52` tek düğümlü Metal motoru ve `ssi run` kaba yerleşimi, `Plan 9`, `HTCondor` ve `BOINC`'un başarılı olduğu birebir aynı fiziksel nedenle başarılı olurken; tek düğümde yerleşik bir modelin saf 3 düğümlü boru hattı parçalaması, `Kerrighed` sayfa-hatası `DSM`'sinin duraksadığı birebir aynı nedenle hız kaybeder.** Ara bağlantı fiziği `10 GB/s`'lik bir kablonun `2,500 GB/s`'lik silikon gibi ele alınmasını yasaklar.

---

<div id="2-computational-raid-matrix-granularity-boundaries-and-freedom-to-operate" class="anchor-alias" aria-hidden="true"></div>

## 2. Hesaplamalı RAID Matrisi, Tanelilik Sınırları ve Çalışma Özgürlüğü

<div id="21-mapping-storage-raid-onto-exact-ring-computational-morphisms" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Depolama RAID'ini Tam-Halka Hesaplama Morfizmlerine Eşleme

Klasik depolama RAID'i (Patterson, Gibson ve Katz, 1988 [9]), tekil pahalı anabilgisayar disklerini açık şeritleme, aynalama, eşlik ve temizleme kurallarıyla yönetilen sıradan sürücü dizileriyle değiştirdi. RAID'i edilgen bayt bloklarından etkin **hesaplama morfizmlerine** $y = F(x)$ genelleştirmek, Sıvı Silikon'da ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)) kurulan tek bir temel önkoşul gerektirir: bağımsız silikon üreticilerinin özdeş girdilerde bit-özdeş çıktılar yayması için **tam tamsayı/rasyonel halkalar ($H_{\text{proc}} = 0$)**. $H_{\text{proc}} = 0$ sağlandığında altı ayrı **Hesaplamalı RAID** düzeyi ortaya çıkar (`Figure 1`):

| Hesaplamalı RAID Düzeyi | Depolama analoğu | $H_{\text{proc}} = 0$ morfizmleri üzerinde hesaplama mekanizması | Bizans / geciken toleransı | `1×` tek çalıştırmaya karşı nominal hesaplama enerjisi | Uygun çekirdek sınıfı |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`RAID 0`** · *Yetenek `LP` Şeridi* | Blok şeritleme | Bağımsız karoları/yığınları $x_i$ doğrusal programla böl $\min \sum x_i (e_{\text{comp},i} + e_{\text{move},i})$ kısıt $x_i / r_i \le D$ | $f = 0$ (teslim süresi ve bellek taşma hızlandırıcısı; `Scrub` veya `RAID 5` ile eşle) | Yerel `1.00×`; sıkı $D$ altında `1.05×` (eşit bölmenin `%45.0` altı) | Veri-koşut karolar, yığın ön-doldurma veya tek konak çalışma kümesini aşan modeller ($W_{\text{mem}} > M_1$) |
| **`RAID 1`** · *Kademeli Yeter Sayı* | Disk aynalama | `3` ayrı üreticide `Compare-3`; yalnızca özet uyuşmazlığında `3-of-5` (`resolve_bft_quorum_5`) düzeyine yüksel | $f = 2$ keyfi/işbirlikçi Bizans hatasını onarır (`2f + 1 = 5` havuzu) | **`3.005×`** (`5.0×` `Always-5`'e karşı `%39.9` türdeş / **`%72.9` heterojen** düşüş) | Dallanmalı ayrıştırıcılar, `SAT`/`LRAT` kapıları ve `seL4` taahhütleri dahil tüm deterministik çekirdeklerde **evrensel** |
| **`RAID 5`** · *`MDS` Kodlu Eşlik* | Tek/çok eşlikli şeritler | $\mathbb{F}_{2^{61}-1}$ üzerinde sistematik Reed-Solomon / Cauchy `MDS` satır-blok kodlaması $N = K + 2f$ [10, 11] + Berlekamp-Welch çözümü [12] | $f$ bilinmeyen Bizans bozulmasını **veya** $2f$ geciken silmesini `0` tekrarda onarır | $f = 2$'de **`1.503×`** ($K=8,N=12$) ila **`2.002×`** ($K=4,N=8$) | Doğrusal ve çift-doğrusal işleçler (`int8` / üçlü `GEMM`, evrişimler, `KV` izdüşümleri; $\deg = 1$) |
| **`RAID 6`** · *Lagrange `LCC`* | Çift/genelleştirilmiş polinom eşliği | $N \ge (K-1)\deg + S + 2A + 1$ noktada $\deg$ dereceli $F$ polinomunu değerlendiren `Lagrange Coded Computing` [13] | $A$ Bizans saldırganını **ve** $S$ gecikeni eşzamanlı onarır | $K=4, \deg=2, A=2, S=0$ ($N = 11$) için **`2.750×`** | Sınırlı dereceli polinom çekirdekleri ($\deg = 2$ karesel norm / çift-doğrusal formlar; $\deg \ge 3$'te `RAID 1`'e geçer) |
| **`Scrub`** · *Gizli Tohumlu Freivalds* | Arka plan ortam temizliği | Tek işçi $C = AB$ hesaplar; doğrulayıcı $2f+1$ taahhüt sonrası gizli tohum için $A(Br^{(t)}) \equiv Cr^{(t)} \pmod{2^{61}-1}$ sınar [14] | Sahtelenmiş **herhangi bir** matrisi $1 - (2^{61}-1)^{-(2f+1)}$ olasılıkla yakalar, hatada yükselir | $p_{\text{fault}} = 10^{-3}$'te **`1.0057×`** ($n = 4096$) ila **`1.031×`** ($n = 512$) | Hesaplaması ağır doğrulaması ucuz asimetrik görevler (`GEMM`, `SAT`->`LRAT`, sentez->`CEGIS` tanık denetimi) |
| **`Hot Spare`** · *`CAS` Tekrarı ve Kalkan* | Yedek sürücü yeniden inşası | İçerik-adresli `BLAKE3` `WAIOS-SLS-ZC1` kapsamları (`2.92 ns` bağlama) + $1 + (\alpha - 1)/N$ heterojen havuz ikamesi | `ARM64` ve `x86_64` düğümleri arasında anlık durumsuz yük devretme | `0` bekleme hesaplaması; `1 + 0.5/N` filo varyans kalkanı | Durumsuz/denetim noktalı Mill Core'lar, katılaşmış `SLS` becerileri ve ayrıştırılmış `WLIQKV01` önbellekleri |

![Şekil 1: Hesaplamalı RAID Taksonomisi, Enerji Çarpanları ve Dört Düzeyli Yürütme Taneliliği](/figures/computational-raid/raid-compute-taxonomy-and-granularity.svg)

<div id="22-four-level-coupling-granularity-principle-instruction--kernel--function--program" class="anchor-alias" aria-hidden="true"></div>

### 2.2 Dört Düzeyli Bağlaşım Taneliliği İlkesi (`Instruction / Kernel / Function / Program`)

Bir Hesaplamalı RAID ilkelinin kazanıp kazanmayacağı veya gerileyip gerilemeyeceği, dört fiziksel tanelilik boyunca aritmetik işin ara bağlantı aktarımına oranı tarafından belirlenir:

1. **Düzey 1 - Buyruk / Önbellek Satırı / Sayfa Hatası `DSM` (`< 1 ns` hesaplama vs. `10-200 µs` tel hatası):** Bir `Apple M3 Ultra`, paket içi `UltraFusion` ara katmanı boyunca veriyi **`2,500 GB/s`** (`2.5 TB/s`) hızında taşır. Doğrudan bir `Thunderbolt 5` (`TB5`) kablosu `80 Gbps` (**her iki yönde `10 GB/s`** - **`250×` bant genişliği uçurumu**), `USB4` (`30 Gbps`) **`3.75 GB/s`** (`667×` uçurum) ve `mac-ssi`'nin `IP`/`TCP` üzerinden `SIGBUS` `MOESI` sayfa-hatası `DSM`'si **`177 MB/s`** (**`UltraFusion`'ın `14,124×` altı**) sağlar. Sonuç olarak, buyruk düzeyinde hata toleransı kesinlikle ağ soketlerine değil, `6` kanallı `RRNS` modülleri $\{241, 247, 251, 253, 255, 256\}$ aracılığıyla yonga içine aittir ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)).
2. **Düzey 2 - İri İşleç Çekirdeği (`n >= 4096` `GEMM` Karosu veya Kapasite-Taşma Katmanı):** $n \times n$ bir `GEMM`, $3n^2$ bayt üzerinde $2n^3$ işlem ($O(n)$ aritmetik yoğunluk) gerçekleştirir. `TB5` veya `USB4` üzerinden parçalama, model zaten tek bir konağın GPU çalışma kümesine sığdığında (`mac-ssi` `120B-Q3` `40 -> 22 tok/s`) hız ve enerji kaybeder; ancak **bellek kapasitesi taştığında** ($W_{\text{mem}} > M_1$, örneğin `608 GB` boyunca `400B-600B` modeller) veya **sıkı bir gecikme teslim süresi** ($D < W / r_1$) `Scrub` (`Freivalds`) ya da `RAID 5` (`MDS` eşliği) ile eşlenmiş paralel karo iş çıkarma hızı gerektirdiğinde kesin olarak kazanır.
3. **Düzey 3 - Yetenek İşlevi / Beceri Morfizmi (`LIQB1` / `WAIOS-SLS-ZC1` Kum Havuzu):** `seL4` koruma alanları veya `WASI` kapsülleri içinde yürütülen kendi kendine yeten morfizmler (`64 B` ila `256 KB` girdiler, `32 B` `BLAKE3` makbuzları) `RAID 1` kademeli yeter sayıları, $K = 4$ kurgusal devamlılıklar ve `Hot Spare` ISA'lar arası yeniden oynatma için **birincil ideal noktayı** temsil eder.
4. **Düzey 4 - Tüm Program / Toplu İş Birimi (`ssi run`, `HTCondor`, `BOINC`):** Yürütme ortasında sıfır ağ engeli; tüm işin en düşük enerjili atıl konağa yerleştirilmesi sıfıra yakın ara bağlantı ek yükü doğurur.

<div id="23-freedom-to-operate-fto-boundary-storageserver-rais-vs-algebraic-coded-compute" class="anchor-alias" aria-hidden="true"></div>

### 2.3 Çalışma Özgürlüğü (`FTO`) Sınırı: Depolama/Sunucu `RAIS` vs. Cebirsel Kodlu Hesaplama

Açık teknik ve hukuki sınır çizgisi, depolama/aygıt sunucu yedekliliğini cebirsel Hesaplamalı RAID'den ayırır:

- **Depolama ve sanal sunucu aygıt yedekliliği (`RAIS`):** *Deeply Human Inc.* şirketine devredilen verilmiş patent `US 12,710,880 B2` ve devamı `US 2026/0377069 A1` ("Redundant Array of Independent Servers"), disk düzeyindeki RAID yerine donanım/depolama yük devretme çözümü olarak ağa bağlı sunucu aygıtları arasında **depolanan veri bloklarının, sanal sunucu durum birimlerinin ve depolama denetleyicisi eşlik şeritlerinin** dağıtılmasını ve yeniden oluşturulmasını ele alır.
- **Tam-halka morfizmleri üzerinde cebirsel Hesaplamalı RAID:** Bu çalışmadaki ilkellerin hiçbiri edilgen disk birimlerini veya sanal makine blok görüntülerini şeritlemez. Bunun yerine Hesaplamalı RAID doğrudan **onlarca yıllık kamuya açık matematiksel bilgisayar bilimine** dayanır: rastgeleleştirilmiş polinom-özdeşliği matris doğrulaması (`Freivalds`, `1979` [14]), sonlu cisim polinom enterpolasyonu ve hata-konumlayıcı kod çözme (`Reed & Solomon`, `1960` [10]; `Berlekamp & Welch`, `1986` [12]), matris sağlama toplamı `ABFT` (`Huang & Abraham`, `1984` [15]), MDS kodlu dağıtık doğrusal cebir (`Lee et al.`, `2018` [11]), `Lagrange Coded Computing` (`Yu et al.`, `2019` [13]) ve biçimsel olarak doğrulanmış yetenek mikroçekirdekleri (`seL4`, `Klein et al.`, `2009` [16]). `BLAKE3` makbuz doğrulaması ve Landauer enerji çizelgelemesi ile durumsuz yetenek-sınırlı morfizmler üzerinde çalışmak, önceki teknik temelli dikgen bir matematiksel alanı kaplar.

---

<div id="3-thermodynamic-selection-rule-crossover-inequalities-and-the-7-step-policy-compiler" class="anchor-alias" aria-hidden="true"></div>

## 3. Termodinamik Seçim Kuralı, Geçiş Eşitsizlikleri ve 7 Adımlı Politika Derleyicisi

<div id="31-landauer-multiple-objective-equations-12-and-three-exact-crossover-inequalities" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Landauer Çarpanı Hedefi (`Denklemler 1-2`) ve Üç Tam Geçiş Eşitsizliği

Keyfi buluşsal yöntemler olmadan hata toleransı şemalarını sıralamak için, hedef hata/geciken sözleşmesini $(f, S)$ ve gizlilik sınırını $\mathcal{C}$ karşılayan her aday şema $s$, `CODATA 2022` oda sıcaklığı (`300 K`) termodinamik bit-taahhüt tabanına ($k_B T_{\text{amb}} \ln 2 = 2.870979\text{ zJ/bit}$) [17] göre boyutsuz **Landauer Çarpanı** $\Lambda_s$ ile fiyatlandırılır:

$$
\Lambda_s = \frac{E_s}{B \cdot k_B T_{\text{amb}} \ln 2} \tag{1}
$$

burada $B$ çağırana taahhüt edilen yararlı çıktı bitlerinin sayısını, $E_s$ ise tek bir türdeş telemetri sınıfı (`measured_j`, `reported_j` veya `est_j`) içindeki $s$ şemasının toplam beklenen enerjisini gösterir. Kalıntı algılanmayan-hata tavanını $\varepsilon_{\text{accept}}$ ve gecikme teslim süresini $D$ sağlayan geçerli şemalar $\mathcal{S}_{\text{valid}}(f, S, \mathcal{C})$ arasında en iyi şema $s^*$ şunu çözer:

$$
s^* = \arg\min_{s \in \mathcal{S}_{\text{valid}}(f, S, \mathcal{C})} \Lambda_s \quad \text{subject to} \quad P_{\text{undetected}}(s) \le \varepsilon_{\text{accept}}, \quad T_{\text{makespan}}(s) \le D \tag{2}
$$

Denklem `(2)`'nin değerlendirilmesi **üç kapalı biçimli geçiş eşitsizliği** verir (`/data/liquid-raid/policy-compiler-and-landauer.json`):

1. **Eşitsizlik 1 - Ucuz asimetrik doğrulama var olduğunda Önce-Doğrula (`Scrub`), Kodlu Eşliğe (`RAID 5`) baskın gelir:**
   $$E_{\text{single}} + (2f + 1)E_{\text{verify}} + p_{\text{fault}} E_{\text{recover}} < \frac{K + 2f}{K} E_{\text{single}} + E_{\text{encode}} + p_{\text{fault}} E_{\text{decode}}$$
   $n = 4096$, $f = 2$ ve $p_{\text{fault}} = 10^{-3}$ değerlerinde $n \times n$ `GEMM` için $(2f+1) = 5$ Freivalds denetimi $\frac{15}{4096} E_{\text{single}} = 0.00366 E_{\text{single}}$ artı $0.002 E_{\text{single}}$ beklenen kurtarma = **`1.0057×`** maliyet getirir; $K = 8, N = 12$ `MDS`'yi (`1.503×`) **`%33.1`** ve statik `5`'li aynalamayı (`5.000×`) **`%79.89`** oranında geride bırakır.
2. **Eşitsizlik 2 - Doğrulama yeniden değerlendirme gerektirdiğinde ve polinom derecesi $\deg$ küçük olduğunda Kodlu Eşlik (`RAID 5` / `RAID 6` `LCC`), Kademeli Aynaya (`RAID 1`) baskın gelir:**
   $$\frac{(K - 1)\deg + S + 2f + 1}{K} E_{\text{single}} + E_{\text{codec}} < \Bigl(3 + 2\bigl(1 - (1 - p_{\text{fault}})^3\bigr)\Bigr) E_{\text{single}}$$
   Kübik-altı doğrulayıcı bulunmadığında (örneğin çıktı denetiminin tam değerlendirmeye eşit olduğu matris-vektör akışları veya çok katmanlı polinom blokları), doğrusal `MDS` ($\deg = 1, S = 0, f = 2 \implies (K+4)/K = 1.50\times\text{-}2.00\times$) ve karesel `LCC` ($\deg = 2, K = 4, f = 2 \implies 11/4 = 2.75\times$), `Compare-3 -> 5`'i (`3.005×`) yenerken; kübik veya daha yüksek dereceli polinomlar ($\deg \ge 3 \implies 14/4 = 3.50\times > 3.005\times$) ve polinom olmayan dallanmalar **`RAID 1` Kademeli Aynaya** geçer.
3. **Eşitsizlik 3 - Yetenek `LP` Şeritlemesi (`RAID 0`) yalnızca kapasite taşması veya sıkı teslim sürelerinde etkinleşir:**
   $$\text{Stripe to node } i > 1 \iff \bigl(W_{\text{mem}} > M_1\bigr) \;\lor\; \left(\frac{W}{r_1} > D\right), \quad x^* = \arg\min_{x \ge 0} \sum_{i=1}^{m} x_i (e_{\text{comp},i} + e_{\text{move},i}) \;\;\text{s.t.}\;\; \frac{x_i}{r_i} \le D,\; \sum_{i=1}^{m} x_i = W$$
   $\sum_i (x_i / W)(e_{\text{comp},i} + e_{\text{move},i}) \ge \min_i e_{\text{comp},i}$ olduğundan, düğüm $1$ zaten en düşük $e_{\text{comp},1}$ değerine sahipken ve $D$ teslim süresini karşılarken $e_{\text{move},i} > 0$ olan uzak bağlantılar üzerinden şeritleme **asla** kısıtsız enerjiyi düşürmez.

<div id="32-seven-step-ordered-policy-compiler-contract---energy---latency---supply" class="anchor-alias" aria-hidden="true"></div>

### 3.2 Yedi Adımlı Sıralı Politika Derleyicisi (`Contract -> Energy -> Latency -> Supply`)

Çalışma zamanı her `.liq` veya `WAIOS-SLS-ZC1` çekirdek tanımlayıcısını katı öncelik sırasını (**`1. Sözleşme ve Yetenekler -> 2. Enerji -> 3. Gecikme -> 4. Arz`**) uygulayan deterministik `7` adımlı sözlüksel bir boru hattından derler:

1. **Adım 1 (`Sözleşme / Yetenek Kapısı`):** Açık `seL4` `CapDL` veya `WASI` kaynak sınırlarını doğrula; ortam `POSIX` yetkisini derhal reddet (`admitted = false`).
2. **Adım 2 (`Tam-Halka Determinizm Kapısı`):** $H_{\text{proc}} = 0$ denetimi yap. `ULP` birleşme özelliği sapması gösteren kayan nokta çekirdekleri üreticiler arası tam özet oylamasını kullanamaz ve tek mimarili yürütmeye ya da aralık sınırlarına sabitlenir ([`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)).
3. **Adım 3 (`Gizlilik Kapısı`):** Girdiler özel/hassas etiketler taşıyorsa güvenilmeyen dış parçalamayı yasakla; açık bir `FHE`/`zkML` bütçesi ($10^3\text{-}10^5\times$) yetkilendirilmedikçe yerel sahip-donanım `Scrub` (`~1.01×`) seç.
4. **Adım 4 (`Cebirsel Doğrusallık ve Eşlik-Uygunluğu Kapısı`):** AST dallanma entropisini ve polinom derecesini incele. Veriye bağlı herhangi bir dallanma (`if`, kıstırma, başvuru tablosu kontrol akışı, belirteçleştirici birleştirmesi, `SAT`/`LRAT` adımı) **`parity_eligible = false`** zorlar ve `RAID 5` ile `RAID 6`'yı koşulsuz dışlar.
5. **Adım 5 (`Landauer Enerji Enazaltması`):** Adım 1-4'ten sağ çıkan tüm şemalar arasından $\Lambda_s$ değerini en aza indiren $s^*$'yi seç (`Scrub` $<$ `MDS` $<$ `deg-2 LCC` $<$ `Escalating Compare-3->5` $<$ `Static Always-5`).
6. **Adım 6 (`Teslim Süresi LP Şeritlemesi`):** Eşitsizlik 3'ü (`solve_capability_lp`) çöz; uzak düğümleri yalnızca $D$ ve $M_i$ kapanana dek artan $e_{\text{comp},i} + e_{\text{move},i}$ sırasıyla uyandır.
7. **Adım 7 (`Çok Üreticili Arz ve Sıcak Yedek Çeşitliliği`):** Hiçbir ilişkili mikro mimari hata veya tek yongalı arz şoku havuzu tehlikeye atmasın diye bağımsız yeter sayı yuvalarına ayrı silikon üreticileri (`Apple`, `AMD`, `Intel`, `NVIDIA`, `Qualcomm`) ata.

---

<div id="4-live-three-vendor-hardware-execution-phase-0-telemetry--phase-1-digests" class="anchor-alias" aria-hidden="true"></div>

## 4. Canlı Üç Üreticili Donanım Yürütmesi (`Evre 0` Telemetrisi ve `Evre 1` Özetleri)

<div id="41-replacing-tdp--utilization-phase-0-and-fixture-strings-phase-1-on-live-fleet-metal" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Canlı Filo Donanımı Üzerinde `TDP × Kullanım` (`Evre 0`) ve Sabit Dizgilerin (`Evre 1`) Değiştirilmesi

Önceki ön küme tahminleri enerjiyi sıklıkla `TDP × kullanım` üzerinden yaklaşıklıyor ve `ucb-silicon` içindeki bağımsız `#![no_std]` yeter sayı birleştiricilerini deterministik test dizgileri (`"mill-core-step-canonical"`) üzerinde sınıyordu. Her iki boşluğu da aynı anda kapatmak için:

- **`Evre 0` (Köksüz Donanım Sayacı Telemetrisi):** `macOS arm64` üzerinde düzenek `macmon pipe` aracılığıyla köksüz olarak `100 ms` `IOReport` donanım enerji telemetrisi akıtır (`chip_power`, `cpu_power`, `gpu_power`, `sys_power` -> `reported_j`). `Linux x86_64` üzerinde çekirdek yürütmesinin öncesinde ve sonrasında `/sys/class/powercap/intel-rapl:0/energy_uj` dosyasından tam donanım paketi mikrojoule sayaçlarını ve `25 ms` `/sys/class/hwmon/*/power1_average` `amdgpu` telemetrisini (`reported_j`) okur; çıkışta `/tmp` içindeki tüm geçici derleme yapıtlarını temizler.
- **`Evre 1` (Canlı Üç Üreticili `W1`-`W4` Yürütmesi ve Yeter Sayı):** `2026-12-03 UTC` tarihinde özdeş C11 tamsayı çekirdekleri (`-O3`, `Apple clang 21.0.0` üzerinde doğal `ARM64 NEON` vs. `Ubuntu clang 21.1.8` üzerinde `x86_64 AVX2`) üç rakip silikon üreticisinden üç fiziksel makinede `SSH` üzerinden canlı yürütüldü (`/data/liquid-raid/live-cross-vendor-digests.json`):
  1. **Üretici 1 (`Apple`):** `Mac-Studio-M3-Ultra-256GB.local` (`Darwin 27.2.0 arm64`, **`Apple M3 Ultra`**, `256 GiB` `UMA`).
  2. **Üretici 2 (`AMD`):** `framework-128gb-0001` (`Linux 7.0.0-44-generic x86_64`, **`AMD Ryzen AI Max+ 395 w/ Radeon 8060S`**, `128 GiB`).
  3. **Üretici 3 (`Intel`):** `djc-asus-rog` (`Linux 7.0.0-43-generic x86_64`, **`13th Gen Intel Core i9-13900H`**).

| Canlı İş Yükü (`Evre 1`) | `Apple M3 Ultra` (`arm64` `IOReport` `reported_j`) | `AMD Ryzen AI Max+ 395` (`x86_64` `RAPL` `reported_j`) | `Intel Core i9-13900H` (`x86_64` `RAPL` `reported_j`) | Canlı 3 Üreticili Özdeş `BLAKE3` ve `SHA-256` (`0`-Bit Kayma) |
| :--- | :--- | :--- | :--- | :--- |
| **`W1` Kurallı `(3,4,5)` Kelebek** (`dim = 4096`, `12` katman, `32 KB`) | **`0.027 ms`** (`0.0028 J` `reported_j`) | `0.095 ms` (`0.0888 J` `reported_j`) | `0.075 ms` (`0.1182 J` `reported_j`) | `BLAKE3`: `bd46d6925ab260c7...` · `SHA-256`: `e9a284015ea76a99...` (**3/3 + Python Tam**) |
| **`W1` Sürekli `8` Üçlü Kelebek** (`dim = 4096`, `25,000` zincirli geçiş) | **`906.69 ms`** (**`99.31 J`**, `3.97 mJ/pass`) | `5,737.56 ms` (`331.15 J`, `13.25 mJ/pass`) | `5,509.07 ms` (`307.61 J`, `12.30 mJ/pass`) | `BLAKE3`: `8211a656f4e2e71d...` · `SHA-256`: `572ddcff86c5ac60...` (**3/3 Tam**) |
| **`W2` `Int8 × Ternary GEMM`** (`n = 512`, `160` geçiş, `1.05 MB`) | **`360.31 ms`** (**`37.65 J`**, **`0.235 J/GEMM`**) | `2,822.83 ms` (`224.79 J`, `1.405 J/GEMM`) | `3,092.31 ms` (`105.98 J`, `0.662 J/GEMM`) | `BLAKE3`: `b65079d3e187634f...` · `SHA-256`: `97727dd81e7eefdd...` (**3/3 Tam**) |
| **`W3` Karolu `Int8 × Ternary GEMM`** (`512 × 4096 × 4096` karo, `2` geçiş, `8.39 MB`) | **`391.41 ms`** (**`37.33 J`**, **`18.66 J/tile`**) | `2,129.22 ms` (`130.59 J`, `65.30 J/tile`) | `2,478.74 ms` (`109.73 J`, `54.86 J/tile`) | `BLAKE3`: `b607557df922a974...` · `SHA-256`: `f15262d9b22491bf...` (**3/3 Tam**) |
| **`W4` `64` Belirteçli Mill-Core Çözme** (`d = 512`, `vocab = 4096`, `120` akış = `7,680` tok) | `8,981.39 ms` (`922.39 J`, `120.1 mJ/tok`) | `5,761.30 ms` (`363.51 J`, `47.3 mJ/tok`) | **`5,167.70 ms`** (**`209.30 J`**, **`27.3 mJ/tok`**) | `BLAKE3`: `18db1da15ca03b7f...` · `SHA-256`: `de87a83f8651ec3a...` (**3/3 Tam**, belirteçler `[8,7,7,0,0,9,8,12...]`) |

İki ampirik sonuç hemen öne çıkmaktadır (`Figure 2`):

1. **Gerçek 3 üreticili `3-of-4` ($f = 1$) ve `3-of-5` ($f = 2$) yeter sayı kapanışı (`10,000 / 10,000` deneme):** `Apple`, `AMD` ve `Intel` beş iş yükünün tamamında bağımsız olarak özdeş `256` bitlik özetler ürettiğinden (ve `W1` bağımsız bir saf Python referansıyla hat-hat eşleştiğinden: `[497, 2661, -3975, 12552, -44752, -1273, -17272, 71496]`), bu üç canlı fiziksel üretici özetini doğrudan `resolve_bft_quorum_4` (`3` canlı üretici + `1` Bizans hatası) ve `resolve_bft_quorum_5` (`3` canlı üretici + `2` eşzamanlı işbirlikçi veya bağımsız Bizans hatası) içine beslemek rastgele yuva permütasyonlarının **`10,000 / 10,000`'ini (`%100.0`)** onarırken `2-of-4` bölünmelerinin ve `2-of-5` üç hatalı ihlallerin `%100`'ünü reddeder.
2. **Tepe `TOPS` ölçütünün iş yükü biçimleri genelinde başarısız olduğunun canlı kanıtı:** `Apple M3 Ultra`, `SIMD` vektörleştirmeye uygun `GEMM` ve `4096` genişliğinde kelebek iş yüklerine (`W1`-`W3`) **`5.4×` ila `7.8×` duvar saati hızı** ve **`3.3×` ila `6.0×` daha düşük `reported_j`** (`W2`'de `1.405 J` karşısında `0.235 J`) ile egemen olur. Ancak `W4` üzerinde - `64` bitlik kesen tamsayı bölmesinin darboğaz oluşturduğu kesinlikle tek çekirdekli seri özbağlanımlı bir döngü - yüksek artırımlı `x86_64` çekirdekleri (**`209.30 J`** ile `Intel Core i9-13900H` ve **`363.51 J`** ile `AMD Ryzen AI Max+ 395`), `M3 Ultra`'yı (`922.39 J`; burada tek bir skaler iş parçacığı için `32` çekirdekli `256 GB` `UMA` paketini uyanık tutmak `~102.7 W` yonga gücü yakar) **`4.41×` ve `2.54×` daha düşük `reported_j`** ile yener. Asla Tepe `TOPS` değil, yalnızca iş yüküne göre dizinlenmiş canlı `reported_j` / `measured_j` tabloları hem `W3` hem de `W4`'ü gerçek enerji minimumuna yönlendirir.

![Şekil 2: Canlı Üç Üreticili Donanım Bit-Özdeşliği Makbuzları ve H0-H4 Hata Enjeksiyon Kıyaslamaları](/figures/computational-raid/live-cross-vendor-quorum-and-falsifiers.svg)

---

<div id="5-falsifiable-evaluation-h0h4-and-negative-control-10000-trials-each" class="anchor-alias" aria-hidden="true"></div>

## 5. Yanlışlanabilir Değerlendirme: `H0`-`H4` ve Negatif Kontrol (Her Biri `10,000` Deneme)

`scripts/liquid-raid/run_computational_raid_experiments.py` içindeki her hipotez (`master_seed = 20261203`, şema başına `10,000` deneme, `--verify-replay` aracılığıyla deterministik yeniden oynatma doğrulamalı) somut bir nicel eşiği sınar:

<div id="51-h0-escalating-mirror-compare-3---escalate-5-vs-always-5" class="anchor-alias" aria-hidden="true"></div>

### 5.1 `H0` Kademeli Ayna (`Compare-3 -> Escalate-5` vs. `Always-5`)

`5` üreticili bir havuzda $f = 2$ Bizans tehdit modeli altında başlangıçta yalnızca `2` kopya çalıştırmak işbirliğine karşı güvensizdir çünkü iki işbirlikçi Bizans düğümü sahte bir özet üzerinde anlaşabilir. **`3` bağımsız üretici düğümü (`Compare-3`)** çalıştırmak güvercin yuvası aritmetiğiyle bu açığı kapatır: `5` düğümlü havuzda en fazla $f = 2$ düğüm hatalıysa, oybirliğine varan herhangi `3` düğüm en az $3 - 2 = 1$ dürüst düğüm içerir; bu da `3` yönlü oybirliğini yanlış kabul olmaksızın tam kılar. Yalnızca Aşama 1 uyuşmazlık gözlemlediğinde eşgüdümcü `resolve_bft_quorum_5` yürütmek üzere `4` ve `5` numaralı düğümleri uyandırır (`/data/liquid-raid/h0-escalating-mirror.json`):

- **Nominal `SDC` ($p_{\text{fault}} = 10^{-3}$):** `26 / 10,000` denemede yükselir (`5.000×` türdeş enerjiye karşı `3.0052×` = **`%39.90` azalma**, `>= %35` eşiğini aşar; ve en düşük joule'lü `3` filo konağı önce sıralandığında **`%72.89` `reported_j` azalması** [`4.413 J` karşısında `1.196 J`]), **`0 / 10,000` algılanmayan hata** ile.
- **Düşmanca `%5` işbirlikçi `f = 2` Bizans saldırıları + $10^{-2}$ rastgele hatalar:** `765 / 10,000` denemede yükselir, hala **`0 / 10,000` algılanmayan hata** ile **`%36.94` türdeş** ve **`%67.49` heterojen** enerji tasarrufu sağlar. ($f = 1$ işbirliksiz havuzlarda `Compare-2 -> Escalate-3`, `2.0022` kopya kullanır = `4`'lü `BFT`'nin **`%49.95` altı** ve `Always-3`'ün `%33.26` altı.)

<div id="52-h1-coded-parity-mds-coded-integerternary-gemm-over-mathbbf_261-1" class="anchor-alias" aria-hidden="true"></div>

### 5.2 `H1` Kodlu Eşlik ($\mathbb{F}_{2^{61}-1}$ Üzerinde `MDS` Kodlu Tamsayı/Üçlü `GEMM`)

`int8` etkinleştirmeleri $A$'yı $K$ satır bloğuna bölmek ve $N = K + 2f$ işçi ($f = 2$) boyunca $\tilde{A}_s = \sum_{m=0}^{K-1} A_m x_s^m \pmod{2^{61}-1}$ polinom parçalarını değerlendirmek, her işçinin bir `GEMM`'in `1 / K`'sını hesaplamasını sağlar. Dönüşte taze bir rastgele sütun izdüşümü $r \in \mathbb{F}_{2^{61}-1}^{n}$, matris sendromlarını Berlekamp-Welch hata konumlandırması (`berlekamp_welch_locate_2_errors`) ve ardından tam Lagrange enterpolasyonu ile çözülen 1D bir Reed-Solomon kod sözcüğüne çökertir (`/data/liquid-raid/h1-coded-matmul-mds.json`):

- **`K = 4, N = 8` ($f = 2$ Bizans veya $2f = 4$ geciken):** **`2.0020×`** tek-`GEMM` işlemi harcar = **`5`'li ayna enerjisinin `0.4004×`'ü** (`%59.96` tasarruf, `<= 0.5×` eşiği geçildi), **`10,000 / 10,000`** bilinmeyen konumlu Bizans ve `4` parçalı silme denemesinde (`0` algılanmayan bozulma) tam işaretli tamsayıları kurtarır.
- **`K = 8, N = 12` ($f = 2$ Bizans veya $2f = 4$ geciken):** **`1.5029×`** tek-`GEMM` işlemi harcar = **`5`'li ayna enerjisinin `0.3006×`'sı** (`%69.94` tasarruf), yine **`10,000 / 10,000`** bit-tam kurtarma (`0` algılanmayan bozulma) sağlar.

<div id="53-h2-verify-first-secret-seed-freivalds-vs-forged-huangabraham-abft" class="anchor-alias" aria-hidden="true"></div>

### 5.3 `H2` Önce-Doğrula (`Gizli Tohumlu Freivalds` vs. Sahtelenmiş `Huang-Abraham ABFT`)

Klasik Huang-Abraham `ABFT` [15], **sabit, herkesçe bilinen bir ağırlık vektörü** $\mathbf{1} = (1, \dots, 1)^T$ kullanarak satır ve sütun toplamlarını denetler. `10,000` hasmane deneme boyunca (`/data/liquid-raid/h2-freivalds-verify-first.json`), bir saldırgan $\mathbf{1}$'in hem sağ hem de sol sıfır uzaylarında yatan dengeli $2 \times 2$ dama tahtası bozulmaları ($\Delta_{i_1,j_1} = +\delta, \Delta_{i_1,j_2} = -\delta, \Delta_{i_2,j_1} = -\delta, \Delta_{i_2,j_2} = +\delta$) enjekte eder:

- **Sabit vektörlü Huang-Abraham `ABFT`:** **`10,000 / 10,000` (`%100.0`) yanlış kabule** uğrar - bozulmuş her matris hem satır-toplamı hem de sütun-toplamı değişmezlerini sessizce geçer.
- **Taahhüt sonrası gizli tohumlu Freivalds ($2f + 1 = 5$ denetim $\pmod{2^{61}-1}$):** $r^{(1)}, \dots, r^{(5)}$ değerleri işçi $C'$'yi taahhüt ettikten *sonra* bir CSPRNG'den çekildiği için saldırganın sağlamlık olasılığı en fazla $(2^{61}-1)^{-5} = 1.53 \times 10^{-92}$ olur. Gizli tohumlu Freivalds, $n = 4096$ için tek çalıştırma enerjisinin **`1.0057×`** düzeyinde (`M3 Ultra` üzerinde `18.663 J`'ye karşı `18.768 J`, **`Always-5`'in `%79.89` altında**) ve $n = 512$'de **`1.0313×`** düzeyinde (`<< 1.2×` eşiği) sahtelenmiş matrislerin **`10,000 / 10,000`'ini (`%100.0`)** yakalar (`0` yanlış kabul).

<div id="54-h3-capability-sized-lp-striping-vs-equal-split-and-mac-ssi-grounding" class="anchor-alias" aria-hidden="true"></div>

### 5.4 `H3` Yetenek-Boyutlu `LP` Şeritlemesi vs. Eşit Bölme ve `mac-ssi` Temellendirmesi

Ölçülen filo `W3` hızları boyunca yetenek `LP`'sini çözmek (`Apple M3 Ultra` yerel `UltraFusion` konağı `5.110 tiles/s`, `18.663 J/tile`; `10 GB/s` `TB5` üzerinden `Apple M5 Max` `3.450 tiles/s`, `0.42 J` `TB5` taşıma enerjisi dahil `21.820 J/tile`; `30 Gbps` `USB4` üzerinden `AMD Ryzen AI Max+ 395` `0.939 tiles/s`, `0.95 J` taşıma enerjisi dahil `66.247 J/tile`; `/data/liquid-raid/h3-lp-capability-striping.json`) Eşitsizlik 3'ün her iki yarısını da gösterir:

1. **Gevşek teslim süresi ($W = 100$ karo, $D = 25.0\text{ s} \ge 19.57\text{ s}$):** `LP`, **`M3 Ultra`'ya `%100.0` ve uzak düğümlere `%0.0`** atar (`1,866.3 J`); `Super-120B-Q3` (`~66 GB`) zaten tek bir `256 GB` Studio'nun `~238 GB` Metal çalışma kümesine sığdığında `mac-ssi` `ssi serve` hızının neden **`40 tok/s`'den (`1`-düğümlü `M3 Ultra`)** **`22 tok/s`'ye (`3`-düğümlü `ggml-rpc`)** düştüğünü nicel olarak açıklar.
2. **Sıkı teslim süresi ($W = 100$ karo, $D = 14.0\text{ s} < 19.57\text{ s}$):** Tek düğümlü yürütme $D$'yi karşılayamaz. Saf `Equal-Split` (her biri `33.33` karo) en yavaş düğümün arkasında takılır (`35.49 s` tamamlanma süresi = **`2.818 tiles/s`**, `14.0 s` `SLA`'yı kaçırır!) ve `3,557.7 J` yakar. Yetenek `LP`'si `M3 Ultra`'ya `71.54` karo, `M5 Max`'e (`TB5`) `28.46` karo ve `USB4` düğümüne `0.0` karo atayarak $D = 14.0\text{ s}$'yi tam olarak karşılar (**`7.143 tiles/s` = eşit bölme alt sınırından `2.535×` daha hızlı**) ve bunu **`1,956.1 J` (`%45.02` enerji azaltımı**, ayrıca `10,000` rastgele sıkı teslim süresi genelinde `> %15` eşiğinin çok üzerinde **`%44.83` ortalama tasarruf**) ile başarır.

<div id="55-h4-15-single-chip-swap-shield-and-10000-trial-branchy-negative-control" class="anchor-alias" aria-hidden="true"></div>

### 5.5 `H4` `1.5×` Tek Yonga Değişim Kalkanı ve `10,000` Denemelik Dallanmalı Negatif Kontrol

- **`H4` (`1 + 0.5/N` Filo Pertürbasyon Kalkanı, `/data/liquid-raid/h4-chip-swap-shield.json`):** `1` düğümü `1.5×` nesilsel hızlanmaya veya `1/1.5×` (`0.667×`) kısma/arz ikamesine tabi tutmak tek yongalı bir mimariyi ($N = 1$) **`+%50.00` / `-%33.33`** (`>= %30` salınım) sallar. $N$ düğümlü yetenek-şeritli bir Sıvı RAID havuzunda filo kapasitesi $1 + (\alpha - 1)/N$ yasasına uyar: **$N = 3$'te `+%16.67` / `-%11.11`** ve **$N = 5$'te `+%10.00` / `-%6.67`**, **`10,000 / 10,000` (`%100.0`) altın `BLAKE3` özet değişmezliği** ile. `Apple M6`'nın `M5` üzerindeki öngörülen `~%10-%12` `1T` ve `~%21-%27` `MT` artışı bile `5` düğümlü bir havuzu yalnızca `+%4.2-%5.4` kaydırarak tek üretici yükseltme fidyesini etkisizleştirir.
- **Negatif Kontrol (`Dallanmalı Çekirdek Eşlik Dışlaması`):** `10,000` doğrusal olmayan dallanmalı çekirdeği (`json_wai2_strict_parser`, `sel4_capdl_commit_gate`, `bpe_branch_tokenizer`, `rup_lrat_clause_checker`, `conditional_cinder_rollback`) sınarken, politika derleyicisinin 4. adımı **`10,000 / 10,000` (`%100.0`) üzerinde `parity_eligible = false`** ayarlar (`0` yanlış yönlendirme); oysa parçalı dallanan işleçlere doğrusal eşliği $g(x_1 + x_2) \stackrel{?}{=} g(x_1) + g(x_2)$ zorlamak cebirsel denetimlerin **`10,000 / 10,000`'inde (`%100.0`)** başarısız olur.
- **Temiz Oda Belirtim Ayrımsal Denetimi ve Patlamalı Telemetri Örtüşme Sondası:** Bölüm 5'i iki yapısal yanlışlama sondasıyla genişletmek, çalışma zamanı oylamasının neyi yakaladığını ve neyi yakalayamadığını doğrular: (1) Knight ve Leveson'dan [28] enjekte edilen belirtim düzeyindeki hatalarla (`3,000` deneme) eşleştirilmiş bağımsız bir Temiz Oda Python/C89 başvuru kahini (`2,000 / 2,000` `Freivalds` + `K=4,N=8` `LCC` eşleşmesi), çalışma zamanı `N=3` oylamasının paylaşılan-belirtim ortak-kip hatalarının (örneğin bir-eksik sınırları veya sessiz `i32` kıstırmaları) **`3,000 / 3,000`'ini (`%100`)** kaçırdığını, buna karşın `Spec ⊥ Impl` ayrımsal doğrulamasının **`3,000 / 3,000`'ini (`%100`)** yakaladığını kanıtlar ([`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json)); ve (2) patlamalı `2 ms` `120 W` / `18 ms` `15 W` hesaplama kare dalgasının (`255.0 J` gerçek enerji) benzetimi, `10-50 Hz` yoklamanın (`nvidia-smi` tarzı, Yang, Adamek ve Armour [29]; `MLPerf Power` [30]; `Hawkeye` [31]; `Gupta et al.` [32]; `Schöne et al.` [33]) **`%370.59`'a** varan örtüşme (aliasing) hatasına uğradığını, tümleşik `reported_j` biriktiricilerinin **`%0.0016`** ve `10 kHz` donanım şöntlerinin **`%0.0`** içinde kaldığını kanıtlar ([`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json)).

![Şekil 3: Landauer Çarpanı Şema Seçimi, 7 Adımlı Sıralı Politika Derleyicisi ve TOPS Sonrası Tedarik Ölçütü](/figures/computational-raid/landauer-policy-compiler-and-procurement.svg)

---

<div id="6-post-tops-hardware-procurement-rubric-and-2026-frontier-landscape" class="anchor-alias" aria-hidden="true"></div>

## 6. TOPS Sonrası Donanım Tedarik Ölçütü ve 2026 Öncü Görünümü

<div id="61-replacing-peak-tops-with-a-five-axis-procurement-rubric" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Tepe `TOPS`'u Beş Eksenli Bir Tedarik Ölçütüyle Değiştirme

Tepe `TOPS`, bellek yerleşikliğini, ara bağlantı uçurumlarını, doğrulama maliyetini ve boşta paket gücünü dışarıda bırakır. Hesaplamalı RAID, Tepe `TOPS`'u beş ölçülebilir tedarik koordinatıyla değiştirir (`Figure 3`):

1. **Görev Başına Doğrulanmış Joule (İş Yükü Sınıfına Göre $J_{\text{verified}}$):** Hem yoğun karolar (`W3`) hem de seri kontrol (`W4`) üzerinde Freivalds/MDS/yeter sayı doğrulaması dahil `measured_j` veya `reported_j` ölçün.
2. **Kullanılabilir Hızlandırıcı Çalışma Kümesi Doları (`$ / Working-Set GB`):** `mac-ssi`'nin `plan_shards` işlevinin donanımda kanıtladığı gibi, macOS Metal kullanılabilir GPU arabellek çalışma kümelerini fiziksel `RAM` eksi `KV` ve geçici alan payının `%75-%93`'ü ile sınırlar. Tedarik, ham etiket `RAM`'ini değil **kullanılabilir `OOM`-suz çalışma kümesi gigabaytlarını** fiyatlandırmalı ve kesin aritmetiği uygulamalıdır: **`512 GB` belleğe sahip bir `Apple M5 Ultra` Mac Studio (`$22,299`, `Şirket Bildirimi`)**, **`8` adet `64 GB` `M5 Pro` Mac mini'nin ham belleğine eşittir (`8 × 64 GB = 512 GB`; oysa `5 × 64 GB = 320 GB`, `512 GB` değildir)** ve `350B-450B` bir model tek bir `512 GB` `UltraFusion` paketine sığdığında `7` harici `TB5` `250×` bant genişliği uçurumundan kaçınır!
3. **Paket-Doku Bant Genişliği Oranı ve Taşıma Enerjisi ($B_{\text{pkg}} / B_{\text{link}}, e_{\text{move}}$):** `2.5 TB/s` paket içi `UltraFusion` ile `10 GB/s` doğrudan `TB5` (`RDMA` için `hop_limit = 1`, sıfır dağıtıcı) ve **`SC26` `Marvell` / `Penguin Solutions` `16 TB` fotonik `CXL` bellek havuzu** (`Şirket Bildirimi`) gibi raf ölçekli optik bellek havuzlarını karşılaştırın.
4. **Köksüz Telemetri ve Tam-Halka Tamsayı İş Çıkarma Hızı:** Kayan nokta `FMA` birleşmezliğinden arınmış hızlı `int8`/`int32`/`int64` hatlarının yanında erişilebilir `IOReport`, `RAPL` veya `INA238` hatları şart koşun.
5. **Üreticiler Arası Hata Bağımsızlığı (`>= 3` Ayrı Silikon Üreticisi):** Bir `RAID 1` veya `RAID 5` yeter sayısının tüm yuvalarını asla tek bir dökümhaneden, mikro mimariden veya derleyici arka ucundan doldurmayın.

<div id="62-situating-computational-raid-against-20242026-research-and-silicon-milestones" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Hesaplamalı RAID'i 2024-2026 Araştırma ve Silikon Kilometre Taşları Karşısında Konumlandırma

| 2024-2026 Kıyaslama / Sistem | Birincil metrik ve açıklama sınıfı | Hesaplamalı RAID ile yapısal ilişki |
| :--- | :--- | :--- |
| **`Taalas HC1` (`AMD` `$2.9B` satın alımı, 17 Kas. 2026)** [18] | `53B` transistör, `815 mm²` retikül, maske-`ROM` `3/6-bit` ağırlıklar, `2.5 kW/sunucu` (`Şirket Bildirimi`; gayri resmi `200 W/yonga` rakamları **doğrulanmamış** kalmaktadır) | Sıfır getirmeli uzmanlaşmanın fiziksel sınırını kanıtlar (`~17,000 tok/s`), ancak **tüm akışkanlığı** feda eder (herhangi bir ağırlık düzenlemesi yeni plaka maskeleri gerektirir); Sıvı Mill Core + `RAID` genel amaçlı sahip olunan silikonda çalışma zamanı uzmanlaşmasını yakalar |
| **`HeteroMosaic`** (`UIUC-ChenLab`, `MICRO 2026`) [19] | Heterojen hızlandırıcı mozaiklerinin mimari üst sınır modellemesi (`Literatür / Bildirilen`) | Benzetimde kuramsal heterojen çizelgeleme tavanlarını kurar; Hesaplamalı RAID canlı fiziksel `H_proc = 0` üreticiler arası özetleri, `TB5`/`USB4` taşıma cezalarını ve Bizans kurtarmayı ekler |
| **`EPFL uBFT`** (`ASPLOS 2023`) [20] ve **`Chop Chop`** (`OSDI 2024`) [21] | `uBFT`: **`~10 µs`** `RDMA` kuyruk gecikmeli BFT durum-makinesi çoğaltması; `Chop Chop`: **`3.6 s`** yığın gecikmesinde **`43.6M msg/s`** BFT sıralaması (`Literatür / Bildirilen`) | Karşıt gecikme-vs-iş-çıkarma kutuplarında **uzlaşı/ileti-sıralamayı** çözer, ancak hala kopyaların durum geçişlerini `2f + 1` kez yürütmesini gerektirir; `RAID 5` (`MDS`) ve `Scrub` (`Freivalds`) *hesaplama yürütmesini* `5×`'ten `1.006×-1.503×` düzeyine indirir |
| **`Contagion`** (`DISC 2019`) [22] | Deterministik küresel kilitler olmadan **`O(log N)`** ileti örneğinde lidersiz olasılıksal Bizans anlaşması (`Literatür / Bildirilen`) | `Compare-3 -> 5` makbuz dedikodusunu eşgüdümcü darboğazları olmaksızın büyük eş havuzlarına ölçeklerken `CALM` yarı-kafes yayılımını tamamlar |
| **`ParaVerser`** (`2025`) [23] ve **`MEEK`** (`DAC 2025`) [24] | Silikon `SDC`'sine karşı çok çekirdekli/heterojen çekirdek düzeyinde yürütme denetimi (`MEEK`) ve paralel çeşitli doğrulama (`ParaVerser`) (`Literatür / Bildirilen`) | Yonga içi `SDC`'yi yerel denetleyici çekirdekler aracılığıyla yakalar; Hesaplamalı RAID denetimi bağımsız yonga üreticilerine (`Apple + AMD + Intel`) ve cebirsel `GF(2^{61}-1)` kodlarına yükseltir |
| **`CENTAUR`** (`IEEE A-SSCC 2025`) [25] ve **`Occamy`** (`ETH Zürich`, `2024-2025`) [26] | `CENTAUR`: **`38.5 TFLOPS/W`** karma duyarlıklı `CIM` makrosu; `Occamy`: çift yongacıklı **`432` `RV32G` çekirdeği** + `HBM2e` (`Literatür / Bildirilen`) | Yeni nesil ultra düşük $\Lambda_s$ hesaplama yongacıkları ve açık `RISC-V` çok çekirdeklileri `.liq` sözleşmelerini yeniden yazmadan doğrudan Hesaplamalı RAID politika derleyicisinin Adım 5 ve Adım 7'sine yerleşir |

---

<div id="7-pre-registered-falsifiers-craid-f0craid-f6-and-reproducible-manifest" class="anchor-alias" aria-hidden="true"></div>

## 7. Ön Kayıtlı Yanlışlayıcılar (`CRAID-F0`-`CRAID-F6`) ve Yeniden Üretilebilir Bildirim

`/data/liquid-raid/` altındaki `7` ön kayıtlı yanlışlayıcı ve `11` içerik-adresli JSON yapıtının tamamı `python3 scripts/liquid-raid/run_computational_raid_experiments.py --verify-replay` aracılığıyla bit-özdeş olarak yeniden üretilir (`REPLAY_OK: 11/11`, bildirim `sha256: b2d976cf9ce3a85f4e3456f76c1e3efc95311bbb6e9b22ebae5bde828e713041`):

| Yanlışlayıcı Kimliği | Hipotez ve Somut Çürütme Eşiği | Ölçülen Sonuç (`10,000` Deneme / Canlı Donanım) | Karar |
| :--- | :--- | :--- | :--- |
| **`CRAID-F0`** | `Apple ARM64`, `AMD Zen 5` ve `Intel x86_64` üzerinde canlı `W1`-`W4` yürütmesi `0` bit (`SHA-256` ve `BLAKE3`) eşleşmeli ve `10,000 / 10,000` `3-of-4` ile `3-of-5` canlı-özet yeter sayılarını onarmalıdır | `3` üretici + Python başvurusunda `5 / 5` canlı iş yükü bit-tam; `10,000 / 10,000` `BFT` onarımı; `IOReport` ve `RAPL` `reported_j` yakalandı | `PASS` |
| **`CRAID-F1`** | `H0` `Compare-3 -> Escalate-5`, $f \le 2$ işbirliği altında `0 / 10,000` algılanmayan hatayla `Always-5` enerjisini `>= %35` azaltmalıdır | **`%39.90` türdeş** ve **`%72.89` joule-sıralı** azalma ($p = 10^{-3}$); `%5` etkin işbirliği altında `%36.94`; `0 / 10,000` kaçırılan | `PASS` |
| **`CRAID-F2`** | `H1` `MDS` kodlu `GEMM` ($K=4,N=8$ ve $K=8,N=12$) `0 / 10,000` kaçırılan bozulmayla `5`'li ayna enerjisinin `<= 0.5×` düzeyinde çalışmalıdır | `5`'li aynanın **`0.4004×`** ($K=4,N=8$) ve **`0.3006×`** ($K=8,N=12$) düzeyi; **`0 / 10,000`** Bizans veya `4` silme başarısızlığı | `PASS` |
| **`CRAID-F3`** | `H2` sıfır-uzayda sahtelenmiş matrisler sabit vektörlü `ABFT`'yi aldatırken `2f+1` gizli tohumlu Freivalds `< 1.2×` enerjide `10,000 / 10,000` yakalamalıdır | Sabit `ABFT`: **`10,000 / 10,000` yanlış kabul (`%100`)**; Gizli Freivalds: **`1.0057×`** ($n=4096$) / **`1.0313×`** ($n=512$) düzeyinde **`10,000 / 10,000` yakalandı** | `PASS` |
| **`CRAID-F4`** | `H3` yetenek `LP`'si gevşek $D$ altında `0` uzak şerit atamalı ve sıkı $D$ altında eşit bölmeyi `> %15` enerji + daha yüksek iş çıkarma ile geçmelidir | Gevşek $D$ altında `%0` uzak (`mac-ssi` `40 -> 22 tok/s` tanısı); eşit bölmeye göre **`%45.02` enerji kesintisi** (`10k`-tarama ortalaması `%44.83`) ve **`2.535×` iş çıkarma** | `PASS` |
| **`CRAID-F5`** | `H4` `1.5×` / `0.667×` yonga değişimi $N=1$'i `>= %30` sallarken $N=3, 5$'i `%100` özet değişmezliğiyle $1 + (\alpha - 1)/N$ sınırında tutmalıdır | $N=1$: `+%50.0 / -%33.3`; $N=3$: **`+%16.67 / -%11.11`**; $N=5$: **`+%10.00 / -%6.67`**; **`10,000 / 10,000` tam `BLAKE3`** | `PASS` |
| **`CRAID-F6`** | Negatif Kontrol: `7` adımlı derleyici `10,000 / 10,000` dallanmalı ayrıştırıcı/taahhüt çekirdeğini `parity_eligible = false` yoluna yönlendirmelidir | **`0 / 10,000` yanlış yönlendirme** (`%100` `parity_eligible = false`); zorlanmış doğrusal eşlik `10,000 / 10,000` cebirsel denetimde başarısız oldu | `PASS` |

| Yapıt Yolu (`/data/liquid-raid/`) | Boyut (`B`) | `SHA-256` Öneki | Bilimsel ve Donanım İçeriği |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-raid/live-cross-vendor-digests.json`](/data/liquid-raid/live-cross-vendor-digests.json) | `16,285` | `25f9f065b9b77afc...` | Canlı `SSH` donanım makbuzları (`Apple M3 Ultra`, `AMD Ryzen AI Max+ 395`, `Intel Core i9-13900H`), `IOReport`/`RAPL` `reported_j`, `10,000` denemelik `3-of-4` ve `3-of-5` canlı-özet yeter sayıları |
| [`/data/liquid-raid/h0-escalating-mirror.json`](/data/liquid-raid/h0-escalating-mirror.json) | `2,469` | `f3218a9a963ad503...` | `H0` `Compare-3 -> Escalate-5` vs. `Always-5` (`%39.90` türdeş / `%72.89` heterojen tasarruf, `0 / 10,000` kaçırılan) |
| [`/data/liquid-raid/h1-coded-matmul-mds.json`](/data/liquid-raid/h1-coded-matmul-mds.json) | `1,633` | `a32a8c9c6f12880b...` | $\mathbb{F}_{2^{61}-1}$ üzerinde `H1` Reed-Solomon `MDS` kodlu `GEMM` (`5`'linin `0.3006×` ve `0.4004×` düzeyi, Berlekamp-Welch `10,000 / 10,000`) |
| [`/data/liquid-raid/h2-freivalds-verify-first.json`](/data/liquid-raid/h2-freivalds-verify-first.json) | `1,074` | `757719cf0f02eb46...` | `H2` `10,000` sıfır-uzayda sahtelenmiş matris (`%100` sabit `ABFT` başarısızlığı vs. `1.0057×`'te `%100` gizli tohumlu Freivalds yakalaması) |
| [`/data/liquid-raid/h3-lp-capability-striping.json`](/data/liquid-raid/h3-lp-capability-striping.json) | `2,946` | `57c59402349ee3cf...` | `H3` yetenek `LP` çözücüsü, `TB5`/`USB4` taşıma enerjisi, `mac-ssi` `40 -> 22 tok/s` tanısı, `10,000` sıkı teslim süresi denemesi |
| [`/data/liquid-raid/h4-chip-swap-shield.json`](/data/liquid-raid/h4-chip-swap-shield.json) | `1,932` | `c84507a1f1d33120...` | $N = 1, 3, 5$ boyunca `H4` `1.5×` ve `1/1.5×` tek yonga pertürbasyon taraması (`%100` altın özet değişmezliği) |
| [`/data/liquid-raid/policy-compiler-and-landauer.json`](/data/liquid-raid/policy-compiler-and-landauer.json) | `3,214` | `48dc7747ca9b1227...` | `300 K` Landauer çarpanları $\Lambda_s$, `3` geçiş eşitsizliği, `7` adımlı derleyici ve `10,000` denemelik dallanmalı Negatif Kontrol |
| [`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json) | - | Bildirimde kayıtlı | `2,000` denemelik Temiz Oda kahin denetimi + `3,000` denemelik Knight & Leveson ortak-kip `Spec ⊥ Impl` kanıtı |
| [`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json) | - | Bildirimde kayıtlı | `2 ms` `120 W` / `18 ms` `15 W` örtüşme (`%370.59` kaba yoklama vs. `%0.0016` tümleşik sayaç) |
| [`/data/liquid-raid/falsifier-report-craid.json`](/data/liquid-raid/falsifier-report-craid.json) | `3,189` | `881454e59bdf442f...` | `CRAID-F0`-`CRAID-F6` ana doğrulama karar defteri (`7 / 7 PASS`) |
| [`/data/liquid-raid/manifest.json`](/data/liquid-raid/manifest.json) | - | `b2d976cf9ce3a85f...` | Tüm `10` veri yapıtı boyunca içerik-adresli `SHA-256` ve `BLAKE3` bildirimi |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Kaynakça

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
  <li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183-191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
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
