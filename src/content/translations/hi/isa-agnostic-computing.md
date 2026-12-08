---
title: "x86 और Arm द्वयाधिकार से परे ISA-निरपेक्ष कंप्यूटिंग: एंडियननेस, शब्द चौड़ाई, और मुक्त वेक्टर फ़ैब्रिक्स के पार ग्यारह-स्थापत्य बिट-अपरिवर्तनीयता"
deck: "यह परीक्षण करना कि विक्रेता गणित-लाइब्रेरी लॉक-इन और अंतर्निहित C++ पॉइंटर तथा बाइट-क्रम मान्यताएँ प्रोसेसर अनुदेश-समुच्चय स्थापत्य (ISA) द्वयाधिकार को क्यों बनाए रखती हैं, और एक सार्वभौमिक कंप्यूटिंग आवरग्लास के निचले आधे भाग में फैले ग्यारह 32-बिट, 64-बिट, लिटिल-एंडियन, तथा बिग-एंडियन स्थापत्यों के पार शून्य-बिट क्रिप्टोग्राफ़िक आउटपुट अपरिवर्तनीयता प्रदर्शित करना।"
lang: "hi"
source: "isa-agnostic-computing"
complete: true
---

<div id="isa-agnostic-computing-beyond-the-x86-and-arm-duopoly-eleven-architecture-bit-invariance-across-endianness-word-width-and-open-vector-fabrics" class="anchor-alias" aria-hidden="true"></div>

*संशोधन e1f71e37, 1 दिसंबर 2026। इंटरैक्टिव ब्रिज: [Hardware Constellation](/hardware-constellation/) · [Language Constellation](/constellation/)। डेटा और कोड: [research.openie.dev/data/](/data/)।*

> **8 दिसंबर 2026 को सुधारा गया।** यह शोधपत्र `Apple M3 Ultra` के लिए जो ऊर्जा आँकड़ा देता है, वह एक प्रक्रिया की सेंट्रल प्रोसेसिंग यूनिट (CPU) ऊर्जा का ऑपरेटिंग सिस्टम द्वारा किया गया अनुमान है, और इसमें और कुछ शामिल नहीं है। जो आँकड़े इस रूप में टिकते नहीं, उन्हें वापस लिया गया चिह्नित किया गया है।

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## सारांश

दो दशकों से अधिक समय से, सामान्य-प्रयोजन और त्वरित कंप्यूटिंग दो प्रभुत्वशाली अनुदेश समुच्चय स्थापत्य (`ISA`) पारिस्थितिक-तंत्रों (Advanced Micro Devices (`AMD`) और `Intel` वर्कस्टेशनों व सर्वरों पर `x86_64`, तथा मोबाइल, लैपटॉप, और क्लाउड-नेटिव प्रोसेसरों में `AArch64` (`Arm`)) के साथ-साथ एकल-विक्रेता ग्राफ़िक्स-प्रसंस्करण-इकाई (`GPU`) सॉफ़्टवेयर स्टैक्स के इर्द-गिर्द समेकित हो गई है। पारंपरिक धारणा मुक्त-मानक (`RISC-V`, `OpenPOWER`, `OpenSPARC`), क्लीन-शीट संप्रभु (`LoongArch64`), स्थानिक टाइल-मेश (`Tensix`, `Maverick-2`, लैंग्वेज प्रसंस्करण इकाई (`LPU`), और वेफ़र-स्केल इंजन (`WSE`) डिज़ाइनों), तथा गतिक रैंडम-एक्सेस मेमोरी प्रोसेसिंग-इन-मेमोरी (`DRAM-PIM`) स्थापत्यों के धीमे अंगीकरण का श्रेय केवल सिलिकॉन परिपक्वता को देती है। उत्पादन मशीन-लर्निंग, डेटाबेस, और सिस्टम्स रनटाइम का ऑडिट करने पर एक कहीं अधिक तीक्ष्ण संरचनात्मक कारण सामने आता है: **अनपिन्ड फ़्लोटिंग-पॉइंट विक्रेता लाइब्रेरियों (`CUDA`, `oneDNN`, `Accelerate`) तथा `64`-बिट पॉइंटर चौड़ाई और लिटिल-एंडियन (`LSB`) मेमोरी लेआउट की अंतर्निहित `C`/`C++` मान्यताओं द्वारा निर्मित एक कृत्रिम सॉफ़्टवेयर बाधा**। जब भी किसी नए प्रोसेसर को सक्रिय करने के लिए असेंबली-ट्यून्ड गणित कर्नेलों की लाखों पंक्तियों को पोर्ट करने और मूक अंतर-एंडियन सीरियलाइज़ेशन या रिडक्शन विचलन को डीबग करने की आवश्यकता होती है, तो चुनौती देने वाला सिलिकॉन अपनी भौतिक ऊर्जा दक्षता की परवाह किए बिना Day 0 पर ही बाहर बंद रह जाता है।

यह शोधपत्र `2025-2026` में `x86` और `Arm` द्वयाधिकार को चुनौती देने वाली **पाँच वैश्विक हार्डवेयर लहरों** का सर्वेक्षण करता है और **ग्यारह-स्थापत्य संकलित बाइनरी परीक्षण** (`waiOS-H32`) के पार `waiOS` + `JouleDB` (`#![no_std]`, `#![forbid(unsafe_code)]`) निर्धारक रनटाइम का मूल्यांकन करता है। तीन भौतिक होस्टों (`Apple M3 Ultra` `Mach-O 64b arm64`, `AMD Zen 5` Executable and Linkable Format (`ELF`) `64b LSB x86-64`, और `NVIDIA` (`Blackwell` स्थापत्य) `Jetson Thor` `ELF 64b LSB aarch64`) तथा आठ बाह्य-`ISA` संकलित `ELF` लक्ष्यों (`64`-बिट RISC-V (`RV64`) जो **`632` मूल Application Profile 2023 (`RVA23`) Vector Extension (`RVV`) `1.0` + `Zbb` वेक्टर/बिट-प्रकलन अनुदेश** उत्सर्जित करता है, `LoongArch64` Loongson Extension (`LSX`) `128`-बिट सिंगल-इंस्ट्रक्शन-मल्टीपल-डेटा (`SIMD`), लिटिल-एंडियन (`LE`) `OpenPOWER`, बिग-एंडियन (`BE`) `OpenPOWER`, बिग-एंडियन International Business Machines (`IBM`) `Z s390x BE`, बिग-एंडियन Scalable Processor Architecture (`SPARC`) `V9 BE`, `32`-बिट `x86 i686`, और `32`-बिट `Arm ARMv7`) में फैले हुए, प्रत्येक लक्ष्य **बिल्कुल वही `256`-बिट क्रिप्टोग्राफ़िक हैश (`BLAKE3`) और Secure Hash Algorithm (`SHA-256`) Merkle रूट डाइजेस्ट** सील करता है: `840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d` (`Block64-QAT` `Q24` न्यूरल इन्फ़रेंस, `E8` Gosset जालक डिकोडिंग, Weight Synapse (`JSYN-v1`) कंटेनरों, `10,000`-आयामी `BinaryHV` साहचर्य स्मरण, और `Ed25519` हस्ताक्षरों के पार `0` बिट आउटपुट विचलन)। ऊपर [`/constellation/`](/constellation/) (`131` सार्वभौमिक संरचनाओं पर मैप किए गए `270` सत्यापित सतही व्याकरणों) के नीचे रखे जाने पर, `11`-`ISA` + `14`-फ़ैब्रिक हार्डवेयर अपरिवर्तनीयता एक **Universal Computing Hourglass (सार्वभौमिक कंप्यूटिंग आवरग्लास)** को पूर्ण करती है जिसमें कोई भी प्रोग्रामिंग भाषा बिना विक्रेता लॉक-इन के किसी भी द्वि-स्थिर (bistable) या भौतिक सबस्ट्रेट पर निर्धारक रूप से लोअर होती है।

**सरल शब्दों में**

1. नए ओपन-सोर्स और विशिष्ट कंप्यूटर चिप्स (`RISC-V`, `OpenPOWER`, `LoongArch`, इन-मेमोरी `DRAM` प्रोसेसर, और स्थानिक डेटाफ़्लो ऐरे) केवल इसलिए आगे बढ़ने में संघर्ष नहीं करते कि चिप डिज़ाइन कठिन है, बल्कि इसलिए कि मुख्यधारा का कृत्रिम-बुद्धिमत्ता (`AI`) और सिस्टम्स सॉफ़्टवेयर गुप्त रूप से `Intel`/`AMD` या `Arm` चिप लेआउट, `64`-बिट पॉइंटर्स, लिटिल-एंडियन बाइट क्रम, और विक्रेता-विशिष्ट गणित लाइब्रेरियों को मानकर चलता है।
2. स्पष्ट वायर-एंडियन फ़्रेमिंग और सटीक बीजीय रिंगों (`Q24`, `E8` जालक, `10,000`-बिट हाइपरवेक्टर, और `Ring R8`) का उपयोग करते हुए मेमोरी-सुरक्षित `#![no_std]` Rust में मूल कंप्यूट और डेटाबेस सबस्ट्रेट (`waiOS` + `JouleDB`) लिखने से, कोई भी चिप जो जोड़ सकता है, शिफ़्ट कर सकता है, एक्सक्लूसिव-OR (`XOR`) परिकलित कर सकता है, और बिट्स गिन सकता है, शून्य कस्टम असेंबली पोर्टिंग के साथ Day 0 पर पूरे स्टैक को चलाता है।
3. **ग्यारह विशिष्ट प्रोसेसर लक्ष्यों** (`32`-बिट और `64`-बिट शब्दों, लिटिल-एंडियन और बिग-एंडियन दोनों बाइट क्रमों (`s390x`, `SPARC V9`, `OpenPOWER BE`), तथा मुक्त `RISC-V RVA23` वेक्टर अनुदेशों को कवर करते हुए) के पार संकलित और निष्पादित किए जाने पर, सभी ग्यारह लक्ष्य **बिल्कुल वही `256`-बिट क्रिप्टोग्राफ़िक हैश (`840d67d0...956d`)** उत्पन्न करते हैं, यहाँ तक कि एक पुराने मेनफ़्रेम एमुलेटर के भीतर छिपे फ़्लोटिंग-पॉइंट बग को भी पकड़ लेते हैं जबकि पूर्णांक पाइपलाइन `100%` सटीक बनी रही।

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## शब्दावली और साक्ष्य लेबल

