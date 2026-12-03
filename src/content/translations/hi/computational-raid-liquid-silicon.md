---
title: "लिक्विड सिलिकॉन के लिए कम्प्यूटेशनल RAID: विषम हार्डवेयर पर क्षमता-सैंडबॉक्स स्ट्राइपिंग, क्रमिक कोरम, कोडित रैखिक बीजगणित, और ऊष्मागतिक योजना चयन"
deck: "स्थैतिक पाँच-गुना प्रतिकृति और पीक टेरा-ऑपरेशंस-प्रति-सेकंड (TOPS) खरीद को स्वामित्व वाले विषम कंप्यूटरों के लिए कम्प्यूटेशनल रिडंडेंट ऐरे ऑफ इंडिपेंडेंट डिस्क्स (RAID) के बीजगणितीय व ऊष्मागतिक अनुशासन से प्रतिस्थापित करना, जिसमें क्षमता-पृथक सैंडबॉक्स, Apple 64-बिट Arm (ARM64), Advanced Micro Devices (AMD) Zen 5 तथा Intel x86_64 के पार लाइव त्रि-विक्रेता बिट-सटीक निष्पादन, क्रमिक बाइज़ेंटाइन कोरम, Reed-Solomon और Lagrange कोडित आव्यूह गुणन, कमिट-पश्चात गुप्त-बीज Freivalds सत्यापन, और रैखिक-प्रोग्रामिंग समय-सीमा स्ट्राइपिंग एकीकृत हैं।"
lang: "hi"
source: "computational-raid-liquid-silicon"
complete: true
---

<div id="computational-raid-for-liquid-silicon-capability-sandboxed-striping-escalating-quorums-coded-linear-algebra-and-thermodynamic-scheme-selection-across-heterogeneous-hardware" class="anchor-alias" aria-hidden="true"></div>

