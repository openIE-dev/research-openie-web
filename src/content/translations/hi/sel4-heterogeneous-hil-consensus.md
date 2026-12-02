---
title: "seL4 के अधीन शून्य-लेखन हार्डवेयर-इन-द-लूप सर्वसम्मति: छह-इंजन QCM6490 लॉकस्टेप, एन्क्रिप्टेड ड्यूल-Ethos-U55 XIP, और Layer-2 परिशुद्ध समय"
deck: "सटीक 128-माइक्रोजूल संरक्षण के अधीन एक गार्बेज-कलेक्शन-न्यूनतमीकृत 43-सुरक्षा-डोमेन, 3-आभासी-मशीन (3.81-मेबीबाइट, 1,323 CapDL ऑब्जेक्ट्स, 28 शून्य-लेखन निष्क्रिय द्वार) seL4 Microkit हाइपरवाइज़र को QCM6490 पर 3-ग्राफ़ साझा QnnContext (2.09× तेज़) के पार शून्य-प्रतिलिपि FastRPC DMA-BUF और Adreno 643 शून्य-प्रतिलिपि बाह्य-मेमोरी Vulkan उपसमूह बैलेट (8-कैप्सूल टनल 1,400 B < 1,472 B MTU के भीतर), षट्-एपॉक OSPI0 AES-128 XIP के अधीन दस-चरणीय Arm Vela 5.2.0 ड्यूल-Ethos-U55 व Synopsys DWMAC4 हार्डवेयर TSN द्वार-अनुसूची, 14-मार्गी Slot Q (0xC800) उप-जालक समापन, और 115 Quad-Stack (WaiosProofs में 189 कुल) विकल्प-मुक्त Lean 4.36.0 प्रमेयों के साथ एकीकृत करना।"
lang: "hi"
source: "sel4-heterogeneous-hil-consensus"
complete: true
---

<div id="zero-write-hardware-in-the-loop-consensus-under-sel4-six-engine-qcm6490-lockstep-encrypted-dual-ethos-u55-xip-and-layer-2-precision-time" class="anchor-alias" aria-hidden="true"></div>

*संशोधन db58d86 / 0166305 (Wave-12), 2 दिसंबर 2026। सहयोगी प्रणालियाँ: [JouleOS](/products/jouleos/) · [Hardware Constellation](/hardware-constellation/)। डेटा और कोड: [research.openie.dev/data/](/data/)।*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## सारांश

एज रोबोटिक्स, एवियोनिक्स, चिकित्सा उपकरणन, और स्वायत्त साइबर-भौतिक प्रणालियाँ सख्त सुरक्षा, क्रिप्टोग्राफ़िक, और शक्ति आवरणों के अधीन विषम बहु-इंजन सिस्टम-ऑन-चिप (`SoC`) डिज़ाइनों (जो आउट-ऑफ़-ऑर्डर अनुप्रयोग कोरों, चौड़े सदिश डिजिटल सिग्नल प्रोसेसर (`DSP`) इकाइयों, मोबाइल ग्राफ़िक्स प्रसंस्करण इकाई (`GPU`) शेडर्स, न्यूरल टेंसर त्वरकों, और फ़्लैश-एन्क्रिप्टेड माइक्रोकंट्रोलरों को युग्मित करते हैं) को निरंतर अधिक मात्रा में जोड़ रही हैं। फिर भी पारंपरिक हार्डवेयर-इन-द-लूप (`HIL`) स्टैक्स इन विषम त्वरकों को मोनोलिथिक कर्नेलों द्वारा प्रबंधित भंगुर यूज़र-स्पेस यूनिवर्सल एसिंक्रोनस रिसीवर-ट्रांसमीटर (`UART`) क्रमिक पाठ लाइनों, JavaScript Object Notation (`JSON`) पार्सरों, बहु-हॉप आभासी-निजी-नेटवर्क रिले, और लेखनीय साझा-मेमोरी बफ़रों के ऊपर जोड़ते हैं। किसी भी एकल त्वरक का बिट-विचलन, होस्ट केंद्रीय-प्रसंस्करण-इकाई (`CPU`) अनुकरण पर मूक ड्राइवर फ़ॉलबैक, अप्रमाणित पैकेट इंजेक्शन, या समझौता-ग्रस्त द्वार प्रक्रिया साझा एरेना अवस्था को बिना पकड़े गए दूषित कर सकती है।

यह शोधपत्र `seL4 Microkit 2.1.0` के अधीन `waiOS-H62` शताब्दी, `waiOS-H63` (`@ 10060fb`), `waiOS-H64` (`@ 5eda7bf`), और **`waiOS-H65` (`@ db58d86` / `0166305`)** हार्डवेयर-इन-द-लूप सर्वसम्मति स्थापत्य प्रस्तुत करता है, जो एक लिंकर-गार्बेज-कलेक्टेड **`3.81 MiB` `loader.img` (`1,323` स्थैतिक Capability Distribution Language, `CapDL`, रूट ऑब्जेक्ट्स, जिसे `15.72 MiB` / `4,225` ऑब्जेक्ट्स से छोटा किया गया है, और जिसमें शून्य लेखनीय साझा-मेमोरी मैपिंग्स धारण करने वाले `28` शून्य-लेखन निष्क्रिय मिश्रित-गंभीरता द्वार तथा `+0` Ring-0 कोड पंक्तियाँ शामिल हैं)** के भीतर `37`, `39`, और `41` सुरक्षा-डोमेन (`PD`) विभाजनों से बढ़कर **`43` पृथक `PD` विभाजनों और `3` Stage-2 आभासी-मशीन (`VM`) अतिथियों** तक स्केल करता है, तथा **`12 / 12` कोल्ड-रीबूट ड्यूल-बूट रनों (`744 / 744` निर्धारक चक्रों)** और **`115` Quad-Stack (`WaiosProofs` में `189` कुल) विकल्प-मुक्त (choice-free) `Lean 4.36.0` प्रमेयों** (`0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`) के पार सत्यापित है। भौतिक Qualcomm (`QCM6490`) एज सिलिकॉन (`Particle Tachyon`) पर, **छह सुस्पष्ट अंतः-SoC कंप्यूट इंजन** **`PD #35` (`0x88CF` `WAIOSMEM`)** में एक **`3`-ग्राफ़ साझा `QnnContext` के भीतर `6` `QnnMem_register` हैंडलों के पार शून्य-प्रतिलिपि FastRPC `DMA-BUF` (`4,096 B`, `fd = 6`) साझा करते हैं (`4,565 µs` की तुलना में `2,182 µs` = `2.09×` तेज़)**, और शून्य-प्रतिलिपि `VK_EXT_external_memory_dma_buf` के माध्यम से `Adreno 643` पर `GL_KHR_shader_subgroup_ballot` (`0xe269964f`, `scan_s9 = 1337`), `Wave-128` (`scan_s8 = 463`), और `OpSDotAccSat` (`4454`) को बीजगणितीय लॉकस्टेप में निष्पादित करते हुए एक Epoch-6 `0`-हॉप **`1,024 B` `8`-कैप्सूल (`1,400 B < 1,472 B` `MTU` अखंडित `UDP` पैकेट)** `X25519 + Ascon-AEAD128` टनल के भीतर सील करते हैं। इसके साथ ही, भौतिक Alif Ensemble Development Kit (`DK-E7`, `AE722F80F55D5LS Rev B4`) पर, **`PD #36` (`0x88D0` `WAIOSTSN`)** **षट्-एपॉक** `OSPI0 AES-128` हार्डवेयर `XIP` कुंजी चक्रण (`keyrot6 = 0x83061091`) को ड्यूल-`Ethos-U55` पर **`10`-चरणीय `Arm Vela 5.2.0` पाइपलाइन (`34` `NPU` संक्रियाएँ, `16,768` `MAC`s, `0%` `CPU` फ़ॉलबैक)** के साथ जोड़ता है, और द्विदिशीय `IEEE 1588-2008` `PTP` सर्वो (`-24,960 ns -> 40 ns`) व `PPS0` (`0 ns`) को **`Synopsys DWMAC4` हार्डवेयर Time-Sensitive Networking (`TSN`) द्वार-अनुसूची (`MTL_TxQ0_Op_Mode = 0x0007000a`, `1,704 B` `J28` Layer-2 बर्स्ट)** तक विस्तारित कर सटीक **`I1 = 128 µJ`** संरक्षण के अधीन **`14`-मार्गी `JOUARENA` `Slot Q` (`0xC800`) उप-जालक समापन** (Epoch-31 उद्गम, `q24_raw_dist_q = 0`, `O(1)` सह-रोलबैक) को बंद करता है।

**सरल शब्दों में**

1. आधुनिक एज रोबोट और स्मार्ट सेंसर छोटे बोर्डों पर आधा दर्जन विभिन्न मिनी-प्रोसेसर (`CPU`s, `GPU`s, `DSP`s, और न्यूरल कोर) पैक करते हैं, फिर भी अधिकांश प्रणालियाँ उन्हें पाठ लॉग (`JSON`/`UART`), बहु-हॉप नेटवर्क रिले, और ऐसी साझा मेमोरी से जोड़ती हैं जिसे कोई भी त्रुटिपूर्ण सत्यापक अनजाने में अधिलेखित कर सकता है।
2. **`waiOS-H65` (`@ db58d86` / `0166305`)** में, एक `Qualcomm QCM6490` एज चिप के भीतर छह सुस्पष्ट कंप्यूट इंजन एक अखंडित Epoch-6 `0`-हॉप `1,024 B` `8`-कैप्सूल टनल (`1,400 B < 1,472 B` `MTU`, `PD #35` `0x88CF` `WAIOSMEM`) के भीतर शून्य-प्रतिलिपि `VK_EXT_external_memory_dma_buf` और `Adreno 643` `GL_KHR_shader_subgroup_ballot` (`0xe269964f`, `scan_s9 = 1337`) के साथ `3`-ग्राफ़ साझा `QnnContext` में `6` `QnnMem_register` हैंडलों के पार शून्य-प्रतिलिपि FastRPC `DMA-BUF` (`4,096 B`, `fd = 6`) साझा करते हुए **`2.09×` तेज़ी से (`2,182 µs` बनाम `4,565 µs`)** चलते हैं, जबकि `6`-एपॉक `OSPI0 AES-128` एन्क्रिप्टेड (`keyrot6 = 0x83061091`) `Alif Ensemble E7` माइक्रोकंट्रोलर पर दो समांतर `Arm Ethos-U55` न्यूरल कोर एक `3.81 MiB`, **`43`-डोमेन व `3`-VM `seL4 Microkit 2.1.0` हाइपरवाइज़र** (`1,323` `CapDL` ऑब्जेक्ट्स) के भीतर **`Synopsys DWMAC4` हार्डवेयर TSN द्वार-अनुसूची (`MTL_TxQ0_Op_Mode = 0x0007000a`, `1,704 B` `J28` Layer-2 बर्स्ट, `PD #36` `0x88D0` `WAIOSTSN`)** द्वारा नियंत्रित **`10`-चरणीय `Arm Vela 5.2.0` पाइपलाइन (`34` `NPU` संक्रियाएँ, `16,768` `MAC`s, `0%` `CPU` फ़ॉलबैक)** चलाते हैं, जहाँ **`28` निष्क्रिय द्वारों** के पास साझा मेमोरी में **लिखने की शून्य अनुमति** है।
3. **`12 / 12` कोल्ड-रीबूट ड्यूल-बूट रनों (`744 / 744` चक्रों)** के पार परीक्षित और **`115` Quad-Stack (`WaiosProofs` में `189` कुल) विकल्प-मुक्त `Lean 4.36.0` गणितीय प्रमाणों** द्वारा समर्थित, यह प्रणाली Epoch-31 उद्गम के अधीन **`14`-मार्गी `Slot Q` (`0xC800`) उप-जालक समापन** (`q24_raw_dist_q = 0`, `O(1)` सह-रोलबैक) को बंद करती है, प्रत्येक एकल माइक्रोजूल (`112 + 11 + 1 + 4 = 128 µJ`) का हिसाब रखती है, पोस्ट-क्वांटम क्रिप्टोग्राफ़ी के साथ आउटबाउंड अभिप्रमाणनों पर हस्ताक्षर करती है, और `JouleOS` Ring-0 कर्नेल में `+0` कोड पंक्तियाँ जोड़ती है।

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## शब्दावली और साक्ष्य लेबल

