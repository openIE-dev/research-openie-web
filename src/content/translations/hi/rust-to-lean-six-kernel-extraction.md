---
title: "विनिर्देश-से-बाइनरी विश्वास अंतराल को पाटना: शून्य-स्वयंसिद्ध Rust-से-Lean फलनिक निष्कर्षण और छह-कर्नेल प्रमाण रीप्ले"
deck: "औपचारिक सत्यापन की दो अवशिष्ट विफलता विधाओं (मानवीय मॉडल-से-कोड प्रतिलेखन विचलन और एकल-चेकर कर्नेल या स्वयंसिद्ध अंध-बिंदुओं) का समाधान शून्य-स्वयंसिद्ध Charon/Aeneas Rust निष्कर्षण, युग्मित रचनात्मक सीमा साक्षियों, और छह-कर्नेल स्वतंत्र Lean 4.36.0 प्रमाण रीप्ले के माध्यम से करना।"
lang: "hi"
source: "rust-to-lean-six-kernel-extraction"
complete: true
---

<div id="closing-the-specification-to-binary-trust-gap-zero-axiom-rust-to-lean-functional-extraction-and-six-kernel-proof-replay" class="anchor-alias" aria-hidden="true"></div>

*संशोधन 478b769 / db58d86, 2 दिसंबर 2026। सहयोगी ब्रिज: [Software Automation Pipelines](/automation-pipelines/)। डेटा और कोड: [research.openie.dev/data/](/data/) · [Replication Kits](/replication/)।*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## सारांश

संवादात्मक प्रमेय सिद्धकर्ताओं (`Lean 4`, `Rocq`/`Coq`, Isabelle Higher-Order Logic (`HOL`), `Agda`) में मशीन-जाँचित औपचारिक प्रमाण घोषित परिभाषाओं के सापेक्ष तार्किक निगमन त्रुटियों को समाप्त कर देते हैं, फिर भी वास्तविक-जगत की उच्च-आश्वासन प्रणालियाँ **दो अवशिष्ट विश्वास अंतरालों** के माध्यम से सूक्ष्म अर्थगत विफलताओं का शिकार होती हैं: (i) *मॉडल-से-कार्यान्वयन प्रतिलेखन विचलन*, जब इंजीनियर या ऑटोफ़ॉर्मलाइज़ करने वाले लैंग्वेज मॉडल किसी प्रमाण सहायक में एक आदर्शीकृत गणितीय मॉडल लिखते हैं जबकि उत्पादन में एक अलग `Rust` या `C` कार्यान्वयन शिप करते हैं जिसके स्थिर-चौड़ाई पूर्णांक कास्ट, मॉड्यूलो चिह्न नियम, या ओवरफ़्लो शाखाएँ आदर्शीकृत विनिर्देश से विचलित हो जाती हैं; और (ii) *एकल-चेकर और छिपे-स्वयंसिद्ध अंध-बिंदु*, जब कोई प्रमाण चुपचाप असत्यापित बाह्य `axiom` घोषणाओं, कंपाइलर-विश्वासी परावर्तन (`native_decide` / `Lean.ofReduceBool`), गैर-रचनात्मक चिरसम्मत विकल्प (`Classical.choice`), रिक्त पूर्वशर्तों (`false -> P`), या किसी एकल प्रमाण-जाँच कर्नेल में मौजूद कार्यान्वयन बग पर निर्भर हो जाता है।

यह शोधपत्र दोनों विश्वास अंतरालों को एक साथ पाटने के लिए `waiOS` (`waiOS-H27` और `waiOS-H28`, जिन्हें **`Horizon H65` (`@ db58d86` / `0166305` पर `waiOS-H65`)** तक विस्तारित किया गया है), `lut-adapt` (`v4.0 @ ac0346b`), Universal Coding Basis (**`UCB v1.2.0 @ 478b769`, `17` क्रेट्स, `100.0%` नामित-नोड प्रक्षेपण पर `286` मापित Tree-sitter व्याकरण**, जिसमें `ucb-cospan v1.1.0 @ a443296`, `ucb-fabric v1.2.0 @ 478b769`, और `ucb-hourglass v1.0.0 @ ca77ed8` समाहित हैं), और Reality Code Engine (`RCE`) के पार विकसित सत्यापन स्थापत्य प्रस्तुत करता है। प्रथम, `#![no_std]` `#![forbid(unsafe_code)]` उत्पादन Rust फलनों को Inria के `Charon` के माध्यम से `rustc` Mid-Level Intermediate Representation (`MIR`) से सीधे Low-Level Borrow Calculus (`LLBC`) में लोअर किया जाता है और `Aeneas -backend lean` द्वारा शुद्ध मोनैडिक `Lean 4` परिभाषाओं (`WaiosRingsVerify_Aeneas.lean`, Secure Hash Algorithm `256` (`SHA-256`) डाइजेस्ट `ee3c1d522d467b16ce8bd1666fafe411b2fb7f24d7075870010641038f7665c2`) में अनूदित किया जाता है जिनमें सभी `7` निष्कर्षित मूल फलनों के पार **`0` बाह्य `axiom` घोषणाएँ** हैं, और इसे **`ucb-hourglass v1.0.0` (`@ ca77ed8`)** तथा **`ucb-fabric v1.2.0` (`@ 478b769`)** में **`6 / 6` `#![no_std]` `LLBC`/`Form` शून्य-स्वयंसिद्ध निष्कर्षित `Lean 4.36.0` कर्नेलों** जमा **कर्नेल-सत्यापित शून्य-स्वयंसिद्ध विकल्प-मुक्त `Lean 4.36.0` `OpenIE.BasisOptimality` न्यूनतम विवरण लंबाई (`MDL`) `17,920`-बिट इष्टतमता के `6 / 6` प्रमेयों** (`0` `axiom`, `0` `sorry`, `0` सदिश विसंगतियाँ; [`/data/basis-optimality.lean`](/data/basis-optimality.lean) में यह सिद्ध करते हुए कि सभी `64` परमाणुओं के पार शून्येतर लीव-वन-आउट अवशेष के साथ `mdl_n64_equals_17920` कड़ाई से $N \in \{65..68\}$ को परास्त करता है, तथा [`/data/basis-optimality-kani.rs`](/data/basis-optimality-kani.rs) में `Kani` C Bounded Model Checker (`CBMC`) `#[kani::proof]` हार्नेसों के साथ युग्मित, `R-PROOF-EXPORT`) द्वारा पूरित किया गया है जो एक **`4,352`-बिट (`[u64; 68]`) Kulisch सटीक Institute of Electrical and Electronics Engineers (`IEEE`) `754` `binary64` सुपरएक्यूम्यूलेटर**, `5`वें संप्रभु WebGPU Shading Language (`WGSL`) कंप्यूट लक्ष्य (`80 / 80` सदिश), `11`-अनुदेश-समुच्चय-स्थापत्य (`ISA`) `{32b, 64b} ×` न्यूनतम-सार्थक-बाइट (`LSB`) और अधिकतम-सार्थक-बाइट (`MSB`) फ़ॉरेन-फ़ंक्शन-इंटरफ़ेस (`FFI`) क्षमता झिल्लियों (`T6-FfiSliceCap`), `48`-कट `0`-टॉर्न-कमिट Single-Level Store (`SLS`) क्रैश परमाण्विकता, तथा `400 / 400` `cleanroom/spec v1` फ़्लोट समता के साथ मिलकर Cleanroom के निचले-कमर निष्कर्षण अंतराल को बंद करते हैं। द्वितीय, प्रत्येक गणितीय सुरक्षा सीमा को एक **रचनात्मक विकल्प-मुक्त अनुशासन** (`0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`, `0` `ofReduceBool`) के अधीन लागू किया जाता है और हार्डवेयर सीमा से एक चरण आगे **एक स्पष्ट रचनात्मक विफलता/सघनता साक्षी के साथ युग्मित** किया जाता है (`16,777,217` `binary32` राउंड-टू-नियरेस्ट-ईवन पूर्णांकन साक्षी; `±1,890,071,541` अतिरेक-अवशेष Hamming-दूरी पतन $d_H = 2$; और `9`-टैप `-145,161 < -131,072` Xilinx डिजिटल-सिग्नल-प्रोसेसर स्लाइस (`DSP48E2`) द्वि-लेन क्रॉसटॉक ओवरफ़्लो साक्षी), जिससे रिक्त विनिर्देश असंभव हो जाते हैं। तृतीय, संकलित प्रमाण वातावरणों (`waiOS-H27` में `58,649` घोषणाएँ, जो विस्तारित होकर **`189` `WaiosProofs` विकल्प-मुक्त `Lean 4.36.0` प्रमेयों**—जिनमें **`Horizon H65`** (`43` सुरक्षा डोमेन, `28` शून्य-लेखन निष्क्रिय द्वार) तक **`115` Quad-Stack `seL4` प्रमेय**, **`20` Liquid Silicon चरण 9 (Phase 9) विकल्प-मुक्त प्रमेय** (`70 / 70` `lake build` कार्य, जो `1.78 s` में **`6 / 6` `Kani 0.68.0` (`CBMC 6.11.0`) प्रतीकात्मक Rust `MIR` हार्नेसों**, `17.4 ms` में $2^{64}$ में से `1` छिपी शाखा का खंडन करने वाली सर्वांगीण **$2^{64}$-अवस्था `.wasm` Quantifier-Free Bit-Vectors (`QF_BV`) तुल्यता**, और `46,918`-`MOSFET` `SkyWater 130nm` पोस्ट-लेआउट `GDSII + OpenRCX SPEF` `ngspice 47` साइन-ऑफ़ के साथ युग्मित हैं), और `54` रिंग/अटेंशन/एजेंसी/प्लेटफ़ॉर्म प्रमेय शामिल हैं—जमा **`12` `UCB v1.2.0` शून्य-स्वयंसिद्ध `Lean 4.36.0` कर्नेलों व `MDL` प्रमेयों** और **`226` `lut-adapt` प्रमेयों** के साथ-साथ `5,393` `RCE` निर्यातित प्रमेय स्थिरांकों तक पहुँचती हैं) को पृथक्कृत सैंडबॉक्सों के भीतर **छह विशिष्ट प्रमाण चेकर्स** (`Lean v4.36.0` पैरानॉइड कर्नेल, `lean4lean`, `nanoda`, `con-leche --verified`, `con-ron --verified`, और `Lean v4.36.0` डिफ़ॉल्ट कर्नेल) के पार स्वतंत्र रूप से रीप्ले किया जाता है। वास्तविक `ornith-1.0-9B` Layer-0 भार स्लाइसों पर `JouleBit-LUT6` `6`-स्तंभ शून्य-गुणन स्लैब्स (`Theorem 19`) पर लागू करने पर, निष्कर्षित-और-सिद्ध कर्नेल बिटस्लाइस्ड आधार-रेखाओं पर `2.05×-2.47×` गति-वृद्धि और `0`-बिट अंतर-होस्ट विचलन (`256`-बिट क्रिप्टोग्राफ़िक हैश (`BLAKE3`) डाइजेस्ट `7af8ecc1...b4ce`) पर सघन Brain Floating Point 16 (`BF16`) की तुलना में **`3.55×-4.37×` कम `Linux` Running Average Power Limit (`RAPL`) `reported_j`** प्राप्त करते हैं।

**सरल शब्दों में**

1. जब कोई परियोजना "गणितीय प्रमाणों" का दावा करती है, तब भी व्यवहार में अक्सर दो गलतियाँ होती हैं: मनुष्य एक सरलीकृत गणितीय रूपरेखा के बारे में प्रमेय सिद्ध करते हैं जो उत्पादन में चल रहे वास्तविक `Rust` या `C` कोड से मेल नहीं खाती (विशेषकर पूर्णांक ओवरफ़्लो और ऋणात्मक शेषफलों के मामले में), या फिर कोई प्रमाण चुपचाप बिना सिद्ध की गई मान्यताओं, रिक्त "यदि-असंभव-तो-कुछ-भी" नियमों, अथवा किसी एकल प्रमाण चेकर में मौजूद बग का सहारा ले लेता है।
2. हम वास्तविक `#![no_std]` Rust कंपाइलर मध्यवर्ती कोड (`MIR`) को `Charon` और `Aeneas` के माध्यम से **शून्य असत्यापित स्वयंसिद्धों** के साथ स्वचालित रूप से `Lean 4` में अनूदित करके हस्त-प्रतिलेखन विचलन को समाप्त करते हैं, और प्रत्येक सकारात्मक हार्डवेयर सुरक्षा प्रमाण को एक ठोस प्रतिउदाहरण के साथ युग्मित करके रिक्त प्रमेयों को रोकते हैं जो ठीक वह संख्या (`16,777,217`, `1,890,071,541`, या टैप `9`) दिखाता है जहाँ हार्डवेयर सीमा वास्तव में टूटती है।
3. अंत में, प्रत्येक संकलित प्रमाण (`58,649` घोषणाएँ) की जाँच विभिन्न भाषाओं (`Lean C++`, `Lean-in-Lean`, `Rust`, और न्यूनतम सत्यापकों) में लिखे गए **छह अलग-अलग प्रमाण कर्नेलों** द्वारा स्वतंत्र रूप से की जाती है ताकि किसी एकल चेकर का बग बचकर न निकल सके, जो वास्तविक `9B`-पैरामीटर न्यूरल परतों को आधार प्रदान करता है और `Apple`, Advanced Micro Devices (`AMD`), तथा `NVIDIA` (`Blackwell`) होस्टों के पार `0`-बिट विचलन के साथ `Zen 5` `RAPL` चिप ऊर्जा में `3.55×-4.37×` की कटौती करता है।

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## शब्दावली और साक्ष्य लेबल