<ul id="terms">
<li>ISA, CPU, GPU, NPU, TPU, LPU, RDU, DPU, QPU, SNN, MCU, FPGA, CGRA, ASIC, VLIW, OoO, IPC, ROB: अनुदेश समुच्चय स्थापत्य, केंद्रीय प्रसंस्करण इकाई, ग्राफ़िक्स प्रसंस्करण इकाई, न्यूरल प्रसंस्करण इकाई, टेंसर प्रसंस्करण इकाई, लैंग्वेज प्रसंस्करण इकाई, पुनर्विन्यास-योग्य डेटाफ़्लो इकाई (reconfigurable dataflow unit), डेटा प्रसंस्करण इकाई (या जहाँ उल्लेखित हो `UPMEM` DRAM प्रसंस्करण इकाई), क्वांटम प्रसंस्करण इकाई, स्पाइकिंग न्यूरल नेटवर्क, माइक्रोकंट्रोलर इकाई, फ़ील्ड-प्रोग्रामेबल गेट ऐरे, स्थूल-कणिकीय पुनर्विन्यास-योग्य ऐरे (coarse-grained reconfigurable array), अनुप्रयोग-विशिष्ट एकीकृत परिपथ, वेरी लॉन्ग इंस्ट्रक्शन वर्ड, आउट-ऑफ़-ऑर्डर निष्पादन, प्रति चक्र अनुदेश, और रीऑर्डर बफ़र</li>
<li>LSB, MSB, LE, BE, ELF, EABI5, ABI, IEEE, ULP, TCG, QEMU, BMC, NDA, OSS, OSL, ESA: लीस्ट-सिग्निफ़िकेंट बाइट प्रथम (लिटिल-एंडियन), मोस्ट-सिग्निफ़िकेंट बाइट प्रथम (बिग-एंडियन), लिटिल-एंडियन, बिग-एंडियन, Executable and Linkable Format (`ELF32`, `ELF64`), Embedded Application Binary Interface संस्करण 5, अनुप्रयोग बाइनरी इंटरफ़ेस, Institute of Electrical and Electronics Engineers (`IEEE-754`), अंतिम स्थान की इकाई, Tiny Code Generator, Quick Emulator, बेसबोर्ड प्रबंधन नियंत्रक, गोपनीयता समझौता (non-disclosure agreement), ओपन-सोर्स सॉफ़्टवेयर, Open Source Lab (Oregon State University), और European Space Agency</li>
<li>RV64, RV64GC, RVA23, RVV, RVM, LA64, LSX, LASX, LBT, SW64, E2K, VSX, MMA, VIS, AVX, SSE, NEON, SVE2, SME2, AMX: 64-बिट RISC-V, सामान्य-प्रयोजन संपीड़ित RISC-V प्रोफ़ाइल, RISC-V Application Profile 2023 (`RVA23`), RISC-V Vector एक्सटेंशन (`RVV 1.0`), RISC-V Matrix एक्सटेंशन, 64-बिट LoongArch, Loongson `128`-बिट और `256`-बिट SIMD एक्सटेंशन, Loongson Binary Translation, 64-बिट Sunway स्थापत्य, Elbrus 2000 VLIW स्थापत्य, OpenPOWER Vector Scalar Extension, Matrix-Multiply Assist, SPARC Visual Instruction Set, Advanced Vector Extensions, Streaming SIMD Extensions, Arm Advanced SIMD, Scalable Vector Extension 2, Scalable Matrix Extension 2, और Advanced Matrix Extensions</li>
<li>PIM, DRAM, SRAM, MRAM, WRAM, HBM, DDR4, DIMM, PCIe, NoC, CFU, RTL, VHDL, ICA, TSU, TOPS: प्रोसेसिंग-इन-मेमोरी, गतिक रैंडम-एक्सेस मेमोरी, स्थैतिक रैंडम-एक्सेस मेमोरी, मैग्नेटोरिज़िस्टिव रैंडम-एक्सेस मेमोरी, वर्किंग RAM (`UPMEM`), High Bandwidth Memory, Double Data Rate 4 तुल्यकालिक DRAM, डुअल इन-लाइन मेमोरी मॉड्यूल, Peripheral Component Interconnect Express, नेटवर्क-ऑन-चिप, Custom Function Unit (`FPGA` सघन कोर एक्सटेंशन), रजिस्टर-ट्रांसफ़र स्तर, VHSIC Hardware Description Language, Intelligent Compute Architecture (`NextSilicon`), Thermodynamic Sampling Unit (`Extropic`), और प्रति सेकंड टेरा-संक्रियाएँ</li>
<li>WAIOS, RCE, JSYN, LUT, LUT6, QAT, BPW, Q24, HV, R0, R1, R2, R3, R4, R5, R6, R7, R8, XOR, POPCNT: Hardware-Invariant Operating Substrate (`waiOS`), Reality Code Engine, `JouleDB` Weight Synapse प्रारूप (`JSYN-v1`), लुकअप तालिका (`JouleBit-LUT6`), परिमाणीकरण-सचेत प्रशिक्षण (`Block64-QAT`), प्रति भार बिट्स, चिह्नित 40.24 फ़िक्स्ड-पॉइंट रिंग, हाइपरवेक्टर (`BinaryHV`), मानक `waiOS` बीजीय/भौतिक रिंग (`R0` से `R8` तक), एक्सक्लूसिव-OR, और पॉप्युलेशन काउंट</li>
<li>BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, CUDA, LLVM, VLA, VLEN, SYCL, HIP, TVM, MLIR, CIRCT, IREE, EDA, FRAM, CRC, GF, FIPS, C, ISA-F1: `BLAKE3` 256-बिट क्रिप्टोग्राफ़िक हैश, Secure Hash Algorithm (`SHA-256`), macOS हाइब्रिड कर्नेल (`XNU`), Apple Activity Monitor Unit ऊर्जा काउंटर, Running Average Power Limit ऑन-चिप ऊर्जा काउंटर, Texas Instruments (`INA238` DC रेल पावर मॉनिटर), दिष्ट धारा, Compute Unified Device Architecture, Low Level Virtual Machine कंपाइलर अवसंरचना, वेक्टर-लेंथ-एग्नॉस्टिक, हार्डवेयर वेक्टर रजिस्टर बिट लंबाई (`VLEN`), Khronos C++ विषमांगी प्रोग्रामिंग परत (`SYCL`), Heterogeneous-Compute Interface for Portability, Tensor Virtual Machine (`Apache TVM`), Multi-Level Intermediate Representation, Circuit IR Compilers and Tools, Intermediate Representation Execution Environment (`MLIR-IREE`), इलेक्ट्रॉनिक डिज़ाइन स्वचालन, फ़ेरोइलेक्ट्रिक RAM, चक्रीय अतिरेक जाँच (cyclic redundancy check), Galois क्षेत्र (`GF(2^255 - 19)`), Federal Information Processing Standards (`FIPS 180-4`), C प्रोग्रामिंग भाषा, और `ISA`-निरपेक्ष अध्ययन खंडनकारी उपसर्ग (`ISA-F1` से `ISA-F5`)</li>
<li>RV64IM, RV32IMAC, ARM64, SVE, TMUL, POWER, POWER10, SPARC, LEON, LEON4, GR740, CVA6, XCK26, KV260, XC7A100T, XC7A200T, QCM6490, DK, E7, EM, RV1, ROMA, ITX: 64-बिट और 32-बिट RISC-V प्रोफ़ाइल (`RV64IM`, `RV32IMAC`), 64-बिट Arm (`ARM64`), Scalable Vector Extension, Tile Matrix Multiply (`Intel AMX TMUL`), IBM `POWER` / `POWER10` सर्वर स्थापत्य, Scalable Processor Architecture (`SPARC V9`, विकिरण-कठोरीकृत `LEON` / `LEON4` / `GR740`), ETH Zürich `CVA6` अनुप्रयोग-श्रेणी RISC-V कोर, Xilinx `Kria KV260` (`XCK26`) और `Artix-7` (`XC7A100T` / `XC7A200T`) FPGAs, Qualcomm `QCM6490`, Alif Ensemble `DK-E7`, Scaleway `EM-RV1` बेयर-मेटल RISC-V सर्वर, DeepComputing `DC-ROMA III`, और Mini-`ITX` मदरबोर्ड फ़ॉर्म फ़ैक्टर</li>
<li>AMD, NVIDIA, AGX, IBM, SK, ETH, UCB, DARE, TT, ANT, WSE, AI, HPC, SDK, TCB, PD, DSP, HVX, WGSL, SPIR, PTX, DPC, BLAS, RNS, INT8, INT4, BF16, FP16, FP32, FMA, CMOS, DFF, PE, ZKP, TEE, KV, WLIQKV01, PMIC, GGUF, WASM, KB, MB, GB, TB: Advanced Micro Devices, NVIDIA त्वरित कंप्यूटिंग (`Jetson AGX`), International Business Machines, `SK Hynix`, Swiss Federal Institute of Technology Zürich (`ETH`), University of California Berkeley (`ELF` `UCB` मशीन टैग), European High-Performance Computing Digital Autonomy with RISC-V in Europe (`DARE`), Tenstorrent (`TT-Metalium`), `Q.ANT` फ़ोटोनिक प्रोसेसर, Cerebras Wafer-Scale Engine (`WSE-3`), कृत्रिम बुद्धिमत्ता, उच्च-प्रदर्शन कंप्यूटिंग, सॉफ़्टवेयर विकास किट, विश्वसनीय कंप्यूटिंग आधार, `seL4` सुरक्षा डोमेन, डिजिटल सिग्नल प्रोसेसर, Hexagon Vector Extensions, WebGPU Shading Language, Standard Portable Intermediate Representation (`SPIR-V`), Parallel Thread Execution, Data Parallel C++ (`DPC++`), Basic Linear Algebra Subprograms, अवशेष संख्या प्रणाली, 8-बिट और 4-बिट पूर्णांक, Brain Floating Point 16, 16-बिट और 32-बिट फ़्लोटिंग पॉइंट, फ़्यूज़्ड मल्टीप्लाई-एक्यूम्युलेट, पूरक धातु-ऑक्साइड-अर्धचालक, D-प्रकार फ़्लिप-फ़्लॉप, प्रसंस्करण अवयव (`liquid_silicon_pe`), शून्य-ज्ञान प्रमाण, विश्वसनीय निष्पादन वातावरण, की-वैल्यू अटेंशन कैश, विघटित पूर्णांक `KV`-कैश वायर हेडर, पावर प्रबंधन एकीकृत परिपथ (`qcom_pmic`), GPT-Generated Unified Format, WebAssembly (`wasm32-wasip1`), किलोबाइट, मेगाबाइट, गीगाबाइट, और टेराबाइट</li>
</ul>

इस अध्ययन का प्रत्येक मात्रात्मक आँकड़ा एक स्पष्ट स्रोत-ज्ञानमीमांसा लेबल धारण करता है, और प्रत्येक निष्पादन लक्ष्य भौतिक हार्डवेयर शक्ति मापनों को बाह्य-`ISA` कार्यात्मक अनुरूपता (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) से कड़ाई से अलग रखता है:

| लेबल | ज्ञानमीमांसीय दायरा |
|---|---|
| **प्रक्षेपण (Projection)** | घोषित सिलिकॉन टेप-आउट या मानक अंगीकरण मान्यताओं पर आधारित भविष्य-उन्मुख रोडमैप परिदृश्य |
| **Company-reported** | स्वतंत्र बाह्य ऑडिट के बिना किसी सिलिकॉन विक्रेता या संघ द्वारा घोषित चिप विनिर्देश, क्लॉक/कोर संख्या, या SDK क्षमता |
| **Filed** | अनुसमर्थित विनिर्देश या सार्वजनिक संस्थागत अनुदान प्रकटीकरण (जैसे `RISC-V International RVA23` या `EuroHPC DARE`) |
| **Literature / Reported** | बाह्य शोधकर्ताओं द्वारा रिपोर्ट किया गया सहकर्मी-समीक्षित कंप्यूटर-स्थापत्य या कंपाइलर अध्ययन |
| **Measured** | पुनरुत्पादनीय Open Interface Engineering आर्टिफ़ैक्ट्स (`h32_alt_isa_revolution_gauntlet.rs`, `results/h32_alt_isa_revolution_proof.json`; `Signed Provenance · Self-Checked`) से प्राप्त निर्धारक संकलित बाइनरी निरीक्षण (`llvm-objdump`, `readelf`), क्रिप्टोग्राफ़िक `BLAKE3` / `SHA-256` Merkle डाइजेस्ट, या भौतिक होस्ट ऊर्जा पाठ्यांक। `QEMU` यूज़र/सिस्टम एमुलेशन के अधीन निष्पादित बाह्य-`ISA` `ELF` लक्ष्यों को स्पष्ट रूप से **`unmetered`** (`board_metered: false`, जो एमुलेटेड ऊर्जा नहीं बल्कि केवल `ISA`/एंडियन/शब्द-चौड़ाई कार्यात्मक अनुरूपता का परीक्षण करता है) लेबल किया गया है, जबकि भौतिक `NVIDIA Jetson Thor` (`TI INA238` `measured_j`), `AMD Zen 5` (`Linux RAPL` `reported_j`), और `Apple M3 Ultra` (`XNU AMU` `reported_j`) अंशांकित हार्डवेयर टेलीमेट्री धारण करते हैं |

---

<div id="1-deconstructing-the-artificial-software-barrier-protecting-the-x86-and-arm-duopoly" class="anchor-alias" aria-hidden="true"></div>

## 1. `x86` और `Arm` द्वयाधिकार की रक्षा करने वाली कृत्रिम सॉफ़्टवेयर बाधा का विखंडन

<div id="11-three-hidden-assumptions-that-lock-modern-software-to-two-cpu-families" class="anchor-alias" aria-hidden="true"></div>

### 1.1 आधुनिक सॉफ़्टवेयर को दो `CPU` परिवारों से बाँधने वाली तीन छिपी मान्यताएँ

क्लीन-शीट प्रोसेसर (यहाँ तक कि आधुनिक अर्धचालक नोड्स द्वारा समर्थित मुक्त-मानक स्थापत्य भी) कृत्रिम-बुद्धिमत्ता (`AI`), डेटाबेस, और सिस्टम्स कार्यभारों पर नियमित रूप से बहु-वर्षीय सॉफ़्टवेयर ब्रिंग-अप विलंब का सामना क्यों करते हैं? मुख्यधारा के `C++` और `Python` स्टैक्स (`PyTorch`, `TensorFlow`, `vLLM`, `llama.cpp`, RocksDB, और एम्बेडेड मिडलवेयर) का निरीक्षण करने पर तीन व्यापक सॉफ़्टवेयर एंटी-पैटर्न अलग होकर सामने आते हैं:

1. **विक्रेता-कर्नेल प्रति-`ISA` संयोजकीय विस्फोट ($M \times N$ हस्त-लिखित कर्नेल)।** मुख्यधारा के इन्फ़रेंस और रैखिक-बीजगणित स्टैक्स स्थापत्य-विशिष्ट असेंबली इंट्रिन्सिक्स (`CUDA PTX`, `Intel oneDNN` `AVX-512`/`AMX`, `Arm Compute Library` `NEON`/`SVE`, `Apple Accelerate`) की लाखों पंक्तियों पर निर्भर करते हैं। $N$ प्रोसेसर स्थापत्यों के पार $M$ परिमाणीकरण/ऑपरेटर रूपों का समर्थन करने के लिए $O(M \times N)$ असुरक्षित असेंबली बैकएंड लिखने और बनाए रखने की आवश्यकता होती है। समर्पित 50-इंजीनियर कर्नेल टीम से रहित कोई भी चुनौतीकर्ता `ISA` सिलिकॉन क्षमता से `10×-100×` नीचे अनऑप्टिमाइज़्ड अदिश फ़ॉलबैक लूप चलाता है।
2. **अंतर्निहित लिटिल-एंडियन (`LSB`) मेमोरी पुनर्व्याख्या (`reinterpret_cast` पन जोखिम)।** विरासती `C`/`C++` टेंसर लोडर (`GGUF`, `mmap` फ़्लैट स्ट्रक्ट्स, `Protobuf` फ़ास्ट पाथ्स) लिटिल-एंडियन होस्ट मेमोरी मानते हुए कच्चे फ़ाइल/सॉकेट बाइट पॉइंटर्स को सीधे `uint32_t*`, `uint64_t*`, या `float*` में कास्ट करते हैं। बिग-एंडियन (`MSB`) एंटरप्राइज़, टेलीकॉम, और एयरोस्पेस स्थापत्यों (`IBM Z s390x`, `OpenPOWER BE`, `OpenSPARC V9 / LEON`) पर, बाइट-क्रम-अंध पॉइंटर कास्ट चुपचाप प्रत्येक भार, हेडर लंबाई, और हैश अवस्था को उलट-पुलट कर देते हैं।
3. **अंतर्निहित `64`-बिट पॉइंटर चौड़ाई (`usize == 64` लघुकरण और हैश विचलन)।** वे प्रणालियाँ जो मानक `u64` फ़्रेमिंग (`to_le_bytes()`) के बिना सीधे `usize` लंबाइयों को हैश करती हैं या `> 4 GiB` आभासी एरेना मानकर चलती हैं, `32`-बिट एम्बेडेड, औद्योगिक, और विकिरण-सहिष्णु लक्ष्यों (`i686`, `ARMv7`, `RV32IMAC`, `UPMEM` `32`-बिट `DRAM` `DPU`s) पर संकलित होने में विफल रहती हैं या भिन्न डाइजेस्ट उत्पन्न करती हैं।

<div id="12-three-testable-hypotheses-h1-to-h3" class="anchor-alias" aria-hidden="true"></div>

### 1.2 तीन परीक्षणीय परिकल्पनाएँ (`H1` से `H3`)

हम आरोही क्रम में तीन परिकल्पनाएँ सूत्रबद्ध करते हैं और उनका परीक्षण करते हैं:

- **`H1` (ग्यारह-स्थापत्य शून्य-विचलन अपरिवर्तनीयता परिकल्पना):** स्पष्ट मानक लिटिल-एंडियन वायर फ़्रेमिंग के ऊपर `#![no_std]` `#![forbid(unsafe_code)]` Rust में न्यूरल इन्फ़रेंस (`Block64-QAT` `Q24`), इष्टतम गोला-संकुलन जालक परिमाणकों (`E8`), साहचर्य हाइपरवेक्टरों (`10,000`-बिट `BinaryHV`), भार कंटेनरों (`JSYN-v1`), और क्रिप्टोग्राफ़िक Merkle रसीदों को व्यक्त करने से `32`-बिट और `64`-बिट शब्दों तथा `LSB` और `MSB` बाइट क्रमों में फैले `11` संकलित स्थापत्यों के पार **अभिन्न `256`-बिट `BLAKE3` और `SHA-256` Merkle डाइजेस्ट (`0` बिट विचलन)** प्राप्त होते हैं।
- **`H2` (शून्य-इंट्रिन्सिक्स मुक्त वेक्टर ऑटोवेक्टराइज़ेशन परिकल्पना):** चूँकि `waiOS` आंतरिक लूप (`JouleBit-LUT6`, `Block64`, `BinaryHV` `XOR + POPCNT`) पॉइंटर एलियासिंग से मुक्त शुद्ध डेटा-समांतर पूर्णांक स्लाइस फ़ोल्ड्स (`&[u64]` / `&[u8]` बॉरो अनुशासन) से बने होते हैं, इसलिए `rustc`/`LLVM` `0` लक्ष्य-विशिष्ट `unsafe` इंट्रिन्सिक्स के साथ *बिल्कुल उसी पोर्टेबल Rust स्रोत* को स्वचालित रूप से **`632` मूल `RISC-V RVA23` (`RVV 1.0` + `Zbb`) वेक्टर/बिट-प्रकलन अनुदेशों** और `LoongArch64` `LSX` `128`-बिट `SIMD` अनुदेशों में लोअर करता है।
- **`H3` (सार्वभौमिक कंप्यूटिंग आवरग्लास परिकल्पना):** मानक निर्धारक `Form` संरचनाओं और `R0`-`R8` रिंगों के ऊपर [`/constellation/`](/constellation/) (`270` सत्यापित सतही-भाषा व्याकरण $\to$ `131` संरचनाएँ) को नीचे [`/hardware-constellation/`](/hardware-constellation/) (`11` `CPU` `ISA`s + `14` त्वरक परिवार) के साथ युग्मित करने से एक $O(L \times F)$ भाषा-गुणा-हार्डवेयर पोर्टिंग मैट्रिक्स घटकर $O(L + F)$ रैखिक प्रक्षेपणों में सिमट जाती है।

---

<div id="2-five-wave-global-taxonomy-of-architectures-beyond-x86-and-arm-20252026" class="anchor-alias" aria-hidden="true"></div>

## 2. `x86` और `Arm` से परे स्थापत्यों का पाँच-लहर वैश्विक वर्गीकरण (`2025-2026`)

मुक्त मानकों, संप्रभु कार्यक्रमों, स्थानिक स्टार्टअप्स, मेमोरी विक्रेताओं, और पुनर्विन्यास-योग्य लॉजिक के पार वैश्विक प्रोसेसर डिज़ाइन का सर्वेक्षण करने पर पाँच विशिष्ट स्थापत्य लहरें सामने आती हैं (`Literature / Reported`, `Filed`, और `Company-reported`):

| वैश्विक लहर | प्रतिनिधि `ISA`s, चिप्स और संगठन (`2025-2026`) | वेक्टर, मैट्रिक्स और मेमोरी प्रिमिटिव्स | Rust / `Linux` टूलचेन परिपक्वता और स्पष्ट सीमा |
|---|---|---|---|
| **लहर 1 · मुक्त रॉयल्टी-मुक्त सामान्य-प्रयोजन `CPU` `ISA`s** | **`RISC-V RVA23`** [1] (`DeepComputing` Framework 13 मेनबोर्ड, `SpacemiT K3`, `Tenstorrent Ascalon` `8`-वाइड `OoO`, `AheadComputing`, `Ventana Veyron V2`, `OpenXiangShan Kunminghu-v3` [2], `EuroHPC DARE`); **`OpenPOWER v3.1`** [3] (`IBM POWER10/11`, `Raptor Talos II`/`Blackbird` ब्लॉब-मुक्त ओपन-`BMC`, `Microwatt`); **`OpenSPARC V9 / LEON4 / NOEL-V`** (`Frontgrade Gaisler` `GR740` अंतरिक्ष सिलिकॉन) और **`J-Core`** (`SuperH`) | `RVA23`, **`RVV 1.0`** (`128-1024b`), **`Zbb`** (`cpop`), **`Zvbb`** (`vcpop.v`) को अनिवार्य बनाता है; `OpenPOWER` `128b` `VSX` + इन-कोर **`MMA`** (`INT8`/`INT4`/`BF16`) प्रदान करता है; `SPARC VIS` | आधिकारिक Rust Tier-2 (`riscv64gc`, `powerpc64le`, `powerpc64`, `sparc64`)। `RVA23` सिलिकॉन (`2025-2026`) पूर्व-`RVA23` बोर्डों के वेक्टर अंतराल को पाटता है; `OpenPOWER` स्वामी-ऑडिट-योग्य सर्वरों (`OSU OSL`) में उत्कृष्ट है जबकि लैपटॉप फ़ॉर्म फ़ैक्टर का अभाव है; `LEON`, `ESA` विकिरण-कठोरीकृत एवियोनिक्स को लक्षित करता है |
| **लहर 2 · संप्रभु क्लीन-शीट `CPU` `ISA`s** | **`LoongArch64` (`LA64`)** [4] (`Loongson 3A6000`, `3B6600` डेस्कटॉप, `3C6000` `16-64c` सर्वर, `2K3000` SoC); **`SW64`** (`SW26010-Pro` `384`-कोर स्क्रैचपैड HPC); **`Elbrus E2K`** (`25`-संक्रिया/चक्र स्पष्ट `VLIW`) | `LoongArch` **`LSX`** (`128b` `SIMD`, `vpcnt`) + **`LASX`** (`256b` `SIMD`) + `LBT`; `SW64` `512b` `SIMD` + कोर स्क्रैचपैड | **`loongarch64-unknown-linux-gnu` आधिकारिक Rust Tier-2 है** (`Linux 5.19+`, अपस्ट्रीम `LLVM`, बिना `NDA` के वाणिज्यिक बोर्ड `~\$260-\$420`); इसके विपरीत, `SW64` और `E2K` बंद क्षेत्रीय कंपाइलर फ़ोर्क्स से प्रतिबंधित रहते हैं |
| **लहर 3 · स्थानिक, टाइल-मेश और रनटाइम डेटाफ़्लो `ISA`s** | **Tenstorrent `Tensix`** (`Wormhole n150/n300`, `Blackhole`, मुक्त `TT-Metalium` [5]); **NextSilicon `Maverick-2`** (`5 nm` `ICA`); **Groq `LPU`** [6]; **Cerebras `WSE-3`**; **SambaNova `RDU`**; **Mill Computing** Belt `ISA` | `40%-60%` `OoO` रजिस्टर-रीनेम/`ROB`/सुसंगतता सिलिकॉन कर को समाप्त करता है: `Tensix` प्रति टाइल `5` लघु `RISC-V` कोर + `1.5 MB` `SRAM` + `2D` `NoC` समाहित करता है; `LPU`/`WSE-3` निर्धारक रूप से `230 MB-44 GB` `SRAM` स्ट्रीम करते हैं | `0` बाह्य `DRAM` ट्रैफ़िक के साथ ऑन-टाइल `SRAM` के भीतर `100%` फ़िट होने वाली `waiOS` `0.461-1.45 BPW` `Block64` टाइलों के लिए आदर्श मेल |
| **लहर 4 · प्रोसेसिंग-इन-मेमोरी (`PIM`) और `R7` ओरेकल** | **`UPMEM` `DRAM-PIM`** [7] (`DDR4` `DIMM`s के भीतर `2,560` स्वतंत्र `32`-बिट मल्टीथ्रेडेड `RISC` `DPU`s, `64 KB` `WRAM`/कोर, `> 2 TB/s` आंतरिक बैंडविड्थ); `SK Hynix AiM` / `Samsung HBM-PIM`; `SynSense Xylo`, `Loihi 2`, `Extropic TSU`, `Q.ANT`, `IonQ`/`QuEra` | अपस्ट्रीम `LLVM` `dpu-upmem-dpurte-clang`, `#![no_std]` कोड को सीधे `2,560` मेमोरी-बैंक कोरों में संकलित करता है; भौतिक सैंपलर `R7` उम्मीदवारों का प्रस्ताव करते हैं | `UPMEM`, `JouleDB` `10,000`-D `BinaryHV` `XOR + POPCNT` और कैरी-मुक्त `R4` `RNS` पर CPU मेमोरी-बस अड़चन को समाप्त करता है; `R7` भौतिक सैंपलर पूर्णांक द्वारों के माध्यम से `H_res = 0` पर लॉक होते हैं |
| **लहर 5 · मुक्त `FPGA` सॉफ़्ट-कोर + कस्टम `CFU`s** | शिप हो रहे `AMD Kria KV260` (`XCK26`) और `Artix-7` (`XC7A100T` / `XC7A200T`) बोर्डों पर संश्लेषित **`VexRiscv` / `NaxRiscv`** [8], **ETH Zürich `CVA6`**, **`Microwatt` `OpenPOWER`** | `1` क्लॉक चक्र में `JouleBit-LUT6` / `BenesLUT6` निष्पादित करने वाली सघन-युग्मित `RISC-V` Custom Function Units (`CFU`s) | `0` कस्टम `ASIC` टेप-आउट लागत; मुक्त `Yosys + nextpnr` (`openXC7`) टूलचेन स्वामित्व वाले `EDA` लाइसेंस सर्वरों को समाप्त करती है |