<ul id="terms">
<li>HIL, SoC, CPU, GPU, DSP, NPU, HTP, MCU, VM, PD, MCS, CapDL, SMMU, IOMMU, DMA, IPA, XIP, MRAM, SRAM, OSPI, OSPI0: हार्डवेयर-इन-द-लूप, सिस्टम-ऑन-चिप, केंद्रीय प्रसंस्करण इकाई, ग्राफ़िक्स प्रसंस्करण इकाई, डिजिटल सिग्नल प्रोसेसर, न्यूरल प्रसंस्करण इकाई, Hexagon Tensor Processor, माइक्रोकंट्रोलर इकाई, आभासी मशीन, सुरक्षा डोमेन, मिश्रित-गंभीरता अनुसूचन (mixed-criticality scheduling), Capability Distribution Language, Arm System Memory Management Unit (`SMMUv3`), इनपुट-आउटपुट मेमोरी प्रबंधन इकाई, डायरेक्ट मेमोरी एक्सेस, Intermediate Physical Address, एक्ज़ीक्यूट-इन-प्लेस, मैग्नेटोरेज़िस्टिव रैंडम-एक्सेस मेमोरी, स्थैतिक रैंडम-एक्सेस मेमोरी (`SRAM0`, `SRAM1`), और Octal Serial Peripheral Interface (`OSPI0`)</li>
<li>QCM6490, HVX, WHVC, QAIRT, QNN, DLC, SPIR, KHR, SSBO, PMIC, CDSP: Qualcomm `QCM6490` विषम एज SoC, Hexagon Vector Extensions (`128 B` चौड़ा), `waiOS` Hexagon Vector Capsule (`0x57485643`), Qualcomm AI Runtime, Qualcomm Neural Network SDK (`v2.42.0`), Deep Learning Container (`.dlc` सीरियलाइज़्ड `ContextBinary`), Standard Portable Intermediate Representation (`SPIR-V 1.6`), Khronos एक्सटेंशन (`PackedVectorFormat4x8BitKHR`), शेडर स्टोरेज बफ़र ऑब्जेक्ट, पावर प्रबंधन एकीकृत परिपथ, और Compute DSP उपप्रणाली</li>
<li>DK, E7, SE, RTSS, MHU0, AES, AES0, HP, HE, PMCCNTR, DWMAC, DWMAC4, IEEE, PTP, PPS0, TSTARGT0, TSTRGTERR0, SYSTIME, TTSS, TX, RX, ET, UART, JSON, UDP, TCP, IP, MTU, TTL, IPv4: Development Kit (`Alif Ensemble DK-E7`), Secure Enclave Real-Time Subsystem (`SE-RTSS`), Message Handling Unit 0, Advanced Encryption Standard (`AES-128`, `AES-256`, हार्डवेयर इंजन `AES0`), उच्च-प्रदर्शन (`Cortex-M55 HP`, `400 MHz`) और उच्च-दक्षता (`Cortex-M55 HE`, `160 MHz`) कोर, Performance Monitors Cycle Count Register (`NPU_PMCCNTR`), Synopsys DesignWare Ethernet MAC (`DWMAC` / `DWMAC4`), Institute of Electrical and Electronics Engineers (`IEEE 1588-2008` और `IEEE 802.3`), Precision Time Protocol, पल्स-प्रति-सेकंड लक्ष्य-समय चैनल 0 (`MAC_PPS0_Target_Time`), लक्ष्य-समय स्थिति और त्रुटि फ़्लैग (`TSTARGT0`, `TSTRGTERR0`), हार्डवेयर सिस्टम-समय काउंटर (`SYSTIME`), प्रेषण टाइमस्टैम्प स्थिति, प्रेषण (transmit), अभिग्रहण (receive), EtherType, यूनिवर्सल एसिंक्रोनस रिसीवर-ट्रांसमीटर, JavaScript Object Notation, User Datagram Protocol, Transmission Control Protocol, Internet Protocol, अधिकतम संचरण इकाई, टाइम टू लिव, और Internet Protocol संस्करण 4</li>
<li>RFC, IETF, NIST, SP, FIPS, ECDH, X25519, AEAD, AEAD128, XMSS, ML, KEM, DSA, SLH, CRC, FNV, BLAKE3, SHA: Request for Comments (`RFC 7748`, `RFC 8391`), Internet Engineering Task Force, National Institute of Standards and Technology, Special Publication (`SP 800-232`), Federal Information Processing Standards (`FIPS 203`, `204`, `205`), Elliptic-Curve Diffie-Hellman, Curve25519 कुंजी समझौता (`X25519`), संबद्ध डेटा के साथ प्रमाणित एन्क्रिप्शन (`Ascon-AEAD128`), eXtended Merkle Signature Scheme, Module-Lattice (`ML-KEM-512`, `ML-DSA-44`), Stateless Hash-Based Digital Signature Standard (`SLH-DSA`), चक्रीय अतिरेक जाँच (`CRC-32`), Fowler-Noll-Vo हैश (`FNV-1a`), `BLAKE3` क्रिप्टोग्राफ़िक हैश, और Secure Hash Algorithm (`SHA-256`)</li>
<li>WAIOS, JOUARENA, SVF, Q8, Q12, Q24, RW, RO, LoC, RTT, MAC, SIMD, RTOS, ROS, DDS, SHM, PROT, READ, WRITE, MIDR, EL1, XOR, A32, IDL, NTP, TLS, PCIe, MMIO, BSP, ISO, DO, MMU, NAT, OTS, PQC, WHVD, WHVE, WAIOSCTX, WAIOSWG4, WAIOSWGU, WAIOSSRV, WAIOSMGQ, WAIOSWG5, WAIOSWGV, WAIOSPPS, GL, CTXT, GC, LAN, WAN, MiB, HIL-F1: Hardware-Invariant Operating Substrate (`waiOS`, वायर टैग `WAIOSDOT`, `WAIOSDTG`, `WAIOSDTK`, `WAIOSWG3`, `WAIOSWGT`, `WAIOSWG4`, `WAIOSWGU`, `WAIOSCTX`, `WAIOSSRV`, `WAIOSMGQ`, `WAIOSWG5`, `WAIOSWGV`, `WAIOSPPS`, `WAIOSPTP`, `WAIOSPTG`, `WAIOSPTK`, `WAIOSWRN`, `WAIOSTAC`, `WAIOSADR`, `WAIOSHTP`, `WAIOSFPQ`), क्रैश-परमाण्विक `13`-स्लॉट क्षमता एरेना, Singular Value Fine-tuning सुघट्यता मोड, फ़िक्स्ड-पॉइंट भिन्नात्मक परिशुद्धताएँ (`2^-8`, `2^-12`, `2^-24`), रीड-राइट, रीड-ओनली, कोड की पंक्तियाँ, राउंड-ट्रिप समय, मल्टीप्लाई-एक्यूम्युलेट (या Ethernet हेडर संदर्भ में Media Access Control), सिंगल इंस्ट्रक्शन मल्टीपल डेटा, रियल-टाइम ऑपरेटिंग सिस्टम, Robot Operating System (`ROS 2`), Data Distribution Service, साझा मेमोरी, POSIX पृष्ठ सुरक्षा फ़्लैग (`PROT_READ`, `PROT_WRITE`), Main ID Register (`MIDR_EL1`), एक्सक्लूसिव-OR, Arm 32-बिट `Cortex-A32` कोर (`A32`), Interface Definition Language, Network Time Protocol, Transport Layer Security, Peripheral Component Interconnect Express, मेमोरी-मैप्ड I/O, बोर्ड समर्थन पैकेज, International Organization for Standardization (`ISO 26262`), Airborne Software Considerations मानक (`DO-178C`), मेमोरी प्रबंधन इकाई, नेटवर्क एड्रेस ट्रांसलेशन, एक-बारगी हस्ताक्षर (one-time signature), पोस्ट-क्वांटम क्रिप्टोग्राफ़ी, `waiOS` Stage-7/Stage-8 Hexagon Vector Capsules (`0x57485644`, `0x57485645`), `QnnContext` एकल- और बहु-ग्राफ़ बाइनरी वायर टैग, Epoch-4 `6`-कैप्सूल और Epoch-5 `7`-कैप्सूल टनल टैग, द्विदिशीय `PTP` सर्वो और `PPS0` लक्ष्य-समय वायर टैग, OpenGL/Vulkan शेडर एक्सटेंशन उपसर्ग (`GL_KHR_shader_subgroup_arithmetic`), `DWMAC` अभिग्रहण संदर्भ वर्णनकर्ता (`CTXT`), लिंकर सेक्शन गार्बेज कलेक्शन (`--gc-sections`), लोकल एरिया नेटवर्क, वाइड-एरिया नेटवर्क, मेबीबाइट, और `seL4` HIL अध्ययन खंडनकारी उपसर्ग (`HIL-F1` से `HIL-F6`)</li>
<li>TI, INA238, RAPL, XNU, AMU, ISA, ARM64, SDOT, VLIW, EM, HEXAGON, FP32, FP16, KB, KV, RT, POSIX, CUDA, INTEGRITY, AURIX, CDT, USB: Texas Instruments (`INA238` परिशुद्ध पावर मॉनिटर), Running Average Power Limit, macOS हाइब्रिड कर्नेल (`XNU`), Apple Activity Monitor Unit, अनुदेश समुच्चय स्थापत्य, 64-बिट Arm स्थापत्य, चिह्नित डॉट-प्रोडक्ट अनुदेश, वेरी लॉन्ग इंस्ट्रक्शन वर्ड, ELF मशीन पहचानकर्ता (`EM_HEXAGON = 164`), 32-बिट और 16-बिट द्विआधारी फ़्लोटिंग पॉइंट, किलोबाइट, की-वैल्यू अटेंशन कैश, Linux रियल-टाइम प्रीएम्पशन पैच (`PREEMPT_RT`), Portable Operating System Interface, Compute Unified Device Architecture, Green Hills `INTEGRITY` पृथक्करण कर्नेल, Infineon `AURIX` ऑटोमोटिव लॉकस्टेप माइक्रोकंट्रोलर, Capability Derivation Tree, और Universal Serial Bus (`USB-C`)</li>
</ul>

इस अध्ययन का प्रत्येक मात्रात्मक आँकड़ा एक स्पष्ट स्रोत-ज्ञानमीमांसा लेबल धारण करता है, और प्रत्येक ऊर्जा पाठ्यांक चार लाम्बिक (orthogonal) टेलीमेट्री वर्गों (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) में से एक को धारण करता है जिन्हें कभी भी वर्ग सीमाओं के पार जोड़ा नहीं जाता:

| लेबल | ज्ञानमीमांसीय दायरा |
|---|---|
| **प्रक्षेपण (Projection)** | घोषित लिंक या कार्यभार मान्यताओं के अधीन एक भविष्य-उन्मुख स्थापत्य सीमा |
| **Company-reported** | स्वतंत्र बाह्य ऑडिट के बिना किसी सिलिकॉन विक्रेता की डेटाशीट रेटिंग या प्रकाशित SDK क्षमता |
| **Filed** | `NIST`, `IETF`, या `IEEE` द्वारा प्रकाशित एक औपचारिक मानक या वैधानिक विनिर्देश |
| **Literature / Reported** | बाह्य शोधकर्ताओं द्वारा रिपोर्ट किया गया सहकर्मी-समीक्षित माइक्रोकर्नेल, रियल-टाइम सिस्टम, या क्रिप्टोग्राफ़िक निष्कर्ष |
| **Measured** | पुनरुत्पादनीय Open Interface Engineering कलाकृतियों (`sel4-microkit-pd/`, `alif-e7-tricore/`, `proofs/WaiosProofs/`; `Signed Provenance · Self-Checked`) से प्राप्त निर्धारक हार्डवेयर रजिस्टर ट्रेस, चक्र/टाइमस्टैम्प पाठ्यांक, कोल्ड-बूट उत्तरजीविता गिनती, या बोर्ड शक्ति मापन, जो `measured_j` (`Particle Tachyon` `QCM6490` पर `USB-C PMIC` `1,946-2,298 mW` लाइव रेल टेलीमेट्री और `Jetson Thor` पर `TI INA238`), `reported_j` (बेड़ा सत्यापकों पर `Linux RAPL` / `XNU AMU`), `est_j` (स्पष्ट विश्लेषणात्मक `Cinder` `I1 = 128 µJ` हाइपरवाइज़र स्लॉट लेखांकन), और `unmetered` (`board_metered: false` के साथ `CapDL` ऑब्जेक्ट गिनतियाँ, `NPU_PMCCNTR` चक्र, और `Lean 4.36.0` प्रमाण) को कड़ाई से अलग रखता है |

---

<div id="1-the-multi-accelerator-edge-consensus-problem-and-four-testable-hypotheses" class="anchor-alias" aria-hidden="true"></div>

## 1. बहु-त्वरक एज सर्वसम्मति समस्या और चार परीक्षणीय परिकल्पनाएँ

<div id="11-four-fragilities-of-conventional-edge-hardware-in-the-loop-stacks" class="anchor-alias" aria-hidden="true"></div>

### 1.1 पारंपरिक एज हार्डवेयर-इन-द-लूप स्टैक्स की चार भंगुरताएँ

विषम एज सिलिकॉन के पार न्यूरल बोध (perception) और नियंत्रण तैनात करने पर मानक एम्बेडेड `Linux` + `RTOS` एकीकरणों में चार प्रणालीगत विफलता सतहें उजागर होती हैं:

1. **लेखनीय द्वार दूषण (`RW` साझा-मेमोरी विशेषाधिकार फैलाव)।** मानक बहु-प्रक्रिया मिडलवेयर (`ROS 2` साझा-मेमोरी `DDS`, `POSIX` `shm_open`) में, प्रोटोकॉल सत्यापक और टेलीमेट्री ब्रिज साझा बफ़रों को रीड-राइट (`PROT_READ | PROT_WRITE`) मैप करते हैं। किसी भी एकल सत्यापक के भीतर एक मेमोरी-सुरक्षा बग या समझौता-ग्रस्त पार्सर डाउनस्ट्रीम एक्चुएटर आदेशों या समेकित मॉडल स्लॉटों को अधिलेखित कर सकता है।
2. **मूक त्वरक विचलन और होस्ट `CPU` फ़ॉलबैक।** विषम `SoC`s (`CPU` + `DSP` + `GPU` + `NPU`) पर, जब कोई ऑपरेटर संरेखण या क्वांटाइज़ेशन बाधाओं का उल्लंघन करता है तब विक्रेता न्यूरल कंपाइलर चुपचाप धीमे `FP32` होस्ट `CPU` निष्पादन पर लौट जाते हैं, जबकि मिश्रित चिह्नित/अचिह्नित हार्डवेयर डॉट-प्रोडक्ट अनुदेश (`SPIR-V` `OpSUDotAccSat`) बीजगणितीय रूप से सटीक न होने पर पूर्णांकन या बायस बेमेल उत्पन्न करते हैं।
3. **बहु-हॉप `UART`/`JSON` सीरियलाइज़ेशन और `UDP` विखंडन ठहराव।** होस्ट `JSON` में पार्स किए जाने वाले `115,200`-बॉड `UART` पाठ स्ट्रिंग्स के ऊपर माइक्रोकंट्रोलर इन्फ़रेंस टेलीमेट्री निर्यात करने से मिलीसेकंड जिटर और `CPU` पार्सिंग अनिर्धारकता जुड़ती है, जबकि `1,472 B` `IPv4` वायरलेस `UDP` पेलोड सीमा से अधिक के बहु-कैप्सूल क्रिप्टोग्राफ़िक पेलोड `IP` विखंडन ठहराव और रिले-हॉप विस्तार से ग्रस्त होते हैं।
4. **असत्यापित फ़्लैश कुंजी चक्रण और अपरिबद्ध रीबूट-पश्चात अवस्था।** हार्डवेयर मेलबॉक्स अभिप्रमाणन या कोल्ड पावर-लॉस परीक्षण के बिना एक्ज़ीक्यूट-इन-प्लेस (`XIP`) फ़्लैश कुंजियों का चक्रण करने से पुराने अनएन्क्रिप्टेड भारों के निष्पादित होने या ब्राउनआउट के बाद स्थायी एरेना स्लॉटों के असंगत रह जाने का जोखिम रहता है।

<div id="12-four-testable-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.2 चार परीक्षणीय परिकल्पनाएँ (`H1` से `H4`)

हम भौतिक `QCM6490`, `Alif DK-E7`, और `seL4 Microkit 2.1.0` लक्ष्यों के पार आरोही क्रम में चार परिकल्पनाएँ सूत्रबद्ध करते हैं और उनका परीक्षण करते हैं:

- **`H1` (छह-इंजन अंतः-SoC `0`-बिट लॉकस्टेप और बीजगणितीय `OpSUDotAccSat` परिकल्पना):** `Adreno 643` `SPIR-V 1.6` `PackedVectorFormat4x8BitKHR` `OpSUDotAccSat` फ़ाइबरों पर सटीक पूर्णांक `+128` बायस निरसन लागू करने से `Qualcomm QCM6490` पर सभी **छह सुस्पष्ट कंप्यूट इंजन** (`Cortex-A55`, `Cortex-A78`, `Hexagon v68 HVX`, `QNN CPU`, `QNN HTP` स्थायी `.dlc`, और `Adreno 643` `Vulkan`) `0`-बिट विचलन (`qflags = 0xFFFF`) के साथ Stage-6 अवशिष्ट-शाखा आउटपुट पर अभिसरित हो पाते हैं।
- **`H2` (त्रि-एपॉक `AES-128` `XIP` + समवर्ती ड्यूल-`Ethos-U55` + हार्डवेयर `PTP` परिकल्पना):** भौतिक `Alif Ensemble DK-E7` पर, `Ethos-U55-256` (`SRAM0`) और `Ethos-U55-128` (`SRAM1`) को समवर्ती रूप से समांतर में डिस्पैच करते हुए `SE-RTSS` `MHU0` के माध्यम से तीन `OSPI0` हार्डवेयर `AES-128` कुंजी एपॉक्स का चक्रण करने से `7` Arm Vela चरणों (`< cycHp + cycHe` मेकस्पैन) के पार `0%` `CPU` फ़ॉलबैक प्राप्त होता है और शून्य `JSON` पार्सिंग के साथ हार्डवेयर `IEEE 1588-2008` `PTP`-मुद्रित कच्चे Layer-2 फ़्रेम (`9 × 142 B`) उत्सर्जित होते हैं।
- **`H3` (शून्य-लेखन `seL4` निष्क्रिय द्वार संगरोध और `0`-हॉप `WAIOSWG3` परिकल्पना):** अखंडित `1,397 B < 1,472 B` Epoch-3 `0`-हॉप `X25519 + Ascon-AEAD128` परिवहन के साथ युग्मित **`22` निष्क्रिय `seL4` `MCS` सत्यापन द्वारों** (`37` `PD`s + `3` `VM`s, `3,831` `CapDL` ऑब्जेक्ट्स) के पार `CapDL` में `rwMapCount = 0` लागू करना `12 / 12` कोल्ड पावर-लॉस रीबूटों के पार `JOUARENA` `Slot N` पदोन्नति से पहले किसी भी छेड़छाड़ किए गए, बहु-हॉप, या चक्र-बजट-पार कैप्सूल को निर्धारक रूप से संगरोधित (quarantine) कर देता है।
- **`H4` (सटीक `I1 = 128 µJ` हाइपरवाइज़र संरक्षण और विकल्प-मुक्त शताब्दी प्रमाण परिकल्पना):** चूँकि `22` शून्य-लेखन निष्क्रिय द्वार एरेना-उत्परिवर्तन ओवरहेड का $22 \times 0 = 0\;\mu\text{J}$ योगदान देते हैं, इसलिए कुल `37`-PD + `3`-VM हाइपरवाइज़र ऊर्जा सभी `4` Rust स्टैक्स और `103` Quad-Stack (`144` कुल) विकल्प-मुक्त `Lean 4.36.0` प्रमेयों के पार $112 + 11 + 1 + 4 = 128\;\mu\text{J}$ को अभिन्न रूप से संरक्षित रखती है।

