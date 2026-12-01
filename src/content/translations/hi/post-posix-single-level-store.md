---
title: "पोस्ट-POSIX एकल-स्तरीय स्टोर और नियंत्रित क्षमता कर्नेल: बाइट-स्ट्रीम डीसीरियलाइज़ेशन कर तथा परिवेशी-प्राधिकार एजेंट लूपों को तोड़ना"
deck: "यह निदान करना कि विरासती बाइट-स्ट्रीम ऑपरेटिंग सिस्टम और परिवेशी-शेल एजेंट रैपर डीसीरियलाइज़ेशन विलंबता तथा सिलिकॉन ऊर्जा में परिमाण की कई कोटियाँ क्यों गँवाते हैं, और 50k-पंक्ति से कम के विश्वसनीय कंप्यूटिंग आधार के भीतर औपचारिक रूप से सत्यापित माइक्रोकर्नेल क्षमताओं, ज़ीरो-कॉपी एकल-स्तरीय स्टोर, क्रैश-परमाण्विक एरेना, तथा अग्रलक्षी माइक्रोजूल रिज़र्व को एकीकृत करना।"
lang: "hi"
source: "post-posix-single-level-store"
complete: true
---

<div id="post-posix-single-level-stores-and-contained-capability-kernels-breaking-the-byte-stream-deserialization-tax-and-ambient-authority-agent-loops" class="anchor-alias" aria-hidden="true"></div>

*संशोधन e1f71e37, 1 दिसंबर 2026। सहयोगी प्रणालियाँ: [JouleOS](/products/jouleos/) · [Liquid Silicon](/liquid-silicon/)। डेटा और कोड: [research.openie.dev/data/](/data/)।*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## सारांश

2026 में शिप होने वाले ऑपरेटिंग सिस्टम संरचनात्मक रूप से समझौता-ग्रस्त दो श्रेणियों में विभाजित हैं। *Past-Past* स्थापित प्रणालियाँ (`Linux`, Windows New Technology (`NT`), macOS हाइब्रिड कर्नेल (`XNU`), और `Android`, जो `1970-2015` के टेलीटाइप और घूर्णन-डिस्क मान्यताओं में निहित हैं) संरचित अवस्था और न्यूरल भारों को Portable Operating System Interface (`POSIX`) बाइट-स्ट्रीम आभासी फ़ाइलसिस्टम (`VFS`) से गुज़रने के लिए विवश करती हैं, उपयोगकर्ता पहचानकर्ता (`UID`) के अधीन उत्पन्न प्रत्येक प्रक्रिया को क्रेडेंशियल और सॉकेट्स पर परिवेशी प्राधिकार (ambient authority) प्रदान करती हैं, अपने विश्वसनीय कंप्यूटिंग आधार (`TCB`) के भीतर विशेषाधिकार प्राप्त `C`/`C++` की `30M-60M` पंक्तियाँ समाहित करती हैं, और भौतिक ऊर्जा को बिना गिने गए पश्च-विचार के रूप में देखती हैं। *Past-Present* कृत्रिम-बुद्धिमत्ता (`AI`) ऑपरेटिंग रैपर (`2023-2026`) 1970 के दशक की इस कर्नेल नींव को ज्यों-का-त्यों छोड़ते हुए नए खतरे जोड़ते हैं: अनियंत्रित एजेंट शेल मोड वाले क्यूरेटेड डेवलपर वितरण स्टोकास्टिक क्लाउड मॉडलों को परिवेशी `POSIX` प्राधिकार सौंप देते हैं, यूज़र-स्पेस लार्ज-लैंग्वेज-मॉडल (`LLM`) सिसकॉल शेड्यूलर स्टोकास्टिक प्रस्ताव और निर्धारक निष्पादन (`Proposer == Disposer`) के बीच के भेद को समाप्त कर देते हैं, और क्लाउड ग्राफ़िकल-यूज़र-इंटरफ़ेस (`GUI`) रैपर चक्रवृद्धि बहु-चरणीय त्रुटि दरों पर विरासती बटनों पर क्लिक करते हुए डेटासेंटर वाट-घंटे जलाते हैं।

यह शोधपत्र क्लीन-स्लेट ऑपरेटिंग-सिस्टम अनुसंधान के तीन दशकों (`seL4`, `CertiKOS`, `Hubris`, `Asterinas`, `HarmonyOS Next`, `Fuchsia`, `Twizzler`, `Singularity`, `Barrelfish`, और Stanford `Cinder`) का ऑडिट करता है, हमारे अपने प्रारंभिक मोनोलिथिक Ring-0 `Jamba-3B` कर्नेल प्रयोग (`ai-os`, जहाँ Ring 0 के भीतर `1.8`-गीगाबाइट मॉडल एम्बेड करने से `1`-से-`14`-मेगाबाइट कर्नेल हीप विस्फोट और स्ट्रिंग-स्कैन सुरक्षा दिखावा उत्पन्न हुआ) की स्पष्ट इंजीनियरिंग विफलता का दस्तावेज़ीकरण करता है, और चार-स्तरीय **Quad-Stack** संश्लेषण (`seL4 Microkit 2.1.0` + `JouleOS` + `waiOS` + `JouleDB`) प्रस्तुत करता है। Linux Running Average Power Limit (`RAPL`) के अधीन भौतिक Advanced Micro Devices (`AMD`) `Zen 5`, `XNU` Activity Monitor Unit (`AMU`) के अधीन `Apple M3 Ultra`, और दिष्ट-धारा (`DC`) शक्ति मापने वाले Texas Instruments (`TI`) रेल-शंट मॉनिटर (`INA238`) के अधीन `NVIDIA` (`Blackwell` स्थापत्य) `Jetson Thor` पर, `41,824 B` Hardware-Invariant Operating Substrate (`WAIOS`) Single-Level Store (`SLS`) ज़ीरो-कॉपी संस्करण-1 (`ZC1`) एक्सटेंट्स को सीधे यथास्थान बाइंड करने से कोल्ड ऑपरेटर लोड विलंबता `85.34-111.73 µs` से घटकर **`2.92-5.07 ns` (`22,029×-31,532×` गति-वृद्धि, `0` हीप बाइट्स)** रह जाती है; वहीं प्रति-उक्ति `LLM` शेड्यूलिंग को `CinderReserveBank` द्वारा शासित क्षमता-नियंत्रित `PreClassifier -> Tier-A` सिंगल-इंस्ट्रक्शन-मल्टीपल-डेटा (`SIMD`) 4-बिट लुकअप-टेबल (`LUT4`) `-> Tier-B` कैस्केड से प्रतिस्थापित करने पर विलंबता **`13.15×-15.69×`** घट जाती है, `Jetson Thor` पर भौतिक `TI INA238` `measured_j` में **`17.09×` (`9.466 J -> 0.554 J`)** की कमी आती है, और `28,001`-पंक्ति वाले `JouleOS` Ring-0 कर्नेल (`< 50,000`-पंक्ति `TCB` ऊपरी सीमा) में **`+0` कोड पंक्तियाँ** जुड़ती हैं।

**सरल शब्दों में**

1. आधुनिक कंप्यूटर आज भी यह दिखावा करते हैं कि संरचित ज्ञान या न्यूरल स्मृति का प्रत्येक टुकड़ा 1970 के दशक की पेपर-टेप बाइट फ़ाइल है: एक छोटे-से `42`-किलोबाइट ऑपरेटर का उपयोग करने के लिए, ऑपरेटिंग सिस्टम आभासी डिस्क से बाइट्स पढ़ता है, उन्हें यूज़र मेमोरी में कॉपी करता है, और हीप पर अनपैक करता है, जिसमें `3` से `5` नैनोसेकंड के बजाय `85` से `112` माइक्रोसेकंड लगते हैं (`22,000×-31,500×` धीमा)।
2. हाल के "`AI` ऑपरेटिंग सिस्टम" या तो क्लाउड मॉडलों को निजी कुंजियों और बैटरी शक्ति तक पूर्ण पहुँच के साथ उपयोगकर्ता के टर्मिनल में बेलगाम चलने देते हैं, या हर छोटी क्रिया को शेड्यूल करने के लिए एक विशाल न्यूरल नेटवर्क को जगाते हैं (`Proposer == Disposer`), जिससे `9×` से `17×` अधिक भौतिक चिप ऊर्जा बर्बाद होती है।
3. एक छोटे सत्यापित क्षमता माइक्रोकर्नेल (`seL4` + `JouleOS`, `50,000` पंक्तियों से कम) को ज़ीरो-कॉपी Single-Level Store (`WAIOS-SLS-ZC1`), क्रैश-परमाण्विक स्थायी एरेना (`JOUARENA`), और सख्त माइक्रोजूल बैंक खातों (`CinderReserveBank`) से अलग करके, एक एजेंट रीड-ओनली हार्डवेयर-पृथक सुरक्षा डोमेन के भीतर `20-29 µs` ज़ीरो-फ़्लोट इन्फ़रेंस निष्पादित करता है और अपनी ऊर्जा या क्षमता अनुदान समाप्त होते ही उसी क्षण निर्धारक रूप से रुक जाता है।

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## शब्दावली और साक्ष्य लेबल