<ul id="terms">
<li>MIR, LLBC, AST, IR, SSA, SMT, VC, FFI, CLI, CI, TCB, LoC: Mid-Level Intermediate Representation (`rustc`), Low-Level Borrow Calculus (`Charon`), अमूर्त सिंटैक्स वृक्ष (abstract syntax tree), मध्यवर्ती निरूपण, स्थैतिक एकल समनुदेशन (static single assignment), सैटिसफ़ायबिलिटी मॉड्यूलो थ्योरीज़, सत्यापन शर्त, फ़ॉरेन फ़ंक्शन इंटरफ़ेस, कमांड-लाइन इंटरफ़ेस, निरंतर एकीकरण, विश्वसनीय कंप्यूटिंग आधार, और कोड की पंक्तियाँ</li>
<li>HOL, RNE, ULP, CRT, RRNS, RNS, DSP, DSP48E2, SIMD, FWHT, FWHT8, KV, DC, MP, JpCT: उच्च-कोटि तर्क (`Isabelle/HOL`), राउंड-टू-नियरेस्ट-ईवन, अंतिम स्थान की इकाई, चीनी शेषफल प्रमेय (Chinese Remainder Theorem), अतिरेक अवशेष संख्या प्रणाली, अवशेष संख्या प्रणाली, डिजिटल सिग्नल प्रोसेसर, Xilinx UltraScale+ $27 \times 18 \to 45$-बिट गुणक-संचायक स्लाइस (`DSP48E2`), सिंगल इंस्ट्रक्शन मल्टीपल डेटा, द्रुत Walsh-Hadamard रूपांतरण (`8`-बिंदु `FWHT8`), की-वैल्यू अटेंशन कैश, दिष्ट-धारा शून्य-आवृत्ति घटक (या शंट संदर्भ में दिष्ट धारा रेल), Marchenko-Pastur यादृच्छिक-मैट्रिक्स रैंक तल, और प्रति प्रमाणित संक्रमण जूल (`JpCT`)</li>
<li>CPU, GPU, FPGA, ISA, BF16, FP32, INT8, BPW, LUT, LUT6, QKV, MLP, dB: केंद्रीय प्रसंस्करण इकाई, ग्राफ़िक्स प्रसंस्करण इकाई, फ़ील्ड-प्रोग्रामेबल गेट ऐरे, अनुदेश समुच्चय स्थापत्य, Brain Floating Point 16, 32-बिट बाइनरी फ़्लोटिंग पॉइंट, 8-बिट चिह्नित पूर्णांक, प्रति भार बिट्स, लुकअप तालिका (`JouleBit-LUT6`), क्वेरी-की-वैल्यू अटेंशन प्रक्षेपण, बहु-स्तरीय परसेप्ट्रॉन, और डेसिबल सिग्नल-टू-डिस्टॉर्शन अनुपात</li>
<li>WAIOS, JOUARENA, RCE, SHA, BLAKE3, XNU, AMU, RAPL, TI, INA238, INA3221, LCF, SAT, CEGIS, CVC5, TLS, KEM, OS, SNR, WGSL, SI, WIT, WCET, ISO, TS, EU, ELF64, LSP, EXT: Hardware-Invariant Operating Substrate (`waiOS` और इसका `JOUARENA` क्षमता अखाड़ा), Reality Code Engine, Secure Hash Algorithm (`SHA-256`), `BLAKE3` 256-बिट क्रिप्टोग्राफ़िक हैश, macOS हाइब्रिड कर्नेल (`XNU`), Apple Activity Monitor Unit ऊर्जा काउंटर, Running Average Power Limit ऑन-चिप ऊर्जा काउंटर, Texas Instruments (`INA238` और `INA3221` DC रेल-शंट मॉनिटर), Logic for Computable Functions प्रमाण-कर्नेल स्थापत्य, बूलियन संतुष्टि-योग्यता, प्रतिउदाहरण-निर्देशित आगमनात्मक संश्लेषण, Cooperating Validity Checker 5 (`CVC5`), Transport Layer Security, कुंजी-संपुटीकरण तंत्र (`ML-KEM`), ऑपरेटिंग सिस्टम, सिग्नल-टू-नॉइज़ अनुपात, WebGPU Shading Language, अंतर्राष्ट्रीय इकाई प्रणाली, WebAssembly Interface Types, निकृष्टतम-स्थिति निष्पादन समय (`1 kHz` `WCET` गियर द्वार), अंतर्राष्ट्रीय मानकीकरण संगठन तकनीकी विनिर्देश (`ISO/TS 15066`) तथा यूरोपीय संघ मशीनरी विनियमन (`EU 2023/1230`), 64-बिट Executable and Linkable Format (`ELF64`), Language Server Protocol (उप-`16 ms` संपादन-कालीन `LSP`), और निष्कर्षण व छह-कर्नेल अध्ययन खंडनकारी उपसर्ग (`EXT-F1` से `EXT-F5`)</li>
<li>AMD, NVIDIA, AGX, ARM64, RV64, KV260, QCM6490, QNN, HTP, OSPI0, AES, DWMAC4, TSN, QoS, DMA, BUF, ASIC, MOSFET, GDSII, SPEF, SPICE, KLU, SNN, HIL, LLM, HOL4, MIN, MAX, PASS, LoRA, RTL, PTP, PPS0, Q12, Q24, PD, VM, UCB, MDL, CBMC, QF, BV, AIG, CDCL, GAP, EXTRACT, GPUREAL, PARTITION, LSB, MSB, SLS, ZC1, GRP, IEEE, CAS, MCP, SDK, TPC, SF, OLTP, TPS, CDP, RW, ICFP, POPL, ITP, CAV, CPP: Advanced Micro Devices, NVIDIA त्वरित कंप्यूटिंग (`Jetson AGX`), 64-बिट Arm (`ARM64`), 64-बिट RISC-V (`RV64`), Xilinx `Kria KV260` FPGA किट, Qualcomm `QCM6490` एज SoC (`QNN` `HTP V68`), Octal Serial Peripheral Interface (`OSPI0`), Advanced Encryption Standard (`AES-128`), Synopsys DesignWare Ethernet 4 (`DWMAC4`), Time-Sensitive Networking (`QoS` द्वार विंडो), Direct Memory Access Buffer (`DMA-BUF`), अनुप्रयोग-विशिष्ट एकीकृत परिपथ, धातु-ऑक्साइड-अर्धचालक क्षेत्र-प्रभाव ट्रांजिस्टर, Graphic Data System II, Standard Parasitic Exchange Format (`OpenRCX SPEF`), Simulation Program with Integrated Circuit Emphasis (`ngspice 47` `KLU`), स्पाइकिंग न्यूरल नेटवर्क (`SynSense Xylo`), हार्डवेयर-इन-द-लूप, लार्ज लैंग्वेज मॉडल, Higher-Order Logic 4 प्रमेय सिद्धकर्ता (`HOL4`), न्यूनतम और अधिकतम चिह्नित पूर्णांक सीमाएँ (`I64::MIN`, `i64::MAX`), उत्तीर्ण कर्नेल निर्णय, Low-Rank Adaptation (`PlasticMillCoreOverlay`), रजिस्टर-ट्रांसफ़र स्तर (`Verilog-2005`), IEEE 1588-2008 Precision Time Protocol और पल्स-प्रति-सेकंड लक्ष्य-समय 0 (`PPS0`), फ़िक्स्ड-पॉइंट भिन्नात्मक परिशुद्धताएँ (`2^-12`, `2^-24`), `seL4` सुरक्षा डोमेन, Stage-2 आभासी मशीन, Universal Coding Basis (`UCB v1.2.0 @ 478b769`, `17` क्रेट्स, `286` Tree-sitter व्याकरण), न्यूनतम विवरण लंबाई (`17,920`-बिट `OpenIE.BasisOptimality`), C Bounded Model Checker (`Kani 0.68.0` / `CBMC 6.11.0`), Quantifier-Free Bit-Vectors (`QF_BV`), And-Inverter Graph (`AIG`), Conflict-Driven Clause Learning (`CDCL`), Cleanroom निचले-कमर अंतराल वर्ग (`EXTRACT`, `GPUREAL`, `FFI`, `PARTITION`), न्यूनतम/अधिकतम-सार्थक-बाइट एंडियननेस, Single-Level Store (`WAIOS-SLS-ZC1`), WebGPU एकसमान वर्कग्रुप नियम (`W-GRP-1..3`), Institute of Electrical and Electronics Engineers (`IEEE 754`), सामग्री-संबोधित भंडारण (`JouleDB v0.36.0` `35`-प्रारूप `CAS`), Model Context Protocol, सॉफ़्टवेयर विकास किट, Transaction Processing Performance Council (`TPC-H` `SF = 1.0` व `SF = 10.0`), ऑनलाइन लेनदेन प्रसंस्करण (`20.9k TPS`), Chrome DevTools Protocol (`398 / 398` `CDP`), पठन-लेखन अनुमति, International Conference on Functional Programming, Principles of Programming Languages, Interactive Theorem Proving, Computer Aided Verification, और Certified Programs and Proofs</li>
</ul>

इस अध्ययन का प्रत्येक मात्रात्मक आँकड़ा एक स्पष्ट स्रोत-ज्ञानमीमांसा लेबल धारण करता है, और प्रत्येक ऊर्जा पाठ्यांक लाम्बिक टेलीमेट्री वर्गों (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) को कड़ाई से अलग रखता है:

| लेबल | ज्ञानमीमांसीय दायरा |
|---|---|
| **प्रक्षेपण (Projection)** | घोषित कोडबेस या प्रमाण-लाइब्रेरी मान्यताओं पर आधारित भविष्य-उन्मुख स्केलिंग अनुमान |
| **Company-reported** | स्वतंत्र बाह्य ऑडिट के बिना घोषित तृतीय-पक्ष टूल विनिर्देश या विक्रेता हार्डवेयर रेटिंग |
| **Filed** | वैधानिक या मानक-निकाय विनिर्देश |
| **Literature / Reported** | बाह्य लेखकों (`ICFP`, `POPL`, `ITP`, `CAV`, `CPP`) द्वारा रिपोर्ट किया गया सहकर्मी-समीक्षित औपचारिक-पद्धति, कंपाइलर, या प्रमेय-सिद्ध परिणाम |
| **Measured** | पुनरुत्पादनीय Open Interface Engineering आर्टिफ़ैक्ट्स (`proofs/WaiosRingsVerify_Aeneas.lean`, `proofs/WaiosProofs/`, `results/h27_lean4_six_kernel_and_aeneas_proof.json`, `results/h28_real_9b_jpct_and_compiled_agency_benchmark.json`; `Signed Provenance · Self-Checked`) से प्राप्त निर्धारक घोषणा गिनती, क्रिप्टोग्राफ़िक फ़ाइल डाइजेस्ट, कर्नेल रीप्ले दीवार समय, या हार्डवेयर शक्ति पाठ्यांक, जो `measured_j` (NVIDIA Jetson AGX Thor पर `TI INA238`), `reported_j` (AMD Zen 5 पर `Linux RAPL` और Apple M3 Ultra पर `XNU AMU`), `est_j` (विश्लेषणात्मक मॉडल), और `unmetered` (`board_metered: false` के साथ `Lean 4.36.0` घोषणा/कर्नेल सत्यापन गिनतियाँ) को कड़ाई से अलग रखता है |

---

<div id="1-anatomy-of-the-two-residual-formal-verification-failure-modes" class="anchor-alias" aria-hidden="true"></div>