---

<div id="3-the-eleven-architecture-compiled-binary-gauntlet-waios-h32" class="anchor-alias" aria-hidden="true"></div>

## 3. ग्यारह-स्थापत्य संकलित बाइनरी परीक्षण (`waiOS-H32`)

<div id="31-cross-endian-lsbmsb-cross-word-width-3264-bit-and-multi-isa-verification-h1--h2" class="anchor-alias" aria-hidden="true"></div>

### 3.1 अंतर-एंडियन (`LSB`/`MSB`), अंतर-शब्द-चौड़ाई (`32`/`64`-बिट), और बहु-`ISA` सत्यापन (`H1` और `H2`)

स्रोत-स्तरीय `#cfg` जुगाड़ों या प्रति-लक्ष्य सहनशीलता के बिना `H1` और `H2` का परीक्षण करने के लिए, एकल `#![no_std]` `#![forbid(unsafe_code)]` कार्यभार `h32_alt_isa_revolution_gauntlet.rs` को **ग्यारह विशिष्ट स्थापत्य लक्ष्यों** (`3` भौतिक प्रयोगशाला सिलिकॉन होस्ट + `8` बाह्य-`ISA` लक्ष्य) के पार मूल `Mach-O` और स्थैतिक `Linux` `ELF32`/`ELF64` बाइनरियों में संकलित किया गया और सिरे-से-सिरे तक निष्पादित किया गया (`Measured`, `results/h32_alt_isa_revolution_proof.json` में सील):

![ग्यारह-स्थापत्य मैट्रिक्स चित्र जो संकलित बाइनरी प्रारूप, ISA परिवार, 32-बिट बनाम 64-बिट शब्द चौड़ाई, लिटिल-एंडियन LSB बनाम बिग-एंडियन MSB बाइट क्रम, 632 मूल RISC-V RVA23 RVV 1.0 + Zbb अनुदेशों सहित वेक्टर/बिट-प्रकलन प्रोफ़ाइल, अनुक्रमिक f32 कोसाइन ऑडिट (10/10 सटीक 0.999940 के सापेक्ष QEMU 5.1.0 s390x TCG बग को पृथक करते हुए), और 11/11 बिट-अभिन्न 256-बिट BLAKE3 + SHA-256 Merkle डाइजेस्ट 840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d को भौतिक measured_j/reported_j बनाम बाह्य-लक्ष्य unmetered के स्पष्ट पृथक्करण के साथ दर्शाता है।](/figures/isa-agnostic-computing/eleven-isa-endian-matrix.svg)

*चित्र 1. ग्यारह-स्थापत्य संकलित `Mach-O` / `ELF` अपरिवर्तनीयता मैट्रिक्स (`waiOS-H32`)। प्रत्येक `32`-बिट, `64`-बिट, लिटिल-एंडियन (`LSB`), और बिग-एंडियन (`MSB`) लक्ष्य अभिन्न `256`-बिट `BLAKE3` + `SHA-256` Merkle डाइजेस्ट `840d67d0...52d18956d` (`0` बिट आउटपुट विचलन) सील करता है। बाह्य `QEMU` लक्ष्य `unmetered` अनुरूपता लेबल धारण करते हैं, जो भौतिक होस्ट हार्डवेयर टेलीमेट्री से कड़ाई से अलग रखे गए हैं। एक [PNG प्रति](/figures/isa-agnostic-computing/eleven-isa-endian-matrix.png) उपलब्ध कराई गई है।*