<ul id="terms">
<li>POSIX, VFS, UID, TCB, OS, IPC, ABI, API, GUI, HMI, UX, QML, CLI, BPE, ASCII, UTF, JSON, GGUF, FP6: Portable Operating System Interface, आभासी फ़ाइलसिस्टम (virtual filesystem), उपयोगकर्ता पहचानकर्ता (user identifier), विश्वसनीय कंप्यूटिंग आधार (trusted computing base, या `seL4` क्षमता रीटाइपिंग में थ्रेड कंट्रोल ब्लॉक), ऑपरेटिंग सिस्टम, अंतर-प्रक्रिया संचार, अनुप्रयोग बाइनरी इंटरफ़ेस, अनुप्रयोग प्रोग्रामिंग इंटरफ़ेस, ग्राफ़िकल यूज़र इंटरफ़ेस, मानव-मशीन इंटरफ़ेस, उपयोगकर्ता अनुभव, Qt Modeling Language, कमांड-लाइन इंटरफ़ेस, बाइट-पेयर एनकोडिंग, American Standard Code for Information Interchange, Unicode Transformation Format (`UTF-8`), JavaScript Object Notation, GPT-Generated Unified Format, और Fairphone 6 मोबाइल लक्ष्य (`FP6`)</li>
<li>CPU, GPU, NPU, MCU, ISA, SIMD, FPU, AVX, NEON, RVV, DMA, IOMMU, ACPI, EAS, DMAR, DRHD, BDF, PASID: केंद्रीय प्रसंस्करण इकाई, ग्राफ़िक्स प्रसंस्करण इकाई, न्यूरल प्रसंस्करण इकाई, माइक्रोकंट्रोलर इकाई, अनुदेश समुच्चय स्थापत्य, सिंगल इंस्ट्रक्शन मल्टीपल डेटा, फ़्लोटिंग-पॉइंट इकाई, Advanced Vector Extensions (`AVX-512`), Arm Advanced SIMD (`NEON`), RISC-V Vector एक्सटेंशन, डायरेक्ट मेमोरी एक्सेस, इनपुट-आउटपुट मेमोरी प्रबंधन इकाई, Advanced Configuration and Power Interface, Energy Aware Scheduling, DMA Remapping तालिका, DMA Remapping Hardware Unit Definition, बस-डिवाइस-फ़ंक्शन PCI पहचानकर्ता, और Process Address Space Identifier</li>
<li>AI, LLM, AIOS, AAIOS, KV, OOM, LoC, LOC, OSTD, SIP, CRDT, CALM, RO, OOB, PIN: कृत्रिम बुद्धिमत्ता, लार्ज लैंग्वेज मॉडल, LLM Agent Operating System (Mei et al.), Autonomous AI Operating System, की-वैल्यू अटेंशन कैश, आउट-ऑफ़-मेमोरी फ़ॉल्ट, कोड की पंक्तियाँ (lines of code), Operating System Standard Library (Asterinas `Framekernel`), Software-Isolated Process (`Singularity`), कॉन्फ़्लिक्ट-फ़्री रेप्लिकेटेड डेटा टाइप, Consistency As Logical Monotonicity, रीड-ओनली अनुमति, आउट-ऑफ़-बाउंड्स मेमोरी एक्सेस, और Policy Invariant Number (`PIN 1..6`, जो `Proposer != Disposer` लागू करता है)</li>
<li>SLS, WAIOS, ZC1, WSLSZC01, JOUARENA, JSYN, LUT, LUT4, BPW, HV, Q24: Single-Level Store, Hardware-Invariant Operating Substrate (`waiOS`), ज़ीरो-कॉपी एक्सटेंट प्रारूप v1 (`WAIOS-SLS-ZC1`, वायर हेडर `WSLSZC01`), क्रैश-परमाण्विक स्थायी क्षमता एरेना, `JouleDB` Weight Synapse कंटेनर (`JSYN-v1`), लुकअप तालिका (`SIMD-LUT4`), प्रति भार बिट्स (bits per weight), हाइपरवेक्टर (`BinaryHV`), और चिह्नित 40.24 फ़िक्स्ड-पॉइंट रिंग</li>
<li>PD, CDT, CNode, TCB, NVM, NIC, CI, SOSP, OSDI, ASPLOS, ATC, YOLO: सुरक्षा डोमेन (protection domain), Capability Derivation Tree, क्षमता नोड तालिका, थ्रेड कंट्रोल ब्लॉक (`seL4` कर्नेल ऑब्जेक्ट्स में), गैर-वाष्पशील मेमोरी, नेटवर्क इंटरफ़ेस कंट्रोलर, निरंतर एकीकरण, Symposium on Operating Systems Principles, Operating Systems Design and Implementation, Architectural Support for Programming Languages and Operating Systems, Annual Technical Conference, और अनियंत्रित परिवेशी-प्राधिकार एजेंट निष्पादन ("You Only Look Once" शेल मोड)</li>
<li>SMMU, VT: Arm System Memory Management Unit (`SMMUv3`) और Virtualization Technology for Directed I/O (`VT-d`)</li>
<li>BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, RAM, VRAM, DRAM, SRAM, NVMe, SLS-F1: `BLAKE3` 256-बिट क्रिप्टोग्राफ़िक हैश, Secure Hash Algorithm (`SHA-256`), macOS हाइब्रिड कर्नेल (`XNU`), Apple Activity Monitor Unit ऊर्जा काउंटर, Running Average Power Limit ऑन-चिप ऊर्जा काउंटर, Texas Instruments (`INA238` परिशुद्ध डिजिटल पावर मॉनिटर), दिष्ट धारा (direct current), रैंडम-एक्सेस मेमोरी, वीडियो RAM, गतिक RAM, स्थैतिक RAM, Non-Volatile Memory Express, और Single-Level-Store अध्ययन खंडनकारी उपसर्ग (`SLS-F1` से `SLS-F6`)</li>
<li>AMD, NVIDIA, AGX, ARM64, IBM, AS, NT, NEXT, PDP, USER, SAP, VM, WRITE, FP16, BF16, KB, MB, GB: Advanced Micro Devices, NVIDIA त्वरित कंप्यूटिंग, Jetson `AGX` मॉड्यूल परिवार, 64-बिट Arm स्थापत्य, International Business Machines (`IBM AS/400` / `IBM i`), Windows `NT`, `HarmonyOS NEXT`, Digital Equipment Corporation `PDP-11`, POSIX `$USER` खाता पर्यावरण चर, एंटरप्राइज़ रिसोर्स प्लानिंग सूट (`SAP`), Stage-2 आभासी मशीन, `DMA` लेखन संक्रिया (`DMA_WRITE`), 16-बिट फ़्लोटिंग पॉइंट, Brain Floating Point 16, किलोबाइट, मेगाबाइट, और गीगाबाइट</li>
</ul>

इस अध्ययन का प्रत्येक मात्रात्मक दावा एक स्पष्ट स्रोत-ज्ञानमीमांसा लेबल धारण करता है, और प्रत्येक ऊर्जा मापन चार लाम्बिक (orthogonal) टेलीमेट्री वर्गों (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) में से एक को धारण करता है जिन्हें कभी भी वर्ग सीमाओं के पार जोड़ा नहीं जाता:

| लेबल | ज्ञानमीमांसीय दायरा |
|---|---|
| **प्रक्षेपण (Projection)** | घोषित कार्यभार या परिनियोजन मान्यताओं पर आधारित भविष्य-उन्मुख परिदृश्य |
| **Company-reported** | स्वतंत्र ऑडिट के बिना किसी विक्रेता या वितरण लेखक द्वारा घोषित उत्पाद विनिर्देश, पंक्ति-संख्या आँकड़ा, या प्रदर्शन मीट्रिक |
| **Filed** | किसी सार्वजनिक नियामक या सरकारी ऑडिट फ़ाइलिंग में वैधानिक प्रकटीकरण |
| **Literature / Reported** | बाह्य लेखकों (`SOSP`, `OSDI`, `ASPLOS`, `EuroSys`, `arXiv`) द्वारा रिपोर्ट किया गया सहकर्मी-समीक्षित शोध OS या बेंचमार्क मापन |
| **Measured** | पुनरुत्पादनीय Open Interface Engineering रिपॉज़िटरी (`waiOS`, `JouleOS`, `JouleDB`; `Signed Provenance · Self-Checked`) से प्राप्त निर्धारक गिनती, विलंबता ट्रेस, या हार्डवेयर ऊर्जा पाठ्यांक, जो `measured_j` (NVIDIA Jetson AGX Thor पर `TI INA238` बाह्य DC शंट), `reported_j` (AMD Zen 5 पर `Linux RAPL` और Apple M3 Ultra पर `XNU AMU`), `est_j` (विश्लेषणात्मक इकाई-लागत मॉडल), और `unmetered` (`board_metered: false` के साथ पंक्ति गिनतियाँ, `CapDL` ऑब्जेक्ट गिनतियाँ, और `CALM` अभिसरण जाँचें) को कड़ाई से अलग रखता है |

---

<div id="1-structural-diagnosis-of-past-past-and-past-present-operating-systems" class="anchor-alias" aria-hidden="true"></div>

## 1. "Past-Past" और "Past-Present" ऑपरेटिंग सिस्टम का संरचनात्मक निदान

<div id="11-five-silicon-strangling-abstractions-of-past-past-operating-systems-19702015" class="anchor-alias" aria-hidden="true"></div>

### 1.1 "Past-Past" ऑपरेटिंग सिस्टम के पाँच सिलिकॉन-अवरोधक अमूर्तन (`1970-2015`)

मुख्यधारा के सामान्य-प्रयोजन ऑपरेटिंग सिस्टम (`Linux`, `Windows NT`, `macOS/XNU`, और `Android`) `PDP-11` टेलीटाइप, एकल-कोर अदिश प्रोसेसरों, और मिलीसेकंड चुंबकीय डिस्कों के लिए डिज़ाइन किए गए पाँच मूलभूत अमूर्तनों को विरासत में पाते हैं:

1. **सब-कुछ-एक-बाइट-स्ट्रीम-फ़ाइल-है (`VFS` डीसीरियलाइज़ेशन कर)।** संरचित टेंसर, क्षमता स्कीमा, और ऑपरेटर ग्राफ़ मूल रूप से टाइप्ड स्थायी मेमोरी ऑब्जेक्ट्स के रूप में नहीं रह सकते; उन्हें बाइट फ़ाइलों (`JSON`, `Protobuf`, `GGUF`) में समतल करना पड़ता है, `NVMe -> Kernel Page Cache -> User Buffer` के पार कॉपी करना पड़ता है, और `malloc` हीप्स पर पार्स करना पड़ता है। जैसा कि खंड 1 से 4 में मात्राबद्ध किया गया है, एक एकल `41,824 B` (`256 × 1024` `Block64`) न्यूरल ऑपरेटर को डीसीरियलाइज़ करने में आधुनिक `Zen 5`, `M3 Ultra`, और `Jetson Thor` होस्टों पर `85.34-111.73 µs` की लागत आती है, जबकि क्षमता-मैप्ड Single-Level Store में यह मात्र **`2.92-5.07 ns`** है, जो कि **`22,029×-31,532×` कोल्ड-बाइंड कर** (`Measured`) है।
2. **परिवेशी प्राधिकार (`UID == Root-of-User-World`)।** मानक `POSIX` विवेकाधीन पहुँच नियंत्रण के अधीन, `$USER` के तहत लॉन्च की गई प्रत्येक चाइल्ड स्क्रिप्ट, पैकेज इंस्टॉल हुक, या कोडिंग एजेंट को `~/.ssh` कुंजियाँ, क्लाउड API टोकन, ब्राउज़र सत्र डेटाबेस, और आउटबाउंड नेटवर्क सॉकेट्स पढ़ने का परिवेशी प्राधिकार स्वतः मिल जाता है [1]।
3. **विशेषाधिकार प्राप्त मोनोलिथिक फैलाव (`C`/`C++` `TCB` की `30M-60M` पंक्तियाँ)।** डिवाइस ड्राइवर, फ़ाइलसिस्टम, नेटवर्क स्टैक, और `ioctl` मल्टीप्लेक्सर बहु-गीगाबाइट विक्रेता यूज़र-स्पेस त्वरक रनटाइम्स के साथ Ring 0 के भीतर निष्पादित होते हैं, जिससे औपचारिक सिरे-से-सिरे तक सत्यापन पहुँच से बाहर हो जाता है।
4. **ऊष्मागतिकीय अंधता।** भौतिक ऊर्जा खपत को पूर्णांक माइक्रोजूल में लेखाबद्ध, उपविभाजित, संरक्षित और क्रिप्टोग्राफ़िक रूप से हस्ताक्षरित करने के बजाय स्थूल `ACPI` शक्ति अवस्थाओं या अनुमानी `EAS` कार्य स्थापन के पीछे छिपा दिया जाता है।
5. **अंतर-विक्रेता संख्यात्मक विचलन।** अनपिन्ड थ्रेड-शेड्यूल्ड फ़्लोटिंग-पॉइंट रिडक्शन `AVX-512`, `NEON`, और `RVV` होस्टों के पार चुपचाप विचलित हो जाते हैं, जिससे स्टेट-मशीन रीप्ले और सत्यापनीय कंप्यूट रसीदें टूट जाती हैं ([`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/))।

<div id="12-three-traps-of-past-present-agent-operating-wrappers-20232026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 "Past-Present" एजेंट ऑपरेटिंग रैपरों के तीन जाल (`2023-2026`)

हाल के "AI-प्रथम" ऑपरेटिंग वातावरण `POSIX` नींव को अछूता छोड़ते हुए डेवलपर या एंटरप्राइज़ कार्यप्रवाहों का आधुनिकीकरण करने का प्रयास करते हैं, जिससे तीन स्पष्ट विफलता मोड उत्पन्न होते हैं:

- **जाल A · मत-प्रधान परिवेशी-शेल रैपर (`Omarchy v4 "Quattro"` परंपरा)।** `Omarchy` (`Arch Linux + Hyprland + Quickshell + Limine/Snapper` [2]) जैसे क्यूरेटेड डेवलपर Linux वितरण उचित रूप से डेस्कटॉप कॉन्फ़िगरेशन के फैलाव को हटाते हैं, शेल विजेट्स को एकल `QML` IPC प्रक्रिया में एकीकृत करते हैं, और `Btrfs` स्नैपशॉट रोलबैक प्रदान करते हैं। फिर भी टाइलिंग विंडो मैनेजर के नीचे अपरिवर्तित `40M+`-पंक्ति वाला मोनोलिथिक `Linux` कर्नेल, `systemd`, और `POSIX` फ़ाइलसिस्टम ही बैठे हैं, और इसका विशिष्ट स्वायत्त एजेंट मोड ("`YOLO` mode") स्टोकास्टिक क्लाउड `LLM` को अनियंत्रित परिवेशी शेल प्राधिकार (`Proposer == Ambient POSIX Shell`) प्रदान करता है, जिससे उपयोगकर्ता क्रेडेंशियल, Docker सॉकेट्स, और असीमित होस्ट शक्ति एक एकल प्रॉम्प्ट इंजेक्शन या बेलगाम रीट्राई लूप के सामने असुरक्षित हो जाते हैं।
- **जाल B · कर्नेल-शेड्यूलर के रूप में LLM (`Rutgers AIOS` / `AAIOS` परंपरा)।** `AIOS` (Mei et al. [3]) जैसी यूज़र-स्पेस एजेंट ऑपरेटिंग परतें `Linux` के ऊपर Python/Redis में "LLM सिसकॉल" (संदर्भ स्नैपशॉटिंग, मेमोरी मैनेजर, टूल डिस्पैच) कतारबद्ध करती हैं। एक स्टोकास्टिक, प्रॉम्प्ट-इंजेक्टेबल `7B-70B` फ़्लोटिंग-पॉइंट जनरेटर को सिस्टम के केंद्रीय डिस्पैचर के रूप में व्यवहार में लाना **`Proposer == Disposer`** की भूल करता है: बहु-गीगाबाइट `KV` कैश को प्रीएम्प्ट करना मेमोरी बैंडविड्थ को कुचल देता है, जबकि नियमित मंशाओं (intents) पर `24+`-चरणीय ऑटोरिग्रेसिव लूप को जगाना निर्धारक-प्रथम क्षमता कैस्केड की तुलना में **`8.90×-17.09×` अधिक सिलिकॉन जूल** खर्च करता है और **`13.15×-15.69×` उच्च विलंबता** उत्पन्न करता है (`Measured`, जिसका विस्तृत मूल्यांकन नीचे किया गया है)।
- **जाल C · क्लाउड पिक्सेल-क्लिकिंग डेस्कटॉप रैपर (`Warmwind`-वर्ग के `GUI` एजेंट)।** क्लाउड `Linux` डेस्कटॉप स्ट्रीम करना जहाँ विज़न-लैंग्वेज मॉडल विरासती `SAP` या ब्राउज़र बटनों पर क्लिक करते हैं, प्रति-क्रिया त्रुटि को घातांकीय रूप से बढ़ाता है: `95%` एकल-क्लिक सटीकता पर भी, एक `10`-चरणीय रूटीन घटकर $0.95^{10} \approx 59.87\%$ पूर्णता (`Projection`, स्वतंत्र Bernoulli चरणों से) पर आ जाता है, जबकि `POSIX` ऐप्स पर मानव माउस गति का अनुकरण करने के लिए क्लाउड `GPU` वाट-घंटे जलते रहते हैं।

<div id="13-four-structural-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.3 चार संरचनात्मक परिकल्पनाएँ (`H1` से `H4`)

हम आरोही क्रम में चार परिकल्पनाएँ सूत्रबद्ध करते हैं और उनका परीक्षण करते हैं:

- **`H1` (ज़ीरो-कॉपी Single-Level-Store बाइंड परिकल्पना):** `POSIX` बाइट-स्ट्रीम डीसीरियलाइज़ेशन को `BLAKE3`-सीलबंद, `32`-बाइट `joule.shape`-संरेखित `WAIOS-SLS-ZC1` क्षमता एक्सटेंट्स से बदलने पर भार हीप आवंटन का `100%` (`0 B`) समाप्त हो जाता है और `x86_64` तथा `ARM64` होस्टों के पार कोल्ड ऑपरेटर बाइंडिंग `> 20,000×` तेज़ हो जाती है।
- **`H2` (नियंत्रित कैस्केड और अग्रलक्षी `Cinder` कटऑफ़ परिकल्पना):** अग्रलक्षी `CinderReserveBank` माइक्रोजूल उप-रिज़र्व के भीतर `0 pJ` निर्धारक `PreClassifier -> Tier-A SIMD-LUT4 -> Tier-B` कैस्केड के माध्यम से `Proposer != Disposer` (`PIN 1..6`) लागू करने पर प्रति-कॉल `AIOS` `LLM` शेड्यूलिंग के सापेक्ष मंशा-धारा ऊर्जा `> 8×-17×` घट जाती है, जबकि बेलगाम एजेंट लूप सटीक चरण सीमाओं पर रुक जाते हैं (`I1`/`I9` संरक्षित)।
- **`H3` (`1 MiB` से कम `seL4` सुरक्षा-डोमेन न्यूरल नियंत्रण परिकल्पना):** चूँकि `#![no_std]` `#![forbid(unsafe_code)]` `0.461 BPW` `SIMD-LUT4` ऑपरेटर `std` या `malloc` के बिना निश्चित पूर्णांक मेमोरी में निष्पादित होते हैं, इसलिए वास्तविक `256 × 1024` न्यूरल राउटिंग `IOMMU` रीड-ओनली `DMA` गार्ड, बैज-प्रमाणित `IPC`, और `100%` `CDT` ज़ीरो-स्क्रब पुनर्प्राप्ति के साथ `1 MiB` `seL4 Microkit 2.1.0` सुरक्षा डोमेन के भीतर फ़िट हो जाती है, और Ring-0 कर्नेल में `+0` पंक्तियाँ जोड़ती है।
- **`H4` (क्रैश-परमाण्विक `JOUARENA` और `CALM` बेड़ा अभिसरण परिकल्पना):** लेन-देन संबंधी `JOUARENA` स्लाइस (`I14`) पर सीधे ज़ीरो-कॉपी इन्फ़रेंस निष्पादित करना कमिट के बीच बिजली जाने के रोलबैक को `0`-बिट `Q24` विचलन के साथ झेल लेता है, जबकि `CALM` जॉइन-सेमीलैटिस अवस्था प्रतिकृति वैश्विक लॉक के बिना अराजक बहु-होस्ट गॉसिप क्रमपरिवर्तनों के `100%` को अभिसरित करती है और साथ ही गैर-अंशांकित ऊर्जा दावों को अस्वीकार करती है (`I17`)।

![दो-पैनल स्थापत्य और बेंचमार्क आरेख। बायाँ पैनल: विरासती POSIX VFS कोल्ड डीसीरियलाइज़ेशन पाइपलाइन (NVMe से Kernel Page Cache से User Buffer से Heap Parse जिसमें 85.34 से 111.73 माइक्रोसेकंड लगते हैं) की तुलना WAIOS-SLS-ZC1 Single-Level Store क्षमता बाइंड (2.92 से 5.07 नैनोसेकंड, 22,029x से 31,532x तेज़, 0 हीप बाइट्स) से की गई है। दायाँ पैनल: अभिन्न BLAKE3 डाइजेस्ट b46ddf6f...4cef98 को सील करते हुए AMD Zen 5, Apple M3 Ultra, और NVIDIA Jetson Thor पर मापित कोल्ड-बाइंड और सिरे-से-सिरे SIMD-LUT4 इन्फ़रेंस विलंबताएँ।](/figures/post-posix-single-level-store/posix-deserialization-tax.svg)

*चित्र 1. बाएँ: `WAIOS-SLS-ZC1` ज़ीरो-कॉपी क्षमता बाइंडिंग के माध्यम से `POSIX` `VFS` बाइट-स्ट्रीम डीसीरियलाइज़ेशन पाइपलाइन का उन्मूलन। दाएँ: `AMD Zen 5`, `Apple M3 Ultra`, और `NVIDIA Jetson Thor` के पार मापित कोल्ड-बाइंड (`22,029×-31,532×`) और कोल्ड-लोड-प्लस-इन्फ़र (`4.28×-4.97×`) गति-वृद्धियाँ (`0`-बिट `Q24` समता)। एक [PNG प्रति](/figures/post-posix-single-level-store/posix-deserialization-tax.png) उपलब्ध कराई गई है।*

---

<div id="2-clean-slate-operating-system-landscape-audit-19952026" class="anchor-alias" aria-hidden="true"></div>

## 2. क्लीन-स्लेट ऑपरेटिंग-सिस्टम परिदृश्य ऑडिट (`1995-2026`)

ऑपरेटिंग-सिस्टम अनुसंधान के भीतर **Quad-Stack** (`seL4` + `JouleOS` + `waiOS` + `JouleDB`) को सुदृढ़ रूप से स्थापित करने के लिए, तालिका 2 आठ मूलभूत कर्नेल और भंडारण परंपराओं (`Literature / Reported` और `Company-reported`) का ऑडिट करती है:

| ऑपरेटिंग-सिस्टम परंपरा | प्रमुख स्थापत्य योगदान | स्वायत्त पोस्ट-POSIX कंप्यूटिंग के लिए संरचनात्मक अंतराल | Quad-Stack स्थापत्य संश्लेषण |
|---|---|---|---|
| **औपचारिक रूप से सत्यापित क्षमता माइक्रोकर्नेल**: `seL4` [4], `CertiKOS` [5], `Hubris` [6], `Genode` | मशीन-परीक्षित कार्यात्मक शुद्धता और अखंडता (`seL4` `~10k` `LoC` `C`), स्थैतिक `Microkit`/`Hubris` कार्य पृथक्करण, स्पष्ट `Untyped::retype` मेमोरी क्षमताएँ | स्थैतिक एम्बेडेड `C`/Rust नियंत्रण लूपों के इर्द-गिर्द डिज़ाइन किए गए; कोई मूल Single-Level Store, कोई अग्रलक्षी माइक्रोजूल रिज़र्व, और कोई अंतर-ISA उप-बिट न्यूरल सब्सट्रेट प्रदान नहीं करते | Ring 3 में `WAIOS-SLS-ZC1` और `Cinder` रिज़र्व माउंट करते हुए `seL4` `Microkit 2.1.0` + `< 50k` `LoC` `JouleOS` क्षमता `TCB` (`28,001` `LoC` `x86_64`, `36,828` `FP6`) को बनाए रखता है |
| **Safe-Rust `POSIX` फ़्रेमकर्नेल**: `Asterinas` (`OSTD`) [7], `Redox`, `Theseus` [8] | `Asterinas` छोटे `OSTD` फ़्रेमकर्नेल के भीतर `unsafe` Rust को पृथक करता है; `Theseus` अंतर्भाषाई कंपाइलर-प्रबंधित ज़ीरो-कॉपी अवस्था प्रदर्शित करता है | `Asterinas` और `Redox` `200+` `Linux`/`POSIX` सिसकॉल के साथ संगतता बनाए रखते हैं, जिससे बाइट-स्ट्रीम `VFS` सीरियलाइज़ेशन ओवरहेड पुनः आयात हो जाता है | `POSIX` `VFS` हॉट पथों को `2.92 ns` `WAIOS-SLS-ZC1` क्षमता दृश्यों से बदलते हुए Ring-3 कंप्यूट (`waiOS`) के पार `#![forbid(unsafe_code)]` Rust का उपयोग करता है |
| **वाणिज्यिक क्षमता माइक्रोकर्नेल**: `Fuchsia` (`Zircon`) और `HarmonyOS NEXT` (`HongMeng`) [9] | हैंडल-आधारित ऑब्जेक्ट क्षमताएँ, निम्न-विलंबता चैनल, और विरासती `Linux`/`Android` रनटाइम्स को हटाना (`HarmonyOS NEXT`, `Company-reported`) | `POSIX` `musl`/`fdio` फ़ाइल शिम्स बनाए रखते हैं, न्यूरल निष्पादन को मालिकाना एकल-विक्रेता `NPU` स्टैक्स में लॉक करते हैं, और कोई क्रिप्टोग्राफ़िक जूल रसीद उत्सर्जित नहीं करते | खुला `11`-ISA बिट-सटीकपन (`H_proc = 0`) + `BLAKE3`/`Ed25519`/`SHA-256` Merkle हार्डवेयर ऊर्जा रसीदें |
| **ज़ीरो-कॉपी Single-Level Stores**: `IBM AS/400` (`IBM i`), `Twizzler` [10], `Singularity` (`SIP`s) [11] | `Twizzler` सीरियलाइज़ेशन के बिना `NVM` के पार अपरिवर्तनीय स्थायी पॉइंटर्स प्रदान करता है; `Singularity` ने ज़ीरो-कॉपी टाइप्ड एक्सचेंज हीप्स प्रदर्शित किए | उप-बिट `0.461 BPW` न्यूरल ऑपरेटरों, हार्डवेयर-शंट ऊर्जा संरक्षण, और Kulisch सटीक वितरित लेजरों से पहले के हैं | ज़ीरो-कॉपी न्यूरल और संबंधपरक अवस्था के लिए `JOUARENA` (`I14`) क्रैश-परमाण्विक स्लाइस + `WAIOS-SLS-ZC1` (`I16` `32 B` `joule.shape` + `BLAKE3` सील) को जोड़ता है |
| **मल्टीकर्नेल**: `Barrelfish` [12] | साझा-लॉक कैश सुसंगतता के बजाय विषम मशीन को स्वतंत्र कोरों के वितरित संदेश-प्रसारण नेटवर्क के रूप में मानता है | स्पष्ट सर्वसम्मति प्रोटोकॉलों में `CALM` सेमीलैटिस प्रमाणों या ऊष्मागतिकीय राउटिंग के बिना मैन्युअल ट्यूनिंग की आवश्यकता थी | `Barrelfish`-शैली के प्रति-लोकस `CoordinateProfile`s को `CALM` `JoinSemilattice` गॉसिप (`0` अवरोध) और `I17` अंशांकन द्वारों के साथ युग्मित करता है |
| **ऊर्जा-लेखांकन कर्नेल**: `ECOSystem` [13] और Stanford `Cinder` [14] | मोबाइल बैटरी क्षरण को परिबद्ध करने वाले प्रथम-श्रेणी कर्नेल **Reserves** और **Taps** (`subdivide`, आनुपातिक उपभोग, प्रतिसंहार पुनर्प्राप्ति) | केवल स्थानीय एकल-उपकरण काउंटर; `4,352`-बिट सटीक Kulisch बेड़ा समेकन, क्रिप्टोग्राफ़िक रसीदों, और `Tier-A` उप-बिट लोअरिंग का अभाव था | पश्चलक्षी `I1` `EnergyAccount`, अग्रलक्षी `CinderReserveBank` (`I8` उपविभाजन + `I9` पुनर्प्राप्ति), और `4,352`-बिट Kulisch `JouleDB` Merkle लेजरों को एकीकृत करता है |

---

<div id="3-archaeological-post-mortem-of-ai-os-and-the-four-layer-quad-stack" class="anchor-alias" aria-hidden="true"></div>

## 3. `ai-os` का पुरातात्विक पश्च-विश्लेषण और चार-स्तरीय Quad-Stack

<div id="31-candid-lessons-from-ai-os-phase-1-ring-0-llm-failure-to-phase-2-sel4-pivot" class="anchor-alias" aria-hidden="true"></div>

### 3.1 `ai-os` से मिले स्पष्ट सबक (`Phase 1` Ring-0 `LLM` विफलता से `Phase 2` `seL4` मोड़ तक)

Quad-Stack (`waiOS-H37` और `waiOS-H38`) तक पहुँचने से पहले, हमारे जनवरी-मार्च 2026 के `ai-os` प्रोटोटाइप ने दो स्थापत्य प्रयोग चलाए जिनकी विफलताओं ने सीधे अंतिम डिज़ाइन को आकार दिया (`Measured` आंतरिक रिपॉज़िटरी ऑडिट):

1. **`Phase 1` (`ai-os` मोनोलिथिक Ring-0 `Jamba-3B` कर्नेल: `TCB` और सुरक्षा पर विफल):** `Phase 1` ने `POSIX` `Disk -> VFS -> Heap -> VRAM` कॉपी को अपव्ययी के रूप में सही पहचाना और फ़ोल्डर वृक्षों को शब्दार्थिक `NeuralFS` अनुक्रमण तथा क्षणिक मंशा सतहों से बदलने का प्रयास किया। किंतु एक `1.8 GB` `Jamba-Reasoning-3B` (`Q4_K_M` `GGUF`) मॉडल, `BPE` टोकनाइज़र, और `wasmi` इंटरप्रेटर को *सीधे Ring 0 के भीतर* एम्बेड करने से `1 MB -> 14 MB` कर्नेल हीप हॉट-स्पॉटिंग (`OOM` दबाव) हुई, विशेषाधिकार प्राप्त `TCB` में भारी विस्फोट हुआ, और सुरक्षा (`virtio-hal/src/sky_compute.rs`) कच्चे `*mut f32` बफ़रों में शाब्दिक `ASCII` `"rm "` और `"kill"` उप-स्ट्रिंग्स को स्कैन करने तक सिमट गई, जिसने ठोस रूप से प्रदर्शित किया कि Ring 0 के भीतर एक स्टोकास्टिक मॉडल या स्ट्रिंग फ़िल्टर पृथक्करण लागू नहीं कर सकता।
2. **`Phase 2` (`ai-os` `seL4 Microkit 2.1.0` मोड़: `std` मॉडल आकार पर अवरुद्ध):** Ring-0 फैलाव को पहचानते हुए, `Phase 2` ने `seL4` (`sel4.elf`) + `Microkit 2.1.0` (`aios.system`) की ओर रुख किया, तथा साझा भौतिक मेमोरी (`0x10000000`), `BootInfo` `Untyped::retype` आवंटन, `zero_and_free` फ़्रेम स्क्रबिंग, और `ACPI` `VT-d` `DMAR`/`DRHD` `IOMMU` `SkyTensor` सीमाओं के ऊपर `root_task` (`priority = 254`) को `ai_engine` (`priority = 128`) से अलग किया। फिर भी `ai_engine.c` नकली `C` स्ट्रिंग्स लौटाते हुए रुक गया क्योंकि एक `1.8 GB` फ़्लोटिंग-पॉइंट `LLM` + `std` रनटाइम एक `#![no_std]` `1 MiB` `Microkit` सुरक्षा डोमेन के भीतर फ़िट नहीं हो सकता था।

<div id="32-the-four-layer-quad-stack-resolution-0-ring-0-lines-added" class="anchor-alias" aria-hidden="true"></div>

### 3.2 चार-स्तरीय Quad-Stack समाधान (`+0` Ring-0 पंक्तियाँ जोड़ी गईं)

`seL4` (`ai-os`), `JouleOS`, `waiOS`, और `JouleDB` को एकजुट करने से `Phase 1` और `Phase 2` का प्रत्येक अंतराल हल हो जाता है:

| स्तर | उपप्रणाली और रिपॉज़िटरी | स्थापत्य उत्तरदायित्व और लागू अपरिवर्तनीय शर्तें |
|---|---|---|
| **`Layer-0` · हार्डवेयर और `DMA` पृथक्करण** | `seL4 Microkit 2.1.0` + `sel4_and_federated_mesh.rs` | `Sel4UntypedArena` बडी रीटाइपिंग (`CNode -> {TCB, Notification, SlsTensorExtent}`), पुनरावर्ती `CDT` `zero_and_free` स्क्रबिंग (`74,816 B` को `100%` शून्यकृत सत्यापित किया गया), `IommuSkyTensorTable` `(bdf, pasid)` रीड-ओनली `DMA` सीमाएँ, और बैज-प्रमाणित `IPC` (`0xDEAD` बिना-बैज वाली कॉलें अस्वीकृत) |
| **`Layer-1` · क्षमता और ऊर्जा माइक्रोकर्नेल** | `JouleOS` (`joule-os-sota`) [15] | `< 50,000`-पंक्ति क्षमता `TCB` (`28,001` `LoC` `x86_64`, `36,828` `LoC` `FP6`, **`joule-os-kernel` में `+0` `LoC` जोड़े गए**), `I1` पूर्णांक `EnergyAccount`, `CinderReserveBank` (`I8` उपविभाजन + `I9` प्रतिसंहार पुनर्प्राप्ति), `I14` क्रैश-परमाण्विक `JOUARENA`, `I16` `32 B` `joule.shape`, और `PIN 1..6` (`Proposer != Disposer`) |
| **`Layer-2` · निर्धारक उप-बिट और रिंग कंप्यूट** | `waiOS` (`hardware-invariance`) | `#![no_std]` `#![forbid(unsafe_code)]` `0.461 BPW` `SIMD-LUT4` (`41,824 B` `256 × 1024` `Block64` एक्सटेंट **जो `Layer-0` के `1 MiB` `Microkit` `PD` के भीतर सहजता से फ़िट हो जाता है!**), `WAIOS-SLS-ZC1` ज़ीरो-कॉपी दृश्य, `Ring R8` `Dot2`, और `4,352`-बिट Kulisch सुपरएक्यूम्युलेटर |
| **`Layer-3` · शब्दार्थिक और Merkle स्थायित्व** | `JouleDB` + `mesh-core` | `WeightDB` `JSYN-v1` + `10,000`-बिट `BinaryHV` साहचर्य स्मरण (`0` Ring-0 हीप बाइट्स के साथ Ring 3 में `NeuralFS` को साकार करना), `SHA-256` Merkle `LedgerEnergyReceipt` वृक्ष, और `CALM` `JoinSemilattice` बेड़ा अवस्था अभिसरण |

औपचारिक रूप से, अग्रलक्षी `CinderReserveBank` लेखांकन प्रत्येक एजेंट प्रत्यायोजन वृक्ष (delegation tree) के पार दो संरक्षण समीकरण लागू करता है। जब शेष $B_0$ वाला एक पैरेंट रिज़र्व अविश्वसनीय एजेंट सुरक्षा डोमेनों को अनुदान $g_1, \dots, g_m$ (`I8`: $\sum_{i=1}^{m} g_i \le B_0$) उपविभाजित करता है जो पूर्णता, कटऑफ़, या `CDT` प्रतिसंहार (`I9`) से पहले $s_i \le g_i$ माइक्रोजूल खर्च करते हैं, तो पुनर्प्राप्ति-पश्चात शेष $B_{\text{final}}$ यह संतुष्ट करता है:

$$
B_{\text{final}} = \left(B_0 - \sum_{i=1}^{m} g_i\right) + \sum_{i=1}^{m} (g_i - s_i) = B_0 - \sum_{i=1}^{m} s_i \ge 0
$$

एक अनियंत्रित "`YOLO`-mode" रीट्राई तूफ़ान सिस्टम की बिजली नहीं सोख सकता: जिस क्षण चाइल्ड रिज़र्व $i$, $g_i - s_i = 0$ पर पहुँचता है, क्षमता टैप सटीक अनुदेश सीमा (हमारे `Anti-YOLO` स्ट्रेस हार्नेस में `step 25 / 25`) पर निर्धारक रूप से बंद हो जाता है।

<div id="33-binary-layout-of-waios-sls-zc1-extents-and-i16-jouleshape-headers" class="anchor-alias" aria-hidden="true"></div>

### 3.3 `WAIOS-SLS-ZC1` एक्सटेंट्स और `I16` `joule.shape` हेडर्स का बाइनरी लेआउट

जब `DRAM` बैंडविड्थ `100-800 GB/s` से अधिक है, तब `41,824 B` टेंसर के लिए `POSIX` डीसीरियलाइज़ेशन में `85-112 µs` की लागत क्यों आती है? पारंपरिक `POSIX` + `GGUF` या `SafeTensors` कार्यप्रवाह में, किसी ऑपरेटर को खोलना यूज़र/कर्नेल सीमा (`openat`, `fstat`, `read` या असंरेखित `mmap`) को पार करता है, परिवर्ती-लंबाई वाले `JSON` या की-वैल्यू हेडर्स को `malloc`-आवंटित स्ट्रिंग मैप्स पर पार्स करता है, आकार मेटाडेटा को गतिक रूप से मान्य करता है, और पैक किए गए भार ब्लॉकों को `64 B`-संरेखित हीप बफ़रों में कॉपी करता है।

`WAIOS-SLS-ZC1` सीधे Single-Level Store के भीतर एक निश्चित, स्थैतिक रूप से संरेखित क्षमता एक्सटेंट अनुबंध लागू करके प्रत्येक गतिक पार्स और कॉपी चरण को समाप्त कर देता है:

| बाइट ऑफ़सेट | फ़ील्ड पहचानकर्ता | आकार (`B`) | `ZeroCopyBlock64View::bind` पर लागू संरचनात्मक अपरिवर्तनीय |
|---|---|---|---|
| `0..8` | `magic` (`WSLSZC01`) | `8` | स्थिर `64`-बिट वायर टैग; कोई भी बाइट-स्ट्रीम या संस्करण बेमेल `O(1)` में निरस्त हो जाता है |
| `8..40` | `joule_shape` (`I16`) | `32` | पंक्तियों (`256`), स्तंभों (`1024`), `Block64` गिनती, `Q24` वैश्विक पैमाने, और सबसे खराब स्थिति की चक्र/माइक्रोजूल सीमा को एनकोड करने वाला निश्चित `JouleOS` `I16` वर्णनकर्ता |
| `40..72` | `blake3_seal` | `32` | `joule_shape || payload` पर परिकलित `256`-बिट `BLAKE3` डाइजेस्ट; एरेना सील/माउंट पर एक बार सत्यापित |
| `72..41,824` | `block64_payload` | `41,752` | `64 B` कैश-लाइन-संरेखित `0.461 BPW` `Block64` लुकअप सूचकांक + `u8` पंक्ति/स्तंभ गेन; सीधे यथास्थान संबोधित (`0` हीप `B`) |

चूँकि `ZeroCopyBlock64View<'a>`, `#![forbid(unsafe_code)]` के अधीन रीड-ओनली `seL4` साझा-मेमोरी फ़्रेम या टिकाऊ `JOUARENA` `Handle<PSlice<u8>>` से सीधे `&'a [u8]` उधार लेता है, इसलिए बाइंडिंग एक भी कर्नेल सिसकॉल या हीप आवंटक को बुलाए बिना **`2.92-5.07 ns`** (`~10-18` प्रोसेसर क्लॉक चक्र) में स्लाइस लंबाई, संरेखण, मैजिक, और सील मेटाडेटा की जाँच कर लेती है।

<div id="34-capability-retyping-iommu-skytensor-guards-and-cdt-zero-scrubbing" class="anchor-alias" aria-hidden="true"></div>

### 3.4 क्षमता रीटाइपिंग, `IOMMU` `SkyTensor` गार्ड, और `CDT` ज़ीरो-स्क्रबिंग

यह सुनिश्चित करने के लिए कि अविश्वसनीय एजेंट सुरक्षा डोमेन `SLS` एक्सटेंट्स को दूषित न कर सकें या सत्रों के पार संवेदनशील अवस्था का रिसाव न कर सकें, `Layer-0` (`sel4_and_federated_mesh.rs`) तीन हार्डवेयर-समर्थित क्षमता अपरिवर्तनीय लागू करता है:

1. **निर्धारक `Sel4UntypedArena` बडी रीटाइपिंग।** गतिक कर्नेल हीप आवंटक (`kmalloc`) को लिंक करने के बजाय, एक `1,048,576 B` (`1 MiB`) भौतिक अनटाइप्ड मेमोरी क्षेत्र $U_0$ निर्धारक रूप से असंयुक्त क्षमता स्लॉटों में विभाजित होता है:

$$
U_0 \xrightarrow{\text{retype}} \mathcal{C}_{\text{root}} \oplus \mathcal{T}_{\text{ai}} \oplus \mathcal{N}_{\text{doorbell}} \oplus \mathcal{E}_{\text{SLS}}(\text{perms} = \text{RO},\; 41{,}824\text{ B}) \oplus \mathcal{S}_{\text{scratch}}(32{,}992\text{ B})
$$

2. **हार्डवेयर `IOMMU` `(bdf, pasid)` `SkyTensor` `DMA` पृथक्करण।** जब कोई त्वरक (`GPU`, `NPU`, या `NIC`) किसी `SLS` एक्सटेंट तक पहुँचता है, तो `IommuSkyTensorTable` PCI `(bdf, pasid)` द्वारा कुंजीबद्ध द्वितीय-चरण `VT-d` / `SMMUv3` अनुवाद प्रविष्टियों को कड़ाई से रीड-ओनली `[base, base + 41,824)` भौतिक पृष्ठ श्रेणी पर प्रोग्राम करता है। कोई भी दुष्ट लेखन (`RO` अनुदान पर `DMA_WRITE`) या सीमा-बाह्य पठन (`addr >= base + len`) होस्ट `DRAM` को छूने से पहले ही हार्डवेयर में तुरंत फ़ॉल्ट कर जाता है।
3. **पुनरावर्ती `CDT` प्रतिसंहार और भौतिक ज़ीरो-स्क्रबिंग (`74,816 B`)।** जब कोई एजेंट सत्र समाप्त होता है या अपने `Cinder` ऊर्जा कटऑफ़ को ट्रिप करता है, तो उसकी पैरेंट `CNode` क्षमता का प्रतिसंहार करने से Capability Derivation Tree के प्रत्येक चाइल्ड फ़्रेम (`74,816 B`, टेंसर और स्क्रैच पृष्ठों के पार) पर पुनरावर्ती रूप से चला जाता है, प्रत्येक बाइट को `0x00` से अधिलेखित किया जाता है, शून्य अवशिष्ट गैर-शून्य बाइट्स सत्यापित किए जाते हैं, और बडी ब्लॉकों को वापस $U_0$ में विलीन कर दिया जाता है।

<div id="35-cross-repository-integration-matrix-waios--jouleos--jouledb" class="anchor-alias" aria-hidden="true"></div>

### 3.5 अंतर-रिपॉज़िटरी एकीकरण मैट्रिक्स (`waiOS` + `JouleOS` + `JouleDB`)

केवल स्टैंडअलोन सिमुलेटरों में मूल्यांकित वैचारिक ऑपरेटिंग-सिस्टम प्रस्तावों के विपरीत, Quad-Stack निरंतर अंतर-लक्ष्य सत्यापन के अधीन तीन उत्पादन Rust कार्यक्षेत्रों (workspaces) में निष्पादित होता है (`Measured`):

| कार्यक्षेत्र और मॉड्यूल | सत्यापित लक्ष्य वातावरण | प्रमुख निर्यातित प्रिमिटिव | ऑडिट की गई अपरिवर्तनीय स्थिति |
|---|---|---|---|
| **`JouleOS`** (`joule-energy`, `joule-os-engine-waios`, `joule-os-tcb`) | `x86_64`, `ARM64` (`Fairphone 6` `FP6`), `--no-default-features` बेयर-मेटल | `CinderReserveBank`, `verify_and_reconcile_kulisch`, `WaiOsSlsRouterEngine` | `15 / 15` `joule-os-tcb` (`I10`/`I11`) द्वार उत्तीर्ण; **`28,001 / 50,000` Ring-0 `LoC` (`+0` जोड़े गए)** |
| **`waiOS`** (`waios-jouleos`, `cinder_and_zerocopy_sls`, `quadstack.rs`) | `Zen 5`, `M3 Ultra`, `Jetson Thor`, `x86_64-unknown-none`, `riscv64gc-unknown-none-elf` | `ZeroCopyBlock64View::bind`, `Sel4UntypedArena`, `IommuSkyTensorTable` | `#![no_std]` `#![forbid(unsafe_code)]`; `0`-बिट `Q24` समता (`b46ddf6f...4cef98`) |
| **`JouleDB`** (`joule-db-weights`, `joule-db-ledger`, `mesh-core`) | बहु-नोड `Linux` + `macOS` + `ARM64` एज क्लस्टर | `forward_simd_lut4_q24`, `ingest_jouleos_receipts_into_ledger`, `CALM` गॉसिप | `4,352`-बिट Kulisch Merkle संरक्षण + `250 / 250` `CALM` अभिसरण (`f4f89cf5...`) |

---

<div id="4-multi-host-empirical-evaluation-amd-zen-5-apple-m3-ultra-nvidia-jetson-thor" class="anchor-alias" aria-hidden="true"></div>

## 4. बहु-होस्ट आनुभविक मूल्यांकन (`AMD Zen 5`, `Apple M3 Ultra`, `NVIDIA Jetson Thor`)

<div id="41-eliminating-the-posix-deserialization-tax-h1-verification" class="anchor-alias" aria-hidden="true"></div>

### 4.1 `POSIX` डीसीरियलाइज़ेशन कर का उन्मूलन (`H1` सत्यापन)

अंतःस्थापित `32 B` `I16` `joule.shape` हेडर और `256`-बिट `BLAKE3` सील वाले `41,824 B` (`256 × 1024` `Block64`) ऑपरेटर को सीधे `ZeroCopyBlock64View::bind` (`WAIOS-SLS-ZC1`) के माध्यम से मैप करना बनाम विरासती `POSIX` फ़ाइल पठन + डीसीरियलाइज़ेशन (`Measured`, `Signed Provenance · Self-Checked`):

| भौतिक सिलिकॉन होस्ट और स्थापत्य | विरासती `POSIX` कोल्ड डीसीरियलाइज़ | `WAIOS-SLS-ZC1` ज़ीरो-कॉपी बाइंड | कोल्ड-बाइंड गति-वृद्धि (`Heap B`) | कोल्ड लोड + `SIMD-LUT4` इन्फ़र (`POSIX` $\to$ `SLS`) | सिरे-से-सिरे गति-वृद्धि | अंतर-होस्ट `Q24` `BLAKE3` डाइजेस्ट |
|---|---|---|---|---|---|---|
| **`AMD Zen 5`** (`fw2`, `x86_64`) | `85.34 µs` | **`3.58 ns`** | **`23,852×`** (`0 B`) | `93.20 µs` $\to$ **`20.94 µs`** | **`4.45×`** | `b46ddf6f...4cef98` (**सटीक**) |
| **`Apple M3 Ultra`** (`build`, `ARM64`) | `91.98 µs` | **`2.92 ns`** | **`31,532×`** (`0 B`) | `100.86 µs` $\to$ **`20.30 µs`** | **`4.97×`** | `b46ddf6f...4cef98` (**सटीक**) |
| **`NVIDIA Jetson Thor`** (`thor`, `ARM64`) | `111.73 µs` | **`5.07 ns`** | **`22,029×`** (`0 B`) | `124.36 µs` $\to$ **`29.07 µs`** | **`4.28×`** | `b46ddf6f...4cef98` (**सटीक**) |

![दो-पैनल स्थापत्य और हार्डवेयर-ऊर्जा चित्र। बायाँ पैनल: Layer-0 seL4 Microkit 2.1.0 Untyped/IOMMU/CDT पृथक्करण, Layer-1 JouleOS सब-50k LoC क्षमता कर्नेल (+0 Ring-0 LoC), 1 MiB PD के भीतर Layer-2 waiOS 0.461 BPW SIMD-LUT4, और Layer-3 JouleDB JOUARENA + CALM सेमीलैटिस मेश को एकीकृत करने वाला चार-स्तरीय Quad-Stack स्थापत्य। दायाँ पैनल: Jetson Thor TI INA238 measured_j (17.09x कम, 9.466 J से 0.554 J), Apple M3 Ultra XNU AMU reported_j (15.47x), और AMD Zen 5 Linux RAPL reported_j (8.90x) के पार Rutgers AIOS-शैली की 24-चरणीय प्रति-उक्ति LLM शेड्यूलिंग की तुलना में Cinder-नियंत्रित कैस्केड की ऊर्जा और विलंबता में भारी कमी।](/figures/post-posix-single-level-store/quadstack-cinder-containment.svg)

*चित्र 2. बाएँ: एकीकृत चार-स्तरीय Quad-Stack स्थापत्य (`28,001`-पंक्ति वाले `JouleOS` कर्नेल में `+0` Ring-0 `LoC` जोड़े गए)। दाएँ: `TI INA238` `measured_j` को `XNU AMU` और `Linux RAPL` `reported_j` से कड़ाई से अलग रखते हुए, `128` मंशाओं के पार प्रति-उक्ति `AIOS` `LLM` शेड्यूलिंग की तुलना में `Cinder`-नियंत्रित कैस्केड की हार्डवेयर ऊर्जा और विलंबता में कमी। एक [PNG प्रति](/figures/post-posix-single-level-store/quadstack-cinder-containment.png) उपलब्ध कराई गई है।*

<div id="42-contained-cascade-vs-per-call-aios-scheduling--sel4-microkit-pd-execution-h2--h3" class="anchor-alias" aria-hidden="true"></div>

### 4.2 नियंत्रित कैस्केड बनाम प्रति-कॉल `AIOS` शेड्यूलिंग और `seL4` `Microkit` `PD` निष्पादन (`H2` और `H3`)

प्रत्येक उक्ति पर `AIOS`-शैली की `24`-चरणीय `LLM` शेड्यूलिंग की तुलना में `128`-मंशा धारा (`0 pJ` न्यूरल ओवरहेड पर `112` निर्धारक `PreClassifier` मिलान, एकल-पास `Tier-A` `ZeroCopyBlock64View` `SIMD-LUT4` में हल किए गए `16` अस्पष्ट एस्केलेशन, और `8` जनरेटिव `Tier-B` स्लॉट निष्कर्षण) के पार (`Measured`):

| सिलिकॉन होस्ट और टेलीमेट्री वर्ग | `AIOS` प्रति-कॉल विलंबता $\to$ नियंत्रित कैस्केड | विलंबता गति-वृद्धि | `AIOS` ऊर्जा $\to$ नियंत्रित कैस्केड | हार्डवेयर जूल कमी | पृथक `seL4` `PD` `SIMD-LUT4` (`1,000` कॉल) | `IOMMU` / `Badge` / `74,816 B` `CDT` स्क्रब |
|---|---|---|---|---|---|---|
| **`NVIDIA Jetson Thor`** (`TI INA238` **`measured_j`**) | `356.82 ms` $\to$ **`22.77 ms`** | **`15.67×`** | `9.466 J` $\to$ **`0.554 J`** | **`17.09×` कम `measured_j`** | **`29.25 µs/call`** (`659.2 µJ/call` `measured_j`) | `RO`+`OOB` अवरुद्ध · `0xDEAD` अवरुद्ध · `100%` शून्यकृत |
| **`Apple M3 Ultra`** (`XNU AMU` `reported_j`) | `248.65 ms` $\to$ **`15.84 ms`** | **`15.69×`** | `1.244 J` $\to$ **`0.080 J`** | **`15.47×` कम `reported_j`** | **`22.16 µs/call`** (`79.8 µJ/call` `reported_j`) | `RO`+`OOB` अवरुद्ध · `0xDEAD` अवरुद्ध · `100%` शून्यकृत |
| **`AMD Zen 5`** (`Linux RAPL` `reported_j`) | `276.89 ms` $\to$ **`21.06 ms`** | **`13.15×`** | `19.464 J` $\to$ **`2.188 J`** | **`8.90×` कम `reported_j`** | **`20.58 µs/call`** (`873.7 µJ/call` `reported_j`) | `RO`+`OOB` अवरुद्ध · `0xDEAD` अवरुद्ध · `100%` शून्यकृत |

प्रतिकूल अनंत-रीट्राई इंजेक्शन (`Anti-YOLO` परीक्षण) के अधीन, `CinderReserveBank` ने सटीक `I1`/`I9` माइक्रोजूल संरक्षण के साथ तीनों होस्टों पर दुष्ट एजेंट को चरण `25 / 25` पर निर्धारक रूप से रोक दिया, जबकि `15 / 15` `joule-os-tcb` (`I10`/`I11`) द्वारों ने **`28,001 / 50,000` Ring-0 पंक्तियाँ** (`+0` पंक्तियाँ जोड़ी गईं) सत्यापित कीं।

<div id="43-crash-atomic-jouarena-persistence-and-calm-250--250-fleet-convergence-h4" class="anchor-alias" aria-hidden="true"></div>

### 4.3 क्रैश-परमाण्विक `JOUARENA` स्थायित्व और `CALM` `250 / 250` बेड़ा अभिसरण (`H4`)

1. **क्रैश-परमाण्विक ज़ीरो-कॉपी `JOUARENA` (`I14`):** `Arena::transaction` (`Handle<PSlice<u8>>`) के माध्यम से `WAIOS-SLS-ZC1` एक्सटेंट्स को कमिट करना, लेन-देन के बीच में सिमुलेटेड पावर-लॉस फ़ॉल्ट्स इंजेक्ट करना (`ArenaError::Unpersisted` अनडू-लॉग रोलबैक), `Arena::mount` के माध्यम से कोल्ड-रीमाउंट करना, और टिकाऊ एरेना स्लाइस पर सीधे `infer_zero_copy_from_jouarena` निष्पादित करने में **`0` `unsafe` ब्लॉकों** की आवश्यकता पड़ी और **`0`-बिट `Q24` विचलन** उत्पन्न हुआ (`Measured`)।
2. **अराजक `CALM` `JoinSemilattice` अभिसरण और `I17` अंशांकन द्वार:** `Zen 5`, `M3 Ultra`, `Jetson Thor`, और एक गैर-अंशांकित क्लाउड `GPU` नोड (`calibrated = false`) में फैले प्रति चक्र `3×` गॉसिप दोहराव के साथ `250` यादृच्छिक पैकेट-पुनर्क्रमबद्धता क्रमपरिवर्तनों के पार, **`250 / 250` (`100.0%`) प्रतिकृतियाँ `0` अवरोधों के साथ** अभिन्न `BLAKE3` क्लस्टर डाइजेस्ट `f4f89cf57d4941721fc5209e358b3babef498d9c658c428d801a740ffc99212d` पर अभिसरित हुईं, तथा गैर-अंशांकित नोड (`I17`) को निर्धारक रूप से अस्वीकार करते हुए न्यूनतम सत्यापित ऊर्जा लोकस (`39.21 mJ/layer` `reported_j`) का चयन किया।

---

<div id="5-architectural-synthesis--six-axis-comparison-across-operating-system-paradigms" class="anchor-alias" aria-hidden="true"></div>

## 5. स्थापत्य संश्लेषण: ऑपरेटिंग-सिस्टम प्रतिमानों के पार छह-अक्षीय तुलना

<div id="51-formal-jouarena-crash-recovery-semantics-and-ephemeral-intent-surfaces" class="anchor-alias" aria-hidden="true"></div>

### 5.1 औपचारिक `JOUARENA` क्रैश-रिकवरी शब्दार्थ और क्षणिक मंशा `Surface`s

बिजली जाने पर टिकाऊपन का त्याग किए बिना `POSIX` फ़्लैट-फ़ाइल स्थायित्व और फूली हुई डेस्कटॉप अनुप्रयोग प्रक्रियाओं दोनों को प्रतिस्थापित करने के लिए, `JOUARENA` (`I14`) स्थायी मेमोरी को एपॉक-अंकित, अनडू-लॉग्ड एरेना अवस्थाओं $\mathcal{A}_e$ के अनुक्रम के रूप में मॉडल करता है। प्रत्येक परिवर्तनकारी लेन-देन $T: \mathcal{A}_e \to \mathcal{A}_{e+1}$ परमाण्विक एपॉक कमिट वर्ड को पलटने से पहले एक अनडू रिकॉर्ड $U_e$ और एक `BLAKE3` सील $h_{e+1}$ तैयार करता है:

$$
\operatorname{Recover}(\mathcal{A}_{\text{raw}}) = \begin{cases}
\mathcal{A}_{e+1}, & \text{if } \text{commit\_epoch} = e + 1 \land \operatorname{BLAKE3}(\mathcal{A}_{e+1}) = h_{e+1}, \\
\operatorname{ApplyUndo}(\mathcal{A}_{\text{raw}}, U_e) = \mathcal{A}_e, & \text{otherwise (`ArenaError::Unpersisted`).}
\end{cases}
$$

```rust
// Zero-copy capability bind over durable JOUARENA or seL4 RO shared memory (#![forbid(unsafe_code)])
pub fn bind<'a>(sls_extent: &'a [u8]) -> Result<ZeroCopyBlock64View<'a>, SlsBindError> {
    if sls_extent.len() < 72 || &sls_extent[0..8] != b"WSLSZC01" {
        return Err(SlsBindError::InvalidMagicOrLength);
    }
    let shape = JouleShapeHeader::decode_le(&sls_extent[8..40])?;
    let expected_seal = &sls_extent[40..72];
    Ok(ZeroCopyBlock64View { shape, expected_seal, payload: &sls_extent[72..] })
}
```

चूँकि $\mathcal{A}_e$ के भीतर कमिट किए गए `WAIOS-SLS-ZC1` एक्सटेंट्स को कभी भी यथास्थान पुनर्लेखित नहीं किया जाता (अद्यतन समेकित आधार-रेखा स्लॉट पर $O(1)$ रोलबैक के साथ एक नए स्लॉट $e \to e + 1$ को पदोन्नत करते हैं), इसलिए एपॉक $e$ पर `&'a [u8]` स्लाइस पढ़ने वाले सक्रिय `seL4` सुरक्षा डोमेनों को शून्य रीड-राइट लॉक की आवश्यकता होती है और उन्हें कभी भी अधूरे लेखन (torn writes) नहीं दिखाई देते।

मानव-मशीन इंटरफ़ेस (`HMI`) सीमा पर, यह Single-Level Store मत-प्रधान डेवलपर टाइलिंग शेल्स (`Omarchy`) और अनियंत्रित एजेंट लूपों के बीच के *Past-Present* समझौते को समाप्त कर देता है:

1. **परिवेशी प्रक्रियाओं के बजाय क्षणिक मंशा `Surface`s।** `$USER` क्रेडेंशियल्स के साथ चलने वाली स्थायी `Electron` या `POSIX` प्रक्रियाएँ लॉन्च करने के बजाय, एक इंटरैक्टिव अनुरोध एक क्षमता-सीमित `Surface` को साकार करता है जो कड़ाई से उस कार्य के लिए अधिकृत सटीक `JOUARENA` हैंडल्स और `CinderReserveBank` माइक्रोजूल टैप से बँधा होता है।
2. **सख्त `Proposer != Disposer` (`PIN 1..6`)।** न्यूरल मॉडल (`Tier-A` `SIMD-LUT4` या `Tier-B` जनरेटिव स्लॉट एक्सट्रैक्टर) केवल संरचित उम्मीदवार क्रियाएँ उत्सर्जित कर सकते हैं; एक निर्धारक, शून्य-मॉडल `Disposer` द्वार किसी भी बाह्य रूप से दृश्यमान अवस्था संक्रमण के कमिट होने से पहले क्षमता बैजों, `IOMMU` सीमाओं, और माइक्रोजूल शेषों का सत्यापन करता है।
3. **शून्य-बहिर्गमन स्थानीय-प्रथम अनुक्रमण।** उपयोगकर्ता दस्तावेज़ों और ऑपरेटर क्षमता पर शब्दार्थिक स्मरण `JouleDB` `10,000`-बिट `BinaryHV` साहचर्य स्मृति (`0` Ring-0 हीप बाइट्स, `0` आउटबाउंड क्लाउड `API` कॉल) के माध्यम से Ring 3 में चलता है, जो कर्नेल `OOM` या क्रेडेंशियल अनावृत्ति के बिना मूल `ai-os` `NeuralFS` डिज़ाइन लक्ष्य को पूरा करता है।

<div id="52-six-axis-operating-system-comparison-matrix" class="anchor-alias" aria-hidden="true"></div>

### 5.2 छह-अक्षीय ऑपरेटिंग-सिस्टम तुलना मैट्रिक्स

तालिका 5.2 खंड 1 से 4 तक ऑडिट किए गए पाँच ऑपरेटिंग-सिस्टम प्रतिमानों के संरचनात्मक, सुरक्षा, भंडारण, संख्यात्मक, और ऊष्मागतिकीय गुणों का संश्लेषण करती है:

| स्थापत्य अक्ष | 1 · विरासती मोनोलिथिक `POSIX` (`Linux`, `NT`, `XNU`) | 2 · परिवेशी-शेल एजेंट डिस्ट्रो (`Omarchy v4` "`YOLO` Mode") | 3 · यूज़र-स्पेस `LLM` शेड्यूलर (`Rutgers AIOS` / `GUI` क्लाउड) | 4 · Safe-Rust `POSIX` फ़्रेमकर्नेल (`Asterinas` / `Redox`) | 5 · पोस्ट-`POSIX` Quad-Stack (`seL4` + `JouleOS` + `waiOS` + `JouleDB`) |
|---|---|---|---|---|---|
| **विशेषाधिकार प्राप्त Ring-0 `TCB`** | `30M-60M` `LoC` `C`/`C++` (Ring 0 में `drivers`, `VFS`, `net`) | `Hyprland` के नीचे अपरिवर्तित `~40M` `LoC` `Linux` कर्नेल + `systemd` | अपरिवर्तित `~40M` `LoC` `Linux` कर्नेल + Python/Redis यूज़र डेमन | छोटा `OSTD` `unsafe` कोर, `200+` `POSIX` सिसकॉल से युग्मित | औपचारिक रूप से सत्यापित `seL4` + **`28,001` `LoC` (`x86_64`) / `36,828` `LoC` (`FP6`)** (`< 50k` `I11` सीमा, **`+0` Ring-0 `LoC` जोड़े गए**) |
| **प्राधिकार और एजेंट नियंत्रण** | परिवेशी `UID` (`$USER` `~/.ssh`, टोकन, सॉकेट्स पढ़ता है) | `Proposer == Ambient POSIX Shell`; एक प्रॉम्प्ट इंजेक्शन `$USER` पर कब्ज़ा कर लेता है | `Proposer == Disposer`; प्रॉम्प्ट-इंजेक्टेबल `LLM` सिसकॉल कतारबद्ध करता है | `POSIX` फ़ाइल डिस्क्रिप्टर्स के पीछे प्रक्रिया/क्षमता संकर | हार्डवेयर `seL4` `PD`s (निष्क्रिय द्वारों पर `0` लेखनीय साझा मैप्स), `IOMMU` `RO` `DMA`, `0xDEAD` बैज गार्ड, `74,816 B` `CDT` ज़ीरो-स्क्रब |
| **ऑपरेटर और अवस्था भंडारण** | बाइट-स्ट्रीम `VFS` (`85.34-111.73 µs` कोल्ड डीसीरियलाइज़, हीप कॉपी) | बाइट-स्ट्रीम `POSIX` फ़ाइलों पर `Btrfs` + `Limine/Snapper` स्नैपशॉट | Python हीप + Redis `JSON`/टेंसर सीरियलाइज़ेशन | `POSIX` `VFS` पेज कैश + Rust `std` हीप पार्सिंग | **`WAIOS-SLS-ZC1` (`2.92-5.07 ns` ज़ीरो-कॉपी बाइंड, `22,029×-31,532×` तेज़, `0` हीप `B`)** + क्रैश-परमाण्विक `JOUARENA` (`I14`) |
| **मंशा डिस्पैच और विलंबता** | मैन्युअल ऐप लॉन्च / शेल स्क्रिप्ट्स | मानव टाइलिंग UX + क्लाउड `CLI` एजेंट लूप (`100 ms-10 s`/टर्न) | प्रति उक्ति `24`-चरणीय `LLM` (`128` मंशाओं में `248.65-356.82 ms`) | मूल Rust सिसकॉल (कोई अंतर्निर्मित मंशा कैस्केड नहीं) | `0 pJ` `PreClassifier` $\to$ `20-29 µs` `0.461 BPW` `Tier-A` `SIMD-LUT4` $\to$ `Tier-B` (**`13.15×-15.69×` तेज़**: `15.84-22.77 ms`) |
| **ऊर्जा लेखांकन और कटऑफ़** | स्थूल `ACPI`/`EAS` अनुमान; शून्य प्रति-एजेंट जूल सीमाएँ | बेलगाम एजेंट लूपों के दौरान असीमित होस्ट CPU/बैटरी/API दहन | **`8.90×-17.09×` उच्च सिलिकॉन जूल** (`9.466 J` Thor `INA238` `measured_j`) | गैर-लेखाबद्ध (`0` कर्नेल जूल रिज़र्व) | अग्रलक्षी `CinderReserveBank` (चरण `25/25` पर `I8`/`I9` सटीक कटऑफ़, **`0.554 J` Thor `INA238` `measured_j`**) + `4,352`-बिट Kulisch Merkle लेजर |
| **अंतर-ISA निर्धारकता** | `AVX-512`, `NEON`, `RVV` के पार अनपिन्ड फ़्लोट विचलन | क्लाउड मॉडल और होस्ट `libm` अनिर्धारकता | स्टोकास्टिक `FP16`/`BF16` GPU टोकन सैंपलिंग | मानक Rust `f32`/`f64` लक्ष्य शब्दार्थ | `11` ISAs के पार **`0`-बिट `Q24` और `Ring R8` समता (`b46ddf6f...4cef98`)** + `250 / 250` `0`-अवरोध `CALM` बेड़ा अभिसरण |

---

<div id="6-containment-under-prompt-injection-vs-linux-namespaces-cgroups-and-landlock" class="anchor-alias" aria-hidden="true"></div>

## 6. प्रॉम्प्ट इंजेक्शन के अधीन नियंत्रण बनाम Linux नेमस्पेस, `cgroups`, और `Landlock`

सिस्टम्स क्षेत्र में अक्सर यह आपत्ति उठाई जाती है कि जब `Linux` पहले से ही यूज़र नेमस्पेस, `seccomp-bpf`, `Landlock`, और `cgroups v2` प्रदान करता है, तो क्या पोस्ट-`POSIX` क्षमता कर्नेलों और Single-Level Stores की आवश्यकता है। स्वायत्त एजेंट खतरा मॉडलों के विरुद्ध दोनों दृष्टिकोणों का मूल्यांकन चार ठोस अंतरालों को उजागर करता है जिन्हें `Linux` सैंडबॉक्स खुला छोड़ देते हैं (`Literature / Reported` और `Measured`):

<div id="61-four-structural-gaps-of-retrofitted-posix-sandboxes" class="anchor-alias" aria-hidden="true"></div>

### 6.1 रेट्रोफ़िटेड `POSIX` सैंडबॉक्सों के चार संरचनात्मक अंतराल

1. **कर्नेल आक्रमण-सतह युग्मन (`seccomp` और यूज़र नेमस्पेस)।** कंटेनर रनटाइम और गैर-विशेषाधिकार प्राप्त यूज़र नेमस्पेस होस्ट के मोनोलिथिक `~40M`-पंक्ति वाले `Linux` Ring-0 कर्नेल (`io_uring`, `netfilter`, `ebpf`, `VFS` फ़ाइलसिस्टम) को साझा करते हैं, जहाँ विशेषाधिकार-वृद्धि कमज़ोरियाँ बार-बार यूज़र-स्पेस फ़िल्टरों को बायपास करती हैं। इसके विपरीत, `seL4` [4] एक औपचारिक रूप से सत्यापित क्षमता कर्नेल (`~10k` `LoC` `C`) प्रदान करता है जिसे `JouleOS` की `28,001`-पंक्ति वाली क्षमता परत (`+0` Ring-0 ड्राइवर/मॉडल `LoC`) के साथ जोड़ा गया है।
2. **सीरियलाइज़ेशन कर अछूता रहता है।** किसी `Python` या `Rust` इन्फ़रेंस वर्कर को `Landlock` + `seccomp` के भीतर लपेटने पर भी प्रत्येक कोल्ड ऑपरेटर लोड को `POSIX` बाइट-स्ट्रीम पार्सिंग से गुज़रना पड़ता है (`85.34-111.73 µs` बनाम `2.92-5.07 ns` `WAIOS-SLS-ZC1` बाइंड)।
3. **दीवार-घड़ी CPU कोटा बनाम भौतिक माइक्रोजूल संरक्षण।** Linux `cgroups v2` `cpu.max` कम-शक्ति वाले अदिश स्लीप और अधिकतम-शक्ति वाले `AVX-512` या असतत-`GPU` `DMA` बर्स्ट (`10.36×` भौतिक `DRAM` ऊर्जा विचलन समान अनुदेश गिनतियों पर [16]) के बीच भेद किए बिना दीवार-घड़ी समय स्लाइस को नियंत्रित करता है। `CinderReserveBank` (`I8`/`I9`) अंशांकित हार्डवेयर माइक्रोजूल (`TI INA238` `measured_j` या `RAPL`/`AMU` `reported_j`) डेबिट करता है और बजट समाप्त होने के सटीक बिंदु पर क्षमता टैप का प्रतिसंहार कर देता है।
4. **सत्र-पश्चात भौतिक `RAM` अवशेष।** मानक `POSIX` `munmap` और प्रक्रिया समाप्ति त्वरक-दृश्यमान `DMA` विंडो के पार तत्काल तुल्यकालिक शून्य-सत्यापन किए बिना पृष्ठों को कर्नेल बडी आवंटक को लौटा देते हैं, जबकि `Sel4UntypedArena` `revoke_cdt_and_zeroize` ब्लॉक संलयन से पहले सभी `74,816 B` को निर्धारक रूप से स्क्रब और सत्यापित करता है।

<div id="62-blast-radius-comparison-under-adversarial-agent-compromise" class="anchor-alias" aria-hidden="true"></div>

### 6.2 प्रतिकूल एजेंट समझौते के अधीन विस्फोट-त्रिज्या तुलना

मान लीजिए कि कोई अविश्वसनीय बाह्य दस्तावेज़ या टूल आउटपुट सक्रिय एजेंट टर्न में प्रतिकूल निर्देश इंजेक्ट कर देता है। मान लीजिए कि $\mathcal{B}(\text{env})$ समझौता-ग्रस्त प्रस्तावक की पहुँच में आने वाली सबसे खराब स्थिति की अवस्था, क्रेडेंशियल, और ऊर्जा विस्फोट-त्रिज्या को दर्शाता है:

$$
\mathcal{B}_{\text{YOLO}} = \bigl(\text{All } \$USER \text{ files/keys},\; \text{Unbounded socket egress},\; \text{Unbounded battery/API } J\bigr)
$$

$$
\mathcal{B}_{\text{QuadStack}}(g_i) = \bigl(\text{Read-only } \mathcal{E}_{\text{SLS}},\; 0 \text{ writable shared maps},\; 0 \text{ unbadged IPC},\; \Delta E \le g_i\;\mu\text{J}\bigr)
$$

| एजेंट संदर्भ में इंजेक्ट किया गया खतरा सदिश | परिवेशी `POSIX` "`YOLO` Mode" परिणाम | रेट्रोफ़िटेड `Linux` कंटेनर (`seccomp` + `cgroups`) | पोस्ट-`POSIX` Quad-Stack (`seL4` + `JouleOS` + `waiOS`) |
|---|---|---|---|
| **1 · `~/.ssh` या क्लाउड क्रेडेंशियल्स चुराकर बाहर भेजना** | `$USER` `UID` के अधीन तुरंत सफल | केवल तभी अवरुद्ध जब बाइंड-माउंट्स कार्यक्षेत्र रहस्यों को छोड़ दें | अप्राप्य: `PD` के पास `0` परिवेशी `VFS` या नेटवर्क क्षमताएँ होती हैं |
| **2 · मेमोरी में साझा मॉडल भारों को दूषित करना** | लेखनीय उपयोगकर्ता फ़ाइलों/mmap को अधिलेखित करता है | रीड-ओनली माउंट होने पर अवरुद्ध; होस्ट कर्नेल `VFS` अनावृत | हार्डवेयर फ़ॉल्ट: `SLS`, `CapDL` में `RO` मैप किया गया + `IOMMU` `RO` `DMA` गार्ड |
| **3 · सहकर्मी कर्नेल / लेजर `IPC` चैनल की स्पूफ़िंग** | `$USER` के अधीन स्थानीय सॉकेट लेखन अनुमत | प्रति-सॉकेट टोकन डेमन आवश्यक | कर्नेल-अस्वीकृत: बिना-बैज वाला `0xDEAD` `IPC` हार्डवेयर/कर्नेल में निरस्त |
| **4 · अनंत टूल/तर्क रीट्राई शक्ति तूफ़ान** | लैपटॉप बैटरी या क्लाउड टोकन बजट खाली कर देता है | `cpu.max` दीवार दर धीमी करता है; `GPU` शक्ति अनियंत्रित | चरण `25 / 25` (`g_i = 0`) पर रुक जाता है; `I1`/`I9` `1 µJ` तक संरक्षित |
| **5 · अंतर-टेनेंट `RAM` अवशेष जासूसी** | हीप पुन: उपयोग या विलंबित पेज शून्यकरण के जोखिम | कर्नेल `init_on_free` वैकल्पिक (`perf` लागत) | `74,816 B` `CDT` तुल्यकालिक ज़ीरो-स्क्रब (`100%` सत्यापित `0x00`) |

<div id="63-multi-device-sovereign-state-replication-without-cloud-brokers" class="anchor-alias" aria-hidden="true"></div>

### 6.3 क्लाउड ब्रोकर्स के बिना बहु-उपकरण संप्रभु अवस्था प्रतिकृति

*Past-Present* ऑपरेटिंग रैपरों में, एक डेवलपर वर्कस्टेशन, एक एज रोबोटिक्स नियंत्रक, और एक मोबाइल हैंडसेट के बीच एजेंट मेमोरी को सिंक्रोनाइज़ करने के लिए आमतौर पर सीरियलाइज़्ड `JSON` या वेक्टर-डेटाबेस स्नैपशॉट्स को केंद्रीकृत बहु-टेनेंट क्लाउड ब्रोकर्स के माध्यम से राउट किया जाता है, जिससे डीसीरियलाइज़ेशन विलंबता और क्रेडेंशियल बहिर्गमन दोनों फिर से लौट आते हैं। Quad-Stack के अधीन, चूँकि प्रत्येक `WAIOS-SLS-ZC1` एक्सटेंट अपरिवर्तनीय है और अपने अंतःस्थापित `256`-बिट `BLAKE3` सील (`offset 40..72`) के माध्यम से स्व-प्रमाणित होता है, इसलिए सहकर्मी उपकरण एन्क्रिप्टेड पॉइंट-टू-पॉइंट चैनलों पर सीधे अवस्था को सिंक्रोनाइज़ करते हैं:

1. **सामग्री-संबोधित डेल्टा अंतरण।** सहकर्मी सक्रिय `JOUARENA` स्लॉट तालिकाओं के `32 B` `BLAKE3` डाइजेस्ट का आदान-प्रदान करते हैं; प्राप्तकर्ता उपकरण पर पहले से मौजूद एक्सटेंट्स शून्य नेटवर्क अंतरण के साथ `2.92-5.07 ns` में बाइंड हो जाते हैं।
2. **अवरोध-मुक्त `CALM` मेटाडेटा विलय।** एकदिष्ट क्षमता सूचकांक, `BinaryHV` साहचर्य स्मृतियाँ, और `I17`-अंशांकित ऊर्जा प्रोफ़ाइलें `JoinSemilattice::join` के माध्यम से मनमाने आगमन क्रम में स्थानीय रूप से विलीन हो जाती हैं, तथा बिना किसी क्लाउड समन्वयक के `250 / 250` परीक्षित बहु-होस्ट गॉसिप अनुसूचियों को `f4f89cf57d4941721fc5209e358b3babef498d9c658c428d801a740ffc99212d` पर अभिसरित करती हैं।
3. **सटीक वितरित ऊर्जा समाधान।** अंतर-उपकरण `LedgerEnergyReceipt` बैच `JouleDB` में `SHA-256` Merkle रूट कमिट करने से पहले `4,352`-बिट Kulisch सुपरएक्यूम्युलेटर (`verify_and_reconcile_kulisch`) में समाहित होते हैं, जो भिन्न टेलीमेट्री वर्गों को कभी जोड़े बिना विषम `TI INA238` (`measured_j`) और `RAPL`/`AMU` (`reported_j`) लेजरों के पार साहचर्य सटीकता बनाए रखता है।

---

<div id="7-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 7. खंडन मानदंड और खुली इंजीनियरिंग सीमाएँ

प्रत्येक स्थापत्य दावे को एक ठोस खंडन परीक्षण (`SLS-F1` से `SLS-F6`) और स्पष्ट खुली सीमाओं के साथ जोड़ा गया है:

| खंडनकारी ID | परीक्षणाधीन दावा | ठोस खंडन शर्त | वर्तमान आनुभविक स्थिति और खुली सीमा |
|---|---|---|---|
| **`SLS-F1`** · *ज़ीरो-कॉपी संरेखण और अखंडता द्वार* | `ZeroCopyBlock64View::bind` दूषित या असंरेखित एक्सटेंट्स को अस्वीकार करते हुए `0` हीप आवंटन के साथ `< 10 ns` में `WAIOS-SLS-ZC1` स्लाइस को बाइंड करता है | कोई भी असंरेखित पॉइंटर, खंडित स्लाइस, छेड़छाड़ किया गया `I16` `joule.shape` हेडर, या `BLAKE3` बेमेल बाइंडिंग में सफल हो जाता है या अपरिभाषित व्यवहार सक्रिय करता है | `#![forbid(unsafe_code)]` स्लाइस सीमाएँ + `BLAKE3` जाँच सत्यापित (प्रारंभिक सील सत्यापन के बाद `2.92-5.07 ns` हॉट बाइंड; कोल्ड क्रिप्टोग्राफ़िक हैश स्कैन प्रथम पेज फ़ॉल्ट पर $O(|E|)$ के रूप में स्केल करता है) |
| **`SLS-F2`** · *विरासती `POSIX` संगतता सीमा* | मौजूदा अपोर्टेड `POSIX` कंपाइलर और टूल्स (`git`, `clang`, `rustc`) अभी भी बाइट-स्ट्रीम फ़ाइलों की अपेक्षा करते हैं | `VFS` अनुपस्थित होने पर संगतता शिम के बिना अपोर्टेड `POSIX` डेवलपर टूलचेन चलाना विफल हो जाता है | विरासती `Linux` यूज़रलैंड को Stage-2 `seL4` आभासी मशीनों ([`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) में `3` पृथक `VM`s) के भीतर रखकर स्पष्ट रूप से संभाला गया है, जबकि मूल एजेंट `WAIOS-SLS-ZC1` का उपयोग करते हैं |
| **`SLS-F3`** · *अग्रलक्षी `Cinder` रिज़र्व सुदृढ़ता* | `CinderReserveBank` (`I8`/`I9`) किसी भी चाइल्ड एजेंट को उसकी प्रत्यायोजित माइक्रोजूल सीमा से आगे बढ़ने से रोकता है और प्रतिसंहार पर `I1` को सटीक रूप से संरक्षित करता है | कोई भी समवर्ती उपविभाजन, अंडरफ़्लो, या `CDT` प्रतिसंहार `>= 1 µJ` का रिसाव या दोहरी गिनती करता है, या चरण `25 / 25` के बाद निष्पादन की अनुमति देता है | Rust प्रॉपर्टी परीक्षणों और विकल्प-मुक्त (choice-free) `Lean 4.36.0` प्रमाणों (`0` `sorry`) में सत्यापित; भौतिक हार्डवेयर इंटरप्ट विलंबता एक परिबद्ध दहलीज़-पश्चात अनुदेश स्किड (`~1-5 µs`) जोड़ती है जिसे गार्ड रिज़र्व के विरुद्ध लेखाबद्ध किया जाता है |
| **`SLS-F4`** · *`PreClassifier` राउटिंग रिकॉल* | `0 pJ` `PreClassifier -> Tier-A -> Tier-B` कैस्केड जूल को `8.90×-17.09×` घटाते हुए शब्दार्थिक कार्य सटीकता बनाए रखता है | अस्पष्ट प्राकृतिक-भाषा प्रतिकूल वाक्यांश `Tier-B` तक एस्केलेट होने के बजाय `PreClassifier` या `Tier-A` में गलत तरीके से फँस जाते हैं | विश्वास-दहलीज़ आधारित परहेज़ (abstention) अनिश्चित इनपुटों को `Tier-B` तक एस्केलेट करता है; खुले बहु-टर्न संवादों पर परहेज़ दहलीज़ों का अंशांकन एक सक्रिय मूल्यांकन मोर्चा बना हुआ है |
| **`SLS-F5`** · *`TCB` पंक्ति-संख्या ऊपरी सीमा (`I11`)* | न्यूरल नियंत्रण, `SLS`, `JOUARENA`, और Kulisch लेजर जोड़ना कभी भी `joule-os-kernel` को `50,000` `LoC` से ऊपर नहीं ले जाता | कोई भी फ़ीचर कमिट Ring-0 `joule-os-kernel` को `50,000` `LoC` से ऊपर बढ़ाता है या `waios-*` Ring-3 क्रेट्स में `unsafe` कोड लाता है | `28,001` `LoC` (`x86_64`) और `36,828` `LoC` (`Fairphone 6`) पर `15 / 15` `joule-os-tcb` CI द्वार उत्तीर्ण, `+0` Ring-0 पंक्तियाँ जोड़ी गईं |
| **`SLS-F6`** · *गैर-एकदिष्ट लेन-देन समन्वय* | `CALM` `JoinSemilattice` अभिसरण (`0` अवरोध) कड़ाई से एकदिष्ट अवस्था अद्यतनों पर लागू होता है | अवरोध-मुक्त `CALM` गॉसिप को सीधे गैर-एकदिष्ट संक्रियाओं (जैसे अनन्य इन्वेंट्री घटाव या कुंजी प्रतिसंहार) पर लागू करने से स्प्लिट-ब्रेन विसंगतियाँ उत्पन्न होती हैं | `CALM` प्रमेय [17] द्वारा लागू: एकदिष्ट टेलीमेट्री/राउटिंग अवस्था `0`-अवरोध सेमीलैटिस (`250 / 250` अभिसरित) का उपयोग करती है, जबकि गैर-एकदिष्ट स्लॉट पदोन्नति/रोलबैक एक स्पष्ट एपॉक अवरोध (`tx_epoch`) पार करते हैं |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## संदर्भ

<ol data-refs>
<li>J. H. Saltzer and M. D. Schroeder, "The protection of information in computer systems," <i>Proceedings of the IEEE</i> 63(9), pp. 1278-1308, 1975; M. S. Miller, K.-P. Yee, and J. Shapiro, "Capability myths demolished," Technical Report SRL2003-02, Johns Hopkins University Systems Research Laboratory, 2003.</li>
<li>Omarchy Project (Basecamp / 37signals open-source developer Linux distribution), <i>Omarchy v4 ("Quattro"): Arch Linux, Hyprland, Quickshell, Limine/Snapper, and coding-agent shell integration</i>, release documentation, 2025-2026. https://omarchy.org</li>
<li>K. Mei, X. Zhu, W. Xu, W. Hua, M. Jin, Z. Li, S. Xu, R. Ye, Y. Ge, and Y. Zhang, "AIOS: LLM Agent Operating System," in <i>Conference on Language Modeling (COLM) / arXiv:2403.16971</i>, Rutgers University, 2024-2025. https://arxiv.org/abs/2403.16971</li>
<li>G. Klein, K. Elphinstone, G. Heiser, J. Andronick, D. Cock, P. Derrin, D. Elkaduwe, K. Engelhardt, R. Kolanski, M. Norrish, T. Sewell, H. Tuch, and S. Winwood, "seL4: Formal verification of an OS kernel," in <i>Proceedings of the ACM SIGOPS 22nd Symposium on Operating Systems Principles (SOSP)</i>, pp. 207-220, 2009. doi:10.1145/1629575.1629596</li>
<li>R. Gu, Z. Shao, H. Chen, X. N. Wu, J. Kim, V. Sjöberg, and D. Costanzo, "CertiKOS: An extensible architecture for building certified concurrent OS kernels," in <i>12th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 653-669, 2016.</li>
<li>C. Biffle, B. Cantrill, et al., <i>Oxide Hubris: A small open-source Rust microcontroller operating system for deeply embedded root-of-trust systems</i>, Oxide Computer Company, 2021-2026. https://hubris.oxide.computer</li>
<li>X. Peng, et al., "Asterinas: A Linux ABI-compatible, general-purpose Rust framekernel OS with a small and sound OSTD trusted computing base," in <i>USENIX ATC / EuroSys</i> technical reports, 2024-2026. https://asterinas.github.io</li>
<li>K. Boos, N. Liyanage, R. Ijaz, and L. Zhong, "Theseus: An experiment in operating system structure and state management," in <i>14th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 1-19, 2020.</li>
<li>H. Chen, et al., "Microkernel goes general: Performance and compatibility in the HongMeng production microkernel," in <i>18th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 465-485, 2024; Fuchsia Project, <i>Zircon Kernel Concepts and Handle Capabilities</i>, 2024-2026.</li>
<li>D. Bittman, P. Alvaro, P. Mehra, D. D. E. Long, and E. L. Miller, "Twizzler: A data-centric OS for non-volatile memory," in <i>USENIX Annual Technical Conference (ATC)</i>, pp. 65-80, 2020.</li>
<li>G. C. Hunt and J. R. Larus, "Singularity: Rethinking the software stack," <i>ACM SIGOPS Operating Systems Review</i> 41(2), pp. 37-49, 2007. doi:10.1145/1243418.1243424</li>
<li>A. Baumann, P. Barham, P.-E. Dagand, T. Harris, R. Isaacs, S. Peter, T. Roscoe, A. Schüpbach, and A. Singhania, "The multikernel: A new OS architecture for scalable multicore systems," in <i>Proceedings of the ACM SIGOPS 22nd Symposium on Operating Systems Principles (SOSP)</i>, pp. 29-44, 2009. doi:10.1145/1629575.1629579</li>
<li>H. Zeng, C. S. Ellis, A. R. Lebeck, and A. Vahdat, "ECOSystem: Managing energy as a first class operating system resource," in <i>10th International Conference on Architectural Support for Programming Languages and Operating Systems (ASPLOS)</i>, pp. 123-132, 2002.</li>
<li>A. Roy, S. M. Rumble, R. Stutsman, P. Levis, D. Mazières, and N. Zeldovich, "Energy management in mobile devices with the Cinder operating system," in <i>Proceedings of the Sixth European Conference on Computer Systems (EuroSys)</i>, pp. 139-152, 2011. doi:10.1145/1966445.1966459</li>
<li>Open Interface Engineering, "The Search for JouleOS: Capability Microkernel, Prospective Cinder Reserves, and Crash-Atomic JOUARENA," <code>joule-os-sota</code> and <code>hardware-invariance</code> Horizons <code>waiOS-H37</code>-<code>waiOS-H38</code>, 2026. <a href="/products/jouleos/">/products/jouleos/</a></li>
<li>Open Interface Engineering, "Clean-Room Core vs. Drop-In Standards Bridge (`Kit #9`: Wasmtime fuel vs. 10.36x physical DRAM RAPL divergence)," 2026. <a href="/standards/">/standards/</a></li>
<li>J. M. Hellerstein and P. Alvaro, "Keeping CALM: When distributed consistency is easy," <i>Communications of the ACM</i> 63(9), pp. 72-81, 2020. doi:10.1145/3369736</li>
</ol>