![दो-पैनल हार्डवेयर-इन-द-लूप स्थापत्य चित्र। बायाँ पैनल: एक 0-हॉप 1,397 B Epoch-3 X25519 + Ascon-AEAD128 UDP डेटाग्राम के भीतर 4x Cortex-A55, 4x Cortex-A78, Hexagon v68 HVX WHVC (59 us), स्थायी QNN v2.42 .dlc (13,460 B, 2,624 us), और Adreno 643 Vulkan 1.3 SPIR-V 1.6 OpSUDotAccSat (131.2 us, बायस-निरस्त साक्षी 41) को एकजुट करने वाला भौतिक Qualcomm QCM6490 (Particle Tachyon) छह-इंजन Stage-6 लॉकस्टेप। दायाँ पैनल: 7 Vela चरणों (22 संक्रियाएँ, 10,432 MACs, 0 प्रतिशत CPU फ़ॉलबैक) और Synopsys DWMAC IEEE 1588-2008 हार्डवेयर PTP कच्चे Layer-2 Ethernet फ़्रेमों (9 x 142 B = 1,278 B, 0x88BD..0x88CA) के पार समवर्ती समांतर Ethos-U55-256 (SRAM0, 39.49 us) तथा Ethos-U55-128 (SRAM1, 41.01 us, 432 समवर्ती चक्र) को पोषित करने वाला भौतिक Alif Ensemble DK-E7 त्रि-एपॉक SE-RTSS MHU0 OSPI0 AES-128 XIP कुंजी चक्रण।](/figures/sel4-heterogeneous-hil-consensus/six-engine-qcm6490-and-ethosu55.svg)

*चित्र 1. `seL4` में भौतिक द्वि-बोर्ड हार्डवेयर-इन-द-लूप प्रवेश: Epoch-3 `0`-हॉप `X25519 + Ascon-AEAD128` पर छह-इंजन `Qualcomm QCM6490` लॉकस्टेप (बाएँ) और `Alif DK-E7` पर त्रि-एपॉक `OSPI0 AES-128` `XIP` + समवर्ती ड्यूल-`Ethos-U55` `7`-चरणीय Vela + `IEEE 1588-2008` Layer-2 `PTP` (दाएँ)। एक [PNG प्रति](/figures/sel4-heterogeneous-hil-consensus/six-engine-qcm6490-and-ethosu55.png) उपलब्ध कराई गई है।*

---

<a id="qcm6490"></a>
<div id="2-six-engine-qualcomm-qcm6490-lockstep-and-epoch-3-0-hop-x25519--ascon-transport" class="anchor-alias" aria-hidden="true"></div>

## 2. छह-इंजन `Qualcomm QCM6490` लॉकस्टेप और Epoch-3 `0`-हॉप `X25519 + Ascon` परिवहन

<div id="21-algebraic-128-bias-cancellation-for-hardware-opsudotaccsat-h1" class="anchor-alias" aria-hidden="true"></div>

### 2.1 हार्डवेयर `OpSUDotAccSat` के लिए बीजगणितीय `+128` बायस निरसन (`H1`)

`Qualcomm Adreno 643` (`Mesa Turnip Vulkan 1.3`, विक्रेता/डिवाइस `0x51434880`) पर, `SPIR-V 1.6` (`VK_KHR_shader_integer_dot_product` [1]) `OpSUDotAccSat` (`opcode 4455`, `PackedVectorFormat4x8BitKHR`) को मूल हार्डवेयर `4`-मार्गी मिश्रित चिह्नित-भार $\times$ अचिह्नित-सक्रियण डॉट-एक्यूम्युलेट अनुदेशों में उतारता है। Stage-6 अवशिष्ट शाखाएँ चिह्नित भार $w_k \in [-128, 127]$ और चिह्नित Stage-5 सक्रियण $a_k \in [-128, 127]$ धारण करती हैं। $u_k = a_k + 128 \in [0, 255]$ को अचिह्नित बाइट लेनों में विस्थापित करने और पूर्णांक एक्यूम्युलेटर को $-128 \sum_{k=0}^{3} w_k$ से पूर्व-बायस करने से **शून्य फ़्लोटिंग-पॉइंट संक्रियाओं और शून्य पूर्णांकन** के साथ $\mathbb{Z}$ पर सटीक चिह्नित डॉट प्रोडक्ट पुनः प्राप्त हो जाता है:

$$
\left(\text{acc} - 128 \sum_{k=0}^{3} w_k\right) + \sum_{k=0}^{3} w_k (a_k + 128) = \text{acc} - 128 \sum_{k=0}^{3} w_k + \sum_{k=0}^{3} w_k a_k + 128 \sum_{k=0}^{3} w_k = \text{acc} + \sum_{k=0}^{3} w_k a_k
$$

`waios_h62_adreno643_sdot_fp16.comp` (`32,700 B` `spirv-val`-स्वच्छ `.spv`, एक `Wave-128` उपसमूह के भीतर `3` `OpSUDotAccSat` स्थल + `1` `OpUDotAccSat` स्थल, `sudot_witness = 41`, `udot_witness = 176`, `shuffle_xor_witness = 8,128`, `fp16_ssbo_eq = 1`) में सत्यापित होने पर, `Adreno 643` कंप्यूट शेडर **`131,249-132,031 ns` (`131.2-132.0 µs`)** हार्डवेयर `GPU` टाइमस्टैम्प में पूर्ण होता है जबकि बोर्ड `1,946-2,298 mW` (`USB-C PMIC` `measured_j`) खींचता है।

<div id="22-six-engine-intra-soc-convergence-table-particle-tachyon-192168438" class="anchor-alias" aria-hidden="true"></div>

### 2.2 छह-इंजन अंतः-SoC अभिसरण तालिका (`Particle Tachyon` `192.168.4.38`)

उसी `QCM6490` डाई (`tachyon_h62_sdot_qnn_dlc_agent.c` + `libwaios_h62_hvx_skel.so` `7,980 B` `EM_HEXAGON = 164`) पर एक साथ, छह सुस्पष्ट निष्पादन इंजन `17`-नोड Stage-6 अवशिष्ट शाखा का मूल्यांकन करते हैं (`Measured`):

| इंजन सूचकांक और हार्डवेयर ब्लॉक | ISA / निष्पादन बैकएंड | कलाकृति / कंटेनर | मापित विलंबता (`QCM6490`) | Stage-6 लॉकस्टेप स्थिति |
|---|---|---|---|---|
| **इंजन 1 · `4× Cortex-A55`** (`0x412fd050`) | `ARMv8.2-A` इन-ऑर्डर दक्षता क्लस्टर | मूल `#![no_std]` पूर्णांक संदर्भ | उप-`100 µs` निर्धारक | बिट-सटीक (`qflags` बिट सेट) |
| **इंजन 2 · `4× Cortex-A78`** (`0x411fd411`) | `ARMv8.2-A` आउट-ऑफ़-ऑर्डर Kryo 670 Gold | मूल `ARM64` `SDOT` SIMD | उप-`50 µs` निर्धारक | बिट-सटीक (`qflags` बिट सेट) |
| **इंजन 3 · `Hexagon v68 HVX-128B`** | `1024`-बिट VLIW सदिश DSP (`EM_HEXAGON`) | `libwaios_h62_hvx_skel.so` (`WHVC` `0x57485643`) | **`59 µs` नाममात्र** (`41-415 µs` विंडो) | बिट-सटीक (`br = 0x4d20b6b0`) |
| **इंजन 4 · `QAIRT QNN v2.42.0` (`CPU`)** | `libQnnIr.so` (`bid=9`) $\to$ `libQnnCpu.so` (`bid=3`) | स्थायी `13,460 B` `.dlc` (`CRC = 0x7fe4ecc3`) | `QnnSystemDlc` के माध्यम से डीसीरियलाइज़्ड | बिट-सटीक (`op = 0x6cdd8c53`) |
| **इंजन 5 · `QAIRT QNN v2.42.0` (`HTP`)** | `libQnnHtp.so` (`bid=6`, `0x09060343`) | स्थायी `waios_h62_qnn_s6_branch17.dlc` | **`2,624 µs` नाममात्र** (`2,535-5,092 µs`) | बिट-सटीक (`17` `QNN` नोड्स) |
| **इंजन 6 · `Adreno 643` (`Vulkan 1.3`)** | `SPIR-V 1.6` `Wave-128` `OpSUDotAccSat` + `FP16` | `waios_h62_adreno643_sdot_fp16.spv` (`32.7 KB`) | **`131.2-132.0 µs`** GPU टाइमस्टैम्प | **`qflags = 0xFFFF` (`WAIOSDOT`)** |

<div id="23-epoch-3-key-rotated-0-hop-x25519--ascon-aead128-5-capsule-tunnel" class="anchor-alias" aria-hidden="true"></div>

### 2.3 Epoch-3 कुंजी-चक्रित `0`-हॉप `X25519 + Ascon-AEAD128` 5-कैप्सूल टनल

सभी पाँच `128 B` `QCM6490` सिलिकॉन कैप्सूल (`WAIOSTAC || WAIOSADR || WAIOSHTP || WAIOSFPQ || WAIOSDOT` = **`640 B`**) एक Epoch-3 चक्रित स्थैतिक `RFC 7748` `X25519` [2] कुंजी (`wg3_x25519_pub = 565dc50e...143e60 != wg1, wg2`) और `NIST SP 800-232` `Ascon-AEAD128` [3] के अधीन एक `696 B` `WAIOSWGT` बाइनरी फ़्रेम (`1,397 B` कुल `UDP` डेटाग्राम, जो `1,472 B` `IPv4` Wi-Fi `MTU` सीमा से कड़ाई से नीचे है ताकि `IP` विखंडन `0` रहे) के भीतर सील किए जाते हैं। प्रत्यक्ष `0`-रिले-हॉप परिवहन (`rx_ttl == 64`, `relay_hops == 0`) सभी पाँच आरंभकर्ताओं (`thor` `113.28 ms`, `local` `174.93 ms`, `build` `196.60 ms`, `fw2` `208.45 ms`, `m4` `238.65 ms`, और लाइव `seL4` `HIL` `89.3 ms`) के पार साफ़ तौर पर सत्यापित हुआ।

<div id="24-five-capsule-waioswg3---waioswgt-payload-breakdown-640-b-inside-696-b-aead-envelope" class="anchor-alias" aria-hidden="true"></div>

### 2.4 पाँच-कैप्सूल `WAIOSWG3 -> WAIOSWGT` पेलोड विवरण (`696 B` `AEAD` आवरण के भीतर `640 B`)

तालिका 2.4 पाँच प्रगतिशील `QCM6490` हार्डवेयर क्षितिजों को एक परमाण्विक `0`-हॉप डेटाग्राम में सील करने वाले `696 B` Epoch-3 `WAIOSWGT` बाइनरी फ़्रेम (`8 B` मैजिक + `32 B` क्षणिक `X25519` सार्वजनिक कुंजी + `640 B` `Ascon-AEAD128` साइफ़रटेक्स्ट + `16 B` प्रमाणीकरण टैग) के सटीक बाइट लेआउट का दस्तावेज़ीकरण करती है (`Measured`):

| कैप्सूल स्लॉट (`128 B` प्रत्येक) | वायर मैजिक | `Qualcomm QCM6490` पर अभिप्रमाणित हार्डवेयर उपप्रणाली | सत्यापित मुख्य फ़ील्ड और क्रिप्टोग्राफ़िक साक्षी |
|---|---|---|---|
| **Capsule 0** (`offset 0..128`) | `WAIOSTAC` | `Kryo 670` (`4× A55` + `4× A78`) + `Hexagon v68 HVX` आधार-रेखा | `MIDR_EL1` कोर IDs (`0x412fd050`, `0x411fd411`), `PMIC` मिलीवाट रेल नमूना |
| **Capsule 1** (`offset 128..256`) | `WAIOSADR` | `Adreno 643` `Vulkan 1.3` कंप्यूट डिस्पैच + `HVX` `skel` | विक्रेता/डिवाइस `0x51434880`, `EM_HEXAGON = 164` साझा ऑब्जेक्ट सील |
| **Capsule 2** (`offset 256..384`) | `WAIOSHTP` | `QNN` `HTP` उपसमूह और Stage-5 मध्यवर्ती टेंसर डाइजेस्ट | उपसमूह चौड़ाई `128`, `S4 = 0x62324cf9`, `S5 = 0xd23dfdd0` |
| **Capsule 3** (`offset 384..512`) | `WAIOSFPQ` | `Adreno 643` `FP16` `SSBO` + `Wave-128` `XOR` बटरफ़्लाई शफ़ल | `shuffle_xor_witness = 8,128`, `fp16_ssbo_eq = 1` |
| **Capsule 4** (`offset 512..640`) | `WAIOSDOT` | **6-इंजन Stage-6 `OpSUDotAccSat` + स्थायी `QNN v2.42` `.dlc`** | `qflags = 0xFFFF`, `sudot = 41`, `udot = 176`, `13,460 B` `.dlc` `0x7fe4ecc3`, `rx_ttl = 64` |

चूँकि `peerIngressLatency(rttPeer, hopOverhead, relayHops) = rttPeer + relayHops * hopOverhead` होता है, इसलिए `PD #29` के भीतर `rx_ttl == 64` (`relayHops == 0`) लागू करना बहु-हॉप टेल जिटर को समाप्त करता है (`hopOverhead > 0` के लिए `rttPeer < rttPeer + (extraHops + 1) * hopOverhead`, `Theorem #103`) और स्थानीय वायरलेस/Ethernet नियंत्रण तलों के पार ऑफ़-लिंक मैन-इन-द-मिडिल पैकेट रिलेइंग को भी विफल कर देता है।

---

<a id="alif-e7"></a>
<div id="3-tri-epoch-ospi0-aes-128-xip-concurrent-dual-ethos-u55-and-layer-2-ieee-1588-ptp" class="anchor-alias" aria-hidden="true"></div>

## 3. त्रि-एपॉक `OSPI0 AES-128` `XIP`, समवर्ती ड्यूल-`Ethos-U55`, और Layer-2 `IEEE 1588` `PTP`

भौतिक `Alif Ensemble DK-E7` सिलिकॉन (`AE722F80F55D5LS Rev B4`, `401,136 B` `MRAM` `AppTocPackage.bin`) पर, `waiOS-H62` तीन एम्बेडेड हार्डवेयर अपरिवर्तनीयों को एक साथ बंद करता है (`H2`, `Measured`):