| लक्ष्य # और बाइनरी प्रारूप | `ISA` परिवार | शब्द / एंडियन | वेक्टर और बिट-प्रकलन प्रोफ़ाइल | टेलीमेट्री दायरा | `f32` कोसाइन ऑडिट | `Q24` + `E8` + `BinaryHV` + Merkle `BLAKE3` |
|---|---|---|---|---|---|---|
| **1 · `Apple M3 Ultra`** (`Mach-O 64b arm64`) | Arm `AArch64` | `64b` · `LSB` | `aarch64_neon_asimd` | भौतिक (`XNU AMU` `reported_j`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **2 · `AMD Zen 5`** (`ELF 64b LSB x86-64`) | `x86_64` | `64b` · `LSB` | `x86_64_avx2_sse42` (`AVX-512` होस्ट) | भौतिक (`Linux RAPL` `reported_j`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **3 · `NVIDIA Jetson Thor`** (`ELF 64b LSB aarch64`) | Arm `AArch64` | `64b` · `LSB` | `aarch64_neon_asimd` | भौतिक (`TI INA238` **`measured_j`**) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **4 · `RISC-V 64`** (`ELF 64b LSB UCB RISC-V`) | **`RISC-V` (`RV64`)** | `64b` · `LSB` | `RV64GC` + **`632` `RVA23` `RVV 1.0`+`Zbb` ops** | अनुरूपता (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **5 · `LoongArch64`** (`ELF 64b LSB LoongArch`) | **`LoongArch` (`LA64`)** | `64b` · `LSB` | `loongarch64_lsx128` (`128b` `LSX` `SIMD`) | अनुरूपता (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **6 · `OpenPOWER LE`** (`ELF 64b LSB PowerPC64`) | **`OpenPOWER` (`v3.1`)** | `64b` · `LSB` | `openpower_ppc64le_vsx` | अनुरूपता (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **7 · `OpenPOWER BE`** (`ELF 64b MSB PowerPC64`) | **`OpenPOWER` (`v3.1`)** | `64b` · **`MSB`** | `openpower_ppc64_be_vsx` | अनुरूपता (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **8 · `IBM Z s390x BE`** (`ELF 64b MSB IBM S/390`) | **`IBM Z` (`z/Arch`)** | `64b` · **`MSB`** | `s390x_zvector_be` | अनुरूपता (`unmetered`) | `0.00000376` *(`QEMU 5.1` `TCG` बग)* | **`840d67d0...52d18956d`** *(सटीक!)* |
| **9 · `OpenSPARC V9 BE`** (`ELF 64b MSB SPARC V9`) | **`OpenSPARC` / `LEON`** | `64b` · **`MSB`** | `sparc64_v9_vis_be` | अनुरूपता (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **10 · `x86 i686 32-Bit`** (`ELF 32b LSB 80386`) | `x86` (`32`-बिट) | **`32b`** · `LSB` | `i686_sse2_32b` | अनुरूपता (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **11 · `Arm ARMv7 32-Bit`** (`ELF 32b LSB EABI5`) | `ARMv7` (`32`-बिट) | **`32b`** · `LSB` | `armv7_vfp_32b` | अनुरूपता (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |

<div id="32-three-empirical-findings-from-the-eleven-target-gauntlet" class="anchor-alias" aria-hidden="true"></div>

### 3.2 ग्यारह-लक्ष्य परीक्षण से तीन आनुभविक निष्कर्ष

1. **तीन बिग-एंडियन (`MSB`) और दो `32`-बिट लक्ष्यों के पार मानक वायर-एंडियन अनुशासन।** प्रत्येक पूर्णांक `Q24` `Block64-QAT` डॉट गुणनफल (`cos_ppm = 999,911`), `8`-आयामी $E_8$ Gosset जालक डिकोड, `JSYN-v1` भार सीरियलाइज़ेशन, `10,000`-बिट `BinaryHV` साहचर्य स्मरण, `Ed25519` हस्ताक्षर, और `SHA-256` `MerkleTree` रूट `840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d` पर अभिसरित हुआ (`11 / 11` सटीक)। औपचारिक रूप से, माना कि $\operatorname{enc}_{\text{LE}}: \mathbb{Z}/2^{64}\mathbb{Z} \to \{0, \dots, 255\}^8$ मानक लिटिल-एंडियन बाइट प्रक्षेपण (`u64::to_le_bytes`) को निरूपित करता है और $\operatorname{dec}_{\text{LE}}$ (`u64::from_le_bytes`) दोनों `LSB` (तत्समक मूव) और `MSB` (एकल हार्डवेयर `bswap` / `rev` अनुदेश) लोड/स्टोर पथों के पार इसके सटीक वाम प्रतिलोम को निरूपित करता है:

$$
\forall \text{ISA} \in \{1, \dots, 11\},\; \forall w \in \mathbb{Z}/2^{64}\mathbb{Z}, \qquad \operatorname{dec}_{\text{LE}}^{\text{ISA}}\!\bigl(\operatorname{enc}_{\text{LE}}^{\text{ISA}}(w)\bigr) = w
$$

2. **सटीक पूर्णांक रिंगों की दोष-पृथक्करण शक्ति (`s390x` `QEMU 5.1.0` पकड़)।** `qemu-s390x 5.1.0` के अधीन `s390x` बिग-एंडियन पर, `TCG` वेक्टर-रजिस्टर एलियासिंग ने नैदानिक `f32` कोसाइन जाँच को भ्रष्ट कर दिया (सभी `10` अन्य `ISA`s पर `0.9999399566476458` के सापेक्ष `3.76 × 10^-6`; जिसका विश्लेषण [`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/) में किया गया है), जबकि *बिल्कुल उसी `s390x` बाइनरी* के भीतर निष्पादित शुद्ध-पूर्णांक `waiOS` + `JouleDB` पाइपलाइन पूर्णतः प्रतिरक्षित रही और उसने सटीक `256`-बिट बेड़ा डाइजेस्ट `840d67d0...52d18956d` उत्सर्जित किया।
3. **शून्य-`unsafe` मूल `RISC-V RVA23` (`RVV 1.0` + `Zbb`) वेक्टर कोड जनन (`632` अनुदेश)।** `-C target-feature=+v,+zbb` (`crates/waios-jouledb/src/alt_isa.rs`) के साथ संकलित `#![no_std]` `#![forbid(unsafe_code)]` `riscv64gc-unknown-none-elf` बिल्ड को विसंकलित (disassemble) करने पर एक भी इनलाइन असेंबली ब्लॉक के बिना सुरक्षित पोर्टेबल Rust से स्वचालित रूप से उत्सर्जित **`632` मूल `RVV 1.0` वेक्टर और `Zbb` बिट-प्रकलन अनुदेशों** (`vsetivli zero, 8, e64, m4, ta, ma`, `vle64.v v8, (a0)`, `vxor.vv`, `cpop`) की पुष्टि हुई।

<div id="33-assembly-level-lowering-across-rv64-rva23-loongarch64-lsx-and-big-endian-msb-targets" class="anchor-alias" aria-hidden="true"></div>

### 3.3 `RV64 RVA23`, `LoongArch64 LSX`, और बिग-एंडियन `MSB` लक्ष्यों के पार असेंबली-स्तरीय लोअरिंग

यह समझने के लिए कि `#![forbid(unsafe_code)]` Rust स्थापत्य-विशिष्ट इंट्रिन्सिक्स के बिना उभरते मुक्त और संप्रभु `ISA`s पर उच्च वेक्टर उपयोग कैसे प्राप्त करता है, `h32_alt_isa_revolution_gauntlet.rs` के भीतर तीन तीव्र आंतरिक कर्नेलों पर विचार करें:

1. **`10,000`-बिट `BinaryHV` साहचर्य Hamming स्मरण (`[u64; 157]` `XOR + POPCNT`):**
   निश्चित `[u64; 157]` खंडों पर इटरेटर ज़िप-फ़ोल्ड (`a.iter().zip(b.iter()).map(|(&x, &y)| (x ^ y).count_ones()).sum::<u32>()`) के रूप में पोर्टेबल Rust में लिखे जाने पर, `LLVM` शून्य-एलियासिंग स्लाइस सीमाओं और हार्डवेयर पॉप्युलेशन-काउंट अर्थविज्ञान दोनों को पहचान लेता है:
   - **`RISC-V RVA23` (`+v,+zbb`)** पर, `rustc`, `RVV 1.0` `64`-बिट वेक्टर समूहों (`vsetivli zero, 8, e64, m4, ta, ma`) को विन्यस्त करता है, `vle64.v` के माध्यम से सन्निहित `u64` शब्दों को स्ट्रीम करता है, `vxor.vv` के माध्यम से बिटवाइज़ अंतर परिकलित करता है, और मूल `Zbb` `cpop` / वेक्टर पॉप्युलेशन रिडक्शन को आहूत करता है, जो **`632` उत्सर्जित `RVV 1.0` + `Zbb` अनुदेशों** के एक प्रमुख हिस्से के लिए उत्तरदायी है।
   - **`LoongArch64` (`loongarch64-unknown-linux-gnu`)** पर, `LLVM` एक भी `loongarch64` `#cfg` विशेषता के बिना अभिन्न लूप को `128`-बिट `LSX` वेक्टर लोड (`vld`), `vxor.v`, और `vpcnt.d` (`64`-बिट लेन पॉप्युलेशन काउंट) में लोअर करता है।
   - **बिग-एंडियन `IBM Z s390x` और `OpenPOWER BE`** पर, मानक `u64::from_le_bytes` एक एकल हार्डवेयर बाइट-उलटने वाले लोड (`s390x` पर `lrvg`, `PowerISA` पर `ldbrx`) में संकलित होता है, जिसके बाद रजिस्टर-स्तरीय `XOR` और `POPCNT` (`popcnt` / `cntpopd`) बिट-क्रमचय के अधीन बीजीय रूप से अपरिवर्तनीय होते हैं!

2. **मानक `Q24` `Block64-QAT` संचयन (`i64` / `i128` सटीक रिंग):**
   फ़्लोटिंग-पॉइंट `SIMD` क्षैतिज रिडक्शन (`vfadd` वृक्ष जिनका पूर्णांकन `128b` `LSX` बनाम `256b` `LASX` बनाम `512b` `AVX-512` बनाम परिवर्ती-लंबाई `VLEN` `RVV` के साथ बदलता है) के विपरीत, $\mathbb{Z}/2^{64}\mathbb{Z}$ और $\mathbb{Z}/2^{128}\mathbb{Z}$ में `Q24` पूर्णांक जोड़ **कड़ाई से साहचर्य और क्रमविनिमेय** होता है:

$$
\forall x_1, \dots, x_K \in \mathbb{Z}, \quad \left|\sum_{k=1}^{K} x_k\right| < 2^{63} \implies \operatorname{Reduce}_{\text{RVV}(VLEN=128)}(x) = \operatorname{Reduce}_{\text{RVV}(VLEN=1024)}(x) = \operatorname{Reduce}_{\text{s390x-BE}}(x)
$$

   अतः वेक्टर-लेंथ-एग्नॉस्टिक (`VLA`) स्थापत्य जैसे `RISC-V RVV 1.0` (`VLEN = 128..1024`) और `Arm SVE2` (`128..2048`) एक भी आउटपुट बिट को बदले बिना चिप पीढ़ियों के पार हार्डवेयर वेक्टर रजिस्टर चौड़ाई को गतिक रूप से बदल सकते हैं!

3. **`E8` Gosset जालक डिकोड ($D_8^+ = D_8 \cup (D_8 + \frac{1}{2}\mathbf{1})$):**
   एक `8`-आयामी $E_8$ जालक कोडवर्ड को डिकोड करने में केवल `8`-बाइट समता जाँचों (`XOR` योग समता) और सटीक अर्ध-पूर्णांक शिफ़्ट (`i32` दोगुना ग्रिड) का उपयोग होता है, जो `32`-बिट `ARMv7`/`i686` द्वि-रजिस्टर युग्मों और `64`-बिट `RV64`/`LA64`/`OpenPOWER` चौड़े रजिस्टरों पर अभिन्न रूप से निष्पादित होता है (सभी `11 / 11` लक्ष्यों के पार `cos_ppm = 999,911`)।

<div id="34-canonical-wire-framing-primitives-and-disassembled-rva23-vector-loop" class="anchor-alias" aria-hidden="true"></div>

### 3.4 मानक वायर-फ़्रेमिंग प्रिमिटिव्स और विसंकलित `RVA23` वेक्टर लूप

बाह्य `C++` टेंसर रनटाइम में हमने जितने भी अंतर-`ISA` बग देखे या जिनका ऑडिट किया, वे सभी अंतर्निहित होस्ट-एंडियन मेमोरी कास्ट या पॉइंटर-आकार के पूर्णांक सीरियलाइज़ेशन से जुड़े थे। `crates/waios-jouledb/src/alt_isa.rs` में, तीन `#![no_std]` `#![forbid(unsafe_code)]` नियम होस्ट बाइट क्रम और `usize` चौड़ाई को उच्चतर परतों के लिए अदृश्य बना देते हैं:

```rust
#![no_std]
#![forbid(unsafe_code)]

/// Canonical little-endian u64 word loader: compiles to 1 load on LSB,
/// and 1 hardware byte-reverse load (`lrvg` on s390x, `ldbrx` on PowerISA) on MSB.
#[inline(always)]
pub fn read_u64_le_exact(buf: &[u8], offset: usize) -> Option<u64> {
    let slice = buf.get(offset..offset.checked_add(8)?)?;
    let bytes: [u8; 8] = [
        slice[0], slice[1], slice[2], slice[3],
        slice[4], slice[5], slice[6], slice[7],
    ];
    Some(u64::from_le_bytes(bytes))
}

/// 10,000-bit BinaryHV Hamming distance: autovectorizes to RVV 1.0 + Zbb (`cpop`),
/// LoongArch64 LSX (`vpcnt.d`), AVX-512 (`vpopcntq`), and NEON (`cnt`) with 0 unsafe.
pub fn binary_hv_hamming_10k(a: &[u64; 157], b: &[u64; 157]) -> u32 {
    let mut dist: u32 = 0;
    let mut i: usize = 0;
    while i < 157 {
        dist += (a[i] ^ b[i]).count_ones();
        i += 1;
    }
    dist
}
```

संकलित `riscv64gc-unknown-none-elf` आर्टिफ़ैक्ट पर `llvm-objdump -d --mattr=+v,+zbb` का निरीक्षण करने से दिखता है कि `LLVM` उन सुरक्षित Rust लूपों को सीधे हार्डवेयर-शेड्यूल्ड `RVA23` वेक्टर-समूह अनुदेशों में रूपांतरित कर देता है:

```text
  # Disassembly excerpt from waios-jouledb (riscv64gc +v,+zbb, 632 vector/bitmanip ops total)
vsetivli  zero, 8, e64, m4, ta, ma   # Configure 4-register group of 64-bit elements
vle64.v   v8, (a0)                   # Unit-stride vector load of BinaryHV / Block64 words
vle64.v   v12, (a1)                  # Unit-stride vector load of query hypervector words
vxor.vv   v8, v8, v12                # Parallel 512-bit / VLEN-agnostic bitwise XOR
cpop      a4, a3                     # Zbb hardware scalar/tail population count
```

<div id="35-subsystem-by-subsystem-breakdown-of-the-sealed-840d67d052d18956d-digest" class="anchor-alias" aria-hidden="true"></div>

### 3.5 सील किए गए `840d67d0...52d18956d` डाइजेस्ट का उपप्रणाली-दर-उपप्रणाली विश्लेषण

किसी तुच्छ अदिश चेकसम का परीक्षण करने के बजाय, `256`-बिट `BLAKE3` + `SHA-256` Merkle रूट `840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d` छह विशिष्ट संख्यात्मक, ज्यामितीय, डेटाबेस, और क्रिप्टोग्राफ़िक चरणों को क्रमिक रूप से शृंखलाबद्ध करता है ताकि **किसी भी चरण में `1`-बिट की विसंगति अंतिम सील के पार कैस्केड हो जाए**:

| परीक्षण चरण | गणितीय / डेटा-संरचना संक्रिया | `11` लक्ष्यों के पार परखे गए शब्द / बाइट जोखिम | प्रेक्षित अंतर-लक्ष्य परिणाम |
|---|---|---|---|
| **चरण 1 · `Block64-QAT` `Q24`** | चिह्नित `40.24` (`i64`/`i128`) में `256 × 1024` उप-बिट लुकअप प्रक्षेपण | `32b` (`i686`, `ARMv7`) बनाम `64b` रजिस्टरों के पार चिह्न विस्तार; `u8` गेन शिफ़्ट | `cos_ppm = 999,911` (`11 / 11` बिट-सटीक) |
| **चरण 2 · `E8` Gosset जालक** | `8D` $D_8^+$ कोसेट समता-जाँच कोडबुक डिकोड (`XOR` + अर्ध-पूर्णांक शिफ़्ट) | चिह्नित दायाँ-शिफ़्ट पूर्णांकन और `MSB` बनाम `LSB` बाइट-लेन अनुक्रमण | `0` बिट विचलन (`11 / 11` बिट-सटीक) |
| **चरण 3 · `JSYN-v1` कंटेनर** | बाइनरी भार कंटेनर एनकोड, हेडर `CRC`/डाइजेस्ट जाँच, और ज़ीरो-कॉपी पुनः-पार्स | `u64::to_le_bytes` में मानकीकृत `usize` (`32b` बनाम `64b`) लंबाई फ़ील्ड | अभिन्न वायर बाइट्स (`11 / 11` बिट-सटीक) |
| **चरण 4 · `10,000`-D `BinaryHV`** | `[u64; 157]` साहचर्य बंडल, चक्रीय क्रमचय शिफ़्ट, और Hamming top-$k$ | अंतर-शब्द बिट घूर्णन और `MSB` रजिस्टर `POPCNT` अपरिवर्तनीयता | अभिन्न रैंक और दूरियाँ (`11 / 11`) |
| **चरण 5 · `Ed25519` हस्ताक्षर** | निर्धारक Curve25519 (`GF(2^255 - 19)`) अदिश-बिंदु गुणन (`5`×`51`b / `10`×`26`b लिम्ब्स) | `32b × 32b -> 64b` बनाम `64b × 64b -> 128b` कैरी-लिम्ब प्रसार | अभिन्न `64 B` हस्ताक्षर (`11 / 11`) |
| **चरण 6 · `SHA-256` Merkle + `BLAKE3`** | बहु-पर्ण `JouleDB` `MerkleTree` फ़ोल्ड + `256`-बिट `BLAKE3` खंड संपीड़न | एक ही बाइनरी में बिग-एंडियन `SHA-256` `u32` शब्द बनाम लिटिल-एंडियन `BLAKE3` `u32` शब्द! | **`840d67d0...52d18956d` (`11 / 11`)** |

चरण 6 के सुनियोजित एंडियन प्रति-तनाव पर ध्यान दें: `SHA-256` मूल रूप से एक *बिग-एंडियन* `32`-बिट शब्द एल्गोरिथ्म (`FIPS 180-4`) है, जबकि `BLAKE3` मूल रूप से एक *लिटिल-एंडियन* `32`-बिट शब्द एल्गोरिथ्म है। `8` लिटिल-एंडियन और `3` बिग-एंडियन स्थापत्यों (`OpenPOWER BE`, `s390x BE`, `OpenSPARC V9 BE`) के पार एक ही बाइनरी के भीतर दोनों को निष्पादित करना दोनों दिशाओं में सममित एंडियन शुद्धता की पुष्टि करता है।

---

<div id="4-the-universal-computing-hourglass--uniting-constellation-and-hardware-constellation" class="anchor-alias" aria-hidden="true"></div>

## 4. सार्वभौमिक कंप्यूटिंग आवरग्लास: `/constellation/` और `/hardware-constellation/` का एकीकरण

![सार्वभौमिक कंप्यूटिंग आवरग्लास आरेख। शीर्ष शंकु: /constellation/ में 12,117 सूचीबद्ध मानव प्रोग्रामिंग भाषाएँ और 270 व्याकरण-सत्यापित फ़्रंट-एंड (COBOL, Fortran, C, C++, Rust, Python, TypeScript, Lean, Verilog) जो 131 सार्वभौमिक संरचनाओं में लिफ़्ट होते हैं। संकीर्ण निर्धारक कमर: मानक RCE स्टेट-मशीन Form P = (S, E, delta, D, lambda) + waiOS R0 से R8 सटीक बीजीय रिंग + WAIOS-SLS-ZC1 ज़ीरो-कॉपी एक्सटेंट्स (H_proc = 0, BLAKE3 + COSE_Sign1 रसीदें)। निचला शंकु: /hardware-constellation/ में 11 सत्यापित CPU ISA/एंडियन/शब्द-चौड़ाई लक्ष्य (x86_64, AArch64, RV64 RVA23, LoongArch64, OpenPOWER LE/BE, s390x BE, SPARC V9 BE, i686, ARMv7) और 14 वैश्विक त्वरक परिवार (TPUs, LPUs/WSE-3/Tensix, GPUs, NPUs, FPGAs, DPUs, UPMEM PIM, QPUs, फ़ोटोनिक, न्यूरोमॉर्फ़िक, ऊष्मागतिकीय, ZKP/TEE, वेटवेयर, बेयर-मेटल MCUs)।](/figures/isa-agnostic-computing/fourteen-fabric-hourglass.svg)

*चित्र 2. सार्वभौमिक कंप्यूटिंग आवरग्लास (`O(L × F)` युग्मवार पोर्टिंग के सापेक्ष `O(L + F)` जटिलता): `12,117` सूचीबद्ध भाषाओं ([`/constellation/`](/constellation/)) के पार `270` सत्यापित सतही व्याकरण कमर पर मानक निर्धारक `Form` संरचनाओं और `R0`-`R8` रिंगों पर अभिसरित होते हैं, और फिर `11` `CPU` `ISA` लक्ष्यों तथा `14` वैश्विक कंप्यूट-फ़ैब्रिक परिवारों ([`/hardware-constellation/`](/hardware-constellation/)) के पार बिट-अभिन्न रूप से प्रक्षेपित होते हैं। एक [PNG प्रति](/figures/isa-agnostic-computing/fourteen-fabric-hourglass.png) उपलब्ध कराई गई है।*

<div id="41-collapsing-the-olf-porting-matrix-to-olf-h3" class="anchor-alias" aria-hidden="true"></div>

### 4.1 $O(L \times F)$ पोर्टिंग मैट्रिक्स को $O(L + F)$ में संक्षिप्त करना (`H3`)

पारंपरिक सॉफ़्टवेयर पारिस्थितिक-तंत्रों में, $F$ हार्डवेयर स्थापत्यों और त्वरकों के पार $L$ प्रोग्रामिंग भाषाओं का समर्थन करने के लिए $O(L \times F)$ कंपाइलर बैकएंड, रनटाइम बाइंडिंग, और संख्यात्मक सत्यापन सुइट्स की आवश्यकता होती है; यही कारण है कि विरासती एंटरप्राइज़ भाषाएँ (`COBOL`, `Fortran`, `Ada`) पुराने मेनफ़्रेमों पर फँसी रह जाती हैं जबकि नया सिलिकॉन (`RISC-V RVA23`, `Tensix`, `UPMEM` `PIM`, `LoongArch64`) AI फ़्रेमवर्क समानता के लिए वर्षों प्रतीक्षा करता है।

[The Language Constellation](/constellation/) [9] को [The Hardware Constellation](/hardware-constellation/) के साथ एकीकृत करने से एक सुस्पष्ट आवरग्लास कमर स्थापित होती है:

$$
\underbrace{L = 270 \text{ Measured Grammars}}_{\text{Surface Projections (`12,117` catalogued)}} \;\xrightarrow{\;\text{Lift}\;}\; \underbrace{P = (S, E, \delta, D, \lambda) \;\otimes\; \text{Rings } R_0\text{..}R_8}_{\text{Deterministic Waist (`131` constructs, } H_{\text{proc}} = 0\text{)}} \;\xrightarrow{\;\text{Lower}\;}\; \underbrace{11 \text{ CPU ISAs} \;\cup\; 14 \text{ Fabric Families}}_{\text{Physical Execution (`840d67d0...` exact)}}
$$

| आवरग्लास परत | दायरा और सत्यापित पैमाना | निर्धारकता और संप्रभुता गुणधर्म |
|---|---|---|
| **ऊपरी शंकु · सतही भाषाएँ** ([`/constellation/`](/constellation/) और [`/papers/universal-coding-basis/`](/papers/universal-coding-basis/)) | `12,117` सूचीबद्ध भाषाएँ (`855 / 855` सक्रिय Linguist क्लोज़र); `100.0%` नामित-नोड कवरेज पर **`270` व्याकरण-मापित फ़्रंट-एंड** (`Rust`, `Python`, `C`, `COBOL`, `Fortran`, `Verilog`, `Lean`) + `48` साइलो-मुक्त भाषाएँ | `1.75×-4.15×` सतही सिंटैक्स शुगर को हटाकर `131` सार्वभौमिक संरचनाओं और `64` लाम्बिक `N64` आधार जनित्रों में बदलता है (`0` मिथ्या हिट्स पर `24 / 24` Rosetta Code बहुभाषी अलग रखा गया परीक्षण [9]) |
| **संकीर्ण कमर · मानक `Form` और रिंग** | `RCE` / `ucb-form v0.9.0` स्टेट-मशीन `Form` $P = (S, E, \delta, D, \lambda)$ + `waiOS` रिंग `R0`-`R8` + `WAIOS-SLS-ZC1` क्षमता एक्सटेंट्स | `5,393` `RCE` + **`148` `waiOS` (`107` Quad-Stack + `10` Liquid Silicon)** + **`226` `lut-adapt` (`1,592` छह-कर्नेल घोषणाएँ)** `Lean 4.36.0` प्रमेय; `#![no_std]` `#![forbid(unsafe_code)]`; `0` विक्रेता `BLAS`/`CUDA` निर्भरताएँ |
| **निचला शंकु · मुक्त `ISA`s, `7` Liquid सबस्ट्रेट्स और वैश्विक फ़ैब्रिक्स** ([`/hardware-constellation/`](/hardware-constellation/) और [`/papers/liquid-silicon/`](/papers/liquid-silicon/)) | **`11` संकलित `CPU` `ISA`/एंडियन/चौड़ाई लक्ष्य** (`840d67d0...`), **`36`-फ़ैब्रिक `lut-adapt v4.0` पूर्णांक अनुरूपता**, **`7` बिट-सटीक Liquid Silicon सबस्ट्रेट्स** (`4` GPU/CPU विक्रेता + `seL4` + `WASM` + `Verilog-2005` `RTL`), और **`14` त्वरक परिवार** | सख्त `measured_j ⊥ reported_j ⊥ unmetered` टेलीमेट्री के साथ Day-0 बिट-सटीक निष्पादन (`R0`-`R6`, `R8` पर `H_proc = 0`; `R7` भौतिक सैंपलर पर `H_res = 0`) |

<div id="42-practical-hardware-diversity--sovereign-supply-chains-aerospace-and-edge-longevity" class="anchor-alias" aria-hidden="true"></div>

### 4.2 व्यावहारिक हार्डवेयर विविधता: संप्रभु आपूर्ति शृंखलाएँ, एयरोस्पेस, और एज दीर्घायु

सॉफ़्टवेयर शुद्धता और प्रदर्शन को `x86_64`, `Arm`, और `CUDA` से अलग करने से तीन तात्कालिक इंजीनियरिंग क्षमताएँ खुलती हैं:

1. **बहु-विक्रेता आपूर्ति-शृंखला लचीलापन।** यदि वेफ़र आवंटन, निर्यात लाइसेंसिंग, या विक्रेता मूल्य-निर्धारण किसी एक `CPU` या `GPU` परिवार को बाधित करता है, तो अभिन्न `WAIOS-SLS-ZC1` एक्सटेंट्स और `#![no_std]` क्रेट्स बिना मॉडल आउटपुट को पुनः सत्यापित किए या डेटाबेस सूचकांकों को फिर से लिखे (`BLAKE3` `840d67d0...` अपरिवर्तनीय) कुछ ही सेकंडों में `RISC-V RVA23`, `LoongArch64`, `OpenPOWER`, या `FPGA` सॉफ़्ट-कोरों पर पुनः संकलित हो जाते हैं।
2. **विषमांगी `Byzantine` अंतर-`ISA` मतदान।** सुरक्षा-महत्वपूर्ण एवियोनिक्स (`LEON4` `SPARC V9 BE`), ऑटोमोटिव (`ARMv8`/`RISC-V`), और वित्तीय निपटान (`s390x` `BE` + `x86_64` `LE`) हार्डवेयर ट्रोजनों, कंपाइलर गलत-संकलनों, या एमुलेटर बगों को पकड़ने के लिए `0`-बिट `BLAKE3` तुलना का उपयोग करते हुए *पूर्णतः स्वतंत्र सिलिकॉन डिज़ाइनों, फ़ाउंड्रियों, शब्द चौड़ाइयों, और एंडियननेस* के पार एक साथ अभिन्न कार्यभार चला सकते हैं (बिल्कुल जैसा `qemu-s390x 5.1.0` पर प्रदर्शित किया गया)।
3. **तीस-वर्षीय बाइनरी और अवस्था अभिलेखन।** चूँकि `WAIOS-SLS-ZC1` और `JSYN-v1` होस्ट पॉइंटर आकार या `libm` संस्करण से स्वतंत्र वायर-सटीक लिटिल-एंडियन लेआउट निर्दिष्ट करते हैं, इसलिए आज संग्रहीत किए गए ऑपरेटर दशकों बाद भविष्य के `64`-बिट, `128`-बिट, या स्थानिक प्रोसेसरों पर अभिन्न रूप से पुनः चलते हैं।

<div id="43-dual-lowering-paths--portable-llvm-autovectorization-and-zero-llvm-sovereign-emission" class="anchor-alias" aria-hidden="true"></div>

### 4.3 दोहरे लोअरिंग पथ: पोर्टेबल `LLVM` ऑटोवेक्टराइज़ेशन और शून्य-`LLVM` संप्रभु उत्सर्जन

सार्वभौमिक कंप्यूटिंग आवरग्लास के भीतर, निर्धारक कमर से लक्ष्य `ISA`s पर लोअरिंग खतरे के मॉडल और हार्डवेयर नवीनता के आधार पर दो पूरक संकलन मोड का समर्थन करती है:

```text
Canonical Form P = (S, E, δ, D, λ) ⊗ Exact Rings R0..R8
  ├── Path A (Throughput & Broad Tier-2 Reach):
  │     #![no_std] #![forbid(unsafe_code)] Rust ──► rustc / LLVM
  │     ──► 11 CPU ISAs (incl. 632 RVA23 RVV+Zbb ops, LoongArch LSX, s390x BE, SPARC V9 BE)
  │     ──► 4-Vendor WGSL / SPIR-V 1.6 GPUs + Hexagon HVX + Vela Ethos-U55
  │
  └── Path B (Zero-Compiler-Trust Sovereign Emission):
        openIE-dev/rce Direct Machine-Code Backend (0 LLVM LoC)
        ──► Native x86_64, AArch64, Static Linux RV64IM ELF64 (20/20 byte-exact), and wasm32
        ──► MLIR / CIRCT + openXC7 (Yosys + nextpnr-xilinx) License-Free FPGA Gateware
```

एक ही `256`-बिट `BLAKE3` ओरेकल के विरुद्ध Path A और Path B को विभेदक रूप से चलाना पारस्परिक कंपाइलर जाँच-योग्यता प्रदान करता है: Path A तत्काल `11` `CPU` लक्ष्यों और `14` त्वरक परिवारों के पार वेक्टर/मैट्रिक्स एक्सटेंशनों को खोलता है, जबकि Path B (विश्वसनीय बिल्ड पथ में `0` `LLVM` कोड पंक्तियाँ) यह सत्यापित करता है कि कोई भी अपस्ट्रीम `LLVM` बैकएंड पास महत्वपूर्ण `x86_64`, `AArch64`, `RV64IM`, `wasm32`, या `LUT6` `FPGA` परिनियोजनों पर प्रोग्राम के अर्थविज्ञान को चुपचाप नहीं बदलता।

<div id="44-extending-cross-isa-invariance-to-seven-bit-exact-substrates-verilog-2005-pe-and-disaggregated-qwen3-8b-kv-teleportation" class="anchor-alias" aria-hidden="true"></div>

### 4.4 सात बिट-सटीक सबस्ट्रेट्स (`Verilog-2005` `PE`) और विघटित `Qwen3-8B` `KV` टेलीपोर्टेशन तक अंतर-`ISA` अपरिवर्तनीयता का विस्तार

सहयोगी [Liquid Silicon](/papers/liquid-silicon/) अध्ययन (`waios-liquid`) के Phase 6 में, अंतर-स्थापत्य अपरिवर्तनीयता अनुदेश-फ़ेच करने वाले `CPU`s, `GPU` शेडर्स, बेयर-मेटल `seL4 Microkit 2.1.0` सुरक्षा डोमेनों, और `wasm32-wasip1` (`c8a89b2d3cca8f9a...`) से आगे बढ़कर **सातवें बिट-सटीक सबस्ट्रेट (संश्लेषित गेट-स्तरीय `CMOS` लॉजिक)** और लाइव अंतर-विक्रेता LLM विघटन तक विस्तारित होती है (`Measured`):

1. **सातवाँ सबस्ट्रेट (`Verilog-2005` `liquid_silicon_pe`):** ठोसीकृत टर्नरी मैट्रिक्स और `4`-चरणीय सटीक पाइथागोरस Givens-बटरफ़्लाई घूर्णनों को सीधे एक गुणक-मुक्त (`0` `DSP` / `0` `FP16`) `15,833 B` पाइपलाइन्ड `Verilog-2005` प्रसंस्करण अवयव (`5`-चक्र विलंबता, आरंभन अंतराल `II = 1`, `RTL` `BLAKE3` `c7829ef8bbf164a8...`) में लोअर करने से `Icarus Verilog` (`32` वेक्टर, `b46fa3c15ffebac5832d2f38...`) के अधीन **`512 / 512` चक्र-सटीक बिट-सटीक लेन समता** प्राप्त होती है और यह `Yosys` के माध्यम से **`81,431` `CMOS` सेलों, `2,011` `DFF` फ़्लिप-फ़्लॉपों, और `84,622` वायर बिट्स** (ऊर्जा का आँकड़ा वापस लिया गया) में संश्लेषित होता है।
2. **विघटित अंतर-विक्रेता `Qwen3-8B` प्रीफ़िल $\to$ डिकोड `KV` टेलीपोर्टेशन:** **`Apple M3 Ultra` (`ARM64` `macOS`)** पर `4` ठोसीकृत `Qwen3-8B-Q4_K_M.gguf` परतों के ऊपर `16`-टोकन प्रीफ़िल चलाना, `133,473 B` (`WLIQKV01` पूर्णांक `KV`-कैश + ठोसीकृत एक्सटेंट्स) को टेलीपोर्ट करना, और **`AMD Zen 5` (`x86_64` `Linux`: `169.2 µs/tok`, `5,910 tok/s`, `710.8 mJ` `RAPL` `reported_j`)** या **`Qualcomm QCM6490` (`ARM64` `2.89 W` Edge: `713.3 µs/tok`, `1,402 tok/s`, `22.4 mJ` `qcom_pmic` `measured_j` = `31.74×` कम डिकोड जूल)** पर दूरस्थ रूप से `8` टोकन डिकोड करना **अभिन्न `256`-बिट `BLAKE3` `KV` और टोकन डाइजेस्ट** `3e59fcdab5a466a837ed1237dfeda3c015789e79f8b67f2bf6b1c8e3e876641b` उत्पन्न करता है, जो यह प्रदर्शित करता है कि कंप्यूट-गहन प्रॉम्प्ट प्रीफ़िल और कम-वाटेज एज टोकन डिकोड बिना फ़्लोटिंग-पॉइंट `KV` विचलन के `x86_64` और `ARM64` चिप निर्माताओं के पार स्वतंत्र रूप से विभाजित हो सकते हैं।

---

<div id="5-comparison-against-cross-platform-compiler-stacks-and-global-replication-paths" class="anchor-alias" aria-hidden="true"></div>

## 5. क्रॉस-प्लेटफ़ॉर्म कंपाइलर स्टैक्स के विरुद्ध तुलना और वैश्विक प्रतिकृति पथ

<div id="51-five-axis-comparison-against-cuda-sycloneapi-openclvulkan-and-tvmiree" class="anchor-alias" aria-hidden="true"></div>

### 5.1 `CUDA`, `SYCL`/`oneAPI`, `OpenCL`/`Vulkan`, और `TVM`/`IREE` के विरुद्ध पाँच-अक्षीय तुलना

मौजूदा पोर्टेबिलिटी परतें एकाधिक त्वरकों के पार *कोड निष्पादन* को तो हल करती हैं, किंतु अंतर-विक्रेता बिटवाइज़ निर्धारकता (`H_proc = 0`), बिग-एंडियन/`32`-बिट CPU समानता, और `#![no_std]` बेयर-मेटल सुरक्षा को अनसुलझा छोड़ देती हैं (`Literature / Reported` और `Measured`):

| पोर्टेबिलिटी स्टैक | समर्थित `CPU` और त्वरक दायरा | अंतर-विक्रेता बिटवाइज़ आउटपुट तादात्म्य (`H_proc = 0`) | बिग-एंडियन (`MSB`) और `32`-बिट समर्थन | रनटाइम `TCB` और `#![no_std]` बेयर-मेटल व्यवहार्यता |
|---|---|---|---|---|
| **`CUDA` + `cuDNN` / `TensorRT`** | एकल-विक्रेता (केवल `NVIDIA` GPUs) | कार्यक्षेत्र ऑटोट्यूनिंग के अधीन GPU पीढ़ियों (`Hopper` बनाम `Blackwell`) के पार विचलित होता है | कोई नहीं (केवल `64b` `LSB` `x86_64`/`ARM64` होस्ट) | बहु-`GB` बंद `C++` रनटाइम + स्वामित्व वाला कर्नेल ड्राइवर |
| **`SYCL` / Intel `oneAPI` / `HIP`** | `Intel`, `AMD`, और आंशिक `NVIDIA` बैकएंड | फ़्लोटिंग-पॉइंट रिडक्शन सबग्रुप/वेवफ़्रंट आकार (`32` बनाम `64`) के अनुसार बदलते हैं | `64b` `LSB` होस्ट केंद्रित | विशाल `LLVM`/`DPC++` `std` होस्ट रनटाइम |
| **`OpenCL` / कच्चा `Vulkan` (`FP16`/`FP32`)** | व्यापक डेस्कटॉप और मोबाइल `GPU`/`DSP` पहुँच | अनपिन्ड `FP16`/`FP32` `FMA` और वर्कग्रुप एटॉमिक्स `1-10+ ULP` तक विचलित होते हैं | लिटिल-एंडियन बफ़र मान्यताएँ सामान्य | होस्ट ड्राइवर आवश्यक; केवल सटीक पूर्णांक `WGSL`/`SPIR-V` (`waiOS` पथ!) तक सीमित होने पर ही सुरक्षित |
| **`Apache TVM` / `MLIR-IREE`** [10] | बहु-बैकएंड टेंसर कंपाइलर (`CPU`, `GPU`, `Vulkan`, `Metal`, `MCU` `microTVM`) | थ्रूपुट (`autotvm`) को अनुकूलित करता है, शेड्यूल-आश्रित फ़्लोट पूर्णांकन की अनुमति देता है | मुख्यतः `LSB` `32b`/`64b`; बिग-एंडियन `s390x`/`SPARC` शायद ही कभी `BLAKE3` से द्वार-नियंत्रित | `IREE` C रनटाइम कॉम्पैक्ट (`~50 KB`) है, किंतु `0`-बिट `11`-`ISA` Merkle रसीदों और `Cinder` जूल से रहित है |
| **`waiOS` + `JouleDB` + `RCE` Hourglass** | **`11` `CPU` `ISA`s (`32/64b`, `LSB/MSB`) + `14` फ़ैब्रिक परिवार (`4`-विक्रेता `GPU`, `NPU`, `FPGA`, `PIM`, `QPU`)** | **`0`-बिट `BLAKE3` तादात्म्य (`840d67d0...` `11/11` `CPU`; `75c803d6...` `4/4` `GPU`)** | **`3 / 3` बिग-एंडियन (`s390x`, `POWER BE`, `SPARC V9`) + `2 / 2` `32b` सटीक** | **`#![no_std]` `#![forbid(unsafe_code)]`**; `seL4` `PD` और `Cortex-M55` में कोल्ड-बूट होता है |

<div id="52-reproducible-physical-silicon-replication-pathways-beyond-local-lab-hosts" class="anchor-alias" aria-hidden="true"></div>

### 5.2 स्थानीय प्रयोगशाला होस्टों से परे पुनरुत्पादनीय भौतिक-सिलिकॉन प्रतिकृति पथ

बाह्य शोधकर्ताओं को बिना पूँजीगत व्यय बाधाओं के हमारे `3` भौतिक प्रयोगशाला होस्टों (`Apple M3 Ultra`, `AMD Zen 5`, `NVIDIA Jetson Thor`, तथा `Qualcomm QCM6490` और `Alif DK-E7`) को भौतिक गैर-`x86`/गैर-`Arm` बोर्डों तक विस्तारित करने में सक्षम बनाने के लिए, तालिका 5.2 तालिका 3.1 के बाह्य `ELF` लक्ष्यों के संगत सत्यापित दूरस्थ और मुक्त-हार्डवेयर टेस्टबेड्स का दस्तावेज़ीकरण करती है:

| वैकल्पिक `ISA` / फ़ैब्रिक परिवार | सुलभ भौतिक सिलिकॉन टेस्टबेड (`2025-2026`) | सत्यापन कमांड और अपेक्षित `BLAKE3` सील |
|---|---|---|
| **`RISC-V 64` (`RV64GC` / `RVA23`)** | Scaleway `EM-RV1` बेयर-मेटल `RISC-V` (`fr-par-2`), `DeepComputing` Framework `DC-ROMA III`, `SpacemiT K1/K3` | `cargo run --release --example h32_alt_isa_revolution_gauntlet` $\to$ `840d67d0...52d18956d` |
| **`OpenPOWER v3.1` (`ppc64le` / `ppc64`)** | Oregon State University Open Source Lab (`OSU OSL`) निःशुल्क `IBM POWER10` सामुदायिक VMs और `Raptor Talos II` | मूल `POWER10` `VSX`/`MMA` निष्पादन $\to$ `840d67d0...52d18956d` |
| **`IBM Z s390x` बिग-एंडियन (`MSB`)** | `IBM LinuxONE Community Cloud` (`z16` / `z17` `s390x` Linux इंस्टेंस) | `840d67d0...52d18956d` पूर्णांक सील + मूल `z16` `0`-`ULP` `f32` (`NUM-F1`) की पुष्टि करता है |
| **`LoongArch64` (`LA64` `LSX`/`LASX`)** | कमोडिटी `Loongson 3A6000` / `2K3000` Mini-ITX बोर्ड (`Debian`/`Arch` `loongarch64`) | मूल `LSX` `128b` निष्पादन $\to$ `840d67d0...52d18956d` |
| **स्थानिक `Tensix` और `UPMEM` `DRAM-PIM`** | Koyeb Serverless `Tenstorrent Wormhole n300s` (`TT-Metalium`) और `UPMEM` Cloud `2,560`-DPU `DDR4` सर्वर | ऑन-टाइल `1.5 MB` `SRAM` `Block64` और इन-`DRAM` `BinaryHV` `XOR+POPCNT` |
| **मुक्त `FPGA` सॉफ़्ट-कोर (`VexRiscv` + `CFU`)** | `AMD Kria KV260` (`XCK26`) और `Artix-7` (`openXC7` लाइसेंस-मुक्त टूलचेन) | हार्डवेयर `LUT6` + `1,248 × DSP48E2` (`R0` + `R3` बिट-सटीक) |

<div id="53-five-rule-engineering-checklist-for-endian--and-word-width-invariant-systems" class="anchor-alias" aria-hidden="true"></div>

### 5.3 एंडियन- और शब्द-चौड़ाई-अपरिवर्तनीय प्रणालियों के लिए पाँच-नियम इंजीनियरिंग चेकलिस्ट

ग्यारह-स्थापत्य `waiOS-H32` ब्रिंग-अप को एक पुनरुपयोगी इंजीनियरिंग अनुशासन में निचोड़ने पर पाँच ठोस नियम प्राप्त होते हैं जो अपरिचित `ISA`s पर Day-0 पोर्टिंग विफलताओं को समाप्त कर देते हैं:

1. **कच्चे स्ट्रक्ट पॉइंटर कास्ट को निषिद्ध करें (`#![forbid(unsafe_code)]` + स्पष्ट `from_le_bytes` / `to_le_bytes`)।** प्रत्येक स्थायी या वायर हेडर (`WAIOS-SLS-ZC1`, `JSYN-v1`) मानक लिटिल-एंडियन बाइट ऐरे के माध्यम से स्थिर-चौड़ाई शब्दों को डिकोड करता है, जो `LSB` लक्ष्यों पर शून्य-लागत लोड और `MSB` लक्ष्यों (`s390x`, `OpenPOWER BE`, `SPARC V9`) पर एक एकल हार्डवेयर बाइट-उलटने वाले अनुदेश में संकलित होता है।
2. **क्रिप्टोग्राफ़िक हैश या बाइनरी फ़्रेमों में कभी भी सीधे `usize` या `isize` न डालें।** सभी स्लाइस लंबाइयों और ऑफ़सेट्स को स्पष्ट `u64` (`(len as u64).to_le_bytes()`) में मानकीकृत करें ताकि `32`-बिट (`i686`, `ARMv7`, `RV32IMAC`, `UPMEM`) और `64`-बिट लक्ष्य अभिन्न Merkle डाइजेस्ट उत्सर्जित करें।
3. **आंतरिक रिडक्शन को साहचर्य या स्पष्ट रूप से वृक्ष-पिन्ड रखें।** सटीक पूर्णांक रिंगों (`R0`-`R6`, `Q24`, `4,352`-बिट Kulisch) या ऊर्ध्वाधर रूप से वेक्टराइज़्ड `Ring R8` (`[f32; 8]` युग्मवार वृक्ष) का उपयोग करें ताकि परिवर्ती हार्डवेयर वेक्टर चौड़ाइयाँ (`128b` `LSX`/`NEON` बनाम `512b` `AVX-512` बनाम `VLA` `RVV 1.0`) कभी भी पूर्णांकन क्रम को न बदलें।
4. **विक्रेता इंट्रिन्सिक्स के बजाय स्लाइस बॉरो के ऊपर डेटा-समांतर लूप व्यक्त करें।** सुरक्षित निश्चित-खंड लूप (`&[u64; 157]`, `&[u8; 64]`), `LLVM` को बिना `#cfg` असेंबली ऋण के स्वचालित रूप से मूल `RVV 1.0` + `Zbb` (`632` संक्रियाएँ) और `LoongArch LSX` अनुदेश उत्सर्जित करने देते हैं।
5. **कार्यात्मक `QEMU` अनुरूपता (`unmetered`) को भौतिक रेल टेलीमेट्री (`measured_j` / `reported_j`) से पृथक रखें।** एमुलेटेड अनुदेश गिनतियों से कभी भी कृत्रिम शक्ति दावों का बहिर्वेशन (extrapolation) न करें।

---

<div id="6-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. खंडन मानदंड और खुली इंजीनियरिंग सीमाएँ

इस अध्ययन के प्रत्येक अंतर-`ISA` दावे को एक स्पष्ट खंडन शर्त (`ISA-F1` से `ISA-F5`) तथा कार्यात्मक एमुलेशन और भौतिक सिलिकॉन मापन के बीच स्पष्ट भेद के साथ युग्मित किया गया है:

| खंडनकारी ID | परीक्षणाधीन दावा | ठोस खंडन शर्त | वर्तमान आनुभविक स्थिति और खुली सीमा |
|---|---|---|---|
| **`ISA-F1`** · *भौतिक बाह्य-सिलिकॉन समता बनाम `QEMU` अनुरूपता* | भौतिक `RISC-V RVA23`, `LoongArch 3A6000`, `IBM POWER10`, `IBM Z z16`, और `LEON4 SPARC V9` बोर्ड `QEMU` ELF बाइनरियों पर प्रेक्षित सटीक `840d67d0...52d18956d` डाइजेस्ट उत्सर्जित करते हैं | `8` गैर-स्थानीय `ISA` लक्ष्यों में से किसी के लिए भी मूल भौतिक सिलिकॉन पर संकलित `ELF` बाइनरी को निष्पादित करने पर `840d67d0...` से `>= 1` बिट का विचलन होना | `3` भौतिक होस्ट (`M3 Ultra`, `Zen 5`, `Jetson Thor` + सहयोगी अध्ययनों में `QCM6490` व `Alif DK-E7`) वास्तविक सिलिकॉन पर सत्यापित; बेयर-मेटल `Scaleway EM-RV1` (`RISC-V`), `OSU OpenPOWER` (`POWER10`), `IBM LinuxONE` (`s390x`), और `Loongson 3A6000` भौतिक बोर्ड रन सक्रिय हार्डवेयर-सीडिंग कतार हैं |
| **`ISA-F2`** · *सख्त `unmetered` अनुरूपता ईमानदारी* | बाह्य-`ISA` `QEMU` रन कभी भी गढ़े हुए या बहिर्वेशित जूल आँकड़े रिपोर्ट नहीं करते | किसी भी लेजर प्रविष्टि द्वारा यूज़र-मोड या सिस्टम-मोड `QEMU` लक्ष्य को `unmetered` (`board_metered: false`) के बजाय `measured_j` या `reported_j` का श्रेय देना | `results/h32_alt_isa_revolution_proof.json` और तालिका 3.1 में कड़ाई से लागू: केवल `TI INA238`, `RAPL`, या `XNU AMU` संवेदकों वाले भौतिक होस्ट ही ऊर्जा मान उत्सर्जित करते हैं |
| **`ISA-F3`** · *ऑटोवेक्टराइज़ेशन प्रदर्शन बनाम हस्त-ट्यून्ड मैट्रिक्स इकाइयाँ* | पोर्टेबल `#![forbid(unsafe_code)]` Rust स्वच्छ रूप से `RVV 1.0` (`632` ops) और `LSX` (`128b`) में ऑटोवेक्टराइज़ होता है, किंतु बाह्य-गुणनफल मैट्रिक्स टाइलों (`AMX`, `SME2`, `POWER10 MMA`) को स्पष्ट टाइल लोअरिंग चाहिए | यह मान लेना कि अदिश/वेक्टर `LLVM` ऑटोवेक्टराइज़ेशन बिना कंपाइलर बैकएंड इंट्रिन्सिक्स या `MLIR` लोअरिंग के स्वचालित रूप से 2D मैट्रिक्स-रजिस्टर एक्सटेंशनों (`Intel AMX` `TMUL`, `Arm SME2`, `POWER10 MMA`) को लक्षित करता है | स्पष्ट रूप से परिबद्ध: `LLVM` 1D `SIMD` (`AVX-512`, `NEON`, `RVV 1.0`, `LSX`, `VSX`) को ऑटोवेक्टराइज़ करता है, जबकि 2D मैट्रिक्स टाइल रजिस्टरों के लिए समर्पित क्षमता-नियंत्रित `Ring R3` बैकएंड उत्सर्जकों की आवश्यकता होती है |
| **`ISA-F4`** · *`16`-बिट और उप-`32`-बिट `MCU` पता ऊपरी सीमा* | `waiOS` `#![no_std]` मूल रिंग बिना संशोधन के `32`-बिट `ARMv7`, `i686`, `RV32IMAC`, और `Cortex-M55` तक स्वच्छ रूप से संकलित होती हैं | सूक्ष्म-टाइल स्ट्रीमिंग के बिना अति-लघु `16`-बिट `MSP430` (`2-8 KB` `FRAM`) पर पूर्ण `41,824 B` `Block64` एक्सटेंट्स परिनियोजित करने से पता स्थान का ओवरफ़्लो होना | `32`-बिट और `64`-बिट लक्ष्य बिना संशोधन के उत्तीर्ण होते हैं; `8`/`16`-बिट `sub-16 KB` `MCU`s को `R0` `BenesLUT6` सूक्ष्म-वॉल्ट्स (`<= 4 KB`) की आवश्यकता होती है |
| **`ISA-F5`** · *विशिष्ट लक्ष्यों पर `LLVM` बैकएंड बग सतह* | अंतर-`ISA` `BLAKE3` तुलना कम-परखे गए `LLVM` बैकएंड्स (`sparc64`, `powerpc64` `BE`, `loongarch64`) में गलत-संकलनों को पकड़ती है | किसी Tier-2/Tier-3 बैकएंड पर एक `LLVM` अनुदेश-चयन बग द्वारा परीक्षण सुइट के बाहर अपरीक्षित इनपुटों पर नियंत्रण प्रवाह को चुपचाप बदल देना | `11`-लक्ष्य विभेदक निष्पादन को शून्य-`LLVM` संप्रभु संकलन (`openIE-dev/rce` `4`-`ISA` प्रत्यक्ष उत्सर्जक [11]) और `Charon`/`Aeneas` `Lean 4` फलनिक निष्कर्षण ([`/papers/rust-to-lean-six-kernel-extraction/`](/papers/rust-to-lean-six-kernel-extraction/)) के साथ युग्मित करके शमन किया गया |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## संदर्भ

<ol data-refs>
<li>RISC-V International, <i>RISC-V RVA23 Profile Specification (`RVA23U64` and `RVA23S64`, mandating `RVV 1.0` Vector and `Zbb`/`Zvbb` Bit-Manipulation Extensions)</i>, Ratified Standard, October 2024. https://riscv.org/specifications/ratified/</li>
<li>Y. Xu, Z. Yu, D. Tang, G. Chen, L. Chen, L. Gou, Y. Jin, Q. Li, X. Li, Z. Li, et al., "Towards developing high performance RISC-V processors using agile methodology (`XiangShan` / `Kunminghu`)," in <i>55th IEEE/ACM International Symposium on Microarchitecture (MICRO)</i>, pp. 1178-1199, 2022, and <i>Kunminghu-v3</i> open RTL releases, Beijing Institute of Open Source Chip, 2025-2026.</li>
<li>OpenPOWER Foundation and IBM Corporation, <i>Power ISA Version 3.1C (`VSX` and Matrix-Multiply Assist `MMA` Architecture)</i>, 2024-2025. https://openpowerfoundation.org/specifications/isa/</li>
<li>Loongson Technology Corporation, <i>LoongArch Reference Manual Volume 1: Basic Architecture (`LA64`, `LSX` 128-bit and `LASX` 256-bit Vector Extensions)</i>, and Rust `loongarch64-unknown-linux-gnu` Tier-2 platform documentation, 2023-2026.</li>
<li>Tenstorrent Inc., <i>TT-Metalium Low-Level Programming Model and Tensix Tile Architecture (`Wormhole` and `Blackhole`)</i>, open-source documentation, 2024-2026. https://github.com/tenstorrent/tt-metal</li>
<li>D. Abts, J. Ross, J. Sparling, M. Wong-VanHaren, M. Baker, T. Hawkins, A. Bell, J. Thompson, T. Kahsai, G. Kimmell, et al., "Think fast: A tensor streaming processor (`TSP` / `Groq LPU`) for accelerating deep learning workloads," in <i>47th ACM/IEEE Annual International Symposium on Computer Architecture (ISCA)</i>, pp. 145-158, 2020. doi:10.1109/ISCA45697.2020.00023</li>
<li>J. Gómez-Luna, I. El Hajj, I. Fernandez, C. Giannoula, G. F. Oliveira, and O. Mutlu, "Benchmarking a new paradigm: Experimental analysis and characterization of a real processing-in-memory system (`UPMEM DRAM-PIM`)," <i>IEEE Access</i> 10, pp. 52565-52608, 2022. doi:10.1109/ACCESS.2022.3174101</li>
<li>C. Papon, "VexRiscv and NaxRiscv: Open-source SpinalHDL RISC-V processors with Custom Function Unit (`CFU`) extensions," SpinalHDL open-source hardware repository, 2018-2026. https://github.com/SpinalHDL/VexRiscv</li>
<li>Open Interface Engineering, "The Language Constellation: 12,117 Catalogued Languages and 270 Measured Tree-Sitter Grammars Across 131 Universal Constructs," <code>openIE-dev/rce</code> commit <code>258cbb11</code>, 2026. <a href="/constellation/">/constellation/</a></li>
<li>T. Chen, T. Moreau, Z. Jiang, L. Zheng, E. Yan, H. Shen, M. Cowan, L. Wang, Y. Hu, L. Ceze, C. Guestrin, and A. Krishnamurthy, "TVM: An automated end-to-end optimizing compiler for deep learning," in <i>13th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 578-594, 2018; The IREE Authors, <i>MLIR-IREE Compiler and Runtime</i>, 2020-2026.</li>
<li>Open Interface Engineering, "Pipelines for Computer Automation of Software Development and Maintenance (Sovereign Zero-LLVM 4-ISA Backend)," 2026. <a href="/papers/software-automation-pipelines/">/papers/software-automation-pipelines/</a></li>
</ol>
