---
title: "FormJEPA: गैर-पतन मानक प्रोग्राम वर्ल्ड मॉडल, फ़ेडरेटेड प्रशिक्षण, और बंद-लूप एक्चुएटर सत्यापन"
deck: "FormJEPA प्रसरण-अपरिवर्तनीयता-सहप्रसरण नियमितीकरण (variance-invariance-covariance regularization) और संवेग लक्ष्य एनकोडर का उपयोग करते हुए मानक De Bruijn प्रोग्राम निरूपणों तथा निर्धारक निष्पादन ट्रेसों पर एक द्वि-स्तरीय Joint-Embedding Predictive Architecture को प्रशिक्षित करता है। एक 4-नोड विषम फ़ेडरेटेड रन (macOS Apple Silicon, Linux x86-64, Linux aarch64 Tegra, और Windows 11 x86-64) में, 96 अनदेखे विनिर्देशों पर अलग रखे गए मूल्यांकन में सिंगुलर-वैल्यू प्रभावी रैंक 24 में से 23.99, 97.92 प्रतिशत रिजीम रिकॉल, 96 में से 96 सत्यापित पूर्ण-प्रोग्राम संश्लेषण, और शून्य बच निकले झूठे प्रवेश प्राप्त होते हैं, जो 35 बहु-फ़ंक्शन कॉल-ग्राफ़ मॉड्यूल, G0 पर 1,280 में से 1,280 क्षमता-सैंडबॉक्स्ड मानक-लाइब्रेरी संक्रियाओं, Linux Tegra पर दिष्ट-धारा रेल शंट measured_j रसीदों, और 500 Hz बंद-लूप MuJoCo 4.0.1 एक्चुएटर सत्यापन तक विस्तारित होता है।"
lang: "hi"
source: "rce-form-jepa"
complete: true
---

<div id="formjepa-non-collapse-canonical-program-world-models-federated-training-and-closed-loop-actuator-verification" class="anchor-alias" aria-hidden="true"></div>