*{{revision}}। सहचर लिक्विड ट्रैक अध्ययन: [तरल भाषा (अध्ययन #36)](/papers/liquid-language/) · [संवेदी चैनल वास्तुकला (अध्ययन #37)](/papers/sensory-channel-collapse-bci-intent/) · [वर्चुअल सिलिकॉन से लिक्विड सिलिकॉन तक](/papers/liquid-silicon/)। पुनरुत्पादनीय रसीदें: [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json)।*

<ul id="terms" class="sr-only" aria-label="परिभाषित संक्षिप्त नाम और संक्षेपाक्षर">
  <li>ABI: अनुप्रयोग बाइनरी इंटरफ़ेस (Application Binary Interface)</li>
  <li>ABFT: एल्गोरिथ्म-आधारित दोष सहिष्णुता (Algorithm-Based Fault Tolerance)</li>
  <li>AI: कृत्रिम बुद्धिमत्ता (Artificial Intelligence)</li>
  <li>ALU: अंकगणितीय तर्क इकाई (Arithmetic Logic Unit)</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AMU: Apple गतिविधि मॉनिटर इकाई ऊर्जा काउंटर (Activity Monitor Unit)</li>
  <li>ANE: Apple Neural Engine</li>
  <li>API: अनुप्रयोग प्रोग्रामिंग इंटरफ़ेस (Application Programming Interface)</li>
  <li>APU: त्वरित प्रसंस्करण इकाई (Accelerated Processing Unit)</li>
  <li>ARM64: 64-बिट Arm निर्देश सेट वास्तुकला</li>
  <li>ASIC: अनुप्रयोग-विशिष्ट एकीकृत परिपथ (Application-Specific Integrated Circuit)</li>
  <li>ASPLOS: प्रोग्रामिंग भाषाओं और ऑपरेटिंग सिस्टम के लिए वास्तुशिल्प समर्थन (Architectural Support for Programming Languages and Operating Systems)</li>
  <li>AST: अमूर्त वाक्य-विन्यास वृक्ष (Abstract Syntax Tree)</li>
  <li>AVX: Advanced Vector Extensions</li>
  <li>AVX2: Advanced Vector Extensions 2</li>
  <li>BCI: ब्रेन-कंप्यूटर इंटरफ़ेस (Brain-Computer Interface)</li>
  <li>BF16: ब्रेन प्लवमान बिंदु 16-बिट निरूपण (Brain Floating Point)</li>
  <li>BFT: बाइज़ेंटाइन दोष सहिष्णुता (Byzantine Fault Tolerance)</li>
  <li>BLAKE3: 256-बिट क्रिप्टोग्राफिक वृक्ष हैश फलन</li>
  <li>BOINC: Berkeley Open Infrastructure for Network Computing</li>
  <li>BOS: अनुक्रम-आरंभ टोकन (Beginning-of-Sequence)</li>
  <li>BPE: बाइट युग्म एन्कोडिंग (Byte Pair Encoding)</li>
  <li>CALM: तार्किक एकदिष्टता के रूप में संगति (Consistency As Logical Monotonicity)</li>
  <li>CAP: क्षमता वर्णनकर्ता (Capability descriptor)</li>
  <li>CapDL: seL4 क्षमता वितरण भाषा (Capability Distribution Language)</li>
  <li>CAS: सामग्री-संबोधित भंडारण (Content-Addressed Storage)</li>
  <li>CC: कैश-सुसंगत (Cache-Coherent)</li>
  <li>ccNUMA: कैश-सुसंगत गैर-एकसमान मेमोरी पहुँच (Cache-Coherent Non-Uniform Memory Access)</li>
  <li>CEGIS: प्रतिउदाहरण-निर्देशित आगमनात्मक संश्लेषण (Counterexample-Guided Inductive Synthesis)</li>
  <li>CENTAUR: IEEE A-SSCC 2025 में रिपोर्ट किया गया अति-कुशल मिश्रित-परिशुद्धता इन-मेमोरी संगणना त्वरक</li>
  <li>CIM: मेमोरी-में-संगणना (Compute-In-Memory)</li>
  <li>CLI: कमांड-लाइन इंटरफ़ेस (Command-Line Interface)</li>
  <li>CMOS: पूरक धातु-ऑक्साइड-अर्धचालक (Complementary Metal-Oxide-Semiconductor)</li>
  <li>CODATA: अंतर्राष्ट्रीय विज्ञान परिषद डेटा समिति (Committee on Data of the International Science Council)</li>
  <li>CPU: केंद्रीय प्रसंस्करण इकाई (Central Processing Unit)</li>
  <li>CRAID: कम्प्यूटेशनल RAID असिद्धिकारक परिवार उपसर्ग</li>
  <li>CSPRNG: क्रिप्टोग्राफिक रूप से सुरक्षित छद्म-यादृच्छिक संख्या जनित्र (Cryptographically Secure Pseudorandom Number Generator)</li>
  <li>CXL: Compute Express Link</li>
  <li>DAC: डिज़ाइन ऑटोमेशन कॉन्फ़्रेंस (Design Automation Conference)</li>
  <li>DC: दिष्ट धारा (Direct Current)</li>
  <li>DISC: वितरित संगणना पर अंतर्राष्ट्रीय संगोष्ठी (International Symposium on Distributed Computing)</li>
  <li>DMA: प्रत्यक्ष मेमोरी पहुँच (Direct Memory Access)</li>
  <li>DRAM: गतिशील यादृच्छिक-पहुँच मेमोरी (Dynamic Random-Access Memory)</li>
  <li>DSA: DeepSeek विरल ध्यान (DeepSeek Sparse Attention)</li>
  <li>DSM: वितरित साझा मेमोरी (Distributed Shared Memory)</li>
  <li>ECC: त्रुटि-सुधार कोड मेमोरी (Error-Correcting Code memory)</li>
  <li>EPFL: École Polytechnique Fédérale de Lausanne</li>
  <li>ETH: Eidgenössische Technische Hochschule Zürich</li>
  <li>FHE: पूर्णतः समरूपी गोपनीयकरण (Fully Homomorphic Encryption)</li>
  <li>FLOPS: प्रति सेकंड प्लवमान-बिंदु संक्रियाएँ (Floating-Point Operations Per Second)</li>
  <li>FMA: संलयित गुणा-जोड़ (Fused Multiply-Add)</li>
  <li>FP16: 16-बिट IEEE-754 प्लवमान बिंदु</li>
  <li>FP32: 32-बिट IEEE-754 प्लवमान बिंदु</li>
  <li>FPGA: फ़ील्ड-प्रोग्रामेबल गेट ऐरे (Field-Programmable Gate Array)</li>
  <li>FTO: संचालन-स्वतंत्रता पेटेंट एवं पूर्व-कला सीमा (Freedom-to-Operate)</li>
  <li>FUSE: यूज़रस्पेस में फ़ाइलसिस्टम (Filesystem in Userspace)</li>
  <li>GB: गीगाबाइट (Gigabyte)</li>
  <li>GDSII: Graphic Data System II वेफ़र फ़ोटोमास्क प्रारूप</li>
  <li>GEMM: सामान्य आव्यूह गुणन (General Matrix Multiplication)</li>
  <li>GF: गाल्वा क्षेत्र / परिमित अभाज्य क्षेत्र (Galois Field)</li>
  <li>GGUF: GPT-Generated Unified Format क्वांटाइज़्ड मॉडल पात्र</li>
  <li>GPU: ग्राफ़िक्स प्रसंस्करण इकाई (Graphics Processing Unit)</li>
  <li>HBM: उच्च बैंडविड्थ मेमोरी (High Bandwidth Memory)</li>
  <li>HBM2: उच्च बैंडविड्थ मेमोरी पीढ़ी 2</li>
  <li>HBM2e: विस्तारित उच्च बैंडविड्थ मेमोरी पीढ़ी 2</li>
  <li>HC1: Taalas हार्डवायर्ड मास्क-ROM Llama इन्फ़रेंस प्रोसेसर</li>
  <li>HPC: उच्च-प्रदर्शन संगणना (High-Performance Computing)</li>
  <li>HTML: हाइपरटेक्स्ट मार्कअप भाषा (HyperText Markup Language)</li>
  <li>HTP: Qualcomm Hexagon Tensor Processor</li>
  <li>HTTP: हाइपरटेक्स्ट ट्रांसफ़र प्रोटोकॉल (Hypertext Transfer Protocol)</li>
  <li>HVX: Qualcomm Hexagon Vector Extensions</li>
  <li>IEEE: इंस्टीट्यूट ऑफ इलेक्ट्रिकल एंड इलेक्ट्रॉनिक्स इंजीनियर्स (Institute of Electrical and Electronics Engineers)</li>
  <li>INA238: Texas Instruments परिशुद्ध डिजिटल शक्ति मॉनिटर</li>
  <li>IO: इनपुट/आउटपुट (Input/Output)</li>
  <li>IOKit: macOS कर्नेल डिवाइस ड्राइवर फ़्रेमवर्क</li>
  <li>IP: इंटरनेट प्रोटोकॉल (Internet Protocol)</li>
  <li>IPC: अंतर-प्रक्रिया संचार (Inter-Process Communication)</li>
  <li>ISA: निर्देश सेट वास्तुकला (Instruction Set Architecture)</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>KB: किलोबाइट (Kilobyte)</li>
  <li>KLU: Clark Kent LU विरल प्रत्यक्ष परिपथ सॉल्वर</li>
  <li>KV: कुंजी-मान ध्यान कैश (Key-Value)</li>
  <li>LAN: स्थानीय-क्षेत्र नेटवर्क (Local-Area Network)</li>
  <li>LCC: लाग्रांज कोडित संगणना (Lagrange Coded Computing)</li>
  <li>LIQB1: तरल भाषा 64-बाइट बाइनरी वायर प्रारूप संस्करण 1</li>
  <li>LLM: बृहद भाषा मॉडल (Large Language Model)</li>
  <li>LP: रैखिक प्रोग्रामिंग (Linear Programming)</li>
  <li>LRAT: रैखिक विभेदन असममित पुनरुक्ति प्रमाण प्रारूप (Linear Resolution Asymmetric Tautology)</li>
  <li>LUT: लुकअप तालिका (Lookup Table)</li>
  <li>LUT4: चार-बिट लुकअप तालिका</li>
  <li>M3U: Apple M3 Ultra</li>
  <li>MAC: गुणा-संचय संक्रिया (Multiply-Accumulate operation)</li>
  <li>MB: मेगाबाइट (Megabyte)</li>
  <li>MCP: Model Context Protocol</li>
  <li>MDS: अधिकतम दूरी पृथक्करणीय बीजगणितीय कोड (Maximum Distance Separable)</li>
  <li>MEEK: DAC 2025 में रिपोर्ट किया गया विषम कोर-स्तरीय निष्पादन चेकर</li>
  <li>MICRO: सूक्ष्म-वास्तुकला पर IEEE/ACM अंतर्राष्ट्रीय संगोष्ठी</li>
  <li>MLX: Apple Silicon ऐरे एवं मशीन-लर्निंग फ़्रेमवर्क</li>
  <li>MMIO: मेमोरी-मानचित्रित इनपुट/आउटपुट (Memory-Mapped Input/Output)</li>
  <li>MOESI: Modified-Owned-Exclusive-Shared-Invalid कैश-सुसंगति प्रोटोकॉल</li>
  <li>MOSFET: धातु-ऑक्साइड-अर्धचालक क्षेत्र-प्रभाव ट्रांज़िस्टर</li>
  <li>MOSIX: Multicomputer Operating System for UNIX</li>
  <li>MT: बहु-थ्रेड (Multi-Thread)</li>
  <li>NEON: Arm उन्नत SIMD वास्तुकला विस्तार</li>
  <li>NPU: न्यूरल प्रसंस्करण इकाई (Neural Processing Unit)</li>
  <li>NUMA: गैर-एकसमान मेमोरी पहुँच (Non-Uniform Memory Access)</li>
  <li>NVIDIA: NVIDIA Corporation त्वरित संगणना विक्रेता</li>
  <li>OOM: मेमोरी-समाप्ति निरस्तीकरण स्थिति (Out-of-Memory)</li>
  <li>OS: ऑपरेटिंग सिस्टम (Operating System)</li>
  <li>OSDI: ऑपरेटिंग सिस्टम डिज़ाइन और कार्यान्वयन पर USENIX संगोष्ठी</li>
  <li>OSS: मुक्त-स्रोत सॉफ़्टवेयर (Open-Source Software)</li>
  <li>PASS: पूर्व-पंजीकृत असिद्धिकारक जाँच उत्तीर्ण</li>
  <li>PD: seL4 संरक्षण डोमेन (Protection Domain)</li>
  <li>PID: प्रक्रिया पहचानकर्ता (Process Identifier)</li>
  <li>PMIC: शक्ति प्रबंधन एकीकृत परिपथ (Power Management Integrated Circuit)</li>
  <li>POSIX: पोर्टेबल ऑपरेटिंग सिस्टम इंटरफ़ेस (Portable Operating System Interface)</li>
  <li>QCM6490: Qualcomm Dragonwing औद्योगिक सिस्टम-ऑन-चिप</li>
  <li>QF: परिमाणक-मुक्त (Quantifier-Free)</li>
  <li>QNN: Qualcomm Neural Network SDK</li>
  <li>QUIC: UDP-आधारित बहुसंकेतित गोपनीयकृत परिवहन प्रोटोकॉल</li>
  <li>RAID: स्वतंत्र डिस्कों की अतिरेकी शृंखला (यहाँ कम्प्यूटेशनल RAID में सामान्यीकृत)</li>
  <li>RAIS: स्वतंत्र सर्वरों की अतिरेकी शृंखला (भंडारण/सर्वर फ़ेलओवर वास्तुकला)</li>
  <li>RAM: यादृच्छिक-पहुँच मेमोरी (Random-Access Memory)</li>
  <li>RAPL: Running Average Power Limit हार्डवेयर ऊर्जा काउंटर</li>
  <li>RDMA: दूरस्थ प्रत्यक्ष मेमोरी पहुँच (Remote Direct Memory Access)</li>
  <li>RISC: लघुकृत निर्देश सेट कंप्यूटर (Reduced Instruction Set Computer)</li>
  <li>RMS: वर्ग माध्य मूल (Root Mean Square)</li>
  <li>ROM: पठन-मात्र मेमोरी (Read-Only Memory)</li>
  <li>RPC: दूरस्थ प्रक्रिया कॉल (Remote Procedure Call)</li>
  <li>RRNS: अतिरेकी अवशेष संख्या प्रणाली (Redundant Residue Number System)</li>
  <li>RUP: उत्क्रम इकाई संचरण (Reverse Unit Propagation)</li>
  <li>RV32G: 32-बिट RISC-V सामान्य-प्रयोजन निर्देश सेट</li>
  <li>SAT: बूलियन संतुष्टि समस्या (Boolean Satisfiability)</li>
  <li>SC26: उच्च प्रदर्शन संगणना, नेटवर्किंग, भंडारण और विश्लेषण हेतु अंतर्राष्ट्रीय सम्मेलन 2026</li>
  <li>SDC: मूक डेटा भ्रष्टाचार (Silent Data Corruption)</li>
  <li>SGI: Silicon Graphics, Inc.</li>
  <li>SHA: सुरक्षित हैश एल्गोरिथ्म (Secure Hash Algorithm)</li>
  <li>SHM: साझा मेमोरी (Shared Memory)</li>
  <li>SIGBUS: POSIX बस-त्रुटि संरक्षण दोष संकेत</li>
  <li>SIGSEGV: POSIX खंडन-उल्लंघन दोष संकेत</li>
  <li>SIMD: एकल निर्देश बहु डेटा (Single Instruction Multiple Data)</li>
  <li>SLA: सेवा-स्तरीय समझौता (Service-Level Agreement)</li>
  <li>SLS: एकल-स्तरीय भंडार (Single-Level Store)</li>
  <li>SNN: स्पाइकिंग तंत्रिका नेटवर्क (Spiking Neural Network)</li>
  <li>SNR: सिग्नल-टू-नॉइज़ अनुपात (Signal-to-Noise Ratio)</li>
  <li>SPEF: मानक परजीवी विनिमय प्रारूप (Standard Parasitic Exchange Format)</li>
  <li>SPICE: एकीकृत परिपथ ज़ोर के साथ सिमुलेशन प्रोग्राम (Simulation Program with Integrated Circuit Emphasis)</li>
  <li>SRAM: स्थैतिक यादृच्छिक-पहुँच मेमोरी (Static Random-Access Memory)</li>
  <li>SSCC: IEEE एशियन सॉलिड-स्टेट सर्किट्स कॉन्फ़्रेंस (A-SSCC)</li>
  <li>SSH: Secure Shell प्रोटोकॉल</li>
  <li>SSI: एकल सिस्टम छवि (Single System Image)</li>
  <li>SWIM: स्केलेबल दुर्बल-संगत संक्रमण-शैली प्रक्रिया समूह सदस्यता प्रोटोकॉल</li>
  <li>TB: टेराबाइट (Terabyte)</li>
  <li>TB4: Thunderbolt 4 इंटरकनेक्ट</li>
  <li>TB5: Thunderbolt 5 (80/120 Gbps) इंटरकनेक्ट</li>
  <li>TCP: ट्रांसमिशन कंट्रोल प्रोटोकॉल (Transmission Control Protocol)</li>
  <li>TDP: तापीय डिज़ाइन शक्ति (Thermal Design Power)</li>
  <li>TFLOPS: प्रति सेकंड टेरा प्लवमान-बिंदु संक्रियाएँ</li>
  <li>TI: Texas Instruments</li>
  <li>TOPS: प्रति सेकंड टेरा-संक्रियाएँ (Tera-Operations Per Second)</li>
  <li>UC: कैलिफ़ोर्निया विश्वविद्यालय (University of California)</li>
  <li>UCB: सार्वभौमिक कोडिंग आधार (Universal Coding Basis)</li>
  <li>UIUC: इलिनोइस विश्वविद्यालय अर्बाना-शैम्पेन (University of Illinois Urbana-Champaign)</li>
  <li>ULP: अंतिम स्थान में इकाई (Unit in the Last Place)</li>
  <li>UMA: एकीकृत मेमोरी वास्तुकला (Unified Memory Architecture)</li>
  <li>UN: संयुक्त राष्ट्र (United Nations)</li>
  <li>UNIX: बेल लैब्स बहु-उपयोगकर्ता ऑपरेटिंग सिस्टम वंशावली</li>
  <li>USB: यूनिवर्सल सीरियल बस (Universal Serial Bus)</li>
  <li>USB4: यूनिवर्सल सीरियल बस पीढ़ी 4</li>
  <li>UTC: समन्वित सार्वभौमिक समय (Coordinated Universal Time)</li>
  <li>VFS: आभासी फ़ाइलसिस्टम (Virtual Filesystem)</li>
  <li>VM: आभासी मशीन (Virtual Machine)</li>
  <li>WAI: World-Agent Interface</li>
  <li>WAI2: World-Agent Interface संस्करण 2</li>
  <li>WAIOS: हार्डवेयर-अपरिवर्ती ऑपरेटिंग आधार (Hardware-Invariant Operating Substrate)</li>
  <li>WAN: विस्तृत-क्षेत्र नेटवर्क (Wide-Area Network)</li>
  <li>WASI: WebAssembly System Interface</li>
  <li>WASM: WebAssembly</li>
  <li>WGSL: WebGPU Shading Language</li>
  <li>WLIQKV01: विसंयोजित पूर्णांक KV-कैश वायर फ्रेम मैजिक</li>
  <li>WPP: विश्व जनसंख्या संभावनाएँ (World Population Prospects)</li>
  <li>XNU: macOS संकर कर्नेल</li>
  <li>ZC1: शून्य-प्रतिलिपि संस्करण-1 एक्सटेंट प्रारूप</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  अभिलेखीय मुद्रित संस्करण: <a href="/pdfs/computational-raid-liquid-silicon.pdf">HTML-से-PDF</a> · नियतात्मक एवं लाइव क्रॉस-विक्रेता रसीदें (<code>9 / 9</code> फ़ाइलें, <code>--verify-replay</code> के माध्यम से SHA-256 सत्यापित): <a href="/data/liquid-raid/manifest.json">/data/liquid-raid/manifest.json</a> (<code>sha256: 5f6b929907099915...</code>) · लाइव 3-विक्रेता डाइजेस्ट: <a href="/data/liquid-raid/live-cross-vendor-digests.json">/data/liquid-raid/live-cross-vendor-digests.json</a>
</p>

> **शासक सिद्धांत: कम्प्यूट तक पहुँच ही उत्पाद है। कोई एकाधिकार खाई (मोअट) नहीं।** 2026 के मध्य में अनुमानित **`8.301 अरब`** लोगों (`UN WPP 2024`) के बीच, अरबों सक्षम लैपटॉप, डेस्कटॉप, वर्कस्टेशन और एज मॉड्यूल निष्क्रिय पड़े रहते हैं या एकल-विक्रेता सॉफ़्टवेयर साइलो के पीछे बंद रहते हैं, जबकि केंद्रीकृत डेटासेंटर हार्डवेयर आपूर्ति अवरोधों और प्रति-सर्वर `2.5 kW` विशिष्टीकरण के पीछे अग्रणी इन्फ़रेंस का राशनिंग करते हैं। Open Interface Engineering **कम्प्यूटेशनल RAID (Computational RAID)** का निर्माण इसलिए करता है ताकि स्वामित्व वाला हार्डवेयर बिना शर्त उसके स्वामी के पास रहे, होस्ट रूट पहुँच के बजाय डिफ़ॉल्ट-अस्वीकृति क्षमता सैंडबॉक्स (`seL4` संरक्षण डोमेन और `WASI` कैप्सूल) शेड्यूलिंग की एकमात्र इकाई के रूप में कार्य करें, और जहाँ भी बीजगणितीय सत्यापन या समता (parity) लागू होती है, वहाँ प्रतिद्वंद्वी चिप निर्माताओं के पार दोष-सहिष्णु निष्पादन **`5.000×`** क्रूर-बल बाइज़ेंटाइन प्रतिकृति के बजाय एकल-रन ऊर्जा के मात्र **`1.006×` से `1.503×`** पर संपन्न हो।

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## सारांश

विषम कंप्यूटरों को एक विश्वसनीय, उच्च-थ्रूपुट पूल में संयोजित करने के प्रयास बार-बार दो विपरीत चरम सीमाओं पर विफल रहे हैं: पारदर्शी एकल सिस्टम छवि (`SSI`) कर्नेल तब ढह जाते हैं जब सूक्ष्म-कणिका पेज फ़ॉल्ट या सिस्टोलिक सक्रियताएँ ऑन-पैकेज तारों की तुलना में `250×` से `14,124×` धीमे स्थानीय-क्षेत्र इंटरकनेक्ट को पार करती हैं, जबकि भोली बाइज़ेंटाइन दोष सहिष्णुता (`BFT`) संगणना ऊर्जा को `2f + 1` से गुणा कर देती है ($f = 2$ पर `5.0×`) और `1-4 ULP` क्रॉस-विक्रेता प्लवमान-बिंदु विचलन के अंतर्गत पूरी तरह टूट जाती है। इसके विपरीत, क्रिप्टोग्राफिक आउटसोर्सिंग (`FHE` और `zkML`) प्रूवर ऊर्जा को **$10^3\times$ से $10^5\times$** तक फुला देती है, जिससे रोज़मर्रा की निजी संगणना पहुँच से बाहर हो जाती है।

यह अध्ययन **लिक्विड सिलिकॉन के लिए कम्प्यूटेशनल RAID** को औपचारिक रूप देता है और अनुभवजन्य रूप से सत्यापित करता है: एक क्षमता-सैंडबॉक्स अनुशासन जो शास्त्रीय भंडारण-ऐरे अतिरेक अवधारणाओं (`RAID 0`, `RAID 1`, `RAID 5`, `RAID 6`, पृष्ठभूमि `Scrub`, और `Hot Spare` फ़ेलओवर) को सटीक-पूर्णांक संगणनात्मक आकारिकियों ($H_{\text{proc}} = 0$) पर मानचित्रित करता है। कृत्रिम `TDP × utilization` सन्निकटनों (`Phase 0` टेलीमेट्री उन्नयन) और फ़िक्स्चर स्ट्रिंग्स (`"mill-core-step-canonical"`) को तीन भौतिक सिलिकॉन वास्तुकलाओं, अर्थात् **`Apple M3 Ultra`** (`arm64` macOS, `macmon pipe` के माध्यम से रूट-रहित `IOReport`), **`AMD Ryzen AI Max+ 395`** (`x86_64` Linux, `RAPL` `energy_uj` + `amdgpu` hwmon), और **`Intel Core i9-13900H`** (`x86_64` Linux, `RAPL` `energy_uj`) के पार **लाइव बहु-विक्रेता हार्डवेयर निष्पादन (`Phase 1`)** से प्रतिस्थापित करने पर, मूल्यांकित सभी पाँचों कार्यभार (`W1` विहित `(3,4,5)` और सतत `8`-त्रिक पाइथागोरस Givens बटरफ्लाई, `W2` `512×512` `int8`/त्रि-आधारी `GEMM`, `W3` `4096`-पैमाना टाइल्ड `GEMM`, और `W4` `64`-टोकन स्व-प्रतिगामी डिकोड) तीनों चिप निर्माताओं में **100% समान `SHA-256` और `BLAKE3` डाइजेस्ट** उत्सर्जित करते हैं, जबकि कार्यभार आकारों के अनुसार ऊर्जा विजेताओं को **`4.4×` से `6.0×`** तक पलट देते हैं। **प्रति परिकल्पना `10,000` नियतात्मक दोष-इंजेक्शन परीक्षणों (`H0` से `H4` तथा ऋणात्मक नियंत्रण)** में, क्रमिक `Compare-3 -> 3-of-5` कोरम (`H0`) `Always-5` ऊर्जा को **`39.90%` समरूपी / `72.89%` जूल-क्रमबद्ध** घटाते हैं (`0 / 10,000` छूटे दोष); Reed-Solomon `MDS` कोडित `GEMM` (`H1`) `5`-मार्गी दर्पण ऊर्जा के **`0.301×` ($K=8, N=12$) और `0.400×` ($K=4, N=8$)** पर चलता है (`0 / 10,000` छूटे बाइज़ेंटाइन या विलोपन भ्रष्टाचार); कमिट-पश्चात गुप्त-बीज Freivalds जाँच (`H2`) एकल-रन ऊर्जा के **`1.0057×`** ($n = 4096$) पर **`10,000 / 10,000` (`100%`)** शून्य-समष्टि जाली आव्यूहों को पकड़ लेती है जो स्थिर-सदिश Huang-Abraham `ABFT` (`100%` मिथ्या स्वीकृति) को मूर्ख बना देते हैं; क्षमता-आधारित `LP` स्ट्राइपिंग (`H3`) ढीली क्षमता के अधीन `mac-ssi` की `40 -> 22 tok/s` `3`-नोड मंदी की व्याख्या करती है और सख्त समय-सीमा के अधीन समान-विभाजन की तुलना में **`45.02%` ऊर्जा बचाती है (`2.53×` तेज़ मेकस्पैन)**; एकल-चिप `1.5×` आघात (`H4`) सटीक $1 + 0.5/N$ पूल सीमा (`+50.0%` एकल-चिप बनाम **$N = 5$ पर `+10.00%`**, `100%` डाइजेस्ट अपरिवर्तनीयता) का पालन करते हैं; और `7`-चरणीय क्रमित नीति कंपाइलर **`10,000 / 10,000`** शाखायुक्त पार्सर/कमिट कर्नेलों को सख्ती से `parity_eligible = false` पर भेजता है।

| लेबल | ज्ञानमीमांसीय और टेलीमेट्री दायरा (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) |
| :--- | :--- |
| **Measured (Live Fleet)** | क्रिप्टोग्राफिक डाइजेस्ट (`SHA-256` + `BLAKE3`) के साथ पुनरुत्पादनीय Open Interface Engineering निष्पादन। इस अध्ययन में हार्डवेयर टेलीमेट्री सख्ती से `reported_j` (`Apple M3 Ultra` पर `macmon pipe` के माध्यम से `macOS` रूट-रहित `IOReport`; `AMD Zen 5` और `Intel Core i9-13900H` पर `Linux` `powercap` `intel-rapl:0/energy_uj` तथा `amdgpu` hwmon) से संबंधित है, जिसे कभी भी बाह्य DC शंट `measured_j` (`Jetson Thor` पर `TI INA238`), `SPICE` मॉडल `est_j`, या `unmetered` सॉफ़्टवेयर पुनरावृत्तियों के साथ जोड़ा या मिलाया नहीं जाता। |
| **Literature / Reported** | बाह्य लेखकों द्वारा अपने स्वयं के परीक्षण-मंचों पर रिपोर्ट किए गए समकक्ष-समीक्षित सिस्टम, दोष-सहिष्णुता, या परिपथ मापन (`uBFT`, `Chop Chop`, `Contagion`, `HeteroMosaic`, `ParaVerser`, `MEEK`, `CENTAUR`, `Occamy`)। |
| **Company-reported** | विक्रेता-प्रकटित सिलिकॉन विनिर्देश, मूल्य निर्धारण, या रैक आवरण (`Apple`, `AMD` / `Taalas`, `Marvell` / `Penguin Solutions`), जहाँ प्राथमिक खुलासों में अनुपस्थित अनौपचारिक दावों को स्पष्ट रूप से असत्यापित चिह्नित किया गया है। |
| **Projection** | घोषित मापदंडों पर आधारित विश्लेषणात्मक स्केलिंग सीमाएँ (जैसे `Apple M6` पीढ़ीगत उत्थान या `UN WPP 2024` मध्य-2026 जनसांख्यिकीय हर)। |

---

<div id="1-ownership-capability-boundaries-and-forty-years-of-single-system-image-lessons" class="anchor-alias" aria-hidden="true"></div>

## 1. स्वामित्व, क्षमता सीमाएँ, और एकल-सिस्टम-छवि के चालीस वर्षों के सबक

<div id="11-why-compute-access-beats-artificial-moatsand-how-private-data-changes-the-cost-equation" class="anchor-alias" aria-hidden="true"></div>

### 1.1 क्यों कम्प्यूट पहुँच कृत्रिम खाइयों को हराती है और निजी डेटा लागत समीकरण को कैसे बदलता है

कम्प्यूट ऑर्केस्ट्रेशन को एक मालिकाना किराया-निष्कर्षण परत के रूप में मानना क्लाउड लॉक-इन की केंद्रीय भूल को दोहराता है: उपयोगकर्ता बैच एंडपॉइंट किराये पर वापस लेने के लिए अपने हार्डवेयर और अपने निजी संदर्भ दोनों की अभिरक्षा समर्पित कर देते हैं। लिक्विड सिलिकॉन वास्तुकला के अंतर्गत, **कम्प्यूट तक पहुँच ही उत्पाद है और कोई एकाधिकार खाई नहीं**:

1. **स्वामित्व वाला हार्डवेयर स्थानीय स्वामी की संप्रभुता के अधीन रहता है।** किसी घरेलू, प्रयोगशाला, उद्यम, या नागरिक पूल में भागीदारी कभी भी रूट क्रेडेंशियल या परिवेशी `POSIX` फ़ाइलसिस्टम दृश्यता स्थानांतरित नहीं करती। प्रत्येक प्रतिभागी तात्कालिक एकपक्षीय निरसन (`revoke_cdt_and_zeroize`) सुरक्षित रखता है।
2. **डिफ़ॉल्ट-अस्वीकृति क्षमता सैंडबॉक्स शेड्यूलिंग की एकमात्र इकाई हैं।** कार्य केवल परिबद्ध `64`-बाइट `LIQB1` ([`/papers/liquid-language/`](/papers/liquid-language/)) या `WAIOS-SLS-ZC1` ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)) आकारिकियों के रूप में आता है जो `seL4` संरक्षण डोमेन (इनपुट एक्सटेंट पर `perms = "r"`, शून्य परिवेशी नेटवर्क सॉकेट) या नियतात्मक `wasm32-wasip1` कैप्सूल के भीतर निष्पादित होती हैं।
3. **स्पष्ट निजी-डेटा ऊष्मागतिकी (`10^3×-10^5×` क्रिप्टोग्राफिक कर बनाम `~1.01×` स्थानीय सत्यापन-प्रथम)।** जब इनपुट सार्वजनिक होते हैं या स्वामी के विश्वस्त स्थानीय बेड़े (जैसे किसी स्टूडियो के Mac और Linux वर्कस्टेशन) के भीतर साझा होते हैं, तो कार्य `MDS` समता या क्रमिक कोरम के माध्यम से नोड्स के पार स्वतंत्र रूप से विभाजित होता है। जब इनपुट में संवेदनशील व्यक्तिगत, नैदानिक, या `BCI` संवेदी अवस्था ([`/papers/sensory-channel-collapse-bci-intent/`](/papers/sensory-channel-collapse-bci-intent/)) शामिल होती है, तो कच्चे शार्ड्स को अविश्वस्त तृतीय-पक्ष नोड्स को आउटसोर्स करने से सादा पाठ लीक हो जाता है, जबकि सघन `GEMM` को पूर्णतः समरूपी गोपनीयकरण (`FHE`) या शून्य-ज्ञान मशीन-लर्निंग प्रमाणों (`zkML`) के भीतर लपेटने से ऊर्जा और विलंबता **$10^3\times$ से $10^5\times$** तक बढ़ जाती है [1]। कम्प्यूटेशनल RAID इस सीमा को छिपाने के बजाय स्पष्ट रूप से बताता है: निजी कार्यभार स्वामी-नियंत्रित हार्डवेयर पर ही रहते हैं (`CAS` के माध्यम से प्राप्त सार्वजनिक भारों या सार्वजनिक Mill Cores का उपयोग करते हुए) और अविश्वस्त सहकर्मियों पर `10,000×` प्रूवर जूल जलाने के बजाय स्थानीय `~1.01×` Freivalds स्क्रबिंग या विश्वस्त-एनक्लेव क्षमता पृथक्करण पर निर्भर करते हैं।

