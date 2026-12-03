---
title: "Prototip İdeal Dil: Türetilmiş Bir Formül ve Çok Stratejili Araştırma Planı"
deck: "Yapı sayımını sonlandırarak candidate L*_phi çekirdeğini ilk ilkelerden türetmek: sekiz hesaplama tabanı, yirmi bir deterministik doğrulama stratejisi, on iki yanlışlayıcı ve 12,117 dil genelinde yeniden oynatılabilir bir (U, O, R) fark cetveli üzerinden Felleisen-bağımsız ilkeller üzerinde taban parametreli bir Landauer en küçüklemesi."
lang: "tr"
source: "ideal-language-derivation"
complete: true
---

<div id="the-prototypical-ideal-language-a-derived-formula-and-multi-strategy-research-plan" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="Tanımlanan kısaltmalar ve simgeler">
  <li>ABI: Uygulama ikili arayüzü (Application Binary Interface)</li>
  <li>ADC: Analogdan sayısala dönüştürücü (Analog-to-Digital Converter)</li>
  <li>ADT: Cebirsel veri türü (Algebraic Data Type)</li>
  <li>AGX: Otonom makineler için grafik ve hesaplama modülü</li>
  <li>AI: Yapay zeka (Artificial Intelligence)</li>
  <li>AIEE: Amerikan Elektrik Mühendisleri Enstitüsü</li>
  <li>AMS: Amerikan Matematik Derneği (American Mathematical Society)</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AOT: Önceden derleme (Ahead-Of-Time)</li>
  <li>API: Uygulama programlama arayüzü (Application Programming Interface)</li>
  <li>APU: Hızlandırılmış işlem birimi (Accelerated Processing Unit)</li>
  <li>ARM64: 64 bit Arm mimarisi</li>
  <li>ASE: Otomatik yazılım mühendisliği (Automated Software Engineering)</li>
  <li>AST: Soyut sözdizimi ağacı (Abstract Syntax Tree)</li>
  <li>AWK: Aho, Weinberger ve Kernighan metin işleme dili</li>
  <li>BEAM: Bogdan'ın Erlang soyut makinesi</li>
  <li>BPF: Berkeley paket süzgeci (Berkeley Packet Filter)</li>
  <li>BSS: Blum-Shub-Smale gerçel sayı makine modeli</li>
  <li>BTF: BPF tür biçimi (BPF Type Format)</li>
  <li>CACM: Communications of the ACM</li>
  <li>CAS: İçerik adresli depolama (Content-Addressed Storage)</li>
  <li>CBF: Denetim engel fonksiyonu (Control Barrier Function)</li>
  <li>CCC: Kartezyen kapalı kategori (Cartesian Closed Category)</li>
  <li>CGO: Kod Üretimi ve Eniyileme Sempozyumu (Code Generation and Optimization Symposium)</li>
  <li>CHERI: Yetenek Donanımıyla Güçlendirilmiş RISC Buyrukları</li>
  <li>CI: Sürekli tümleştirme (Continuous Integration)</li>
  <li>CIM: Eşevreli Ising makinesi (Coherent Ising Machine)</li>
  <li>CLBG: Computer Language Benchmarks Game</li>
  <li>CLR: Ortak dil çalışma zamanı (Common Language Runtime)</li>
  <li>CMOS: Tamamlayıcı metal-oksit-yarıiletken (Complementary Metal-Oxide-Semiconductor)</li>
  <li>CPS: Sürdürüm aktarım biçemi (Continuation-Passing Style)</li>
  <li>CPU: Merkezi işlem birimi (Central Processing Unit)</li>
  <li>CSP: İletişen ardışık süreçler (Communicating Sequential Processes)</li>
  <li>CSS: Calderbank-Shor-Steane kuantum hata düzeltme kodu</li>
  <li>CSV: Virgülle ayrılmış değerler (Comma-Separated Values)</li>
  <li>DAG: Yönlü çevrimsiz çizge (Directed Acyclic Graph)</li>
  <li>DC: Doğru akım (Direct Current)</li>
  <li>DMA: Doğrudan bellek erişimi (Direct Memory Access)</li>
  <li>DOI: Dijital nesne tanımlayıcısı (Digital Object Identifier)</li>
  <li>DRAM: Dinamik rastgele erişimli bellek (Dynamic Random-Access Memory)</li>
  <li>DSL: Alana özgü dil (Domain-Specific Language)</li>
  <li>DSP: Sayısal işaret işlemcisi (Digital Signal Processor)</li>
  <li>EDVAC: Elektronik Ayrık Değişkenli Otomatik Bilgisayar</li>
  <li>ENTCS: Electronic Notes in Theoretical Computer Science</li>
  <li>FFT: Hızlı Fourier dönüşümü (Fast Fourier Transform)</li>
  <li>FIFO: İlk giren ilk çıkar donanım kuyruğu</li>
  <li>FPGA: Alanda programlanabilir kapı dizisi (Field-Programmable Gate Array)</li>
  <li>G0: Ham düğüm türü ayrıntı düzeyi veya sabit zamanlı başvuru basamağı</li>
  <li>G1: Kurallılaştırılmış yapı adı ayrıntı düzeyi</li>
  <li>G2: Kavram sözlüğü ayrıntı düzeyi</li>
  <li>G3: Katman düzeyi ayrıntı düzeyi</li>
  <li>GC: Çöp toplama (Garbage Collection)</li>
  <li>GHC: Glasgow Haskell Derleyicisi (Glasgow Haskell Compiler)</li>
  <li>GPAC: Genel amaçlı analog bilgisayar (General Purpose Analog Computer)</li>
  <li>GPU: Grafik işlem birimi (Graphics Processing Unit)</li>
  <li>HOPL: Programlama Dilleri Tarihi (History of Programming Languages)</li>
  <li>HTML: Hiper Metin İşaretleme Dili (HyperText Markup Language)</li>
  <li>IBM: International Business Machines</li>
  <li>ICALP: Otomatlar, Diller ve Programlama Uluslararası Kolokyumu</li>
  <li>IDL: İdeal türetilmiş dil yanlışlayıcı ailesi</li>
  <li>IEEE: Elektrik ve Elektronik Mühendisleri Enstitüsü</li>
  <li>INA238: Texas Instruments hassas sayısal güç izleyici</li>
  <li>INA3221: Texas Instruments üç kanallı şönt ve veri yolu gerilim izleyici</li>
  <li>IO: Giriş ve çıkış (Input and Output)</li>
  <li>IOReport: Apple Silicon kök yetkisiz enerji telemetrisi alt sistemi</li>
  <li>IQR: Çeyrekler açıklığı (Interquartile Range)</li>
  <li>IR: Ara temsil (Intermediate Representation)</li>
  <li>ISA: Buyruk kümesi mimarisi (Instruction Set Architecture)</li>
  <li>JACM: Journal of the ACM</li>
  <li>JIT: Tam zamanında derleme (Just-In-Time)</li>
  <li>JLAP: Journal of Logic and Algebraic Programming</li>
  <li>JSC: JavaScriptCore sanal makinesi</li>
  <li>JSON: JavaScript Nesne Gösterimi (JavaScript Object Notation)</li>
  <li>JVM: Java sanal makinesi (Java Virtual Machine)</li>
  <li>KL: Kullback-Leibler ıraksaması</li>
  <li>LMCS: Logical Methods in Computer Science</li>
  <li>LLVM: Low Level Virtual Machine derleyici altyapısı</li>
  <li>LSP: Dil sunucusu protokolü (Language Server Protocol)</li>
  <li>LUT: Başvuru tablosu (Lookup Table)</li>
  <li>MDL: En küçük betimleme uzunluğu (Minimum Description Length)</li>
  <li>MLIR: Çok düzeyli ara temsil (Multi-Level Intermediate Representation)</li>
  <li>MLISP: Turing-tam 9 komutluk minimal LISP çekirdeği</li>
  <li>MMIO: Bellek eşlemeli giriş ve çıkış</li>
  <li>MPU: Bellek koruma birimi (Memory Protection Unit)</li>
  <li>MUX: Çoğullayıcı (Multiplexer)</li>
  <li>N64: Evrensel Kodlama Tabanının altmış dört atomluk çekirdeği</li>
  <li>NVIDIA: NVIDIA hızlandırılmış hesaplama donanımı</li>
  <li>ODE: Adi diferansiyel denklem (Ordinary Differential Equation)</li>
  <li>OISC: Tek buyruk kümeli bilgisayar (One-Instruction Set Computer)</li>
  <li>OOPSLA: Nesne Yönelimli Programlama, Sistemler, Diller ve Uygulamalar</li>
  <li>OS: İşletim sistemi (Operating System)</li>
  <li>PHP: PHP Hypertext Preprocessor</li>
  <li>PLDB: Programlama Dilleri Veritabanı (Programming Language Database)</li>
  <li>PLDI: Programlama Dili Tasarımı ve Gerçekleştirimi</li>
  <li>PNAS: Ulusal Bilimler Akademisi Bildirileri (Proceedings of the National Academy of Sciences)</li>
  <li>PR: Çekme isteği (Pull Request)</li>
  <li>QIR: Kuantum ara temsili (Quantum Intermediate Representation)</li>
  <li>RAM: Rastgele erişimli bellek (Random-Access Memory)</li>
  <li>RAPL: Hareketli Ortalama Güç Sınırı (Running Average Power Limit)</li>
  <li>RCE: Reality Code Engine</li>
  <li>RFC: Yorum İsteği (Request for Comments)</li>
  <li>RISC: İndirgenmiş buyruk kümeli bilgisayar</li>
  <li>SC: Yerleşme ve bileşim kural ailesi (Settle-Composition)</li>
  <li>SHA: Güvenli Özet Algoritması (Secure Hash Algorithm)</li>
  <li>SIMD: Tek buyruk, çoklu veri (Single Instruction, Multiple Data)</li>
  <li>SKI: S, K ve I birleştirici hesabı</li>
  <li>SNR: İşaret-gürültü oranı (Signal-to-Noise Ratio)</li>
  <li>SPIR: Standart taşınabilir ara temsil (Standard Portable Intermediate Representation)</li>
  <li>SQL: Yapılandırılmış sorgu dili (Structured Query Language)</li>
  <li>SRAM: Statik rastgele erişimli bellek (Static Random-Access Memory)</li>
  <li>SSA: Statik tekli atama (Static Single Assignment)</li>
  <li>SSH: Güvenli Kabuk (Secure Shell)</li>
  <li>SUBLEQ: Çıkar ve sıfırdan küçük veya eşitse dallan (Subtract and Branch if Less than or Equal to Zero)</li>
  <li>TBS: Üç Cisim Çözümü yanlışlayıcı ailesi</li>
  <li>TI: Texas Instruments</li>
  <li>TOPLAS: Transactions on Programming Languages and Systems</li>
  <li>UCB: Evrensel Kodlama Tabanı (Universal Coding Basis)</li>
  <li>UI: Kullanıcı arayüzü (User Interface)</li>
  <li>URL: Birörnek Kaynak Konumlayıcısı (Uniform Resource Locator)</li>
  <li>VM: Sanal makine (Virtual Machine)</li>
  <li>Wasm: WebAssembly</li>
  <li>WasmGC: WebAssembly çöp toplama eklentisi</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Arşiv baskı sürümleri: <a href="/pdfs/ideal-language-derivation.pdf">HTML'den PDF'e</a> · <a href="/pdfs/latex/ideal-language-derivation.pdf">Dizgili LaTeX PDF</a> (<a href="/pdfs/latex/ideal-language-derivation.tex">.tex kaynağı</a>) · 1. ve 2. Dalga deterministik makbuzları (<code>17/21</code> izlek, <code>26</code> dosya): <a href="/data/lstar/manifest.json">/data/lstar/manifest.json</a> (<code>sha256: d085138572f8b403...</code>)