## 1. दो अवशिष्ट औपचारिक-सत्यापन विफलता विधाओं की संरचना

<div id="11-failure-mode-1--model-to-implementation-transcription-drift" class="anchor-alias" aria-hidden="true"></div>

### 1.1 विफलता विधा 1: मॉडल-से-कार्यान्वयन प्रतिलेखन विचलन

पारंपरिक औपचारिक-पद्धति कार्यप्रवाहों में, एक इंजीनियर `Rust` या `C` में एक निष्पादनीय प्रणाली ($P_{\text{exec}}$) लिखता है और अलग से हाथ से `Lean 4` या `Rocq` में एक विनिर्देश मॉडल ($M_{\text{ideal}}$) लिखकर $M_{\text{ideal}} \vdash \Phi$ सिद्ध करता है। जब भी मानव लेखक (या ऑटोफ़ॉर्मलाइज़ करने वाला कोई लैंग्वेज मॉडल [1]) `i32`/`i64`/`u8` मशीन शब्दों को अपरिबद्ध गणितीय पूर्णांकों $\mathbb{Z}$ में अमूर्त कर देता है या `Rust` के लघुकारी शेषफल (`%`, जो ऋणात्मक भाज्यों पर ऋणात्मक होता है!) के स्थान पर यूक्लिडीय मॉड्यूलो (`Int.emod`, जो सदैव ऋणेतर होता है) का अनुवाद कर देता है, तो `Lean` में $M_{\text{ideal}} \vdash \Phi$ तो सत्य बना रहता है जबकि $P_{\text{exec}}$ सिलिकॉन में चुपचाप पैनिक करता है, रैप करता है, या लेनों को भ्रष्ट कर देता है।

`DSP48E2` बॉरो-क्षतिपूर्ति द्वि-लेन चिह्नित `INT8` निष्कर्षण (`WaiosRingsVerify_Aeneas.lean` में `dsp48e2_pack_and_extract_dual_i8`) पर विचार करें: `Rust` में, जब भी `p48 + 131072 < 0` होता है तो `shifted % 262144_i64` एक *ऋणात्मक* शेषफल `r0 < 0` देता है, जिसके लिए `131072` घटाने से पहले एक स्पष्ट शाखा `if r0 < 0 { r0 + 262144 } else { r0 }` की आवश्यकता होती है। `Nat` या यूक्लिडीय `Int.emod` का उपयोग करने वाला हस्त-लिखित `Lean` मॉडल उस शाखा को पूरी तरह मिटा देता है, जिससे `Rust` की ठीक वे ही बग-प्रवण पंक्तियाँ असत्यापित छूट जाती हैं।

<div id="12-failure-mode-2--single-kernel-bugs-compiler-trusting-reflection-and-vacuous-specs" class="anchor-alias" aria-hidden="true"></div>

### 1.2 विफलता विधा 2: एकल-कर्नेल बग, कंपाइलर-विश्वासी परावर्तन, और रिक्त विनिर्देश

यहाँ तक कि जब कोई `Lean 4` फ़ाइल शून्य दृश्यमान चेतावनियों के साथ संकलित होती है, तब भी चार सुदृढ़ता (soundness) जोखिम `lake build` के आश्वासन मूल्य को खोखला कर सकते हैं:

1. **असत्यापित `axiom` या `sorry` की तस्करी।** `axiom hardware_safe : ...` घोषित करने वाला या अधूरा `sorry` छोड़ने वाला कोई आयातित सहायक मॉड्यूल घोषणा वातावरण में `sorryAx` उत्पन्न करता है।
2. **कंपाइलर-विश्वासी `native_decide` (`Lean.ofReduceBool`)।** `by native_decide` का उपयोग `Lean` कोड को मूल `C`/मशीन कोड में संकलित करता है, तार्किक कर्नेल के बाहर उसे निष्पादित करता है, और एक विश्वास स्वयंसिद्ध (`Lean.ofReduceBool`) प्रविष्ट करता है जो यह दावा करता है कि असत्यापित कंपाइलर/CPU निष्पादन ने `true` लौटाया, जिससे प्रमाण `TCB` एक `~6k`-पंक्ति के तार्किक कर्नेल से फैलकर संपूर्ण `Lean` कंपाइलर, `C` टूलचेन, और होस्ट `OS` तक विस्तृत हो जाता है!
3. **रिक्त पूर्वशर्तें (`Spec` गेमिंग)।** जैसा कि Open Interface Engineering `Kit #8` ([`/papers/software-automation-pipelines/`](/papers/software-automation-pipelines/)) में मात्राबद्ध किया गया है, साझा-संदर्भ विनिर्देश लेखन तब `199 / 200` (`99.50%`) टूटे हुए म्यूटेंट्स को स्वीकार कर लेता है जब पूर्वशर्तें विरोधाभासी होती हैं या अभिकथन पुनरुक्तिपूर्ण (tautological) होते हैं [1]। अंकगणितीय हार्डवेयर प्रमाणों में, एक अत्यधिक संकीर्ण या विरोधाभासी परिकल्पना $H(x) \equiv \bot$ वास्तविक सीमा का परीक्षण किए बिना ही $\forall x, H(x) \to P(x)$ को तुच्छ रूप से सिद्ध करने योग्य बना देती है।
4. **एकल-चेकर कार्यान्वयन बग।** संवादात्मक प्रमेय सिद्धकर्ता जटिल `C++` या स्व-होस्टेड सॉफ़्टवेयर प्रणालियाँ हैं; यूनिवर्स बहुरूपता, `let`-प्रक्षेपण रिडक्शन, या भागफल स्वयंसिद्धों में ऐतिहासिक सुदृढ़ता बग निर्यातित घोषणा ग्राफ़ों को *स्वतंत्र* न्यूनतम प्रमाण चेकर्स के पार रीप्ले करने के लिए प्रेरित करते हैं [2, 3]।

<div id="13-four-testable-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.3 चार परीक्षणीय परिकल्पनाएँ (`H1` से `H4`)

हम आरोही क्रम में चार परिकल्पनाएँ सूत्रबद्ध करते हैं और उनका परीक्षण करते हैं:

- **`H1` (शून्य-स्वयंसिद्ध `Charon` + `Aeneas` फलनिक निष्कर्षण परिकल्पना):** `rustc` `MIR` $\to$ `Charon` `LLBC` $\to$ `Aeneas -backend lean` के माध्यम से `#![no_std]` `#![forbid(unsafe_code)]` Rust क्रेट्स को संकलित करने से **`0` बाह्य `axiom` घोषणाओं** के साथ `Lean 4` में शुद्ध मोनैडिक `Result` फलन उत्पन्न होते हैं, जो सटीक Rust `Std.I32`/`Std.I64`/`Std.U32`/`Std.U8` ओवरफ़्लो जाँचों और लघुकारी-मॉड्यूलो शाखाओं को सुरक्षित रखते हैं।
- **`H2` (विकल्प-मुक्त रचनात्मक प्रमाण अनुशासन परिकल्पना):** `WaiosProofs` में सभी अंकगणितीय, त्रुटि-सुधारक, हार्डवेयर-पैकिंग, अटेंशन-टाइलीकरण, और लुकअप-तालिका प्रमेयों को **`0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`, और `0` `ofReduceBool` (`native_decide`)** के साथ `Lean 4.36.0` में रचनात्मक रूप से सिद्ध किया जा सकता है।
- **`H3` (युग्मित सघनता और ओवरफ़्लो साक्षी गैर-रिक्तता परिकल्पना):** प्रत्येक सकारात्मक सुरक्षा सीमा ($K \le K_{\max} \implies \text{Safe}$) को $K_{\max} + 1$ पर एक रचनात्मक साक्षी ($K_{\max} + 1 \implies \neg\text{Safe}$) के साथ युग्मित करना विनिर्देश की गैर-रिक्तता और हार्डवेयर पैरामीटर की इष्टतमता (सघनता) दोनों को गणितीय रूप से सिद्ध करता है।
- **`H4` (छह-कर्नेल स्वतंत्र रीप्ले और `JouleBit-LUT6` भौतिक प्रतिफल परिकल्पना):** संकलित `58,649`-घोषणा वातावरण को **छह स्वतंत्र प्रमाण चेकर्स** के पार रीप्ले करने से `< 4 मिनट` में `6 / 6` सर्वसम्मत स्वीकृति प्राप्त होती है, जबकि निष्कर्षित-और-सिद्ध `JouleBit-LUT6` `6`-स्तंभ शून्य-गुणन स्लैब `0`-बिट अंतर-होस्ट विचलन पर वास्तविक `ornith-1.0-9B` Layer-0 `RAPL` `reported_j` में `3.55×-4.37×` की कटौती करता है।