<div id="12-historical-audit-nine-single-system-image-ssi-and-pool-architectures-19852026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 ऐतिहासिक लेखा-परीक्षण: नौ एकल-सिस्टम-छवि (`SSI`) और पूल वास्तुकलाएँ (`1985-2026`)

वितरित कम्प्यूट पूल डिज़ाइन करने से पहले, ऑपरेटिंग-सिस्टम इतिहास के पचास वर्षों का ईमानदारी से सामना किया जाना चाहिए। जिस भी प्रणाली ने अलग-अलग कंप्यूटरों से सामान्य तारों पर एकसमान नैनोसेकंड RAM साझा करने का नाटक करवाने की कोशिश की, वह उसी भौतिक दीवार से टकराई; और जो भी प्रणाली टिकी रही, उसने स्पष्ट युग्मन सीमाओं का सम्मान किया:

| प्रणाली एवं कालखंड | वास्तुशिल्प तंत्र | कहाँ सफल रही | क्यों रुकी या इसकी भौतिक सीमा कहाँ स्थित है |
| :--- | :--- | :--- | :--- |
| **`MOSIX`** (`1985-2018`) [2] | कर्नेल-स्तरीय पारदर्शी UNIX/Linux प्रक्रिया प्रवासन (`fork` + गतिक भार संतुलन) | स्थूल CPU-बद्ध बैच प्रक्रियाएँ विश्वविद्यालय क्लस्टरों में स्वच्छता से प्रवासित हुईं | साझा-मेमोरी थ्रेड्स, `mmap` क्षेत्र, GPU संदर्भ, और सक्रिय `IPC` सॉकेट प्रक्रियाओं को उनके गृह नोड से बाँधे रखते थे |
| **`Sprite`** (`UC Berkeley`, `1988`) [3] | साझा नेटवर्क फ़ाइलसिस्टम + निष्क्रिय डेस्कटॉप वर्कस्टेशनों पर प्रक्रिया निष्कासन/प्रवासन | तेज़ दूरस्थ फ़ाइल कैशिंग के साथ निष्क्रिय वर्कस्टेशन चक्रों का दोहन किया | प्रत्येक दूरस्थ सिस्टम कॉल वापस गृह वर्कस्टेशन को अग्रेषित होती थी, जिससे भारी I/O भार के नीचे समन्वयक अवरोध उत्पन्न हुए |
| **`Amoeba`** (`1990`) [4] | माइक्रोकर्नेल + क्रिप्टोग्राफिक क्षमता वस्तुएँ + साझा रैक प्रोसेसर पूल | स्वच्छ क्षमता सुरक्षा (`port + rights + random check field`) और तेज़ `RPC` | `POSIX` अनुप्रयोगों को छोड़ने की आवश्यकता पड़ी; शून्य-प्रतिलिपि त्वरक मेमोरी या बीजगणितीय दोष कोडिंग का अभाव था |
| **`Plan 9`** (`Bell Labs`, `1990-1995`) [5] | `9P` पर दूरस्थ `CPU`, भंडारण और उपकरण सर्वरों को माउंट करने वाले प्रति-प्रक्रिया नामस्थान | वितरण को स्पष्ट रखकर वैचारिक रूप से Linux नामस्थानों और `WASI` में जीवित रही | उप-कर्नेल प्रदिश शार्डिंग, GPU कार्य-समुच्चय नियोजन, या बाइज़ेंटाइन सिलिकॉन सत्यापन का कभी प्रयास नहीं किया |
| **`Kerrighed` / `OpenSSI`** (`2001-2010`) [6] | पूर्ण एकल-Linux-कर्नेल भ्रम (`PID`s, `IPC`, सॉफ़्टवेयर पेज-फ़ॉल्ट `DSM`) | अपरिवर्तित बहु-प्रक्रिया स्क्रिप्टों को एक आभासी मशीन के रूप में चलाया | गहन Linux कर्नेल पैच मंथन और Ethernet के पार `4 KB` पेज-फ़ॉल्ट पिंग-पोंग (`false sharing`) के नीचे ढह गई |
| **`SGI Altix`** (`NUMAlink`, `2003-2011`) | सैकड़ों सॉकेटों में फैला मालिकाना हार्डवेयर कैश-सुसंगत `ccNUMA` फ़ैब्रिक | `HPC` साझा-मेमोरी कोड के लिए उप-माइक्रोसेकंड दूरस्थ कैश-लाइन लोड | अत्यधिक मालिकाना फ़ैब्रिक लागत और **शून्य दोष रोकथाम**: एक भी अप्राप्य `ECC` या कर्नेल दोष पूरे बहु-रैक `SSI` को क्रैश कर देता था |
| **`HTCondor`** (`1988-present`) [7] | ClassAd क्षमता मिलान + निष्क्रिय मशीनों पर पूर्ण-कार्य चेकपॉइंट/प्रवासन | स्थूल स्वतंत्र कार्यों पर राष्ट्रीय प्रयोगशालाओं में `38`-वर्षीय उत्पादन दीर्घायु | पूरे कार्यों (`मिनट-घंटे`) को शेड्यूल करता है, उप-सेकंड इंटरैक्टिव इन्फ़रेंस या कोडित आव्यूह टाइलों को नहीं |
| **`BOINC`** (`2004-present`) [8] | अतिरेकी बहु-होस्ट प्रतिकृति (`Compare-2/3`) का उपयोग करने वाला ग्रहीय स्वयंसेवक पूल | लाखों होस्टों में अविश्वस्त उपभोक्ता हार्डवेयर पूलिंग को प्रमाणित किया | सहज समानांतर कार्यों तक सीमित; IEEE-754 फ्लोट विसंगतियों ने अस्पष्ट तदर्थ सत्यापकों (`homogeneous redundancy`) को बाध्य किया |
| **`mac-ssi`** (`OpenIE`, `2026`, `Measured`) | `ssi run` पूर्ण-प्रक्रिया प्रेषण; `ssi serve` Metal कार्य-समुच्चय शार्ड योजनाकार (`75%-93%` `RAM`); `ssi-memory` `SIGBUS` `MOESI` `DSM`; `g52` एकल-नोड Metal इंजन | `608 GB` `4`-Mac पूल; **`40 tok/s` (`1`-नोड `M3 Ultra`)** व `22 tok/s` (`3`-नोड) पर `120B-Q3`; **`177 MB/s`** पर हार्डवेयर-सत्यापित `MOESI` `DSM`; `g52` `DSA` एकल-नोड कर्नेल गति | अनुभवजन्य रूप से सिद्ध किया कि `1` नोड में समाने वाले `66 GB` मॉडल को `3` नोड्स में बाँटने से **`45%` गति घटती है (`40 -> 22 tok/s`)**, और `177 MB/s` `TCP` `DSM` `2.5 TB/s` `UltraFusion` से **`14,124×` नीचे** बैठता है |