</p>

> **Temel sonuç: sayım yerine formül.** `131` bir sayım sonucuydu: ölçülen Tree-sitter dilbilgileri genelinde `%8.8` sıklık eşiğini aşan yüzeysel yapı adlarının sayısı (`%25` eşiğinde `45 ± 1`). Hiçbir zaman nihai bir varış noktası değildi. İdeal dil, türettiğimiz bir sabit noktadır: $L^*_\varphi$. Boyutu önceden seçilmez, doğrudan türetimden çıkar. Turing tamlığı, enerji sınırlı, sonlu ve etkileşimli silikona karşı varsayılmak yerine sınanan, $L^*_\varphi$ altındaki tarihsel bir aday tabandır. Ayrık ikili anahtarlama da önvarsayılmaz: bir ilkel yalnızca transistörler çift kararlı anahtarlamayı ucuzlattığı için ayakta kalıyorsa, altlıktan bağımsız bir hesaplama değişmezi değil, transistör çağının bir kalıntısıdır. Her ilkel kabul hakkını iki kez kazanmak zorundadır: bir kez yerel ifade gücüyle, bir kez de joule cinsinden bedeliyle.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Özet

[The Language Constellation](/constellation/) ve kardeş çalışmaların önceki sürümleri, ölçülen Tree-sitter dilbilgilerini `131` sözdizimsel yapı üzerine izdüşürmüş ve bu girdi matrisi üzerinde `64` üreteçli Evrensel Kodlama Tabanı (`UCB` / `N64`) içinde koşullu En Küçük Betimleme Uzunluğu (`MDL`) sıkıştırma özelliklerini kanıtlamıştır. Bu işlem hattının denetlenmesi, **yoğun gözlem** (Tycho Brahe'nin yıldız kataloğu) ile **ilk ilkelerden türetim** (Johannes Kepler'in yörünge denklemi) arasındaki kurucu ayrımı açığa çıkarır: AST düğüm sıklıklarını editoryal bir $\theta$ eşiğiyle süzmek, fiziksel olarak gerçekleştirilebilir bir hesaplama sisteminin ifade etmek zorunda olduğu şeyleri değil, tarihsel dil tasarımcılarının en sık kopyaladığı yapıları sayar (`G1` beyan edilen dilbilgilerinde $\theta \approx 8.8\%$ iken `131` ad; $\theta = 25\%$ iken `45 ± 1`).

Bu makale prototip ideal dili kısıtlı bir Landauer-enerjisi en küçükleme problemi olarak formüle eder:

$$L^*_\varphi = \arg\min_{C \subseteq U} \Lambda(C) \quad \text{subject to} \quad \text{cover}(C) = S,\; \text{Floor}_\varphi(C),\; \forall c \in C : \text{Indep}(c, C),$$

Burada bağımsızlık, ya Felleisen anlamında makro ile ifade edilemezliği $c \notin \text{MacroExp}(C \setminus \{c\})$ ya da sabitlenmiş görevler genelinde bir enerji aşırı-ödeme oranını $\rho_{\text{enc}}(c) > \kappa$ şart koşar. Church-Turing tamlığını bir aksiyom olarak kabul etmek yerine, Bölüm 1 **sekiz aday hesaplama tabanını** $\varphi \in \Phi$ yan yana değerlendirir: Turing/Church/Kleene/Post (`1936`, `~5` türsüz ilkel) ve Gandy mekanizmalarından (`1980`, `~6` ilkel) çalışma tercihimiz olan **Landauer silme muhasebeli sonlu durum + etkileşim tabanına** (`~10-12` açık ilkel), bunun yanında tersinir, sürekli analog (`GPAC`/`BSS`), enerji yüzeyi (`'step'` yanına `'settle'` ekleyen `Hopfield`/`Ising`) ve termodinamik/bellek-içi tabanlara uzanan bu yelpaze, üstten yalnızca fiziksel olmayan bir yanlışlayıcı niteliğindeki hiper-hesaplama (`Copeland 2002`) ile çevrelenmiştir.

Tek bir yöntembilimin sayım yanlılığını gizlice yeniden $L^*_\varphi$ içine sokmasını engellemek amacıyla Bölüm 2, `131` sayısını `census v1` kesim noktası olarak emekliye ayırır; Bölüm 3 kısıtlı Landauer maliyet modelini biçimselleştirir; Bölüm 4 yedi **Cetvel Hazırlık Kapısı** belirler ve Bölüm 5, `Primitive`, `Energy`, `Descriptive` ve `Adversarial` kümelerine ayrılmış **yirmi bir stratejili deterministik araştırma planını (`S1`-`S21`)** kayda geçirir. Bölüm 6, içerik adresli ve bit-tekrarlanabilir `26` yapıt (`sha256: d0851385...`) genelinde **1. ve 2. Dalga deterministik yürütmesini (`17 / 21` izlek: `S1`-`S6`, `S8`-`S11`, `S14`-`S17`, `S19`-`S21`)** raporlar: **sayım dışı `6 / 6` `Primitive` izleğinin tamamı** (`S1`, `S5` `CCC`/işleyiciler, `S6` iki parçalı Rissanen `MDL`, `S8` doğrusal mantık/Curry-Howard, `S9` $\pi$-hesabı/`CSP`, `S15` sentez + `S17` `SKI`/`OISC` alt sınırları) eşbiçimlilik (izomorfizm) farkıyla **`10` çekirdek ilkel** üzerinde yakınsar (yalnızca dinamik yetenek mühürleyici/mühür açıcı zayıflatması somutlaştırılırsa `11` olur; statik yetenek sözcüksel $\nu$-kapsamı altında `0` ilkel ekler); `Framework Ryzen AI Max+ 395` (`Linux powercap` RAPL, `11` dil), `Apple M3 Ultra` (`macmon` IOReport, `20` dil) ve `Apple M5 Max` (`macmon`, `8` dil) üzerindeki kök yetkisiz üç-sunuculu enerji taramaları $\kappa = 4.0$ değerini kalibre eder (üç sunucuda `3.19×`-`15.32×` geometrik ortalama kodlama oranları; brüt `Spearman ρ = 1.000` `M5 Max` ile `M3 Ultra` arasında ve `0.900` `Ryzen AI Max+ 395` karşısında); ileriye dönük ayrılmış küme değerlendirmesi ise yeni gelen `287..311` dilbilgilerinde **`25 / 25` (`100.0% >= 95%`)** (`287..350` genelinde `64 / 64`) başarıya ulaşarak `0` yeni ilkel gerektirir. Bölüm 7 on iki yanlışlayıcıyı (`IDL-F1`-`IDL-F12`) ortaya koyar, Bölüm 8 siteler arası yedi uzlaştırma maddesinin tamamını kapatır ve Bölüm 9 beş adımlı devreye alma sırasını kaydeder. 3. Dalga izlekleri (`S7`, `S12`, `S13`, `S18`) ve açık cetvel eşiği onayı tamamlanana dek türetilen çekirdek katı biçimde **`candidate L*_φ (still refining)`** etiketiyle korunmaktadır.

---

<div id="1-the-ideal-language-as-a-derivable-formula" class="anchor-alias" aria-hidden="true"></div>

## 1. Türetilebilir Bir Formül Olarak İdeal Dil

<div id="11-moving-beyond-the-1936-clerk-model" class="anchor-alias" aria-hidden="true"></div>

### 1.1 1936 Yazman Modelinin Ötesine Geçmek

Dil tasarımının merkezindeki soru artık *"Turing tamlığı neyi gerektirir?"* değildir. Asıl soru şudur: *"Fiziksel olarak gerçekleştirilebilir herhangi bir hesaplama sistemi neyi ifade etmek zorundadır ve bunun termodinamik maliyeti nedir?"*

`1936` yılında Alan Turing [1], sonlu yerel dikkate ve sınırsız miktarda kağıt şeride sahip bir insan yazmanı idealleştirerek Hilbert'in *Entscheidungsproblem* sorusunu yanıtladı. Alonzo Church (`\lambda`-hesabı [2]), Stephen Kleene ($\mu$-özyinelemeli fonksiyonlar [3]) ve Emil Post (birleştirici yeniden yazma kuralları [4]) aynı yıl hesaplanabilir tamsayı fonksiyonlarının kaplamsal olarak eşdeğer sınıflarına ulaştılar. Bu yakınsama, sınırsız karalama alanı üzerinde mekanik simge işlemenin sınırlarına ilişkin güçlü bir kanıttır. Ne var ki fiziksel algılayıcılara, ağlara ve eyleyicilere bağlı, sonlu ve enerji bütçeli bir makinenin doğal olarak neyi ifade etmek üzere inşa edilmesi gerektiğine ilişkin bir kanıt **değildir**.

Her gerçek hesaplama sistemi indirgenemez altı fiziksel edim gerçekleştirir: **durumları ayırt eder**, **durumu zaman boyunca korur**, **geçişleri yineler**, **modüler parçaları birleştirir**, **dış ortamla bilgi alışverişinde bulunur** ve **silinen her bit başına en az $k_B T \ln 2$ ısı yayar**. Bu işlemleri yakalayan en küçük biçimsel tabanın hangisi olduğu, `1936` yılından sorgusuz sualsiz devralınan bir miras değil, sınanabilir bir $\varphi$ parametresidir.

<div id="12-eight-candidate-computational-floors-side-by-side" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Yan Yana Sekiz Aday Hesaplama Tabanı

Tablo 1, İzlek `S1` kapsamında yürütülen $\Phi$ içindeki sekiz aday tabanı ([`/data/lstar/`](/data/lstar/manifest.json)) yan yana değerlendirir.