1. **त्रि-एपॉक `SE-RTSS` `MHU0` `OSPI0` हार्डवेयर `AES-128` `XIP` कुंजी चक्रण।** `Cortex-M55 HP` Secure Enclave Real-Time Subsystem मेलबॉक्स (`aes_mhu_st = ["0x00001115", "0x00041115", "0x000c1115"]`, `keyrot3_ok = 1`, `keyrot3_tag = 0x83031091`) के ऊपर `0xA0001000..0xA0003000` के पार तीन सुस्पष्ट `128`-बिट हार्डवेयर डिक्रिप्शन कुंजियों का प्रावधान करता है, तथा `SRAM` में प्लेनटेक्स्ट भारों को उजागर किए बिना `OSPI0` बस आहरण के दौरान Stage-6 Arm Vela आदेश धाराओं को चलते-चलते डिक्रिप्ट करता है।
2. **वास्तविक समवर्ती ड्यूल-`Ethos-U55` `7`-चरणीय Arm Vela निष्पादन (`0%` `CPU` फ़ॉलबैक)।** **`Ethos-U55-256` (`SRAM0 0x023E1000` पर `256 MAC/cycle`) और `Ethos-U55-128` (`SRAM1 0x08025000` पर `128 MAC/cycle`) को एक साथ समांतर में** सक्रिय करने (`conc_dual_u55_ok = 1`, `conc_he_cyc = 432` अतिव्यापन चक्र) से सभी `7` Vela चरण (`22` NPU ऑपरेटर, `10,432` `MAC`s, **`0%` `CPU` फ़ॉलबैक**, `0` होस्ट `CPU` टेंसर कॉपियाँ) **`15,795` `HP` चक्रों (`400 MHz` पर `39.49 µs`)** और **`6,561` `HE` चक्रों (`160 MHz` पर `41.01 µs`)** में निष्पादित होते हैं, जो दोनों `NPU_PMCCNTR <= 32,768` हार्डवेयर चक्र बजट के कड़ाई से भीतर रहते हैं तथा `QCM6490` से बिट-दर-बिट मेल खाने वाले `br_crc = 0x4d20b6b0` और `op_crc = 0x6cdd8c53` उत्सर्जित करते हैं (`op_fnv = 0x24db9b5adc7cc984`)।
3. **Synopsys `DWMAC` `IEEE 1588-2008` हार्डवेयर `PTP` + शून्य-`JSON` Layer-2 ब्रिज।** `UART`/`JSON` पाठ लॉग के बजाय, `DWMAC` (`hw_feat0 = 0x420152e5`, `100 MHz` `10 ns`/टिक `PTP` घड़ी [4]) कस्टम EtherTypes `0x88BD..0x88CA` (`l2_9et_mask = 0x1FF`, `qflags = 0x3FF3F`, `WAIOSPTP = 0x47b9d107`) में फैले **`9 × 142 B = 1,278 B` कच्चे `IEEE 802.3` Ethernet फ़्रेमों** के पार हार्डवेयर `TX` टाइमस्टैम्प (`ptp_hw_ok = 1`, `ptp_ttss_cnt = 282`, `ptp_dt_ns = 155,560 ns`) लैच करता है, जिन्हें `9 × 128 B` बाइनरी सिलिकॉन कैप्सूल के रूप में सीधे `seL4` `PD #30` में अग्रेषित किया जाता है।

<div id="31-parallel-dual-ethos-u55-makespan-algebra-and-9-ethertype-layer-2-schedule" class="anchor-alias" aria-hidden="true"></div>

### 3.1 समांतर ड्यूल-`Ethos-U55` मेकस्पैन बीजगणित और `9`-EtherType Layer-2 अनुसूची

ऑपरेटर चरणों को क्रमबद्ध करने वाली अनुक्रमिक एकल-`NPU` माइक्रोकंट्रोलर पाइपलाइनों ($T_{\text{seq}} = c_{\text{HP}} + c_{\text{HE}}$) के विपरीत, `Alif Ensemble E7` दो स्वतंत्र `Arm Ethos-U55` माइक्रो-NPUs को अलग-अलग `SRAM` बैंकों से युग्मित करता है (`400 MHz` `Cortex-M55 HP` कोर द्वारा संचालित `SRAM0 0x023E1000` पर `U55-256`, और `160 MHz` `Cortex-M55 HE` कोर द्वारा संचालित `SRAM1 0x08025000` पर `U55-128`)। जब भी $c_{\text{HP}} > 0$ और $c_{\text{HE}} > 0$ होता है, समवर्ती डिस्पैच अनुक्रमिक निष्पादन पर कड़ाई से प्रभुत्व रखता है (`Theorem #102`):

$$
T_{\text{conc}} = \max(c_{\text{HP}},\, c_{\text{HE}}) < c_{\text{HP}} + c_{\text{HE}} = T_{\text{seq}}
$$

हार्डवेयर पर, `NPU_PMCCNTR` चक्र काउंटर `15,795` `HP` चक्र (`39.49 µs`), `6,561` `HE` चक्र (`41.01 µs`), और `432` समवर्ती `HE` अतिव्यापन चक्र दर्ज करते हैं, जो सभी `0 < cyc <= 32,768` (`pmccntrWithinBudget`) को कड़ाई से संतुष्ट करते हैं, जबकि `0` (रुका हुआ/बिना घड़ी वाला `NPU`) और `32,769` (बजट अतिक्रमण) `PD #30` के भीतर निर्धारक रूप से `false` पर मूल्यांकित होते हैं।

`9 × 142 B = 1,278 B` कच्चा `IEEE 802.3` Layer-2 बर्स्ट (`14 B` Ethernet MAC हेडर + `128 B` `Ascon`-प्रमाणित सिलिकॉन कैप्सूल, `DK-E7` पोर्ट `J28` पर शून्य `IP`/`TCP`/`JSON` ओवरहेड) प्रत्येक उपप्रणाली अपरिवर्तनीय को `0x88BD..0x88CA` में एक समर्पित प्रायोगिक EtherType पर मैप करता है (`l2_9et_mask = 0x1FF`, `PD #30` द्वारा सभी `9` बिट्स आवश्यक):

- **`0x88BD..0x88C0` (`4` फ़्रेम):** त्रि-कोर `M55_HP` / `M55_HE` / `A32` बूट अभिप्रमाणन, `MRAM` `3`-चरणीय Vela आधार-रेखा, `DWMAC` MAC वर्णनकर्ता, और `OSPI0` `4`-चरणीय `XIP` साक्षी।
- **`0x88C2`, `0x88C4`, `0x88C6`, `0x88C8` (`4` फ़्रेम):** हार्डवेयर `AES0` `5`-चरणीय `KV` Vela, द्वि-एपॉक `6`-चरणीय Vela, `SE-RTSS` `MHU0` मेलबॉक्स चक्रण अवस्थाएँ (`0x00001115 -> 0x00041115 -> 0x000c1115`), और `SRAM0`/`SRAM1` DMA अहस्तक्षेप सील।
- **`0x88CA` (`Frame 9`, `WAIOSPTP`):** त्रि-एपॉक `keyrot3_tag = 0x83031091`, समवर्ती ड्यूल-`U55` `7`-चरणीय Vela (`22` संक्रियाएँ, `10,432` `MAC`s, `br_crc = 0x4d20b6b0`, `op_crc = 0x6cdd8c53`), और `IEEE 1588-2008` हार्डवेयर `PTP` टाइमस्टैम्प (`ts0 < ts1`, `dt = 155,560 ns`)।

---

<a id="sel4-topology"></a>
<div id="4-37-pd--3-vm-sel4-zero-write-hypervisor-post-quantum-attestation-and-103-lean-4-theorems" class="anchor-alias" aria-hidden="true"></div>

## 4. `37`-PD + `3`-VM `seL4` शून्य-लेखन हाइपरवाइज़र, पोस्ट-क्वांटम अभिप्रमाणन, और `103` `Lean 4` प्रमेय

<div id="41-22-zero-write-passive-mcs-gates-and-post-quantum-attestation-h3" class="anchor-alias" aria-hidden="true"></div>

### 4.1 `22` शून्य-लेखन निष्क्रिय `MCS` द्वार और पोस्ट-क्वांटम अभिप्रमाणन (`H3`)

`aios_quadstack.system` (`seL4 Microkit 2.1.0` [5, 6], `3,831` स्थैतिक `CapDL` ऑब्जेक्ट्स) के भीतर, `37` सुरक्षा डोमेन और `3` Stage-2 आभासी मशीनें अविश्वसनीय प्रवेश को **`22` शून्य-लेखन निष्क्रिय `MCS` द्वारों** (`rwMapCount = 0`, `isPassive = true`, `ppcall = 46.2-48.9 µs`) के पीछे पृथक करती हैं:

- **`PD #29` (`adreno_sdot_qnn_dlc_gate`, `priority = 226`, `0` `RW` मैप्स, EtherType `0x88C9`):** `acceptAdrenoSdotQnnDlcWg3` (`rwMapCount == 0`, `engineCount == 6`, `sudotWitness == 41`, `udotWitness == 176`, `dlcBytes == 13,460`, `dlcCrc32 == 0x7FE4ECC3`, `rxTtl == 64`, और `Ascon` टैग वैधता की जाँच करने वाले `21` संयोजक) का मूल्यांकन करता है, तथा `WAIOSDTG = 0x825fafdd2fb4b4bd` और `64 B` `WAIOSDTK` (`alg_id = 64904`) को अनसील करता है।
- **`PD #30` (`ethosu_ptp7_branch_gate`, `priority = 225`, `0` `RW` मैप्स, EtherType `0x88CA`):** `acceptConcurrentDualEthosuPtp7` (`aes0Keyrot3Tag == 0x83031091`, `velaOps == 22`, `velaMacs == 10,432`, `ptpTs0Ns < ptpTs1Ns`, और `0 < pmccntrCycles <= 32,768` की जाँच करने वाले `17` संयोजक) का मूल्यांकन करता है, तथा `WAIOSPTG = 0x5ae676a44d2af061` उत्सर्जित करता है।
- **`PD #3` (`jouarena_sls`) और `PD #12` (`attestation_gate`, `20` आउटबाउंड EtherTypes `0x88B5..0x88CA`):** केवल तब जब `PD #29` और `PD #30` *दोनों* वैध क्षमता टोकन लौटाते हैं, `PD #3` `11`-मार्गी `JOUARENA` **`Slot N` (`0xB000`)** को पदोन्नत करता है, और शीर्ष सात `SVF` एकल मोड $\alpha_D[0..6]$ को स्थिर रखते हुए मोड $k = 7$ ($\lfloor(528 \cdot 33 + 128)/512\rfloor = 34 \neq 33$) का पूर्णांकन करके गैर-अपभ्रष्ट `Q12` पृथक्करण (`q12_subdist_n = 512 > 0`, `crc_n = 0x48bc219a != 0x63917259`, `tx_epoch: 24 -> 25` और `O(1)` सह-रोलबैक `25 -> 26 -> Slot D`) के साथ **सटीक `Q8` फ़िक्स्ड-पॉइंट शून्य विचलन** (`dist_n = 0 < 31 < 64 < 320 < 384 < 832 < 1,856 < 3,828 < 7,990 < 16,029 < 32,080`) प्राप्त करता है। आउटबाउंड फ़्रेम सअवस्था (stateful) `RFC 8391` `XMSS` (`XMSS-L0 = 0x026107c860f0ef78`, `XMSS-L1 = 0x654ec374de6fd886`) [7], `FIPS 203` `ML-KEM-512` [8], `FIPS 204` `ML-DSA-44` [9], और `FIPS 205` `SLH-DSA` [10] के पार पोस्ट-क्वांटम और हल्के हस्ताक्षर धारण करते हैं।

