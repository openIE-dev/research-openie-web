---
title: "Üç Cisim Çözümü"
deck: "Bilgisayar sistemlerindeki arızalara ilişkin arayüz tanısının bir mühendislik reçetesine dönüştürülmesi: insanlar, yazılım (kodlanmış kuram olarak diller) ve kısıtlayıp seçen bir etmen olarak donanım arasında yönlü bir döngü; Language Constellation ve Periodic Stack ile ölçülen, joule ve Landauer çarpanlarıyla fiyatlandırılan ve niyet-dil, dil-doku ile piyasa seçimi açıkları boyunca kapatılan yapı."
lang: "tr"
source: "three-body-solution"
complete: true
---

<div id="the-three-body-solution" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="Tanımlanan kısaltmalar ve simgeler">
  <li>AGI: Yapay Genel Zeka (Artificial General Intelligence)</li>
  <li>AGX: Otonom Makineler Grafik ve Hesaplama Modülü</li>
  <li>AMI: American Microsystems, Inc.</li>
  <li>FORM: Sembolik İşleme Sistemi FORM</li>
  <li>GF180: GlobalFoundries 180 nanometre açık üretim düğümü</li>
  <li>GP: Sayılar Kuramı Hesaplayıcısı GP</li>
  <li>IEEE: Elektrik ve Elektronik Mühendisleri Enstitüsü</li>
  <li>KB: Kilobayt</li>
  <li>NVIDIA: NVIDIA hızlandırılmış hesaplama donanımı</li>
  <li>PARI: PARI sayılar kuramı bilgisayar cebiri sistemi</li>
  <li>SG13G2: IHP 130 nanometre SiGe BiCMOS açık üretim düğümü</li>
  <li>SKY130: SkyWater 130 nanometre açık CMOS üretim düğümü</li>
  <li>API: Uygulama Programlama Arayüzü</li>
  <li>ASIC: Uygulamaya Özgü Tümleşik Devre</li>
  <li>AST: Soyut Sözdizimi Ağacı</li>
  <li>BLAKE3: BLAKE3 kriptografik özet fonksiyonu</li>
  <li>BLC: İkili Lambda Kalkülüsü</li>
  <li>BOND: BondWord bileşimsel arayüz yanlışlayıcı ailesi</li>
  <li>C2: İyi temellendirilmiş döngü varyantı ve saat atomu</li>
  <li>C4: Açık hızlı-başarısızlık koruma atomu</li>
  <li>C25: Texas Instruments TMS320C25 sayısal işaret işlemcisi</li>
  <li>CAS: Karşılaştır-ve-Değiştir eşgüdümü ve İçerik Adresli Depolama</li>
  <li>CDC: Değişen Veri Yakalama ve Saat Alanı Geçişi</li>
  <li>CI: Güven Aralığı</li>
  <li>CID: İçerik Tanımlayıcısı</li>
  <li>CLBG: Computer Language Benchmarks Game</li>
  <li>CMOS: Tamamlayıcı Metal-Oksit-Yarıiletken</li>
  <li>CPU: Merkezi İşlem Birimi</li>
  <li>GPU: Grafik İşlem Birimi</li>
  <li>DAG: Yönlü Çevrimsiz Çizge</li>
  <li>DBSP: Veritabanı Akış İşlemcisi artımlı görünüm bakımı</li>
  <li>DC: Doğru Akım</li>
  <li>DFS: Derinlik Öncelikli Arama</li>
  <li>DOI: Dijital Nesne Tanımlayıcısı</li>
  <li>DRAM: Dinamik Rastgele Erişimli Bellek</li>
  <li>DSP: Sayısal İşaret İşleme</li>
  <li>E0: Yetenek ve sınır koruma atomu</li>
  <li>E1: Giriş tanım kümesi koruma atomu</li>
  <li>E2: Etki zarfı koruma atomu</li>
  <li>E3: Kaynak kotası koruma atomu</li>
  <li>E4: Yalıtım sınırı koruma atomu</li>
  <li>E5: Sır sıfırlama atomu</li>
  <li>E7: Onaylama koruma atomu</li>
  <li>EARS: Gereksinim Sözdizimine Kolay Yaklaşım (Easy Approach to Requirements Syntax)</li>
  <li>ECST: Avrupa Konuşma Teknolojisi Konferansı</li>
  <li>EDN: Electrical Design News</li>
  <li>FFT: Hızlı Fourier Dönüşümü</li>
  <li>FNV: Fowler-Noll-Vo özeti</li>
  <li>FPGA: Alanda Programlanabilir Kapı Dizisi</li>
  <li>G0: Ham düğüm türü ayrıntı düzeyi veya sabit zamanlı başvuru basamağı</li>
  <li>G1: Kurallılaştırılmış yapı adı ayrıntı düzeyi</li>
  <li>G2: Kavram sözlüğü ayrıntı düzeyi</li>
  <li>G3: Katman düzeyi ayrıntı düzeyi</li>
  <li>G4: Dördüncü sınırlı doğrulama halkası</li>
  <li>GC: Çöp Toplama</li>
  <li>GEMM: Genel Matris Çarpımı</li>
  <li>GF: Yapısal alan-rol imzası ayrıntı düzeyi</li>
  <li>HIL: Döngüde Donanım (Hardware-in-the-Loop)</li>
  <li>HLDS: Üst Düzey Veri Yapısı</li>
  <li>HMI: İnsan-Makine Arayüzü</li>
  <li>I1: Ayak izi homomorfizması değişmezi</li>
  <li>I2: Katmana yerel yazmalar değişmezi</li>
  <li>I3: Eksiksiz aracılık değişmezi</li>
  <li>I4: Tanık tiplemesi değişmezi</li>
  <li>I5: Kurallı biçim biricikliği değişmezi</li>
  <li>IC: Tümleşik Devre</li>
  <li>ILP: Tamsayılı Doğrusal Programlama</li>
  <li>INA238: Texas Instruments INA238 hassas güç izleyici</li>
  <li>INA260: Texas Instruments INA260 hassas akım ve güç izleyici</li>
  <li>INA3221: Texas Instruments INA3221 üç kanallı şönt izleyici</li>
  <li>IPC: Çevrim Başına Buyruk Sayısı</li>
  <li>IR: Ara Temsil</li>
  <li>ISA: Buyruk Kümesi Mimarisi</li>
  <li>ISLE: Buyruk Seçimi ve İndirgeme İfadeleri</li>
  <li>JEPA: Ortak Gömmeli Öngörücü Mimari</li>
  <li>LLM: Büyük Dil Modeli</li>
  <li>LSP: Dil Sunucusu Protokolü</li>
  <li>LUT: Başvuru Tablosu</li>
  <li>LUT6: Altı Girişli Başvuru Tablosu</li>
  <li>M6: Köken etiketli enerji makbuzu atomu</li>
  <li>MCP: Model Bağlam Protokolü (Model Context Protocol)</li>
  <li>MCU: Mikrodenetleyici Birimi</li>
  <li>MDL: En Küçük Betimleme Uzunluğu</li>
  <li>MHz: Megahertz</li>
  <li>MLIR: Çok Düzeyli Ara Temsil</li>
  <li>N64: 64 Elemanlı En Küçük Taban Çekirdeği</li>
  <li>N90: Derlem kullanımının yüzde 90'ını kapsayan yapı sayısı</li>
  <li>N95: Derlem kullanımının yüzde 95'ini kapsayan yapı sayısı</li>
  <li>N99: Derlem kullanımının yüzde 99'unu kapsayan yapı sayısı</li>
  <li>NASA: Ulusal Havacılık ve Uzay Dairesi</li>
  <li>NBER: Ulusal Ekonomik Araştırma Bürosu</li>
  <li>NEC: Nippon Electric Company</li>
  <li>OEIS: Çevrimiçi Tamsayı Dizileri Ansiklopedisi</li>
  <li>OLTP: Çevrimiçi Hareket İşleme</li>
  <li>OOPSLA: Nesne Yönelimli Programlama, Sistemler, Diller ve Uygulamalar</li>
  <li>PACMPL: Programlama Dilleri Üzerine ACM Bildirileri</li>
  <li>PG18: PostgreSQL 18</li>
  <li>PL: Programlama Dili</li>
  <li>PMIC: Güç Yönetimi Tümleşik Devresi</li>
  <li>QMA: Kuantum Merlin-Arthur karmaşıklık sınıfı</li>
  <li>R5: Veri akışı ve çizelge sentezi artık ekseni</li>
  <li>R7: Kriptografik çerçeveleme ve özet atomu</li>
  <li>RAPL: Running Average Power Limit</li>
  <li>RCE: Reality Code Engine</li>
  <li>RFU: Artık Doku Kullanımı (Residual Fabric Utilization)</li>
  <li>RISC-V: İndirgenmiş Buyruk Kümeli Bilgisayar Beş</li>
  <li>S4: Sınırlı önbellek taşıyıcı atomu</li>
  <li>S5: Yalnızca eklemeli monoton günlük atomu</li>
  <li>S6: İçsel halka durumu taşıyıcı atomu</li>
  <li>SDF: Eşzamanlı Veri Akışı</li>
  <li>SF: Ölçek Çarpanı</li>
  <li>SI: Uluslararası Birimler Sistemi</li>
  <li>SKI: S, K, I birleştirici kalkülüsü</li>
  <li>SOS: Yapısal İşlemsel Anlambilim</li>
  <li>SPRU011: Texas Instruments TMS320 Ailesi Geliştirme Desteği Başvuru Kılavuzu</li>
  <li>SQL: Yapılandırılmış Sorgu Dili</li>
  <li>SRAM: Statik Rastgele Erişimli Bellek</li>
  <li>SURF: Özlü Aralık Süzgeci (Succinct Range Filter)</li>
  <li>SWE: Yazılım Mühendisliği</li>
  <li>TBP: Öncül Üç Cisim Problemi yanlışlayıcı ailesi</li>
  <li>TBS: Üç Cisim Çözümü yanlışlayıcı ailesi</li>
  <li>TI: Texas Instruments</li>
  <li>TLA: Eylemlerin Zamansal Mantığı</li>
  <li>TMS320: Texas Instruments TMS320 sayısal işaret işlemcisi ailesi</li>
  <li>TMS32010: Birinci nesil ticari Texas Instruments TMS320 işlemcisi</li>
  <li>TMS32020: İkinci nesil Texas Instruments TMS320 işlemcisi</li>
  <li>TMS320C25: CMOS Texas Instruments TMS320C25 işlemcisi</li>
  <li>TOPS: Saniye Başına Tera-İşlem</li>
  <li>TPC: Transaction Processing Performance Council</li>
  <li>TPS: Saniye Başına Hareket Sayısı</li>
  <li>TS: TypeScript</li>
  <li>UCB: Evrensel Kodlama Tabanı</li>
  <li>V2: Açık toplam-varyant eleme atomu</li>
  <li>V7: Açık kodek bijeksiyon atomu</li>
  <li>VAULT16: On altı bankalı altmış dört kilobaytlık LUT6 SRAM kasası</li>
  <li>VIN: Giriş besleme gerilimi hattı</li>
  <li>WASM: WebAssembly</li>
  <li>WAT: WebAssembly Metin biçimi</li>
  <li>WCET: En Kötü Durum Yürütme Süresi</li>