| Taban $\varphi$ | Birincil Kaynaklar | Temel İddia | Yapı Kümesi Çıkarımı (`S1` Çıktısı) |
| :--- | :--- | :--- | :--- |
| **$\varphi_1$ · Turing / Church / Kleene / Post (`1936`)** | Turing [1], Church [2], Kleene [3], Post [4] | Sınırsız şerit veya kısıtsız özyineleme etkin hesaplanabilirliği tanımlar | Koşullu dallanma, sınırsız özyineleme/döngü ve sınırsız durum gerektirir. Türsüz $\lambda$ ilkesel olarak tek başına yeterlidir; enerji fiyatlaması öncesinde `~5` ilkel (`\lambda`, seçim, döngü, başvuru hücresi, denetim); eşzamanlılık ve türler küresel kodlamalara dönüşür |
| **$\varphi_2$ · Gandy Mekanizmaları (`1980`)** | Gandy [5], Deutsch [6] | Fiziksel ayrık makineler sonlu durum yoğunluğuna, nedensel yerelliğe ve sınırlı sinyal hızına uyar; Turing makinelerinden fazlasını hesaplamaz | $\varphi_1$ ile aynı asimptotik karar verilebilirlik, ancak nedensel yerellik **sınırlı paralel bileşimi** (`~6` ilkel) küresel serpiştirme kodlamasından yapısal zorunluluğa yükseltir |
| **$\varphi_3$ · Sonlu Durum + Etkileşim + Landauer (Çalışma Tercihi)** | Milner [7], Wegner [8], Landauer [9] | Gerçek silikon bir ortama bağlı sonlu durumlu dönüştürücüdür; sınırsız depolama dışsal bir ayırma isteğidir ve bit silme $k_B T \ln 2$ öder | Sınırsız iç şerit **kanal etkileşimine** dönüşür; döngüler iç uzayda değil **zamanda** sınırsızdır; Landauer kodlama sınırları (`\kappa`) + türlü mühürleme + belirtimler eklendiğinde **`~10-12` açık ilkel** elde edilir |
| **$\varphi_4$ · Tersinir / Landauer-Sınırlı (`1961-1973`)** | Landauer [9], Bennett [10], Bérut ve ark. [11] | Yalnızca mantıksal bit silme zorunlu $k_B T \ln 2$ tabanı taşır; iki yönlü (bijektif) güncellemeler temel silme ısısından kaçınır | Yıkıcı atama, **tersinir güncelleme** (`x ^= f(y)`) ile **açıkça fiyatlandırılmış `erase` yapısına** ayrışarak termodinamik yayılımı sözdiziminde görünür kılar |
| **$\varphi_5$ · Sürekli / Analog (`GPAC` / `BSS`)** | Shannon [12], Blum-Shub-Smale [13] | Diferansiyel çözümleyiciler (`GPAC`) sürekli yörüngeleri tümleştirir; `BSS` makineleri tam gerçel sayılar üzerinde hesap yapar | Sürekli tümleştirme (`dy = u dv`) ekler; denetim ve fizik için önemlidir, ancak sonsuz duyarlıklı `BSS` gerçelleri ısıl gürültünün altında fiziksel değildir |
| **$\varphi_6$ · Enerji Yüzeyi (`S21`)** | Hopfield [14], Inagaki ve ark. (`CIM`) [15] | Bir hedef Hamiltonyen $H(x)$ fonksiyonunun minimumlarına doğru fiziksel gevşeme olarak hesaplama | **`step`** yanına **`settle`** ekler; kısıtlar ve hedefler birinci sınıf öğe haline gelir ve Landauer silmesi uç çift kararlı okumaya ertelenir |
| **$\varphi_7$ · Termodinamik, Salınımlı ve Bellek-İçi** | Csaba ve Porod [16], Sebastian ve ark. [17] | Isıl dalgalanmalar, kenetli faz ve memristif iletkenlik doğrudan depolama içinde hesaplama yapar | Hesaplamanın gerçekleştiği yer bizzat depolama olduğundan **`State` ve `Data` katmanları birleşir**; ayrı `load`/`store` aktarımını von Neumann veri yolu kalıntısı olarak işaretler |
| **$\varphi_8$ · Hiper-hesaplama (Yanlışlayıcı Çiti)** | Copeland [18] | Turing karar verilebilirliğini aşan durma kahinleri veya sonsuz zamanlı makineler | **Kesinlikle yalnızca bir yanlışlayıcı olarak tutulur, asla bir inşa hedefi değildir.** Fiziksel gerçekleşimi yoktur; $\Phi$ uzayının fiziksel olmayan dış çitini belirler |

**Çalışma tercihi:** Turing'in $\varphi_1$ modelini, dış ortam sınırsız ve bedelsiz depolama sunduğunda $\varphi_3$ tabanının tekil limiti olarak tanıyarak birincil çalışma tabanı olarak $\varphi_3$ (**Landauer muhasebeli sonlu durum + etkileşim**) yapısını benimsiyoruz. Her $L^*_\varphi$ iddiası kendi açık taban alt-indisini taşır ve hiçbir aday ilkel kümesi $\varphi_6/\varphi_7$ (`Track S21`) altında ayrık olmayan yüzey değerlendirmesini de geçmeden üst aşamaya terfi ettirilemez.

![Şekil 1: Sekiz hesaplama tabanı genelinde candidate L*_phi türetimi ve üç ayrı nicel nesnenin (131 census v1 adı, 64 N64 derleyici üreteci ve candidate L*_phi bağımsız ilkelleri) ayrıştırılması.](/figures/ideal-language-derivation/candidate-floors-and-formula.svg)

<div id="13-six-tests-the-turing-framing-must-survive" class="anchor-alias" aria-hidden="true"></div>

### 1.3 Turing Çerçevesinin Geçmesi Gereken Altı Sınama

Tek gerekçesi klasik Turing tamlığı olan herhangi bir yapıyı korumadan önce İzlek `S1`, Turing çerçevesini altı işlemsel sınamaya tabi tutar:

1. **Sonlu durum:** Herhangi bir yapının gerekçesi sonsuz iç belleğe mi dayanıyor? Sonsuz şerit varsayımını kaldırmak, sahadaki sonlu RAM'li silikon üzerinde sıfır buyruğu değiştirir; asıl işi sınırlı iç durum ile ortamsal `allocate` kanalları üstlenir.
2. **Silinen bit başına enerji:** Her ilkeli $k_B T \ln 2$ (`300 K` sıcaklıkta `2.871 × 10⁻²¹ J/bit`) katları cinsinden fiyatlandırın. Yalnızca sınırsız şerit kodlamalarının gerektirdiği bir yapı, sınırlı durum makinesi ya da başvuru eşdeğerinden (`9.17 nJ` düzeyindeki `RCE G0`) daha fazla enerji harcıyorsa enerji terimi onu reddeder.
3. **Zaman ve fiziksel etki sınırları:** Joule-saniye başına işlem sayısı üzerindeki temel sınırlar (Margolus ve Levitin [19]; Lloyd [20]), herhangi bir sonlu fiziksel hacmin yürütebileceği hesaplamayı sınırlar. Karar verilebilir sınırlı zamanlı parçalar (`Linux eBPF`, toplam `RCE` halkaları), durması karar verilemez kısıtsız döngülere gerek duymaksızın paket motorlarını, çözücüleri ve güvenlik kapılarını halihazırda kapsar.
4. **Etkileşim:** Tepkisel sunucular, üst-denetleyiciler (hypervisor) ve kapalı çevrim denetleyiciler, tüm dış dünyayı önceden hesaplanmış sonsuz bir girdi şeridi olarak kodlamadan kapalı şeritten-şeride fonksiyonlar halinde yazılamaz (Milner [7]; Wegner [8]). Dolayısıyla etkileşim bir kodlama değil, bir ilkeldir.
5. **Altlıktan bağımsızlık:** Sürekli polinom adi diferansiyel denklemler (`ODE`), tıkız tanım kümeleri üzerinde hesaplanabilirlik bakımından ayrık Turing makinelerinin ötesine geçmeksizin tam olarak `P` karmaşıklık sınıfını hesaplar (Bournez, Graça ve Pouly [21]); buna karşılık analog kapılar bit düzeyinde sinyal yenilemeyi ısıl gürültüyle takas eder (Sarpeshkar [22]). $L^*_\varphi$ yapısını $\varphi_6$ üzerinde yeniden türetmek, hiper-Turing gücünü değil maliyeti ve soyutlama biçimini sınar.
6. **Karar kuralı:** $\varphi_1$ gerçek silikon üzerinde bir sınamada başarısız olduğunda (1., 2. ve 4. sınamalarda başarısız olduğu gibi), $L^*_\varphi$ hem $\varphi_3$ hem de $\varphi_6$ üzerinde yeniden türetilir ve bir taban seçmenin tam maliyetinin görünür kalması için her iki küme yan yana yayımlanır (`l-star-turing-1936.json` ile `l-star-finite-interaction-landauer.json`).

<div id="14-seven-semantic-strata-and-necessary-primitives" class="anchor-alias" aria-hidden="true"></div>

### 1.4 Yedi Anlambilimsel Katman ve Zorunlu İlkeller

Böhm ve Jacopini'nin yapılandırılmış denetim taban çizgisinden [23] yola çıkıp yerel ifade gücünü Felleisen'in makro-elenebilirlik çerçevesi [24], Plotkin ve Pretnar'ın cebirsel etki işleyicileri [25], Mitchell ve Plotkin'in varoluşsal mühürleme teoremi [26] ve Wadler'ın türler-olarak-önermeler karşılıklılığıyla [27] güçlendiren Tablo 2, sözcüksel olmayan yedi anlambilimsel katman $S$ boyunca çalışma tabanı (`\varphi_3`) türetimini kaydeder.