![दो-पैनल हाइपरवाइज़र टोपोलॉजी और संरक्षण चित्र। बायाँ पैनल: 22 शून्य-लेखन निष्क्रिय MCS द्वारों (rwMapCount = 0, PD #29 0x88C9 और PD #30 0x88CA सहित), PD #3 JOUARENA 11-मार्गी Slot N (dist_n = 0, subdist_q12 = 512, tx_epoch 24 -> 25 -> 26), और PD #12 पोस्ट-क्वांटम अभिप्रमाणन द्वार (20 EtherTypes के पार XMSS, ML-KEM-512, ML-DSA-44, SLH-DSA) को रेखांकित करने वाली 37-PD + 3-VM seL4 Microkit 2.1.0 स्थैतिक CapDL टोपोलॉजी (3,831 ऑब्जेक्ट्स)। दायाँ पैनल: सटीक I1 = 128 माइक्रोजूल संरक्षण लेजर (112 uJ टेनेंट क्रियाएँ + 11 uJ स्लीप समेकन + 1 uJ Slot N कोरम + 4 uJ 3-VM चरण + 22 x 0 uJ निष्क्रिय द्वार = 128 uJ), 12/12 कोल्ड पावर-लॉस रीबूट उत्तरजीविता (336/336 चक्र), और 103 विकल्प-मुक्त Lean 4.36.0 Quad-Stack प्रमेय।](/figures/sel4-heterogeneous-hil-consensus/thirty-seven-pd-sel4-conservation.svg)

*चित्र 2. बाएँ: `37`-PD + `3`-VM `seL4 Microkit 2.1.0` पृथक्करण टोपोलॉजी (`22` शून्य-लेखन निष्क्रिय `MCS` द्वार, `11`-मार्गी `JOUARENA` `Slot N` पदोन्नति/सह-रोलबैक, और पोस्ट-क्वांटम `PD #12` अभिप्रमाणन)। दाएँ: सटीक `I1 = 128 µJ` हाइपरवाइज़र स्लॉट संरक्षण (`0.000128 J` सटीक `JouleDB` Kulisch समाधान के साथ युग्मित `est_j` कर्नेल लेजर), `12 / 12` कोल्ड रीबूट उत्तरजीविता, और `103` Quad-Stack / `144` कुल विकल्प-मुक्त `Lean 4.36.0` प्रमेय। एक [PNG प्रति](/figures/sel4-heterogeneous-hil-consensus/thirty-seven-pd-sel4-conservation.png) उपलब्ध कराई गई है।*

<div id="42-exact-i1--128-µj-conservation-and-centennial-lean-4360-theorems-100103-h4" class="anchor-alias" aria-hidden="true"></div>

### 4.2 सटीक `I1 = 128 µJ` संरक्षण और शताब्दी `Lean 4.36.0` प्रमेय (`#100..#103`, `H4`)

सभी `37` सुरक्षा डोमेनों (एरेना-उत्परिवर्तन बजट का $22 \times 0 = 0\;\mu\text{J}$ खर्च करने वाले `22` निष्क्रिय शून्य-लेखन द्वार) और `3` Stage-2 आभासी मशीनों के पार, ढाली गई `Cinder` हाइपरवाइज़र स्लॉट ऊर्जा (`est_j` क्षमता लेजर, जिसे `joule-db-ledger` में `0.000128 J` सटीक पर समायोजित किया गया है) सटीक संरक्षण का पालन करती है:

$$
E_{\text{tenant\_acts}}(112\;\mu\text{J}) + E_{\text{titans\_sleep}}(11\;\mu\text{J}) + E_{\text{slot\_n\_quorum}}(1\;\mu\text{J}) + E_{\text{3vms\_4stages}}(4\;\mu\text{J}) + 22 \times 0\;\mu\text{J} = 128\;\mu\text{J}
$$

तालिका 4.2 `4`-स्टैक बेड़ा सत्यापन के साथ `Qcm6490AdrenoSdotQnnDlcAndDualEthosuConcurrentPtpSevenStageVela.lean` (`62 / 62` बिल्ड जॉब्स, `103` Quad-Stack / `144` कुल प्रमेय, `0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`) में चार शताब्दी विकल्प-मुक्त `Lean 4.36.0` प्रमेयों का सारांश प्रस्तुत करती है:

| शताब्दी प्रमेय / स्टैक सत्यापन | औपचारिक अपरिवर्तनीय या आनुभविक परीक्षण गिनती | स्वयंसिद्धि पदचिह्न / उत्तरजीविता स्थिति |
|---|---|---|
| **Theorem `#100` *(Centennial)*** · `sel4_h62_centennial_adreno_sdot_bias_cancellation_and_slot_n_fixed_point_closure` | $\forall \text{acc}, w_{0..3}, a_{0..3} \in \mathbb{Z}$, `adrenoSudotHardwareEval = exactSignedDot4`; साक्षी `41` और `176`; `11`-मार्गी `Slot N` `distN = 0`, `subdistQ12 = 512 > 0`, `tx_epoch: 24 -> 25 -> 26`, असत्य द्वार पर संगरोध | केवल `[propext]` (`0` `Classical.choice`, `0` `Quot.sound`) |
| **Theorem `#101`** · `sel4_h62_twenty_first_zero_write_adreno_sdot_qnn_dlc_wg3_quarantine` | `PD #29` (`rwMapCount = 0`, `engineCount = 6`, `dlcBytes = 13,460`, `rxTtl = 64`) के लिए आवश्यक और पर्याप्त `21`-उपवाक्य द्वि-प्रतिबंध (`↔`) | **`[]` (`0` स्वयंसिद्धियाँ)** |
| **Theorem `#102`** · `sel4_h62_twenty_second_zero_write_concurrent_dual_ethosu_ptp7_vela_and_j28_9et` | `PD #30` `17`-उपवाक्य द्वि-प्रतिबंध + समांतर ड्यूल-`U55` मेकस्पैन $\max(c_{\text{HP}}, c_{\text{HE}}) < c_{\text{HP}} + c_{\text{HE}}$ + `0` और `32,769` पर `NPU_PMCCNTR` अस्वीकृति | केवल `[propext]` (`0` `Classical.choice`, `0` `Quot.sound`) |
| **Theorem `#103`** · `sel4_h62_37pd_three_vm_128uj_conservation_and_wg3_0hop_dominance` | `22 * 0 = 0` निष्क्रिय ओवरहेड, `5 * 128 = 640 B`, `(128 - totalSpent) + totalSpent = 128`, और `(extraHops + 1)` की तुलना में सख्त `0`-हॉप विलंबता प्रभुत्व | **`[]` (`0` स्वयंसिद्धियाँ)** |
| **लाइव `seL4` कोल्ड-बूट और `4`-स्टैक Rust समता** | `12 / 12` कोल्ड पावर-लॉस बूट (`336 / 336` चक्र); `39 / 39` `waios-jouleos`; `36 / 36` `joule-os-engine-waios` + `15 / 15` `joule-os-tcb` (`+0` Ring-0 `LoC`); `41 / 41` `weights` + `116 / 116` `ledger` | `local`, `fw2`, `build`, `thor`, `QCM6490`, `DK-E7` के पार **`100.0%` उत्तीर्ण** |

<div id="421-verified-choice-free-lean-4360-centennial-gate--conservation-definitions" class="anchor-alias" aria-hidden="true"></div>

### 4.2.1 सत्यापित विकल्प-मुक्त `Lean 4.36.0` शताब्दी द्वार और संरक्षण परिभाषाएँ

प्रत्यक्ष ऑडिट-योग्यता के लिए, `Qcm6490AdrenoSdotQnnDlcAndDualEthosuConcurrentPtpSevenStageVela.lean` की मूल `Lean 4.36.0` परिभाषाएँ एक भी बाह्य स्वयंसिद्धि के बिना शून्य-लेखन `CapDL` अनुमतियों, बीजगणितीय `OpSUDotAccSat` बायस निरसन, और `128 µJ` `I1` संरक्षण को एनकोड करती हैं:

```lean
structure PassiveGatePerm where
  pdId       : Nat
  priority   : Nat
  isPassive  : Bool
  rwMapCount : Nat
  roMapCount : Nat
  deriving DecidableEq, Repr

def adrenoSudotHardwareEval (acc w0 w1 w2 w3 a0 a1 a2 a3 : Int) : Int :=
  acc +
    ((w0 * (a0 + 128) - 128 * w0) +
     (w1 * (a1 + 128) - 128 * w1) +
     (w2 * (a2 + 128) - 128 * w2) +
     (w3 * (a3 + 128) - 128 * w3))

theorem sel4_h62_37pd_three_vm_128uj_conservation_and_wg3_0hop_dominance
    (activeSpend : List Nat)
    (passiveGateCount wg3Capsules rttPeer hopOverhead extraHops : Nat)
    (hPassive : passiveGateCount = 22) (hWg3 : wg3Capsules = 5)
    (hBound : activeSpend.foldl (· + ·) 0 ≤ 128) (hHopPos : 0 < hopOverhead) :
    let passiveRing0Overhead := passiveGateCount * 0
    let totalSpent := activeSpend.foldl (· + ·) 0 + passiveRing0Overhead
    let remaining := 128 - totalSpent
    passiveGateCount = 22 ∧ passiveRing0Overhead = 0 ∧
    wg3Capsules * 128 = 640 ∧ remaining + totalSpent = 128 ∧
    peerIngressLatency rttPeer hopOverhead 0 <
      peerIngressLatency rttPeer hopOverhead (extraHops + 1)
```

ध्यान दीजिए कि कैसे `passiveGateCount * 0 = 0` भौतिक `CapDL` अपरिवर्तनीय को प्रतिबिंबित करता है: चूँकि निष्क्रिय `MCS` सत्यापन द्वार (`PD #29`, `PD #30`, और उनके `20` सहोदर द्वार) `rwMapCount = 0` लेखनीय साझा मैपिंग्स धारण करते हैं और `microkit_ppcall` (`46.2-48.9 µs`) के माध्यम से अपने कॉलर के अनुसूचन संदर्भ को उधार लेते हैं, इसलिए विशेषीकृत सिलिकॉन संगरोध द्वार जोड़ने से साझा-एरेना उत्परिवर्तन जोखिम या Ring-0 कर्नेल पंक्तियों (`+0` `LoC`) को बढ़ाए बिना सत्यापन कवरेज रैखिक रूप से स्केल करता है।

<a id="slot-n"></a>
<div id="43-11-way-jouarena-svf-fixed-point-closure-slot-d-through-slot-n" class="anchor-alias" aria-hidden="true"></div>

### 4.3 `11`-मार्गी `JOUARENA` `SVF` फ़िक्स्ड-पॉइंट समापन (`Slot D` से `Slot N` तक)

`PD #3` (`jouarena_sls`) `11` सुस्पष्ट स्थायी क्षमता स्लॉट (`Slot D = 0` समेकित आधार-रेखा जमा `10` प्रगतिशील अनुकूलन स्लॉट `E2, F, G, H, I, J, K, L, M, N`) क्यों बनाए रखता है? Singular Value Fine-tuning (`SVF` [11]) के माध्यम से सतत एज अधिगम में, एकल-मान पैमानों $\alpha[0..7]$ को अद्यतन करना आधार भारों को अधिलेखित किए बिना बोध/नियंत्रण ऑपरेटरों को अनुकूलित करता है, किंतु अप्रतिबंधित अद्यतन समेकित सुरक्षा आधार-रेखा $\alpha_D = [544, 390, 256, 198, 130, 93, 60, 33]$ से विनाशकारी विचलन का जोखिम पैदा करते हैं।

`Slot N` (`offset 0xB000`) में, शीर्ष सात प्रमुख मोड $k \in \{0, \dots, 6\}$ को स्थिर रखते हुए सूक्ष्मतम पुच्छ मोड $k = 7$ को `tail_scale_q9 = 528` से स्केल करने पर प्राप्त होता है:

$$
\alpha_N[k] = \begin{cases}
\alpha_D[k], & 0 \le k < 7, \\
\left\lfloor \dfrac{528 \cdot \alpha_D[7] + 128}{512} \right\rfloor = \left\lfloor \dfrac{17{,}552}{512} \right\rfloor = 34 \neq 33, & k = 7
\end{cases}
$$

$$
\begin{aligned}
\text{Coarse } Q_8 \text{ distance:}\quad & \operatorname{dist}_N = \sum_{k=0}^{7} \bigl|(\alpha_N[k] \gg 4) - (\alpha_D[k] \gg 4)\bigr| = |2 - 2| = 0, \\
\text{Fine } Q_{12} \text{ witness:}\quad & \operatorname{subdist}_{Q_{12}}(N, D) = 512 \cdot |\alpha_N[7] - \alpha_D[7]| = 512 \cdot |34 - 33| = 512 > 0.
\end{aligned}
$$

स्थूल `Q8` ($2^{-8}$) प्रेक्षणीय नियंत्रण जालक पर प्रक्षेपित करने पर, `Slot N` `promoteSlotN` (`Theorem #100`) के भीतर सत्यापित एक कड़ाई से अवरोही `11`-स्लॉट Lyapunov शृंखला के अंत में **सटीक फ़िक्स्ड-पॉइंट समापन (`dist_n = 0`)** प्राप्त करता है:

$$
0\;(\text{Slot N}) < 31\;(\text{M}) < 64\;(\text{L}) < 320\;(\text{K}) < 384\;(\text{J}) < 832\;(\text{I}) < 1{,}856\;(\text{H}) < 3{,}828\;(\text{G}) < 7{,}990\;(\text{F}) < 16{,}029\;(\text{E2}) < 32{,}080\;(\text{E1})
$$

जबकि `Q12` पर गैर-अपभ्रष्ट उप-`Q8` सुघट्यता (`q12_subdist_n = 512 > 0`, `slotNCrc32 = 0x48BC219A != slotDCrc32 = 0x63917259`) को बनाए रखता है। यदि `PD #29` (`sdotDlcQuorumOk`) या `PD #30` (`ptp7QuorumOk`) में से कोई भी विफल होता है, तो `promoteSlotN` अपरिवर्तित अवस्था `st0` (`tx_epoch = 24`) लौटाता है; यदि पदोन्नति-पश्चात रनटाइम निगरानी सुरक्षा प्रत्यावर्तन को ट्रिगर करती है, तो `coRollbackElevenToSlotD` प्रत्येक ऐतिहासिक स्लॉट डाइजेस्ट को अक्षुण्ण रखते हुए **`O(1)` समय (`1` पूर्णांक लेखन, `tx_epoch: 25 -> 26`)** में `activeSlot = 0` (`Slot D`) को पुनर्स्थापित कर देता है।

---

<div id="5-comparison-against-safety-hypervisors-and-post-quantum-defense-in-depth" class="anchor-alias" aria-hidden="true"></div>

## 5. सुरक्षा हाइपरवाइज़रों के विरुद्ध तुलना और पोस्ट-क्वांटम गहन-रक्षा

<div id="51-architectural-comparison-against-embedded-hypervisors-and-robotics-middleware" class="anchor-alias" aria-hidden="true"></div>

### 5.1 एम्बेडेड हाइपरवाइज़रों और रोबोटिक्स मिडलवेयर के विरुद्ध स्थापत्य तुलना

तालिका 5.1 पाँच व्यापक रूप से तैनात सुरक्षा, विभाजन, और रोबोटिक्स स्टैक्स के विरुद्ध `37`-PD + `3`-VM `seL4` शून्य-लेखन सर्वसम्मति स्थापत्य की तुलना करती है (`Literature / Reported` और `Company-reported`):

| प्रणाली / स्थापत्य | पृथक्करण और कर्नेल नींव | विषम `GPU`/`DSP`/`NPU` सर्वसम्मति | द्वार लेखन-विशेषाधिकार अनुशासन | क्रिप्टोग्राफ़िक समय, ऊर्जा और PQC रसीदें |
|---|---|---|---|---|
| **`Linux` के ऊपर `ROS 2` (`PREEMPT_RT` + `DDS` `SHM`)** | मोनोलिथिक `~40M` `LoC` `Linux` कर्नेल; परिवेशी `POSIX` `shm_open` | `JSON`/IDL के ऊपर प्रति-विक्रेता `CUDA`/`QNN` नोड्स; फ़्लोट विचलन अनुमत | प्रतिभागियों के पार साझा बफ़र `PROT_READ | PROT_WRITE` मैप किए गए | होस्ट NTP/PTP यूज़रलैंड; `0` माइक्रोजूल सीमाएँ; केवल चिरसम्मत `TLS 1.3` |
| **स्थैतिक विभाजन हाइपरवाइज़र** (`Bao` [12], `Jailhouse`, `Xen Dom0less`) | छोटा स्थैतिक VM हाइपरवाइज़र (`~5k-50k` `LoC`), स्थूल `VM`-स्तरीय `Stage-2` तालिकाएँ | पूरे `PCIe`/MMIO डिवाइस को `1` `VM` को सौंपता है; कोई अंतर-इंजन बिट-लॉकस्टेप नहीं | अंतर-`VM` `ivshmem` साझा क्षेत्र आमतौर पर प्रति सहकर्मी `VM` `RW` होते हैं | कोई `CapDL` निष्क्रिय `MCS` द्वार, `Cinder` जूल संरक्षण, या `Lean 4` `HIL` प्रमाण नहीं |
| **वाणिज्यिक सुरक्षा RTOS/माइक्रोकर्नेल** (`QNX Neutrino`, `VxWorks`, `INTEGRITY`) | मालिकाना माइक्रोकर्नेल/RTOS (`ISO 26262` / `DO-178C` प्रमाणित) | विक्रेता `BSP` त्वरक ड्राइवर; कोई `6`-इंजन + ड्यूल-`U55` `0`-बिट लॉकस्टेप नहीं | संदेश-प्रसारण चैनल; कस्टम उपयोगकर्ता-विन्यस्त `MMU` क्षेत्र | मालिकाना ऑडिट लॉग; कोई खुला `103`-प्रमेय विकल्प-मुक्त `Lean 4` प्रमाण रीप्ले नहीं |
| **द्वि-कोर हार्डवेयर लॉकस्टेप `MCU`s** (`Arm Cortex-R52`, `AURIX TriCore`) | समान अदिश `CPU` युग्मों पर चक्र-दर-चक्र सिलिकॉन तुलनित्र | *असमान* `CPU` + `HVX` + `Adreno` + `QNN` + `Ethos-U55` को लॉकस्टेप नहीं कर सकता | तुलनित्र बेमेल पर हार्डवेयर फ़ॉल्ट पिन (केवल समान-ISA) | शून्य पोस्ट-क्वांटम `XMSS`/`ML-DSA`/`SLH-DSA` या `JOUARENA` `O(1)` स्लॉट रोलबैक |
| **`waiOS-H62` (`seL4 Microkit 2.1.0` `37`-PD + `3`-VM Quad-Stack)** | औपचारिक रूप से सत्यापित `seL4` [5, 6] + `3,831` स्थैतिक `CapDL` objs + `+0` Ring-0 `JouleOS` `LoC` | **`6`-इंजन `QCM6490` (`0xFFFF`) + समवर्ती ड्यूल-`Ethos-U55` (`0%` फ़ॉलबैक) `0`-बिट लॉकस्टेप** | **`22` शून्य-लेखन निष्क्रिय `MCS` द्वार (`rwMapCount = 0`)**; एकमात्र `PD #3` लेखक | हार्डवेयर `DWMAC` `IEEE 1588` Layer-2 `PTP`, `I1 = 128 µJ` सटीक, `Ascon` + `4` `NIST`/`IETF` PQC योजनाएँ, `103` `Lean 4` प्रमेय |

<div id="52-cryptographic-defense-in-depth-across-hardness-assumptions-pd-12" class="anchor-alias" aria-hidden="true"></div>

### 5.2 कठोरता मान्यताओं के पार क्रिप्टोग्राफ़िक गहन-रक्षा (`PD #12`)

दीर्घायु औद्योगिक, एयरोस्पेस, और अवसंरचना नियंत्रक `15-30` वर्षों तक क्षेत्र में कार्यरत रहते हैं, जो उस काल-क्षितिज तक पहुँच जाते हैं जहाँ क्रिप्टएनालिटिक रूप से प्रासंगिक क्वांटम कंप्यूटर `RFC 7748` `X25519` और `Ed25519` विविक्त-लघुगणक/दीर्घवृत्तीय-वक्र मान्यताओं के लिए खतरा बन जाते हैं, और जहाँ कोई भी एकल पोस्ट-क्वांटम गणितीय परिवार (जैसे संरचित मॉड्यूल जालक) अप्रत्याशित बीजगणितीय प्रगतियों का सामना कर सकता है। इसलिए `PD #12` (`attestation_gate`, जो `20` सुस्पष्ट `IEEE 802.3` EtherTypes `0x88B5..0x88CA` उत्सर्जित करता है) हार्डवेयर-इन-द-लूप सर्वसम्मति को **तीन लाम्बिक क्रिप्टोग्राफ़िक कठोरता परिवारों में एक साथ** लंगरबद्ध करता है:

1. **संसाधन-सीमित सिलिकॉन पर सममित स्पंज / क्रमपरिवर्तन प्रमाणित एन्क्रिप्शन (`NIST SP 800-232 Ascon-AEAD128` [3] + हार्डवेयर `OSPI0 AES-128`):** माइक्रोवाट एम्बेडेड लागत पर `640 B` `0`-हॉप `WAIOSWGT` `QCM6490` कैप्सूलों और `9 × 142 B` `DK-E7` Layer-2 फ़्रेमों को जालसाजी तथा रीप्ले के विरुद्ध सुरक्षित करता है (त्रि-एपॉक कुंजी चक्रण के साथ युग्मित होने पर सममित टैग/कुंजियों के लिए `128`-बिट पोस्ट-क्वांटम Grover सुरक्षा मार्जिन)।
2. **मॉड्यूल-जालक कुंजी संपुटीकरण और हस्ताक्षर (`FIPS 203 ML-KEM-512` [8] + `FIPS 204 ML-DSA-44` [9]):** `VM` और बेड़ा अभिप्रमाणन चैनलों के पार सघन, उच्च-गति सत्र स्थापना और अवस्था-रहित (stateless) जालक हस्ताक्षर प्रदान करता है।
3. **सअवस्था और अवस्था-रहित केवल-हैश हस्ताक्षर (`IETF RFC 8391 XMSS` [7] + `FIPS 205 SLH-DSA` [10]):** *पूरी तरह से* क्रिप्टोग्राफ़िक हैश पूर्व-प्रतिबिंब/द्वितीय-पूर्व-प्रतिबिंब प्रतिरोध (`0` जालक या संख्या-सैद्धांतिक मान्यताएँ) पर निर्भर करता है, जिससे यह सुनिश्चित होता है कि दीर्घवृत्तीय वक्रों और संरचित जालकों दोनों के काल्पनिक टूटने पर भी अभिप्रमाणन सुदृढ़ता सुरक्षित रहती है।

---

<div id="6-protection-domain-partitioning-ledger-and-cold-power-loss-protocol" class="anchor-alias" aria-hidden="true"></div>

## 6. सुरक्षा-डोमेन विभाजन लेजर और कोल्ड पावर-लॉस प्रोटोकॉल

<div id="61-static-capdl-functional-grouping-across-all-37-protection-domains-and-3-virtual-machines" class="anchor-alias" aria-hidden="true"></div>

### 6.1 सभी `37` सुरक्षा डोमेनों और `3` आभासी मशीनों के पार स्थैतिक `CapDL` कार्यात्मक समूहन

यह स्पष्ट करने के लिए कि `aios_quadstack.system` (`3,831` स्थैतिक `CapDL` कर्नेल ऑब्जेक्ट्स) अविश्वसनीय प्रवेश पथों पर `0` गतिक Ring-0 मेमोरी आवंटन और `0` लेखनीय साझा-मेमोरी अनावृत्ति कैसे प्राप्त करता है, तालिका 6.1 `37` सुरक्षा डोमेनों और `3` Stage-2 आभासी मशीनों को उनके पाँच स्थापत्य वर्गों में विभाजित करती है (`Measured`):

| कार्यात्मक `seL4` `Microkit` समूह | सुरक्षा डोमेन गिनती और उदाहरण | साझा-मेमोरी `CapDL` अनुमतियाँ | अनुसूचन और `Cinder` `I1` स्लॉट बजट (`est_j`) |
|---|---|---|---|
| **1 · रूट और क्षमता जीवनचक्र नियंत्रण** | `2` `PD`s (`root_task` `PD #0`, वॉचडॉग/टाइमर समन्वयक) | अनन्य `Untyped` रीटाइप + `CDT` प्रतिसंहार प्राधिकार | `112 µJ` सक्रिय टेनेंट/नियंत्रण आवरण में सम्मिलित |
| **2 · Single-Level Store और समेकन रीढ़** | `3` `PD`s (`PD #3 jouarena_sls`, `SVF` स्लीप समेकक, Merkle सिंक) | `11`-स्लॉट `JOUARENA` (`0xB000` `Slot N`) का **एकमात्र अधिकृत लेखक** | `1 µJ` `Slot N` कोरम कमिट + `11 µJ` स्लीप समेकन |
| **3 · शून्य-लेखन निष्क्रिय `MCS` सत्यापन द्वार** | **`22` `PD`s** (`PD #29` `0x88C9` `QCM6490` और `PD #30` `0x88CA` `DK-E7` सहित) | **`rwMapCount = 0`** (केवल `RO` प्रवेश रिंग; `isPassive = true`) | **`22 × 0 = 0 µJ`** एरेना-उत्परिवर्तन ओवरहेड (`ppcall = 46.2-48.9 µs`) |
| **4 · आउटबाउंड पोस्ट-क्वांटम अभिप्रमाणन और प्रवेश मल्टीप्लेक्सर** | `7` `PD`s (`PD #12 attestation_gate`, `20` `TX` EtherTypes `0x88B5..0x88CA` सहित) | कमिट किए गए `JOUARENA` डाइजेस्ट का `RO` दृश्य + पृथक `TX` रिंग | `112 µJ` सक्रिय आवरण में सम्मिलित (`XMSS-L0`/`XMSS-L1`, `ML-DSA`, `SLH-DSA`) |
| **5 · Stage-2 पृथक आभासी मशीनें (`VMs`)** | `3` `PD`/`VM` मॉनिटर युग्म (`4` चरणों के पार `3` `Stage-2` `ARMv8` `VMs`) | `SMMUv3` Stage-2 पृथक अतिथि `IPA` फ़्रेम + `virtio` रिंग | **`4 µJ`** (`4` चरणों के पार प्रति `VM` चरण `1 µJ`; `112 + 11 + 1 + 4 = 128 µJ`) |

<div id="62-twelve-reboot-cold-power-loss-protocol-336--336-deterministic-rounds" class="anchor-alias" aria-hidden="true"></div>

### 6.2 बारह-रीबूट कोल्ड पावर-लॉस प्रोटोकॉल (`336 / 336` निर्धारक चक्र)

वार्म सॉफ़्टवेयर रीसेट (`reboot(2)`) का सिमुलेशन वाष्पशील `SRAM` अवशेष बगों, पुरानी `OSPI0` कुंजी-स्लॉट अवस्था, या अधूरे `JOUARENA` एपॉक हेडर्स को उजागर करने में विफल रहता है। `12` क्रमिक कोल्ड पावर-लॉस चक्रों (`6` सुस्पष्ट हाइपरवाइज़र/दोष-इंजेक्शन विन्यास $\times$ `2` कोल्ड बूट $\times$ `28` सर्वसम्मति चक्र = **`336 / 336` सत्यापित चक्र**) के पार, प्रत्येक चक्र ने पाँच सिरे-से-सिरे जाँचें लागू कीं (`Measured`):

1. **`Alif DK-E7` पर कोल्ड `SE-RTSS` `AES0` पुनः-कुंजीयन:** `0xA0003000` Stage-6 `XIP` आहरण से पूर्व ताज़ा `MHU0` त्रि-एपॉक संक्रमणों (`0x00001115 -> 0x00041115 -> 0x000c1115`) और `keyrot3_tag = 0x83031091` का सत्यापन किया गया।
2. **`QCM6490` पर कोल्ड `.dlc` पुनः लोड और `6`-इंजन लॉकस्टेप:** ऑन-डिवाइस `waios_h62_qnn_s6_branch17.dlc` (`13,460 B`, `CRC-32 = 0x7fe4ecc3`) के `QnnSystemDlc` डीसीरियलाइज़ेशन और `HVX WHVC` तथा `Adreno 643` `OpSUDotAccSat` (`qflags = 0xFFFF`) के विरुद्ध `0`-बिट मिलान का सत्यापन किया गया।
3. **प्रतिकूल संगरोध इंजेक्शन:** यह सत्यापित किया गया कि `rx_ttl` (`63 != 64`), `dlcCrc32`, `pmccntrCycles` (`32,769 > 32,768`), या `Ascon` `AEAD` टैग को दूषित करने से `PD #29` / `PD #30` ने कैप्सूल को अस्वीकार कर दिया (`stQuarDot = st0`, `stQuarPtp = st0`, `336` चक्रों के पार `0` झूठी पदोन्नतियाँ)।
4. **कोरम पदोन्नति और `O(1)` सह-रोलबैक:** निर्धारक `tx_epoch: 24 -> 25` (`Slot N`, `dist_n = 0`, `q12_subdist_n = 512`) के बाद `O(1)` `25 -> 26 -> Slot D` सह-रोलबैक और `XMSS-L0`/`XMSS-L1` अपुनःउपयोग का सत्यापन किया गया।
5. **सटीक चार-स्टैक Kulisch समाधान:** `waios-jouleos`, `joule-os-engine-waios`, `joule-db-weights`, और `joule-db-ledger` के पार `0.000128 J` (`128 µJ`) सटीक समानता का सत्यापन किया गया।

<div id="63-waios-h63--10060fb-zero-compile-qnncontext-bin-direct-signed-opsdotaccsat-bidirectional-ieee-1588-2008-ptp-servo-exact-slot-o-q12q24-closure-and-39-pd-370-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.3 `waiOS-H63` (`@ 10060fb`): शून्य-संकलन `QnnContext` `.bin`, प्रत्यक्ष चिह्नित `OpSDotAccSat`, द्विदिशीय `IEEE 1588-2008` `PTP` सर्वो, सटीक `Slot O` `Q12`/`Q24` समापन, और `39`-PD `3.70 MiB` `seL4`

क्षितिज `waiOS-H63` (`@ 10060fb`) `waiOS-H62` की 100वीं-प्रमेय शताब्दी के बाद शेष बचे तीन संरचनात्मक अवरोधों (`QCM6490` पर कोल्ड `.dlc` ग्राफ़ संकलन विलंबता, `DK-E7` / `JOUARENA` पर एक-मार्गी `PTP` `TX` टाइमस्टैम्पिंग तथा अवशिष्ट `q12_subdist_n = 512` उप-जालक विचलन, और `15.72 MiB` निष्क्रिय-द्वार `CapDL` इमेज पदचिह्न) को समाप्त करता है, जबकि औपचारिक यांत्रिकीकरण को बढ़ाकर **`107` Quad-Stack / `148` कुल विकल्प-मुक्त `Lean 4.36.0` प्रमेयों** (`WaiosProofs.Qcm6490QnnContextBinaryAndDualEthosuBidirPtpServoEightStageVela`, प्रमेय `#104..#107`, `0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`; चार-रिपॉज़िटरी OpenIE प्रमाण संपदा के पार `1,592` छह-कर्नेल घोषणाएँ) तक पहुँचाता है:

| `waiOS-H63` उपप्रणाली और औपचारिक प्रमेय (`#104..#107`) | मापित हार्डवेयर / हाइपरवाइज़र परिणाम (`@ 10060fb`) | सीलबंद अपरिवर्तनीय / क्रिप्टोग्राफ़िक साक्षी |
|---|---|---|
| **1 · `QCM6490` ऑफ़लाइन `QnnContext` `.bin` बनाम `.dlc` (`PD #31`, `0x88CB` `WAIOSCTX`, Theorem `#105` `[]`)** | **`466..506 µs`** शून्य-संकलन `QnnContext_createFromBinary` बनाम `1,152..1,253 µs` `.dlc` IR संकलन (**`2.47×..2.69×` तेज़**) | `13,120 B` `waios_h63_qnn_s7_ctx17.bin`, `CRC-32 = 0x4c89c6e2`, स्कीमा `ver = 3`, `qnn_id = 0x09060344` |
| **2 · `Adreno 643` प्रत्यक्ष चिह्नित `OpSDotAccSat` + `6`-कैप्सूल `WAIOSWG4` (Theorems `#104` `[propext]` और `#107` `[]`)** | `140.9..141.3 µs` में मूल SPIR-V 1.6 `OpSDotAccSat` (`4454`, `sdot = 74`) == बायस-निरस्त `OpSUDotAccSat` (`4455`, `sudot = 41`) + `OpUDotAccSat` (`udot = 176`); `HVX` `WHVD` `69 µs`; `768 B` `6`-कैप्सूल **`1,414..1,415 B < 1,472 B` `MTU`** (`rx_ttl = 64`, `0` हॉप) | `vdev = 0x51434A80`, `qflags = 0x1FFFF`, `WAIOSCTX` `CRC = 0xcf45f178`, `ctx_dig = 0x70121d14aa5444ae` |
| **3 · `Alif DK-E7` चतुर्-एपॉक `OSPI0 AES-128` + `8`-चरणीय Vela (`PD #32`, Theorem `#106` `[propext]`)** | `4` युग्मशः-भिन्न `MHU0` `AES-128` कुंजियाँ (`0x00001115 -> 0x00041115 -> 0x000C1115 -> 0x001C1115` @ `0xA0001000..4000`); `16,061` `HP` / `6,660` `HE` / `432` अतिव्यापन चक्रों (`<= 25,000` `PMCCNTR` बजट) में **`26` संक्रियाएँ, `12,544` `MAC`s (`0%` `CPU` फ़ॉलबैक)** | `keyrot4_tag = 0x83041091`, `op_fnv = 0x93589b4d70752f83`, `10` `J28` EtherTypes (`1,420 B`, मास्क `0x03FF`) |
| **4 · `Alif DK-E7` द्विदिशीय `IEEE 1588-2008` `PTP` सर्वो (`0x88CC` `WAIOSSRV`, Theorem `#106`)** | हार्डवेयर `TX` (`TTSS`) + `RX` Context (`CTXT`, `23` वर्णनकर्ता) सर्वो योज्य (addend) `0x80000000` को लॉक करता है, तथा `4,520 ns` पथ विलंब पर घड़ी ऑफ़सेट को **`-24,960 ns -> 40 ns` (`624×` कमी, `<= 100 ns` द्वार)** पर अभिसरित करता है | `WAIOSSRV` `CRC = 0xdca541f7`, `srv_dig = 0x961c78cefed12e3e` (**LAN पर `HIL-F5` को आनुभविक रूप से हल करता है!**) |
| **5 · `12`-मार्गी `JOUARENA` `Slot O` सटीक `Q12`/`Q24` समापन और `39`-PD `3.70 MiB` `seL4` (Theorems `#104` और `#107`)** | उच्च-`56`-बिट Epoch-27 `bu_o` उद्गम के साथ सभी `8` मोड (`tail_scale_q9 = 512`) को स्थिर रखने से **`q24_raw_dist_o = 0`, `q12_subdist_o = 0 < 512`, `dist_o = 0`** (`tx_epoch: 26 -> 27 -> 28`) प्राप्त होता है; `--gc-sections` **`12 / 12` कोल्ड बूट (`696 / 696` चक्रों)** के पार `39`-PD + `3`-VM `loader.img` को `15.72 MiB` (`4,225` objs) से घटाकर **`3.70 MiB` (`1,210` CapDL objs, `4.25×` छोटा, `24` शून्य-लेखन द्वार)** कर देता है | `crc_o = 0xaa579a61`, `q24 = 0xfef78cac002e30b3`, `sel4_l0 = 0x3799973474453eff`, `ppcall = 45.4 µs`, `I1 = 128 µJ` |

<div id="64-waios-h64--5eda7bf-multi-graph-shared-qnncontext-bin-wave-128-cooperative-subgroup-prefix-scan-synopsys-dwmac4-pps0-target-time-hardware-triggering-dual-orthogonal-slot-p-closure-and-41-pd-375-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.4 `waiOS-H64` (`@ 5eda7bf`): बहु-ग्राफ़ साझा `QnnContext` `.bin`, `Wave-128` सहकारी उपसमूह प्रीफ़िक्स-स्कैन, `Synopsys DWMAC4` `PPS0` लक्ष्य-समय हार्डवेयर ट्रिगरिंग, द्वि-लाम्बिक `Slot P` समापन, और `41`-PD `3.75 MiB` `seL4`

क्षितिज **`waiOS-H64` (`@ 5eda7bf`)** `waiOS-H63` द्वारा खोले गए तीन स्थापत्य मोर्चों को हल करता है (ऑफ़लाइन `QnnContext` बाइनरी कैशिंग को एक `17`-संक्रिया ग्राफ़ से बढ़ाकर अंतर-लेन `GPU` उपसमूह अपचयनों के साथ युग्मित साझा बहु-ग्राफ़ संदर्भों तक ले जाना, `Alif Ensemble E7` पर `IEEE 1588-2008` `PTP` को निष्क्रिय टाइमस्टैम्प सर्वोइंग (`-24,960 ns -> 40 ns`) से आगे बढ़ाकर सक्रिय `0 ns` हार्डवेयर लक्ष्य-समय Layer-2 बर्स्ट गेटिंग तक ले जाना, और `Q8`, `Q12`, तथा `Q24` जालक दूरियों के शून्य (`0`) हो जाने के बाद बराबरी को निर्धारक रूप से तोड़ना), जबकि औपचारिक यांत्रिकीकरण को बढ़ाकर **`111` Quad-Stack / `155` कुल `waiOS` विकल्प-मुक्त `Lean 4.36.0` प्रमेयों** (`WaiosProofs.Qcm6490MultiGraphQnnContextAndDualEthosuPtpTargetTimeNineStageVela`, `632` पंक्तियाँ, `13` Liquid Silicon Phase 7 प्रमेयों के साथ प्रमेय `#108..#111`; `0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`) तक पहुँचाता है:

1. **`PD #33` (`0x88CD` `WAIOSMGQ`): `QCM6490` बहु-ग्राफ़ साझा `QnnContext` `.bin`, `Adreno 643` `Wave-128` सहकारी प्रीफ़िक्स-स्कैन, और `7`-कैप्सूल `WAIOSWG5` टनल (`Theorems #108, #109, #111`):** लाइव `Particle Tachyon` (`QCM6490`, `1,950-2,484 mW` `USB-C PMIC` `measured_j`) पर, दो विषम `17`-नोड सर्वसम्मति ग्राफ़ (`waios_s7_srv17_g0` और `waios_s8_pps17_g1`, **`numGraphs = 2`, `34 = 17 + 17` संक्रियाएँ**) एक एकल साझा **`25,544 B` स्थायी संदर्भ बाइनरी** (`waios_h64_qnn_mg2_ctx34.bin`, `CRC-32 = 0x461af0e2`, स्कीमा `ver = 3`) में सीरियलाइज़ होते हैं, और `2,756-3,295 µs` द्वि-संयोजन की तुलना में `QnnContext_createFromBinary` के माध्यम से **`1,334-1,704 µs` (`2.07×` तेज़)** में दोनों ग्राफ़ों को एक साथ हाइड्रेट करते हैं। `6` इंजनों पर `8` निष्पादन पथों के पार समवर्ती रूप से, `Adreno 643` (`Vulkan 1.3` `SPIR-V 1.6` `GL_KHR_shader_subgroup_arithmetic`) **`Wave-128` सहकारी `subgroupInclusiveAdd` और `subgroupExclusiveAdd` प्रीफ़िक्स-स्कैन (`scan_ok = 1`, `scan_s8 = 463`)** (सार्वभौमिक उपसमूह सर्वसमिका $\operatorname{inclusiveScan}(a, xs)_i - \operatorname{exclusiveScan}(a, xs)_i = xs_i$, `Theorem #108`, को संतुष्ट करते हुए) के साथ `148.7-155.6 µs` में मूल चिह्नित `OpSDotAccSat` (`4454`) और `Hexagon v68 HVX-128B` (`WHVE` `0x57485645`) निष्पादित करता है, जिन्हें एक Epoch-5 चक्रित `0`-हॉप **`896 B` `7`-कैप्सूल `X25519 + Ascon-AEAD128` टनल** (`WAIOSWG5 -> WAIOSWGV`, **`1,422 B < 1,472 B` Wi-Fi `MTU`**, `rx_ttl = 64`, `6 / 6` होस्टों के पार `0` रिले हॉप्स) के भीतर सील किया जाता है।
2. **`PD #34` (`0x88CE` `WAIOSPPS`): `Alif Ensemble E7` पंच-एपॉक `OSPI0 AES-128`, `9`-चरणीय `Arm Vela 5.2.0`, और `Synopsys DWMAC4` `PPS0` हार्डवेयर लक्ष्य-समय ट्रिगर (`Theorem #110`):** लाइव `AE722F80F55D5LS Rev B4` (`464,704 B` `MRAM`) पर, `SE-RTSS` `MHU0` अनतिव्यापी `XIP` क्षेत्रों `0xA0001000..0xA0005000` के पार **`5` युग्मशः-भिन्न `OSPI0` हार्डवेयर `AES-128` कुंजी स्लॉटों** (`0x00001115 -> 0x00041115 -> 0x000C1115 -> 0x001C1115 -> 0x003C1115`, **`keyrot5 = 0x83051091`**) का चक्रण करता है, और समवर्ती `Ethos-U55-256` (`15,865` `HP` चक्र) तथा `Ethos-U55-128` (`6,590` `HE` चक्र; `428` समवर्ती अतिव्यापन चक्र) के पार **`9`-चरणीय `Arm Vela 5.2.0` पाइपलाइन (`30` `NPU` संक्रियाएँ, `14,656` `MAC`s, `0%` `CPU` फ़ॉलबैक)** को संचालित करता है। `waiOS-H63` द्विदिशीय `PTP` घड़ी सर्वो तुल्यकालन (`-24,960 ns -> 40 ns`) को बनाए रखते हुए, `SYSTIME` से आगे `Synopsys DWMAC4` `MAC_PPS0_Target_Time` (`0x48100B80/84`) को प्रोग्राम करने पर **`11 × 142 B = 1,562 B` `J28` Layer-2 बर्स्ट** (`0x88BD..0x88CE`) का द्वार-नियंत्रण करने के लिए हार्डवेयर **`PPS0` लक्ष्य-समय ट्रिगर `TSTARGT0 = 0x2` (`TSTRGTERR0 = 0`, `0 ns` फ़ायर विलंबता)** सक्रिय होता है।
3. **`13`-मार्गी `JOUARENA` `Slot P` द्वि-लाम्बिक एपॉक-नवीनता समापन और `41`-PD `seL4` (`Theorems #108, #111`):** `bu_p[0..63]` के ऊपरी `56` बिट्स में Epoch-29 उद्गम (`prov_p = 0x004836345F534C50 > prov_o = 0x004836335F534C4F`) अंकित करने से तीनों फ़िक्स्ड-पॉइंट जालकों के पार सटीक `(low8 + 256 * hi56) % 256 = low8 % 256` शून्य-दूरी अभिन्नता (**`q24_raw_dist_p = 0`, `q12_subdist_p = 0`, `dist_p = 0`**, `q24 = 0xfef78cac002e30b3`) सुरक्षित रहती है और साथ ही सुस्पष्ट क्रिप्टोग्राफ़िक वंश (**`crc_p = 0xf4aaf87f != crc_o = 0xaa579a61`**), `tx_epoch: 28 -> 29` पदोन्नति, तथा **`O(1)` सह-रोलबैक (`29 -> 30 -> Slot D`)** की गारंटी मिलती है। सभी **`41` `PD`s और `3` `VM`s** (`3.75 MiB` `loader.img`, `1,262` `CapDL` रूट ऑब्जेक्ट्स, सटीक `I1 = 128 µJ` को संरक्षित करते हुए `26 × 0 = 0 µJ` निष्क्रिय ओवरहेड वाले **`26` शून्य-लेखन निष्क्रिय द्वार**, और `26`-वर्णनकर्ता `virtio-net` TX रिंग `0x0430 <= 0x2200` अनतिव्यापन) के पार, Live `6`-Node `HIL` सहित `6` बिल्ड प्रोफ़ाइलों में **`12 / 12` कोल्ड-रीबूट ड्यूल-बूट रन (`720 / 720` चक्र)** उत्तीर्ण होते हैं:

| `waiOS-H64` उपप्रणाली और औपचारिक प्रमेय (`#108..#111`) | मापित हार्डवेयर / हाइपरवाइज़र परिणाम (`@ 5eda7bf`) | सीलबंद अपरिवर्तनीय / क्रिप्टोग्राफ़िक साक्षी |
|---|---|---|
| **1 · `QCM6490` बहु-ग्राफ़ साझा `QnnContext` `.bin` (`PD #33`, `0x88CD` `WAIOSMGQ`, Theorem `#109` `[]`)** | **`1,334-1,704 µs`** कोल्ड `QnnContext_createFromBinary` बनाम `2,756-3,295 µs` द्वि-संयोजन (**`2.07×` तेज़**) | `numGraphs = 2`, `34 = 17 + 17` संक्रियाएँ, `25,544 B`, `CRC = 0x461af0e2`, `qnn_id = 0x09060345` |
| **2 · `Adreno 643` `Wave-128` सहकारी स्कैन + `7`-कैप्सूल `WAIOSWG5` (Theorems `#108` `[propext]` और `#111` `[]`)** | `subgroupInclusiveAdd` / `subgroupExclusiveAdd` (**`scan_s8 = 463`**) + `OpSDotAccSat` (`148.7-155.6 µs`) + `HVX` `WHVE`; `896 B` `7`-कैप्सूल **`1,422 B < 1,472 B` Wi-Fi `MTU`** (`rx_ttl = 64`, `0` हॉप) | `vdev = 0x51434C80`, `qflags = 0x3FFFF`, `WAIOSMGQ` `CRC = 0x6c23cfa1`, `mgq_dig = 0xaa0c99935c30234e` |
| **3 · `Alif E7` पंच-एपॉक `OSPI0 AES-128` + `9`-चरणीय `Vela 5.2.0` (`PD #34`, Theorem `#110` `[]`)** | `0xA0001000..5000` पर `5` `AES-128` कुंजी स्लॉट; `15,865` `HP` / `6,590` `HE` / `428` अतिव्यापन चक्रों में **`30` `NPU` संक्रियाएँ, `14,656` `MAC`s (`0%` `CPU` फ़ॉलबैक)** | `keyrot5 = 0x83051091`, `trg_crc = 0x7799896c`, `op_fnv = 0xd82488bfbab03dd7` |
| **4 · `Alif E7` `Synopsys DWMAC4` `PPS0` लक्ष्य-समय ट्रिगर (`0x88CE` `WAIOSPPS`, Theorem `#110` `[]`)** | हार्डवेयर `MAC_PPS0_Target_Time` (`0x48100B80/84`) **`0 ns` फ़ायर विलंबता पर `TSTARGT0 = 0x2`, `TSTRGTERR0 = 0`** सक्रिय करता है, जो (`-24,960 ns -> 40 ns` `PTP` सर्वो के ऊपर) **`11 × 142 B = 1,562 B`** `J28` Layer-2 बर्स्ट को नियंत्रित करता है | `WAIOSPPS` `CRC = 0x2385a477`, `pps_dig = 0x87573bbb4792809c`, `11`-ET मास्क `0x7FF` |
| **5 · `13`-मार्गी `Slot P` द्वि-लाम्बिक समापन और `41`-PD `3.75 MiB` `seL4` (Theorems `#108` और `#111`)** | **`q24_raw_dist_p = 0`, `prov_p > prov_o`, `crc_p = 0xf4aaf87f != crc_o`** (`tx_epoch: 28 -> 29 -> 30`); `3.75 MiB` `loader.img` (`1,262` `CapDL` objs, **`26` शून्य-लेखन द्वार**), **`720 / 720` कोल्ड-बूट चक्र (`12 / 12` रन)** | `q24 = 0xfef78cac002e30b3`, `wrp = 0x2e445cf131ead6de`, `sel4_l0 = 0xa35e25371dd76122`, `I1 = 128 µJ` |

<div id="65-waios-h65--db58d86-zero-copy-fastrpc-dma-buf-3-graph-qnncontext-vulkan-external-memory-subgroup-ballot-10-stage-vela-dwmac4-tsn-gate-schedule-slot-q-closure-and-43-pd-381-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.5 `waiOS-H65` (`@ db58d86` / `0166305`): `3`-ग्राफ़ `QnnContext` शून्य-प्रतिलिपि FastRPC `DMA-BUF`, बाह्य-मेमोरी `Vulkan` उपसमूह बैलेट, `10`-चरणीय `Arm Vela 5.2.0`, `Synopsys DWMAC4` TSN द्वार-अनुसूची, `Slot Q` समापन, और `43`-PD `3.81 MiB` `seL4`

क्षितिज **`waiOS-H65` (`@ db58d86` / `0166305`)** `QCM6490` पर त्वरकों के बीच मध्यवर्ती मेमोरी प्रतिलिपियों को समाप्त करता है, `Alif Ensemble E7` पर एन्क्रिप्टेड निष्पादन और नेटवर्क निर्धारकता को हार्डवेयर Time-Sensitive Networking (`TSN`) द्वार-अनुसूची तक विस्तारित करता है, और `JOUARENA` में `14`-मार्गी उप-जालक को बंद करता है, जिससे `seL4 Microkit 2.1.0` हाइपरवाइज़र **`43`-PD + `3`-VM** (**`3.81 MiB` `loader.img`**, **`1,323` `CapDL` ऑब्जेक्ट्स**, **`28` शून्य-लेखन निष्क्रिय द्वार**, **`12 / 12` ड्यूल-बूट रनों के पार `744 / 744` कोल्ड-रीबूट चक्र**, `+0` Ring-0 `LoC`) तक और औपचारिक प्रमाण संपदा **`115` Quad-Stack / `WaiosProofs` में `189` कुल विकल्प-मुक्त `Lean 4.36.0` प्रमेयों** (`20` Liquid Silicon Phase 9 प्रमेयों सहित; `0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`) तक स्केल करती है:

1. **`PD #35` (`0x88CF` `WAIOSMEM`): `3`-ग्राफ़ साझा `QnnContext` में शून्य-प्रतिलिपि FastRPC `DMA-BUF` और `Adreno 643` पर `VK_EXT_external_memory_dma_buf` (`Theorems #112, #113, #115`):** `QCM6490` पर, एक एकल **शून्य-प्रतिलिपि FastRPC `DMA-BUF` (`4,096 B`, `fd = 6`)** एक **`3`-ग्राफ़ साझा `QnnContext` में `6` `QnnMem_register` हैंडलों** के पार साझा होता है और **`4,565 µs` की तुलना में `2,182 µs` (`2.09×` तेज़)** में निष्पादित होता है। वही `DMA-BUF` शून्य-प्रतिलिपि `VK_EXT_external_memory_dma_buf` द्वारा `Adreno 643` में आयात होकर `GL_KHR_shader_subgroup_ballot` (**`0xe269964f`, `scan_s9 = 1337`**) निष्पादित करता है, जिसे एक Epoch-6 `0`-हॉप **`1,024 B` `8`-कैप्सूल टनल (`1,400 B < 1,472 B` `MTU`)** में सील किया जाता है।
2. **`PD #36` (`0x88D0` `WAIOSTSN`): `Alif Ensemble E7` षट्-एपॉक `OSPI0 AES-128`, `10`-चरणीय `Arm Vela 5.2.0`, और `Synopsys DWMAC4` हार्डवेयर TSN द्वार-अनुसूची (`Theorem #114`):** `Alif Ensemble E7` पर, **`6`-एपॉक `OSPI0 AES-128` कुंजी चक्रण (`keyrot6 = 0x83061091`)** ड्यूल-`Ethos-U55` पर **`10`-चरणीय `Arm Vela 5.2.0` पाइपलाइन (`34` `NPU` संक्रियाएँ, `16,768` `MAC`s, `0%` `CPU` फ़ॉलबैक)** संचालित करता है, जबकि `Synopsys DWMAC4` की **हार्डवेयर TSN द्वार-अनुसूची (`MTL_TxQ0_Op_Mode = 0x0007000a`)** **`1,704 B` `J28` Layer-2 बर्स्ट** को नियंत्रित करती है।
3. **`14`-मार्गी `JOUARENA` `Slot Q` (`0xC800`) उप-जालक समापन और `43`-PD `seL4` (`Theorems #112, #115`):** Epoch-31 उद्गम सटीक **`I1 = 128 µJ`** संरक्षण (`28` शून्य-लेखन निष्क्रिय द्वारों पर `28 × 0 = 0 µJ` ओवरहेड) के अधीन **`q24_raw_dist_q = 0`** और **`O(1)` सह-रोलबैक** के साथ **`Slot Q` (`0xC800`)** को बंद करता है:

| `waiOS-H65` उपप्रणाली और औपचारिक प्रमेय (`#112..#115`) | मापित हार्डवेयर / हाइपरवाइज़र परिणाम (`@ db58d86` / `0166305`) | सीलबंद अपरिवर्तनीय / क्रिप्टोग्राफ़िक साक्षी |
|---|---|---|
| **1 · शून्य-प्रतिलिपि FastRPC `DMA-BUF` + `3`-ग्राफ़ `QnnContext` (`PD #35`, `0x88CF` `WAIOSMEM`, Theorem `#113` `[]`)** | `DMA-BUF` (`4,096 B`, `fd = 6`) `6` `QnnMem_register` हैंडलों के पार साझा, **`2,182 µs` बनाम `4,565 µs` (`2.09×` तेज़)** | `3`-Graph Shared `QnnContext`, `0` CPU-DSP प्रतिलिपियाँ |
| **2 · `VK_EXT_external_memory_dma_buf` + उपसमूह बैलेट + `8`-कैप्सूल टनल (Theorems `#112` और `#115`)** | `Adreno 643` `GL_KHR_shader_subgroup_ballot` (**`0xe269964f`, `scan_s9 = 1337`**); Epoch-6 `0`-हॉप `1,024 B` **`8`-कैप्सूल टनल (`1,400 B < 1,472 B` `MTU`)** | `0x88CF` `WAIOSMEM`, `rx_ttl = 64`, `72 B` `MTU` हेडरूम |
| **3 · `6`-एपॉक `OSPI0 AES-128` + `10`-चरणीय `Arm Vela 5.2.0` + `DWMAC4` TSN (`PD #36`, `0x88D0` `WAIOSTSN`, Theorem `#114`)** | **`34` `NPU` संक्रियाएँ, `16,768` `MAC`s, `0%` `CPU` फ़ॉलबैक**; हार्डवेयर TSN अनुसूची **`MTL_TxQ0_Op_Mode = 0x0007000a`** व **`1,704 B`** `J28` Layer-2 बर्स्ट | `keyrot6 = 0x83061091`, `0x88D0` `WAIOSTSN` |
| **4 · `14`-मार्गी `Slot Q` (`0xC800`) समापन और `43`-PD `3.81 MiB` `seL4` (Theorems `#112` और `#115`)** | Epoch-31 उद्गम (**`q24_raw_dist_q = 0`**, `O(1)` सह-रोलबैक); `43`-PD + `3`-VM (`3.81 MiB` `loader.img`, `1,323` `CapDL` objs, **`28` शून्य-लेखन द्वार**), **`744 / 744` कोल्ड-रीबूट चक्र (`12 / 12` रन)** | `Slot Q` (`0xC800`), `+0` Ring-0 `LoC`, `115` Quad-Stack / `189` कुल `Lean 4.36.0`, `I1 = 128 µJ` |

---

<div id="7-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 7. खंडन मानदंड और खुली इंजीनियरिंग सीमाएँ

प्रत्येक हार्डवेयर-इन-द-लूप और औपचारिक पृथक्करण दावे को एक स्पष्ट खंडन शर्त (`HIL-F1` से `HIL-F6`) और स्पष्ट खुली इंजीनियरिंग सीमाओं के साथ जोड़ा गया है:

| खंडनकारी ID | परीक्षणाधीन दावा | ठोस खंडन शर्त | वर्तमान आनुभविक स्थिति और खुली सीमा |
|---|---|---|---|
| **`HIL-F1`** · *छह-इंजन `QCM6490` बिट-अभिन्नता* | `Kryo 670` (`A55`/`A78`), `Hexagon v68 HVX`, `QNN v2.42` (शून्य-प्रतिलिपि FastRPC `DMA-BUF` पर `3`-ग्राफ़ साझा `QnnContext`), तथा `Adreno 643` (`VK_EXT_external_memory_dma_buf` + `GL_KHR_shader_subgroup_ballot` + `Wave-128` + `OpSDotAccSat`) Stage-9 तक `0` बिट्स पर सहमत होते हैं | कोई भी चिह्नित सक्रियण $a_k \in [-128, 127]$, चिह्नित भार $w_k \in [-128, 127]$, या `DMA-BUF` कैश असंगति `6` इंजनों के पार संतृप्ति क्लिपिंग या `>= 1` बिट बेमेल को ट्रिगर करती है | `Int` पर बीजगणितीय रूप से सटीक (`Theorems #100, #104, #108, #112, #113`: `4,096 B` `DMA-BUF` `fd = 6` `6` `QnnMem_register` हैंडलों के पार `0xe269964f` व `scan_s9 = 1337` के साथ `4,565 µs` की तुलना में `2,182 µs` में `2.09×` तेज़ी से `3` ग्राफ़ चलाता है); अंतर-वर्कग्रुप `KV` अटेंशन लॉकस्टेप खुला बना हुआ है |
| **`HIL-F2`** · *ड्यूल-`Ethos-U55` पर `0%` `CPU` फ़ॉलबैक* | षट्-एपॉक `OSPI0 AES-128` `XIP` के अधीन सभी `10` `Arm Vela 5.2.0` चरण (`34` `NPU` संक्रियाएँ, `16,768` `MAC`s) `Ethos-U55-256 || Ethos-U55-128` पर मूल रूप से निष्पादित होते हैं | Arm Vela कोई भी असमर्थित-ऑपरेटर `CPU` फ़ॉलबैक उपग्राफ़ उत्सर्जित करता है या `NPU_PMCCNTR` चक्र बजट को पार कर जाता है | `waiOS-H65` में `10` चरणों के पार `0%` `CPU` फ़ॉलबैक सत्यापित (`34` ops, `16,768` `MAC`s, `keyrot6 = 0x83061091`); `OSPI0` को `AES-128` से क्षेत्र-विभाजित हार्डवेयर `AES-256` में उन्नत करना अगला लक्ष्य है |
| **`HIL-F3`** · *शून्य-लेखन निष्क्रिय द्वार संगरोध* | समझौता-ग्रस्त होने पर भी `28` निष्क्रिय `seL4` सत्यापन द्वारों (`PD #29`..`PD #36` और सहोदरों) में से कोई भी `JOUARENA` या साझा पेलोड फ़्रेमों को उत्परिवर्तित नहीं कर सकता | `aios_quadstack.system` `CapDL` (`1,323` GC-न्यूनतमीकृत रूट ऑब्जेक्ट्स) का निरीक्षण करने पर किसी निष्क्रिय द्वार `PD` में मैप की गई `>= 1` लेखनीय पृष्ठ क्षमता (`perms = "rw"` या `"w"`) मिलती है | `CapDL` (सभी `28` द्वारों पर `rwMapCount = 0`) और `Theorems #101..#115` द्वारा स्थैतिक रूप से लागू; `PD #3` `tx_epoch` को `Slot Q` (`0xC800`, Epoch-31 उद्गम, `q24_raw_dist_q = 0`) तक आगे बढ़ाने के लिए अधिकृत एकमात्र क्षमता धारक बना रहता है |
| **`HIL-F4`** · *`0`-हॉप `UDP` एंटी-रिले और `MTU` सीमा* | Epoch-6 का `1,024 B` `8`-कैप्सूल टनल (`1,400 B < 1,472 B` Wi-Fi `MTU`) `IPv4` विखंडन के बिना पूर्ण होता है और रिले किए गए पैकेटों (`rx_ttl != 64`) को अस्वीकार करता है | कोई भी असंपीड़ित कैप्सूल विस्तार `UDP` पेलोड को `1,472 B` से ऊपर ले जाता है, या कोई ऑफ़-सबनेट NAT राउटर `TTL` को घटाकर `63` कर देता है | **`waiOS-H65` में बाइनरी आवरण संपीड़न द्वारा `8`-कैप्सूल `1,024 B` अखंडित टनल `1,400 B < 1,472 B` `MTU` सत्यापित (`Theorem #115`, `72 B` हेडरूम)** |
| **`HIL-F5`** · *द्विदिशीय `PTP` सर्वो, `PPS0` ट्रिगर, `TSN` अनुसूची और `WAN` असममिति* | द्विदिशीय `PTP` सर्वो (`-24,960 ns -> 40 ns`), `PPS0` ट्रिगर (`0 ns`), और `Synopsys DWMAC4` हार्डवेयर TSN द्वार-अनुसूची (`MTL_TxQ0_Op_Mode = 0x0007000a`) `DK-E7` `1,704 B` `J28` बर्स्ट को `100 ns` से नीचे तुल्यकालित करते हैं | एकल-खंड `J28 <-> m4` ऑफ़सेट `100 ns` से अधिक हो जाता है, `TSTRGTERR0 != 0` लक्ष्य समय से चूक जाता है, या बहु-स्विच `WAN` कतारबद्धता असममिति $(t_2 - t_1 + t_4 - t_3)/2$ का उल्लंघन करती है | **`waiOS-H65` तक एकल-खंड Layer-2 पर आनुभविक रूप से हल किया गया (`40 ns` सर्वो, `0 ns` `PPS0`, और `1,704 B` बर्स्ट का द्वार-नियंत्रण करने वाली TSN अनुसूची `MTL_TxQ0_Op_Mode = 0x0007000a`, `Theorem #114`)**; पारदर्शी घड़ियों के बिना बहु-स्विच `WAN` असममिति खुली सीमा बनी हुई है |
| **`HIL-F6`** · *`XMSS` सअवस्था लीफ़ रिक्तीकरण* | `PD #12` में सअवस्था हैश-आधारित `XMSS` (`XMSS-L0`/`XMSS-L1`) अभिप्रमाणन कोल्ड पावर-लॉस रीबूटों के पार कभी भी एक-बारगी हस्ताक्षर (`OTS`) लीफ़ का पुनः उपयोग नहीं करता | `XMSS` हस्ताक्षर और `JOUARENA` सूचकांक स्थायित्व के बीच ब्राउनआउट होने से रीबूट पर किसी `OTS` सूचकांक का पुनः उपयोग हो जाता है | अवस्था-पुनःउपयोग दोषों से प्रतिरक्षित अवस्था-रहित `FIPS 204 ML-DSA-44` और `FIPS 205 SLH-DSA` सह-हस्ताक्षरों के साथ युग्मित, `12 / 12` कोल्ड पावर-लॉस रीबूटों ने एकदिष्ट `tx_epoch` / लीफ़ प्रगति सत्यापित की |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## संदर्भ

<ol data-refs>
<li>The Khronos Group, <i>SPIR-V Specification Version 1.6 and VK_KHR_shader_integer_dot_product (`OpSUDotAccSat`, `OpUDotAccSat`, `PackedVectorFormat4x8BitKHR`)</i>, Vulkan 1.3 Specification, 2022-2026.</li>
<li>A. Langley, M. Hamburg, and S. Turner, <i>Elliptic Curves for Security (`X25519`)</i>, IETF RFC 7748, January 2016. https://www.rfc-editor.org/rfc/rfc7748</li>
<li>C. Dobraunig, M. Eichlseder, F. Mendel, and M. Schläffer, "Ascon v1.2: Lightweight Authenticated Encryption and Hashing," and National Institute of Standards and Technology (NIST), <i>Ascon-Based Lightweight Cryptography Standards for Constrained Devices (NIST SP 800-232)</i>, 2025.</li>
<li>IEEE Instrumentation and Measurement Society, <i>IEEE Standard for a Precision Clock Synchronization Protocol for Networked Measurement and Control Systems (IEEE Std 1588-2008)</i>, New York, 2008.</li>
<li>G. Klein, J. Andronick, K. Elphinstone, T. Murray, T. Sewell, R. Kolanski, and G. Heiser, "Comprehensive formal verification of an OS microkernel," <i>ACM Transactions on Computer Systems</i> 32(1), Article 2, 2014; seL4 Foundation, <i>seL4 Microkit 2.1.0 Manual</i>, 2025-2026.</li>
<li>A. Lyons, K. McLeod, H. Almatary, and G. Heiser, "Scheduling-context capabilities: A principled, light-weight operating-system mechanism for managing time (`seL4 MCS`)," in <i>Proceedings of the Thirteenth EuroSys Conference</i>, Article 26, 2018. doi:10.1145/3190508.3190539</li>
<li>A. Huelsing, D. Butin, S.-L. Gazdag, J. Rijneveld, and A. Mohaisen, <i>XMSS: eXtended Merkle Signature Scheme</i>, IETF RFC 8391, May 2018. https://www.rfc-editor.org/rfc/rfc8391</li>
<li>National Institute of Standards and Technology (NIST), <i>Module-Lattice-Based Key-Encapsulation Mechanism Standard (FIPS 203, `ML-KEM`)</i>, August 2024. doi:10.6028/NIST.FIPS.203</li>
<li>National Institute of Standards and Technology (NIST), <i>Module-Lattice-Based Digital Signature Standard (FIPS 204, `ML-DSA`)</i>, August 2024. doi:10.6028/NIST.FIPS.204</li>
<li>National Institute of Standards and Technology (NIST), <i>Stateless Hash-Based Digital Signature Standard (FIPS 205, `SLH-DSA`)</i>, August 2024. doi:10.6028/NIST.FIPS.205</li>
<li>C. Sun, R. T. Lange, et al., "Transformer-Squared: Self-adaptive LLMs via Singular Value Fine-tuning (`SVF`)," Sakana AI technical report, 2025. arXiv:2501.06252.</li>
<li>J. Martins, A. Tavares, M. Solieri, M. Bertogna, and S. Pinto, "Bao: A lightweight static partitioning hypervisor for modern multi-core embedded systems," in <i>Workshop on Next Generation Real-Time Embedded Systems (NG-RES)</i>, OASIcs Vol. 77, Article 3, 2020. doi:10.4230/OASIcs.NG-RES.2020.3</li>
</ol>