</ul>

*Revizyon 26f9f2a (Wave-15), 3 Aralık 2026. [AGI Arayışı Bilgisayar Bilimindeki Üç Cisim Problemini Çözüyor](/papers/three-body/) çalışmasının devamı. Eşlikçi gerçekleştirmeler: [Evrensel Kodlama Tabanı (`UCB v2.0.0 @ 26f9f2a`)](/papers/universal-coding-basis/) · [Çalışma #35 (`candidate L*_φ`)](/papers/ideal-language-derivation/) · [Rehberli Laboratuvar #23](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar) · [Yineleme Kiti #25](/replication/#ucb-v2-0-threebody-arrive-lstar) · [Commons Scholar `v93` (`/threebody`)](https://scholar.askdavidc.ai/threebody).*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Özet

Öncül çalışma olan [*AGI Arayışı Bilgisayar Bilimindeki Üç Cisim Problemini Çözüyor*](/papers/three-body/) [1], bilgisayar sistemlerindeki arızaları roller arasındaki denetlenmemiş devir teslim noktalarında konumlandırmıştı. Bu makale söz konusu tanıyı bir mühendislik reçetesine dönüştürür. Hesaplama durağan bir yığın değil, yönlü bir döngüdür: kuram önerir, dil kodlar ve donanım kısıtlayıp seçerek hem hayatta kalanları hem de silikonun inşa etmeyi reddettiklerini gözden geçirilmiş kuram olarak geri döndürür. Donanım edilgen bir zemin değil; kendi fiziksel kısıtlarına ve ticari teşviklerine sahip etkin bir etmendir. Bu reçetenin üç cismi **insanlar** (niyet ve alan modelleri), **yazılım** (kodlanmış kuram olarak diller) ve **donanımdır** (kısıtlayıp seçen hesaplama dokusu). Üç arıza kipi bunların arasındaki üç arayüz üzerine yerleşir: **niyet-dil açığı**, **dil-doku açığı** ve üreticilerin ilkel işlem tensörünün halihazırda müşteri tabanı bulunan ince dilimini (bugün derin öğrenme için yoğun matris çarpımını) finanse edip termodinamik açıdan üstün ilkelleri inşa edilmemiş bıraktığı **piyasa seçimi açığı**. İki açık ölçüm aracı dışlayıcı duvarlar gibi davranmaksızın bu döngüyü ölçer: [The Language Constellation](/constellation/) (kataloglanmış `12,117` dil içinden `411` normalize dilbilgisi; sınamaya tabi $N = 64$ dikgen üreteç çekirdeği üzerinde bir sıklık eşiği fonksiyonu $N_{\text{core}}(\theta, \gamma, \mathcal{S})$ aracılığıyla çekirdek yapı kümelerini türetir) ve [The Periodic Stack](https://compute.openie.dev/stack) (`34` cebirsel aileye yayılan `265` indirgenemez hesaplama ilkeli; bunların `33` hücresi piyasaya sürülmüş adanmış silikona sahipken `232` tanesi açık donanım boşluğu olarak kalmaktadır). İfade gücü, Landauer-normalize etkililik ve fazlalık kabul kapıları olarak değil, tanısal ölçüm araçları olarak işlev görür. Hesaplanabilir donanımda ilkellerin tamlığı yapısal bir rekabet hendeği oluşturur: `232` açığı kim kapatırsa, akış aşağı hesaplamayı tamamlanmaya kadar harcanan joule cinsinden o kazanır. Altı ön kayıtlı yanlışlayıcı (`TBS-F1` ile `TBS-F6` arası) ve dört açık kuramsal soru her iddiayı sınırlar.

**Yalın bir ifadeyle**

1. İlk üç cisim makalemiz büyük bilgisayar arızalarının *nerede* başladığını göstermişti: ekipler ve katmanlar arasındaki yazılı olmayan tahminlerde. Bu devam çalışması ise döngüyü onarmak için *ne inşa edilmesi gerektiğini* ortaya koyar.
2. Bilgisayar yongaları arka planda duran tarafsız tesisatlar değildir. Yonga üreticileri halihazırda yüksek hacimde satılan şeyi (şu anda yapay sinir ağları için matris matematiğini) üretir ve `265` temel hesaplama yapıtaşının `232` tanesini adanmış donanımdan yoksun bırakır. Silikonda neyin üretildiği ise daha sonra yazılımın ve araştırmacıların bir sonraki adımda neyi deneyeceğini sınırlar.
3. Dilleri Constellation ile ölçerek, eksik yonga işlemlerini Periodic Stack ile haritalayarak, her devir teslimi otomatik olarak denetleyerek ve işi joule ile Landauer birimleri cinsinden fiyatlandırarak döngünün her dönüşü daha da sıkılaşır; eksik yapıtaşları için donanım inşa eden taraf enerji ve hızda kazanır.

<div id="1-from-diagnosis-to-prescription" class="anchor-alias" aria-hidden="true"></div>

## 1. Tanıdan reçeteye

Öncül çalışma [1] yapısal bir tanı koymuştu: kendi içinde tutarlı katılımcılar (kuramcılar, yapımcılar ve kullanıcılar) denetlenmemiş sınırlar üzerinden belirtimler, ikili dosyalar ve işletimsel geri bildirim alışverişinde bulunduğunda, birimlerdeki, sayısal zarflardaki veya buyruk sözleşmelerindeki küçük uyuşmazlıklar her tüketici katman boyunca yukarı doğru yayılır (Mars Climate Orbiter [2]; Ariane 5 Uçuş 501 [3]; Hyrum gözlemi [4]; sızdıran soyutlamalar [5]; gereksinim-alan açıkları [6]). Örgütsel aynalama [7], bilgi gizleyen tasarım kuralları [8] ve Lagrange'ın eş-dönüşlü üç cisim dengelerinden [9, 10] yararlanan o çalışma, her sınır yüklemini denetlemenin düzeltmeleri yapıldıkları düzeye hapsettiğini göstermişti ([`/papers/three-body/`](/papers/three-body/), Önerme 1 ile 5 arası).

Ne var ki alttaki hesaplama altlığının kendisi hareket halindeyken tek başına tanı bir mühendislik grubuna ne inşa edeceğini söylemez. Hesaplamayı üst üste dizilmiş üç katman gibi ele almak, döngüyü kapatan geri dönüş kenarını dışarıda bırakır. Uygulamada hesaplama **yönlü bir döngü** olarak işler:

$$\text{Theory proposes} \;\longrightarrow\; \text{Language encodes} \;\longrightarrow\; \text{Hardware constrains-and-selects} \;\longrightarrow\; \text{Revised theory.}$$

Donanım, yazılımın altında edilgen biçimde bekleyen sabit bir zemin değildir. Silikon hem fiziksel sınırlar hem de ticari sermaye tahsisi yoluyla hangi soyutlamaların ucuza çalışacağını ve hangilerinin aç kalacağını seçer; Hooker bu düzeneği *donanım piyangosu* (*hardware lottery*) olarak adlandırmıştır [11]. Bu seçimler doğrudan kuramcıların bir sonraki adımda ne önereceğine geri beslenir. [1]'deki Lagrange yörünge koruma imgesini sürdürürsek, dinamik kararlılık ortak ve sürekli denetlenen bir çerçeve içinde tutulan her üç cisim arasındaki ilişkilere aittir. [Bölüm 2](#2-the-three-bodies-redefined), [Bölüm 3](#3-the-directed-cycle-and-the-ratchet), [Bölüm 4](#4-three-failure-modes-one-per-interface), [Bölüm 5](#5-the-constellation-as-the-map), [Bölüm 6](#6-expressiveness-efficacy-and-redundancy-as-measuring-tools), [Bölüm 7](#7-hardware-as-an-agent-constrains-and-selects), [Bölüm 8](#8-closing-all-three-gaps-completeness-as-a-moat), [Bölüm 9](#9-conclusion) ve [Bölüm 10](#10-open-questions-and-falsifiers) boyunca geliştirilen reçete, silikon ile matematik arasındaki piyasa seçimi kenarı dahil olmak üzere bu döngünün üç kenarının tamamını kapatır.

![İnsanlar, Yazılım (kodlanmış kuram olarak diller) ve Donanım (kısıtlayıp seçen doku) arasında yönlü bir döngü olarak hesaplama diyagramı; niyet-dil açığını, dil-doku açığını, piyasa seçimi açığını ve Language Constellation, Periodic Stack ile köken etiketli joule makbuzları tarafından sürülen merkezi konum koruma mandalını gösterir.](/figures/three-body-solution/directed-cycle-ratchet.svg)

*Şekil 1. Yönlü bir döngü ve konum koruma mandalı olarak Üç Cisim Çözümü. İnsanlar niyeti ve biçimsel modelleri önerir; Yazılım kuramı yapılandırılmış dil izdüşümleri olarak kodlar; Donanım fiziksel olarak kısıtlar ve ticari olarak seçer, hayatta kalan çalıştırmaları ve eksik hücre retlerini kuramı gözden geçirmek üzere geri döndürür. Kesikli kırmızı kutular üç arayüz arıza kipini, merkez çerçeve ise ölçüm araçlarını adlandırır.*

<div id="2-the-three-bodies-redefined" class="anchor-alias" aria-hidden="true"></div>

## 2. Üç cismin yeniden tanımlanması

Örgütsel arıza çözümlemesinden inşa edilebilir ölçüm araçlarına geçmek için üç cismi hesaplamayı taşıyan somut yapıtlar etrafında yeniden tanımlıyoruz: **insanlar**, **yazılım** (kodlanmış kuram olarak diller) ve **donanım** (kısıtlayıp seçen hesaplama dokusu). Öncül çalışmadaki rol tabanlı cisimlere (*kuramcılar*, *yapımcılar*, *kullanıcılar* [1]) geri eşleme, tam da **bire bir olmadığı** yerlerde aydınlatıcıdır:

| Bu reçetede yeniden tanımlanan cisim | Çekirdek yapıt ve etmenlik | Öncül çalışmadaki *Kuramcılar / Yapımcılar / Kullanıcılar* [1] ile ilişkisi | Eşlemenin bire bir olmadığı nokta |
|---|---|---|---|
| **1. İnsanlar** | Alan niyetini, matematiksel modelleri, güvenlik zarflarını ve görev hedeflerini taşıyan insan ve etmen özneler | *Kuramcıları* (modelleri başlatanlar) ve *Kullanıcıları* (görevleri başlatıp saha sonuçlarını gözlemleyenler) kapsar | Tek bir kişi veya otonom etmen dakikalar içinde bir modeli belirtmek ile çıktısını tüketmek arasında düzenli olarak geçiş yapar; niyet biçimsel kodlamadan önce burada yaşar |
| **2. Yazılım (Kodlanmış Kuram Olarak Diller)** | Biçimsel dilbilgileri, tip/etki kalkülüsleri, kurallı ara biçimler ve indirgeme derleyicileri | *Kuramcı* matematiğini yazılım *Yapımcıları* tarafından inşa edilip sürdürülen çalıştırılabilir gösterime kodlar | Bir programlama dili ne salt insan düzyazısıdır ne de çıplak silikondur; yüksek entropili niyetten deterministik durum geçişlerine uzanan bir iletişim kanalı [12] gibi davranan Donmuş Kuramdır |
| **3. Donanım (Kısıtlayan ve Seçen Doku)** | Transistörler, saatler, bellek sıradüzenleri, özelleşmiş veri yolları ve üretici ürün yol haritaları | Silikon *Yapımcıları* tarafından inşa edilir, *Kullanıcılar* tarafından fiziksel zarflar altında işletilir ve *Kuramcı* gündemlerini biçimlendirir [11] | Öncül çalışma donanımı kısaca "açık hale getirilmesi gereken bir arayüzler kümesi" olarak ele almıştı. Burada donanım, termodinamik tabanı ve üretici seçimi diğer ikisini etkin biçimde süzen tam haklı üçüncü bir cisimdir |

[Şekil 1](#1-from-diagnosis-to-prescription) içindeki her yönlü kenar işlemsel bir arayüzdür:

1. **Niyet $\to$ Dil (`People` $\to$ `Software`):** Alan gereksinimleri, fiziksel birimler ve değişmezler kodlanabilir bir dilbilgisine ve anlambilimsel çekirdeğe izdüşürülür.
2. **Dil $\to$ Doku (`Software` $\to$ `Hardware`):** Yapılandırılmış terimler bir buyruk kümesi, bellek sıralama veya yeniden yapılandırılabilir mantık sözleşmesi üzerinden fiziksel anahtarlara indirgenir.
3. **Doku $\to$ Kuram (`Hardware` $\to$ `People`):** Silikonun ucuza yürüttüğü şeyler ve uygulamayı reddettiği ya da erişilmez ölçüde pahalılaştırdığı şeyler, insan ve makine kuramcılarına ampirik maliyet işaretleri olarak geri dönerek hangi algoritmaların uygulanabilir göründüğünü yeniden biçimlendirir [11].

<div id="3-the-directed-cycle-and-the-ratchet" class="anchor-alias" aria-hidden="true"></div>

## 3. Yönlü döngü ve mandal

Döngünün $k$ geçişindeki bir hesaplama ekosisteminin durumunu $s_k = (\mathcal{A}_k, \mathcal{G}_k, \mathcal{C}_k)$ ile gösterelim; burada $\mathcal{A}_k$ üç kenar boyunca yer alan arayüz varsayımları kümesi, $\mathcal{G}_k \subseteq \{1, \dots, 265\}$ doğrulanmış donanımda veya sabit zamanlı başvuru dokusunda gerçekleştirilen indirgenemez hesaplama ilkellerinin altkümesi ve $\mathcal{C}_k$ köken etiketli enerji makbuzlarına sahip doğrulanmış yazılım moleküllerinin içerik adresli kataloğudur.

$k \to k+1$ geçişinde kuram aday soyutlamalar önerir, dil bunları yapılandırılmış terimlere kodlar ve donanım bileşik bir hayatta kalma süzgeci uygular:

$$\Phi_{\text{hw}} = \Phi_{\text{phys}} \cap \Phi_{\text{mkt}},$$

burada $\Phi_{\text{phys}}$ fiziksel korunumu, zamanlama kapanışını ve Landauer silme sınırını ($T$ sıcaklığında silinen her tersinmez bit başına $E_L = k_B T \ln 2$ [13, 14]) dayatırken, $\Phi_{\text{mkt}}$ üreticilerin hangi veri yollarını üretime gönderip piyasaya sürmeyi seçtiğini yansıtır. Ölçüm araçlarından yoksun bırakıldığında $\Phi_{\text{mkt}}$, matematiksel açıdan geçerli ve düşük enerjili tasarımları sırf yerleşik donanım bunların ilkellerine doğal destek sunmadığı için sessizce eler.

Üç arayüzün tamamı ölçülendirildiğinde ise her geçiş, [`/papers/communication-avalanche/`](/papers/communication-avalanche/) [15] çalışmasında incelenen gerilemesiz yeter-sayı mandallarına benzer biçimde bir **monoton konum koruma mandalı** $\mathcal{R}(s_k) = s_{k+1}$ olarak çalışır.

**Tanım 1 (mandalın bir dönüşü).** Sabit bir görev kıyaslama kümesi $\mathcal{T}$ üzerinde bir döngü geçişi $s_k \to s_{k+1}$, aşağıdaki üç ölçülebilir koşul eşzamanlı olarak sağlandığında mandalın bir sıkılaştırma dönüşünü oluşturur:

1. **Daha az denetlenmemiş varsayım:** Denetlenmemiş arayüz yüklemlerinin oranı $u(s_k) = |\mathcal{A}_k^{\text{unexamined}}| / |\mathcal{A}_k|$ düşer ($u(s_{k+1}) \le u(s_k)$); buna karşılık önceden doğrulanmış kurallı moleküller ve mutant öldürme sertifikaları hiçbir zaman gerilemez ($\mathcal{C}_k^{\text{verified}} \subseteq \mathcal{C}_{k+1}^{\text{verified}}$).
2. **Daha yüksek ilkel tamlığı:** Altlık envanteri genelinde dolu ve doğrulanmış ilkel hücreler küçülmez ($|\mathcal{G}_{k+1}| \ge |\mathcal{G}_k|$) ve yeni kapatılan boşluk hücreleri açıkça kaydedilir.
3. **Tamamlanmaya kadar daha düşük joule:** Eşleşen doğrulukta ve özdeş telemetri sınıfında (`measured_j` yalnızca aynı hat üzerindeki `measured_j` ile; `reported_j` yalnızca `reported_j` ile karşılaştırılır) $t \in \mathcal{T}$ görevlerinde tamamlanma enerjisi $J_{k+1}(t) \le J_k(t)$ koşulunu ve en az bir görev ya da arayüzde kesin eşitsizliği sağlar.

**Tam (total) adım biçimlerinden Turing tamlığına yaklaşmak.** Mandalın *Turing tamlığına doğru* sıkılaştığını söylediğimizde ince bir kuramsal gerilim ortaya çıkar: Reality Code Engine ([`/papers/rce/`](/papers/rce/) [16]) içinde kurallı bir `Form` $P = (S, E, \delta, D, \lambda)$, tam ve sonlanan tek adımlı geçişler $\delta : S \times E \to S$ gerektirir ve eşdeğerlik ile sınır yüklemlerinin karar verilebilir kalması için kasıtlı olarak korumasız ıraksama eklemez. Bu makalede "mandalla Turing tamlığına doğru ilerlemek", **tam, yeniden oynatma doğrulamalı adım geçişlerinin ve donanım ilkellerinin yakıt dizinli ailesini monoton biçimde genişletmek** (keyfi sınırlı ufuklar $B \in \mathbb{N}$ üzerinde `C2` açık saat/yakıt varyantları) ve böylece sınırlı fiziksel bütçeye $J_{\max} < \infty$ sahip hesaplanabilir her izin, tek bir adımın içine doğrulanmamış sonlanmama sokmaksızın gerçekleştirilebilir kılınması için ifade ve altlık açıklarını kapatmak anlamına gelir. Yakıt dizinli tamlık ile sınırsız Turing evrenselliğinin sonsuz bütçe limitinde nasıl ilişkilendiği [Bölüm 10](#10-open-questions-and-falsifiers) içinde açık bir soru olarak kalmaktadır.

<div id="4-three-failure-modes-one-per-interface" class="anchor-alias" aria-hidden="true"></div>

## 4. Arayüz başına birer tane olmak üzere üç arıza kipi

Birbirine bağlı açık parametreler (değişen ortamlar, evrilen iş yükleri, kayan donanım hedefleri) ile kapalı parametreler (dondurulmuş ikili sözleşmeler, içine gömülmüş birim uzlaşımları, katı silikon maskeleri) üç cisim döngüsünü kırılgan hale getirir. Çeşitli ortamlar ve yetenek düzeyleri genelinde işlemsel olarak tanımlanan [17, 18] yapay genel zeka (AGI) arayışı, her üç cisimde eşzamanlı genellik talep eder ve denetlenmemiş her uyuşmazlıkla çarpışmayı garanti eder ([`/papers/three-body/`](/papers/three-body/), Önerme 4 [1]). Açığa çıkan her uyuşmazlığı makine tarafından değerlendirilen bir yüklem olarak yazmak, [Şekil 1](#1-from-diagnosis-to-prescription)'in her bir kenarına birer tane düşecek biçimde üç ayrı arıza kipini yalıtır:

<div id="41-intent-language-gap-people--software" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Niyet-dil açığı (İnsanlar $\leftrightarrow$ Yazılım)

**Niyet-dil açığı**, bir insan veya etmen öznenin fiziksel ya da matematiksel alanda kastettiği şey ile seçilen programlama dilinin açıkça temsil edip denetlediği şey arasındaki yazılı olmayan varsayımları kapsar. Öncül çalışmadaki kuramcıdan yapımcıya ve kullanıcıdan kuramcıya uzanan arızaları birleştirir: atlanmış fiziksel birimler (Mars Climate Orbiter'da `lbf·s` karşısında `N·s` [2]), belirtilmemiş çevresel değişmezler [6] ve **kütüphaneye gizlenmiş anlambilim**. `240` programlama dili dilbilgisi ve `37` dilli kullanım derlemleri üzerindeki ampirik çözümleme ([Bölüm 5](#5-the-constellation-as-the-map)), eşzamanlılık ve doğrulamanın yapısal sözdizimi düğümlerinin `< 0.5%` kadarını (`0.06%-0.10%` ve `0.14%-0.50%`) kapladığını ortaya koymaktadır; çünkü ana akım diller bunları tipsiz kütüphane çağrılarının (`spawn`, `lock`, `assert`) içine gömer. Yüzeysel ayrıştırma sıradan bir fonksiyon çağrısı görürken, eşzamanlılık veya güvenlik yükümlülüğü dile getirilmeden sınırı geçer.

<div id="42-language-fabric-gap-software--hardware" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Dil-doku açığı (Yazılım $\leftrightarrow$ Donanım)

**Dil-doku açığı**, bir dilin soyut yürütme sözleşmesi ile hedef derleyici ve silikon dokunun gerçekte yerine getirdiği işlem arasındaki yazılı olmayan varsayımları kapsar. Yörünge zarfları boyunca sessiz tamsayı taşmasını (Ariane 5 [3]), buyruk kümesi sözleşme revizyonlarını ve çeviri katmanlarının kullanımdan kaldırılmasını (RISC-V uzantı profilleri [19]; ikili çeviri yaşam döngüleri [1]), iş parçacığı çizelgeleri boyunca birleşmeli olmayan kayan nokta indirgemelerini ve **homomorfik olmayan izdüşüm kaymasını** içerir. Kurallı çok katmanlı yazılım molekülleri miras yüzey koduna izdüşürülüp yapıyı koruyan kapı-ve-etki tabloları yerine sezgisel anahtar sözcük eşleştiricileriyle geri yükseltildiğinde, sahte yetenek bitleri belirir ve bildirilen değişmezler düşer (homomorfik Tree-sitter yükseltmesinden önceki saf uç uca ekleme yoklamalarında `0 / 24` tam ayak izi gidiş-dönüşü). Bu kenarı kapatmak, hem bileşimsel kapı-ve-etki tiplemesini hem de *Arrival* [20] çalışmasında `10,807` doğrulanmış Cranelift AArch64 yolu için gösterilen türden yetkili ISA indirgeme doğrulamasını gerektirir.

<div id="43-market-selection-gap-hardware--mathematics" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Piyasa seçimi açığı (Donanım $\leftrightarrow$ Matematik)

**Piyasa seçimi açığı**, donanımdan matematiksel kurama uzanan geri dönüş kenarı üzerinde yer alır; bu, öncül makalenin adlandırmadığı üçüncü bir arıza kipidir. Silikon üreticileri matematiksel ilkeller tensörünü birörnek biçimde örneklemez; maske bütçelerini, paketlemeyi ve derleyici ekiplerini halihazırda kitlesel ticari talep gören dar dilime tahsis eder. Bugün o dilim, özbağlanımlı sinirsel iş yükleri için yoğun düşük duyarlıklı matris çarpımıdır (`GEMM`).

`265` işlemli Periodic Stack'in geriye kalan `232` ilkel hücresi (tersinir permütasyonlar, tam Kulisch süper-toplayıcıları, içerik adresli `LUT6` yönlendirme bankaları, kafes/kısmi sıralı küme birleşimleri, sınırlı yetenek etiketleri ve deterministik veri akışı engelleri), termodinamik tabanlarının sıfır bit silmeye yaklaştığı yerlerde bile ticari silikonda inşa edilmemiş halde kalır. Araştırmacılar bunun ardından yeni kuramları `GEMM` için eniyilenmiş GPU'lar üzerinde kıyaslar, hızlandırılmamış yapısal algoritmalarda düşük duvar saati hızı gözlemler ve olasılıksal yoğun matris modellerinin tam sembolik veya başvuru tablosu formülasyonlarından matematiksel olarak üstün olduğu yanılgısına varır [11]. Piyasa popülerliği, temel hesaplama eniyiliği kılığına bürünür.

<div id="5-the-constellation-as-the-map" class="anchor-alias" aria-hidden="true"></div>

## 5. Harita olarak Constellation

`insan niyeti -> kodlanabilir dil -> hesaplanabilir doku` yolunu haritalamak, anekdotlara dayalı dil savunuculuğu yerine ampirik bir kartografya gerektirir. [The Language Constellation](/constellation/) bu haritayı beş açık bileşen kullanarak sunar: `12,117` dilli bir katalog, normalize Tree-sitter ve derleyici kahini (`HLDS`) dilbilgisi ölçümleri, analitik mercekler, 3 eksenli bir anlambilimsel manifold ve deterministik yeniden oynatma makbuzları; bunların tamamı altıgen kapılar ve denetlenen bağdaştırıcılar [21] arkasında yalıtılmıştır.

<div id="51-core-vocabulary-as-a-derivation-function-not-a-dogma" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Bir dogma değil, türetim fonksiyonu olarak çekirdek sözvarlığı

Dilbilgileri arası sıkıştırma çalışmamızın (`n = 240` genel programlama diliyle başlangıçta `270` adlandırılmış OpenIE kaydının `263` tanesini kapsayan `411` tekil tekilleştirilmiş dilbilgisi; ardından `ucb-arrive v1.9.0 @ ee516a5` eksik kalan `7` Constellation adının tamamını (`Austral`, `Ezhil`, `Nadeshiko`, `Alusus`, `PARI/GP`, `FORM` ve `Cadabra`) yalnızca eklemeli bir `prev_cid` varış defterinde `270 / 270` düzeyine kapatmış ve `ucb-threebody v2.0.0 @ 26f9f2a`, [`/data/threebody-v2-0-conformance.json`](/data/threebody-v2-0-conformance.json) ile [`/data/ucb-v2-0-manifest.json`](/data/ucb-v2-0-manifest.json) içinde `#![no_std]` ölçülmüş dilbilgilerini **`24` adet `#![no_std]` `#![forbid(unsafe_code)]` sandığı (crate) genelinde `0` `SemanticGenerator` artığıyla `350` dilbilgisine** çıkarmıştır) temel yöntembilimsel bulgusu, **tam kapsamlı yüzey sözvarlığı ıraksarken sıklık eşikli çekirdeklerin doygunluğa ulaşmasıdır**:

$$N_{\text{core}}(\theta, \gamma, \mathcal{S}) = \bigl|\{\, c \;:\; \text{df}_{\mathcal{S}}(c) \ge \theta \,\}\bigr|, \qquad N_{\text{cover}}(t, \gamma, n) \approx K_\gamma \cdot n^\beta \quad (\beta \approx 0.79\text{--}0.87).$$

Burada $\mathcal{S}$ dilbilgisi örneklemini, $\gamma \in \{\text{G0}, \text{G1}, \text{GF}, \text{G2}, \text{G3}\}$ normalleştirme ayrıntı düzeyini ve $\text{df}_{\mathcal{S}}(c)$ belge sıklığını ($c$ yapısını bildiren dilbilgilerinin payını) gösterir:

| Ayrıntı düzeyi $\gamma$ | Tam birleşim $V$ (`n = 240` PL) | Alt-doğrusal üs $\beta$ | $\text{df} \ge 50\%$ | $\text{df} \ge 25\%$ (`20` çekiliş kararlılığı) | $\text{df} \ge 10\%$ | `%95` ortalama kapsam | İki parçalı MDL dirseği |
|---|---|---|---|---|---|---|---|
| `G0` ham düğüm türleri | `14,815` | `0.81` | `3` | `23` | `102` | `10,534` | `1,599` |
| `G1` kurallı adlar | `11,506` | `0.79` | `18` | `45 ± 1` | `123` | `7,692` | `939` |
| `GF` alan-rol imzaları | `5,262` | `0.80` | `19` | `44 ± 1` | `70` | `3,433` | `432` |
| `G2` kavramlar + açık artık | `3,731` | `0.80` | `24` | `36 ± 0` | `48` | `2,048` | `282` |
| `G3` anlambilimsel katmanlar | `9` | `0.00` | `7` | `9` | `9` | `9` | `9` |

Ham veya kurallılaştırılmış yüzey yapılarının `%65` ile `%78` arasındaki bölümü yalnızca tek bir dilbilgisinde görülür. Gruplanmamış `%100` yüzey kapsamı talep etmek, yeni gelen her dilbilgisiyle $n^\beta$ hızında büyüyen hareketli bir hedef yaratırken, $N_{\text{core}}(\theta, \gamma, \mathcal{S})$ fonksiyonu $n \approx 25$ civarında düzleşir. Bu türetim fonksiyonu altında **`131` bir aksiyom değildir**: `G1` bildirilen adları üzerinde $\theta \approx 8.8\%$ noktasında $N_{\text{core}}$ fonksiyonunun ampirik değerlendirmesidir (`240` dilbilgisinin `21` tanesi) ve aynı anda *Rosetta Code* (`RosettaCodeData @ 1d475861` [22]) ile sabitlenmiş `60` açık kaynak deposu üzerinde ayrıştırılan `37` dil genelinde `%99` birleştirilmiş kavram kullanım kapsamıyla ($N_{99} = 120\text{--}137$, `G2` düzeyinde) örtüşür; burada ortanca tekil bir dil AST düğümlerinin `%90`'ını yalnızca `25-26` yapıya (birleştirilmiş `28-29` kavrama) harcar ve bildirilen ilk `131` yapı, kullanımdaki ilk `131` yapıyla yalnızca `63-66` adı paylaşır. [Çalışma #35 (`/papers/ideal-language-derivation/`)](/papers/ideal-language-derivation/), `census v1` içindeki `131` yüzey adını (katı biçimde bir ara yüzey eşleme tablosu olarak tutulan) `64` adet `N64` `BondWord(u32)` derleyici üretecinden ve taban dizinli türetilmiş çekirdek **`candidate L*_φ`** (`count open`) yapısından ayırarak bu katmanlaşmayı açık hale getirir.

<div id="52-the-64-atom-nucleus-port-and-effect-bonding-and-honest-residuals" class="anchor-alias" aria-hidden="true"></div>

### 5.2 64 atomluk çekirdek, kapı-ve-etki bağlaması ve dürüst artıklar

Yüzey sözdiziminin altında **Evrensel Kodlama Tabanı (`UCB v2.0.0 @ 26f9f2a` / `N64`)** ([`/papers/universal-coding-basis/`](/papers/universal-coding-basis/) [23]) yer alır: **`24` adet `#![no_std]` `#![forbid(unsafe_code)]` sandığı** (`ucb-dreaming v1.7.0 @ d1e96a2`, `v1.8.0 @ 37af56b`, `ucb-arrive v1.9.0 @ ee516a5` ve `ucb-threebody v2.0.0 @ 26f9f2a`) ve **`350` ölçülmüş dilbilgisi** genelinde `24` kurallı yazılım molekülü tarafından gerilen (`0` ölü atom), `8` bilgisayar bilimi katmanına (`Value`, `Control`, `State`, `Relational`, `Concurrency`, `Capability`, `Interface`, `Verification`) düzenlenmiş `64` dikgen anlambilimsel üreteç. Hem `131` yapılı yüzey çekirdeği (`census v1`) hem de `64` atomluk anlambilimsel çekirdek burada kesinlikle dokunulmaz sabitler olarak değil, **sınamaya tabi çalışma hipotezleri** (`TBS-F4`) olarak sunulmaktadır.

İki yapısal güvence bu haritanın dürüstlüğünü korur:

1. **Anlambilimsel ontoloji göreliliğine yanıt (Turner ve Eden).** Turner ve Eden [24, 25], bir programlama dilinin ontolojisinin küme kuramsal düzlemsel anlambilim mi yoksa inşacı tip kuramsal anlambilim mi benimsendiğine bağlı olarak kaydığını gösterir. `N64` çekirdeği bu belirsizliği, her $a \in \{0, \dots, 63\}$ atomunu küçük adımlı durum geçişleri [26] üzerinde somut bir `32` bitlik işlemsel **arayüz sözcüğü** $\iota(a) = \langle \sigma, \text{in}, \text{out}, \text{rd}, \text{wr}, \text{ext}\rangle$ (`BondWord(u32)`, `11` tür `Unit..Any` üzerinde tüm `64` sözcüğü `256 B` içine paketler) ve birleşimsel sayım gerektirmeksizin $O(|\text{term}|)$ maske işleminde karar verilen dört bileşimsel bağ (ardışıklık `;`, Bernstein-ayrık koşutluk $\otimes$ [27], tek sahipli kaynaşık taşıyıcı $\&$ ve doğrulama tanığı $\langle g \rangle$) aracılığıyla tipleyerek çözer; bu yapı `4` sıfır aksiyomlu Lean `4.36.0` modülü (`Bond`, `BondCert`, `Arrive`, `Necessity`), öldürülen `144 / 144` (`100.0% >= 95%`, Clopper-Pearson `0.0206`) `BOND-F3` bağ mutantı ve `6` dil genelinde `144 / 144` `Landed(m, L)` gidiş-dönüş kabul makbuzu (`BOND-F5`, [`/data/bonding-arrive-v1-9-conformance.json`](/data/bonding-arrive-v1-9-conformance.json)) ile desteklenir.
2. **Kabul duvarları olmaksızın ölçüm.** Constellation **ölçer; gelen dilleri hiçbir zaman reddetmez veya sansürlemez**. Yalnızca eklemeli varış hattında (`ucb-arrive v1.9.0 @ ee516a5`), tersinir yapıdan terime tablosu tarafından eşlenmeyen her dilbilgisi düğüm türü, totolojik `%100` kapsam üreten genel bir torba kümeye sessizce katlanmak yerine **açık ve yayımlanmış bir artık kümesine** girer. Tamlık, asli hiçbir şeyin sessizce ıskartaya çıkarılmamış olması demektir.

<div id="6-expressiveness-efficacy-and-redundancy-as-measuring-tools" class="anchor-alias" aria-hidden="true"></div>

## 6. Ölçüm araçları olarak ifade gücü, etkililik ve fazlalık

Dil karşılaştırmalarını kabile tartışmaları veya dışlayıcı kapılar olarak ele almak yerine Üç Cisim Çözümü, $L$ dili, $t$ görevi ve $f$ hesaplama dokusu üzerinde üç nicel koordinat tanımlar:

<div id="61-expressiveness-elf-capped-by-shipped-silicon" class="anchor-alias" aria-hidden="true"></div>

### 6.1 İfade gücü $E(L, f)$: piyasaya sürülen silikonla sınırlı

Dil düzeyinde katman-dengeli ifade gücü $E(L) \in [0, 1]$, sözcüksel olmayan yedi anlambilimsel katman (`control`, `state`, `data`, `concurrency`, `capability`, `interface`, `verification`) boyunca bildirilen ($D_L$) ve etkin biçimde kullanılan ($U_L$, düğüm payı $\ge 10^{-4}$) kavramların ortalama kapsamını ölçer:

$$E(L) = \frac{1}{7} \sum_{s=1}^{7} \frac{|(D_L \cup U_L) \cap K_s|}{|K_s|}.$$

Kritik nokta şudur ki **gerçekleşen sistem ifade gücü**, dil ile dokunun ortak bir fonksiyonudur:

$$E(L, f) = \frac{1}{7} \sum_{s=1}^{7} \frac{|(D_L \cup U_L) \cap \text{Native}(f) \cap K_s|}{|K_s|},$$

burada $\text{Native}(f)$, yazılım öykünme tuzaklarına düşmeksizin $f$ dokusu tarafından doğrudan desteklenen ilkellerin altkümesidir. Üreticilerin piyasa seçimi ([Bölüm 4.3](#43-market-selection-gap-hardware--mathematics)) $\text{Native}(f)$ kümesini daraltır: bir dil tam aralık toplayıcılarını, yetenek etiketli göstericileri veya ince taneli deterministik engelleri temiz biçimde ifade etse bile, gerçekleşen ifade gücü $E(L, f)$ yalnızca fiziğin neye izin verdiğiyle değil, silikon üreticilerinin fiilen neyi piyasaya sürdüğüyle sınırlanır.

<div id="62-efficacy-flf-landauer-multiples-per-unit-of-meaning" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Etkililik $F(L, f)$: anlam birimi başına Landauer çarpanları

[1]'deki Önerme 5'i (*doğruluk ön koşuldur; geçen adayları joule sıralar*) dillere genişletmek, CMOS litografisi her küçüldüğünde geçerliliğini yitirmeyen bir payda gerektirir. Landauer'i [13] ve Bérut ile çalışma arkadaşlarının deneysel doğrulamasını [14] (yakın tarihli denge dışı geri besleme banyoları [28] ve silikon DRAM silme sınırlarıyla [29] birlikte) izleyerek, enerjiyi $T$ banyo sıcaklığında boyutsuz **Landauer çarpanları** cinsinden ifade ediyoruz:

$$\Lambda(L, t, f) = \frac{E_{\text{meas}}(L, t, f)}{k_B T \ln 2}, \qquad E_L(300\text{ K}) = 2.870979 \times 10^{-21}\text{ J/bit},$$

ve bunu misli olmayan **anlam birimi** $M(t)$ başına ($t$ görev belirtiminin kurallı yapı sayısı veya gerekli çıktı bilgisi $I(t)$) normalize ediyoruz. $\Lambda(L, t, f) = N_{\text{ops}}(L, t) \cdot \sigma_f$ ayrıştırması, dil/araç zinciri işini $N_{\text{ops}}$, altlık çarpanı olan $\sigma_f = J_{\text{op}}(f) / E_L$ büyüklüğünden ayırır. Ortak $f$ altlığı üzerinde bir C taban çizgisine göre bağıl etkililik, $\rho(L, f) = \Lambda(L, f) / \Lambda(\text{C}, f)$ olmak üzere $F(L, f) = 1 / \rho(L, f)$ biçimindedir.

Pereira ve çalışma arkadaşlarının [30] `40` dilli Computer Language Benchmarks Game (`CLBG`) kohortuna (`Haswell i5-4460` `RAPL` CPU + DRAM) açık editoryal mercek olan $E(L) \ge 0.50 \land \rho(L, f) \le 4.0$ ($F \ge 0.25$) ölçütünü uygulamak, hem güçlü bir ayrışmayı hem de şeffaf biçimde belirtilmesi gereken toplulaştırma duyarlılığını açığa çıkarır:

- **Paket toplamı tablosu (`Pereira 2021` Tablo 4 aritmetik enerji toplamı, `selected21`):** Doğrudan ölçülen `14` dil (`C` görev başına $2.02 \times 10^{22}$ $E_L$ ile $\rho = 1.00$, `Rust` $1.03$, `C++` $1.34$, `Ada` $1.70$, `Java` $1.98$, `Pascal` $2.14$, `Common Lisp` $2.27$, `OCaml` $2.40$, `Fortran` $2.52$, `Swift` $2.79$, `Haskell` $3.10$, `C#` $3.14$, `Go` $3.23$, `Dart` $3.83$) artı `needs_measurement` olarak işaretlenen `7` geçici dahil etme (`D`, `Nim`, `Scala`, `Kotlin`, `Zig`, `Clojure`, `Julia`) olmak üzere **`21` dili** seçerken; `F#` ($4.13$), `JavaScript` ($4.45$), `Racket` ($7.91$), `TypeScript` ($21.50$), `PHP` ($29.30$), `Erlang` ($42.23$), `Ruby` ($69.91$), `Python` ($75.88$) ve `Perl` ($79.58$) dillerini alt sıraya indirir.
- **Ham günlük geometrik ortalama duyarlılığı (`ucb-threebody` içinde `selected23`, [`/data/landauer-v3-40.jsonl`](/data/landauer-v3-40.jsonl)) [31]:** Ham `greensoftwarelab/Energy-Languages @ 1356528` görev-başına `RAPL` günlükleri üzerinde Fleming-Wallace geometrik ortalamalarını yeniden hesaplamak (`6-10` görev; tek bir ağır kıyaslamanın baskın çıkmaması için sayaç taşmalarını düşürerek) **`23` dili** (`selected23`) seçer: `F#` ($4.13 \to 2.67$), `JavaScript` ($4.45 \to 3.26$) ve `TypeScript` (`6` görev boyunca $21.50 \to 3.74$) $\rho = 4.0$ eşiğinin altına inerken `Dart` $4.48$ değerine çıkar; `Haskell`, `JavaScript`, `TypeScript` ve `Dart` bir-görev-dışarıda-bırakma sınırında yer alır.
- **Çalışma zamanı ve araç zinciri uyarısı:** van Kempen ve çalışma arkadaşlarının [32] kontrollü yeniden çözümlemelerde gösterdiği üzere, diller arası enerji farkları yalıtılmış sözdizimi etiketlerinden ziyade büyük ölçüde çalışma zamanını, bellek trafiğini ve gerçekleme tercihlerini izler; atfedilen kardeş diller hiçbir zaman doğrudan `RAPL` veya DC-şönt ölçümleriyle karıştırılmamalıdır.

<div id="63-redundancy-rl-shannon-and-kolmogorov-proxies" class="anchor-alias" aria-hidden="true"></div>

### 6.3 Fazlalık $R(L)$: Shannon ve Kolmogorov vekilleri

Üçüncü koordinat, anlambilimsel ayrım yerine sözdizimsel şeker [33, 34] ekleyen yüzey çeşitliliğini ölçer:

1. **Ölçülen Shannon yapısal fazlalığı [12]:** Constellation'ın $C(L)$ dolu yapıya ve $H(L) = -\sum_c p_c \log_2 p_c$ yapı kullanım entropisine sahip ölçülmüş dilbilgileri genelinde yüzey fazlalığı $R_{\text{Shannon}}(L) = 1 - H(L) / \log_2 C(L)$ olarak tanımlanır.
2. **Önerilen Kolmogorov tarzı algoritmik fazlalık:** AST düğüm etiketleri üzerindeki Shannon entropisi on farklı döngü anahtar sözcüğünün tek bir durum makinesine derlenip derlenmediğini ayırt edemediğinden, baştan itibaren **hesaplanabilir bir vekil** ile işlemselleştirilen algoritmik bir eşlikçi ölçüt $R_K(L; P) = 1 - K(\text{Form}(P)) / |P_L|$ öneriyoruz:

$$\widehat{R}_K(L; P) = 1 - \frac{\bigl|\text{zstd}\bigl(\text{canon\_dag}(\text{lift}_L(P))\bigr)\bigr|}{\bigl|\text{zstd}(\text{norm\_ast}_L(P))\bigr|},$$

bu ifade, eşleştirilmiş Rosetta görev derlemleri üzerinde sıkıştırılmış kurallı `BondWord` DAG baytlarını sıkıştırılmış normalize yüzey AST baytlarıyla karşılaştırır (`TBS-F3`). Üç koordinatın tamamı ($E$, $F$ ve $R$) ödünleşimleri net biçimde görmeye yarayan ölçüm araçlarıdır; izdüşümü doğrulanmış çekirdek üzerine temizce indiği sürece insan sınırında yüksek fazlalıklı veya dinamik tipli bir gösterimin kullanılmasını yasaklayan duvarlar değildir.

<div id="7-hardware-as-an-agent-constrains-and-selects" class="anchor-alias" aria-hidden="true"></div>

## 7. Bir etmen olarak donanım: kısıtlar ve seçer

Donanım ne tarafsız kumdur ne de salt bir gerçekleme ayrıntısıdır. Her ticari yonga ailesi, hangi işlemlerin adanmış telleri hak ettiği ve hangi işlemlerin genel amaçlı çekirdekler üzerinde `100×-10,000×` buyruk getirme, yazmaç öbeği ve DRAM trafiği vergisi ödemesi gerektiği konusunda bir tez taşır. Derin öğrenme `GEMM` işlemleri girişim sermayesine ve hiper-ölçekleyici yatırımlarına hükmettiğinde, silikon yol haritaları yoğun düşük duyarlıklı çarp-topla dizilerini derinleştirirken hesaplama tabanının geri kalanını aç bırakır.

<div id="71-verified-historical-precedent-dedicated-fft-silicon" class="anchor-alias" aria-hidden="true"></div>

### 7.1 Doğrulanmış tarihsel emsal: adanmış FFT silikonu

Bilgisayar tarihi, temel bir matematiksel dönüşüm genel amaçlı yazılım döngülerinden çıkıp adanmış mimariye taşındığında ne olduğunu zaten kayıt altına almıştır. Yalnızca doğrulanmış birincil zamanlamalara dayanarak:

| Platform ve yürütme rejimi | 32 noktalı karmaşık `FFT` | 64 noktalı karmaşık `FFT` | 128 noktalı karmaşık `FFT` | 256 noktalı karmaşık `FFT` | 256 noktada `8088` / `68010` karşısında hızlanma | Birincil kaynak |
|---|---|---|---|---|---|---|
| **Intel `8088` @ `4.77 MHz`** (derlenmiş C, genel mikroişlemci) | - | - | `190 ms` | **`440 ms`** | `1.0×` / `0.25×` | Angus ve Whitaker `1987`, s. `1145` [35] |
| **Motorola `68010` @ `10 MHz`** (derlenmiş C, genel mikroişlemci) | - | - | `50 ms` | **`110 ms`** | `4.0×` / `1.0×` | Angus ve Whitaker `1987`, s. `1145` [35] |
| **TI `TMS32010` @ `20 MHz`** (tek yongalı `DSP`, elle kodlanmış çevirici dil) | **`272 µs`** (*EDN* `1982` [36]) | **`555 µs`** | `7 ms` | **`16 ms`** | **`27.5×`** / **`6.9×`** | TI `SPRU011` `1986`, Tablo `2-3` [37]; [35] |
| **TI `TMS320C25`** (`CMOS` tek yongalı `DSP`, döngülü taban-2 / taban-4) | - | **`217 µs`** | - | **`3.44 ms`** (`1.5 ms` taban-4) | **`127.9×`** / **`32.0×`** (`293×` taban-4) | TI `SPRU011` `1986`, Tablo `2-3`, s. `2-13` [37] |

Mütevazı boyutlu karmaşık Fourier dönüşümlerini erken dönem `TMS320` sayısal işaret işlemcilerine taşımak, yürütme gecikmesini genel amaçlı mikroişlemcilerdeki yüzlerce milisaniyeden `256` noktalı çerçevelerde tek haneli milisaniyelere (`440 ms` ve `110 ms` değerlerinden `16 ms` ve `3.44 ms` değerlerine, yani **`27.5×` ile `127.9×` arası bir düşüş**) ve `32` ile `64` noktalı çerçevelerde **yüzlerce mikrosaniyeye** (`272 µs` [36]; `555 µs` ve `217 µs` [37]) indirerek akış aşağıda gerçek zamanlı konuşma kodlama, sonar, modemler ve tıbbi görüntülemenin önünü açmıştır.

**Yöntembilimsel uyarı:** Angus ve Whitaker [35] çalışmasındaki `8088` ve `68010` zamanlamaları `1987` yılında derlenmiş C programlarını ölçerken, `SPRU011` [37] ve Cushman [36] kaynaklarındaki `TMS320` zamanlamaları elle yazılmış çevirici dil yordamlarına ilişkin üretici kıyaslamalarıdır. Dolayısıyla her oran, yalıtılmış çıplak transistör fiziğini değil, bir **platform ile onun deyimsel araç zincirini** karşılaştırır. Bu uyarı açıkça ortaya konduğunda dahi yapısal ders geçerliliğini korur: indirgenemez bir ilkel için doğal veri yolları, akış aşağıda hangi uygulamaların fiziksel olarak yapılabilir olduğunu değiştirir.

![8088, 68010, TMS32010 ve TMS320C25 genelinde doğrulanmış tarihsel 256 noktalı karmaşık FFT zamanlamalarını 34 ailedeki 265 indirgenemez ilkelden oluşan Periodic Stack envanteriyle (piyasaya sürülmüş silikona sahip 33 hücreye karşılık inşa edilmemiş 232 donanım açığı) karşılaştıran iki panelli diyagram.](/figures/three-body-solution/market-selection-stack-gaps.svg)

*Şekil 2. Sol: bir algoritma adanmış veri yolu silikonuna kavuştuğunda ortaya çıkan `27.5×-127.9×` platform-artı-kod gecikme çöküşünü gösteren doğrulanmış birincil `FFT` zamanlamaları ([35, 36, 37]). Sağ: piyasa seçimi açığını gözler önüne seren kurallı Periodic Stack envanteri (`34` cebirsel ailede `265` ilkel: `33` dolu silikon hücresine karşılık `232` inşa edilmemiş boşluk).*

<div id="72-the-periodic-stack-and-provenance-labeled-energy-observability" class="anchor-alias" aria-hidden="true"></div>

### 7.2 Periodic Stack ve köken etiketli enerji gözlenebilirliği

Bugünün `GEMM` merkezli piyasasının geride ne bıraktığını görmek amacıyla [The Periodic Stack](https://compute.openie.dev/stack) (kurallı başvuru `2026-04-08`), hesaplama işlemlerini altı cebirsel ve termodinamik koordinat boyunca sınıflandırır:

- **`34` cebirsel aileye** düzenlenmiş **`265` indirgenemez ilkel**;
- Yoğun doğrusal cebir, standart tamsayı/IEEE kayan nokta aritmetiği, kriptografik özetler ve paket çerçeveleme etrafında yoğun biçimde kümelenmiş, **piyasaya sürülmüş adanmış silikona sahip `33` hücre (`%12.5`)**;
- Koordinat uzayında inşa edilmemiş bir hücrenin doğrudan dolu komşulara bitişik durduğu her yerde Mendeleyev tarzı boş hücre öngörülerini destekleyen **`232` açık donanım boşluğu (`%87.5`)**.

Her altlık karşılaştırmasının temelinde **katı enerji kökeni** yatar. Ekosistemdeki her sayı birbirinin yerine geçemeyen dört etiketten birini taşır: `measured_j` (`TI INA3221`, `TI INA238` veya `TI INA260` gibi dış fiziksel DC hat şöntü; hiçbir zaman farklı şönt tümleşik devreleri arasında toplanmaz), `reported_j` (yonga üstü `RAPL` veya `IOReport` sayaçları), `est_j` (analitik kapı/sığa veya Monte Carlo modelleri) ya da `unmetered` (biçimsel kanıt ve sözdizimi sayımları). Örneğin `2026` tarihli güncel bir süperiletken girdap belleği çalışması [38], sürekli sürüş altındaki yayılımı $k_B T \ln 2$ değerinin altında ölçerken bit silme işini sayısal benzetimden türetir (`150 kHz` düzeyinde Landauer tabanının `~5×` katı); bu değer bizim kayıt defterimize kesinlikle *modellenmiş* (`est_j`) olarak girer, asla `measured_j` olarak yazılmaz. Yinelenen bir yapının doğrulanmış kurallı bir tablo veya devre biçimini kabul ettiği her yerde deterministik başvuru ([`/papers/rce-form-jepa/`](/papers/rce-form-jepa/) [39] içinde `9.17 nJ` net dinamik `TI INA3221` `measured_j`; [`/papers/formulaic-mastery-dreaming/`](/papers/formulaic-mastery-dreaming/) [40] içinde `28.98 nJ` `VIN` `TI INA238` `measured_j`), olasılıksal belirteç üretimini yedi büyüklük mertebesinden fazla geride bırakarak üretken çıkarımı yalnızca daha önce görülmemiş özgün artıklara ayırır.

<div id="8-closing-all-three-gaps-completeness-as-a-moat" class="anchor-alias" aria-hidden="true"></div>

## 8. Üç açığın tamamını kapatmak; rekabet hendeği olarak tamlık

Reçeteye iki mühendislik ilkesi yön verir: **sayım yerine formül** (kurallı değişmezi bir kez keşfedip doğrulamak, ardından her çağrıda belirteçleri yeniden örneklemek yerine onu $O(1)$ karmaşıklıkta çalıştırmak veya tablodan okumak [40, 41]) ve **minimallik** (sessiz anlambilimsel kayıp olmaksızın tipli bileşimleri hedef alanı geren en küçük dikgen tabanı korumak [23]).

[Şekil 1](#1-from-diagnosis-to-prescription)'in her üç kenarını kapatmak, her arıza kipini somut bir makine denetimiyle eşleştirir:

1. **Niyet $\leftrightarrow$ Dil açığını kapatmak:** `7` tabanlı `SI` boyutsal ve ölçek-zarfı eş-açıklıklarıyla (`ucb-cospan`, birim uyuşmazlıklarını bağlama zamanında yakalar) ve `512 / 512` anlambilimsel AST mutant öldürme potasıyla eşleştirilmiş bağlam-yalıtımlı `EARS` belirtimleri (`Spec` $\perp$ `Impl`); bu sırada `ucb-arrive` eşlenmemiş her yapıyı açık bir artık defterine kaydeder.
2. **Dil $\leftrightarrow$ Doku açığını kapatmak:** Katman-tam gidiş-dönüş yükseltmesini $\pi_\sigma(\text{lift}_L(\text{project}_L(m))) = \pi_\sigma(\text{fp}(m))$, `CID` eşitliğini, $L$ içinde bağ mutantı öldürmeyi, `10` yeniden adlandırmalı alfa değişmezliğini ve bir `M6` enerji köken etiketini şart koşan beş parçalı `Landed(m, L)` izdüşüm makbuzuyla eşleştirilmiş bileşimsel `BondWord(u32)` kapı-ve-etki denetimi (`I1` ayak izi homomorfizması, `I2` katmana yerel yazmalar, `I3` koruma baskın eksiksiz aracılık, `I4` tanık tiplemesi, `I5` `BLAKE3` kurallı biçim biricikliği).
3. **Donanım $\leftrightarrow$ Matematik açığını kapatmak (rekabet hendeği olarak tamlık):** Periodic Stack, piyasa seçimi açığını görünür kılar: **ticari popülerlik taban tamlığı değildir**. Bu makalenin merkezi stratejik iddiasını ve sınanabilir öngörüsünü açıkça ortaya koyuyoruz: *eksik ilkel hücreleri FPGA örtüleri (`VAULT16` `LUT6` bankaları [41]), açık dökümhane ASIC makroları (`SkyWater 130 nm` yerleşim sonrasına kadar inen `14` hedef genelinde `Liquid Silicon` [42]) ve deterministik çizelgeleme dokuları boyunca doğrulanabilir, düşük enerjili hesaplanabilir donanımda kim gerçeklerse, genel hesaplamayı tamamlanmaya kadar harcanan joule ve akış aşağı gecikme cinsinden o kazanır*. Dokular, halihazırda satılan tekil çekirdek üzerindeki tepe `TOPS` değerine göre değil, kapatılan Periodic Stack boşluk hücrelerine ve tamamlanmaya kadar doğrulanmış joule değerine göre sıralanmalıdır.

<div id="81-one-worked-turn-of-the-ratchet-on-existing-receipts" class="anchor-alias" aria-hidden="true"></div>

### 8.1 Mevcut makbuzlar üzerinde mandalın işlenmiş bir tam dönüşü

Tanım 1'i ileriye dönük kurgusal sayılar uydurmaksızın göstermek için [`/papers/rce-form-jepa/`](/papers/rce-form-jepa/) [39], [`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/) [43] ve [`/papers/lut-adapt/`](/papers/lut-adapt/) [41] genelindeki denetlenmiş mevcut yapıtları kullanarak mandalın tamamlanmış bir dönüşünü izliyoruz:

- **Geçiş girişi ($s_k$):** Gelen bir belirtim daha önce görülmemiş bir artık görev olarak ulaşır (NVIDIA Jetson AGX Thor `TI INA3221` fiziksel DC hat şöntleri üzerinde soğuk `RepoFormJepa` sentezi: **`0.357 J` net dinamik `measured_j`**, `3.619 J` brüt; ya da `R5` üzerinde `167.77M` elemanlı `8` iş parçacıklı bir veri akışı çizelgesi için `LLM` taban çizgisi çizelgeleri `5.705×` daha yüksek `TI INA238` `measured_j` tüketirken daha yüksek puanlı dört aday çizelge paylaşımlı bellek yarışı veya banka çatışması tehlikeleri barındırır [43]).
- **Üç arayüzlü denetim:** (i) *Niyet-dil:* aday programlar tanımlayıcısız De Bruijn `Form` nesnelerine indirgenir (Rust, Python ve C genelinde `0.0` alfa yeniden adlandırma kayması) ve `EARS` giriş/çıkış yoklamalarına karşı denetlenir; (ii) *Dil-doku:* `ucb-fabric` R1-R5 duruk çözümleyicileri tehlikeli yüksek puanlı çizelgelerin tamamını (`4 / 4`) yürütmeden önce reddeder [43]; (iii) *Donanım-matematik:* hayatta kalan doğrulanmış yapıt `BLAKE3` ile içerik adreslenir ve özbağlanımlı belirteç uzayında bırakılmak yerine sabit zamanlı `G0` / `VAULT16` `LUT6` `SRAM` yuvalarına indirgenir [39, 41].
- **Geçiş çıkışı ($s_{k+1}$):** Kabul edilen yol üzerindeki denetlenmemiş arayüz tehlikeleri `0` düzeyine düşer (`4 / 4` yarış/çatışma adayı reddedilmiştir); Periodic Stack başvuru/yönlendirme hücresi doğrudan çalıştırılır (`1,464 / 1,464` kristalleşmiş sarsımı yeniden oynatan `VAULT16` `64.00 KB` `Beneš-LUT6` `SRAM` kasası [41]); ve özdeş Jetson AGX Thor `TI INA3221` hattı üzerindeki yinelenen yürütme enerjisi **`0.357 J` değerinden `9.17 nJ` net dinamik `measured_j`** düzeyine iner (`0.164 µJ` brüt; yani `TI INA3221`, `TI INA238` `12.226 J` çizelge `measured_j`, ana sistem `RAPL` `reported_j` ve analitik `est_j` değerlerini kesinlikle birbirine karıştırmaksızın aynı ölçer üzerinde **`38.9M×` dinamik `measured_j` düşüşü**). Sonraki her çağırıcı doğrulanmış makbuzu $O(1)$ karmaşıklıkta devralır. Altı yanlışlayıcının tamamı (`TBS-F1..TBS-F6`), Felleisen [34] makro-ifade edilebilirlik çekirdek katmanlaması ve `selected21`/`selected23` Landauer `v3` tabloları `ucb-threebody` (`UCB v2.0.0 @ 26f9f2a`, [`/data/threebody-v2-0-conformance.json`](/data/threebody-v2-0-conformance.json), [Rehberli Laboratuvar #23](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar), [Yineleme Kiti #25](/replication/#ucb-v2-0-threebody-arrive-lstar)) içinde deterministik olarak çalışır ve `Commons Scholar v93` (`v0.67.0 @ 3ac6b9b`, `78` Model Bağlam Protokolü (`MCP`) aracı, [`https://scholar.askdavidc.ai/threebody`](https://scholar.askdavidc.ai/threebody)), `JouleDB v0.40.0` (`@ 0ecbd2c`, `132` `MCP` aracı, `67` biçimli `CAS`, Özlü Aralık Süzgeci (`SURF` / `SuRF`), `FastLanes-1024`, `3` tablolu `CDC` `DBSP`, `298.9 ms` `TPC`-H `SF = 1.0` ve `1.34×` `SF = 10.0`, `20.9k TPS` hızında `8 / 8` `PG18` `OLTP`), `MathGround v82.0.0` (`@ 741afa4`, `HMI` `10.6`, `512` `MCP` aracı, `1,032` sütun, `356` dalga, `81` kapı, `570` altı çekirdekli Lean `4.36.0` kanıtı) ve `Wateringhole v0.91.0` (`@ 320bea83`, `221` araç, `204` `MCP` aracı, `102` uygulama) genelinde canlı olarak sunulur.

<div id="9-conclusion" class="anchor-alias" aria-hidden="true"></div>

## 9. Sonuç

Hesaplamanın üç cismi (insanlar, kodlanmış kuram olarak yazılım ve kısıtlayıp seçen bir etmen olarak donanım), ancak aralarındaki her arayüz açık, makine denetimli ve köken etiketli joule cinsinden fiyatlandırılmış olduğunda kararlı bir dizilimini korur. Bu gereklilik, üreticilerin tek bir popüler çekirdeğe odaklanmasının `265` hesaplama ilkelinin `232` tanesini inşa edilmemiş bıraktığı ve kuramın bir sonraki adımda neyi deneyeceğini sessizce yönlendirdiği silikon ile matematik arasındaki **piyasa seçimi açığına** da doğrudan uzanır. Yalnızca yerleşik `GEMM` dilimini derinleştirmek yerine bu açıkları kapatmak, verimli genel zekanın fiziksel zorlayıcı fonksiyonudur. [The Language Constellation](/constellation/) ve [The Periodic Stack](https://compute.openie.dev/stack), döngünün ne kadarının kapandığını ve ne kadarının hala inşa edilmek üzere açık kaldığını her dönüşte gösteren açık ölçüm araçlarını sağlar.

<div id="10-open-questions-and-falsifiers" class="anchor-alias" aria-hidden="true"></div>

## 10. Açık sorular ve yanlışlayıcılar

Altı yanlışlayıcının tamamı, bunları sınamak üzere tasarlanan deneysel çalıştırmalardan önce sabitlenmiştir:

| Kimlik | Ön kayıtlı gözlem | Çürüttüğü iddia |
|---|---|---|
| **TBS-F1** | Sabit bir çok cisimli iş yükü üzerindeki ardışık geçişler boyunca ne köken eşleşmeli tamamlanma enerjisi $J_k$ (joule) ne de denetlenmemiş arayüz varsayımı oranı $u(s_k)$ azalır | [Bölüm 3](#3-the-directed-cycle-and-the-ratchet) içindeki mandal sıkılaştırma modeli |
| **TBS-F2** | Birleşik dil-doku ifade gücü $E(L, f)$, dilleri akış aşağı kusur ve enerji sonuçlarına göre önemsiz bir taban çizgisinden (yalnızca ham yapı sayısı $C(L)$) daha iyi sıralamaz | Tanısal bir ölçüm aracı olarak [Bölüm 6.1](#61-expressiveness-elf-capped-by-shipped-silicon) içindeki ifade gücü |
| **TBS-F3** | Ne Shannon fazlalığı $R_{\text{Shannon}}(L)$ ne de sıkıştırılmış kurallı DAG vekili $\widehat{R}_K(L; P)$, dilleri ham yüzey-yapı oranının $N/C$ ötesinde ayrıştırır | [Bölüm 6.3](#63-redundancy-rl-shannon-and-kolmogorov-proxies) içindeki fazlalık koordinatı ve Kolmogorov vekili |
| **TBS-F4** | Ölçülmüş bir üretim programının gerektirdiği bir anlambilimsel ilkel, sessiz anlambilimsel kayıp olmaksızın `131` yapılı yüzey çekirdeği üzerinde temsil edilemez veya `64` atomluk `BondWord` çekirdeği üzerinde tiplenemez (`BOND-F1` / `BOND-F5`) | [Bölüm 5](#5-the-constellation-as-the-map) içinde ortaya konan mevcut `131` yapı / `64` atom taban hipotezi (ölçüm çerçevesinin terk edilmesini değil, tabanın gözden geçirilmesini gerektirir) |
| **TBS-F5** | Çok cisimli bir hesaplama döngüsünün ampirik arıza denetimi, her cisim kendi içinde tutarlıyken üç arayüzden hiçbirine (`intent-language`, `language-fabric`, `market-selection`) atanamayan sistemik arızalar ortaya çıkarır | [Bölüm 2](#2-the-three-bodies-redefined) ve [Bölüm 4](#4-three-failure-modes-one-per-interface) içindeki üç cisim arayüz açıklaması |
| **TBS-F6** | Periodic Stack'in `232` boşluk hücresinin daha büyük bir kesrini gerçekleyen hesaplama dokuları, eşleşen silikon alanı/güç bütçesinde yalnızca yoğun matris çarpımını derinleştiren dokulara kıyasla tamamlanmaya kadar harcanan joule (`measured_j`) veya akış aşağı uygulama gecikmesinde ölçülebilir hiçbir üstünlük göstermez | [Bölüm 7](#7-hardware-as-an-agent-constrains-and-selects) ve [Bölüm 8](#8-closing-all-three-gaps-completeness-as-a-moat) içindeki rekabet hendeği olarak tamlık iddiası ve reçetesi |

Süregelen araştırmalar için bu yanlışlayıcılara dört açık kurucu soru eşlik etmektedir:

1. **Tam adım biçimlerine karşı taban dizinli tamlık ([Çalışma #35](/papers/ideal-language-derivation/) kapsamında ele alınmaktadır).** Kurallı bir `RCE` `Form` nesnesi her geçişte sonlanmayı zorunlu kılar ve sınırsız iç şerit gücü eklemez; buna karşılık klasik literatür sıklıkla ifade gücünü `1936` Turing tamlığıyla ($\varphi_1$) birbirine karıştırır. Tamlığı açıkça hesaplama tabanı $\varphi$ üzerinden dizinlemek bu gerilimi çözer: tam `RCE` doğrulama halkaları (`G0..G4`) ve `Linux eBPF` sınırlı zamanlı karar verilebilir alt-tabanlarda yaşar, açık olay döngüleri sonlu durum + etkileşim tabanında ($\varphi_3$, zamanda sınırsız iken iç durumda sonlu) yer alır ve piyasa seçimi dışsal olarak `candidate L*_φ` karşısında düzeltilen kötücül olmayan bir benimseme sınır koşulu biçiminde etki eder.
2. **Yazılım cisminin ayrıntı düzeyi.** `Yazılım = kodlanmış kuram olarak diller` tek bir temiz cisim midir, yoksa ampirik arıza kipleri bunu *bildirimsel dil belirtimlerini* *eniyileyici indirgeme derleyicilerinden* ayıran dört cisimli bir sisteme bölmeyi zorunlu mu kılar?
3. **Atıf yapılmaksızın doğrudan hesaplanabilir $E(L, f)$ ve $F(L, f)$.** Kütüphaneye gizlenmiş eşzamanlılık/doğrulama (sözdizimi düğümlerinin `< 0.5%` kadarı) ve kıyaslamalar arasındaki araç zinciri varyansı [32] göz önüne alındığında, hangi en küçük çağrı-çözümlemeli duruk çözümleme artı yönetici ayrıcalığı gerektirmeyen donanım sayacı protokolü (fiziksel DC şöntleriyle eşleştirilmiş `perf` buyrukları), $E(L, f)$ ile Landauer-normalize $F(L, f)$ büyüklüklerini `240` programlama dilinin tamamında sıfır atfedilmiş satırla doğrudan hesaplanabilir kılar?
4. **Boşluk kapatmaya yönelik üretici teşvik düzeneği.** Hangi açık bildirim kuralı, kıyaslama tabanlı tedarik şartı veya çok projeli silikon mekik ekonomisi (`SKY130`, `SG13G2`, `GF180` ya da yeniden yapılandırılabilir `LUT6` örtüleri), bir donanım üreticisi için `Periodic Stack` boşluk hücrelerini kapatmayı yoğun `GEMM` karolarının bir neslini daha üretime göndermekten ticari olarak daha ucuz hale getirir?

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Kaynakça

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