![सिरे-से-सिरे सत्यापन पाइपलाइन आरेख। शीर्ष लेन: rustc द्वारा MIR में संकलित, Inria Charon द्वारा LLBC में लोअर किया गया, और Aeneas -backend lean द्वारा WaiosRingsVerify_Aeneas.lean (SHA-256 ee3c1d522d..., 0 बाह्य स्वयंसिद्ध, सटीक Std.I64/U32/U8 जाँचित अंकगणित) में अनूदित उत्पादन #![no_std] #![forbid(unsafe_code)] Rust स्रोत (7 मूल waios_rings_verify फलन)। मध्य लेन: पाँच विकल्प-मुक्त Lean 4.36.0 प्रमाण मॉड्यूल (H27 में 20 प्रमेय जो 144 waiOS, 218 lut-adapt, और 5,393 RCE घोषणाओं तक विस्तारित होते हैं; 0 sorry, 0 Classical.choice, 0 Quot.sound, 0 ofReduceBool)। निचली लेन: h27_lean4_six_kernel_and_aeneas_proof.json को सील करते हुए सभी 6 प्रमाण कर्नेलों (Lean 4.36.0 पैरानॉइड, lean4lean, nanoda, con-leche --verified, con-ron --verified, और Lean डिफ़ॉल्ट) के पार पृथक्कृत सैंडबॉक्सों के भीतर सभी 58,649 घोषणाओं का स्वतंत्र रीप्ले।](/figures/rust-to-lean-six-kernel-extraction/charon-aeneas-pipeline.svg)

*चित्र 1. विकल्प-मुक्त `Lean 4.36.0` प्रमाणों और `6`-कर्नेल स्वतंत्र घोषणा रीप्ले (`58,649` घोषणाएँ, `0` `sorry`, `0` `ofReduceBool`) के साथ युग्मित शून्य-स्वयंसिद्ध `rustc MIR -> Charon LLBC -> Aeneas` फलनिक निष्कर्षण पाइपलाइन। एक [PNG प्रति](/figures/rust-to-lean-six-kernel-extraction/charon-aeneas-pipeline.png) उपलब्ध कराई गई है।*

---

<div id="2-survey-of-rust-formal-verification-lineages-and-zero-axiom-charonaeneas-extraction" class="anchor-alias" aria-hidden="true"></div>

## 2. Rust औपचारिक-सत्यापन परंपराओं का सर्वेक्षण और शून्य-स्वयंसिद्ध `Charon`/`Aeneas` निष्कर्षण

<div id="21-comparing-rust-verification-approaches-verus-kani-creusot-hacspec-aeneas" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Rust सत्यापन दृष्टिकोणों की तुलना (`Verus`, `Kani`, `Creusot`, `hacspec`, `Aeneas`)

पिछले पाँच वर्षों में, पाँच प्रमुख टूलचेनों ने सुरक्षित Rust के औपचारिक सत्यापन पर काम किया है (`Literature / Reported`):

| Rust सत्यापन परंपरा | मूल तंत्र और बैकएंड सॉल्वर/प्रूवर | शक्ति | आधारभूत `6`-कर्नेल अंकगणितीय प्रमाणों हेतु सीमा |
|---|---|---|---|
| **परिबद्ध मॉडल जाँच**: `Kani` (`CBMC`) [4] | परिबद्ध लूप अनवाइंडिंग के साथ `MIR` को बिटवेक्टर `SAT`/`SMT` सूत्रों में अनूदित करता है | परिबद्ध इनपुटों पर शून्य-एनोटेशन बिट-सटीक पैनिक/ओवरफ़्लो खोज | परिबद्ध अनवाइंडिंग; `6` `Lean` कर्नेलों के पार रीप्ले करने योग्य कोई आधारभूत प्रमाण-सहायक पद उत्पन्न नहीं करता |
| **`SMT`-समर्थित निगमनात्मक Rust**: `Verus` [5], `Prusti`, `Creusot` (`Why3`) [6] | Rust के भीतर घोस्ट एनोटेशनों को `Z3` / `CVC5` `SMT` सत्यापन शर्तों में लोअर किया जाता है | सिस्टम्स अपरिवर्तनीयताओं (`Verus` OS/स्टोरेज प्रमाण) पर उच्च डेवलपर गति | जब तक किसी `LCF`/टाइप-थ्योरी कर्नेल के भीतर `SMT` प्रमाणों का पुनर्निर्माण न किया जाए, तब तक `SMT` सॉल्वर (`~300k+` `LoC` `C++`) पर भरोसा करता है |
| **उपसमुच्चय ट्रांसपाइलर**: `hacspec` / `hax` [7] | एक प्रतिबंधित क्रिप्टोग्राफ़िक Rust उपसमुच्चय को `F*`, `Rocq`, `ProVerif`, या `Lean` में अनूदित करता है | `TLS` / `ML-KEM` (`libcrux`) क्रिप्टोग्राफ़िक प्रिमिटिव्स पर युद्ध-परीक्षित | सामान्य बॉरो-लौटाने वाले परिवर्तनीय संदर्भों के लिए पूर्ण बॉरो-कैलकुलस फलनीकरण आवश्यक है |
| **बॉरो-कैलकुलस फलनिक निष्कर्षण**: Inria **`Charon` + `Aeneas`** (Ho & Protzenko [8]) | `Charon` पूर्ण `rustc` `MIR` को `LLBC` में निष्कर्षित करता है; `Aeneas` प्रतीकात्मक पश्चगामी फलनों के माध्यम से बॉरो जीवनकालों को **शुद्ध `Lean 4` / `HOL4` / `F*` फलनों** में अनूदित करता है | **असंशोधित सुरक्षित Rust** (`#![no_std]`) पर कार्य करता है, शुद्ध मोनैडिक `Lean 4` में प्रत्येक स्थिर-चौड़ाई `CheckedAdd`/`CheckedMul`/`Rem` को सुरक्षित रखता है | आदर्श फ़िट: उत्सर्जित `Lean 4` परिभाषाएँ `0` `SMT` विश्वास धारण करती हैं और सीधे `6` स्वतंत्र `Lean` कर्नेलों के भीतर रीप्ले होती हैं! |

<div id="22-all-seven-zero-axiom-extracted-rust-functions-waiosringsverify_aeneaslean-h1" class="anchor-alias" aria-hidden="true"></div>

### 2.2 सभी सात शून्य-स्वयंसिद्ध निष्कर्षित Rust फलन (`WaiosRingsVerify_Aeneas.lean`, `H1`)

`Charon` (`MIR -> LLBC`) और `Aeneas -backend lean` के माध्यम से `crates/waios-rings-verify/src/lib.rs` (`#![no_std]`, `#![forbid(unsafe_code)]`) को संकलित करने पर `proofs/WaiosRingsVerify_Aeneas.lean` (`189` पंक्तियाँ, `SHA-256: ee3c1d522d467b16ce8bd1666fafe411b2fb7f24d7075870010641038f7665c2`, **`0` बाह्य `axiom` घोषणाएँ**, `Measured`) उत्पन्न हुआ:

| `waios_rings_verify` में निष्कर्षित `Lean 4` परिभाषा | सटीक `Aeneas` मोनैडिक हस्ताक्षर (`Std` मशीन पूर्णांक) | `Lean 4` में निष्ठापूर्वक सुरक्षित रखे गए मशीन-स्तरीय Rust व्यवहार |
|---|---|---|
| `1 · kulisch_safe_tile_bound_ok` | `Std.U32 → Result Bool` | जाँचित `k * 16129#u32` (`u32` ओवरफ़्लो ट्रैप) और `< 16777216#u32` (`2^24` सिग्निफ़िकैंड द्वार) |
| `2 · dsp48e2_pack_and_extract_dual_i8` | `Std.I32 → Std.I32 → Std.I32 → Result (Std.I32 × Std.I32)` | `I32 -> I64` कास्ट, `* 262144#i64`, `+ 131072#i64` बॉरो बायस, **लघुकारी `% 262144#i64` ऋणात्मक-शेषफल शाखा (`if r0 < 0#i64`)**, `/ 262144#i64`, और `I64 -> I32` संकीर्णकारी कास्ट |
| `3 · rrns_encode_6` | `Std.U32 → Result (Std.U8 × Std.U8 × Std.U8 × Std.U8 × Std.U8 × Std.U8)` | छह जाँचित मॉड्यूलो रिडक्शन (`% 251, 253, 255, 256, 241, 247`) और `U32 -> U8` संकीर्णकारी `UScalar.cast` जाँचें |
| `4 · rrns_hamming_dist_6` | `(6 × Std.U8) → (6 × Std.U8) → Result Std.U8` | छह बाइट-समता शाखाएँ तथा पाँच क्रमिक जाँचित `Std.U8` जोड़ (`d0 + d1 + ... + d5`) |
| `5 · fwht2_butterfly_pair` | `Std.I32 → Std.I32 → Result (Std.I32 × Std.I32)` | `a + b` और `a - b` पर `i32` चिह्नित जोड़/घटाव ओवरफ़्लो को रोकने वाली स्पष्ट `[-1_000_000, +1_000_000]` रक्षक सीमाएँ |
| `6 · antisym40_mirror_code` | `Std.U8 → Std.U8 → Std.U8 → Std.U8 → Result (Std.U8 × Std.U8)` | आधार-3 ट्रिट विधिमान्यकरण (`u_i < 3#u8`), `u0 + 3*u1 + 9*u2 + 27*u3` जाँचित `U8` मूल्यांकन, और प्रतिसममित दर्पण `80#u8 - c` |
| `7 · waios_authority_gate_seal` | `Std.U64 → Std.U64 → Bool → Result Bool` | सटीक `64`-बिट डाइजेस्ट समता (`candidate_digest = ref_digest`) से द्वार-नियंत्रित संयोजक हस्ताक्षर प्रवेश |

<div id="23-concrete-mir---llbc---lean-4-inspection-waiosringsverify_aeneaslean" class="anchor-alias" aria-hidden="true"></div>

### 2.3 ठोस `MIR -> LLBC -> Lean 4` निरीक्षण (`WaiosRingsVerify_Aeneas.lean`)

यथाशब्द `Aeneas`-जनित `Lean 4` कोड (`WaiosRingsVerify_Aeneas.lean`, पंक्तियाँ `35-68` और `153-176`) का निरीक्षण यह स्पष्ट करता है कि स्वचालित फलनिक निष्कर्षण उन कार्यान्वयन सूक्ष्मताओं को क्यों पकड़ लेता है जिन्हें हस्त-लिखित गणितीय मॉडल चूक जाते हैं:

```lean
/-- [waios_rings_verify::dsp48e2_pack_and_extract_dual_i8]: Source: 'src/lib.rs', lines 15:0-28:1 -/
def dsp48e2_pack_and_extract_dual_i8
  (w0 : Std.I32) (w1 : Std.I32) (x : Std.I32) : Result (Std.I32 × Std.I32) := do
  if w0 >= (-127)#i32 then
    if w0 <= 127#i32 then
      if w1 >= (-127)#i32 then
        if w1 <= 127#i32 then
          if x >= (-127)#i32 then
            if x <= 127#i32 then
              let i ← lift (IScalar.cast .I64 w0)
              let i1 ← i * 262144#i64
              let i2 ← lift (IScalar.cast .I64 w1)
              let a_packed ← i1 + i2
              let i3 ← lift (IScalar.cast .I64 x)
              let p48 ← a_packed * i3
              let shifted ← p48 + 131072#i64
              let r0 ← shifted % 262144#i64
              let rem_shifted ← if r0 < 0#i64 then r0 + 262144#i64 else ok r0
              let lane1 ← rem_shifted - 131072#i64
              let i4 ← shifted - rem_shifted
              let lane0 ← i4 / 262144#i64
              let i5 ← lift (IScalar.cast .I32 lane0)
              let i6 ← lift (IScalar.cast .I32 lane1)
              ok (i5, i6)
            else ok (0#i32, 0#i32) ...
```

`Result` के भीतर प्रत्येक मोनैडिक बाइंड (`←`) सिद्धकर्ता को `14` क्रमिक मशीन संक्रियाओं के पार **पैनिक/ओवरफ़्लो की अनुपस्थिति** स्थापित करने के लिए बाध्य करता है:
1. सभी छह `[-127, +127]` `Std.I32` इनपुट रक्षक शाखाओं को `i * 262144#i64` पर प्रभावी होना चाहिए ताकि न तो `a_packed` और न ही `p48 + 131072#i64` कभी भी `Std.I64` को रैप कर सके।
2. `shifted % 262144#i64`, `Rust` के लघुकारी चिह्नित शेषफल (`r0 ∈ (-262144, +262144)`) को सुरक्षित रखता है, और यह स्पष्ट रूप से सत्यापित करता है कि `if r0 < 0#i64 then r0 + 262144#i64 else ok r0` ठीक `[0, 262143]` के भीतर आता है तथा `(shifted - rem_shifted) / 262144#i64` बिना शून्य-से-विभाजन या `I64::MIN / -1` ट्रैप के पूर्णतः विभाजित होता है।
3. अंत में, `IScalar.cast .I32 lane0` और `IScalar.cast .I32 lane1` यह सत्यापित करते हैं कि `64`-बिट हार्डवेयर `DSP48E2` संचायकों से वापस `32`-बिट आउटपुट रजिस्टरों में संकीर्ण करते समय उच्च बिट्स कभी भी लघुकृत नहीं होते।

इसी प्रकार, `antisym40_mirror_code(u0, u1, u2, u3 : Std.U8)` (पंक्तियाँ `153-176`) में, `Aeneas` यह सत्यापित करता है कि जब भी $u_0, u_1, u_2, u_3 < 3\text{\#u8}$ होता है, तो `Std.U8` रेडिक्स-3 बहुपद $c = u_0 + 3u_1 + 9u_2 + 27u_3 \le 80$ कभी भी `255#u8` को ओवरफ़्लो नहीं करता और प्रतिसममित दर्पण घटाव `80#u8 - c` कभी भी अचिह्नित `0#u8` को अंडरफ़्लो नहीं करता, जो $3^4 = 81 = 2 \times 40 + 1$ का लाभ उठाता है ताकि चिह्न निषेध के माध्यम से `40` लुकअप प्रविष्टियाँ सभी `81` `4`-ट्रिट अवस्थाओं को कवर कर लें!

---

<a id="tightness"></a>

<div id="3-constructive-choice-free-proofs-and-paired-boundary-witnesses-h2--h3" class="anchor-alias" aria-hidden="true"></div>

## 3. रचनात्मक विकल्प-मुक्त प्रमाण और युग्मित सीमा साक्षी (`H2` और `H3`)

`WaiosProofs` के पाँच आधारभूत मॉड्यूलों (`waiOS-H27` में `20` मूल प्रमेय, जो `Horizon H65` (`waiOS-H65 @ db58d86 / 0166305`) तक `115` Quad-Stack `seL4` प्रमेयों, `70 / 70` `lake build` कार्यों + `6 / 6` `Kani 0.68.0` `CBMC 6.11.0` Rust `MIR` हार्नेसों के पार `20` Liquid Silicon चरण 9 विकल्प-मुक्त प्रमेयों, और `54` रिंग/अटेंशन/एजेंसी/प्लेटफ़ॉर्म प्रमेयों के पार विस्तारित होकर **`189` कुल `WaiosProofs` प्रमेयों** तक पहुँचते हैं, जमा `6` `ucb-hourglass v1.0.0` शून्य-स्वयंसिद्ध `LLBC`/`Form` निष्कर्षित कर्नेल और `6` `ucb-fabric v1.2.0` शून्य-स्वयंसिद्ध `OpenIE.BasisOptimality` `17,920`-बिट `MDL` प्रमेय) के पार, प्रत्येक सुरक्षा अपरिवर्तनीयता को `Classical.choice`, `Quot.sound`, `sorry`, या `ofReduceBool` के बिना सिद्ध किया गया है, और एक स्पष्ट रचनात्मक सीमा साक्षी के साथ युग्मित किया गया है जो यह प्रदर्शित करता है कि हार्डवेयर सीमा में **`+1` इकाई** की ढील देने से वास्तविक गणितीय विफलता उत्पन्न होती है:

![तीन-पंक्ति युग्मित रचनात्मक सघनता आरेख। पंक्ति 1 (KulischExactFloat.lean): सुरक्षित क्षेत्र K_tile <= 512, |sum w_k x_k| <= 8,258,048 < 2^24 = 16,777,216 (ulp = 1, अनुक्रमिक, सिस्टोलिक वृक्ष, और क्रमचयित वर्कर्स के पार 0 पूर्णांकन त्रुटि) बनाए रखता है, जो RNE के अधीन 16,777,216 != 16,777,217 पर पूर्णांकित होने वाले सघनता साक्षी z = 16,777,217 = 2^24 + 1 के साथ युग्मित है। पंक्ति 2 (RrnsFaultHealing.lean): 6 मॉड्यूली {241, 247, 251, 253, 255, 256} के पार सुरक्षित क्षेत्र [-1,890,071,540, +1,890,071,540] न्यूनतम Hamming दूरी d_H >= 3 (100 प्रतिशत 1-चैनल कॉस्मिक-किरण उपचार) लागू करता है, जो d_H = 2 में ढहने वाले क्षितिज सीमा साक्षी x = +1,890,071,541 बनाम y = -1,890,071,540 के साथ युग्मित है। पंक्ति 3 (Dsp48e2DualSimd.lean): 27x18->45b DSP48E2 में पैक किए गए <= 8 INT8xINT8 टैप्स का सुरक्षित क्षेत्र |sub1| <= 129,032 < 131,072 = 2^17 (+2^17 बायस के माध्यम से 0 लेन क्रॉसटॉक) बनाए रखता है, जो sub1 = -145,161 < -131,072 को ओवरफ़्लो करने और ऊपरी lane0 को भ्रष्ट करने वाले 9-टैप चरम साक्षी (w1 = -127, x = 127) के साथ युग्मित है।](/figures/rust-to-lean-six-kernel-extraction/tightness-boundary-witnesses.svg)

*चित्र 2. `KulischExactFloat.lean`, `RrnsFaultHealing.lean`, और `Dsp48e2DualSimd.lean` के पार युग्मित रचनात्मक सुरक्षा प्रमेय और सटीक `+1`-चरणीय विफलता साक्षी, जो हार्डवेयर पैरामीटर की सघनता सिद्ध करते हुए रिक्त विनिर्देशों को समाप्त करते हैं। एक [PNG प्रति](/figures/rust-to-lean-six-kernel-extraction/tightness-boundary-witnesses.png) उपलब्ध कराई गई है।*

<div id="31-three-paired-hardware-safety--failure-boundary-derivations" class="anchor-alias" aria-hidden="true"></div>

### 3.1 तीन युग्मित हार्डवेयर सुरक्षा और विफलता-सीमा व्युत्पत्तियाँ

1. **मॉड्यूल 1 · `KulischExactFloat.lean` (`Theorems 1-4`, सिस्टोलिक `FP32` सिग्निफ़िकैंड ऊपरी सीमा):**
   - *सकारात्मक सुरक्षा प्रमेय:* सभी $w_k, x_k \in [-127, +127]$ और टाइल गहराई $K \le 512$ के लिए, $|w_k x_k| \le 16{,}129$ और $\left|\sum_{k=1}^{K} w_k x_k\right| \le 512 \times 16{,}129 = 8{,}258{,}048 < 2^{24} = 16{,}777{,}216$ होता है, जो `binary32RneGrid(acc) = acc` (अनुक्रमिक, सिस्टोलिक वृक्ष, और क्रमचयित वर्कर क्रमों के पार `0` पूर्णांकन त्रुटि) की गारंटी देता है।
   - *रचनात्मक सघनता साक्षी:* सप्तक $[2^{24}, 2^{25})$ में जहाँ `ulp = 2` है, $z = 2^{24} + 1 = 16{,}777{,}217$ पर `binary32RneGrid 16777217 = 16777216 != 16777217` होता है।

2. **मॉड्यूल 2 · `RrnsFaultHealing.lean` (`Theorems 5-8`, छह-चैनल कॉस्मिक-किरण दोष उपचार):**
   - *सकारात्मक सुरक्षा प्रमेय:* मॉड्यूली $\mathcal{M} = \{241, 247, 251, 253, 255, 256\}$ के ऊपर, सभी $\binom{6}{2} = 15$ युग्म $u, v \le 127$ के साथ स्पष्ट लघु `Nat` Bézout सहअभाज्यता प्रमाणपत्र $a u = b v + 1$ धारण करते हैं। चार सबसे छोटे मॉड्यूली $M_{\min,4} = 241 \times 247 \times 251 \times 253 = 3{,}780{,}143{,}081$ के पार रचनात्मक Gauss-Euclid विभाज्यता (`euclid_dvd_pos` / `euclid_dvd_neg`) को शृंखलाबद्ध करने से यह सिद्ध होता है कि $[-1{,}890{,}071{,}540,\; +1{,}890{,}071{,}540]$ ($|x - y| \le 3{,}780{,}143{,}080 < M_{\min,4}$) में सभी भिन्न $x \neq y$ के लिए अधिकतम `3` अवशेष ही मेल खा सकते हैं, अतः कोड Hamming दूरी $d_H(x, y) \ge 6 - 3 = 3$ को संतुष्ट करती है, जो असंयुक्त त्रिज्या-`1` एकल-दोष गोलों ($\lfloor(d_H - 1)/2\rfloor = 1$) की गारंटी देती है।
   - *रचनात्मक सघनता साक्षी:* **सममित क्षितिज से `+1` पूर्णांक आगे** $x = +1{,}890{,}071{,}541$ और $y = -1{,}890{,}071{,}540$ पर कदम रखने से $x - y = 3{,}780{,}143{,}081 = 241 \times 247 \times 251 \times 253$ प्राप्त होता है, जिससे चारों सबसे छोटे चैनल एक साथ टकरा जाते हैं और कोड दूरी ढहकर **`rrnsHamming6 x y = 2`** रह जाती है (`1`-दोष अद्वितीय डिकोडिंग समाप्त!)।

3. **मॉड्यूल 3 · `Dsp48e2DualSimd.lean` (`Theorems 9-12`, $27 \times 18$-बिट `FPGA` `DSP`s पर द्वि-`INT8` पैकिंग):**
   - *सकारात्मक सुरक्षा प्रमेय:* दो चिह्नित भारों $(w_0, w_1) \in [-127, 127]^2$ को `27`-बिट पोर्ट $A = w_0 \cdot 2^{18} + w_1$ में पैक करना और `18`-बिट पोर्ट पर साझा सक्रियण $x \in [-127, 127]$ से गुणा करना सटीक द्विरैखिकता का लाभ उठाता है:

$$
P_{48} = \sum_{t=1}^{T} (w_{0,t} \cdot 2^{18} + w_{1,t})\,x_t = \left(\sum_{t=1}^{T} w_{0,t} x_t\right) 2^{18} + \underbrace{\sum_{t=1}^{T} w_{1,t} x_t}_{\text{sub}_1}
$$

   $T = 8$ टैप्स के लिए, $|\text{sub}_1| \le 8 \times 16{,}129 = 129{,}032 < 2^{17} = 131{,}072$ होता है, इसलिए बॉरो-क्षतिपूर्ति निष्कर्षण $\operatorname{extractLane0}(P_{48}) = (P_{48} + 2^{17}) \div 2^{18}$ और $\operatorname{extractLane1}(P_{48}) = \operatorname{sext}_{18}(P_{48} \bmod 2^{18})$ **`0` क्रॉसटॉक** के साथ दोनों लेनों को पुनर्प्राप्त कर लेता है, जो `2×` थ्रूपुट पर `Kria KV260` के सभी `1,248` `DSP48E2` स्लाइसों को सक्रिय कर देता है।
   - *रचनात्मक सघनता साक्षी:* $w_{1,t} = -127, x_t = +127$ के साथ **`T = 9` टैप्स** पर, $\text{sub}_1 = -9 \times 16{,}129 = -145{,}161 < -131{,}072$ होता है, जो चिह्नित `18`-बिट निचली लेन को ओवरफ़्लो कर देता है और `extractLane0` को `-1` से भ्रष्ट कर देता है (`Theorem 12`, जो यह सिद्ध करता है कि `8` टैप्स सटीक भौतिक उपटाइल अधिकतम है!)।

4. **मॉड्यूल 4 और 5 · `FlashAttentionAndTraining.lean` (`Theorems 13-16`) और `LittleBit2AndCompiledAgency.lean` (`Theorems 17-20`):** `256`-बिट ऑनलाइन Base-2 FlashAttention टाइल-विलय साहचर्यता, `E8` `256 : 36 = 64 / 9 = 7.111×` `KV`-कैश पेजिंग संपीड़न, $\Sigma\Delta$ त्रुटि-प्रतिपुष्टि `DC` संरक्षण, `4`-वर्कर AllReduce अपरिवर्तनीयता, `FWHT8` डॉट-गुणनफल समदूरीकता (`0` रनटाइम गुणन संक्रियाएँ), कॉपी-हेड पतन (`8`) बनाम Hadamard लाम्बिकता (`0`), `JouleBit-LUT6` `6`-स्तंभ शून्य-गुणन स्लैब सटीकता (`0.119 BPW` तल), और `N >= 2` `JpCT` परिशोधन प्रभुत्व को सिद्ध करते हैं।

<div id="32-constructive-gausseuclid-proof-structure-without-classicalchoice-rrnsfaulthealinglean" class="anchor-alias" aria-hidden="true"></div>

### 3.2 `Classical.choice` के बिना रचनात्मक Gauss-Euclid प्रमाण संरचना (`RrnsFaultHealing.lean`)

`Mathlib` में मानक लाइब्रेरी के संख्या-सिद्धांत प्रमाण बार-बार अपने स्वयंसिद्ध फ़ुटप्रिंट में `Classical.choice` और `Quot.sound` को क्यों खींच लाते हैं? सामान्य रिंग स्थानीयकरण, भागफल-समूह तुल्याकारिताएँ ($\mathbb{Z}/m_1 m_2\mathbb{Z} \cong \mathbb{Z}/m_1\mathbb{Z} \times \mathbb{Z}/m_2\mathbb{Z}$), और महत्तम-समापवर्तक रैखिक संयोजनों का गैर-रचनात्मक अस्तित्व नियमित रूप से भागफल प्रकारों या चिरसम्मत निर्णायकता `by classical` का आह्वान करते हैं।

`WaiosProofs/RrnsFaultHealing.lean` और `Dsp48e2DualSimd.lean` में, हम स्पष्ट लघु धनात्मक `Nat` Bézout साक्षियों (`u, v <= 127`) की आपूर्ति करके और `Nat` तथा `Int` के ऊपर सीधे रचनात्मक विभाज्यता को शृंखलाबद्ध करके प्रत्येक भागफल और विकल्प स्वयंसिद्ध से बचते हैं:

```lean
/-- Constructive Gauss-Euclid lemma (`a * u = b * v + 1`, `a * x = b * y -> ∃ z, x = b * z`)
    proved with 0 Classical.choice, 0 Quot.sound, and 0 ofReduceBool. -/
theorem euclid_dvd_pos (a b x y u v : Nat)
    (h_bez : a * u = b * v + 1)
    (h_eq  : a * x = b * y) :
    ∃ z : Nat, x = b * z := by
  refine ⟨u * y - v * x, ?_⟩
  -- Explicit witness `z := u * y - v * x` computed directly from Bézout coefficients!
  ...

/-- Borrow-compensated DSP48E2 dual-lane extraction (`0` lane crosstalk on `[-131072, +131071]`). -/
def sext18 (r : Int) : Int :=
  if decide (r < 131072) then r else r - 262144

def extractLane0 (p48 : Int) : Int := (p48 + 131072) / 262144
def extractLane1 (p48 : Int) : Int := sext18 (p48 % 262144)

theorem dsp48e2_borrow_compensated_extractor_exact
    (sub0 sub1 : Int) (h_lo : -131072 ≤ sub1) (h_hi : sub1 < 131072) :
    let p48 := sub0 * 262144 + sub1
    extractLane0 p48 = sub0 ∧ extractLane1 p48 = sub1
```

`euclid_dvd_pos` में स्पष्ट साक्षी `z := u * y - v * x` का निर्माण करने के दो प्रत्यक्ष प्रतिफल हैं: (i) परिणामी प्रमाण पद चिरसम्मत स्वयंसिद्ध स्कीमाओं की आवश्यकता के बिना प्रत्येक स्वतंत्र बाह्य चेकर (`con-leche --verified`, `con-ron --verified`, `nanoda`, और `lean4lean`) में शुद्ध संरचनात्मक पुनरावर्तन के माध्यम से लघुकृत होता है, और (ii) प्रत्येक अस्तित्वपरक प्रमाण हार्डवेयर दोष पुनर्प्राप्ति के लिए एक निष्पादनीय $O(1)$ सिंड्रोम-डिकोडिंग एल्गोरिथ्म के रूप में भी दोहरा कार्य करता है!

<div id="33-summary-table-of-all-20-foundational-waios-h27-theorems-and-axiom-audits" class="anchor-alias" aria-hidden="true"></div>

### 3.3 सभी `20` आधारभूत `waiOS-H27` प्रमेयों और स्वयंसिद्ध ऑडिटों की सारांश तालिका

| प्रमाण मॉड्यूल (`WaiosProofs/`) | प्रमेय IDs | सिद्ध सकारात्मक सुरक्षा अपरिवर्तनीयता | युग्मित `+1`-चरणीय सघनता / सीमा साक्षी | विकल्प / `ofReduceBool` गिनती |
|---|---|---|---|---|
| `1 · KulischExactFloat.lean` | `1`-`4` | `INT8×INT8 ∈ [-16129, +16129]`; $K \le 512 \implies |\text{acc}| \le 8{,}258{,}048 < 2^{24}$; `seq = tree = perm` | $z = 16{,}777{,}217 = 2^{24}+1 \mapsto 16{,}777{,}216 \neq z$ (`RNE` हानि) | `0` विकल्प · `0` `ofReduceBool` |
| `2 · RrnsFaultHealing.lean` | `5`-`8` | `15` Bézout युग्म ($\le 127$); Gauss-Euclid `CRT`; $[-1{,}890{,}071{,}540, +1{,}890{,}071{,}540]$ पर $d_H \ge 3$ | $x = +1{,}890{,}071{,}541,\; y = -1{,}890{,}071{,}540 \implies d_H = 2$ | `0` विकल्प · `0` `ofReduceBool` |
| `3 · Dsp48e2DualSimd.lean` | `9`-`12` | $+2^{17}$ बॉरो निष्कर्षक; $27 \times 18 \to 45$b द्विरैखिकता; `8`-टैप $|\text{sub}_1| \le 129{,}032 < 2^{17}$ | `9`-टैप चरम $(w_1 = -127, x = 127) \implies -145{,}161 < -131{,}072$ | `0` विकल्प · `0` `ofReduceBool` |
| `4 · FlashAttentionAndTraining.lean` | `13`-`16` | `256`-बिट Base-2 ऑनलाइन FlashAttention विलय साहचर्यता; `E8` `64/9 = 7.111×` `KV`; $\Sigma\Delta$ `DC`; `4`-वर्कर AllReduce | `256`-बिट सटीक पुनः-स्केलिंग के बिना अविलयित नाइव ब्लॉक-मैक्स शिफ़्ट विचलन | `0` विकल्प · `0` `ofReduceBool` |
| `5 · LittleBit2AndCompiledAgency.lean` | `17`-`20` | `FWHT8` डॉट-गुणनफल समदूरीकता; Hadamard `0` बनाम कॉपी-हेड `8`; `JouleBit-LUT6` `6`-स्तंभ स्लैब; $N \ge 2$ `JpCT` जीत | `FWHT8` घूर्णन के बिना कॉपी-हेड रैंक पतन (`8` कलासंबद्ध स्पाइक) | `0` विकल्प · `0` `ofReduceBool` |

---

<div id="4-six-kernel-independent-proof-replay-and-real-ornith-10-9b-hardware-payoff-h4" class="anchor-alias" aria-hidden="true"></div>

## 4. छह-कर्नेल स्वतंत्र प्रमाण रीप्ले और वास्तविक `ornith-1.0-9B` हार्डवेयर प्रतिफल (`H4`)

<div id="41-six-kernel-verification-matrix-58649-declarations-in-2349-s" class="anchor-alias" aria-hidden="true"></div>

### 4.1 छह-कर्नेल सत्यापन मैट्रिक्स (`234.9 s` में `58,649` घोषणाएँ)

`WaiosProofs` + `WaiosRingsVerify_Aeneas` (`58,649` कुल कर्नेल घोषणाएँ) के संपूर्ण घोषणा वातावरण को निर्यात करना और पृथक्कृत सैंडबॉक्सों (`scripts/verify_waios_lean_and_aeneas.py`, `Measured` [9]) के भीतर प्रत्येक यूनिवर्स स्तर, आगमनात्मक नियम, और परिभाषात्मक रिडक्शन को रीप्ले करना:

| स्वतंत्र प्रमाण चेकर | कार्यान्वयन भाषा और परंपरा | लागू सत्यापन फ़्लैग और सुदृढ़ता जाँचें | सत्यापित घोषणाएँ (`waiOS-H27`) | निर्णय |
|---|---|---|---|---|
| **1 · `Lean v4.36.0` पैरानॉइड कर्नेल** | `C++` संदर्भ कर्नेल | `lake check --paranoid` (संपूर्ण वातावरण पुनः-टाइपजाँच) | `58,649` | **`PASS` (`0` `sorry`)** |
| **2 · `lean4lean`** (Carneiro [2]) | `Lean 4` स्व-औपचारिकीकृत कर्नेल | निर्यातित `.olean` ग्राफ़ की जाँच करने वाला स्वतंत्र टाइप-थ्योरी विनिर्देश | `58,649` | **`PASS` (`0` `sorry`)** |
| **3 · `nanoda`** [3] | स्वतंत्र `Rust` चेकर | `sorryAx` और `ofReduceBool` को स्पष्ट रूप से वर्जित करने वाला स्टैंडअलोन Rust पार्सर/रिड्यूसर | संपूर्ण ग्राफ़ | **`PASS` (`0` `sorryAx`)** |
| **4 · `con-leche --verified`** | न्यूनतम सत्यापित बाह्य चेकर | सख्त स्वयंसिद्ध श्वेतसूची (केवल `[]` या `[propext]`; `Classical.choice` चिह्नित) | `58,647` | **`PASS` (`0` विकल्प)** |
| **5 · `con-ron --verified`** | दूसरा स्वतंत्र न्यूनतम चेकर | प्रत्येक स्थिरांक की जाँच करने वाला असंयुक्त रिडक्शन/रूपांतरण इंजन | `58,647` | **`PASS` (`0` विकल्प)** |
| **6 · `Lean v4.36.0` डिफ़ॉल्ट कर्नेल** | `C++` नया स्वच्छ बिल्ड | क्लीन-रूम पुनर्निर्माण + `WaiosRingsVerify_Aeneas` `SHA-256` लॉक | `58,649` | **`PASS` (`234.9 s` कुल)** |

यही अभिन्न छह-कर्नेल अनुशासन व्यापक Open Interface Engineering प्रमाण संपदा के पार विस्तारित होता है: **`189` `WaiosProofs` विकल्प-मुक्त `Lean 4.36.0` प्रमेय**—जिनमें **`Horizon H65`** (`@ db58d86` / `0166305` पर `waiOS-H65`; [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) में `PD #35` `QCM6490` पर `3`-ग्राफ़ साझा `QnnContext` के भीतर `6` `QnnMem_register` हैंडलों के पार शून्य-प्रतिलिपि FastRPC `DMA-BUF` `4,096 B` (`2,182 µs` = `2.09×` तेज़) + `Adreno 643` उपसमूह मतपत्र, `PD #36` `Alif E7` `6`-युग `OSPI0 AES-128` + `10`-चरणीय `Arm Vela 5.2.0` + `Synopsys DWMAC4` हार्डवेयर `TSN` `QoS` विंडो, `14`-मार्गी त्रि-लाम्बिक `JOUARENA` `Slot Q` `0xC800` संवरक, तथा `28` शून्य-लेखन द्वारों के पार `43`-PD + `3`-VM `3.81 MiB` `128 µJ` संरक्षण सिद्ध करते हुए) तक **`115` Quad-Stack `seL4` प्रमेय**, जमा **`20` Liquid Silicon चरण 9 (Phase 9) विकल्प-मुक्त प्रमेय** (`70 / 70` `lake build` कार्य, `0` `sorry`, `0` `Classical.choice`; जो `1.78 s` में **`6 / 6` `Kani 0.68.0` (`CBMC 6.11.0`) प्रतीकात्मक Rust `MIR` हार्नेसों**, `17.4 ms` में `x = 734,921,107` का खंडन करने वाली सर्वांगीण **$2^{64}$-अवस्था `.wasm` `QF_BV` Miter `AIG` + `CDCL` `SAT` औपचारिक तुल्यता**, `5` सिलिकॉन विक्रेताओं के पार `2` समकालिक बाइज़ेंटाइन भ्रष्टाचारों का उपचार करने वाले `5`-में-से-`3` `resolve_bft_quorum_5`, `Bonsai-1.7B` `CEGIS` अंग्रेज़ी-से-`SLS` संकलन, और [`/papers/liquid-silicon/`](/papers/liquid-silicon/) में पूर्ण-चिप `46,918`-`MOSFET` पोस्ट-लेआउट `SkyWater 130nm` `GDSII + OpenRCX SPEF` `ngspice 47` `SPICE` साइन-ऑफ़ के साथ युग्मित हैं), तथा `54` रिंग/अटेंशन/एजेंसी/प्लेटफ़ॉर्म प्रमेय शामिल हैं—इसके साथ-साथ **`226` `lut-adapt v4.0` प्रमेय** (`@ ac0346b` [10]), **`5,393` `RCE` निर्यातित प्रमेय स्थिरांक** (Linux `bubblewrap` कंटेनरों के भीतर `1,264` स्रोत घोषणाएँ [1]), और **`Universal Coding Basis (UCB) v1.2.0` (`@ 478b769`, `17` क्रेट्स, `100.0%` नामित-नोड प्रक्षेपण पर `286` मापित Tree-sitter व्याकरण; `ucb-cospan v1.1.0 @ a443296`, `ucb-fabric v1.2.0 @ 478b769`, और `ucb-hourglass v1.0.0 @ ca77ed8` को समाहित करते हुए, [`/papers/universal-coding-basis/`](/papers/universal-coding-basis/))**, जो Cleanroom की `182`-पंक्ति `failure-classes.csv` में सभी **`4` खुले निचले-कमर `GAP` वर्गों** के साथ-साथ कोस्पैन अनुबंधों और `R1`–`R5` फ़ैब्रिक व भौतिक-AI तल को बंद करता है: (1) `EXTRACT` व `R-PROOF-EXPORT`: `6 / 6` `#![no_std]` `LLBC`/`Form` $\to$ `Lean 4.36.0` शून्य-स्वयंसिद्ध निष्कर्षित कर्नेल जमा **कर्नेल-सत्यापित शून्य-स्वयंसिद्ध विकल्प-मुक्त `Lean 4.36.0` `OpenIE.BasisOptimality` के `6 / 6` प्रमेय** ([`/data/basis-optimality.lean`](/data/basis-optimality.lean) में सभी `64` परमाणुओं के पार शून्येतर लीव-वन-आउट अवशेष के साथ `mdl_n64_equals_17920` द्वारा $N \in \{65..68\}$ पर सख्त विजय सिद्ध करते हुए), जिन्हें **`2 / 2` `Kani` `#[kani::proof]` हार्नेसों** ([`/data/basis-optimality-kani.rs`](/data/basis-optimality-kani.rs), `R-PROOF-EXPORT`) के साथ युग्मित किया गया है; (2) `GPUREAL`: एक `4,352`-बिट (`[u64; 68]`) Kulisch सटीक `IEEE 754` `binary64` सुपरएक्यूम्यूलेटर (`3` विचलित `f64` आउटपुटों के विरुद्ध `6` निरसन क्रमचयों के पार `1` बिट-अभिन्न आउटपुट `0.25`) जमा `5`वाँ संप्रभु `WebGPU WGSL` कंप्यूट लक्ष्य (`80 / 80` सदिश + `W-GRP-1..3`); (3) `FFI` व **`ucb-cospan v1.1.0`**: `11`-`ISA` `{32b, 64b} × {LSB, MSB}` विहित वायर समता + `T6-FfiSliceCap` झिल्ली + Mars Climate Orbiter `lbf·s -> N·s` तथा Ariane 5 ओवरफ़्लो को पकड़ने वाले `7`-आधार `SI` विमीय, मापक्रम व परास कोस्पैन, `Vest` `4/4` वायर संयोजक, `WIT` `4/4` रैखिक हैंडल, और `22` अवनत अवस्थाओं के पार `JouleContract v0.8.0`; और (4) `PARTITION` व **`ucb-fabric v1.2.0`**: `48`-कट `0`-टॉर्न-कमिट `Cinder` `WAIOS-SLS-ZC1` क्रैश परमाण्विकता + `seL4` निष्क्रिय शून्य-`RW` संरक्षण (`128 µJ`) + `R1`–`R5` फ़ैब्रिक व भौतिक-AI तल (`1 kHz` `WCET` गियर द्वार, `ISO/TS 15066` व `EU 2023/1230` रोबोटिक प्रकोष्ठ प्रमाणन, `4` `Jetson Thor` `TI INA3221 != TI INA238` रेल-शंट (`Rail-Shunt`) `measured_j` रसीदें: `9.17 nJ` `G0`, `59.84 µJ/act` `3`-`ISA` `ELF64` संकलन, `357.26 mJ/act` `RepoFormJepa`, और `360.99 mJ/act` `500 Hz` `HIL` प्रमाणन, साथ ही `Q16.16` `HierFormJepa` रीप्ले एयरलॉक और उप-`16 ms` संपादन-कालीन `LSP`), जिसे `400 / 400` `cleanroom/spec v1` `canon_json` फ़्लोट सदिशों, `JouleDB v0.36.0` (`35`-प्रारूप `CAS`, `DenseBranch` `1.52 s` `TPC-H SF = 10` / `479.1 ms SF = 1`, `20.9k TPS` `OLTP`, `116` `MCP` उपकरण), तथा `Commons Scholar v86` (`v0.60.0`, `13` `v0.60.0` `SDK`s, `398 / 398` `CDP`) के साथ युग्मित किया गया है।

<div id="42-empirical-payoff-of-theorem-19-joulebit-lut6-on-real-ornith-10-9b-slices-waios-h28" class="anchor-alias" aria-hidden="true"></div>

### 4.2 वास्तविक `ornith-1.0-9B` स्लाइसों पर `Theorem 19` (`JouleBit-LUT6`) का आनुभविक प्रतिफल (`waiOS-H28`)

यह सत्यापित करने के लिए कि शून्य-स्वयंसिद्ध निष्कर्षित और `6`-कर्नेल-जाँचित अंकगणित वास्तविक सिलिकॉन ऊर्जा बचत में परिणत होता है, और यह स्पष्ट रूप से रिपोर्ट करने के लिए कि चरम उप-बिट Walsh लघुकरण कहाँ यादृच्छिक-मैट्रिक्स सीमाओं से टकराता है, हमने **`Apple M3 Ultra` (`XNU AMU`), `AMD Zen 5` (`Linux RAPL`), और `NVIDIA Jetson Thor` (`TI INA238`)** के पार एक स्थानीयकृत मल्टी-हेड ऑपरेटर (`kurtosis = 211.41`) और चार वास्तविक `ornith-1.0-9B` Layer-0 भार प्रक्षेपणों (`256 × 1024`) पर `JouleBit-LUT6` `6`-स्तंभ शून्य-गुणन स्लैब (`compiled_agency.rs`) का मूल्यांकन किया (`Measured`, अभिन्न `BLAKE3 = 7af8ecc1fc587af67db1a575519cc8869f1b760ad4f5d5d7f102f2d42f62b4ce`):

| प्रक्षेपण (`256 × 1024`) | भार कर्टोसिस | `MultiRing` (`~2.2 BPW`) `SNR` | `LittleBit-2` Walsh (`0.476 BPW`) | `Zen 5` बिटस्लाइस्ड $\to$ `LUT6` विलंबता | `LUT6` गति-वृद्धि (`M3U` / `Zen5` / `Thor`) | `Zen 5` `RAPL` `reported_j` (`Dense BF16` $\to$ `LUT6`) |
|---|---|---|---|---|---|---|
| `canonical_localized_multihead` | `211.41` | `16.02 dB` (`4.251 BPW`) | **`49.34 dB`** (`+9.12 dB` Walsh) | `72.71` $\to$ **`29.38 µs`** | `2.33×` / **`2.47×`** / `2.23×` | `3,921` $\to$ **`897 µJ/op` (`4.37×` कटौती)** |
| `ornith_9b.in_proj_qkv` | `3.45` | **`10.11 dB`** (`2.197 BPW`) | `1.48 dB` *(`MP` रैंक तल से टकराता है!)* | `69.03` $\to$ **`29.48 µs`** | `2.15×` / **`2.34×`** / `2.05×` | `2,755` $\to$ **`665 µJ/op` (`4.14×` कटौती)** |
| `ornith_9b.out_proj` | `5.29` | **`10.97 dB`** (`2.517 BPW`) | `1.28 dB` *(`MP` रैंक तल से टकराता है!)* | `69.34` $\to$ **`29.41 µs`** | `2.31×` / **`2.36×`** / `2.07×` | `2,746` $\to$ **`773 µJ/op` (`3.55×` कटौती)** |
| `ornith_9b.mlp.gate_proj` | `3.56` | **`10.21 dB`** (`2.187 BPW`) | `1.18 dB` *(`MP` रैंक तल से टकराता है!)* | `69.49` $\to$ **`29.44 µs`** | `2.26×` / **`2.36×`** / `2.07×` | `2,720` $\to$ **`760 µJ/op` (`3.58×` कटौती)** |
| `ornith_9b.mlp.down_proj` | `3.20` | **`10.21 dB`** (`2.239 BPW`) | `1.18 dB` *(`MP` रैंक तल से टकराता है!)* | `68.87` $\to$ **`29.42 µs`** | `2.24×` / **`2.34×`** / `2.05×` | `2,803` $\to$ **`662 µJ/op` (`4.23×` कटौती)** |

स्तंभ 4 में स्पष्ट आनुभविक सबक पर ध्यान दें: अति-विरल `0.119-0.476 BPW` `LittleBit-2` Walsh स्पेक्ट्रल कोडिंग उच्च-कर्टोसिस स्थानीयकृत हेड्स (`kurtosis = 211.41` पर `49.34 dB`) पर उत्कृष्ट प्रदर्शन करती है, किंतु सघन निम्न-कर्टोसिस (`3.20-5.29`) पूर्व-प्रशिक्षित `9B` भारों पर, जिनका सिंगुलर स्पेक्ट्रम Marchenko-Pastur (`MP`) बल्क वितरण का अनुसरण करता है, यह ढहकर `1.18-1.48 dB` रह जाती है; जबकि `~2.2 BPW` `MultiRing` + `JouleBit-LUT6` वास्तविक `9B` स्लाइसों पर `Zen 5` `RAPL` `reported_j` में **`3.55×-4.23×`** की कटौती करते हुए `10.11-10.97 dB` को सुरक्षित रखता है।

<div id="43-reproducible-single-command-six-kernel-verification-protocol" class="anchor-alias" aria-hidden="true"></div>

### 4.3 पुनरुत्पादनीय एकल-कमांड छह-कर्नेल सत्यापन प्रोटोकॉल

यह सुनिश्चित करने के लिए कि बाह्य ऑडिटर बिना मैनुअल वातावरण संयोजन के `Charon`/`Aeneas` शून्य-स्वयंसिद्ध जाँच और सभी छह स्वतंत्र `Lean 4.36.0` प्रमाण कर्नेलों दोनों को रीप्ले कर सकें, `scripts/verify_waios_lean_and_aeneas.py` चार निर्धारक चरणों को निष्पादित करता है और एक क्रिप्टोग्राफ़िक रूप से हैश किया गया JSON लेजर (`results/h27_lean4_six_kernel_and_aeneas_proof.json`) उत्सर्जित करता है:

```sh
  # 1. Verify exact SHA-256 of Aeneas-extracted Lean module & assert 0 external `axiom` lines:
shasum -a 256 proofs/WaiosRingsVerify_Aeneas.lean
  # -> ee3c1d522d467b16ce8bd1666fafe411b2fb7f24d7075870010641038f7665c2 (0 external axioms)

  # 2. Clean-build all WaiosProofs modules under Lean v4.36.0 & audit `#print axioms`:
cd proofs && lake build WaiosProofs

  # 3. Replay all 58,649+ declarations across all 6 independent paranoid proof kernels:
python3 scripts/verify_waios_lean_and_aeneas.py --out results/h27_lean4_six_kernel_and_aeneas_proof.json

  # 4. Run 3-host JouleBit-LUT6 & real ornith-1.0-9B JpCT hardware benchmark:
cargo run --release -p waios-rings --example h28_real_9b_jpct_and_deterministic_null_bench
```

---

<div id="5-role-in-gate-first-spec--impl-software-factories-automation-pipelines" class="anchor-alias" aria-hidden="true"></div>

## 5. द्वार-प्रथम `Spec ⊥ Impl` सॉफ़्टवेयर फ़ैक्टरियों (`/automation-pipelines/`) में भूमिका

[*Pipelines for Computer Automation of Software Development and Maintenance*](/papers/software-automation-pipelines/) ([`/automation-pipelines/`](/automation-pipelines/)) [1] में, "LLM-as-Formalizer" ऑटोफ़ॉर्मलाइज़ेशन पाइपलाइनों का सर्वेक्षण करने पर एक सूक्ष्म कमज़ोरी उजागर हुई: यद्यपि किसी प्रमाण सहायक का कर्नेल *प्रमाण* विभ्रमों (`Impl` सुदृढ़ता) को रोक देता है, फिर भी आवश्यकताओं को `Lean 4` में अनूदित करने वाला एक अनियंत्रित न्यूरल मॉडल अभी भी *रिक्त विनिर्देश* (`false -> P`, छूटी हुई सीमांत-स्थिति शाखाएँ, या `Rust` मशीन प्रकारों से कटे हुए आदर्शीकृत `Int` मॉडल) उत्सर्जित कर सकता है।

इस शोधपत्र में स्थापित चार तंत्रों को संयोजित करने से बिना मानवीय निगरानी वाली सॉफ़्टवेयर फ़ैक्टरियों के भीतर वह ऑटोफ़ॉर्मलाइज़ेशन छिद्र बंद हो जाता है:

$$
\text{Admit}(P_{\text{Rust}}, \Phi_{\text{Spec}}, W_{\text{Boundary}}) \iff \begin{cases}
\text{1. } \operatorname{Aeneas}(\operatorname{Charon}(P_{\text{Rust}})) = P_{\text{Lean}} \quad (\text{`0` external axioms}), \\
\text{2. } \forall k \in \{1..6\},\; \operatorname{Kernel}_k \vdash (P_{\text{Lean}} \models \Phi_{\text{Spec}}) \quad (\text{`0` choice / `ofReduceBool`}), \\
\text{3. } \forall k \in \{1..6\},\; \operatorname{Kernel}_k \vdash \neg\Phi_{\text{Spec}}(W_{\text{Boundary}}) \quad (\text{non-vacuous `+1` witness}), \\
\text{4. } \operatorname{MutantKill}(P_{\text{Rust}}, \text{Tests}_{\perp}) = 100.0\% \quad (\text{`Spec` $\perp$ `Impl` AST gate}).
\end{cases}
$$

| स्वायत्त कोडिंग में सत्यापन विफलता विधा | नाइव `LLM` + यूनिट-टेस्ट या `LLM` + एकल-प्रूवर स्टैक कैसे विफल होते हैं | `Charon`/`Aeneas` + युग्मित साक्षी + `6`-कर्नेल रीप्ले इसे कैसे बंद करते हैं |
|---|---|---|
| **1 · साझा-संदर्भ कमज़ोर परीक्षण गेमिंग** | `199 / 200` (`99.50%`) टूटे हुए `AST` म्यूटेंट्स नाइव स्व-लिखित परीक्षणों को उत्तीर्ण कर लेते हैं (`Kit #8` Arm A [1]) | संदर्भ-पृथक्कृत `Spec ⊥ Impl` `100%` `AST` Mutant Kill द्वार (`0 / 200` और `0 / 800` पलायन) |
| **2 · हस्त-लिखित `Lean` मॉडल `Rust` कोड से विचलित होता है** | `Lean` मॉडल अपरिबद्ध `Nat`/`Int.emod` का उपयोग करता है; `Rust` ऋणात्मक `%` शेषफलों पर पैनिक करता है या उन्हें भ्रष्ट करता है | `Charon` + `Aeneas` `0` स्वयंसिद्धों के साथ वास्तविक `#![no_std]` `Rust` `MIR` (`Std.I32`/`I64`/`U8` `%` व कास्ट) निष्कर्षित करता है |
| **3 · ऑटोफ़ॉर्मलाइज़्ड `Lean` प्रमेय रिक्त रूप से सत्य होता है** | विरोधाभासी परिकल्पनाएँ (`h : x < 0 ∧ x > 5`) कुछ भी सिद्ध कर देती हैं (`0` `sorry`) | अनिवार्य युग्मित सकारात्मक सुरक्षा प्रमाण + `+1`-चरणीय रचनात्मक विफलता साक्षी (`16,777,217`; `1,890,071,541`; `9` टैप्स) |
| **4 · `native_decide` या एकल-कर्नेल बग बायपास** | `Lean.ofReduceBool`, `C` कंपाइलर पर भरोसा करता है; एकल चेकर में रिडक्शन बग हो सकता है | `6 / 6` स्वतंत्र कर्नेल (`Lean paranoid`, `lean4lean`, `nanoda`, `con-leche`, `con-ron`, `Lean default`), `sorryAx` व `ofReduceBool` को वर्जित करते हैं |

Open Interface Engineering कोडबेस के पार, यह बहु-कर्नेल अनुशासन अब **`5,393` `RCE` प्रमेय स्थिरांकों**, **`226` `lut-adapt` प्रमेयों**, **`12` `UCB v1.2.0` शून्य-स्वयंसिद्ध `Lean 4.36.0` कर्नेलों व `OpenIE.BasisOptimality` `MDL` प्रमेयों** (जमा `2` `ucb-fabric` `Kani` हार्नेस), और **`189` `WaiosProofs` प्रमेयों (`115` Quad-Stack + `20` Liquid Silicon + `54` मूल/प्लेटफ़ॉर्म, जमा `6 / 6` `Kani 0.68.0` `CBMC 6.11.0` प्रतीकात्मक Rust `MIR` हार्नेस और $2^{64}$ `.wasm` `QF_BV` तुल्यता)** को शासित करता है, जो यह प्रदर्शित करता है कि आधारभूत, शून्य-विकल्प, छह-कर्नेल सत्यापन बहु-रिपॉज़िटरी पैमाने पर व्यावहारिक है।

---

<div id="6-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. खंडन मानदंड और खुली इंजीनियरिंग सीमाएँ

इस अध्ययन के प्रत्येक औपचारिक-निष्कर्षण और बहु-कर्नेल दावे को एक स्पष्ट खंडन शर्त (`EXT-F1` से `EXT-F5`) तथा शेष विश्वास सीमाओं के ईमानदार विवरण के साथ युग्मित किया गया है:

| खंडनकारी ID | परीक्षणाधीन दावा | ठोस खंडन शर्त | वर्तमान आनुभविक स्थिति और खुली सीमा |
|---|---|---|---|
| **`EXT-F1`** · *`Charon` + `Aeneas` अनुवाद निष्ठा* | `WaiosRingsVerify_Aeneas.lean` (`0` बाह्य स्वयंसिद्ध) `crates/waios-rings-verify/src/lib.rs` के अर्थविज्ञान को निष्ठापूर्वक पकड़ता है | `Charon` की `MIR -> LLBC` लोअरिंग या `Aeneas` के `Std` पूर्णांक मॉडल में मौजूद कोई बग किसी ठोस इनपुट पर संकलित `rustc` निष्पादन से विचलित होने वाली `Lean` परिभाषा उत्पन्न करता है | सीमा इनपुटों पर संकलित मूल Rust और `Lean` मूल्यांकन के बीच विभेदक गुणधर्म फ़ज़िंग द्वारा प्रति-जाँचित; `Charon`/`Aeneas` स्वयं अभी `Lean` में स्व-सत्यापित नहीं है (एक सक्रिय अपस्ट्रीम अनुसंधान लक्ष्य [8]) |
| **`EXT-F2`** · *`MIR`-से-मशीन-कोड बैकएंड अंतराल (`LLVM`)* | `MIR`-निष्कर्षित `Lean` परिभाषाओं को सिद्ध करना स्रोत/मॉडल बगों को समाप्त करता है, किंतु `rustc` का `LLVM` बैकएंड अभी भी `MIR` को मशीन अनुदेशों में लोअर करता है | कोई `LLVM` अनुकूलन पास सुरक्षित `#![no_std]` Rust `MIR` को दोषपूर्ण `x86_64`/`ARM64`/`RV64` मशीन कोड में गलत-संकलित कर देता है | `11`-`ISA` विभेदक `BLAKE3` निष्पादन ([`/papers/isa-agnostic-computing/`](/papers/isa-agnostic-computing/)), सर्वांगीण $2^{64}$ `.wasm` `QF_BV` Miter `AIG` + `CDCL` `SAT` औपचारिक तुल्यता, और शून्य-`LLVM` प्रत्यक्ष `RCE` संकलन (`4` `ISA`s) द्वारा शमन किया गया; `rustc` के लिए पूर्ण बाइनरी-स्तरीय अनुवाद विधिमान्यकरण (`seL4` `AsmRefine` शैली [11]) खुला बना हुआ है |
| **`EXT-F3`** · *संपूर्ण कार्यक्षेत्र के पार `Aeneas`, `ucb-hourglass`, और `ucb-fabric` निष्कर्षण का दायरा* | `7` मूल रिंग/पैकिंग/द्वार फलन (`WaiosRingsVerify_Aeneas.lean`), `6 / 6` `#![no_std]` `ucb-hourglass v1.0.0` (`@ ca77ed8`) कर्नेल, और `6 / 6` `ucb-fabric v1.2.0` (`@ 478b769`) `OpenIE.BasisOptimality` प्रमेय यांत्रिक रूप से शून्य-स्वयंसिद्ध `Lean 4.36.0` में सत्यापित किए गए हैं (`6 / 6` Liquid Silicon `Kani 0.68.0` `CBMC 6.11.0` प्रतीकात्मक `MIR` हार्नेसों के साथ-साथ), जबकि बड़ी `seL4` / `WGSL` / `RTL` सिस्टम स्टेट मशीनें (`189` `WaiosProofs` प्रमेय: `115` Quad-Stack + `20` Liquid Silicon + `54` मूल/प्लेटफ़ॉर्म) `Rust` अनुरूपता परीक्षणों के साथ युग्मित `Lean` संबंधपरक मॉडलों का उपयोग करती हैं | यह दावा करना कि आज GPU `WGSL` शेडर्स, `C` Microkit शिम्स, और एसिंक नेटवर्किंग के पार `100%` पंक्तियाँ `Aeneas`-निष्कर्षित हैं | स्पष्ट रूप से परिबद्ध: `Charon`/`Aeneas`, `ucb-hourglass`, `ucb-fabric`, और `Kani 0.68.0` शुद्ध `#![no_std]` सुरक्षित Rust (`0` `axiom`, `0` `sorry`) को कवर करते हैं; `WGSL` कंप्यूट शेडर्स (`80 / 80` `W-GRP-1..3` सदिश + `liquid_butterfly.wgsl`), `Verilog-2005` / पूर्ण-चिप `46,918`-`MOSFET` पोस्ट-लेआउट `SkyWater 130nm` `GDSII + OpenRCX SPEF` (`256 / 256` `ngspice 47` `KLU` `SPICE` पैड्स + $2^{32}$ `SMT` + `eqy`), `.wasm` ($2^{64}$ `QF_BV`), और `C` Microkit शिम्स `14`-लक्ष्य / `HIL` `0`-बिट `BLAKE3` लॉकस्टेप + `Lean` कैप्सूल विधेयों के माध्यम से सत्यापित हैं |
| **`EXT-F4`** · *छह-कर्नेल साझा फ़्रंटएंड सतह* | `6` स्वतंत्र कर्नेलों के पार निर्यातित `.olean` / घोषणा ग्राफ़ों को रीप्ले करना एकल-कर्नेल टाइपचेकर और रिड्यूसर बगों को समाप्त करता है | `6` चेकर्स द्वारा वातावरण पढ़ने से पहले `.olean` निर्यात सीरियलाइज़ेशन में कोई बग किसी प्रमेय कथन को छोड़ देता है या बदल देता है | `nanoda` के स्वतंत्र पाठ/निर्यात पार्सर और `SHA-256` मैनिफ़ेस्ट लॉक के साथ-साथ सीधे `WaiosProofs/*.lean` में मानव-पठनीय प्रमेय हस्ताक्षरों का निरीक्षण करके शमन किया गया |
| **`EXT-F5`** · *Marchenko-Pastur उप-बिट स्पेक्ट्रल ऊपरी सीमा* | `JouleBit-LUT6`, `6`-स्तंभ बाइनरी स्लैब्स को `2.05×-2.47×` त्वरित करता है, जबकि `0.12-0.48 BPW` Walsh कोडिंग केवल संरचित/उच्च-कर्टोसिस ऑपरेटरों पर सफल होती है | `MultiRing` / `Block64-QAT` प्रशिक्षण के बिना सीधे सघन `kurtosis ~ 3.2` पूर्व-प्रशिक्षित `MLP` मैट्रिक्स पर `0.119 BPW` `LittleBit-2` Walsh लघुकरण लागू करने से `SNR` गिरकर `< 1.5 dB` रह जाता है | तालिका 4.2 में स्पष्ट रूप से दस्तावेज़ीकृत (`ornith-1.0-9B` `1.18-1.48 dB` बनाम `MultiRing` `10.11-10.97 dB`); उप-`0.5 BPW` परिनियोजन के लिए `Block64-QAT` प्रशिक्षण या क्रिस्टलीकृत `R0` कौशल वॉल्ट्स [10] आवश्यक हैं |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## संदर्भ

<ol data-refs>
<li>Open Interface Engineering, "Pipelines for Computer Automation of Software Development and Maintenance (`Kit #8` `Spec ⊥ Impl` Mutant Gate & 5,393 Six-Kernel Lean Constants)," 2026. <a href="/papers/software-automation-pipelines/">/papers/software-automation-pipelines/</a></li>
<li>M. Carneiro, "Lean4Lean: Towards a verified typechecker for Lean, in Lean," 2024. arXiv:2403.14064. https://arxiv.org/abs/2403.14064</li>
<li>Nanoda Project and independent Lean 4 external kernel verifiers (`nanoda_lib`, `con-leche`, and `con-ron` standalone declaration-graph typecheckers barring `sorryAx` and compiler reflection), 2023-2026. https://github.com/ammkrn/nanoda_lib</li>
<li>A. VanHattum, D. Schwartz-Narbonne, N. Chong, and A. Sampson, "Verifying dynamic trait objects in Rust (`Kani` Rust Verifier)," in <i>44th International Conference on Software Engineering: Software Engineering in Practice (ICSE-SEIP)</i>, pp. 321-330, 2022. https://model-checking.github.io/kani/</li>
<li>A. Lattuada, T. Hance, C. Cho, M. Brun, I. Subasinghe, Y. Zhou, J. Howell, B. Parno, and C. Hawblitzel, "Verus: Verifying Rust programs using linear ghost types," <i>Proceedings of the ACM on Programming Languages</i> 7(OOPSLA1), Article 85, 2023. doi:10.1145/3586037</li>
<li>X. Denis, J.-H. Jourdan, and C. Marché, "Creusot: A foundry for the deductive verification of Rust programs," in <i>24th International Conference on Formal Engineering Methods (ICFEM)</i>, pp. 90-105, 2022.</li>
<li>D. Merigoux, N. Kulatova, and K. Bhargavan, "Hacspec / hax: Succinct, executable, verifiable specifications for high-assurance Rust cryptography," Inria &amp; Cryspen technical reports, 2021-2025. https://hacspec.org</li>
<li>S. Ho and J. Protzenko, "Aeneas: Rust verification by functional translation (with the Charon MIR-to-LLBC extractor)," <i>Proceedings of the ACM on Programming Languages</i> 6(ICFP), Article 116, pp. 711-741, 2022. doi:10.1145/3547647</li>
<li>Open Interface Engineering, "Horizons waiOS-H27 &amp; waiOS-H28: Six-Kernel Choice-Free Lean 4.36.0 Suite, Zero-Axiom Charon/Aeneas Extraction, and JouleBit-LUT6 Real ornith-1.0-9B Evaluation," commit <code>59e855a</code>, 2026. <a href="/data/">/data/</a></li>
<li>Open Interface Engineering, "Downward LUT6 Compilation in a Mixture of Limits Cascade (`226` Six-Kernel Lean 4.36.0 Theorems &amp; `1,592` Four-Repo Declarations at `ac0346b`)," <code>openIE-dev/lut-adapt-ai</code>, 2026. <a href="/papers/lut-adapt/">/papers/lut-adapt/</a></li>
<li>T. Sewell, M. Myreen, and G. Klein, "Translation validation for a verified OS kernel," in <i>Proceedings of the 34th ACM SIGPLAN Conference on Programming Language Design and Implementation (PLDI)</i>, pp. 471-482, 2013. doi:10.1145/2491956.2462183</li>
</ol>