*संशोधन 058c0f3e, 30 नवंबर 2026। सार्वजनिक संदर्भ कार्यान्वयन: कमिट `8efcd0b0` और `258cbb11` पर [openIE-dev/rce](https://github.com/openIE-dev/rce) (`competence-catalog`: `src/form_jepa.rs`, `src/repo_jepa.rs`, `src/hil_mujoco.rs`, `src/runtime.rs`, `src/energy.rs`, `data/thor-ina3221-shunt-receipts.json`, और `assets/mujoco/rce_actuator_cell/model.xml`)। सहयोगी अध्ययन और इंटरैक्टिव मानचित्र: [Reality Code Engine](/papers/rce/), [World Coding](/papers/rce-jepa/), और [The Language Constellation](/constellation/) (`12,117` सूचीबद्ध भाषाओं में `100.0%` नामित-नोड कवरेज पर `270 / 270` व्याकरण-मापित भाषाएँ)।*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## सारांश

अधिकांश न्यूरल कोड जनरेटर सतही टोकनों को सतही टोकनों से मैप करते हैं, जिसके कारण एक सीखे गए मॉडल को टेक्स्ट कॉर्पोरा से चर-पुनर्नामकरण तुल्यता, वाक्यविन्यासी विराम-चिह्न, और अग्रगामी निष्पादन शब्दार्थ को नए सिरे से खोजना पड़ता है। यह अध्ययन Reality Code Engine (RCE) क्षमता आधार (competence substrate) के भीतर श्रम के एक वैकल्पिक विभाजन का मूल्यांकन करता है: चूँकि लक्ष्य मध्यवर्ती निरूपण का अग्रगामी निष्पादन शब्दार्थ निर्धारक (deterministic) और निष्पादन-योग्य है, इसलिए एक सीखे गए मॉडल को केवल एक मानक, पहचानकर्ता-मुक्त निरूपण अंतरिक्ष में प्रतिलोम खोज को दिशा देने की आवश्यकता होती है, जबकि एक निर्धारक रीप्ले और विनिर्देश द्वार (gate) प्रवेश का निर्णय करता है।

संदर्भ कार्यान्वयन (`competence-catalog` में `HierFormJepa` और `RepoFormJepa`) एक द्वि-स्तरीय Joint-Embedding Predictive Architecture (रिजीम वर्गीकारक और सतत अव्यक्त भविष्यवक्ता) को Variance-Invariance-Covariance Regularization (`VICReg`) तथा घातांकीय गतिमान औसत (`EMA`) लक्ष्य एनकोडर ($\tau = 0.96$) के साथ जोड़ता है। अव्यक्त सदिश (latents) उम्मीदवार टेम्पलेट्स और प्रति-उदाहरण-निर्देशित संश्लेषण लूपों को रैंक और पैरामीटराइज़ करते हैं; अव्यक्त सदिशों को कभी भी सीधे असत्यापित टेक्स्ट में डिकोड नहीं किया जाता। 8 एल्गोरिदमिक रिजीमों में फैले 480 प्रशिक्षण युग्मों और 96 अलग रखे गए विनिर्देशों पर एक 4-नोड विषम फ़ेडरेटेड औसत (`FedAvg`) रन में, वैश्विक मॉडल सिंगुलर-वैल्यू प्रभावी रैंक `23.99 / 24.0`, न्यूनतम प्रति-आयाम मानक विचलन `0.2737`, धनात्मक और बेमेल युग्मों के बीच `11.0x` माध्य ऊर्जा पृथक्करण (`0.01083` बनाम `0.11918`), `97.92%` (`94/96`) रिजीम सटीकता, `96/96` (`100.0%`) रीप्ले-और-विनिर्देश-सत्यापित पूर्ण-प्रोग्राम संश्लेषण, और परस्पर-विरोधी इनपुटों पर `0` बच निकले झूठे प्रवेश बनाए रखता है। यही स्थापत्य बहुभाषी बहु-फ़ंक्शन कॉल ग्राफ़ (`35/35` सत्यापित मॉड्यूल, Rust, Python, और C पुनर्नामकरणों के पार `0.0` निरूपण विचलन), इन-प्रोसेस मानक-लाइब्रेरी निष्पादन (`1,279 / 1,280` गैर-विशेषाधिकार प्राप्त संक्रियाएँ और `G0` पर निर्धारक `CapSandbox` के अधीन `1,280 / 1,280` = `100.0%`), Linux Tegra पर भौतिक दिष्ट-धारा रेल शंट `measured_j` टेलीमेट्री (`G0` लुकअप प्रति `0.164 uJ` सकल / `9.17 nJ` शुद्ध गतिक बनाम कोल्ड `RepoFormJepa` संश्लेषण प्रति `3.62 J` सकल / `0.357 J` शुद्ध गतिक, अर्थात् `G0` पुनरावृत्ति पर `38.9M x` गतिक-जूल कमी), और बंद-लूप `500 Hz` MuJoCo `4.0.1` सिमुलेशन-इन-द-लूप एक्चुएटर सत्यापन (`6.90 N` शिखर बल और `8,625 Pa` शिखर दाब के अधीन `0.48 mm` के भीतर अभिसरित होते `4/4` एपिसोड) तक विस्तारित होता है।

**सरल शब्दों में**

1. सामान्य कोड मॉडल चर नामों और सिंटैक्स नियमों का अनुमान लगाने में अपनी क्षमता खर्च करते हैं। FormJEPA पहले चर और सहायक फ़ंक्शन नामों को हटा देता है, जिससे समतुल्य Rust, Python, और C प्रोग्राम ठीक एक ही संरचनात्मक बिंदु पर मैप होते हैं।
2. किसी छिपे हुए सदिश से अंधेरे में कोड उत्पन्न करने के बजाय, FormJEPA यह अनुमान लगाता है कि संरचनात्मक अंतरिक्ष में समाधान कहाँ स्थित है, लूप, शाखाओं और सहायक कॉलों के साथ उम्मीदवार प्रोग्रामों का प्रस्ताव करता है, और आवश्यक उदाहरणों व अपरिवर्तनीय शर्तों (invariants) के विरुद्ध प्रत्येक उम्मीदवार को वास्तव में चलाकर परखता है। यदि कोई भी उम्मीदवार हर जाँच में सफल नहीं होता, तो सिस्टम अटकल लगाने के बजाय रुक जाता है।
3. एक बार जब कोई विनिर्देश हल हो जाता है और जाँच लिया जाता है, तो सत्यापित प्रोग्राम को मानक हस्ताक्षर द्वारा अनुक्रमित कर दिया जाता है ताकि दोहराए गए या अलग शब्दों में कहे गए अनुरोध खोज को दोहराने के बजाय माइक्रोजूल में सीधे तालिका लुकअप द्वारा हल हो जाएँ।

<div id="terms-and-labels" class="anchor-alias" aria-hidden="true"></div>

## शब्दावली और लेबल

<ul id="terms">
<li>RCE: Reality Code Engine, वह निर्धारक मध्यवर्ती निरूपण और रनटाइम जिसका अध्ययन इस साइट के सहयोगी शोधपत्रों में किया गया है</li>
<li>JEPA, I-JEPA, V-JEPA: Joint-Embedding Predictive Architecture, Image-JEPA, और Video-JEPA, स्व-पर्यवेक्षित वर्ल्ड-मॉडल स्थापत्य जो कच्चे सतही टोकनों या पिक्सेलों के बजाय लक्ष्य निरूपणों की भविष्यवाणी करते हैं</li>
<li>VICReg: Variance-Invariance-Covariance Regularization, एक गैर-कॉन्ट्रास्टिव उद्देश्य जो ऋणात्मक-युग्म मेमोरी बैंकों के बिना निरूपण पतन (representation collapse) को रोकता है</li>
<li>BYOL, EMA: Bootstrap Your Own Latent और घातांकीय गतिमान औसत (exponential moving average), संवेग पैरामीटर अद्यतनों के माध्यम से लक्ष्य-एनकोडर स्थिरीकरण</li>
<li>CEGIS, MPC: प्रति-उदाहरण-निर्देशित आगमनात्मक संश्लेषण (counterexample-guided inductive synthesis) और मॉडल-भविष्यसूचक नियंत्रण (model-predictive control)</li>
<li>EARS, WHEN, THE, SYSTEM, SHALL, RETURN: Easy Approach to Requirements Syntax और इसके बड़े अक्षरों वाले उपवाक्य कीवर्ड (`WHEN ... THE SYSTEM SHALL RETURN ...`)</li>
<li>CE: क्रॉस-एंट्रॉपी वर्गीकरण हानि (cross-entropy classification loss)</li>
<li>AST, IR, CFG: अमूर्त वाक्यविन्यास वृक्ष (abstract syntax tree), मध्यवर्ती निरूपण (intermediate representation), और नियंत्रण-प्रवाह ग्राफ़ (control-flow graph)</li>
<li>SHA, UTF, JSON, XML: Secure Hash Algorithm (`SHA-256`), Unicode Transformation Format (`UTF-8`), JavaScript Object Notation, और Extensible Markup Language</li>
<li>SVD: सिंगुलर वैल्यू डिकम्पोज़िशन, जिसका उपयोग यहाँ अव्यक्त प्रभावी रैंक को मापने के लिए किया गया है</li>
<li>FedAvg: कच्चे स्रोत ट्रेसों का केंद्रीकरण किए बिना वितरित प्रशिक्षण नोड्स के पार फ़ेडरेटेड औसत (Federated Averaging)</li>
<li>G0, G1, G2, G3: `competence-catalog` में `G0` सामग्री-संबोधित लुकअप (`1 uJ` घोषित आधार-सीमा) से लेकर परिबद्ध मरम्मत और सीखे गए `JEPA` प्रस्ताव तक के कैस्केड स्तर (गियर)</li>
<li>CPU, SoC, OS, RAPL, AMD, AI, NVIDIA, AGX: केंद्रीय प्रसंस्करण इकाई, सिस्टम-ऑन-चिप, ऑपरेटिंग सिस्टम, Running Average Power Limit हार्डवेयर ऊर्जा काउंटर, Advanced Micro Devices (`Ryzen AI`), कृत्रिम बुद्धिमत्ता, NVIDIA Corporation, और Jetson `AGX` एम्बेडेड प्लेटफ़ॉर्म</li>
<li>INA3221, INA238, TI, DC, GPU, MSS, SYS, VIN: दिष्ट-धारा (DC) रेलों पर Texas Instruments `INA3221` 3-चैनल मॉड्यूल शंट (`VDD_GPU`, `VDD_CPU_SOC_MSS`, `VIN_SYS_5V0`) और `INA238` कैरियर इनपुट शंट (`VIN_CARRIER_TOTAL`)</li>
<li>ARM64, RV64IM, ELF64, PASS: 64-बिट Arm अनुदेश समुच्चय, 64-बिट RISC-V पूर्णांक/गुणन प्रोफ़ाइल, 64-बिट Executable and Linkable Format, और उत्तीर्ण दहलीज़ जाँच</li>
<li>L1, L2, L3: बोर्ड/रेल (`L1`), पैकेज/चिप (`L2`), और प्रति-प्रक्रिया (`L3`) टेलीमेट्री स्तर (Jetson AGX Thor पर `TI INA3221` और `TI INA238` DC रेल शंट `measured_j`; M5 Max और Ryzen AI Max+ 395 पर `IOReport` और `RAPL` `reported_j`)</li>
<li>MJCF, HIL, SIL, PD: MuJoCo XML मॉडल प्रारूप, हार्डवेयर-इन-द-लूप, सिमुलेशन-इन-द-लूप, और आनुपातिक-अवकलज (proportional-derivative) फ़ीडबैक नियंत्रण</li>
<li>ISO, TS, IEC, EU: International Organization for Standardization, Technical Specification (`ISO/TS 15066`), International Electrotechnical Commission (`IEC 61508`), और European Union Regulation `2023/1230`</li>
<li>PRNG, CI, MSRV: निर्धारक छद्म-यादृच्छिक संख्या जनरेटर, निरंतर एकीकरण, और न्यूनतम समर्थित Rust संस्करण</li>
</ul>

इस पूरे अध्ययन में चार टेलीमेट्री वर्गों को कड़ाई से अलग रखा गया है (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`):

- **भौतिक शंट (`measured_j`: `L1` / `L2` DC रेलें)** `NVIDIA Jetson AGX Thor` (`data/thor-ina3221-shunt-receipts.json`) पर `TI INA3221` (`/sys/class/hwmon/hwmon5` पर `VDD_GPU + VDD_CPU_SOC_MSS + VIN_SYS_5V0`) और `TI INA238` (`/sys/class/hwmon/hwmon6` पर `VIN_CARRIER_TOTAL`, जिसे अलग से दर्ज किया जाता है और कभी भी `INA3221` के साथ नहीं जोड़ा जाता) से समाकलित वोल्टेज-गुणा-धारा पाठ्यांकों को दर्शाता है, जिसे `2,200 ms` गवर्नर ठहराव के बाद `Falsifier 6` (`<= 5.0%` पूर्व/पश्च निष्क्रिय आधार-रेखा विचलन) के द्वार द्वारा नियंत्रित किया जाता है।
- **मापित (गिनतियाँ, दीवार-घड़ी समय, और सिमुलेशन प्रक्षेपवक्र)** सार्वजनिक परीक्षण सूट को चलाकर पुनरुत्पादित सटीक परीक्षण गिनतियों, सिंगुलर मानों, दीवार-घड़ी अवधियों, और निर्धारक MuJoCo `4.0.1` अवस्था/बल प्रक्षेपवक्रों को दर्शाता है।
- **रिपोर्ट किया गया (`reported_j`: `L2` हार्डवेयर काउंटर)** `M5 Max` पर Apple Silicon `IOReport` और `AMD Ryzen AI Max+ 395` पर Linux `powercap` `intel-rapl` / `amd-rapl` से प्राप्त ऑन-चिप ऊर्जा काउंटर पाठ्यांकों को दर्शाता है।
- **घोषित (`est_uj`)** निर्धारक क्रमबद्धता के लिए रसीद संरचनाओं में रखे गए विश्लेषणात्मक पूर्णांक गियर-लागत स्थिरांकों (`G0` हैश लुकअप के लिए `1 uJ`, कोल्ड प्रस्ताव के लिए `5,000 uJ`) को दर्शाता है।

<div id="1-related-work-and-architectural-motivation" class="anchor-alias" aria-hidden="true"></div>

## 1. संबंधित कार्य और स्थापत्य प्रेरणा

Joint-Embedding Predictive Architectures कच्चे पिक्सेलों या टोकनों का पुनर्निर्माण करने के बजाय अव्यक्त अंतरिक्ष (latent space) के भीतर संदर्भ संकेत से लक्ष्य संकेत के निरूपण की भविष्यवाणी करते हैं (LeCun, 2022; Assran et al., 2023; Bardes et al., 2024)। दृश्य और देहधारी (embodied) डोमेनों (`I-JEPA`, `V-JEPA 2`) में, एनकोडर और अग्रगामी वातावरण गतिकी दोनों को प्रेक्षणों से सीखना पड़ता है क्योंकि अंतर्निहित भौतिक जगत केवल आंशिक रूप से प्रेक्षित होता है। अव्यक्त जनरेटिव मॉडलों के हालिया विश्लेषण यह भी दिखाते हैं कि एक स्थिर `JEPA` निरूपण के ऊपर सीधा टोकन या पिक्सेल डिकोडर प्रशिक्षित करने से जनरेशन गुणवत्ता घट जाती है जब तक कि अव्यक्त अंतरिक्ष को प्रतिलोमन (inversion) के लिए स्पष्ट रूप से नियमित न किया जाए; यही यहाँ इस नियम को प्रेरित करता है कि अव्यक्त सदिश सीधे अजाँचे कोड का उत्सर्जन करने के बजाय खोज को रैंक और निर्देशित करते हैं।

प्रोग्राम संश्लेषण एक विशिष्ट रिजीम में स्थित है: एक सुपरिभाषित मध्यवर्ती निरूपण (`Stmt` और `RCE` रनटाइम) का अग्रगामी संक्रमण शब्दार्थ सटीक, निर्धारक और निष्पादित करने में तेज़ है। यह वर्ल्ड-मॉडल नियोजन को सीधे दो स्थापित संश्लेषण परंपराओं से जोड़ता है:

1. **Counterexample-Guided Inductive Synthesis (`CEGIS`)** (Solar-Lezama et al., 2006; Alur et al., 2013), जिसमें एक संश्लेषक एक उम्मीदवार कार्यान्वयन का प्रस्ताव करता है और एक सत्यापक या तो उसे स्वीकार करता है या एक ठोस साक्षी इनपुट लौटाता है जिस पर उम्मीदवार विफल हो जाता है।
2. **लाइब्रेरी अधिगम और वेक-स्लीप अमूर्तन** (Ellis et al., 2021, *DreamCoder*; Bowers et al., 2023, *Stitch*), जिसमें सत्यापित समाधानों को पुन: प्रयोज्य, संयोजनीय अमूर्तनों में संपीड़ित किया जाता है ताकि बाद के कार्यों के लिए उथली खोज पर्याप्त हो।

`FormJEPA` इन धाराओं को संयोजित करता है:

- **शून्य अल्फ़ा-पुनर्नामकरण प्रसरण वाला लक्ष्य एनकोडर।** स्रोत प्रक्रियाओं को मानक `Stmt` वृक्षों (`Let`, `Assign`, `If`, `While`, `Return`, तथा मॉड्यूल दायरे में `LetFn`, `LetCall`, और `Call`) में लिफ़्ट किया जाता है, De Bruijn स्थितीय सूचकांकों में सामान्यीकृत किया जाता है, और निर्धारक प्रोब सदिशों पर मूल्यांकित किया जाता है। स्थानीय चरों या सहायक फ़ंक्शनों का नाम बदलने से लक्ष्य फ़ीचर सदिश फ़्लोटिंग-पॉइंट मशीन परिशुद्धता तक अभिन्न रहता है (Manhattan विचलन `0.0`)।
- **गैर-पतन स्व-पर्यवेक्षित प्रशिक्षण।** संदर्भ एनकोडर संरचित मंशा विनिर्देशों (`EARS` उपवाक्यों, प्रोब हस्ताक्षरों, और प्राकृतिक-भाषा टोकनों) को पढ़ते हैं और एक स्थूल `8`-मार्गी एल्गोरिदमिक रिजीम वितरण तथा एक `24`-आयामी सतत अव्यक्त सदिश दोनों की भविष्यवाणी करते हैं। प्रशिक्षण संवेग `EMA` लक्ष्य एनकोडर ($\tau = 0.96$, Grill et al., 2020) के विरुद्ध `VICReg` अपरिवर्तनीयता, हिंज-प्रसरण ($\gamma = 0.30$), और ऑफ़-डायगोनल सहप्रसरण दंडों (Bardes, Ponce and LeCun, 2022) को न्यूनतम करता है।
- **रीप्ले द्वार के अधीन अव्यक्त-निर्देशित `MPC` + `CEGIS`।** एक विनिर्देश दिए जाने पर, भविष्यवक्ता संरचनात्मक रिजीमों को रैंक करता है, बंद-रूप साक्षी अंतर्वेशन (closed-form witness interpolation) द्वारा एफ़ाइन और लूप सीमाओं को प्रारंभ करता है, सभी साक्षी प्रोबों और `EARS` अपरिवर्तनीयों के विरुद्ध उम्मीदवार `Stmt` प्रोग्रामों तथा एकल-चरण उत्परिवर्तनों का रोलआउट करता है, और किसी उम्मीदवार को तभी स्वीकार करता है जब प्रत्येक जाँच उत्तीर्ण हो। स्वीकृत प्रोग्राम `G0` हस्ताक्षर तालिका में क्रिस्टलीकृत हो जाते हैं।

<div id="2-non-collapse-objective-and-canonical-representation" class="anchor-alias" aria-hidden="true"></div>

## 2. गैर-पतन उद्देश्य और मानक निरूपण

मान लीजिए कि $x$ एक मंशा विनिर्देश (`IntentSpec`: प्राकृतिक-भाषा सारांश, `EARS` उपवाक्य, और इनपुट-आउटपुट साक्षी प्रोब) को दर्शाता है और $y$ एक सत्यापित कार्यान्वयन (`Stmt`) को दर्शाता है। ऑनलाइन संदर्भ एनकोडर $f_\theta$, $x$ को रिजीम लॉजिट्स $g_\theta(x) \in \mathbb{R}^8$ और सतत निरूपण $\hat{z} = p_\theta(f_\theta(x)) \in \mathbb{R}^D$ ($D = 24$) पर मैप करता है। लक्ष्य एनकोडर $f_\xi$, जिसे $\tau = 0.96$ के साथ घातांकीय गतिमान औसत $\xi \leftarrow \tau \xi + (1 - \tau)\theta$ द्वारा अद्यतन किया जाता है, मानकीकृत प्रोग्राम $y$ को $z = f_\xi(y) \in \mathbb{R}^D$ पर मैप करता है।

एक बैच $Z = [z_1, \dots, z_B]^\top \in \mathbb{R}^{B \times D}$ और भविष्यवाणियों $\hat{Z} = [\hat{z}_1, \dots, \hat{z}_B]^\top$ पर, प्रशिक्षण उद्देश्य चार पदों को जोड़ता है:

$$
\mathcal{L}(\theta) = \lambda_{\text{inv}} \frac{1}{B} \sum_{i=1}^{B} \|\hat{z}_i - \text{sg}(z_i)\|_2^2 + \lambda_{\text{var}} \frac{1}{D} \sum_{d=1}^{D} \max\!\left(0, \gamma - \sqrt{\text{Var}(\hat{Z}_{:,d}) + \varepsilon}\right) + \lambda_{\text{cov}} \frac{1}{D} \sum_{d \neq d'} \text{Cov}(\hat{Z})_{d,d'}^2 + \lambda_{\text{reg}} \mathcal{L}_{\text{CE}}(g_\theta(x), r(y))
$$

जहाँ $\text{sg}(\cdot)$ संवेग लक्ष्य शाखा के माध्यम से ग्रेडिएंट्स को रोकता है, $\gamma = 0.30$ प्रति-आयाम फैलाव लागू करता है, ऑफ़-डायगोनल सहप्रसरण अव्यक्त निर्देशांकों को असंबंधित (decorrelate) करता है, और $\mathcal{L}_{\text{CE}}$ `8` संरचनात्मक रिजीमों (`LinearAffine`, `RatioDifference`, `ClampFloorCeiling`, `PiecewiseBranch`, `BoundedLoopSum`, `QuadraticPolynomial`, `DiscreteControlPD`, और `Modular Bitwise`) का पर्यवेक्षण करता है।

निरूपण पतन का मात्रात्मक ऑडिट करने के लिए, मान लीजिए कि $\sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_D \ge 0$ केंद्रित अलग रखे गए (holdout) एम्बेडिंग आव्यूह के सिंगुलर मान हैं। सामान्यीकृत सिंगुलर प्रायिकताएँ $p_k = \sigma_k / \sum_{j=1}^{D} \sigma_j$ स्पेक्ट्रल प्रभावी रैंक को परिभाषित करती हैं (Roy and Vetterli, 2007):

$$
\text{erank}(Z) = \exp\!\left(-\sum_{k=1}^{D} p_k \ln p_k\right) \in [1, D]
$$

एक पतित एनकोडर प्रसरण को एक या कुछ दिशाओं में केंद्रित कर देता है ($\text{erank} \ll D$), जबकि एक समदैशिक (isotropic) पूर्ण-रैंक एम्बेडिंग $D = 24.0$ के निकट पहुँचती है।

<div id="3-heterogeneous-4-node-federated-training-fedavg" class="anchor-alias" aria-hidden="true"></div>

## 3. विषम 4-नोड फ़ेडरेटेड प्रशिक्षण (`FedAvg`)

चूँकि लक्ष्य निरूपण केवल मानक De Bruijn संरचना और निर्धारक प्रोब ट्रेसों पर निर्भर करते हैं, इसलिए विभिन्न भाषाओं में निजी स्रोत रिपॉज़िटरी रखने वाले क्लाइंट स्थानीय `FormJEPA` प्रतियों को प्रशिक्षित कर सकते हैं और स्रोत पहचानकर्ताओं या कच्चे कोड का आदान-प्रदान किए बिना Federated Averaging (`FedAvg`, McMahan et al., 2017) के माध्यम से भारों (weights) का समेकन कर सकते हैं।

एक `480`-युग्म कॉर्पस (`8` रिजीमों में से प्रत्येक में `60` सत्यापित विनिर्देश-प्रोग्राम युग्म) को एक असंयुक्त `96`-विनिर्देश अनदेखे अलग रखे गए सेट (प्रति रिजीम `12`) के साथ `4` भौतिक मशीनों में विभाजित किया गया (प्रति नोड `120` स्थानीय युग्म, `3` `FedAvg` संचार चक्र, प्रति चक्र `4` स्थानीय एपॉक):

| नोड | हार्डवेयर और OS | स्थापत्य | स्थानीय प्रशिक्षण दीवार-समय | स्थानीय प्रशिक्षण ऊर्जा (`reported_j`) | `G0` लुकअप बनाम 3-चरणीय जाँच (`reported_j`) |
|---|---|---|---|---|---|
| Node 1 | Apple MacBook Pro (`M5 Max`, `macOS`) | `aarch64` | `0.021 s` (`3` चक्र) | `949,594 uJ` (`0.950 J`, `IOReport`) | `39.19 uJ` बनाम `202,714 uJ` (`5,172.3x`) |
| Node 2 | Framework Workstation (`AMD Ryzen AI Max+ 395`, `Linux`) | `x86_64` | `0.024 s` (`3` चक्र) | `3,006,663 uJ` (`3.007 J`, `RAPL`) | `107.44 uJ` बनाम `648,510 uJ` (`6,035.9x`) |
| Node 3 | NVIDIA Jetson AGX Thor (`Linux` Tegra) | `aarch64` | `0.025 s` (`3` चक्र) | रन में काउंटर विशेषाधिकार सक्षम नहीं | सत्यापित बिट-सटीक `SHA-256` डाइजेस्ट |
| Node 4 | Intel Core i7 Workstation (`Windows 11 Pro`) | `AMD64` (`x86_64`) | `0.027 s` (`3` चक्र) | रन में काउंटर विशेषाधिकार सक्षम नहीं | सत्यापित बिट-सटीक `SHA-256` डाइजेस्ट |

`96` अनदेखे अलग रखे गए विनिर्देशों पर, समेकित `FedAvg` मॉडल ने निम्नलिखित मापित मीट्रिक प्राप्त किए:

| `96` अनदेखे अलग रखे गए विनिर्देशों पर मीट्रिक | मापित मान | गैर-पतन / सुरक्षा दहलीज़ |
|---|---|---|
| स्पेक्ट्रल प्रभावी रैंक $\text{erank}(Z)$ | `23.99 / 24.0` | `>= 18.0` |
| न्यूनतम प्रति-आयाम मानक विचलन | `0.2737` | `>= 0.25` |
| माध्य धनात्मक-युग्म अव्यक्त ऊर्जा $\|\hat{z} - z\|_2^2$ | `0.01083` | `< 0.03` |
| माध्य ऋणात्मक-युग्म अव्यक्त ऊर्जा (बेमेल युग्म) | `0.11918` (`11.0x` अनुपात) | `> 3.0x` धनात्मक ऊर्जा |
| Top-1 संरचनात्मक रिजीम सटीकता | `97.92%` (`94 / 96`) | `>= 85.0%` |
| Top-3 रिजीम रिकॉल (`Recall@3`) | `97.92%` (`94 / 96`) | `>= 95.0%` |
| रीप्ले + `EARS` सत्यापित पूर्ण-प्रोग्राम संश्लेषण | `100.0%` (`96 / 96`) | `>= 90.0%` |
| परस्पर-विरोधी विनिर्देशों पर बच निकले झूठे प्रवेश | `0` | `0` (कठोर द्वार) |

उन `2 / 96` विनिर्देशों पर भी जहाँ top-1 रिजीम वर्गीकरण ने वास्तविक रिजीम को दूसरे स्थान पर रखा, शीर्ष-रैंक वाले रिजीमों पर परिबद्ध `MPC` रोलआउट ने फिर भी एक सटीक कार्यान्वयन खोज निकाला और उसे रीप्ले-सत्यापित किया (`96 / 96`), जबकि परस्पर-विरोधी साक्षी समुच्चयों (`WHEN x = 2 RETURN 9` के साथ युग्मित `WHEN x = 2 RETURN 4`) को निर्धारक रूप से अस्वीकार कर दिया गया (`0` झूठे प्रवेश)।

<div id="4-scaling-to-multi-function-call-graphs-repoformjepa" class="anchor-alias" aria-hidden="true"></div>

## 4. बहु-फ़ंक्शन कॉल ग्राफ़ तक विस्तार (`RepoFormJepa`)

एकल-प्रक्रिया संश्लेषण यह प्रश्न खुला छोड़ देता है कि क्या मानक लक्ष्य एनकोडिंग आंतरिक सहायक कॉलों वाले बहु-फ़ंक्शन मॉड्यूल में टिक पाती है। `src/repo_jepa.rs` लिफ़्टिंग, मानक एनकोडिंग, और `JEPA`-निर्देशित संयोजन को बहु-प्रक्रिया मॉड्यूल (`Stmt::LetFn`, `Stmt::LetCall`, `Stmt::Call`) तक विस्तारित करता है:

1. **बहुभाषी बहु-फ़ंक्शन लिफ़्टिंग (`lift_repo_module`)।** Rust (टाइप एनोटेशन सहित `pub fn` / `fn`), Python (`def`), और C (`int` / `long` फ़ंक्शन) में लिखे गए मॉड्यूल एक एकीकृत निष्पादन-योग्य `Stmt` कॉल ग्राफ़ में लिफ़्ट होते हैं, जिसका विश्लेषण `xref` कॉल-एज निष्कर्षण द्वारा किया जाता है।
2. **कॉल-ग्राफ़ अल्फ़ा-अपरिवर्तनीयता (`encode_repo_module_raw`)।** एक `48`-आयामी मॉड्यूल निरूपण संरचना हिस्टोग्राम, कॉल-ग्राफ़ इन-डिग्री स्पेक्ट्रा, शृंखला गहराई, और निर्धारक De Bruijn निष्पादन ट्रेसों को जोड़ता है। भिन्न पैरामीटर और सहायक पहचानकर्ताओं के साथ Rust (`scale_step` -> `floor_zero`), Python (`helper_one` -> `helper_two`), और C (`f_a` -> `f_b`) में कार्यान्वित 2-सहायक + कॉलर पाइपलाइन के पार, युग्मवार निरूपण Manhattan दूरी `< 10^-12` (`0.0` मापित विचलन) है और `repo_structural_key` तीनों भाषाओं में अभिन्न `SHA-256` डाइजेस्ट उत्पन्न करता है।
3. **संयोजनीय सहायक संश्लेषण (`RepoFormJepa`)।** साक्षी प्रोबों और `EARS` अपरिवर्तनीयों पर संश्लेषित कॉलर ग्लू के साथ सत्यापित सहायक क्षमताओं (`clamp0`, `abs_val`, `min2`, `tri_sum`, `sq_term`) को जोड़ने पर `>= 70` स्थैतिक कॉल एजेस में फैले `35 / 35` (`100.0%`) बहु-फ़ंक्शन मॉड्यूल `0` बच निकले झूठे प्रवेशों के साथ स्वीकार किए गए। अलग शब्दों में दोहराए गए विनिर्देशों ने `0` उम्मीदवार मूल्यांकनों में `G0` कैश को हिट किया (`12 / 12` पुनरावृत्ति जाँचें)।

<div id="5-general-g0-standard-library-executor-closure-and-physical-ina3221-dc-shunt-measured_j" class="anchor-alias" aria-hidden="true"></div>

## 5. सामान्य `G0` मानक-लाइब्रेरी निष्पादक संवरक और भौतिक `INA3221` DC शंट `measured_j`

क्रिस्टलीकृत क्षमता को किसी बाह्य कंपाइलर या न्यूरल मॉडल को कॉल किए बिना निष्पादित करने के लिए, इन-प्रोसेस रनटाइम ब्रिज (`src/runtime.rs` में `RuntimeBridge::call_general`) को मानक लाइब्रेरी (`data/stdlib-basis-index.json` में `1,280` सार्वजनिक संक्रियाएँ) के पार JSON तर्कों को टाइप्ड `RCE` Form में मार्शल करना होता है।

`struct-registry.json` (आभासी फ़ाइलसिस्टम `Fs`, निर्धारक `Rng`, `Ratchet`, `Event`, और `Client` सहित `173` मानक-लाइब्रेरी स्ट्रक्ट्स), `kind-registry.json` (`events.Jv`, `linalg.Mat`, `xml.Xml`, `enc.JsonDoc`, और `enc.Cbor` के लिए निर्धारक `BTreeMap` कंस्ट्रक्टर क्रमबद्धता और प्रत्यय-योग्य मॉड्यूल समाधान वाले `23` पुनरावर्ती योग प्रकार), `Map[K, V]` और `Option[T]` मार्शलिंग, अबद्ध जेनेरिक रिटर्न इंस्टैंशिएशन (`()->Plan[T0]`, `()->Deque[T0]`, `()->OrdMap[K,V]`), कॉलर-मॉड्यूल टाइप शैडोइंग गार्ड्स, और स्पष्ट `CapSandbox` होस्ट नीतियों (`src/runtime.rs`, कमिट `258cbb11`) का विस्तार करने से लाइव इन-प्रोसेस `sweep_coverage` ऑडिट इस स्तर तक पहुँचा:

- **`CapSandbox::unprivileged()` के अधीन इन-प्रोसेस निष्पादित `1,279 / 1,280` (`99.92%`) मानक-लाइब्रेरी संक्रियाएँ**, जहाँ केवल `rand.det.from_entropy` (`Cap[Entropy]`) को `capability refused: missing Cap[Entropy]` के साथ निर्धारक रूप से अस्वीकार किया जाता है।
- **`CapSandbox::deterministic_fixture()` के अधीन कवर की गईं `1,280 / 1,280` (`100.00%`) मानक-लाइब्रेरी संक्रियाएँ**, जिनमें ठोस मार्शल्ड मान लौटाने वाली `988` संक्रियाएँ और निर्धारक डोमेन ट्रैप्स (`DivisionByZero`, `BadSeed`, `FsErr`, पूर्व-शर्त गार्ड) का अभ्यास करने वाली `292` संक्रियाएँ शामिल हैं, तथा `0` संक्रियाएँ अकवर रहीं।

भौतिक दिष्ट-धारा रेलों (`measured_j`) पर `G3 -> G0` क्रिस्टलीकरण अनुपात को स्थापित करने के लिए, `examples/thor_shunt_bench.rs` (`258cbb11` पर `data/thor-ina3221-shunt-receipts.json`) ने `400 ms` पूर्व-निष्क्रिय और पश्च-निष्क्रिय विंडो से पहले `2,200 ms` गवर्नर ठहराव के बाद `NVIDIA Jetson AGX Thor` (`Linux 6.8.12-1021-tegra aarch64`) पर `TI INA3221` 3-चैनल मॉड्यूल शंट (`VDD_GPU + VDD_CPU_SOC_MSS + VIN_SYS_5V0`) और पृथक `TI INA238` कैरियर शंट का नमूना लिया:

| Jetson AGX Thor पर कार्यभार (`TI INA3221` मॉड्यूल शंट `measured_j`) | क्रियाएँ | पूर्व/पश्च निष्क्रिय विचलन (`Falsifier 6 <= 5.0%`) | प्रति क्रिया सकल मॉड्यूल `measured_j` | प्रति क्रिया शुद्ध गतिक मॉड्यूल `measured_j` | कैरियर `TI INA238` सकल विंडो `measured_j` (पृथक) |
|---|---|---|---|---|---|
| एकल `G0` लुकअप (`1,000` के `150,000` बैच = `150M` लुकअप) | `150,000,000` | `0.21%` (`PASS`) | `0.164 uJ` (`163.87 nJ`) | `0.00917 uJ` (`9.17 nJ`) | `34.78 J` (`1.193 s`) |
| 4-आर्टिफ़ैक्ट संप्रभु संकलन (`ARM64` + `x86-64` + `RV64IM` + `ELF64`) | `20,000` | `3.04%` (`PASS`) | `1,102.81 uJ` (`1.103 mJ`) | `59.84 uJ` | `31.62 J` (`1.061 s`) |
| कोल्ड `RepoFormJepa` बहु-फ़ंक्शन कॉल-ग्राफ़ संश्लेषण | `25` | `0.00%` (`PASS`) | `3,618,674 uJ` (`3.619 J`) | `357,259 uJ` (`0.357 J`) | `125.15 J` (`4.188 s`) |
| बंद-लूप `500 Hz` एक्चुएटर ट्विन प्रमाणन (`hil::certify`) | `25` | `0.88%` (`PASS`) | `3,817,783 uJ` (`3.818 J`) | `360,995 uJ` (`0.361 J`) | `131.75 J` (`4.370 s`) |

एक बार जब कोई बहु-फ़ंक्शन विनिर्देश संश्लेषित और स्वीकृत हो जाता है (`0.357 J` शुद्ध गतिक `measured_j`), तो बाद के हिट्स को `G0` (`9.17 nJ` शुद्ध गतिक `measured_j`) से सेवित करने पर Jetson AGX Thor पर गतिक मॉड्यूल ऊर्जा **`38.9M x`** (`22.1M x` सकल मॉड्यूल ऊर्जा) कम हो जाती है।

<div id="6-closed-loop-500-hz-mujoco-401-actuator-verification" class="anchor-alias" aria-hidden="true"></div>

## 6. बंद-लूप `500 Hz` MuJoCo `4.0.1` एक्चुएटर सत्यापन

यह परखने के लिए कि क्या `FormJEPA`-संश्लेषित असतत नियंत्रक यथार्थवादी दृढ़-पिंड संपर्क गतिकी के अधीन भौतिक-सुरक्षा ऊर्जा और बल आवरणों को संतुष्ट करते हैं, `src/hil_mujoco.rs` और `assets/mujoco/rce_actuator_cell/model.xml`, `HierFormJepa` को MuJoCo `4.0.1` के साथ युग्मित करते हैं:

1. **संश्लेषित नियंत्रक और ट्विन द्वार।** `HierFormJepa` एक रीप्ले-और-`EARS`-सत्यापित आनुपातिक-अवकलज रेल नियंत्रक (`err_mm = 10, vel_term = 2` पर `32` इकाइयाँ; मूल बिंदु पर `0`) का संश्लेषण करता है, जो पहले निर्धारक `Plant2` ट्विन पर `4` विक्षुब्ध एपिसोडों में `hil::certify` उत्तीर्ण करता है।
2. **`500 Hz` MuJoCo `4.0.1` बंद-लूप रोलआउट।** `scripts/mujoco_hil_verify.py`, `mujoco.MjSpec` के माध्यम से `timestep = 0.002 s` (`500 Hz`, `mjINT_IMPLICITFAST`) पर `rce_actuator_cell/model.xml` (यांत्रिक एंड-स्टॉप्स और `8.0 cm^2` अनुवर्ती संपर्क पैड के साथ `[-0.23 m, +0.23 m]` यात्रा पर `0.5 kg` प्रिज़्मैटिक रेल कैरिज) को संकलित करता है और `4` प्रारंभिक अवस्था विक्षोभों से `750` बंद-लूप नियंत्रण चरण (`1.5 s`) चलाता है:
   - `x0 = -0.15 m, v0 = 0.00 m/s` -> `x_final = +0.000468 m`, शिखर बल `6.00 N`, शिखर दाब `7,500 Pa`,
   - `x0 = +0.18 m, v0 = -0.05 m/s` -> `x_final = -0.000462 m`, शिखर बल `6.90 N`, शिखर दाब `8,625 Pa`,
   - `x0 = -0.08 m, v0 = +0.10 m/s` -> `x_final = +0.000481 m`, शिखर बल `2.60 N`, शिखर दाब `3,250 Pa`,
   - `x0 = +0.12 m, v0 = 0.00 m/s` -> `x_final = -0.000475 m`, शिखर बल `4.80 N`, शिखर दाब `6,000 Pa`।
3. **सहयोगात्मक बल/दाब सीमाएँ, रीयल-टू-सिम पहचान, और अनुरूपता रिकॉर्ड।** सभी `4 / 4` एपिसोडों में, कैरिज यात्रा कड़ाई से `[-0.23 m, +0.23 m]` के भीतर रहती है, शिखर बल (`6.90 N`) `140 N` `ISO/TS 15066` अर्ध-स्थैतिक संदर्भ दहलीज़ से `20.3x` नीचे रहता है, और शिखर संपर्क दाब (`8,625 Pa`) `200 kPa` संदर्भ दहलीज़ से `23.2x` नीचे रहता है। रिकॉर्ड किए गए MuJoCo स्थिति और नियंत्रण उपसर्ग को `twin::identify2` में भेजने पर उम्मीदवार परिकल्पनाओं `{0.002 s, 0.010 s, 0.020 s}` में से वास्तविक `dt = 0.002 s` (`500 Hz`) प्लांट टाइमस्टेप पुनर्प्राप्त होता है, और `TrustLayer::module_a_file` एक हैश-शृंखलित `EU 2023/1230` Module-A आंतरिक उत्पादन नियंत्रण तकनीकी फ़ाइल (`trace_sha256` उपसर्ग `3b58d670b47e11fd`) उत्सर्जित करता है।

<div id="7-scope-limits-and-open-frontiers" class="anchor-alias" aria-hidden="true"></div>

## 7. कार्यक्षेत्र की सीमाएँ और खुले मोर्चे

इस अध्ययन का प्रत्येक दावा इसके परीक्षण हार्नेस के दायरे से परिबद्ध है:

- **एल्गोरिदमिक रिजीम विस्तार।** `HierFormJepa` और `RepoFormJepa` पूर्णांक/फ़िक्स्ड-पॉइंट `Stmt` प्रोग्रामों और `5`-सहायक कॉल ग्राफ़ (`480` फ़ेडरेटेड प्रशिक्षण युग्म, `96` एकल-प्रक्रिया अलग रखे गए विनिर्देश, `35` बहु-फ़ंक्शन मॉड्यूल) पर कार्य करते हैं। ट्रेड डिस्पैच (trait dispatch), अतुल्यकालिक समवर्तीता, और मिलियन-टोकन संदर्भ विंडो वाली विशाल हीप-प्रबंधन रिपॉज़िटरी तक विस्तार करने के लिए उसी रीप्ले द्वार के पीछे `FormJEPA` को बाह्य फ्रंटियर प्रस्तावकों के साथ जोड़ना आवश्यक है।
- **स्पष्ट `CapSandbox` फ़िक्सचर बनाम लाइव OS साइड इफ़ेक्ट्स।** इन-प्रोसेस `1,280 / 1,280` (`100.0%`) मानक-लाइब्रेरी संवरक गैर-विशेषाधिकार प्राप्त `Cap[Entropy]` कॉलों (`1,279 / 1,280`) को अस्वीकार करते हुए `CapSandbox::deterministic_fixture()` में निर्धारक क्षमता सीड्स के विरुद्ध `rand.det.from_entropy` का मूल्यांकन करता है; लाइव नेटवर्क सॉकेट और हार्डवेयर पेरिफ़ेरल प्रभाव होस्ट क्षमता टोकनों के द्वार द्वारा नियंत्रित रहते हैं।
- **भौतिक रोबोट हार्डवेयर और तृतीय-पक्ष प्रमाणन।** यद्यपि Jetson AGX Thor `TI INA3221` / `TI INA238` कंप्यूट रेलें अब `Falsifier 6`-सत्यापित `measured_j` रसीदें धारण करती हैं, MuJoCo `4.0.1` दृढ़-पिंड सिमुलेशन-इन-द-लूप (`SiL`) एक्चुएटर गतिकी प्रदान करता है (भौतिक रोबोट मोटर चरणों पर `measured_j` अभी असंग्रहीत है); फ़ोर्स-टॉर्क लोड सेल के साथ भौतिक रोबोट हार्डवेयर-इन-द-लूप (`HiL`) और अधिसूचित-निकाय `Annex III` / `IEC 61508` सत्यापन खुले इंजीनियरिंग चरण बने हुए हैं।

<div id="8-references" class="anchor-alias" aria-hidden="true"></div>

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 8. संदर्भ

<ul data-refs>
<li>Alur, R., Bodik, R., Juniwal, G., Martin, M. M. K., Raghothaman, M., Seshia, S. A., Singh, R., Solar-Lezama, A., Torlak, E., and Udupa, A. (2013). Syntax-guided synthesis. In <i>Formal Methods in Computer-Aided Design (FMCAD)</i>, pages 1 to 8.</li>
<li>Assran, M., Duval, Q., Misra, I., Bojanowski, P., Vincent, P., Rabbat, M., LeCun, Y., and Ballas, N. (2023). Self-supervised learning from images with a joint-embedding predictive architecture. In <i>Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)</i>, pages 15619 to 15629.</li>
<li>Bardes, A., Garrido, Q., Ponce, J., Chen, X., Rabbat, M., LeCun, Y., Assran, M., and Ballas, N. (2024). Revisiting feature prediction for learning visual representations from video. <i>Transactions on Machine Learning Research (TMLR)</i>.</li>
<li>Bardes, A., Ponce, J., and LeCun, Y. (2022). VICReg: Variance-invariance-covariance regularization for self-supervised learning. In <i>International Conference on Learning Representations (ICLR)</i>.</li>
<li>Bowers, M., Olausson, T. X., Wong, L., Grand, G., Tenenbaum, J. B., Ellis, K., and Solar-Lezama, A. (2023). Top-down synthesis for library learning. <i>Proceedings of the ACM on Programming Languages</i>, 7(POPL), pages 1182 to 1213.</li>
<li>Ellis, K., Wong, C., Nye, M., Sablé-Meyer, M., Morales, L., Hewitt, L., Cary, L., Solar-Lezama, A., and Tenenbaum, J. B. (2021). DreamCoder: Bootstrapping inductive program synthesis with wake-sleep library learning. In <i>Proceedings of the 42nd ACM SIGPLAN International Conference on Programming Language Design and Implementation (PLDI)</i>, pages 835 to 850.</li>
<li>Grill, J.-B., Strub, F., Altché, F., Tallec, C., Richemond, P. H., Buchatskaya, E., Doersch, C., Pires, B. A., Guo, Z. D., Azar, M. G., Piot, B., Kavukcuoglu, K., Munos, R., and Valko, M. (2020). Bootstrap your own latent: A new approach to self-supervised learning. In <i>Advances in Neural Information Processing Systems (NeurIPS)</i>, volume 33, pages 21271 to 21284.</li>
<li>ISO/TS 15066 (2016). <i>Robots and robotic devices: Collaborative robots</i>. International Organization for Standardization, Geneva.</li>
<li>LeCun, Y. (2022). A path towards autonomous machine intelligence. OpenReview preprint.</li>
<li>McMahan, B., Moore, E., Ramage, D., Hampson, S., and y Arcas, B. A. (2017). Communication-efficient learning of deep networks from decentralized data. In <i>Proceedings of the 20th International Conference on Artificial Intelligence and Statistics (AISTATS)</i>, pages 1273 to 1282.</li>
<li>Roy, O. and Vetterli, M. (2007). The effective rank: A measure of effective dimensionality. In <i>15th European Signal Processing Conference (EUSIPCO)</i>, pages 606 to 610.</li>
<li>Solar-Lezama, A., Tancau, L., Bodik, R., Seshia, S., and Saraswat, V. (2006). Combinatorial sketching for finite programs. In <i>Proceedings of the 12th International Conference on Architectural Support for Programming Languages and Operating Systems (ASPLOS)</i>, pages 404 to 415.</li>
<li>Todorov, E., Erez, T., and Tassa, Y. (2012). MuJoCo: A physics engine for model-based control. In <i>IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)</i>, pages 5026 to 5033.</li>
</ul>