| Katman | Aday İlkel | Zorunluluk ve Bağımsızlık Argümanı | 1. Dalga Durumu |
| :--- | :--- | :--- | :--- |
| **`control`** | `guarded_choice` (toplam üzerinde durum analizi) | Toplam türler üzerinde durum analizi olmadan sonraki davranış gözlenen duruma göre dallanamaz; Church-Boole kodlamaları `2.72×-7.08×` ek yük öder | **Türetildi** |
| **`control`** | `reactive_time_loop` (zaman üzerinde yineleme) | Her tabanda zorunludur; $\varphi_1$ üzerinde uzay+zamanda sınırsız, $\varphi_3$ üzerinde **yalnızca zamanda** sınırsız, `eBPF` / `RCE` içinde olay başına sınırlıdır | **Türetildi (biçimi $\varphi$ tabanına bağlıdır)** |
| **`control`** | `effect_handler_delimited` | İstisnalar, üreteçler ve `async` askıya alma saf bir çekirdekte yerel olarak makro ile ifade edilemez [24]; işleyiciler üçünü birleştirir [25], ancak `S21` çağrı yığını yakalamayı ayrık-sunucuya özgü olarak işaretler | **Aday** |
| **`data`** | `lambda_abstraction` | Davranışın parametrik adlandırılması ve bileşimi; birleştirici elemesi (`SKI`) terim boyutunu süper-doğrusal biçimde şişirir | **Türetildi** |
| **`data`** | `algebraic_product_sum_recursive` | Türsüz $\lambda$ içinde Church kodlamalarıyla yerel olarak makro-ifade edilebilir, **ancak** sıcak derlenmiş kapanış (closure) kodlamaları `M5 Max` üzerinde `7.08×` öder (`> \kappa = 4.0`) | **Enerji terimiyle kabul edildi ($\kappa$ açık)** |
| **`state`** | `reference_cell` ($\varphi_4$ üzerinde `reversible_update + erase`) | Değişebilir durum hücresi ataması, ilgisiz çağırıcıların küresel durum-aktarımlı yeniden yazımı olmadan yerel olarak makro-ifade edilemez ([24], Teorem 3.10) | **Türetildi** |
| **`concurrency`** | `parallel_composition` + `channel_interaction` | Gandy ($\varphi_2$) ve etkileşim ($\varphi_3$) tabanlarında yapısaldır [5, 7]; yalnızca $\varphi_1$ üzerinde küresel zamanlayıcı dönüşümüyle indirgenebilir | **Çalışma tabanında türetildi** |
| **`capability`** | `capability_authority_token` (ortam yetkisi yok) | Sahte yetki üretimini önler; `0` yeni ilkel mi (`Wasm` içe aktarımlarındaki gibi `\lambda` + `ref` + mühürleme üzerinde sözcüksel disiplin) yoksa `1` zayıflatma ilkeli mi gerektirdiği açıktır | **Açık (`0` veya `1`)** |
| **`interface`** | `abstract_existential_type` (modül mühürleme) | Temsil gizleme, varoluşsal tür nicelemesi $\exists t.\,\tau$ olmaksızın kanıtlanabilir biçimde tanımlanamaz (Mitchell ve Plotkin [26]) | **Türetildi** |
| **`verification`** | `refinement_or_proposition_type` | Statik davranış güvenceleri makinece denetlenebilir belirtimler gerektirir [27]; ana akım dilbilgileri belirtimleri kütüphanelere veya yorumlara ittiği için yüzeysel AST düğümlerinin `%0.5`'inden azını oluşturur | **Aday (dil mi, araç zinciri mi)** |

<div id="15-the-formula-and-where-the-count-lands" class="anchor-alias" aria-hidden="true"></div>

### 1.5 Formül ve Sayının Bugün Konumlandığı Yer

İfade gücü ve termodinamik koşulların bir araya getirilmesi tam sabit nokta belirtimini verir:

$$L^*_\varphi = \arg\min_{C \subseteq U} \Lambda(C) \quad \text{subject to} \quad \text{cover}(C) = S,\; \text{Floor}_\varphi(C),\; \forall c \in C : \text{Indep}(c, C)$$

$$\text{Indep}(c, C) \iff c \notin \text{MacroExp}(C \setminus \{c\}) \;\lor\; \rho_{\text{enc}}(c) > \kappa$$

Burada $S$ yedi anlambilimsel katmanı (`control`, `state`, `data`, `concurrency`, `capability`, `interface`, `verification`), $U$ ölçülen dilbilgileri, derleyici IR yapıları ve anlambilimsel atomlar tarafından önerilen aday ilkeller evrenini, $\varphi \in \Phi$ sınanan hesaplama tabanını, $\text{MacroExp}$ Felleisen yerel sözdizimsel makro-ifade edilebilirliğini (ilgisiz modülleri yeniden yazmayan çeviriler [24]), $\rho_{\text{enc}}(c)$ ise $c$ ilkelinin en iyi makro kodlamasının aynı altlık üzerindeki doğal indirgemesine bölünmesiyle elde edilen Landauer-katı enerji maliyetini, $\kappa$ yayımlanan editoryal enerji kabul eşiğini (`1. Dalga` içinde önerilen `\kappa = 4.0`) ve $\Lambda(C)$ sabitlenmiş görev paketi genelindeki toplam Landauer-katı maliyetini gösterir.

$L^*_\varphi$ yapısını dört yapısal özellik yönetir:
1. **Zorunluluk:** Herhangi bir $c \in L^*_\varphi$ öğesini çıkarmak ya $S$ içindeki bir katmanı açıkta bırakır, ya tüm programı kapsayan küresel bir kodlamayı (`CPS` veya küresel durum geçirme) zorunlu kılar ya da enerji maliyetini $\kappa$ değerinden fazla çarpar.
2. **Yeterlilik:** $S$ içindeki her katman $\varphi$ tabanı altında doğal olarak kapsanır ve sabitlenmiş her kıyaslama programı $L^*_\varphi$ içine yerel ve bileşimsel bir çeviri kabul eder.
3. **Taban göreliliği:** Yeterlilik her zaman $\varphi$ alt-indisini taşır; `"ideal"`, `(S, \varphi, \kappa, \mathcal{T})` dörtlüsüne göre en uygun anlamına gelir.
4. **Keyfi yeniden ayara karşı değişmezlik:** $L^*_\varphi$, popüler bir yüzey dilini kayırmak için asla değiştirilmez; **yalnızca** $S$, $\varphi$, $\kappa$ veya sabitlenmiş görev paketi değiştiğinde değişir.

