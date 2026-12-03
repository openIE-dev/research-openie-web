---
title: "Deterministik Sıfır (Deterministic Null): Sinirsel ve Etmen Tabanlı Altlıklar İçin Ön Kayıtlı Bir Kontrol Deneyi"
deck: "Rust, Go, Python, C++20 ve Julia dillerinde gerçeklenen, League of Entropy drand rastgelelik turlarından önce OpenTimestamps Bitcoin Takvimi kanıtlarıyla kilitlenen ve exp-001, exp-002 ile hakem-kapanış paketi exp-003 genelinde çok üreticili bulut (Anthropic, OpenAI, xAI, DeepSeek, Alibaba Qwen) ve yerel açık ağırlıklı dil modelleriyle karşılaştırılan sıfır model çağrılı 64 bit tamsayı durum döngüsü (Shape D: katı N0 ve geliştirme-kristalleştirmeli N1). Yonga üstü Apple Silicon IOReport ve çekirdek rusage sayaçları reported_j olarak kaydedilmiştir; harici priz veya hat joule ölçeri bağlanmamıştır (board_metered false, measured_j atanmamıştır)."
lang: "tr"
source: "deterministic-null"
complete: false
---

<div id="deterministic-null-a-pre-registered-control-experiment-for-neural-and-agentic-substrates" class="anchor-alias" aria-hidden="true"></div>
<div id="0-overview" class="anchor-alias" aria-hidden="true"></div>
<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Özet

Etmen tabanlı yapay zekaya ilişkin ampirik değerlendirmeler düzenli olarak bir olasılıksal dil modelini bir diğeriyle karşılaştırır; buna karşılık görev tamamlamanın ne kadarının doğrulanmış önceki vakalardan oluşan açık bir depo üzerindeki sabit bir tamsayı yordamı yerine karar anında sinirsel bir altlık gerektirdiğini ölçmeden bırakır. Bu çalışma, söz konusu eksik kontrol grubunu, yani **Deterministic Null (`Shape D`)** yapısını kurar, dondurur ve denetler; sınıf bazlı sıfır hipotezi olan $H_{0,k}: \Delta_k = p_{\text{model},k} - p_{\text{null},k} \le \delta$ ifadesini $\delta = 0.05$ (`5.0` yüzde puan) payında kriptografik olarak ön kayıtlı iki doğrulayıcı deney (`exp-001` ve `exp-002` genelinde rastgelelik işaretçisi sonrası ayrılmış `4,030` örnek), çok turlu bir depo hata onarım çalışması (`6` çok dosyalı Python deposu) ve eşlikçi hakem-kapanış paketi `exp-003` (Anthropic dışı çok üreticili bulut genişliği, biricik `3-satisfiability` formüllerinin genişletilmiş düşünme ve çok turlu çözümü ile `0` çağrılı yeniden oynatmaya sahip gerçek üst-akış GitHub kusur onarımı) boyunca sınar. Yerel Apple M5 Max enerji sayaçları (`IOReport` ve `proc_pid_rusage`) işletim sistemi/yonga üstü `reported_j` değerleri olarak, kapalı model uzak sunucu enerjisi ise katı biçimde `not_available` olarak kaydedilmiştir; hiçbir donanım hattı veya priz güç ölçeri bağlanmamıştır (`board_metered = false`, `measured_j = None`).

**Yalın bir ifadeyle**

1. Çoğu etmen kıyaslaması, doğrulanmış geçmiş örnekler üzerinde çalışan sıfır modelli bir başvuru döngüsünün halihazırda ne kadar sorunu çözdüğünü sormaksızın A modelini B modeliyle karşılaştırır.
2. Sınırlı cebirsel, biçimsel kanıt ve yapılandırılmış hareket ailelerinden çekilen `2,840` örnek boyunca (`exp-001`, Track-A), dondurulmuş bir tamsayı vaka tablosu (karar anında `0` model çağrısı), `10` sınıf-kademe hücresinin `9` tanesinde öncü bulut modellerini yakalar ve yalnızca dizinlenmemiş `12` serbest metinli müşteri deyiminde geri kalır (`Claude Opus 5.5` lehine `+36.40` yüzde puan).
3. Dış kaynaklı kamuya açık kıyaslamalardan gelen `1,190` tekil örnek (`exp-002`, Track-B: Berkeley Function-Calling Leaderboard `v3`, Sierra `tau-bench` Retail, `BigCodeBench v0.1.3` ve `SWE`-bench Verified), ayrıca `exp-003` çok üreticili değerlendirmeleri (`Shape D` üzerinde `OpenAI gpt-oss-120b` `+45.83` yüzde puan, `xAI Grok 4.20` `+44.17` yüzde puan) ve `6` gerçek üst-akış GitHub kusur kaydı (`Opus 5.5` tarafından `5/6` yamalanıp `pytest` ile doğrulandı, ardından `5/6` `0` model çağrısıyla yeniden oynatıldı) genelinde sinirsel sentez, görülmemiş anahtar kütlesinin yüksek kaldığı her yerde büyük kazanç sağlar; öte yandan genişletilmiş düşünme (`49/50`) ve çok turlu yantümce geri bildirimi (`50/50`), biricik `3-satisfiability` formüllerindeki `1,024` belirteçlik kırpılma uçurumunu çözer (yine de tek başına çalışan çatışma güdümlü yantümce öğrenimi bunu sıfır dolara `50/50` yakalar) ve çevrimiçi kristalleşme yinelenen Zipf dağılımlı model çağrılarını ve enerjiyi `3.59×` azaltır.