ऐतिहासिक निर्णय असंदिग्ध है: **`mac-ssi` का `g52` एकल-नोड Metal इंजन और `ssi run` स्थूल स्थापन ठीक उसी भौतिक कारण से सफल होते हैं जिस कारण `Plan 9`, `HTCondor`, और `BOINC` सफल हुए, जबकि 1-नोड-निवासी मॉडल की भोली 3-नोड पाइपलाइन शार्डिंग ठीक उसी कारण गति खो देती है जिस कारण `Kerrighed` पेज-फ़ॉल्ट `DSM` थम गया था।** इंटरकनेक्ट भौतिकी `10 GB/s` केबल को `2,500 GB/s` सिलिकॉन मानने की अनुमति नहीं देती।

---

<div id="2-computational-raid-matrix-granularity-boundaries-and-freedom-to-operate" class="anchor-alias" aria-hidden="true"></div>

## 2. कम्प्यूटेशनल RAID आव्यूह, कणिका सीमाएँ, और संचालन-स्वतंत्रता

<div id="21-mapping-storage-raid-onto-exact-ring-computational-morphisms" class="anchor-alias" aria-hidden="true"></div>

### 2.1 भंडारण RAID का सटीक-वलय संगणनात्मक आकारिकियों पर मानचित्रण

शास्त्रीय भंडारण RAID (Patterson, Gibson, और Katz, 1988 [9]) ने महँगी एकल मेनफ़्रेम डिस्कों को स्पष्ट स्ट्राइपिंग, मिररिंग, समता और स्क्रबिंग नियमों से शासित सामान्य ड्राइवों की शृंखलाओं से प्रतिस्थापित किया। निष्क्रिय बाइट ब्लॉकों से सक्रिय **संगणनात्मक आकारिकियों** $y = F(x)$ तक RAID का सामान्यीकरण करने के लिए लिक्विड सिलिकॉन ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)) में स्थापित एक मूलभूत पूर्वशर्त आवश्यक है: **सटीक पूर्णांक/परिमेय वलय ($H_{\text{proc}} = 0$)** ताकि स्वतंत्र सिलिकॉन विक्रेता समान इनपुट पर बिट-समान आउटपुट उत्सर्जित करें। एक बार $H_{\text{proc}} = 0$ लागू होने पर, छह विशिष्ट **कम्प्यूटेशनल RAID** स्तर उभरते हैं (`चित्र 1`):

| कम्प्यूटेशनल RAID स्तर | भंडारण अनुरूप | $H_{\text{proc}} = 0$ आकारिकियों पर कम्प्यूट तंत्र | बाइज़ेंटाइन / पिछड़ने वाले (straggler) सहिष्णुता | `1×` एकल रन बनाम नाममात्र कम्प्यूट ऊर्जा | पात्र कर्नेल वर्ग |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`RAID 0`** · *क्षमता `LP` स्ट्राइप* | ब्लॉक स्ट्राइपिंग | रैखिक प्रोग्राम $\min \sum x_i (e_{\text{comp},i} + e_{\text{move},i})$ (शर्त $x_i / r_i \le D$) द्वारा स्वतंत्र टाइलों/बैचों $x_i$ का विभाजन | $f = 0$ (समय-सीमा व मेमोरी-अतिप्रवाह त्वरक; `Scrub` या `RAID 5` के साथ युग्मित करें) | `1.00×` स्थानीय; सख्त $D$ के अधीन `1.05×` (समान-विभाजन से `45.0%` नीचे) | डेटा-समानांतर टाइलें, बैच प्रीफ़िल, या एकल-होस्ट कार्य-समुच्चय से बड़े मॉडल ($W_{\text{mem}} > M_1$) |
| **`RAID 1`** · *क्रमिक कोरम* | डिस्क मिररिंग | 3 भिन्न विक्रेताओं में `Compare-3`; केवल डाइजेस्ट बेमेल होने पर `3-of-5` (`resolve_bft_quorum_5`) तक बढ़ाएँ | $f = 2$ मनमाने/मिलीभगत बाइज़ेंटाइन दोषों को सुधारता है (`2f + 1 = 5` पूल) | **`3.005×`** (`5.0×` `Always-5` की तुलना में `39.9%` समरूपी / **`72.9%` विषम** कटौती) | शाखायुक्त पार्सर, `SAT`/`LRAT` द्वार, और `seL4` कमिट सहित सभी नियतात्मक कर्नेलों पर **सार्वभौमिक** |
| **`RAID 5`** · *`MDS` कोडित समता* | एकल/बहु-समता स्ट्राइप्स | $\mathbb{F}_{2^{61}-1}$ पर व्यवस्थित Reed-Solomon / Cauchy `MDS` पंक्ति-ब्लॉक कोडिंग $N = K + 2f$ [10, 11] + Berlekamp-Welch डिकोड [12] | `0` पुनः प्रयासों में $f$ अज्ञात बाइज़ेंटाइन भ्रष्टाचार **या** $2f$ स्ट्रैगलर विलोपन सुधारता है | $f = 2$ पर **`1.503×`** ($K=8,N=12$) से **`2.002×`** ($K=4,N=8$) | रैखिक और द्विरैखिक संकारक (`int8` / त्रि-आधारी `GEMM`, संवलन, `KV` प्रक्षेपण; $\deg = 1$) |
| **`RAID 6`** · *Lagrange `LCC`* | द्वैत/सामान्यीकृत बहुपद समता | $N \ge (K-1)\deg + S + 2A + 1$ बिंदुओं पर घात-$\deg$ बहुपद $F$ का मूल्यांकन करने वाली `Lagrange Coded Computing` [13] | एक साथ $A$ बाइज़ेंटाइन विरोधियों **और** $S$ स्ट्रैगलरों को सुधारता है | $K=4, \deg=2, A=2, S=0$ ($N = 11$) पर **`2.750×`** | परिबद्ध-घात बहुपद कर्नेल ($\deg = 2$ द्विघात मानक / द्विरैखिक रूप; $\deg \ge 3$ पर `RAID 1` पर स्विच करता है) |
| **`Scrub`** · *गुप्त-बीज Freivalds* | पृष्ठभूमि मीडिया स्क्रब | एकल वर्कर $C = AB$ गिनता है; सत्यापक $2f+1$ कमिट-पश्चात गुप्त बीजों के लिए $A(Br^{(t)}) \equiv Cr^{(t)} \pmod{2^{61}-1}$ जाँचता है [14] | प्रायिकता $1 - (2^{61}-1)^{-(2f+1)}$ के साथ **किसी भी** जाली आव्यूह को पकड़ता है, विफलता पर क्रमिक वृद्धि | $p_{\text{fault}} = 10^{-3}$ पर **`1.0057×`** ($n = 4096$) से **`1.031×`** ($n = 512$) | असममित गणना-भारी सत्यापन-सस्ते कार्य (`GEMM`, `SAT`->`LRAT`, संश्लेषण->`CEGIS` साक्षी जाँच) |
| **`Hot Spare`** · *`CAS` पुनरावृत्ति व कवच* | स्टैंडबाय स्पेयर ड्राइव पुनर्निर्माण | सामग्री-संबोधित `BLAKE3` `WAIOS-SLS-ZC1` एक्सटेंट (`2.92 ns` बंधन) + $1 + (\alpha - 1)/N$ विषम पूल प्रतिस्थापन | `ARM64` और `x86_64` नोड्स के पार तात्कालिक अवस्था-मुक्त फ़ेलओवर | `0` स्टैंडबाय कम्प्यूट; `1 + 0.5/N` बेड़ा प्रसरण कवच | अवस्था-रहित/चेकपॉइंटेड Mill Cores, ठोसीकृत `SLS` कौशल, और विसंयोजित `WLIQKV01` कैश |

![चित्र 1: कम्प्यूटेशनल RAID वर्गीकरण, ऊर्जा गुणक, और चार-स्तरीय निष्पादन कणिका](/figures/computational-raid/raid-compute-taxonomy-and-granularity.svg)

<div id="22-four-level-coupling-granularity-principle-instruction--kernel--function--program" class="anchor-alias" aria-hidden="true"></div>

### 2.2 चार-स्तरीय युग्मन कणिका सिद्धांत (`Instruction / Kernel / Function / Program`)

कोई कम्प्यूटेशनल RAID आदिम तत्व जीतता है या पिछड़ता है, यह चार भौतिक कणिकाओं में अंकगणितीय कार्य से इंटरकनेक्ट स्थानांतरण के अनुपात द्वारा शासित होता है:

1. **स्तर 1 - निर्देश / कैश-लाइन / पेज-फ़ॉल्ट `DSM` (`< 1 ns` कम्प्यूट बनाम `10-200 µs` वायर फ़ॉल्ट):** एक `Apple M3 Ultra` अपने ऑन-पैकेज `UltraFusion` इंटरपोज़र पर **`2,500 GB/s`** (`2.5 TB/s`) की गति से डेटा स्थानांतरित करता है। एक सीधा `Thunderbolt 5` (`TB5`) केबल `80 Gbps` (**प्रत्येक दिशा में `10 GB/s`**, अर्थात् **`250×` बैंडविड्थ खाई**) प्रदान करता है, `USB4` (`30 Gbps`) **`3.75 GB/s`** (`667×` खाई) देता है, और `IP`/`TCP` पर `mac-ssi` का `SIGBUS` `MOESI` पेज-फ़ॉल्ट `DSM` **`177 MB/s`** (**`UltraFusion` से `14,124×` नीचे**) प्राप्त करता है। परिणामस्वरूप, निर्देश-स्तरीय दोष सहिष्णुता नेटवर्क सॉकेटों पर नहीं, बल्कि सख्ती से ऑन-डाई `6`-चैनल `RRNS` मापांकों $\{241, 247, 251, 253, 255, 256\}$ ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)) से संबंधित है।
2. **स्तर 2 - स्थूल संकारक कर्नेल (`n >= 4096` `GEMM` टाइल या क्षमता-अतिप्रवाह परत):** एक $n \times n$ `GEMM` $3n^2$ बाइट्स पर $2n^3$ संक्रियाएँ करता है ($O(n)$ अंकगणितीय तीव्रता)। जब मॉडल पहले से ही एक होस्ट के GPU कार्य-समुच्चय के भीतर समा जाता है (`mac-ssi` `120B-Q3` `40 -> 22 tok/s`), तब `TB5` या `USB4` के पार शार्डिंग गति और ऊर्जा दोनों खो देती है, किंतु यह निर्णायक रूप से तब जीतती है जब या तो **मेमोरी क्षमता छलकती है** ($W_{\text{mem}} > M_1$, जैसे `608 GB` के पार `400B-600B` मॉडल) या **सख्त विलंबता समय-सीमा** ($D < W / r_1$) के लिए `Scrub` (`Freivalds`) या `RAID 5` (`MDS` समता) के साथ युग्मित समानांतर टाइल थ्रूपुट आवश्यक होता है।
3. **स्तर 3 - क्षमता फलन / कौशल आकारिकी (`LIQB1` / `WAIOS-SLS-ZC1` सैंडबॉक्स):** `seL4` संरक्षण डोमेन या `WASI` कैप्सूल के भीतर निष्पादित होने वाली स्व-निहित आकारिकियाँ (`64 B` से `256 KB` इनपुट, `32 B` `BLAKE3` रसीदें) `RAID 1` क्रमिक कोरम, $K = 4$ सट्टा निरंतरताओं, और `Hot Spare` क्रॉस-ISA पुनरावृत्ति के लिए **प्राथमिक आदर्श बिंदु** का प्रतिनिधित्व करती हैं।
4. **स्तर 4 - संपूर्ण प्रोग्राम / बैच कार्य-इकाई (`ssi run`, `HTCondor`, `BOINC`):** मध्य-निष्पादन नेटवर्क अवरोध शून्य होते हैं; सबसे कम-ऊर्जा वाले निष्क्रिय होस्ट पर संपूर्ण-कार्य स्थापन लगभग शून्य इंटरकनेक्ट ओवरहेड उत्पन्न करता है।

<div id="23-freedom-to-operate-fto-boundary-storageserver-rais-vs-algebraic-coded-compute" class="anchor-alias" aria-hidden="true"></div>

### 2.3 संचालन-स्वतंत्रता (`FTO`) सीमा: भंडारण/सर्वर `RAIS` बनाम बीजगणितीय कोडित कम्प्यूट

स्पष्ट तकनीकी और कानूनी सीमांकन भंडारण/उपकरण सर्वर अतिरेक को बीजगणितीय कम्प्यूटेशनल RAID से अलग करता है:

- **भंडारण और आभासी-सर्वर उपकरण अतिरेक (`RAIS`):** *Deeply Human Inc.* को समनुदेशित स्वीकृत पेटेंट `US 12,710,880 B2` और निरंतरता `US 2026/0377069 A1` ("Redundant Array of Independent Servers") डिस्क-स्तरीय RAID के हार्डवेयर/भंडारण फ़ेलओवर विकल्प के रूप में नेटवर्क-संलग्न सर्वर उपकरणों के पार **संग्रहीत डेटा ब्लॉकों, आभासी-सर्वर अवस्था वॉल्यूम, और भंडारण-नियंत्रक समता स्ट्राइप्स** के वितरण और पुनर्निर्माण को संबोधित करते हैं।
- **सटीक-वलय आकारिकियों पर बीजगणितीय कम्प्यूटेशनल RAID:** इस अध्ययन का कोई भी आदिम तत्व निष्क्रिय डिस्क वॉल्यूम या आभासी-मशीन ब्लॉक छवियों को स्ट्राइप नहीं करता। इसके बजाय, कम्प्यूटेशनल RAID सीधे **दशकों पुराने सार्वजनिक-डोमेन गणितीय कंप्यूटर विज्ञान** पर टिका है: यादृच्छिकीकृत बहुपद-तत्समक आव्यूह सत्यापन (`Freivalds`, `1979` [14]), परिमित-क्षेत्र बहुपद अंतर्वेशन और त्रुटि-लोकेटर डिकोडिंग (`Reed & Solomon`, `1960` [10]; `Berlekamp & Welch`, `1986` [12]), आव्यूह चेकसम `ABFT` (`Huang & Abraham`, `1984` [15]), MDS कोडित वितरित रैखिक बीजगणित (`Lee et al.`, `2018` [11]), `Lagrange Coded Computing` (`Yu et al.`, `2019` [13]), और औपचारिक रूप से सत्यापित क्षमता माइक्रोकर्नेल (`seL4`, `Klein et al.`, `2009` [16])। `BLAKE3` रसीद सत्यापन और लैंडौएर ऊर्जा शेड्यूलिंग के साथ अवस्था-रहित क्षमता-परिबद्ध आकारिकियों पर संचालन एक लंबकोणीय, पूर्व-कला-आधारित गणितीय क्षेत्र घेरता है।