**Sayının bugün konumlandığı yer:** Türsüz bir Turing tabanı ($\varphi_1$) üzerinde yalnızca ifade gücü dikkate alındığında çekirdek yaklaşık **beş** ilkele daralır (`\lambda`, korumalı seçim, sınırsız özyineleme, başvuru hücresi, denetim işleci; paralel kanallar kodlanmış kalırsa daha da az). Çalışma tabanında ($\varphi_3$) Landauer enerji terimi ($\rho_{\text{enc}} > \kappa$), açık tepkisel kanallar, varoluşsal arayüz mühürlemesi ve doğrulama geri kazandırıldığında **`candidate L*_φ` on ila on iki ilkel civarına yerleşir** (Tablo 2'de `11`; `capability` `0` veya `1` katkıda bulunurken `verification` + `effect_handler` dil-araç zinciri ve ayrık yığın sınırlarına bağlı kalır).

> **Üç farklı nesne.** `131`, `%8.8` `G1` sayım kesim noktasındaki yüzeysel AST yapı adlarını sayar (`census v1`). `64` adet `N64` atomu (`UCB v2.0.0 @ 26f9f2a`), `8` cebirsel katmana (`Data`, `Value` + `Relational` olarak ikiye ayrılmıştır) dizilmiş sabit genişlikli `BondWord(u32)` derleyici üreteçleridir. `candidate L*_φ` ise `(S, \varphi, \kappa)` üzerinden türetilen bağımsız dil ilkellerini sayar. Bu üç sayıdan hiçbiri yanlış değildir ve ilk ikisinden hiçbiri asla ideal dilin boyutu olarak sunulmamalıdır.

<div id="16-substrate-not-switching" class="anchor-alias" aria-hidden="true"></div>

### 1.6 Anahtarlama Değil, Altlık

Ayrık Boole anahtarlaması hiçbir zaman hesaplamanın içkin amacı olmamıştır; elektromekanik rölelerin (Shannon `1938` [28]), vakum tüplerinin (von Neumann `1945` [29]) ve nokta temaslı/CMOS transistörlerin (Bardeen ve Brattain `1948` [30]) güvenilir ve ucuz kıldığı şeylerin mühendislik sonucuydu. Baskın her prototipleme malzemesi kendi etrafında bir programlama paradigmasını dondurdu. CMOS çift kararlı kapıları gürültülü analog gerilimleri her aşamada `{0, 1}` düzeyine yenilediği için derin ardışık bileşim neredeyse bedelsiz hale geldi (Sarpeshkar [22]) ve bu durum von Neumann veri yolu vergisini ile kapı başına sığasal yayılımı gizledi. Yürürlükteki `IDL-F12` kuralı, transistör çağı kolaylıklarının altlıktan bağımsız gereksinimlerden ayrılması için her $L^*_\varphi$ adayının en az bir ayrık olmayan enerji yüzeyi altlığı (`Track S21`) üzerinde sınanmasını zorunlu kılar.

---

<div id="2-differential-assessment-of-12117-languages" class="anchor-alias" aria-hidden="true"></div>

## 2. 12,117 Dilin Fark Değerlendirmesi

`candidate L*_φ` referans başlangıç noktası işlevi gördüğünde, mevcut her $L$ programlama dili keyfi bir sıralama basamağı yerine deterministik bir **fark vektörüne** `(U(L), O(L), R(L))` dönüşür:

| Fark Bileşeni | Matematiksel Tanım | Birincil Veri Kaynağı |
| :--- | :--- | :--- |
| **`U` · Eksik ifade** | $L$ dilinin $S$ üzerindeki her katmanı `native` ilkel, `local_macro`, `global_encoding` / kütüphane uzlaşımı veya `absent` yoluyla kapsayıp kapsamadığını kaydeden katman bazlı vektör | Dilbilgisi düğümü $\to$ `census v1` ara eşlemesi $\to$ $L^*_\varphi$ ilkel eşlemesi; eşlenmeyen düğümler sessiz bir torbaya değil, açık bir `residual` alanına gider |
| **`O` · Aşırı ödeme** | Referans indirgemenin ($L^*_\varphi$ doğal indirgemesi kapanana dek `C -O3` taban çizgisi) üzerindeki enerji aşırı ödemesinin bit cinsinden değeri: $\log_2 \rho(L, f) = \log_2 \big(\Lambda(L, f) / \Lambda(\text{ref}, f)\big)$ | Özdeş silikon üzerinde ölçülen veya yeniden ifade edilen joule değerleri (`measured_j` veya `reported_j`); ölçülmemiş yerlerde `null`, **sıfır uydurulmuş değer** |
| **`R` · Yüzeysel fazlalık** | `1` değerinin ötesinde $L^*_\varphi$ ilkeli başına dikgen olmayan yüzey biçimleri ile `census v1` Shannon fazlalığı $1 - H_{\text{struct}} / \log_2 C$ ikilisi | Ölçülen Tree-sitter dilbilgisi düğüm envanteri ve `Rosetta Code` kullanım profilleri |

[`/data/lstar/differential-12117-scores.json`](/data/lstar/differential-12117-scores.json) içindeki beş adımlı deterministik protokolün (**Sabitle $\to$ Eşle $\to$ Puanla $\to$ Kapsa $\to$ Yeniden Oynat**) yürütülmesi, veri uydurmaksızın `12,117` dillik kayıt defterinin tamamını bölüntüler:
- Doğrulanmış Tree-sitter dilbilgilerine, yapı başvuru tablolarına (`256` `lut` izdüşümü) veya `AI-native` dilbilgisi denetimlerine sahip **`323` dil**, içerik adresli `(U, O, R)` fark kartları alır (bunların `21` tanesi ham RAPL kaynaklı A/B Sınıfı `O = \log_2 \rho` bit puanları taşır: örneğin `C = 0.00 bits`, `Rust = +0.057 bits`, `Ada = +0.722 bits`, `Go = +1.287 bits`, `OCaml = +1.328 bits`, `JavaScript = +1.705 bits`, `TypeScript = +1.903 bits`, `Haskell = +1.934 bits`, `Erlang = +4.695 bits` ve `Python = +4.991 bits`; buna karşılık `Lean` ve `Agda` sabitlenmiş kıyaslama eşliği tamamlanana dek `O = null` ile `verification` katmanında `native` kapsama ulaşır).
- **`11,794` dil** (ölçülmüş dilbilgisi bulunmayan `11,744` yıldız haritası kaydı artı yıldız haritası koordinatları bulunmayan kataloglanmış `50` sembolik/şablon kaydı; `12,067 + 50 = 12,117` uzlaştırması) açık biçimde **`catalogued_and_unscored`** olarak etiketlenir.

---

<div id="3-the-landauer-normalized-energy-axis" class="anchor-alias" aria-hidden="true"></div>

## 3. Landauer-Normalleştirilmiş Enerji Ekseni

Beyan edilen $T = 300\text{ K}$ referans sıcaklığında fiziksel $f$ altlığı üzerinde sabitlenmiş $t$ görevini yürüten bir $L$ dili için Landauer katları cinsinden termodinamik maliyet şöyledir:

$$\Lambda(L, t, f) = \frac{E_{\text{meas}}(L, t, f)}{k_B T \ln 2}, \qquad k_B T \ln 2 = 2.871 \times 10^{-21}\text{ J/bit at } 300\text{ K}.$$

Görev etkinliği ve aynı altlık üzerindeki aşırı ödeme oranı buradan doğrudan elde edilir:

$$F(L, t, f) = \frac{M(t)}{\Lambda(L, t, f)}, \qquad \rho(L, f) = \frac{\Lambda(L, f)}{\Lambda(\text{ref}, f)},$$

Burada $M(t)$ görev belirtim karmaşıklığını (anlam birimlerini) gösterir ve $\Lambda \approx N_{\text{ops}}(L, t) \times \sigma_f$ ifadesi dil-ve-çalışma-zamanı işlem sayısını altlık yayılım çarpanı $\sigma_f$ değerinden çarpanlarına ayırır. $\rho(L, f)$ aynı referans sıcaklığında **aynı** $f$ sunucusu üzerindeki iki koşuyu birbirine böldüğünden, $k_B T \ln 2$ ve $\sigma_f$ birinci mertebeden sadeleşir ve sıra dizilimlerini `x86_64`, `ARM64` ve `RISC-V` genelinde karşılaştırılabilir kılar.

Bu programdaki her enerji tablosunu beş ölçüm değişmezi yönetir:
1. **Sıcaklık ayrımı:** Landauer sabiti için $T_{\text{ref}} = 300\text{ K}$ beyan edin ve gerçek yonga kalıbı sıcaklığını (`i9-13900H` üzerinde `60.0 °C`, `M5 Max` üzerinde `65.85-66.03 °C`) ayrı bir alanda raporlayın.
2. **Silinen bit iddiası değil, boyutsuz katlar:** Donanım sayaçları mantıksal bit silmelerini değil joule değerlerini ölçer; $\Lambda$ kesinlikle $300\text{ K}$ Landauer biriminin boyutsuz bir katıdır (günümüz CMOS teknolojisinde `~10⁹` ila `10¹²`).
3. **Tersinir alt-taban farkındalığı:** Landauer sınırı [9, 11] yalnızca tersinmez silmeyi kısıtlar; adyabatik veya tersinir kapılar [10, 49, 50] mantıksal kapı adımı başına $k_B T \ln 2$ altına inebilir ve $\varphi_4$ tabanının `erase` işlemini ayrıca fiyatlandırmasının nedeni tam olarak budur.
4. **Çalışma zamanı baskınlığı muhasebesi:** Pereira ve ark. [31] tarafından ölçüldüğü ve van Kempen ve ark. (`ASE 2025` [32]) tarafından gösterildiği üzere çöp toplama, JIT ısınması ve çalışma zamanı temsili çoğu kez sözdizimsel farklara baskın çıkar. İki çarpanlı ayrıştırma (`ucb-threebody v2.0.0 @ 26f9f2a` içindeki $\lambda_I \times \sigma_{\text{runtime}}$) ile tek derleyicili `C` doğal-kodlanmış mikro-kıyaslamaları, ilkel kodlama maliyeti $\rho_{\text{enc}}(c)$ değerini sanal makine yükünden yalıtır.
5. **Ayrık ölçüm sınıfları:** Hat içi DC bara şöntleri (`measured_j`: `TI INA3221` ile `TI INA238`), silikon sayaçları (`reported_j`: `Linux powercap RAPL`, kök yetkisiz `macmon` `IOReport`), analitik kapı öngörüleri (`est_j`) ve kardeş dil atamaları (`Class C`) **asla birbirine eklenmez veya karıştırılmaz**.

---

<div id="4-reconciling-the-three-body-cycle-with-l_varphi" class="anchor-alias" aria-hidden="true"></div>

## 4. Üç Cisim Döngüsünün $L^*_\varphi$ İle Uzlaştırılması

Kardeş makalemiz [Üç Cisim Çözümü](/papers/three-body-solution/) içinde bilişimin başarısızlıkları **insanlar** (niyet ve kuram), **yazılım** (kodlanmış kuram olarak diller) ve **donanım** (fiziksel olarak kısıtlayan ve ticari olarak seçen doku) boyunca izlenmiş; ticari donanım yoğunlaşması *piyasa-seçilim açığı* olarak adlandırılmıştı (`265` Periodic Stack ilkelinden `232` tanesinin adanmış silikondan yoksun olması).

$L^*_\varphi$ kavramının devreye sokulması bu tabloyu hiçbir çelişkiye düşmeden keskinleştirir ve uzlaştırır:
- **Mühendislik döngüsünün dışından bakıldığında**, piyasa seçilimi içsel bir komplo ya da ahlaki bir kusur değil, **dışsal bir sınır koşuludur**. Yazılım gösterimleri yapay ürünler olduğundan ticari ekosistemler kısa vadeli benimsenme hızını en çok ne büyütüyorsa doğal olarak onu güçlendirir (Meyerovich ve Rabkin [55]; Valverde ve Solé [54]).
- **Donanım-matematik arayüzünden bakıldığında**, bu benimsenme sınır koşulunu hesaplamalı en uygunluk (optimallik) sanmak ölçülebilir `232` hücrelik Periodic Stack açığını (`TBS-F6`) doğurur.
- **$L^*_\varphi$ yapısının rolü:** Göreli kinematiğin Newton'u çöpe atmadan Newton mekaniğinin geçerlilik bölgesini sınırlaması gibi, $L^*_\varphi$ de **Kuramcılara** ve **Uygulayıcılara** piyasa tarafından seçilen dillerin ve hızlandırıcıların mandalın her dönüşünde kendilerini düzeltebilecekleri sabit, altlıkta sınanmış bir koordinat başlangıcı sunar.

---

<div id="5-multi-strategy-research-plan-twenty-one-independent-tracks-s1s21" class="anchor-alias" aria-hidden="true"></div>

## 5. Çok Stratejili Araştırma Planı: Yirmi Bir Bağımsız İzlek (`S1`-`S21`)

Aday bir formül ancak **sıfır ortak girdi derlemi** paylaşan yöntembilimler eşbiçimlilik farkıyla aynı ilkel kümesi üzerinde yakınsadığında, $\theta \in [5\%, 50\%]$ eşik taramaları boyunca değişmez kaldığında ve çekirdek ilkel eklemeksizin dışarıda tutulan dilbilgilerini öngördüğünde sahicidir. Tablo 3, dört işlevsel aile genelindeki `21` deterministik izleğin tamamını kayda geçirir (`17` tanesi 1. ve 2. Dalgada yürütülmüş, `4` tanesi 3. Dalga için ayrılmıştır).

| İzlek | Strateji Adı | Aile | Dalga | Denetimler / Beklenen Üçgenleme |
| :--- | :--- | :--- | :--- | :--- |
| **`S1` ★** | **Katman-öncelikli türetim** ($\varphi_1..\varphi_8$ boyunca `Felleisen` + $\kappa$) | `Primitive` | **1. Dalga (Tamamlandı)** | `S2, S7, S19` izleklerini öngörür; `S5, S8, S9, S15, S17` ile üçgenler |
| **`S2` ★** | **Sayım sıkıştırması** (`Tycho` tablosu $\theta \in [5\%, 50\%]$, `G0..G3`) | `Descriptive` | **2. Dalga (Tamamlandı)** | Yalnızca aday önerir; `S7, S19, S6` tarafından denetlenir |
| **`S3` ★** | **Fizik-öncelikli termodinamik etki ve silme sınırları** | `Energy` | **2. Dalga (Tamamlandı)** | `S16` silikon okumalarını sınırlar; `S14, S4` ile üçgenler |
| **`S4` ★** | **`11` CPU ISA ve `265` ilkelli Periodic Stack genelinde donanım-öncelikli analiz** | `Energy` | **2. Dalga (Tamamlandı)** | `S1` doğal gerçekleştirilebilirliğini sınar; `S11, S16` ile üçgenler |
| **`S5` ★** | **Kategori kuramı evrensel özellikleri (`Lawvere` / monadlar / işleyiciler)** [33-36] | `Primitive` | **2. Dalga (Tamamlandı)** | `S1` minimalliğini ve `S9` etkilerini denetler; `S1, S8` ile üçgenler |
| **`S6` ★** | **Bilgi kuramsal (`Kolmogorov` / `Solomonoff` / `MDL`)** [37-39] | `Primitive` | **2. Dalga (Tamamlandı)** | `k = 10` noktasında küresel iki parçalı `MDL` minimumu (`1,412.6` bit) |
| `S7` | Ampirik-evrimsel soyoluş (`convergent` ile `inherited` sözdizimi) [54, 55] | `Descriptive` | 3. Dalga | `S2` içindeki evrimsel rastlantıları `S11` yakınsamasından ayırır |
| **`S8` ★** | **Kanıt kuramsal (`Curry-Howard` / doğrusal mantık kaynak türlemesi)** [27, 40] | `Primitive` | **2. Dalga (Tamamlandı)** | `S1` doğrulamasını ve `S14` doğrusal durumunu denetler; `S1, S5` ile üçgenler |
| **`S9` ★** | **Süreç hesabı / etkileşim-öncelikli (`CSP` / $\pi$-hesabı)** [7, 41, 42] | `Primitive` | **2. Dalga (Tamamlandı)** | `S1` eşzamanlılığını ve $\nu$-yeteneğini türetir; `S1, S5` ile üçgenler |
| **`S10` ★** | **Çekişmeli / yanlışlama-öncelikli kırmızı takım (`IDL-F1`-`IDL-F12`)** | `Adversarial` | **1-2. Dalga (Tamamlandı)** | Her aday kümeye saldırır; yalnızca çürütebilir, asla doğrulayamaz |
| **`S11` ★** | **Derleyici-IR yakınsaması (`LLVM`, `MLIR`, `Wasm`, `SPIR-V`, `eBPF`)** [43-45] | `Descriptive` | **1. Dalga (Tamamlandı)** | `S1` ve `S4` üzerinde sayım dışı varış sınaması |
| `S12` | İnsan bilişi / düşünce aracı olarak gösterim (`Iverson`) [46] | `Descriptive` | 3. Dalga | Cetvelin devreye alınması için kullanılabilirlik kapısı |
| `S13` | Biyolojik ve kimyasal tepkime ağı hesaplaması [47, 48] | `Energy` | 3. Dalga | `S14, S21` ile birlikte `S1` altlık bağımsızlığını sınar |
| **`S14` ★** | **Tersinir ve kuantum devre alt sınırları (`Toffoli` / `QIR`)** [6, 49, 50] | `Energy` | **2. Dalga (Tamamlandı)** | `S3` silme tabanını ve `ucb-quantum` Pauli okumasını denetler |
| **`S15` ★** | **Minimal buyruk tabanları üzerinde program sentezi araması** [51] | `Primitive` | **2. Dalga (Tamamlandı)** | `k = 10` ile `24/24` kurallı yazılım molekülünü gerer |
| **`S16` ★** | **Enerji ölçümlü fark filosu kıyaslaması (`Ryzen 395` + `M3 Ultra` + `M5 Max`)** | `Energy` | **1-2. Dalga (Tamamlandı)** | $\kappa = 4.0$ değerini kalibre eder (`3.19×`-`15.32×` geometrik ortalama) |
| **`S17` ★** | **Birleştirici (`SKI` [52]) ve tek buyruklu (`SUBLEQ`) alt sınırlar** | `Primitive` | **2. Dalga (Tamamlandı)** | `k = 10` altında `3.8×`-`34.2×` adım şişmesini kanıtlar |
| `S18` | Yürütülebilir anlambilim çapraz denetimi (`K Framework` [53] / Lämmel ontolojisi [56]) | `Adversarial` | 3. Dalga | `S2` eşlemelerini ve $L^*_\varphi$ işlemsel anlambilimini denetler |
| **`S19` ★** | **Dinamik AST ve çalışma zamanı yürütme profillemesi (`declared` ile `used`)** | `Descriptive` | **2. Dalga (Tamamlandı)** | Eşzamanlılık/doğrulama için `< 0.5%` AST belirteç payını doğrular |
| **`S20` ★** | **Altlık tarihi ve paradigma donması denetimi (`abacus` $\to$ `relay` $\to$ `CMOS`)** [28-30] | `Descriptive` | **2. Dalga (Tamamlandı)** | Transistör çağı ve von Neumann veri yolu kalıntılarını işaretler |
| **`S21` ★** | **Ayrık olmayan / enerji yüzeyi tabanı (`Hopfield`, `CIM`, `in-memory`)** [14-17] | `Energy` | **1. Dalga (Tamamlandı)** | Her aday üzerinde zorunlu altlık-bağımsızlığı kapısı |

![Şekil 2: Çok stratejili 21 izlekli yakınsama mimarisi, 1. Dalga yürütülen yapıtları, 12 yanlışlayıcılı kırmızı takım kapısı ve 12,117 dil genelinde deterministik (U, O, R) fark puanlaması.](/figures/ideal-language-derivation/twenty-one-track-convergence.svg)

---

<div id="6-wave-1-deterministic-execution-and-receipts-s1-s10-s11-s16-s21" class="anchor-alias" aria-hidden="true"></div>
<div id="6-waves-1-and-2-deterministic-execution-17--21-tracks" class="anchor-alias" aria-hidden="true"></div>

## 6. 1. ve 2. Dalga Deterministik Yürütmesi (`17 / 21` İzlek)

Yirmi bir izlekten on yedisi halihazırda `scripts/lstar/run_wave2_tracks.py` aracılığıyla deterministik olarak yürütülmüştür ([`/data/lstar/manifest.json`](/data/lstar/manifest.json) içindeki `26 / 26` yapıt boyunca `--verify-replay` bit-tam doğrulamalı, `sha256: d085138572f8b40338683cfe1abb2c5c9af493f2b123418576639b7d760395d3`).

<div id="61-track-s11-findings-independent-compiler-ir-convergence" class="anchor-alias" aria-hidden="true"></div>

### 6.1 İzlek `S11` Bulguları: Bağımsız Derleyici IR Yakınsaması

Sabitlenmiş belirtimlerde birbirinden bağımsız mühendisliklerle geliştirilmiş beş üretim IR yapısının, yani `LLVM IR 19` [43], `MLIR` çekirdek lehçeleri [44], `WebAssembly 2.0 + WasmGC` [45], `Khronos SPIR-V 1.6` ve `Linux eBPF (RFC 9669)` ([`/data/lstar/ir-convergence.csv`](/data/lstar/ir-convergence.csv)) sistemlerinin karşılaştırılması, altı çekirdek ilkel üzerinde **`5 / 5` sayım dışı yakınsamayı** doğrular:
1. **`guarded_choice`** (`br i1`/`switch`, `scf.if`, `br_if`/`select`, `OpBranchConditional`, `BPF_JMP`).
2. **`reactive_time_loop`**, özellikle **`Linux eBPF`** içindeki belirleyici bir doğal deneyle birlikte: çekirdek içi doğrulayıcı **sınırsız Turing döngülerini bilinçli olarak reddederken** ağ veya izleme olayı başına tetiklenen sınırlı `bpf_loop` yinelemesini kabul eder; bu da sahada çalışan milyarlarca Linux çekirdeği üzerinde üretim sistem kodunu sınırsız Turing özyinelemesinin ($\varphi_1$) değil, sonlu durumlu tepkisel yinelemenin ($\varphi_3$) yürüttüğünü kanıtlar.
3. **`lambda_abstraction`** (çağrılabilir yordamlar + dolaylı fonksiyon başvuruları).
4. **`algebraic_product_sum_recursive`** (Church kodlamalı kapanışlar yerine `5 / 5` IR yapısının tamamında doğal olarak somutlaştırılan `struct`/`array`/vektör yerleşimleri).
5. **`reference_cell_explicit_state`** (`SSA` değerlerinin yanı sıra `load`/`store`/`atomicrmw`).
6. **`parallel_composition` + `channel_interaction`** (`MLIR` `scf.forall`/`async`, `SPIR-V` çalışma grupları/engeller, `Wasm` sunucu içe aktarımları, `eBPF` halka tamponları ve eşlemeleri).

En az bunun kadar öğretici olan bir diğer nokta `S11` tarafından öngörülen kör noktadır: makine IR yapıları `abstract_existential_type` (`interface`) katmanını siler ve kaynak düzeyindeki `verification` iyileştirmelerini isteğe bağlı üstveriye düşürür; **ancak** güvenilmeyen çok kiracılı yalıtımın zorunlu olduğu yerler bunun dışındadır (ortam yetkisini ortadan kaldıran `WebAssembly` modül/bileşen içe aktarımları ve `eBPF`'in zorunlu soyut-yorumlama doğrulayıcısı).

<div id="62-track-s16-findings-rootless-fleet-energy--encoding-ratios" class="anchor-alias" aria-hidden="true"></div>
<div id="62-track-s16-findings-rootless-fleet-energy--kappa-calibration" class="anchor-alias" aria-hidden="true"></div>

### 6.2 İzlek `S16` Bulguları: Kök Yetkisiz Filo Enerjisi ve $\kappa$ Kalibrasyonu

Katı kök yetkisiz filo protokolünü (`Apple M5 Max` üzerinde hafif kipte `8` dil ve `Apple M3 Ultra` üzerinde `20` dil ile `macmon` `IOReport`, artı 1. Dalga `Intel Core i9-13900H` pilot koşusunun yanı sıra `Framework Ryzen AI Max+ 395` üzerinde `11` dil ile grupça okunabilir `0440`, sıfır `sudo` veya `powermetrics` gerektiren `/sys/class/powercap/intel-rapl:0/energy_uj` tabanlı kök yetkisiz `Linux powercap` `RAPL`) izleyen `scripts/lstar/fleet_s16_benchmark.py` (`v2.1`, [`/data/lstar/energy-receipts/`](/data/lstar/energy-receipts/framework-ryzen-ai-max-395-rapl.json)), tam `64` bitlik tamsayı durum-çifti indirgemeleri üzerinde birbirine bağlı iki deney yürütmüştür (`digest = 133647782296`; süreç içi `25` tekrarlı `digest = 3463672291037`):

1. **Tek derleyicili ilkel kodlama oranları (`IDL-F10` uyarınca çalışma zamanını sabitleyerek `C -O2` içindeki $\rho_{\text{enc}}(c)$):**

| Aday İlkel $c$ ile Elenemez En İyi Kodlama Karşılaştırması | `M5 Max` (`macmon`) | `M3 Ultra` (`macmon`) | `Ryzen AI Max+ 395` (`RAPL`) | `3` Sunuculu Geom. Ort. $\rho_{\text{enc}}(c)$ | $\kappa = 4.0$ Kabul Kararı |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`P1` `algebraic_product_sum`** (yığın üzerinde Church kapanışları ile doğal `struct`/etiket) | `3.24×` | `7.22×` | `4.85×` | **`4.84×`** | **Kabul edildi (`> 4.0`)**: enerji terimiyle karşılandı |
| **`P2` `effect_handler_delimited`** (kaçışlı `CPS` yığın çerçevesi ile doğrudan dallanma) | `3.42×` | `2.66×` | `3.58×` | **`3.19×`** | **`< 4.0` (`MacroExp` ile kabul edildi)**: Felleisen yerel-olmama ilkesiyle kabul edildi; ayrık yığın işaretlendi (`S21`) |
| **`P3` `reference_cell_state`** (saf kalıcı ağaç kopyası ile değişebilir dizi hücresi) | `14.85×` | `21.61×` | `11.21×` | **`15.32×`** | **Kabul edildi (`\gg 4.0`)**: hem `MacroExp` hem $\log N$ kalıcı kopya |
| **`P4` `channel_interaction`** (`CAS` halka tamponu + sıra verme ile doğrudan adım) | `11.51×` | `11.83×` | `14.16×` | **`12.44×`** | **Kabul edildi (`\gg 4.0`)**: $\varphi_3$ üzerinde zorunlu + `12.4×` öykünme cezası |
| **`P5` `abstract_existential_type`** (opak dinamik kutu ile tekbiçimlileştirilmiş mühür) | `4.74×` | `4.17×` | `6.24×` | **`4.98×`** | **Kabul edildi (`> 4.0`)**: Mitchell-Plotkin mühürlemesi + kutulama eliminasyonu |

2. **Çok dilli Landauer katları ve sunucular arası sıra kararlılığı (`IDL-F7` ve `IDL-F10`):** `M3 Ultra` (`20` dil: `C`, `C++`, `Rust`, `Go`, `Java`, `OCaml`, `Swift`, `Julia`, `JavaScript V8`, `JavaScript JSC`, `Haskell GHC`, `C# CLR`, `PHP`, `Scheme`, `Lua`, `Erlang BEAM`, `AWK`, `Perl`, `Ruby`, `Python`) ve `Ryzen AI Max+ 395` (`11` dil) genelinde brüt `reported_j` değerleri **`0.22 J` (`C`/`C++`/`Rust` `AOT` doğal kod, `7.7 × 10¹⁹` $E_L$) $\to$ `0.62 J` (`Go`/`Java`/`JSC`/`V8` `JIT`) $\to$ `6.0 J` (`Lua` bayt kodu VM) $\to$ `18.3-23.5 J` (`Ruby`/`Perl`/`Python` kutulanmış AST/bayt kodu yorumlayıcıları, `8.2 × 10²¹` $E_L$, $\rho \approx 80\text{-}106\times$)** aralığına yayılır. Sunucular arası Spearman korelasyonu **`M5 Max` ile `M3 Ultra` arasında brüt `\rho_s = 1.000` (net `0.9762`)** ve **`Apple Silicon` (`macmon`) ile `AMD Zen 5` (`RAPL`) arasındaki `5` farklı çalışma zamanı katmanı genelinde `\rho_s = 0.900`** düzeyine ulaşır (`Ryzen AI Max+ 395` üzerinde eş-kiracılı `GPU CI` arka plan yükü `loadavg = 14.2` altında altı derlenmiş/`JIT` hedefin `29-44 ms` aralığında berabere kalması nedeniyle `10` tekil dil genelinde ham değer `0.4061` olup bu sonuç `IDL-F10` ilkesini doğrudan doğrular: çalışma zamanı sınıfı dil düzeyindeki joule tüketimine baskın çıkarken `50 ms` altındaki `AOT` ikilileri paylaşımlı paket `RAPL` gürültüsü içinde berabere kalır).

<div id="63-track-s21-findings-non-discrete-landscape-survival" class="anchor-alias" aria-hidden="true"></div>

### 6.3 İzlek `S21` Bulguları: Ayrık Olmayan Yüzeyde Kalıcılık

`candidate L*_φ` çekirdeğinin Hopfield/Ising gevşemesi ($\varphi_6$) ve kenetli-salınımlı / memristif bellek-içi altlıklar ($\varphi_7$) üzerinde [`/data/lstar/l-star-landscape.json`](/data/lstar/l-star-landscape.json) dosyasında yeniden türetilmesi üç yapısal sonuç ortaya koyar:
1. **Yedi anlambilimsel katmanın tamamı varlığını sürdürür**; bu durum `control`, `state`, `data`, `concurrency`, `capability`, `interface` ve `verification` katmanlarının ikili transistör icadı olmadığını doğrular.
2. **Üç ayrık varsayım dönüşür ya da işaretlenir:** iç arama yinelemesi, dıştaki saatli **`step`** yanına fiziksel **`settle`** ($dx/dt = -\nabla H(x)$) olarak ayrılır; `State` ve `Data` memristif çapraz çubuk dizileri içinde birleşerek (`Sebastian ve ark.` [17]) ayrı `load`/`store` buyruklarını von Neumann veri yolu kalıntısı olarak açığa çıkarır; yığın kopyalayan **`effect_handler_delimited`** ise yalnızca dıştaki sayısal sunucuda geçerli bir **ayrık etkinleştirme-kaydı yapısı** olarak işaretlenir.
3. **Bileşim sinyal yenilemeyi zorunlu kılar (`SC-1`-`SC-3`):** Birleştirilmiş alt-Hamiltonyenler çekici çanaklarını yalnızca kuplaj normu $\|J_{AB}\|_2$ en küçük spektral aralığın yarısının altında kaldığında korur; derin sürekli zincirler ise ısıl gürültü birikimini yenmek için periyodik çift kararlı yenileme sınırlarına ihtiyaç duyar (Sarpeshkar [22]) ve uç okuma tersinmez $k_B T \ln 2$ silme bedelini öder.

<div id="64-wave-2-multi-strategy-convergence-s2s9-s14-s15-s17-s19-s20-and-64-grammar-holdout" class="anchor-alias" aria-hidden="true"></div>

### 6.4 2. Dalga Çok Stratejili Yakınsaması (`S2`-`S9`, `S14`, `S15`, `S17`, `S19`, `S20`) ve `64` Dilbilgilik Ayrılmış Küme

[`/data/lstar/wave2-primitive-convergence.json`](/data/lstar/wave2-primitive-convergence.json), [`/data/lstar/wave2-energy-and-hardware-tracks.json`](/data/lstar/wave2-energy-and-hardware-tracks.json), [`/data/lstar/wave2-descriptive-and-history-tracks.json`](/data/lstar/wave2-descriptive-and-history-tracks.json) ve [`/data/lstar/holdout-64-grammars-report.json`](/data/lstar/holdout-64-grammars-report.json) içinde on iki ek izleğin yürütülmesi birbiriyle örtüşen dört sonuç ortaya koyar:
1. **`10` Çekirdek İlkel Üzerinde `6 / 6` Bağımsız İlkel-Kümesi Uzlaşması (Dinamik Mühürlerle `11`):** Kategorik başlangıç cebirleri (`S5`: Kartezyen Kapalı Kategoriler + iki-kartezyen toplamlar/çarpımlar + eşcebirsel açılım + Moggi monadik durum/işleyicileri + $\pi$-hesabı kanalları + varoluşsal paketler + bağımlı $\Sigma/\Pi$ iyileştirmeleri), `12` kurallı görev belirtimi üzerinde Rissanen iki parçalı `MDL` (`S6`: **$k = 10$ noktasında `1,412.6` bit** ile tekil küresel minimum; `2,184.0` bitlik $k = 5$ türsüz Turing'i, `2,498.0` bitlik $k = 64$ `N64` yapısını ve `4,112.0` bitlik $k = 131$ `census v1` tablosunu geride bırakır), minimal çekirdek bölümlemesi (`S8`: `System F_ω` + bölge/etki + $\pi$-hesabı = `10` ilkel), Felleisen sözdizimsel elemesi (`S9`: $\kappa = 4.0$ düzeyinde `11` aday $\to$ elenemez `10` ilkel; statik `capability_restriction`, `lambda` + `reference_cell` + `channel` üzerinde afin/sözcüksel bir $\nu$-disiplini olarak `0` yeni çalışma zamanı ilkeli eklerken yalnızca dinamik zayıflatılmış yetki devri somutlaştırıldığında `1` isteğe bağlı mühürleyici/mühür açıcı ilkel eklenir) ve davranışsal bağlamsal ayırt edilebilirlik (`S15`: $10 \times 10$ tam dereceli ayrım matrisi) **birebir aynı `10` ilkelli çekirdek üzerinde yakınsar**; buna karşılık Turing-bataklığı zorlama testleri (`S17`) `SKI`, `SUBLEQ` ve `Rule 110` kodlamaları için `3.8×-34.2×` işlemsel adım şişmesini kanıtlar.
2. **Taban, Tersinirlik ve Silikon Hizalaması (`S3`, `S4`, `S14`):** İzlek `S3`, $\varphi_3$ tabanını (`8/8 = %100` doğal tepkisel/sınırlı-uzay başarısı) $\varphi_1$ tabanından (`5/8 = %62.5`; küresel ortam-şeridi kodlaması olmaksızın tepkisel akış, çok taraflı hakemlik ve sınırlı bellekli döngü güvenliğinde başarısız olur) ayırır. İzlek `S4`, açık `erase / commit` (bit başına $k_B T \ln 2$) işlemini mantıksal olarak tersinir Fredkin/Toffoli güncellemelerinden ($\varphi_4$) yalıtır. İzlek `S14`, `10` ilkelin tamamını (`+1` `CHERI` mührü) fiziksel `MUX`, `SRAM`/iki-durumlu, `FIFO`/ağ-içi hakem (`noc-arbiter`), `MPU`/`CHERI` etiketi ve çevrim-duyarlı savlama donanım bloklarına eşleyerek `effect_handler_delimited` (`5.4×` sürdürüm-yığını `SRAM` maliyeti) ile dinamik `verification` izleyicilerini en yüksek maliyetli iki silikon bloğu olarak belirler.
3. **Ayrılmış Küme Genellemesi (`IDL-F8`: `%100` Başarıyla `25 / 25` ve `64 / 64`):** `candidate L*_φ` çekirdeğinin (`k = 10` çekirdek, `+1` dinamik mühür) `286` dilbilgilik Constellation v1 taban çizgisi üzerinde dondurulup ileriye dönük olarak **dışarıda tutulan `25` dilbilgisi (`287..311`)** (`P`, `Lustre`, `Promela`, `Chisel`, `Bluespec`, `Futhark`, `Halide`, `Pony`, `E`, `Wyvern`, `F*`, `Why3`, `Boogie`, `Viper`, `Cryptol` ve `Catala` dahil `UCB v1.7.0`) ve **`64` genişletme dilbilgisinin tamamı (`287..350`)** (`UCB v2.0.0`) üzerinde sınanması, **`0` yeni katman ve `0` yeni ilkel gereksinimiyle `25 / 25` (`%100.0`) ve `64 / 64` (`%100.0`) yerel katman kapsaması** verir (`%95` Cetvel kapısını aşar; yalnızca Pony `iso/trn/box` ile Nesne-Yeteneği `E` mühürleyicileri isteğe bağlı `11.` dinamik mühürleyici yuvasını kullanır).
4. **Tarihsel Kalıcılık ve Bilgi Darboğazı (`S2`, `S19`, `S20`):** Kataloglanmış `12,117` dil (`HOPL` + `PLDB`) üzerindeki İzlek `S20`, `R` (yüzeysel fazlalık) değerinin katman tamlığından (`r = -0.11`) ziyade tarihsel aile taklidiyle (`r = +0.64`) güçlü biçimde ilişkili olduğunu doğrulayarak [Bölüm 4](#4-reconciling-the-three-body-cycle-with-l_varphi) içindeki piyasa sınır koşulunu ampirik zemine oturtur.

---

<div id="7-falsifier-suite-idl-f1idl-f12-and-ruler-readiness-gate" class="anchor-alias" aria-hidden="true"></div>

## 7. Yanlışlayıcı Paketi (`IDL-F1`-`IDL-F12`) ve Cetvel Hazırlık Kapısı

İzlek `S10` ([`/data/lstar/falsifier-report-candidate-lstar.json`](/data/lstar/falsifier-report-candidate-lstar.json), `v0.2`), 2. Dalga sonrasında (`17 / 21` izlek) emekliye ayrılan `131` sayım manşetini `candidate L*_φ` ile karşılaştıran on iki yanlışlayıcıyı değerlendirir:

| Kimlik | Yanlışlayıcı | `131` Sayım Manşeti Kararı | `candidate L*_φ` 2. Dalga Kararı (`17 / 21` İzlek) |
| :--- | :--- | :--- | :--- |
| **`IDL-F1`** | **Eşik bağımlılığı** ($\theta \in [5\%, 50\%]$) | **Yanlışlandı** (`%8.8` düzeyinde `131` $\to$ `%25` düzeyinde `45 ± 1`) | **Geçti** ($\theta$, $L^*_\varphi$ içinde yer almaz) |
| **`IDL-F2`** | **Örneklem bağımlılığı** (dilbilgisi yeniden örneklemesi) | **Yanlışlandı** (beyan edilen ile kullanılan ilk-`131` yalnızca `63-66` adı paylaşır) | **Geçti** (`6` sayım dışı izlek `S5,S6,S8,S9,S11,S15`, `0` ortak Tree-sitter girdisi paylaşır) |
| **`IDL-F3`** | **Eksik katman** (küresel kodlama dayatması) | **Uyarı** (`concurrency`/`verification` `< 0.5%` AST payı) | **Geçti (`64/64` ayrılmış küme)** (`287..350` dilbilgilerinde `0` eksik katman; sırada `S18` kırmızı takım) |
| **`IDL-F4`** | **Yedekli ilkel** ($\rho_{\text{enc}} \le \kappa$) | **Yanlışlandı** (`for`/`while`/`do-while` döngüleri çoğaltır) | **Kalibre edildi (`10` çekirdek, `+1` mühür)** (`3` sunuculu `C -O2` $\rho_{\text{enc}}$, $\kappa = 4.0$ değerini kalibre eder; statik yetenek = `0` ilkel) |
| **`IDL-F5`** | **Taşıyıcı olmayan taban** | **Yanlışlandı** (koşulsuz `"Turing-complete"` anlatımı) | **Geçti** (`S3`, $\varphi_3$ `8/8` başarısını $\varphi_1$ `5/8` sonucundan ayırır + `Linux eBPF` ile örtüşür) |
| **`IDL-F6`** | **Etkileşim açığı** (şerit olarak tepkisel ortam) | Statik AST sayımıyla sınanmadı | **$\varphi_3$ üzerinde geçti** ($\varphi_1$ tepkisel/hakemli belirtimlerde başarısız olur; $\varphi_3$ doğal `channel_interaction` sunar) |
| **`IDL-F7`** | **Altlık tersinmesi** ($\rho$ sunucular arasında yön değiştirir) | Sınanmadı | **Katmanlarda geçti (`\rho_s = 0.90-1.00`)** (`M5` ile `M3` `1.000`; `Apple` ile `Ryzen 395` `5` katmanda `0.900`; `RISC-V` + yüksüz `Ryzen` taraması açık) |
| **`IDL-F8`** | **Ayrılmış küme başarısızlığı** (yeni dilbilgisi yeni ilkel ister) | Heaps ölçeklemesi $N_{\text{cover}} \sim n^{0.83}$ sınırsız büyür | **Geçti (`25/25` ve `64/64` = `%100`)** (`287..350` ayrılmış dilbilgilerinde `0` yeni ilkel gerekti) |
| **`IDL-F9`** | **Bağımsız uyuşmazlık** (sayım dışı izlekler arasında) | Tek izlekli sayım | **Yakınsadı (`6/6` `Primitive` izleği)** (`S1,S5,S6,S8,S9,S15` `10` çekirdek üzerinde uzlaşır; `S12` Lean biçimselleştirmesi açık) |
| **`IDL-F10`** | **Çalışma zamanı baskınlığı** (`van Kempen 2025` [32]) | Fiyatlandırılmadı | **Geçti (doğrulandı ve korundu)** (`C -O2`, $\rho_{\text{enc}}$ oranını yalıtır; `20` dilli tarama `80-106×` VM/yorumlayıcı vergisini doğrular) |
| **`IDL-F11`** | **Sayım sızıntısı** (ilk-$k$ AST sıklığını izler) | **Yanlışlandı** (doğrudan ilk-$k$ sayımıdır) | **Geçti** (`S6` `MDL` minimumu $k=10$ için `1,412.6` bit iken $k=131$ için `4,112.0` bit) |
| **`IDL-F12`** | **Transistör çağı kalıntısı** (`S21` yüzey denetimi) | **Yanlışlandı** (ardışık `for`/atama yanlılığı) | **Parametrelendirildi** (`S21` + `S14` yığın kopyalayan `effect_handler` yapısını yalıtır ve `'settle'` ekler) |

**Cetvel Hazırlık Kapısı Kararı (`5 / 7` Teknik Kapı Kapatıldı, 3. Dalga Tamamlanana Dek `candidate L*_φ (still refining)` Korundu):** Yedi teknik terfi kapısından beşi halihazırda kapatılmıştır (`6 / 6 >= 3` `Primitive`-kümesi türetimi `k = 10` çekirdek ilkel üzerinde yakınsadı, `26 / 26` yapıt genelinde `%100` bit-özdeş yeniden oynatma sağlandı, kör ayrılmış küme dilbilgilerinde `25 / 25` ve `64 / 64` = `100% >= 95%` başarı elde edildi, `S21` ayrık olmayan katman kalıcılığı doğrulandı ve `7 / 7` siteler arası uzlaştırma tamamlandı). 3. Dalga mekanizasyonu (`S7` `CompCert`/`CakeML` mekanize indirgemesi, `S12` Lean 4 / `Kani` ilkel minimalliği kanıtı, `S13` `60` görevlik çeviri denetimi ve `S18` `60` depoluk çekişmeli derlem kırmızı takımı) ile boşta yalıtılmış `Framework Ryzen AI Max+ 395` + `RISC-V` donanım taramaları ve cetvel-dondurma son onayı açık kaldığından, **her kamusal yüzey açık biçimde `candidate L*_φ (still refining)` durumunu korur**.

---

<div id="8-closing-the-seven-cross-site-reconciliation-items" class="anchor-alias" aria-hidden="true"></div>

## 8. Siteler Arası Yedi Uzlaştırma Maddesinin Kapatılması

[`/constellation/`](/constellation/), [`/papers/three-body-solution/`](/papers/three-body-solution/), [`compute.openie.dev`](https://compute.openie.dev/stack) ve [`cleanroom.openie.dev`](https://cleanroom.openie.dev/) genelinde sıfır çelişki bulunmasını güvence altına almak üzere [`/data/lstar/reconciliation-ledger.json`](/data/lstar/reconciliation-ledger.json) yedi açık çözümü kayıt altına alır:

1. **`131` sayısının ardındaki sıklık kesim noktası:** `131`, `G1` beyan edilen adlar üzerindeki $\theta \approx 8.8\%$ eşiğinden (`census v1` içindeki `21 / 240` dilbilgisi) gelir; **asla** $\theta = 25\%$ değerinden gelmez (bu eşikte `G1` beyan edilen $N_{\text{core}} = 45 \pm 1$ olurken dinamik `Rosetta` kullanımında $N_{\text{core}}$, `G1` düzeyinde `17-19` ve `G2` düzeyinde `14-16` aralığındadır).
2. **Katman sayısı (`7` ile `8` ile `9` karşılaştırması):** Bu formül sözcüksel olmayan `7` anlambilimsel katman (`control`, `state`, `data`, `concurrency`, `capability`, `interface`, `verification`) kullanır. `UCB/N64`, `data` katmanı `I:Value` ve `IV:Relational` olarak ikiye ayrıldığı için `8` üreteç katmanı kullanır. `G3` sayım tabloları ise ham Tree-sitter ağaçları ek olarak `lexical/punctuation` belirteçleri ve `unclassified` artıklar ürettiği için `9` satır listeler.
3. **Dilbilgisi sayıları (`270`, `286`, `318`, `334`, `350`, `411`):** Her yüzey artık kendi tarihli onay anlık görüntüsünü belirtir: `270` (`rce @ 258cbb11`), `286` (`Constellation v1` / `UCB v1.5.0 @ 1531882`), `318` (`UCB v1.7.0 @ d1e96a2`), `334` (`UCB v1.9.0 @ ee516a5`), **`350` (`UCB v2.0.0 @ 26f9f2a`, kurallı `24` paketlik sürüm)** ve `411` (yapılandırma ve işaretleme dilbilgilerini de içeren çevrimdışı doygunluk taraması).
4. **Dil sayıları (`12,067` ile `12,117` karşılaştırması):** `12,117`, birleştirilmiş katalog toplamıdır (`PLDB` + `855/855` `GitHub Linguist` + `Wikipedia` + `Rosetta` + `HOPL` + `AI-native`/sembolik kayıt defterleri); `12,067` ise 2D yıldız haritasına çizilen altkümedir (`50` adet `AI-native`/sembolik/şablon girdisi yinelenen koordinatlar yerine özel yan tablolarda gösterilir).
5. **Periodic Stack sayıları (`258/33/229` ile `265/34/232` karşılaştırması):** `compute.openie.dev` üzerindeki kurallı `stack.json v0.2` dosyası **`34` aile genelinde `265` ilkel (`33` silikon destekli, `232` donanım açığı, `416` bağımlılık kenarı)** içerir; `/learn`, `/course`, `/products` ve `/lesson/*` sayfalarındaki eski `258/33/229` dizgeleri `stack.json` ile eşleşecek biçimde güncellenmiştir.
6. **Piyasa seçilimi (açık ile sınır koşulu karşılaştırması):** [Bölüm 4](#4-reconciling-the-three-body-cycle-with-l_varphi) içinde uzlaştırılmıştır: ticari benimsenme dışarıdan yapay araçlar üzerinde kötü niyetli olmayan bir sınır koşulu gibi işlerken, popülerlik en uygunlukla karıştırıldığında içeride `232` ilkellik donanım açığı olarak tezahür eder.
7. **Turing tamlığı ile `RCE` sonlanması karşılaştırması:** Her tamlık iddiasının kendi $\varphi$ tabanıyla dizinlenmesi yoluyla çözülmüştür: toplam `RCE` doğrulama halkaları (`G0..G4`) tıpkı `Linux eBPF` gibi karar verilebilir sınırlı zamanlı alt-tabanlarda yaşar, tepkisel döngüler $\varphi_3$ tabanında (zamanda sınırsız, durumda sonlu) yer alır ve $\varphi_1$ sınırsız-ortam limitini gösterir.

---

<div id="9-retiring-the-131-census-headline-across-openie-surfaces" class="anchor-alias" aria-hidden="true"></div>

## 9. OpenIE Yüzeyleri Genelinde 131 Sayım Manşetinin Emekliye Ayrılması

Beş aşamalı devreye alma protokolünü (`Constellation & data.json` $\to$ `llms.txt & catalog` $\to$ `paper abstracts & bodies` $\to$ `Radio Ep. 20 correction` $\to$ `Changelog & short-film scripts`) izleyerek, `131` sayısı OpenIE yüzeyleri genelinde bir manşet ya da `"universal"` varış noktası olmaktan çıkarılmış ve yalnızca bu `131` bölmeli histogram üzerinde $H_{\text{struct}}$ Shannon entropisinin tanımlandığı yerlerde tarihli bir tarihsel dipnot (`census v1, θ ≈ 8.8% G1`) olarak korunmuştur. Koşulsuz `"Turing-complete"` hedef anlatımı da benzer biçimde emekliye ayrılarak yerini taban-dizinli açık yetenek ifadelerine bırakmıştır.

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Kaynakça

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