---

<div id="3-thermodynamic-selection-rule-crossover-inequalities-and-the-7-step-policy-compiler" class="anchor-alias" aria-hidden="true"></div>

## 3. ऊष्मागतिक चयन नियम, क्रॉसओवर असमिकाएँ, और 7-चरणीय नीति कंपाइलर

<div id="31-landauer-multiple-objective-equations-12-and-three-exact-crossover-inequalities" class="anchor-alias" aria-hidden="true"></div>

### 3.1 लैंडौएर गुणज उद्देश्य (`Equations 1-2`) और तीन सटीक क्रॉसओवर असमिकाएँ

मनमाने अनुमानों के बिना दोष-सहिष्णुता योजनाओं को श्रेणीबद्ध करने के लिए, लक्ष्य दोष/स्ट्रैगलर अनुबंध $(f, S)$ और गोपनीयता सीमा $\mathcal{C}$ को संतुष्ट करने वाली प्रत्येक उम्मीदवार योजना $s$ का मूल्य `CODATA 2022` कक्ष-तापमान (`300 K`) ऊष्मागतिक बिट-प्रतिबद्धता तल ($k_B T_{\text{amb}} \ln 2 = 2.870979\text{ zJ/bit}$) [17] के सापेक्ष उसके विमाहीन **लैंडौएर गुणज (Landauer Multiple)** $\Lambda_s$ द्वारा निर्धारित किया जाता है:

$$
\Lambda_s = \frac{E_s}{B \cdot k_B T_{\text{amb}} \ln 2} \tag{1}
$$

जहाँ $B$ कॉलर को प्रतिबद्ध उपयोगी आउटपुट बिट्स की संख्या दर्शाता है और $E_s$ एकल समरूपी टेलीमेट्री वर्ग (`measured_j`, `reported_j`, या `est_j`) के भीतर योजना $s$ की कुल अपेक्षित ऊर्जा है। अवशिष्ट असंसूचित-दोष सीमा $\varepsilon_{\text{accept}}$ और विलंबता समय-सीमा $D$ को पूरा करने वाली वैध योजनाओं $\mathcal{S}_{\text{valid}}(f, S, \mathcal{C})$ के बीच, इष्टतम योजना $s^*$ हल करती है:

$$
s^* = \arg\min_{s \in \mathcal{S}_{\text{valid}}(f, S, \mathcal{C})} \Lambda_s \quad \text{subject to} \quad P_{\text{undetected}}(s) \le \varepsilon_{\text{accept}}, \quad T_{\text{makespan}}(s) \le D \tag{2}
$$

समीकरण `(2)` का मूल्यांकन करने पर **तीन बंद-रूप क्रॉसओवर असमिकाएँ** (`/data/liquid-raid/policy-compiler-and-landauer.json`) प्राप्त होती हैं:

1. **असमिका 1 - जब भी सस्ता असममित सत्यापन अस्तित्व में होता है, सत्यापन-प्रथम (`Scrub`) कोडित समता (`RAID 5`) पर हावी रहता है:**
   $$E_{\text{single}} + (2f + 1)E_{\text{verify}} + p_{\text{fault}} E_{\text{recover}} < \frac{K + 2f}{K} E_{\text{single}} + E_{\text{encode}} + p_{\text{fault}} E_{\text{decode}}$$
   $n = 4096$, $f = 2$, और $p_{\text{fault}} = 10^{-3}$ पर $n \times n$ `GEMM` के लिए, $(2f+1) = 5$ Freivalds जाँचों की लागत $\frac{15}{4096} E_{\text{single}} = 0.00366 E_{\text{single}}$ जमा $0.002 E_{\text{single}}$ अपेक्षित पुनर्प्राप्ति = **`1.0057×`** बैठती है, जो $K = 8, N = 12$ `MDS` (`1.503×`) को **`33.1%`** से और स्थैतिक `5`-मार्गी मिररिंग (`5.000×`) को **`79.89%`** से पछाड़ देती है।
2. **असमिका 2 - जब सत्यापन के लिए पुनर्मूल्यांकन आवश्यक हो और बहुपद घात $\deg$ छोटी हो, तब कोडित समता (`RAID 5` / `RAID 6` `LCC`) क्रमिक दर्पण (`RAID 1`) पर हावी रहती है:**
   $$\frac{(K - 1)\deg + S + 2f + 1}{K} E_{\text{single}} + E_{\text{codec}} < \Bigl(3 + 2\bigl(1 - (1 - p_{\text{fault}})^3\bigr)\Bigr) E_{\text{single}}$$
   जब कोई उप-घनीय सत्यापक मौजूद न हो (उदाहरणार्थ, आव्यूह-सदिश धाराएँ या बहु-परत बहुपद ब्लॉक जहाँ आउटपुट जाँच पूर्ण मूल्यांकन के बराबर होती है), तो रैखिक `MDS` ($\deg = 1, S = 0, f = 2 \implies (K+4)/K = 1.50\times\text{-}2.00\times$) और द्विघात `LCC` ($\deg = 2, K = 4, f = 2 \implies 11/4 = 2.75\times$) `Compare-3 -> 5` (`3.005×`) को हरा देते हैं, जबकि घनीय या उच्चतर बहुपद ($\deg \ge 3 \implies 14/4 = 3.50\times > 3.005\times$) तथा गैर-बहुपद शाखाएँ **`RAID 1` क्रमिक दर्पण** की ओर पार कर जाती हैं।
3. **असमिका 3 - क्षमता `LP` स्ट्राइपिंग (`RAID 0`) केवल क्षमता अतिप्रवाह या सख्त समय-सीमाओं पर ही सक्रिय होती है:**
   $$\text{Stripe to node } i > 1 \iff \bigl(W_{\text{mem}} > M_1\bigr) \;\lor\; \left(\frac{W}{r_1} > D\right), \quad x^* = \arg\min_{x \ge 0} \sum_{i=1}^{m} x_i (e_{\text{comp},i} + e_{\text{move},i}) \;\;\text{s.t.}\;\; \frac{x_i}{r_i} \le D,\; \sum_{i=1}^{m} x_i = W$$
   चूँकि $\sum_i (x_i / W)(e_{\text{comp},i} + e_{\text{move},i}) \ge \min_i e_{\text{comp},i}$, इसलिए जब नोड $1$ के पास पहले से ही न्यूनतम $e_{\text{comp},1}$ हो और वह समय-सीमा $D$ को पूरा करता हो, तब $e_{\text{move},i} > 0$ वाले दूरस्थ लिंकों पर स्ट्राइपिंग **कभी भी** अबाधित ऊर्जा को कम नहीं करती।

<div id="32-seven-step-ordered-policy-compiler-contract---energy---latency---supply" class="anchor-alias" aria-hidden="true"></div>

### 3.2 सात-चरणीय क्रमित नीति कंपाइलर (`Contract -> Energy -> Latency -> Supply`)

रनटाइम प्रत्येक `.liq` या `WAIOS-SLS-ZC1` कर्नेल वर्णनकर्ता को एक नियतात्मक `7`-चरणीय शब्दकोशीय पाइपलाइन के माध्यम से संकलित करता है जो सख्त प्राथमिकता क्रम (**`1. Contract & Capabilities -> 2. Energy -> 3. Latency -> 4. Supply`**) लागू करती है:

1. **चरण 1 (`Contract / Capability Gate`):** स्पष्ट `seL4` `CapDL` या `WASI` संसाधन सीमाओं को सत्यापित करें; परिवेशी `POSIX` प्राधिकार को तुरंत अस्वीकार करें (`admitted = false`)।
2. **चरण 2 (`Exact-Ring Determinism Gate`):** $H_{\text{proc}} = 0$ की जाँच करें। `ULP` साहचर्य विचलन वाले प्लवमान-बिंदु कर्नेल सटीक क्रॉस-विक्रेता हैश मतदान का उपयोग नहीं कर सकते और उन्हें एकल-वास्तुकला निष्पादन या अंतराल सीमाओं ([`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)) पर पिन किया जाता है।
3. **चरण 3 (`Confidentiality Gate`):** यदि इनपुट निजी/संवेदनशील टैग ले जाते हैं, तो अविश्वस्त बाह्य शार्डिंग का निषेध करें; जब तक स्पष्ट `FHE`/`zkML` बजट ($10^3\text{-}10^5\times$) अधिकृत न हो, स्थानीय स्वामित्व-हार्डवेयर `Scrub` (`~1.01×`) चुनें।
4. **चरण 4 (`Algebraic Linearity & Parity-Eligibility Gate`):** AST शाखा एन्ट्रॉपी और बहुपद घात का निरीक्षण करें। कोई भी डेटा-निर्भर शाखा (`if`, क्लैंप, लुकअप-तालिका नियंत्रण प्रवाह, टोकनाइज़र विलय, `SAT`/`LRAT` चरण) **`parity_eligible = false`** बाध्य करती है, जो बिना शर्त `RAID 5` और `RAID 6` को बाहर कर देती है।
5. **चरण 5 (`Landauer Energy Minimization`):** चरण 1-4 में जीवित सभी योजनाओं के बीच, $\Lambda_s$ को न्यूनतम करने वाली $s^*$ चुनें (`Scrub` $<$ `MDS` $<$ `deg-2 LCC` $<$ `Escalating Compare-3->5` $<$ `Static Always-5`)।
6. **चरण 6 (`Deadline LP Striping`):** असमिका 3 (`solve_capability_lp`) को हल करें, दूरस्थ नोड्स को केवल तभी तक $e_{\text{comp},i} + e_{\text{move},i}$ के सख्त आरोही क्रम में जगाएँ जब तक $D$ और $M_i$ संतुष्ट न हो जाएँ।
7. **चरण 7 (`Multi-Vendor Supply & Hot-Spare Diversity`):** स्वतंत्र कोरम स्लॉटों में भिन्न सिलिकॉन विक्रेताओं (`Apple`, `AMD`, `Intel`, `NVIDIA`, `Qualcomm`) को नियुक्त करें ताकि कोई भी सहसंबद्ध सूक्ष्म-वास्तुशिल्प त्रुटि या एकल-चिप आपूर्ति आघात पूल से समझौता न कर सके।

---

<div id="4-live-three-vendor-hardware-execution-phase-0-telemetry--phase-1-digests" class="anchor-alias" aria-hidden="true"></div>

## 4. लाइव त्रि-विक्रेता हार्डवेयर निष्पादन (`Phase 0` टेलीमेट्री एवं `Phase 1` डाइजेस्ट)

<div id="41-replacing-tdp--utilization-phase-0-and-fixture-strings-phase-1-on-live-fleet-metal" class="anchor-alias" aria-hidden="true"></div>

### 4.1 लाइव बेड़ा हार्डवेयर पर `TDP × Utilization` (`Phase 0`) और फ़िक्स्चर स्ट्रिंग्स (`Phase 1`) का प्रतिस्थापन

पूर्ववर्ती प्रारंभिक क्लस्टर अनुमानों में प्रायः `TDP × utilization` के माध्यम से ऊर्जा का सन्निकटन किया जाता था और नियतात्मक फ़िक्स्चर स्ट्रिंग्स (`"mill-core-step-canonical"`) पर `ucb-silicon` में स्वतंत्र `#![no_std]` कोरम संयोजकों का परीक्षण किया जाता था। दोनों अंतरालों को एक साथ बंद करने के लिए:

- **`Phase 0` (रूट-रहित हार्डवेयर काउंटर टेलीमेट्री):** `macOS arm64` पर, हमारा हार्नेस `macmon pipe` के माध्यम से रूट-रहित रूप से `100 ms` `IOReport` हार्डवेयर ऊर्जा टेलीमेट्री (`chip_power`, `cpu_power`, `gpu_power`, `sys_power` -> `reported_j`) स्ट्रीम करता है। `Linux x86_64` पर, यह `25 ms` `/sys/class/hwmon/*/power1_average` `amdgpu` टेलीमेट्री (`reported_j`) के साथ कर्नेल निष्पादन से पहले और बाद में `/sys/class/powercap/intel-rapl:0/energy_uj` से सटीक हार्डवेयर पैकेज माइक्रोजूल काउंटर पढ़ता है, और बाहर निकलने पर `/tmp` में सभी अस्थायी संकलन कलाकृतियों को साफ़ कर देता है।
- **`Phase 1` (लाइव त्रि-विक्रेता `W1`-`W4` निष्पादन एवं कोरम):** `2026-12-03 UTC` को, समान C11 पूर्णांक कर्नेल (`-O3`, `Apple clang 21.0.0` पर मूल `ARM64 NEON` बनाम `Ubuntu clang 21.1.8` पर `x86_64 AVX2`) तीन प्रतिद्वंद्वी सिलिकॉन विक्रेताओं की तीन भौतिक मशीनों पर `SSH` के माध्यम से लाइव निष्पादित हुए (`/data/liquid-raid/live-cross-vendor-digests.json`):
  1. **विक्रेता 1 (`Apple`):** `Davids-Mac-Studio-M3-Ultra-256GB.local` (`Darwin 27.2.0 arm64`, **`Apple M3 Ultra`**, `256 GiB` `UMA`)।
  2. **विक्रेता 2 (`AMD`):** `framework-128gb-0001` (`Linux 7.0.0-44-generic x86_64`, **`AMD Ryzen AI Max+ 395 w/ Radeon 8060S`**, `128 GiB`)।
  3. **विक्रेता 3 (`Intel`):** `djc-asus-rog` (`Linux 7.0.0-43-generic x86_64`, **`13th Gen Intel Core i9-13900H`**)।

| लाइव कार्यभार (`Phase 1`) | `Apple M3 Ultra` (`arm64` `IOReport` `reported_j`) | `AMD Ryzen AI Max+ 395` (`x86_64` `RAPL` `reported_j`) | `Intel Core i9-13900H` (`x86_64` `RAPL` `reported_j`) | लाइव 3-विक्रेता समान `BLAKE3` एवं `SHA-256` (`0`-बिट विचलन) |
| :--- | :--- | :--- | :--- | :--- |
| **`W1` विहित `(3,4,5)` बटरफ्लाई** (`dim = 4096`, `12` परतें, `32 KB`) | **`0.027 ms`** (`0.0028 J` `reported_j`) | `0.095 ms` (`0.0888 J` `reported_j`) | `0.075 ms` (`0.1182 J` `reported_j`) | `BLAKE3`: `bd46d6925ab260c7...` · `SHA-256`: `e9a284015ea76a99...` (**3/3 + Python सटीक**) |
| **`W1` सतत `8`-त्रिक बटरफ्लाई** (`dim = 4096`, `25,000` शृंखलाबद्ध पास) | **`906.69 ms`** (**`99.31 J`**, `3.97 mJ/pass`) | `5,737.56 ms` (`331.15 J`, `13.25 mJ/pass`) | `5,509.07 ms` (`307.61 J`, `12.30 mJ/pass`) | `BLAKE3`: `8211a656f4e2e71d...` · `SHA-256`: `572ddcff86c5ac60...` (**3/3 सटीक**) |
| **`W2` `Int8 × Ternary GEMM`** (`n = 512`, `160` पास, `1.05 MB`) | **`360.31 ms`** (**`37.65 J`**, **`0.235 J/GEMM`**) | `2,822.83 ms` (`224.79 J`, `1.405 J/GEMM`) | `3,092.31 ms` (`105.98 J`, `0.662 J/GEMM`) | `BLAKE3`: `b65079d3e187634f...` · `SHA-256`: `97727dd81e7eefdd...` (**3/3 सटीक**) |
| **`W3` टाइल्ड `Int8 × Ternary GEMM`** (`512 × 4096 × 4096` टाइल, `2` पास, `8.39 MB`) | **`391.41 ms`** (**`37.33 J`**, **`18.66 J/tile`**) | `2,129.22 ms` (`130.59 J`, `65.30 J/tile`) | `2,478.74 ms` (`109.73 J`, `54.86 J/tile`) | `BLAKE3`: `b607557df922a974...` · `SHA-256`: `f15262d9b22491bf...` (**3/3 सटीक**) |
| **`W4` `64`-टोकन Mill-Core डिकोड** (`d = 512`, `vocab = 4096`, `120` धाराएँ = `7,680` tok) | `8,981.39 ms` (`922.39 J`, `120.1 mJ/tok`) | `5,761.30 ms` (`363.51 J`, `47.3 mJ/tok`) | **`5,167.70 ms`** (**`209.30 J`**, **`27.3 mJ/tok`**) | `BLAKE3`: `18db1da15ca03b7f...` · `SHA-256`: `de87a83f8651ec3a...` (**3/3 सटीक**, टोकन `[8,7,7,0,0,9,8,12...]`) |

दो अनुभवजन्य परिणाम तुरंत उभर कर सामने आते हैं (`चित्र 2`):

1. **वास्तविक 3-विक्रेता `3-of-4` ($f = 1$) और `3-of-5` ($f = 2$) कोरम संवरण (`10,000 / 10,000` परीक्षण):** चूँकि `Apple`, `AMD`, और `Intel` स्वतंत्र रूप से सभी पाँचों कार्यभारों में समान `256`-बिट डाइजेस्ट उत्पन्न करते हैं (और `W1` एक स्वतंत्र शुद्ध-Python संदर्भ से लेन-दर-लेन मेल खाता है: `[497, 2661, -3975, 12552, -44752, -1273, -17272, 71496]`), उन तीन लाइव भौतिक विक्रेता डाइजेस्टों को सीधे `resolve_bft_quorum_4` (`3` लाइव विक्रेता + `1` बाइज़ेंटाइन दोष) और `resolve_bft_quorum_5` (`3` लाइव विक्रेता + `2` समकालिक मिलीभगत या स्वतंत्र बाइज़ेंटाइन दोष) में भेजने पर **`10,000 / 10,000` (`100.0%`)** यादृच्छिक स्लॉट क्रमपरिवर्तनों का उपचार होता है, जबकि `2-of-4` विभाजनों और `2-of-5` त्रि-दोष उल्लंघनों को `100%` अस्वीकार कर दिया जाता है।
2. **लाइव प्रमाण कि पीक `TOPS` कार्यभार आकारों के पार विफल हो जाता है:** `Apple M3 Ultra` SIMD-सदिशकरण योग्य `GEMM` और `4096`-चौड़े बटरफ्लाई कार्यभारों (`W1`-`W3`) में **`5.4×` से `7.8×` वास्तविक गति** और **`3.3×` से `6.0×` कम `reported_j`** (`W2` पर `0.235 J` बनाम `1.405 J`) से हावी रहता है। किंतु `W4` पर, जो `64`-बिट ट्रंकेटिंग पूर्णांक विभाजन से अवरुद्ध एक सख्त एकल-कोर क्रमिक स्व-प्रतिगामी लूप है, उच्च-बूस्ट `x86_64` कोर (**`209.30 J`** पर `Intel Core i9-13900H` और **`363.51 J`** पर `AMD Ryzen AI Max+ 395`) `M3 Ultra` (`922.39 J`, जहाँ एक अदिश थ्रेड के लिए `32`-कोर `256 GB` `UMA` पैकेज को जागृत रखने में `~102.7 W` चिप शक्ति जलती है) को **`4.41×` और `2.54×` कम `reported_j`** से हरा देते हैं। केवल लाइव कार्यभार-अनुक्रमित `reported_j` / `measured_j` तालिकाएँ ही `W3` और `W4` दोनों को उनके वास्तविक ऊर्जा न्यूनतम पर भेज सकती हैं, पीक `TOPS` कभी नहीं।

![चित्र 2: लाइव त्रि-विक्रेता हार्डवेयर बिट-तत्समता रसीदें और H0-H4 दोष-इंजेक्शन बेंचमार्क](/figures/computational-raid/live-cross-vendor-quorum-and-falsifiers.svg)

---

<div id="5-falsifiable-evaluation-h0h4-and-negative-control-10000-trials-each" class="anchor-alias" aria-hidden="true"></div>

## 5. असिद्धिकरणीय मूल्यांकन: `H0`-`H4` और ऋणात्मक नियंत्रण (प्रत्येक में `10,000` परीक्षण)

`scripts/liquid-raid/run_computational_raid_experiments.py` (`master_seed = 20261203`, प्रति योजना `10,000` परीक्षण, `--verify-replay` के माध्यम से सत्यापित नियतात्मक पुनरावृत्ति) में प्रत्येक परिकल्पना एक ठोस मात्रात्मक द्वार का परीक्षण करती है:

<div id="51-h0-escalating-mirror-compare-3---escalate-5-vs-always-5" class="anchor-alias" aria-hidden="true"></div>

### 5.1 `H0` क्रमिक दर्पण (`Compare-3 -> Escalate-5` बनाम `Always-5`)

`5`-विक्रेता पूल में $f = 2$ बाइज़ेंटाइन खतरे के मॉडल के अंतर्गत, आरंभ में केवल `2` प्रतिकृतियाँ चलाना मिलीभगत के विरुद्ध असुरक्षित है क्योंकि मिलीभगत करने वाले दो बाइज़ेंटाइन नोड एक जाली डाइजेस्ट पर सहमत हो सकते हैं। **`3` स्वतंत्र विक्रेता नोड्स (`Compare-3`)** चलाने से कबूतरखाना (pigeonhole) अंकगणित द्वारा वह छिद्र बंद हो जाता है: यदि `5`-नोड पूल में अधिकतम $f = 2$ नोड दोषपूर्ण हैं, तो किसी भी `3` एकमत नोड्स में कम से कम $3 - 2 = 1$ ईमानदार नोड शामिल होता है, जिससे `3`-मार्गी एकमत सहमति मिथ्या स्वीकृति के बिना सटीक बन जाती है। केवल जब चरण 1 असहमति देखता है तभी समन्वयक `resolve_bft_quorum_5` निष्पादित करने के लिए नोड्स `4` और `5` को जगाता है (`/data/liquid-raid/h0-escalating-mirror.json`):

- **नाममात्र `SDC` ($p_{\text{fault}} = 10^{-3}$):** `26 / 10,000` परीक्षणों पर क्रमिक वृद्धि करता है (`3.0052×` बनाम `5.000×` समरूपी ऊर्जा = **`39.90%` कमी**, जो `>= 35%` द्वार को पार करती है; और `3` सबसे कम-जूल वाले बेड़ा होस्टों को पहले क्रमित करने पर [`1.196 J` बनाम `4.413 J`] **`72.89%` `reported_j` कमी**), **`0 / 10,000` असंसूचित दोषों** के साथ।
- **शत्रुतापूर्ण `5%` मिलीभगत `f = 2` बाइज़ेंटाइन हमले + $10^{-2}$ यादृच्छिक दोष:** `765 / 10,000` परीक्षणों पर क्रमिक वृद्धि करता है, फिर भी **`0 / 10,000` असंसूचित दोषों** के साथ **`36.94%` समरूपी** और **`67.49%` विषम** ऊर्जा बचाता है। ($f = 1$ गैर-मिलीभगत पूलों में, `Compare-2 -> Escalate-3` `2.0022` प्रतिकृतियों का उपयोग करता है = **`4`-मार्गी `BFT` से `49.95%` नीचे** और `Always-3` से `33.26%` नीचे।)

<div id="52-h1-coded-parity-mds-coded-integerternary-gemm-over-f2611" class="anchor-alias" aria-hidden="true"></div>
<div id="52-h1-coded-parity-mds-coded-integerternary-gemm-over-mathbbf_261-1" class="anchor-alias" aria-hidden="true"></div>

### 5.2 `H1` कोडित समता ($\mathbb{F}_{2^{61}-1}$ पर `MDS` कोडित पूर्णांक/त्रि-आधारी `GEMM`)

`int8` सक्रियताओं $A$ को $K$ पंक्ति-ब्लॉकों में विभाजित करने और $N = K + 2f$ वर्करों ($f = 2$) के पार बहुपद शार्ड्स $\tilde{A}_s = \sum_{m=0}^{K-1} A_m x_s^m \pmod{2^{61}-1}$ का मूल्यांकन करने से प्रत्येक वर्कर `GEMM` के `1 / K` भाग की गणना कर पाता है। वापसी पर, एक ताज़ा यादृच्छिक स्तंभ प्रक्षेपण $r \in \mathbb{F}_{2^{61}-1}^{n}$ आव्यूह सिंड्रोमों को एक 1D Reed-Solomon कोडवर्ड में समेट देता है जिसे Berlekamp-Welch त्रुटि स्थान-निर्धारण (`berlekamp_welch_locate_2_errors`) और तत्पश्चात सटीक लाग्रांज अंतर्वेशन द्वारा हल किया जाता है (`/data/liquid-raid/h1-coded-matmul-mds.json`):

- **`K = 4, N = 8` ($f = 2$ बाइज़ेंटाइन या $2f = 4$ स्ट्रैगलर):** एकल-`GEMM` संक्रियाओं की **`2.0020×`** लागत = **`5`-मार्गी दर्पण ऊर्जा का `0.4004×`** (`59.96%` बचत, `<= 0.5×` द्वार उत्तीर्ण), और **`10,000 / 10,000`** अज्ञात-स्थान बाइज़ेंटाइन तथा `4`-शार्ड विलोपन परीक्षणों पर सटीक चिह्नित पूर्णांक पुनर्प्राप्त करता है (`0` असंसूचित भ्रष्टाचार)।
- **`K = 8, N = 12` ($f = 2$ बाइज़ेंटाइन या $2f = 4$ स्ट्रैगलर):** एकल-`GEMM` संक्रियाओं की **`1.5029×`** लागत = **`5`-मार्गी दर्पण ऊर्जा का `0.3006×`** (`69.94%` बचत), पुनः **`10,000 / 10,000`** बिट-सटीक पुनर्प्राप्तियाँ अर्जित करता है (`0` असंसूचित भ्रष्टाचार)।

<div id="53-h2-verify-first-secret-seed-freivalds-vs-forged-huangabraham-abft" class="anchor-alias" aria-hidden="true"></div>

### 5.3 `H2` सत्यापन-प्रथम (`Secret-Seed Freivalds` बनाम जाली `Huang-Abraham ABFT`)

शास्त्रीय Huang-Abraham `ABFT` [15] एक **स्थिर, सार्वजनिक रूप से ज्ञात भार सदिश** $\mathbf{1} = (1, \dots, 1)^T$ का उपयोग करके पंक्ति और स्तंभ योगों की जाँच करता है। `10,000` प्रतिकूल परीक्षणों (`/data/liquid-raid/h2-freivalds-verify-first.json`) में, एक हमलावर $\mathbf{1}$ के दाएँ और बाएँ दोनों शून्य-समष्टियों के भीतर स्थित संतुलित $2 \times 2$ शतरंजी क्षोभ ($\Delta_{i_1,j_1} = +\delta, \Delta_{i_1,j_2} = -\delta, \Delta_{i_2,j_1} = -\delta, \Delta_{i_2,j_2} = +\delta$) प्रविष्ट करता है:

- **स्थिर-सदिश Huang-Abraham `ABFT`:** **`10,000 / 10,000` (`100.0%`) मिथ्या स्वीकृतियों** का शिकार होता है; प्रत्येक भ्रष्ट आव्यूह पंक्ति-योग और स्तंभ-योग दोनों अपरिवर्तकों को चुपचाप पार कर लेता है।
- **कमिट-पश्चात गुप्त-बीज Freivalds ($2f + 1 = 5$ जाँचें $\pmod{2^{61}-1}$):** चूँकि वर्कर द्वारा $C'$ कमिट करने के *बाद* CSPRNG से $r^{(1)}, \dots, r^{(5)}$ निकाले जाते हैं, इसलिए विरोधी की सुदृढ़ता प्रायिकता अधिकतम $(2^{61}-1)^{-5} = 1.53 \times 10^{-92}$ होती है। गुप्त-बीज Freivalds $n = 4096$ के लिए एकल-रन ऊर्जा के **`1.0057×`** (`M3 Ultra` पर `18.768 J` बनाम `18.663 J`, **`Always-5` से `79.89%` नीचे**) और $n = 512$ पर **`1.0313×`** (`<< 1.2×` द्वार) पर **`10,000 / 10,000` (`100.0%`)** जाली आव्यूहों को पकड़ लेता है (`0` मिथ्या स्वीकृतियाँ)।

<div id="54-h3-capability-sized-lp-striping-vs-equal-split-and-mac-ssi-grounding" class="anchor-alias" aria-hidden="true"></div>

### 5.4 `H3` क्षमता-आधारित `LP` स्ट्राइपिंग बनाम समान-विभाजन और `mac-ssi` आधार

मापी गई बेड़ा `W3` दरों (`5.110 tiles/s`, `18.663 J/tile` पर `Apple M3 Ultra` स्थानीय `UltraFusion` होस्ट; `0.42 J` `TB5` स्थानांतरण ऊर्जा सहित `3.450 tiles/s`, `21.820 J/tile` पर `10 GB/s` `TB5` के पार `Apple M5 Max`; `0.95 J` स्थानांतरण ऊर्जा सहित `0.939 tiles/s`, `66.247 J/tile` पर `30 Gbps` `USB4` के पार `AMD Ryzen AI Max+ 395`; `/data/liquid-raid/h3-lp-capability-striping.json`) के पार क्षमता `LP` को हल करने से असमिका 3 के दोनों हिस्से प्रदर्शित होते हैं:

1. **ढीली समय-सीमा ($W = 100$ टाइलें, $D = 25.0\text{ s} \ge 19.57\text{ s}$):** `LP` **`M3 Ultra` को `100.0%` और दूरस्थ नोड्स को `0.0%`** आवंटित करता है (`1,866.3 J`), जो मात्रात्मक रूप से स्पष्ट करता है कि जब `Super-120B-Q3` (`~66 GB`) पहले से ही एक `256 GB` Studio के `~238 GB` Metal कार्य-समुच्चय में समा रहा था, तब `mac-ssi` `ssi serve` **`40 tok/s` (`1`-नोड `M3 Ultra`)** से गिरकर **`22 tok/s` (`3`-नोड `ggml-rpc`)** पर क्यों आ गया।
2. **सख्त समय-सीमा ($W = 100$ टाइलें, $D = 14.0\text{ s} < 19.57\text{ s}$):** एकल-नोड निष्पादन $D$ को पूरा नहीं कर सकता। भोला `Equal-Split` (प्रत्येक को `33.33` टाइलें) सबसे धीमे नोड के पीछे अटक जाता है (`35.49 s` मेकस्पैन = **`2.818 tiles/s`**, जो `14.0 s` `SLA` से चूक जाता है!) और `3,557.7 J` जलाता है। क्षमता `LP` `M3 Ultra` को `71.54` टाइलें, `M5 Max` (`TB5`) को `28.46` टाइलें, और `USB4` नोड को `0.0` आवंटित करता है, तथा **`1,956.1 J` (`45.02%` ऊर्जा कमी**, और `10,000` यादृच्छिकीकृत सख्त समय-सीमाओं में **`44.83%` माध्य बचत**, जो `> 15%` द्वार से काफी ऊपर है) पर सटीक रूप से $D = 14.0\text{ s}$ को पूरा करता है (**`7.143 tiles/s` = समान-विभाजन निम्न-सीमा से `2.535×` तेज़**)।

<div id="55-h4-15-single-chip-swap-shield-and-10000-trial-branchy-negative-control" class="anchor-alias" aria-hidden="true"></div>

### 5.5 `H4` `1.5×` एकल-चिप अदला-बदली कवच और `10,000`-परीक्षण शाखायुक्त ऋणात्मक नियंत्रण

- **`H4` (`1 + 0.5/N` बेड़ा क्षोभ कवच, `/data/liquid-raid/h4-chip-swap-shield.json`):** `1` नोड को `1.5×` पीढ़ीगत गति-वृद्धि या `1/1.5×` (`0.667×`) थ्रॉटल/आपूर्ति प्रतिस्थापन के अधीन करने पर एकल-चिप वास्तुकला ($N = 1$) **`+50.00%` / `-33.33%`** (`>= 30%` उतार-चढ़ाव) से डोल जाती है। $N$-नोड क्षमता-स्ट्राइप्ड लिक्विड RAID पूल में, बेड़ा क्षमता $1 + (\alpha - 1)/N$ का पालन करती है: **$N = 3$ पर `+16.67%` / `-11.11%`** और **$N = 5$ पर `+10.00%` / `-6.67%`**, **`10,000 / 10,000` (`100.0%`) स्वर्णिम `BLAKE3` डाइजेस्ट अपरिवर्तनीयता** के साथ। यहाँ तक कि `M5` पर `Apple M6` का अनुमानित `~10%-12%` `1T` और `~21%-27%` `MT` उत्थान भी `5`-नोड पूल को मात्र `+4.2%-5.4%` विस्थापित करता है, जिससे एकल-विक्रेता अपग्रेड फिरौती निष्प्रभावी हो जाती है।
- **ऋणात्मक नियंत्रण (`Branchy Kernel Parity Exclusion`):** `10,000` गैर-रैखिक शाखायुक्त कर्नेलों (`json_wai2_strict_parser`, `sel4_capdl_commit_gate`, `bpe_branch_tokenizer`, `rup_lrat_clause_checker`, `conditional_cinder_rollback`) का परीक्षण करने पर, नीति कंपाइलर का चरण 4 **`10,000 / 10,000` (`100.0%`) पर `parity_eligible = false`** सेट करता है (`0` गलत मार्ग), जबकि खंडशः-शाखन संकारकों पर रैखिक समता $g(x_1 + x_2) \stackrel{?}{=} g(x_1) + g(x_2)$ थोपने पर **`10,000 / 10,000` (`100.0%`)** बीजगणितीय जाँचें विफल हो जाती हैं।

![चित्र 3: लैंडौएर गुणज योजना चयन, 7-चरणीय क्रमित नीति कंपाइलर, और पोस्ट-TOPS खरीद मानदंड](/figures/computational-raid/landauer-policy-compiler-and-procurement.svg)

---

<div id="6-post-tops-hardware-procurement-rubric-and-2026-frontier-landscape" class="anchor-alias" aria-hidden="true"></div>

## 6. पोस्ट-TOPS हार्डवेयर खरीद मानदंड और 2026 अग्रणी परिदृश्य

<div id="61-replacing-peak-tops-with-a-five-axis-procurement-rubric" class="anchor-alias" aria-hidden="true"></div>

### 6.1 पीक `TOPS` का पाँच-अक्षीय खरीद मानदंड से प्रतिस्थापन

पीक `TOPS` मेमोरी निवास, इंटरकनेक्ट खाइयों, सत्यापन लागत, और निष्क्रिय पैकेज शक्ति की उपेक्षा करता है। कम्प्यूटेशनल RAID पीक `TOPS` को पाँच मापनीय खरीद निर्देशांकों (`चित्र 3`) से प्रतिस्थापित करता है:

1. **प्रति कार्य सत्यापित जूल (कार्यभार वर्ग द्वारा $J_{\text{verified}}$):** सघन टाइलों (`W3`) और क्रमिक नियंत्रण (`W4`) दोनों पर Freivalds/MDS/कोरम सत्यापन सहित `measured_j` या `reported_j` मापें।
2. **उपयोग-योग्य त्वरक कार्य-समुच्चय डॉलर (`$ / Working-Set GB`):** जैसा कि `mac-ssi` के `plan_shards` ने हार्डवेयर में सिद्ध किया, macOS Metal उपयोग-योग्य GPU बफ़र कार्य-समुच्चयों को भौतिक `RAM` के `75%-93%` ऋण `KV` व स्क्रैच हेडरूम पर सीमित करता है। खरीद को कच्चे स्टिकर `RAM` के बजाय **उपयोग-योग्य गैर-`OOM` कार्य-समुच्चय गीगाबाइट्स** का मूल्य लगाना चाहिए, और सटीक अंकगणित लागू करना चाहिए: **`512 GB` वाला एक `Apple M5 Ultra` Mac Studio (`$22,299`, `Company-reported`)** **`8` `64 GB` `M5 Pro` Mac mini (`8 × 64 GB = 512 GB`; जबकि `5 × 64 GB = 320 GB` होता है, `512 GB` नहीं)** की कच्ची मेमोरी की बराबरी करता है, और जब भी कोई `350B-450B` मॉडल एक `512 GB` `UltraFusion` पैकेज में समा जाता है, तब `7` बाह्य `TB5` `250×` बैंडविड्थ खाइयों से बचाता है!
3. **पैकेज-से-फ़ैब्रिक बैंडविड्थ अनुपात एवं स्थानांतरण ऊर्जा ($B_{\text{pkg}} / B_{\text{link}}, e_{\text{move}}$):** `2.5 TB/s` ऑन-पैकेज `UltraFusion` की तुलना `10 GB/s` प्रत्यक्ष `TB5` (`RDMA` हेतु `hop_limit = 1`, शून्य हब) और **`SC26` `Marvell` / `Penguin Solutions` `16 TB` फोटॉनिक `CXL` मेमोरी पूल** (`Company-reported`) जैसे रैक-पैमाना प्रकाशिक मेमोरी पूलों से करें।
4. **रूट-रहित टेलीमेट्री एवं सटीक-वलय पूर्णांक थ्रूपुट:** फ्लोट `FMA` असाहचर्य से मुक्त तेज़ `int8`/`int32`/`int64` पाइपलाइनों के साथ सुलभ `IOReport`, `RAPL`, या `INA238` रेलों की माँग करें।
5. **क्रॉस-विक्रेता दोष स्वतंत्रता (`>= 3` भिन्न सिलिकॉन निर्माता):** कभी भी `RAID 1` या `RAID 5` कोरम के सभी स्लॉट एक ही फ़ाउंड्री, सूक्ष्म-वास्तुकला, या कंपाइलर बैकएंड से न भरें।

<div id="62-situating-computational-raid-against-20242026-research-and-silicon-milestones" class="anchor-alias" aria-hidden="true"></div>

### 6.2 2024-2026 अनुसंधान और सिलिकॉन मील के पत्थरों के सापेक्ष कम्प्यूटेशनल RAID की स्थिति

| 2024-2026 बेंचमार्क / प्रणाली | प्राथमिक मानक एवं प्रकटीकरण वर्ग | कम्प्यूटेशनल RAID से संरचनात्मक संबंध |
| :--- | :--- | :--- |
| **`Taalas HC1` (`AMD` `$2.9B` अधिग्रहण, 17 नवंबर 2026)** [18] | `53B` ट्रांज़िस्टर, `815 mm²` रेटिकल, मास्क-`ROM` `3/6-bit` भार, `2.5 kW/server` (`Company-reported`; अनौपचारिक `200 W/chip` आँकड़े **असत्यापित** हैं) | शून्य-फ़ेच विशिष्टीकरण (`~17,000 tok/s`) की भौतिक सीमा सिद्ध करता है, किंतु **संपूर्ण तरलता** का त्याग कर देता है (किसी भी भार संपादन के लिए नए वेफ़र मास्क आवश्यक); Liquid Mill Cores + `RAID` स्वामित्व वाले सामान्य-प्रयोजन सिलिकॉन पर रनटाइम विशिष्टीकरण प्राप्त करते हैं |
| **`HeteroMosaic`** (`UIUC-ChenLab`, `MICRO 2026`) [19] | विषम त्वरक मोज़ेक का वास्तुशिल्प उच्च-सीमा मॉडलिंग (`Literature / Reported`) | सिमुलेशन में सैद्धांतिक विषम शेड्यूलिंग छतें स्थापित करता है; कम्प्यूटेशनल RAID लाइव भौतिक `H_proc = 0` क्रॉस-विक्रेता डाइजेस्ट, `TB5`/`USB4` स्थानांतरण दंड, और बाइज़ेंटाइन पुनर्प्राप्ति जोड़ता है |
| **`EPFL uBFT`** (`ASPLOS 2023`) [20] एवं **`Chop Chop`** (`OSDI 2024`) [21] | `uBFT`: **`~10 µs`** `RDMA` पुच्छ-विलंबता BFT अवस्था-मशीन प्रतिकृति; `Chop Chop`: **`3.6 s`** बैच विलंबता पर **`43.6M msg/s`** BFT क्रमण (`Literature / Reported`) | विपरीत विलंबता-बनाम-थ्रूपुट ध्रुवों पर **सहमति/संदेश-क्रमण** हल करते हैं, किंतु फिर भी प्रतिकृतियों को अवस्था संक्रमण `2f + 1` बार निष्पादित करना पड़ता है; `RAID 5` (`MDS`) और `Scrub` (`Freivalds`) *कम्प्यूट निष्पादन* को `5×` से घटाकर `1.006×-1.503×` पर लाते हैं |
| **`Contagion`** (`DISC 2019`) [22] | नियतात्मक वैश्विक लॉक के बिना **`O(log N)`** संदेश नमूनों में नेतृत्व-रहित संभाव्य बाइज़ेंटाइन सहमति (`Literature / Reported`) | समन्वयक अवरोधों के बिना बड़े सहकर्मी पूलों में `Compare-3 -> 5` रसीद गपशप (gossip) का विस्तार करते समय `CALM` अर्ध-जालक प्रसार का पूरक बनता है |
| **`ParaVerser`** (`2025`) [23] एवं **`MEEK`** (`DAC 2025`) [24] | सिलिकॉन `SDC` के विरुद्ध बहु-कोर/विषम कोर-स्तरीय निष्पादन जाँच (`MEEK`) और समानांतर विविध सत्यापन (`ParaVerser`) (`Literature / Reported`) | स्थानीय चेकर कोरों के माध्यम से अंतः-चिप `SDC` पकड़ते हैं; कम्प्यूटेशनल RAID जाँच को स्वतंत्र चिप निर्माताओं (`Apple + AMD + Intel`) और बीजगणितीय `GF(2^{61}-1)` कोडों तक ऊपर उठाता है |
| **`CENTAUR`** (`IEEE A-SSCC 2025`) [25] एवं **`Occamy`** (`ETH Zürich`, `2024-2025`) [26] | `CENTAUR`: **`38.5 TFLOPS/W`** मिश्रित-परिशुद्धता `CIM` मैक्रो; `Occamy`: द्वि-चिपलेट **`432` `RV32G` कोर** + `HBM2e` (`Literature / Reported`) | अगली पीढ़ी के अति-निम्न-$\Lambda_s$ कम्प्यूट चिपलेट और खुले `RISC-V` मेनीकोर बिना `.liq` अनुबंधों को दोबारा लिखे सीधे कम्प्यूटेशनल RAID नीति कंपाइलर के चरण 5 और चरण 7 में फिट हो जाते हैं |

---

<div id="7-pre-registered-falsifiers-craid-f0craid-f6-and-reproducible-manifest" class="anchor-alias" aria-hidden="true"></div>

## 7. पूर्व-पंजीकृत असिद्धिकारक (`CRAID-F0`-`CRAID-F6`) और पुनरुत्पादनीय घोषणापत्र

`/data/liquid-raid/` के अंतर्गत सभी `7` पूर्व-पंजीकृत असिद्धिकारक और `9` सामग्री-संबोधित JSON कलाकृतियाँ `python3 scripts/liquid-raid/run_computational_raid_experiments.py --verify-replay` के माध्यम से बिट-समान रूप से पुनरुत्पादित होती हैं (`REPLAY_OK: 9/9`, घोषणापत्र `sha256: 5f6b92990709991529d448eef14ecad70ec30d07d7e90f452b4d6d1f40c3dd52`):

| असिद्धिकारक ID | परिकल्पना एवं ठोस खंडन द्वार | मापा गया परिणाम (`10,000` परीक्षण / लाइव हार्डवेयर) | निर्णय |
| :--- | :--- | :--- | :--- |
| **`CRAID-F0`** | `Apple ARM64`, `AMD Zen 5`, और `Intel x86_64` पर लाइव `W1`-`W4` निष्पादन `0`-बिट (`SHA-256` व `BLAKE3`) मेल खाना चाहिए और `10,000 / 10,000` `3-of-4` तथा `3-of-5` लाइव-डाइजेस्ट कोरम सुधारने चाहिए | `3` विक्रेताओं + Python संदर्भ पर `5 / 5` लाइव कार्यभार बिट-सटीक; `10,000 / 10,000` `BFT` उपचार; `IOReport` व `RAPL` `reported_j` दर्ज | `PASS` |
| **`CRAID-F1`** | `H0` `Compare-3 -> Escalate-5` को $f \le 2$ मिलीभगत के अधीन `0 / 10,000` असंसूचित दोषों के साथ `Always-5` ऊर्जा में `>= 35%` कटौती करनी चाहिए | **`39.90%` समरूपी** एवं **`72.89%` जूल-क्रमबद्ध** कमी ($p = 10^{-3}$); `5%` सक्रिय मिलीभगत के अधीन `36.94%`; `0 / 10,000` छूटे | `PASS` |
| **`CRAID-F2`** | `H1` `MDS` कोडित `GEMM` ($K=4,N=8$ एवं $K=8,N=12$) को `0 / 10,000` छूटे भ्रष्टाचारों के साथ `5`-मार्गी दर्पण ऊर्जा के `<= 0.5×` पर चलना चाहिए | `5`-मार्गी दर्पण का **`0.4004×`** ($K=4,N=8$) और **`0.3006×`** ($K=8,N=12$); **`0 / 10,000`** बाइज़ेंटाइन या `4`-विलोपन विफलताएँ | `PASS` |
| **`CRAID-F3`** | `H2` शून्य-समष्टि-जाली आव्यूहों को स्थिर-सदिश `ABFT` को मूर्ख बनाना चाहिए जबकि `2f+1` गुप्त-बीज Freivalds `< 1.2×` ऊर्जा पर `10,000 / 10,000` पकड़े | स्थिर `ABFT`: **`10,000 / 10,000` मिथ्या स्वीकृतियाँ (`100%`)**; गुप्त Freivalds: **`1.0057×`** ($n=4096$) / **`1.0313×`** ($n=512$) पर **`10,000 / 10,000` पकड़े** | `PASS` |
| **`CRAID-F4`** | `H3` क्षमता `LP` को ढीली $D$ के अधीन `0` दूरस्थ स्ट्राइप्स आवंटित करने चाहिए और सख्त $D$ के अधीन समान-विभाजन को `> 15%` ऊर्जा + उच्चतर थ्रूपुट से हराना चाहिए | ढीली $D$ के अधीन `0%` दूरस्थ (`mac-ssi` `40 -> 22 tok/s` का निदान); समान-विभाजन पर **`45.02%` ऊर्जा कटौती** (`10k`-स्वीप माध्य `44.83%`) एवं **`2.535×` थ्रूपुट** | `PASS` |
| **`CRAID-F5`** | `H4` `1.5×` / `0.667×` चिप अदला-बदली से $N=1$ में `>= 30%` उतार-चढ़ाव होना चाहिए जबकि $N=3, 5$ `100%` डाइजेस्ट अपरिवर्तनीयता के साथ $1 + (\alpha - 1)/N$ तक परिबद्ध रहें | $N=1$: `+50.0% / -33.3%`; $N=3$: **`+16.67% / -11.11%`**; $N=5$: **`+10.00% / -6.67%`**; **`10,000 / 10,000` सटीक `BLAKE3`** | `PASS` |
| **`CRAID-F6`** | ऋणात्मक नियंत्रण: `7`-चरणीय कंपाइलर को `10,000 / 10,000` शाखायुक्त पार्सर/कमिट कर्नेलों को `parity_eligible = false` पर भेजना चाहिए | **`0 / 10,000` गलत मार्ग** (`100%` `parity_eligible = false`); बाध्य रैखिक समता `10,000 / 10,000` बीजगणितीय जाँचों में विफल | `PASS` |

| कलाकृति पथ (`/data/liquid-raid/`) | आकार (`B`) | `SHA-256` उपसर्ग | वैज्ञानिक एवं हार्डवेयर सामग्री |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-raid/live-cross-vendor-digests.json`](/data/liquid-raid/live-cross-vendor-digests.json) | `16,285` | `25f9f065b9b77afc...` | लाइव `SSH` हार्डवेयर रसीदें (`Apple M3 Ultra`, `AMD Ryzen AI Max+ 395`, `Intel Core i9-13900H`), `IOReport`/`RAPL` `reported_j`, `10,000`-परीक्षण `3-of-4` व `3-of-5` लाइव-डाइजेस्ट कोरम |
| [`/data/liquid-raid/h0-escalating-mirror.json`](/data/liquid-raid/h0-escalating-mirror.json) | `2,469` | `f3218a9a963ad503...` | `H0` `Compare-3 -> Escalate-5` बनाम `Always-5` (`39.90%` समरूपी / `72.89%` विषम बचत, `0 / 10,000` छूटे) |
| [`/data/liquid-raid/h1-coded-matmul-mds.json`](/data/liquid-raid/h1-coded-matmul-mds.json) | `1,633` | `a32a8c9c6f12880b...` | `H1` $\mathbb{F}_{2^{61}-1}$ पर Reed-Solomon `MDS` कोडित `GEMM` (`5`-मार्गी का `0.3006×` व `0.4004×`, Berlekamp-Welch `10,000 / 10,000`) |
| [`/data/liquid-raid/h2-freivalds-verify-first.json`](/data/liquid-raid/h2-freivalds-verify-first.json) | `1,074` | `757719cf0f02eb46...` | `H2` `10,000` शून्य-समष्टि-जाली आव्यूह (`100%` स्थिर `ABFT` विफलता बनाम `1.0057×` पर `100%` गुप्त-बीज Freivalds पकड़) |
| [`/data/liquid-raid/h3-lp-capability-striping.json`](/data/liquid-raid/h3-lp-capability-striping.json) | `2,946` | `57c59402349ee3cf...` | `H3` क्षमता `LP` सॉल्वर, `TB5`/`USB4` स्थानांतरण ऊर्जा, `mac-ssi` `40 -> 22 tok/s` निदान, `10,000` सख्त-समय-सीमा परीक्षण |
| [`/data/liquid-raid/h4-chip-swap-shield.json`](/data/liquid-raid/h4-chip-swap-shield.json) | `1,932` | `c84507a1f1d33120...` | `H4` $N = 1, 3, 5$ में `1.5×` और `1/1.5×` एकल-चिप क्षोभ स्वीप (`100%` स्वर्णिम डाइजेस्ट अपरिवर्तनीयता) |
| [`/data/liquid-raid/policy-compiler-and-landauer.json`](/data/liquid-raid/policy-compiler-and-landauer.json) | `3,214` | `48dc7747ca9b1227...` | `300 K` लैंडौएर गुणज $\Lambda_s$, `3` क्रॉसओवर असमिकाएँ, `7`-चरणीय कंपाइलर, और `10,000`-परीक्षण शाखायुक्त ऋणात्मक नियंत्रण |
| [`/data/liquid-raid/falsifier-report-craid.json`](/data/liquid-raid/falsifier-report-craid.json) | `3,189` | `881454e59bdf442f...` | `CRAID-F0`-`CRAID-F6` मास्टर सत्यापन निर्णय बहीखाता (`7 / 7 PASS`) |
| [`/data/liquid-raid/manifest.json`](/data/liquid-raid/manifest.json) | - | `5f6b929907099915...` | सभी `8` डेटा कलाकृतियों में सामग्री-संबोधित `SHA-256` और `BLAKE3` घोषणापत्र |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## संदर्भ

<ol data-refs="1">
  <li>C. Gentry, "Fully homomorphic encryption using ideal lattices," in <i>Proceedings of the 41st Annual ACM Symposium on Theory of Computing (STOC)</i>, pp. 169-178, 2009. doi:<a href="https://doi.org/10.1145/1536414.1536440">10.1145/1536414.1536440</a></li>
  <li>A. Barak and A. Shiloh, "A distributed load-balancing policy for a multicomputer," <i>Software: Practice and Experience</i>, vol. 15, no. 9, pp. 901-913, 1985. doi:<a href="https://doi.org/10.1002/spe.4380150905">10.1002/spe.4380150905</a></li>
  <li>J. K. Ousterhout, A. R. Cherenson, F. Douglis, M. N. Nelson, and B. B. Welch, "The Sprite network operating system," <i>IEEE Computer</i>, vol. 21, no. 2, pp. 23-36, 1988. doi:<a href="https://doi.org/10.1109/2.16">10.1109/2.16</a></li>
  <li>A. S. Tanenbaum, R. van Renesse, H. van Staveren, G. J. Sharp, and S. J. Mullender, "Experiences with the Amoeba distributed operating system," <i>Communications of the ACM</i>, vol. 33, no. 12, pp. 46-63, 1990. doi:<a href="https://doi.org/10.1145/96267.96281">10.1145/96267.96281</a></li>
  <li>R. Pike, D. Presotto, S. Dorward, B. Flandrena, K. Thompson, H. Trickey, and P. Winterbottom, "Plan 9 from Bell Labs," <i>Computing Systems</i>, vol. 8, no. 3, pp. 221-254, 1995.</li>
  <li>C. Morin, R. Lottiaux, G. Vallée, P. Gallard, G. Utard, R. Badrinath, and L. Rilling, "Kerrighed: A single system image cluster operating system for high performance computing," in <i>Euro-Par 2003 Parallel Processing</i>, Springer LNCS vol. 2790, pp. 1291-1294, 2003. doi:<a href="https://doi.org/10.1007/978-3-540-45209-6_175">10.1007/978-3-540-45209-6_175</a></li>
  <li>M. J. Litzkow, M. Livny, and M. W. Mutka, "Condor-A hunter of idle workstations," in <i>Proceedings of the 8th International Conference on Distributed Computing Systems (ICDCS)</i>, pp. 104-111, 1988. doi:<a href="https://doi.org/10.1109/DCS.1988.12507">10.1109/DCS.1988.12507</a></li>
  <li>D. P. Anderson, "BOINC: A system for public-resource computing and storage," in <i>Proceedings of the 5th IEEE/ACM International Workshop on Grid Computing</i>, pp. 4-10, 2004. doi:<a href="https://doi.org/10.1109/GRID.2004.14">10.1109/GRID.2004.14</a></li>
  <li>D. A. Patterson, G. Gibson, and R. H. Katz, "A case for redundant arrays of inexpensive disks (RAID)," in <i>Proceedings of ACM SIGMOD</i>, pp. 109-116, 1988. doi:<a href="https://doi.org/10.1145/50202.50214">10.1145/50202.50214</a></li>
  <li>I. S. Reed and G. Solomon, "Polynomial codes over certain finite fields," <i>Journal of the Society for Industrial and Applied Mathematics</i>, vol. 8, no. 2, pp. 300-304, 1960. doi:<a href="https://doi.org/10.1137/0108018">10.1137/0108018</a></li>
  <li>K. Lee, M. Lam, R. Pedarsani, D. Papailiopoulos, and K. Ramchandran, "Speeding up distributed machine learning using codes," <i>IEEE Transactions on Information Theory</i>, vol. 64, no. 3, pp. 1514-1529, 2018. doi:<a href="https://doi.org/10.1109/TIT.2017.2736066">10.1109/TIT.2017.2736066</a></li>
  <li>E. R. Berlekamp and L. R. Welch, "Error correction for algebraic block codes," U.S. Patent 4,633,470, Dec. 30, 1986 (expired into public domain).</li>
  <li>Q. Yu, S. Li, N. Raviv, S. M. M. Kalan, M. Soltanolkotabi, and S. A. Avestimehr, "Lagrange coded computing: Optimal design for resiliency, security, and privacy," in <i>Proceedings of AISTATS</i>, PMLR vol. 89, pp. 1215-1225, 2019.</li>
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
</ol>
