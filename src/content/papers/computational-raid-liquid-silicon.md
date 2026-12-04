---
title: "Computational RAID for Liquid Silicon: Capability-Sandboxed Striping, Escalating Quorums, Coded Linear Algebra, and Thermodynamic Scheme Selection Across Heterogeneous Hardware"
deck: "Replacing static five-way replication and peak tera-operations-per-second (TOPS) procurement with a Computational Redundant Array of Independent Disks (RAID) algebraic and thermodynamic discipline for owned heterogeneous computers—uniting capability-isolated sandboxes, live three-vendor bit-exact execution across Apple 64-bit Arm (ARM64), Advanced Micro Devices (AMD) Zen 5, and Intel x86_64, escalating Byzantine quorums, Reed–Solomon and Lagrange coded matrix multiplication, post-commit secret-seed Freivalds verification, and linear-programming deadline striping."
id: computational-raid-liquid-silicon
status: "Research paper"
author: "David Charlot, Open Interface Engineering"
figures: "/figures/computational-raid/raid-compute-taxonomy-and-granularity.svg"
pdf: "/pdfs/computational-raid-liquid-silicon.pdf"
board_metered: false
---

# Computational RAID for Liquid Silicon: Capability-Sandboxed Striping, Escalating Quorums, Coded Linear Algebra, and Thermodynamic Scheme Selection Across Heterogeneous Hardware

*{{revision}}. Companion Liquid track studies: [Liquid Language (Study #36)](/papers/liquid-language/) · [Sensory Channel Architecture (Study #37)](/papers/sensory-channel-collapse-bci-intent/) · [From Virtual Silicon to Liquid Silicon](/papers/liquid-silicon/). Reproducible receipts: [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json).*

<ul id="terms" class="sr-only" aria-label="Defined acronyms and abbreviations">
  <li>ABI: Application Binary Interface</li>
  <li>ABFT: Algorithm-Based Fault Tolerance</li>
  <li>AI: Artificial Intelligence</li>
  <li>ALU: Arithmetic Logic Unit</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AMU: Apple Activity Monitor Unit energy counter</li>
  <li>ANE: Apple Neural Engine</li>
  <li>API: Application Programming Interface</li>
  <li>APU: Accelerated Processing Unit</li>
  <li>ARM64: 64-bit Arm Instruction Set Architecture</li>
  <li>ASIC: Application-Specific Integrated Circuit</li>
  <li>ASPLOS: Architectural Support for Programming Languages and Operating Systems</li>
  <li>AST: Abstract Syntax Tree</li>
  <li>AVX: Advanced Vector Extensions</li>
  <li>AVX2: Advanced Vector Extensions 2</li>
  <li>BCI: Brain-Computer Interface</li>
  <li>BF16: Brain Floating Point 16-bit representation</li>
  <li>BFT: Byzantine Fault Tolerance</li>
  <li>BLAKE3: 256-bit cryptographic tree hash function</li>
  <li>BOINC: Berkeley Open Infrastructure for Network Computing</li>
  <li>BOS: Beginning-of-Sequence token</li>
  <li>BPE: Byte Pair Encoding</li>
  <li>CALM: Consistency As Logical Monotonicity</li>
  <li>CAP: Capability descriptor</li>
  <li>CapDL: seL4 Capability Distribution Language</li>
  <li>CAS: Content-Addressed Storage</li>
  <li>CC: Cache-Coherent</li>
  <li>ccNUMA: Cache-Coherent Non-Uniform Memory Access</li>
  <li>CEGIS: Counterexample-Guided Inductive Synthesis</li>
  <li>CENTAUR: Ultra-efficient mixed-precision compute-in-memory accelerator reported at IEEE A-SSCC 2025</li>
  <li>CIM: Compute-In-Memory</li>
  <li>CLI: Command-Line Interface</li>
  <li>CMOS: Complementary Metal-Oxide-Semiconductor</li>
  <li>CODATA: Committee on Data of the International Science Council</li>
  <li>CPU: Central Processing Unit</li>
  <li>CRAID: Computational RAID falsifier family prefix</li>
  <li>CSPRNG: Cryptographically Secure Pseudorandom Number Generator</li>
  <li>CXL: Compute Express Link</li>
  <li>DAC: Design Automation Conference</li>
  <li>DC: Direct Current</li>
  <li>DISC: International Symposium on Distributed Computing</li>
  <li>DMA: Direct Memory Access</li>
  <li>DRAM: Dynamic Random-Access Memory</li>
  <li>DSA: DeepSeek Sparse Attention</li>
  <li>DSM: Distributed Shared Memory</li>
  <li>ECC: Error-Correcting Code memory</li>
  <li>EPFL: École Polytechnique Fédérale de Lausanne</li>
  <li>ETH: Eidgenössische Technische Hochschule Zürich</li>
  <li>FHE: Fully Homomorphic Encryption</li>
  <li>FLOPS: Floating-Point Operations Per Second</li>
  <li>FMA: Fused Multiply-Add</li>
  <li>FP16: 16-bit IEEE-754 floating point</li>
  <li>FP32: 32-bit IEEE-754 floating point</li>
  <li>FPGA: Field-Programmable Gate Array</li>
  <li>FTO: Freedom-to-Operate patent and prior-art boundary</li>
  <li>FUSE: Filesystem in Userspace</li>
  <li>GB: Gigabyte</li>
  <li>GDSII: Graphic Data System II wafer photomask format</li>
  <li>GEMM: General Matrix Multiplication</li>
  <li>GF: Galois Field (finite prime field)</li>
  <li>GGUF: GPT-Generated Unified Format quantized model container</li>
  <li>GPU: Graphics Processing Unit</li>
  <li>HBM: High Bandwidth Memory</li>
  <li>HBM2: High Bandwidth Memory generation 2</li>
  <li>HBM2e: Extended High Bandwidth Memory generation 2</li>
  <li>HC1: Taalas hardwired mask-ROM Llama inference processor</li>
  <li>HPC: High-Performance Computing</li>
  <li>HTML: HyperText Markup Language</li>
  <li>HTP: Qualcomm Hexagon Tensor Processor</li>
  <li>HTTP: Hypertext Transfer Protocol</li>
  <li>HVX: Qualcomm Hexagon Vector Extensions</li>
  <li>IEEE: Institute of Electrical and Electronics Engineers</li>
  <li>INA238: Texas Instruments precision digital power monitor</li>
  <li>IO: Input/Output</li>
  <li>IOKit: macOS kernel device driver framework</li>
  <li>IP: Internet Protocol</li>
  <li>IPC: Inter-Process Communication</li>
  <li>ISA: Instruction Set Architecture</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>KB: Kilobyte</li>
  <li>KLU: Clark Kent LU sparse direct circuit solver</li>
  <li>KV: Key-Value attention cache</li>
  <li>LAN: Local-Area Network</li>
  <li>LCC: Lagrange Coded Computing</li>
  <li>LIQB1: Liquid Language 64-byte Binary Wire Format version 1</li>
  <li>LLM: Large Language Model</li>
  <li>LP: Linear Programming</li>
  <li>LRAT: Linear Resolution Asymmetric Tautology proof format</li>
  <li>LUT: Lookup Table</li>
  <li>LUT4: Four-bit Lookup Table</li>
  <li>M3U: Apple M3 Ultra</li>
  <li>MAC: Multiply-Accumulate operation</li>
  <li>MB: Megabyte</li>
  <li>MCP: Model Context Protocol</li>
  <li>MDS: Maximum Distance Separable algebraic code</li>
  <li>MEEK: Heterogeneous core-level execution checker reported at DAC 2025</li>
  <li>MICRO: IEEE/ACM International Symposium on Microarchitecture</li>
  <li>MLX: Apple Silicon array and machine-learning framework</li>
  <li>MMIO: Memory-Mapped Input/Output</li>
  <li>MOESI: Modified-Owned-Exclusive-Shared-Invalid cache-coherence protocol</li>
  <li>MOSFET: Metal-Oxide-Semiconductor Field-Effect Transistor</li>
  <li>MOSIX: Multicomputer Operating System for UNIX</li>
  <li>MT: Multi-Thread</li>
  <li>NEON: Arm Advanced SIMD architecture extension</li>
  <li>NPU: Neural Processing Unit</li>
  <li>NUMA: Non-Uniform Memory Access</li>
  <li>NVIDIA: NVIDIA Corporation accelerated computing vendor</li>
  <li>OOM: Out-of-Memory abort condition</li>
  <li>OS: Operating System</li>
  <li>OSDI: USENIX Symposium on Operating Systems Design and Implementation</li>
  <li>OSS: Open-Source Software</li>
  <li>PASS: Pre-registered falsifier check passed</li>
  <li>PD: seL4 Protection Domain</li>
  <li>PID: Process Identifier</li>
  <li>PMIC: Power Management Integrated Circuit</li>
  <li>POSIX: Portable Operating System Interface</li>
  <li>QCM6490: Qualcomm Dragonwing industrial system-on-chip</li>
  <li>QF: Quantifier-Free</li>
  <li>QNN: Qualcomm Neural Network SDK</li>
  <li>QUIC: UDP-based multiplexed encrypted transport protocol</li>
  <li>RAID: Redundant Array of Independent Disks (generalized here to Computational RAID)</li>
  <li>RAIS: Redundant Array of Independent Servers (storage/server failover architecture)</li>
  <li>RAM: Random-Access Memory</li>
  <li>RAPL: Running Average Power Limit hardware energy counter</li>
  <li>RDMA: Remote Direct Memory Access</li>
  <li>RISC: Reduced Instruction Set Computer</li>
  <li>RMS: Root Mean Square</li>
  <li>ROM: Read-Only Memory</li>
  <li>RPC: Remote Procedure Call</li>
  <li>RRNS: Redundant Residue Number System</li>
  <li>RUP: Reverse Unit Propagation</li>
  <li>RV32G: 32-bit RISC-V general-purpose instruction set</li>
  <li>SAT: Boolean Satisfiability</li>
  <li>SC26: International Conference for High Performance Computing, Networking, Storage, and Analysis 2026</li>
  <li>SDC: Silent Data Corruption</li>
  <li>SGI: Silicon Graphics, Inc.</li>
  <li>SHA: Secure Hash Algorithm</li>
  <li>SHM: Shared Memory</li>
  <li>SIGBUS: POSIX bus-error protection fault signal</li>
  <li>SIGSEGV: POSIX segmentation-violation fault signal</li>
  <li>SIMD: Single Instruction Multiple Data</li>
  <li>SLA: Service-Level Agreement</li>
  <li>SLS: Single-Level Store</li>
  <li>SNN: Spiking Neural Network</li>
  <li>SNR: Signal-to-Noise Ratio</li>
  <li>SPEF: Standard Parasitic Exchange Format</li>
  <li>SPICE: Simulation Program with Integrated Circuit Emphasis</li>
  <li>SRAM: Static Random-Access Memory</li>
  <li>SSCC: IEEE Asian Solid-State Circuits Conference (A-SSCC)</li>
  <li>SSH: Secure Shell protocol</li>
  <li>SSI: Single System Image</li>
  <li>SWIM: Scalable Weakly-consistent Infection-style Process Group Membership Protocol</li>
  <li>TB: Terabyte</li>
  <li>TB4: Thunderbolt 4 interconnect</li>
  <li>TB5: Thunderbolt 5 (80/120 Gbps) interconnect</li>
  <li>TCP: Transmission Control Protocol</li>
  <li>TDP: Thermal Design Power</li>
  <li>TFLOPS: Tera Floating-Point Operations Per Second</li>
  <li>TI: Texas Instruments</li>
  <li>TOPS: Tera-Operations Per Second</li>
  <li>UC: University of California</li>
  <li>UCB: Universal Coding Basis</li>
  <li>UIUC: University of Illinois Urbana-Champaign</li>
  <li>ULP: Unit in the Last Place</li>
  <li>UMA: Unified Memory Architecture</li>
  <li>UN: United Nations</li>
  <li>UNIX: Bell Labs multi-user operating system lineage</li>
  <li>USB: Universal Serial Bus</li>
  <li>USB4: Universal Serial Bus Generation 4</li>
  <li>UTC: Coordinated Universal Time</li>
  <li>VFS: Virtual Filesystem</li>
  <li>VM: Virtual Machine</li>
  <li>WAI: World-Agent Interface</li>
  <li>WAI2: World-Agent Interface version 2</li>
  <li>WAIOS: Hardware-Invariant Operating Substrate</li>
  <li>WAN: Wide-Area Network</li>
  <li>WASI: WebAssembly System Interface</li>
  <li>WASM: WebAssembly</li>
  <li>WGSL: WebGPU Shading Language</li>
  <li>WLIQKV01: Disaggregated integer KV-cache wire frame magic</li>
  <li>WPP: World Population Prospects</li>
  <li>XNU: macOS hybrid kernel</li>
  <li>ZC1: Zero-Copy version-1 extent format</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Archival print editions: <a href="/pdfs/computational-raid-liquid-silicon.pdf">HTML-to-PDF</a> · <a href="/pdfs/latex/computational-raid-liquid-silicon.pdf">Typeset LaTeX PDF</a> (<a href="/pdfs/latex/computational-raid-liquid-silicon.tex">.tex</a>) · <a href="/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66">Guided Lab #25</a> · <a href="/replication/#ucb-v2-3-sensory-bci-computational-raid-h66">Replication Kit #27</a> · Executable <code>UCB v2.3.0 (@ 3514d91)</code> <code>#![no_std]</code> crate receipt: <a href="/data/computational-raid-conformance.json">/data/computational-raid-conformance.json</a> (<code>6,203 B</code>, <code>SHA-256 766253fe...</code>, <code>BLAKE3 b8664825...</code>) · Deterministic &amp; live cross-vendor receipts (<code>11 / 11</code> files, SHA-256 verified via <code>--verify-replay</code>): <a href="/data/liquid-raid/manifest.json">/data/liquid-raid/manifest.json</a> (<code>sha256: b2d976cf9ce3a85f...</code>) · Live 3-vendor digests: <a href="/data/liquid-raid/live-cross-vendor-digests.json">/data/liquid-raid/live-cross-vendor-digests.json</a>
</p>

> **Governing principle — Compute access is the product. A moat is not.** Across an estimated **`8.301 billion`** people in mid-2026 (`UN WPP 2024`), billions of capable laptops, desktops, workstations, and edge modules sit idle or locked behind single-vendor software silos while centralized datacenters ration frontier inference behind hardware supply bottlenecks and `2.5 kW`-per-server specialization. Open Interface Engineering builds **Computational RAID** so owned metal stays unconditionally with whoever owns it, deny-by-default capability sandboxes (`seL4` protection domains and `WASI` capsules) serve as the sole unit of scheduling rather than host root access, and fault-tolerant execution across rival chipmakers costs **`1.006×` to `1.503×`** single-run energy where algebraic verification or parity applies—rather than **`5.000×`** brute-force Byzantine replication.

---

## Abstract

Combining heterogeneous computers into a dependable, high-throughput pool has repeatedly failed at two opposite extremes: transparent Single System Image (`SSI`) kernels collapse when fine-grained page faults or systolic activations cross local-area interconnects `250×` to `14,124×` slower than on-package wires, while naive Byzantine fault tolerance (`BFT`) multiplies compute energy by `2f + 1` (`5.0×` at $f = 2$) and breaks entirely under `1–4 ULP` cross-vendor floating-point drift. Conversely, cryptographic outsourcing (`FHE` and `zkML`) inflates prover energy by **$10^3\times$ to $10^5\times$**, pricing everyday private computation out of reach.

This study formalizes and empirically validates **Computational RAID for Liquid Silicon**: a capability-sandboxed discipline mapping classical storage-array redundancy concepts (`RAID 0`, `RAID 1`, `RAID 5`, `RAID 6`, background `Scrub`, and `Hot Spare` failover) onto exact-integer computational morphisms ($H_{\text{proc}} = 0$). Replacing synthetic `TDP × utilization` approximations (`Phase 0` telemetry upgrade) and fixture strings (`"mill-core-step-canonical"`) with **live multi-vendor hardware execution (`Phase 1`)** across three physical silicon architectures—**`Apple M3 Ultra`** (`arm64` macOS, rootless `IOReport` via `macmon pipe`), **`AMD Ryzen AI Max+ 395`** (`x86_64` Linux, `RAPL` `energy_uj` + `amdgpu` hwmon), and **`Intel Core i9-13900H`** (`x86_64` Linux, `RAPL` `energy_uj`)—all five evaluated workloads (`W1` canonical `(3,4,5)` and sustained `8`-triple Pythagorean Givens butterflies, `W2` `512×512` `int8`/ternary `GEMM`, `W3` `4096`-scale tiled `GEMM`, and `W4` `64`-token autoregressive decode) emit **100% identical `SHA-256` and `BLAKE3` digests** across all three chipmakers while flipping energy winners by **`4.4×` to `6.0×`** across workload shapes. Across **`10,000` deterministic fault-injection trials per hypothesis (`H0` to `H4` plus Negative Control)**, escalating `Compare-3 -> 3-of-5` quorums (`H0`) cut `Always-5` energy by **`39.90%` homogeneous / `72.89%` joule-sorted** (`0 / 10,000` missed faults); Reed–Solomon `MDS` coded `GEMM` (`H1`) runs at **`0.301×` ($K=8, N=12$) and `0.400×` ($K=4, N=8$)** of `5`-way mirror energy (`0 / 10,000` missed Byzantine or erasure corruptions); post-commit secret-seed Freivalds checks (`H2`) catch **`10,000 / 10,000` (`100%`)** nullspace-forged matrices that fool fixed-vector Huang–Abraham `ABFT` (`100%` false accept) at **`1.0057×`** ($n = 4096$) single-run energy; capability-sized `LP` striping (`H3`) explains `mac-ssi`'s `40 -> 22 tok/s` `3`-node slowdown under loose capacity and saves **`45.02%` energy (`2.53×` faster makespan)** over equal-split under tight deadlines; single-chip `1.5×` shocks (`H4`) obey the exact $1 + 0.5/N$ pool bound (**`+10.00%` at $N = 5$** vs. `+50.0%` single-chip, `100%` digest invariance); and a `7`-step ordered policy compiler routes **`10,000 / 10,000`** branchy parser/commit kernels strictly to `parity_eligible = false`.

| Label | Epistemic and telemetry scope (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) |
| :--- | :--- |
| **Measured (Live Fleet)** | Reproducible Open Interface Engineering executions with cryptographic digests (`SHA-256` + `BLAKE3`). Hardware telemetry in this study belongs strictly to `reported_j` (`macOS` rootless `IOReport` via `macmon pipe` on `Apple M3 Ultra`; `Linux` `powercap` `intel-rapl:0/energy_uj` and `amdgpu` hwmon on `AMD Zen 5` and `Intel Core i9-13900H`), never summed or conflated with external DC shunt `measured_j` (`TI INA238` on `Jetson Thor`), `SPICE` model `est_j`, or `unmetered` software replays. |
| **Literature / Reported** | Peer-reviewed systems, fault-tolerance, or circuit measurements reported by external authors on their own testbeds (`uBFT`, `Chop Chop`, `Contagion`, `HeteroMosaic`, `ParaVerser`, `MEEK`, `CENTAUR`, `Occamy`). |
| **Company-reported** | Vendor-disclosed silicon specifications, pricing, or rack envelopes (`Apple`, `AMD` / `Taalas`, `Marvell` / `Penguin Solutions`), explicitly flagging unverified informal claims where primary disclosures omit them. |
| **Projection** | Analytical scaling bounds conditioned on stated parameters (such as `Apple M6` generational uplift or `UN WPP 2024` mid-2026 demographic denominators). |

---

## 1. Ownership, Capability Boundaries, and Forty Years of Single-System-Image Lessons

### 1.1 Why Compute Access Beats Artificial Moats—and How Private Data Changes the Cost Equation

Treating compute orchestration as a proprietary rent-extraction layer repeats the central mistake of cloud lock-in: users surrender custody of both their hardware and their private context to rent back batch endpoints. Under the Liquid Silicon architecture, **compute access is the product and a moat is not**:

1. **Owned metal remains under local owner sovereignty.** Participation in a household, lab, enterprise, or civic pool never transfers root credentials or ambient `POSIX` filesystem visibility. Every participant retains instantaneous unilateral revocation (`revoke_cdt_and_zeroize`).
2. **Deny-by-default capability sandboxes are the sole unit of scheduling.** Work arrives only as bounded `64`-byte `LIQB1` ([`/papers/liquid-language/`](/papers/liquid-language/)) or `WAIOS-SLS-ZC1` ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)) morphisms executing inside `seL4` protection domains (`perms = "r"` on input extents, zero ambient network sockets) or deterministic `wasm32-wasip1` capsules.
3. **Candid private-data thermodynamics (`10^3×–10^5×` cryptographic tax vs. `~1.01×` local verify-first).** When inputs are public or shared within an owner's trusted local fleet (such as a studio's Macs and Linux workstations), work shards freely across nodes via `MDS` parity or escalating quorums. When inputs contain sensitive personal, clinical, or `BCI` sensory state ([`/papers/sensory-channel-collapse-bci-intent/`](/papers/sensory-channel-collapse-bci-intent/)), outsourcing raw shards to untrusted third-party nodes leaks plaintext, whereas wrapping dense `GEMM` inside Fully Homomorphic Encryption (`FHE`) or zero-knowledge machine-learning proofs (`zkML`) inflates energy and latency by **$10^3\times$ to $10^5\times$** [1]. Computational RAID states this boundary plainly rather than hiding it: private workloads stay on owner-controlled metal (using public weights or public Mill Cores fetched via `CAS`) and rely on local `~1.01×` Freivalds scrubbing or trusted-enclave capability isolation rather than burning `10,000×` prover joules on untrusted peers.

### 1.2 Historical Audit: Nine Single-System-Image (`SSI`) and Pool Architectures (`1985–2026`)

Before designing a distributed compute pool, fifty years of operating-system history must be confronted honestly. Every system that tried to make separate computers pretend to share uniform nanosecond RAM over commodity wires hit the same physical wall; every system that endured respected explicit coupling boundaries:

| System & era | Architectural mechanism | Where it succeeded | Why it stalled or where its physical boundary lies |
| :--- | :--- | :--- | :--- |
| **`MOSIX`** (`1985–2018`) [2] | Kernel-level transparent UNIX/Linux process migration (`fork` + dynamic load balancing) | Coarse CPU-bound batch processes migrated cleanly across university clusters | Shared-memory threads, `mmap` regions, GPU contexts, and active `IPC` sockets pinned processes to their home node |
| **`Sprite`** (`UC Berkeley`, `1988`) [3] | Shared network filesystem + process eviction/migration onto idle desktop workstations | Harvested idle workstation cycles with fast remote file caching | Every remote system call forwarded back to a home workstation, creating coordinator bottlenecks under I/O-heavy loads |
| **`Amoeba`** (`1990`) [4] | Microkernel + cryptographic capability objects + shared rack processor pool | Clean capability security (`port + rights + random check field`) and fast `RPC` | Required abandoning `POSIX` applications; lacked zero-copy accelerator memory or algebraic fault coding |
| **`Plan 9`** (`Bell Labs`, `1990–1995`) [5] | Per-process namespaces mounting remote `CPU`, storage, and device servers over `9P` | Survived conceptually into Linux namespaces and `WASI` by keeping distribution explicit | Never attempted sub-kernel tensor sharding, GPU working-set planning, or Byzantine silicon verification |
| **`Kerrighed` / `OpenSSI`** (`2001–2010`) [6] | Full single-Linux-kernel illusion (`PID`s, `IPC`, software page-fault `DSM`) | Ran unmodified multi-process scripts as one virtual machine | Collapsed under deep Linux kernel patch churn and `4 KB` page-fault ping-pong (`false sharing`) across Ethernet |
| **`SGI Altix`** (`NUMAlink`, `2003–2011`) | Proprietary hardware cache-coherent `ccNUMA` fabric spanning hundreds of sockets | Sub-microsecond remote cache-line loads for `HPC` shared-memory codes | Extreme proprietary fabric cost and **zero fault containment**: a single unrecoverable `ECC` or kernel fault crashed the entire multi-rack `SSI` |
| **`HTCondor`** (`1988–present`) [7] | ClassAd capability matchmaking + whole-job checkpoint/migration over idle machines | `38`-year production longevity across national labs on coarse independent jobs | Schedules whole jobs (`minutes–hours`), not sub-second interactive inference or coded matrix tiles |
| **`BOINC`** (`2004–present`) [8] | Planetary volunteer pool using redundant multi-host replication (`Compare-2/3`) | Validated untrusted consumer hardware pooling across millions of hosts | Restricted to embarrassingly parallel tasks; IEEE-754 float discrepancies forced fuzzy ad-hoc validators (`homogeneous redundancy`) |
| **`mac-ssi`** (`OpenIE`, `2026`, `Measured`) | `ssi run` whole-process dispatch; `ssi serve` Metal working-set shard planner (`75%–93%` `RAM`); `ssi-memory` `SIGBUS` `MOESI` `DSM`; `g52` single-node Metal engine | `608 GB` `4`-Mac pool; `120B-Q3` at **`40 tok/s` (`1`-node `M3 Ultra`)** & `22 tok/s` (`3`-node); `MOESI` `DSM` hardware-verified at **`177 MB/s`**; `g52` `DSA` single-node kernel speed | Proved empirically that sharding a `66 GB` model that fits inside `1` node across `3` nodes loses **`45%` speed (`40 -> 22 tok/s`)**, and `177 MB/s` `TCP` `DSM` sits **`14,124×` below** `2.5 TB/s` `UltraFusion` |

The historical verdict is unambiguous: **`mac-ssi`'s `g52` single-node Metal engine and `ssi run` coarse placement succeed for the exact same physical reason `Plan 9`, `HTCondor`, and `BOINC` succeeded, while naive 3-node pipeline sharding of a 1-node-resident model loses speed for the exact reason `Kerrighed` page-fault `DSM` stalled.** Interconnect physics forbids treating a `10 GB/s` cable as `2,500 GB/s` silicon.

---

## 2. Computational RAID Matrix, Granularity Boundaries, and Freedom to Operate

### 2.1 Mapping Storage RAID onto Exact-Ring Computational Morphisms

Classical storage RAID (Patterson, Gibson, and Katz, 1988 [9]) replaced single expensive mainframe disks with arrays of commodity drives governed by explicit striping, mirroring, parity, and scrubbing rules. Generalizing RAID from passive byte blocks to active **computational morphisms** $y = F(x)$ requires one foundational prerequisite established in Liquid Silicon ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)): **exact integer/rational rings ($H_{\text{proc}} = 0$)** so that independent silicon vendors emit bit-identical outputs on identical inputs. Once $H_{\text{proc}} = 0$ holds, six distinct **Computational RAID** levels emerge (`Figure 1`):

| Computational RAID Level | Storage analog | Compute mechanism over $H_{\text{proc}} = 0$ morphisms | Byzantine / straggler tolerance | Nominal compute energy vs. `1×` single run | Eligible kernel class |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`RAID 0`** · *Capability `LP` Stripe* | Block striping | Partition independent tiles/batches $x_i$ via linear program $\min \sum x_i (e_{\text{comp},i} + e_{\text{move},i})$ s.t. $x_i / r_i \le D$ | $f = 0$ (deadline & memory-spill accelerator; pair with `Scrub` or `RAID 5`) | `1.00×` local; `1.05×` under tight $D$ (`45.0%` below equal-split) | Data-parallel tiles, batch prefill, or models exceeding single-host working set ($W_{\text{mem}} > M_1$) |
| **`RAID 1`** · *Escalating Quorum* | Disk mirroring | `Compare-3` across 3 distinct vendors; escalate to `3-of-5` (`resolve_bft_quorum_5`) only on digest mismatch | Heals $f = 2$ arbitrary/colluding Byzantine faults (`2f + 1 = 5` pool) | **`3.005×`** (`39.9%` homo / **`72.9%` hetero** cut vs. `5.0×` `Always-5`) | **Universal** across all deterministic kernels, including branchy parsers, `SAT`/`LRAT` gates, and `seL4` commits |
| **`RAID 5`** · *`MDS` Coded Parity* | Single/multi-parity stripes | Systematic Reed–Solomon / Cauchy `MDS` row-block coding $N = K + 2f$ over $\mathbb{F}_{2^{61}-1}$ [10, 11] + Berlekamp–Welch decode [12] | Heals $f$ unknown Byzantine corruptions **or** $2f$ straggler erasures in `0` retries | **`1.503×`** ($K=8,N=12$) to **`2.002×`** ($K=4,N=8$) at $f = 2$ | Linear and bilinear operators (`int8` / ternary `GEMM`, convolutions, `KV` projections; $\deg = 1$) |
| **`RAID 6`** · *Lagrange `LCC`* | Dual/generalized polynomial parity | `Lagrange Coded Computing` [13] evaluating degree-$\deg$ polynomial $F$ at $N \ge (K-1)\deg + S + 2A + 1$ points | Heals $A$ Byzantine adversaries **and** $S$ stragglers simultaneously | **`2.750×`** at $K=4, \deg=2, A=2, S=0$ ($N = 11$) | Bounded-degree polynomial kernels ($\deg = 2$ quadratic norm / bilinear forms; switches to `RAID 1` at $\deg \ge 3$) |
| **`Scrub`** · *Secret-Seed Freivalds* | Background media scrub | Single worker computes $C = AB$; verifier checks $A(Br^{(t)}) \equiv Cr^{(t)} \pmod{2^{61}-1}$ for $2f+1$ post-commit secret seeds [14] | Catches **any** forged matrix with probability $1 - (2^{61}-1)^{-(2f+1)}$, escalating on failure | **`1.0057×`** ($n = 4096$) to **`1.031×`** ($n = 512$) at $p_{\text{fault}} = 10^{-3}$ | Asymmetric compute-heavy verification-cheap tasks (`GEMM`, `SAT`->`LRAT`, synthesis->`CEGIS` witness check) |
| **`Hot Spare`** · *`CAS` Replay & Shield* | Standby spare drive rebuild | Content-addressed `BLAKE3` `WAIOS-SLS-ZC1` extents (`2.92 ns` bind) + $1 + (\alpha - 1)/N$ heterogeneous pool substitution | Instantaneous state-free failover across `ARM64` and `x86_64` nodes | `0` standby compute; `1 + 0.5/N` fleet variance shield | Stateless/checkpointed Mill Cores, solidified `SLS` skills, and disaggregated `WLIQKV01` caches |

![Figure 1: Computational RAID Taxonomy, Energy Multipliers, and Four-Level Execution Granularity](/figures/computational-raid/raid-compute-taxonomy-and-granularity.svg)

### 2.2 Four-Level Coupling Granularity Principle (`Instruction / Kernel / Function / Program`)

Whether a Computational RAID primitive wins or regresses is governed by the ratio of arithmetic work to interconnect transfer across four physical granularities:

1. **Level 1 — Instruction / Cache-Line / Page-Fault `DSM` (`< 1 ns` compute vs. `10–200 µs` wire fault):** An `Apple M3 Ultra` moves data across its on-package `UltraFusion` interposer at **`2,500 GB/s`** (`2.5 TB/s`). A direct `Thunderbolt 5` (`TB5`) cable delivers `80 Gbps` (**`10 GB/s` each way**—a **`250×` bandwidth cliff**), `USB4` (`30 Gbps`) delivers **`3.75 GB/s`** (`667×` cliff), and `mac-ssi`'s `SIGBUS` `MOESI` page-fault `DSM` over `IP`/`TCP` achieves **`177 MB/s`** (**`14,124×` below `UltraFusion`**). Consequently, instruction-level fault tolerance belongs strictly on-die via `6`-channel `RRNS` moduli $\{241, 247, 251, 253, 255, 256\}$ ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)), never over network sockets.
2. **Level 2 — Coarse Operator Kernel (`n >= 4096` `GEMM` Tile or Capacity-Spill Layer):** An $n \times n$ `GEMM` performs $2n^3$ operations over $3n^2$ bytes ($O(n)$ arithmetic intensity). Sharding across `TB5` or `USB4` loses speed and energy whenever the model already fits inside one host's GPU working set (`mac-ssi` `120B-Q3` `40 -> 22 tok/s`), but wins decisively when either **memory capacity spills** ($W_{\text{mem}} > M_1$, such as `400B–600B` models across `608 GB`) or a **tight latency deadline** ($D < W / r_1$) requires parallel tile throughput paired with `Scrub` (`Freivalds`) or `RAID 5` (`MDS` parity).
3. **Level 3 — Capability Function / Skill Morphism (`LIQB1` / `WAIOS-SLS-ZC1` Sandbox):** Self-contained morphisms (`64 B` to `256 KB` inputs, `32 B` `BLAKE3` receipts) executing inside `seL4` protection domains or `WASI` capsules represent the **primary sweet spot** for `RAID 1` escalating quorums, $K = 4$ speculative continuations, and `Hot Spare` cross-ISA replay.
4. **Level 4 — Whole Program / Batch Workunit (`ssi run`, `HTCondor`, `BOINC`):** Zero mid-execution network barriers; whole-job placement onto the lowest-energy idle host incurs near-zero interconnect overhead.

### 2.3 Freedom-to-Operate (`FTO`) Boundary: Storage/Server `RAIS` vs. Algebraic Coded Compute

Clear technical and legal demarcation separates storage/appliance server redundancy from algebraic Computational RAID:

- **Storage and virtual-server appliance redundancy (`RAIS`):** Granted patent `US 12,710,880 B2` and continuation `US 2026/0377069 A1` assigned to *Deeply Human Inc.* ("Redundant Array of Independent Servers") address distributing and reconstructing **stored data blocks, virtual-server state volumes, and storage-controller parity stripes** across network-attached server appliances as a hardware/storage failover substitute for disk-level RAID.
- **Algebraic Computational RAID on exact-ring morphisms:** None of the primitives in this study stripe passive disk volumes or virtual-machine block images. Instead, Computational RAID rests directly on **decades-old public-domain mathematical computer science**: randomized polynomial-identity matrix verification (`Freivalds`, `1979` [14]), finite-field polynomial interpolation and error-locator decoding (`Reed & Solomon`, `1960` [10]; `Berlekamp & Welch`, `1986` [12]), matrix checksum `ABFT` (`Huang & Abraham`, `1984` [15]), MDS coded distributed linear algebra (`Lee et al.`, `2018` [11]), `Lagrange Coded Computing` (`Yu et al.`, `2019` [13]), and formally verified capability microkernels (`seL4`, `Klein et al.`, `2009` [16]). Operating over stateless capability-bounded morphisms with `BLAKE3` receipt verification and Landauer energy scheduling occupies an orthogonal, prior-art-grounded mathematical domain.

---

## 3. Thermodynamic Selection Rule, Crossover Inequalities, and the 7-Step Policy Compiler

### 3.1 Landauer Multiple Objective (`Equations 1–2`) and Three Exact Crossover Inequalities

To rank fault-tolerance schemes without arbitrary heuristics, every candidate scheme $s$ that satisfies the target fault/straggler contract $(f, S)$ and confidentiality boundary $\mathcal{C}$ is priced by its dimensionless **Landauer Multiple** $\Lambda_s$ relative to the `CODATA 2022` room-temperature (`300 K`) thermodynamic bit-commitment floor ($k_B T_{\text{amb}} \ln 2 = 2.870979\text{ zJ/bit}$) [17]:

$$
\Lambda_s = \frac{E_s}{B \cdot k_B T_{\text{amb}} \ln 2} \tag{1}
$$

where $B$ denotes the number of useful output bits committed to the caller and $E_s$ is the total expected energy of scheme $s$ within a single homogeneous telemetry class (`measured_j`, `reported_j`, or `est_j`). Among valid schemes $\mathcal{S}_{\text{valid}}(f, S, \mathcal{C})$ meeting residual undetected-fault ceiling $\varepsilon_{\text{accept}}$ and latency deadline $D$, the optimal scheme $s^*$ solves:

$$
s^* = \arg\min_{s \in \mathcal{S}_{\text{valid}}(f, S, \mathcal{C})} \Lambda_s \quad \text{subject to} \quad P_{\text{undetected}}(s) \le \varepsilon_{\text{accept}}, \quad T_{\text{makespan}}(s) \le D \tag{2}
$$

Evaluating Equation `(2)` yields **three closed-form crossover inequalities** (`/data/liquid-raid/policy-compiler-and-landauer.json`):

1. **Inequality 1 — Verify-First (`Scrub`) dominates Coded Parity (`RAID 5`) whenever cheap asymmetric verification exists:**
   $$E_{\text{single}} + (2f + 1)E_{\text{verify}} + p_{\text{fault}} E_{\text{recover}} < \frac{K + 2f}{K} E_{\text{single}} + E_{\text{encode}} + p_{\text{fault}} E_{\text{decode}}$$
   For $n \times n$ `GEMM` at $n = 4096$, $f = 2$, and $p_{\text{fault}} = 10^{-3}$, $(2f+1) = 5$ Freivalds checks cost $\frac{15}{4096} E_{\text{single}} = 0.00366 E_{\text{single}}$ plus $0.002 E_{\text{single}}$ expected recovery = **`1.0057×`**, beating $K = 8, N = 12$ `MDS` (`1.503×`) by **`33.1%`** and static `5`-way mirroring (`5.000×`) by **`79.89%`**.
2. **Inequality 2 — Coded Parity (`RAID 5` / `RAID 6` `LCC`) dominates Escalating Mirror (`RAID 1`) when verification requires re-evaluation and polynomial degree $\deg$ is small:**
   $$\frac{(K - 1)\deg + S + 2f + 1}{K} E_{\text{single}} + E_{\text{codec}} < \Bigl(3 + 2\bigl(1 - (1 - p_{\text{fault}})^3\bigr)\Bigr) E_{\text{single}}$$
   When no sub-cubic verifier exists (for example, matrix-vector streams or multi-layer polynomial blocks where output check equals full evaluation), linear `MDS` ($\deg = 1, S = 0, f = 2 \implies (K+4)/K = 1.50\times\text{–}2.00\times$) and quadratic `LCC` ($\deg = 2, K = 4, f = 2 \implies 11/4 = 2.75\times$) beat `Compare-3 -> 5` (`3.005×`), whereas cubic or higher polynomials ($\deg \ge 3 \implies 14/4 = 3.50\times > 3.005\times$) and non-polynomial branches cross over to **`RAID 1` Escalating Mirror**.
3. **Inequality 3 — Capability `LP` Striping (`RAID 0`) activates solely on capacity spill or tight deadlines:**
   $$\text{Stripe to node } i > 1 \iff \bigl(W_{\text{mem}} > M_1\bigr) \;\lor\; \left(\frac{W}{r_1} > D\right), \quad x^* = \arg\min_{x \ge 0} \sum_{i=1}^{m} x_i (e_{\text{comp},i} + e_{\text{move},i}) \;\;\text{s.t.}\;\; \frac{x_i}{r_i} \le D,\; \sum_{i=1}^{m} x_i = W$$
   Because $\sum_i (x_i / W)(e_{\text{comp},i} + e_{\text{move},i}) \ge \min_i e_{\text{comp},i}$, striping across remote links with $e_{\text{move},i} > 0$ **never** lowers unconstrained energy when node $1$ already holds the lowest $e_{\text{comp},1}$ and meets deadline $D$.

### 3.2 Seven-Step Ordered Policy Compiler (`Contract -> Energy -> Latency -> Supply`)

The runtime compiles every `.liq` or `WAIOS-SLS-ZC1` kernel descriptor through a deterministic `7`-step lexicographic pipeline enforcing strict priority order (**`1. Contract & Capabilities -> 2. Energy -> 3. Latency -> 4. Supply`**):

1. **Step 1 (`Contract / Capability Gate`):** Verify explicit `seL4` `CapDL` or `WASI` resource bounds; refuse ambient `POSIX` authority immediately (`admitted = false`).
2. **Step 2 (`Exact-Ring Determinism Gate`):** Check $H_{\text{proc}} = 0$. Floating-point kernels with `ULP` associativity drift cannot use exact cross-vendor hash voting and are pinned to single-architecture execution or interval bounds ([`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)).
3. **Step 3 (`Confidentiality Gate`):** If inputs carry private/sensitive tags, forbid untrusted external sharding; select local owned-metal `Scrub` (`~1.01×`) unless an explicit `FHE`/`zkML` budget ($10^3\text{–}10^5\times$) is authorized.
4. **Step 4 (`Algebraic Linearity & Parity-Eligibility Gate`):** Inspect AST branch entropy and polynomial degree. Any data-dependent branch (`if`, clamp, lookup-table control flow, tokenizer merge, `SAT`/`LRAT` step) forces **`parity_eligible = false`**, excluding `RAID 5` and `RAID 6` unconditionally.
5. **Step 5 (`Landauer Energy Minimization`):** Among all schemes surviving Steps 1–4, pick $s^*$ minimizing $\Lambda_s$ (`Scrub` $<$ `MDS` $<$ `deg-2 LCC` $<$ `Escalating Compare-3->5` $<$ `Static Always-5`).
6. **Step 6 (`Deadline LP Striping`):** Solve Inequality 3 (`solve_capability_lp`), waking remote nodes strictly in ascending order of $e_{\text{comp},i} + e_{\text{move},i}$ only until $D$ and $M_i$ close.
7. **Step 7 (`Multi-Vendor Supply & Hot-Spare Diversity`):** Assign distinct silicon vendors (`Apple`, `AMD`, `Intel`, `NVIDIA`, `Qualcomm`) to independent quorum slots so no correlated microarchitectural erratum or single-chip supply shock compromises the pool.

---

## 4. Live Three-Vendor Hardware Execution (`Phase 0` Telemetry & `Phase 1` Digests)

### 4.1 Replacing `TDP × Utilization` (`Phase 0`) and Fixture Strings (`Phase 1`) on Live Fleet Metal

Prior preliminary cluster estimates often approximated energy via `TDP × utilization` and tested standalone `#![no_std]` quorum combinators in `ucb-silicon` on deterministic fixture strings (`"mill-core-step-canonical"`). To close both gaps simultaneously:

- **`Phase 0` (Rootless Hardware Counter Telemetry):** On `macOS arm64`, our harness streams `100 ms` `IOReport` hardware energy telemetry rootlessly via `macmon pipe` (`chip_power`, `cpu_power`, `gpu_power`, `sys_power` -> `reported_j`). On `Linux x86_64`, it reads exact hardware package microjoule counters before and after kernel execution from `/sys/class/powercap/intel-rapl:0/energy_uj` alongside `25 ms` `/sys/class/hwmon/*/power1_average` `amdgpu` telemetry (`reported_j`), cleaning up all temporary compilation artifacts in `/tmp` upon exit.
- **`Phase 1` (Live Three-Vendor `W1`–`W4` Execution & Quorum):** On `2026-12-03 UTC`, identical C11 integer kernels (`-O3`, native `ARM64 NEON` on `Apple clang 21.0.0` vs. `x86_64 AVX2` on `Ubuntu clang 21.1.8`) executed live over `SSH` across three physical machines from three rival silicon vendors (`/data/liquid-raid/live-cross-vendor-digests.json`):
  1. **Vendor 1 (`Apple`):** `Davids-Mac-Studio-M3-Ultra-256GB.local` (`Darwin 27.2.0 arm64`, **`Apple M3 Ultra`**, `256 GiB` `UMA`).
  2. **Vendor 2 (`AMD`):** `framework-128gb-0001` (`Linux 7.0.0-44-generic x86_64`, **`AMD Ryzen AI Max+ 395 w/ Radeon 8060S`**, `128 GiB`).
  3. **Vendor 3 (`Intel`):** `djc-asus-rog` (`Linux 7.0.0-43-generic x86_64`, **`13th Gen Intel Core i9-13900H`**).

| Live Workload (`Phase 1`) | `Apple M3 Ultra` (`arm64` `IOReport` `reported_j`) | `AMD Ryzen AI Max+ 395` (`x86_64` `RAPL` `reported_j`) | `Intel Core i9-13900H` (`x86_64` `RAPL` `reported_j`) | Live 3-Vendor Identical `BLAKE3` & `SHA-256` (`0`-Bit Drift) |
| :--- | :--- | :--- | :--- | :--- |
| **`W1` Canonical `(3,4,5)` Butterfly** (`dim = 4096`, `12` layers, `32 KB`) | **`0.027 ms`** (`0.0028 J` `reported_j`) | `0.095 ms` (`0.0888 J` `reported_j`) | `0.075 ms` (`0.1182 J` `reported_j`) | `BLAKE3`: `bd46d6925ab260c7...` · `SHA-256`: `e9a284015ea76a99...` (**3/3 + Python Exact**) |
| **`W1` Sustained `8`-Triple Butterfly** (`dim = 4096`, `25,000` chained passes) | **`906.69 ms`** (**`99.31 J`**, `3.97 mJ/pass`) | `5,737.56 ms` (`331.15 J`, `13.25 mJ/pass`) | `5,509.07 ms` (`307.61 J`, `12.30 mJ/pass`) | `BLAKE3`: `8211a656f4e2e71d...` · `SHA-256`: `572ddcff86c5ac60...` (**3/3 Exact**) |
| **`W2` `Int8 × Ternary GEMM`** (`n = 512`, `160` passes, `1.05 MB`) | **`360.31 ms`** (**`37.65 J`**, **`0.235 J/GEMM`**) | `2,822.83 ms` (`224.79 J`, `1.405 J/GEMM`) | `3,092.31 ms` (`105.98 J`, `0.662 J/GEMM`) | `BLAKE3`: `b65079d3e187634f...` · `SHA-256`: `97727dd81e7eefdd...` (**3/3 Exact**) |
| **`W3` Tiled `Int8 × Ternary GEMM`** (`512 × 4096 × 4096` tile, `2` passes, `8.39 MB`) | **`391.41 ms`** (**`37.33 J`**, **`18.66 J/tile`**) | `2,129.22 ms` (`130.59 J`, `65.30 J/tile`) | `2,478.74 ms` (`109.73 J`, `54.86 J/tile`) | `BLAKE3`: `b607557df922a974...` · `SHA-256`: `f15262d9b22491bf...` (**3/3 Exact**) |
| **`W4` `64`-Token Mill-Core Decode** (`d = 512`, `vocab = 4096`, `120` streams = `7,680` tok) | `8,981.39 ms` (`922.39 J`, `120.1 mJ/tok`) | `5,761.30 ms` (`363.51 J`, `47.3 mJ/tok`) | **`5,167.70 ms`** (**`209.30 J`**, **`27.3 mJ/tok`**) | `BLAKE3`: `18db1da15ca03b7f...` · `SHA-256`: `de87a83f8651ec3a...` (**3/3 Exact**, tokens `[8,7,7,0,0,9,8,12...]`) |

Two empirical results stand out immediately (`Figure 2`):

1. **Real 3-vendor `3-of-4` ($f = 1$) and `3-of-5` ($f = 2$) quorum closure (`10,000 / 10,000` trials):** Because `Apple`, `AMD`, and `Intel` independently produce identical `256`-bit digests across all five workloads (and `W1` matches an independent pure-Python reference lane-for-lane: `[497, 2661, -3975, 12552, -44752, -1273, -17272, 71496]`), feeding those three live physical vendor digests directly into `resolve_bft_quorum_4` (`3` live vendors + `1` Byzantine fault) and `resolve_bft_quorum_5` (`3` live vendors + `2` simultaneous colluding or independent Byzantine faults) heals **`10,000 / 10,000` (`100.0%`)** random slot permutations while refusing `100%` of `2-of-4` splits and `2-of-5` three-fault breaches.
2. **Live proof that Peak `TOPS` fails across workload shapes:** `Apple M3 Ultra` dominates SIMD-vectorizable `GEMM` and `4096`-wide butterfly workloads (`W1`–`W3`) by **`5.4×` to `7.8×` wall speed** and **`3.3×` to `6.0×` lower `reported_j`** (`0.235 J` vs. `1.405 J` on `W2`). Yet on `W4`—a strictly single-core serial autoregressive loop bottlenecked by `64`-bit truncating integer division—high-boost `x86_64` cores (`Intel Core i9-13900H` at **`209.30 J`** and `AMD Ryzen AI Max+ 395` at **`363.51 J`**) beat `M3 Ultra` (`922.39 J`, where keeping a `32`-core `256 GB` `UMA` package awake for one scalar thread burns `~102.7 W` chip power) by **`4.41×` and `2.54×` lower `reported_j`**. Only live workload-indexed `reported_j` / `measured_j` tables—never Peak `TOPS`—route both `W3` and `W4` to their true energy minimum.

![Figure 2: Live Three-Vendor Hardware Bit-Identity Receipts and H0–H4 Fault-Injection Benchmarks](/figures/computational-raid/live-cross-vendor-quorum-and-falsifiers.svg)

---

## 5. Falsifiable Evaluation: `H0`–`H4` and Negative Control (`10,000` Trials Each)

Every hypothesis in `scripts/liquid-raid/run_computational_raid_experiments.py` (`master_seed = 20261203`, `10,000` trials per scheme, deterministic replay verified via `--verify-replay`) tests a concrete quantitative gate:

### 5.1 `H0` Escalating Mirror (`Compare-3 -> Escalate-5` vs. `Always-5`)

Under an $f = 2$ Byzantine threat model across a `5`-vendor pool, running only `2` replicas initially is unsafe against collusion because two colluding Byzantine nodes could agree on a forged digest. Running **`3` independent vendor nodes (`Compare-3`)** closes that loophole by pigeonhole arithmetic: if at most $f = 2$ nodes in the `5`-node pool are faulty, any `3` unanimous nodes contain at least $3 - 2 = 1$ honest node, making `3`-way unanimous agreement exact without false acceptance. Only when Stage 1 observes disagreement does the coordinator wake nodes `4` and `5` to execute `resolve_bft_quorum_5` (`/data/liquid-raid/h0-escalating-mirror.json`):

- **Nominal `SDC` ($p_{\text{fault}} = 10^{-3}$):** Escalates on `26 / 10,000` trials (`3.0052×` vs. `5.000×` homogeneous energy = **`39.90%` reduction**, surpassing the `>= 35%` gate; and **`72.89%` `reported_j` reduction** [`1.196 J` vs. `4.413 J`] when ordering the `3` lowest-joule fleet hosts first), with **`0 / 10,000` undetected faults**.
- **Hostile `5%` colluding `f = 2` Byzantine attacks + $10^{-2}$ random faults:** Escalates on `765 / 10,000` trials, still saving **`36.94%` homogeneous** and **`67.49%` heterogeneous** energy with **`0 / 10,000` undetected faults**. (In $f = 1$ non-colluding pools, `Compare-2 -> Escalate-3` uses `2.0022` replicas = **`49.95%` below `4`-way `BFT`** and `33.26%` below `Always-3`.)

### 5.2 `H1` Coded Parity (`MDS` Coded Integer/Ternary `GEMM` over $\mathbb{F}_{2^{61}-1}$)

Partitioning `int8` activations $A$ into $K$ row-blocks and evaluating polynomial shards $\tilde{A}_s = \sum_{m=0}^{K-1} A_m x_s^m \pmod{2^{61}-1}$ across $N = K + 2f$ workers ($f = 2$) enables every worker to compute `1 / K` of a `GEMM`. Upon return, a fresh random column projection $r \in \mathbb{F}_{2^{61}-1}^{n}$ collapses matrix syndromes into a 1D Reed–Solomon codeword solved via Berlekamp–Welch error localization (`berlekamp_welch_locate_2_errors`) followed by exact Lagrange interpolation (`/data/liquid-raid/h1-coded-matmul-mds.json`):

- **`K = 4, N = 8` ($f = 2$ Byzantine or $2f = 4$ stragglers):** Costs **`2.0020×`** single-`GEMM` ops = **`0.4004×` of `5`-way mirror energy** (`59.96%` savings, `<= 0.5×` gate passed), recovering exact signed integers on **`10,000 / 10,000`** unknown-location Byzantine and `4`-shard erasure trials (`0` undetected corruptions).
- **`K = 8, N = 12` ($f = 2$ Byzantine or $2f = 4$ stragglers):** Costs **`1.5029×`** single-`GEMM` ops = **`0.3006×` of `5`-way mirror energy** (`69.94%` savings), again achieving **`10,000 / 10,000`** bit-exact recoveries (`0` undetected corruptions).

### 5.3 `H2` Verify-First (`Secret-Seed Freivalds` vs. Forged `Huang–Abraham ABFT`)

Classical Huang–Abraham `ABFT` [15] checks row and column sums using a **fixed, publicly known weight vector** $\mathbf{1} = (1, \dots, 1)^T$. Across `10,000` adversarial trials (`/data/liquid-raid/h2-freivalds-verify-first.json`), an attacker injects balanced $2 \times 2$ checkerboard perturbations ($\Delta_{i_1,j_1} = +\delta, \Delta_{i_1,j_2} = -\delta, \Delta_{i_2,j_1} = -\delta, \Delta_{i_2,j_2} = +\delta$) lying inside both the right and left nullspaces of $\mathbf{1}$:

- **Fixed-vector Huang–Abraham `ABFT`:** Suffers **`10,000 / 10,000` (`100.0%`) false accepts**—every single corrupted matrix passes both row-sum and column-sum invariants silently.
- **Post-commit secret-seed Freivalds ($2f + 1 = 5$ checks $\pmod{2^{61}-1}$):** Because $r^{(1)}, \dots, r^{(5)}$ are drawn from a CSPRNG *after* the worker commits $C'$, the adversary has soundness probability at most $(2^{61}-1)^{-5} = 1.53 \times 10^{-92}$. Secret-seed Freivalds catches **`10,000 / 10,000` (`100.0%`)** forged matrices (`0` false accepts) at **`1.0057×`** single-run energy for $n = 4096$ (`18.768 J` vs. `18.663 J` on `M3 Ultra`, **`79.89%` below `Always-5`**) and **`1.0313×`** at $n = 512$ (`<< 1.2×` gate).

### 5.4 `H3` Capability-Sized `LP` Striping vs. Equal-Split and `mac-ssi` Grounding

Solving the capability `LP` across measured fleet `W3` rates (`Apple M3 Ultra` local `UltraFusion` host at `5.110 tiles/s`, `18.663 J/tile`; `Apple M5 Max` over `10 GB/s` `TB5` at `3.450 tiles/s`, `21.820 J/tile` including `0.42 J` `TB5` move energy; `AMD Ryzen AI Max+ 395` over `30 Gbps` `USB4` at `0.939 tiles/s`, `66.247 J/tile` including `0.95 J` move energy; `/data/liquid-raid/h3-lp-capability-striping.json`) demonstrates both halves of Inequality 3:

1. **Loose deadline ($W = 100$ tiles, $D = 25.0\text{ s} \ge 19.57\text{ s}$):** The `LP` assigns **`100.0%` to `M3 Ultra` and `0.0%` to remote nodes** (`1,866.3 J`), quantitatively explaining why `mac-ssi` `ssi serve` dropped from **`40 tok/s` (`1`-node `M3 Ultra`)** to **`22 tok/s` (`3`-node `ggml-rpc`)** when `Super-120B-Q3` (`~66 GB`) already fit inside one `256 GB` Studio's `~238 GB` Metal working set.
2. **Tight deadline ($W = 100$ tiles, $D = 14.0\text{ s} < 19.57\text{ s}$):** Single-node execution cannot meet $D$. Naive `Equal-Split` (`33.33` tiles each) stalls behind the slowest node (`35.49 s` makespan = **`2.818 tiles/s`**, missing the `14.0 s` `SLA`!) while burning `3,557.7 J`. Capability `LP` assigns `71.54` tiles to `M3 Ultra`, `28.46` tiles to `M5 Max` (`TB5`), and `0.0` to the `USB4` node—meeting $D = 14.0\text{ s}$ exactly (**`7.143 tiles/s` = `2.535×` faster than equal-split min-bound**) at **`1,956.1 J` (`45.02%` energy reduction**, and **`44.83%` mean savings** across `10,000` randomized tight deadlines, well above the `> 15%` gate).

### 5.5 `H4` `1.5×` Single-Chip Swap Shield and `10,000`-Trial Branchy Negative Control

- **`H4` (`1 + 0.5/N` Fleet Perturbation Shield, `/data/liquid-raid/h4-chip-swap-shield.json`):** Subjecting `1` node to a `1.5×` generational speedup or `1/1.5×` (`0.667×`) throttle/supply substitution swings a single-chip architecture ($N = 1$) by **`+50.00%` / `-33.33%`** (`>= 30%` swing). Across an $N$-node capability-striped Liquid RAID pool, fleet capacity obeys $1 + (\alpha - 1)/N$: **`+16.67%` / `-11.11%` at $N = 3$** and **`+10.00%` / `-6.67%` at $N = 5$**, with **`10,000 / 10,000` (`100.0%`) golden `BLAKE3` digest invariance**. Even `Apple M6`'s projected `~10%–12%` `1T` and `~21%–27%` `MT` uplift over `M5` shifts a `5`-node pool by just `+4.2%–5.4%`, neutralizing single-vendor upgrade ransom.
- **Negative Control (`Branchy Kernel Parity Exclusion`):** Testing `10,000` non-linear branchy kernels (`json_wai2_strict_parser`, `sel4_capdl_commit_gate`, `bpe_branch_tokenizer`, `rup_lrat_clause_checker`, `conditional_cinder_rollback`), Step 4 of the policy compiler sets **`parity_eligible = false` on `10,000 / 10,000` (`100.0%`)** (`0` misroutes), whereas forcing linear parity $g(x_1 + x_2) \stackrel{?}{=} g(x_1) + g(x_2)$ onto piecewise-branching operators fails **`10,000 / 10,000` (`100.0%`)** algebraic checks.
- **Clean-Room Specification Differential Check & Bursty Telemetry Aliasing Probe:** Extending Section 5 with two structural falsification probes confirms both what runtime voting catches and what it cannot: (1) an independent Clean-Room Python/C89 reference oracle (`2,000 / 2,000` `Freivalds` + `K=4,N=8` `LCC` matches) paired with injected specification-level bugs from Knight & Leveson [28] (`3,000` trials) proves runtime `N=3` voting misses **`3,000 / 3,000` (`100%`)** shared-spec common-mode bugs (e.g., off-by-one boundaries or silent `i32` clamps), whereas `Spec ⊥ Impl` differential verification catches **`3,000 / 3,000` (`100%`)** ([`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json)); and (2) simulating a bursty `2 ms` `120 W` / `18 ms` `15 W` compute square wave (`255.0 J` true energy) proves `10–50 Hz` polling (`nvidia-smi`-style, Yang, Adamek & Armour [29]; `MLPerf Power` [30]; `Hawkeye` [31]; `Gupta et al.` [32]; `Schöne et al.` [33]) suffers up to **`370.59%` aliasing error**, whereas integral `reported_j` accumulators stay within **`0.0016%`** and `10 kHz` hardware shunts within **`0.0%`** ([`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json)).

![Figure 3: Landauer Multiple Scheme Selection, 7-Step Ordered Policy Compiler, and Post-TOPS Procurement Rubric](/figures/computational-raid/landauer-policy-compiler-and-procurement.svg)

---

## 6. Post-TOPS Hardware Procurement Rubric and 2026 Frontier Landscape

### 6.1 Replacing Peak `TOPS` with a Five-Axis Procurement Rubric

Peak `TOPS` omits memory residency, interconnect cliffs, verification cost, and idle package power. Computational RAID replaces Peak `TOPS` with five measurable procurement coordinates (`Figure 3`):

1. **Verified Joules per Task ($J_{\text{verified}}$ by Workload Class):** Measure `measured_j` or `reported_j` inclusive of Freivalds/MDS/quorum verification on both dense tiles (`W3`) and serial control (`W4`).
2. **Usable Accelerator Working-Set Dollars (`$ / Working-Set GB`):** As `mac-ssi`'s `plan_shards` proved in hardware, macOS Metal caps usable GPU buffer working sets at `75%–93%` of physical `RAM` minus `KV` and scratch headroom. Procurement must price **usable non-`OOM` working-set gigabytes**, never raw sticker `RAM`—and enforce exact arithmetic: an **`Apple M5 Ultra` Mac Studio with `512 GB` (`$22,299`, `Company-reported`)** matches the raw memory of **`8` `64 GB` `M5 Pro` Mac minis (`8 × 64 GB = 512 GB`; whereas `5 × 64 GB = 320 GB`, not `512 GB`)**, while avoiding `7` external `TB5` `250×` bandwidth cliffs whenever a `350B–450B` model fits inside one `512 GB` `UltraFusion` package!
3. **Package-to-Fabric Bandwidth Ratio & Move Energy ($B_{\text{pkg}} / B_{\text{link}}, e_{\text{move}}$):** Contrast `2.5 TB/s` on-package `UltraFusion` against `10 GB/s` direct `TB5` (`hop_limit = 1` for `RDMA`, zero hubs) and rack-scale optical memory pools such as the **`SC26` `Marvell` / `Penguin Solutions` `16 TB` photonic `CXL` memory pool** (`Company-reported`).
4. **Rootless Telemetry & Exact-Ring Integer Throughput:** Require accessible `IOReport`, `RAPL`, or `INA238` rails alongside fast `int8`/`int32`/`int64` pipelines free of float `FMA` non-associativity.
5. **Cross-Vendor Fault Independence (`>= 3` Distinct Silicon Makers):** Never populate all slots of a `RAID 1` or `RAID 5` quorum from a single foundry, microarchitecture, or compiler backend.

### 6.2 Situating Computational RAID Against 2024–2026 Research and Silicon Milestones

| 2024–2026 Benchmark / System | Primary metric & disclosure class | Structural relationship to Computational RAID |
| :--- | :--- | :--- |
| **`Taalas HC1` (`AMD` `$2.9B` acquisition, Nov 17, 2026)** [18] | `53B` transistors, `815 mm²` reticle, mask-`ROM` `3/6-bit` weights, `2.5 kW/server` (`Company-reported`; informal `200 W/chip` figures remain **unverified**) | Proves the physical limit of zero-fetch specialization (`~17,000 tok/s`), but sacrifices **all fluidity** (any weight edit requires new wafer masks); Liquid Mill Cores + `RAID` capture runtime specialization on general-purpose owned silicon |
| **`HeteroMosaic`** (`UIUC-ChenLab`, `MICRO 2026`) [19] | Architectural upper-bound modeling of heterogeneous accelerator mosaics (`Literature / Reported`) | Establishes theoretical heterogeneous scheduling ceilings in simulation; Computational RAID adds live physical `H_proc = 0` cross-vendor digests, `TB5`/`USB4` move penalties, and Byzantine recovery |
| **`EPFL uBFT`** (`ASPLOS 2023`) [20] & **`Chop Chop`** (`OSDI 2024`) [21] | `uBFT`: **`~10 µs`** `RDMA` tail-latency BFT state-machine replication; `Chop Chop`: **`43.6M msg/s`** BFT ordering at **`3.6 s`** batch latency (`Literature / Reported`) | Solve **consensus/message-ordering** at opposite latency-vs-throughput poles, but still require replicas to execute state transitions `2f + 1` times; `RAID 5` (`MDS`) and `Scrub` (`Freivalds`) cut *compute execution* from `5×` down to `1.006×–1.503×` |
| **`Contagion`** (`DISC 2019`) [22] | Leaderless probabilistic Byzantine agreement in **`O(log N)`** message samples without deterministic global locks (`Literature / Reported`) | Complements `CALM` semilattice dissemination when scaling `Compare-3 -> 5` receipt gossip to large peer pools without coordinator bottlenecks |
| **`ParaVerser`** (`2025`) [23] & **`MEEK`** (`DAC 2025`) [24] | Multi-core/heterogeneous core-level execution checking (`MEEK`) and parallel diverse verification (`ParaVerser`) against silicon `SDC` (`Literature / Reported`) | Catch intra-chip `SDC` via local checker cores; Computational RAID elevates checking across independent chipmakers (`Apple + AMD + Intel`) and algebraic `GF(2^{61}-1)` codes |
| **`CENTAUR`** (`IEEE A-SSCC 2025`) [25] & **`Occamy`** (`ETH Zürich`, `2024–2025`) [26] | `CENTAUR`: **`38.5 TFLOPS/W`** mixed-precision `CIM` macro; `Occamy`: dual-chiplet **`432` `RV32G` cores** + `HBM2e` (`Literature / Reported`) | Next-generation ultra-low-$\Lambda_s$ compute chiplets and open `RISC-V` manycores slot directly into Step 5 and Step 7 of the Computational RAID policy compiler without rewriting `.liq` contracts |

---

## 7. Pre-Registered Falsifiers (`CRAID-F0`–`CRAID-F6`) and Reproducible Manifest

All `7` pre-registered falsifiers and `11` content-addressed JSON artifacts under `/data/liquid-raid/` reproduce bit-identically via `python3 scripts/liquid-raid/run_computational_raid_experiments.py --verify-replay` (`REPLAY_OK: 11/11`, manifest `sha256: b2d976cf9ce3a85f4e3456f76c1e3efc95311bbb6e9b22ebae5bde828e713041`), paired directly with `#![no_std]` crate module `ucb-silicon::raid` in [`UCB v2.3.0 (@ 3514d91)`](/papers/universal-coding-basis/) ([`/data/computational-raid-conformance.json`](/data/computational-raid-conformance.json), `6,203 B`, `SHA-256 766253fe...`, `BLAKE3 b8664825...`: `Freivalds Fp61` $O(n^2)$ matrix check catching adversarial `ABFT` fixed-checksum bypass, `LCC K = 4 / N = 8` healing all `28` two-fault pairs, `resolve_bft_quorum_5` healing `2` Byzantine faults, `10 / 10` zero-bit Liquid Silicon targets, modeled `est_j` `750 pJ` Carnot cryo floor, and executable `.liq` score `examples/04_raid_verify_first_gemm.liq` with bijective `64 B` `LIQB1` round-trip), [Guided Lab #25 (`/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66`)](/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66), and [Replication Kit #27 (`/replication/#ucb-v2-3-sensory-bci-computational-raid-h66`)](/replication/#ucb-v2-3-sensory-bci-computational-raid-h66):

| Falsifier ID | Hypothesis & Concrete Refutation Gate | Measured Outcome (`10,000` Trials / Live Hardware) | Verdict |
| :--- | :--- | :--- | :--- |
| **`CRAID-F0`** | Live `W1`–`W4` execution across `Apple ARM64`, `AMD Zen 5`, and `Intel x86_64` must match `0`-bit (`SHA-256` & `BLAKE3`) and heal `10,000 / 10,000` `3-of-4` and `3-of-5` live-digest quorums | `5 / 5` live workloads bit-exact across `3` vendors + Python ref; `10,000 / 10,000` `BFT` heals; `IOReport` & `RAPL` `reported_j` captured | `PASS` |
| **`CRAID-F1`** | `H0` `Compare-3 -> Escalate-5` must cut `Always-5` energy by `>= 35%` with `0 / 10,000` undetected faults under $f \le 2$ collusion | **`39.90%` homogeneous** & **`72.89%` joule-sorted** reduction ($p = 10^{-3}$); `36.94%` under `5%` active collusion; `0 / 10,000` missed | `PASS` |
| **`CRAID-F2`** | `H1` `MDS` coded `GEMM` ($K=4,N=8$ & $K=8,N=12$) must run at `<= 0.5×` of `5`-way mirror energy with `0 / 10,000` missed corruptions | **`0.4004×`** ($K=4,N=8$) and **`0.3006×`** ($K=8,N=12$) of `5`-way mirror; **`0 / 10,000`** Byzantine or `4`-erasure failures | `PASS` |
| **`CRAID-F3`** | `H2` nullspace-forged matrices must fool fixed-vector `ABFT` while `2f+1` secret-seed Freivalds catches `10,000 / 10,000` at `< 1.2×` energy | Fixed `ABFT`: **`10,000 / 10,000` false accepts (`100%`)**; Secret Freivalds: **`10,000 / 10,000` caught** at **`1.0057×`** ($n=4096$) / **`1.0313×`** ($n=512$) | `PASS` |
| **`CRAID-F4`** | `H3` capability `LP` must assign `0` remote stripes under loose $D$ and beat equal-split by `> 15%` energy + higher throughput under tight $D$ | `0%` remote under loose $D$ (diagnosing `mac-ssi` `40 -> 22 tok/s`); **`45.02%` energy cut** (`44.83%` `10k`-sweep mean) & **`2.535×` throughput** over equal-split | `PASS` |
| **`CRAID-F5`** | `H4` `1.5×` / `0.667×` chip swap must swing $N=1$ by `>= 30%` while bounding $N=3, 5$ to $1 + (\alpha - 1)/N$ with `100%` digest invariance | $N=1$: `+50.0% / -33.3%`; $N=3$: **`+16.67% / -11.11%`**; $N=5$: **`+10.00% / -6.67%`**; **`10,000 / 10,000` exact `BLAKE3`** | `PASS` |
| **`CRAID-F6`** | Negative Control: `7`-step compiler must route `10,000 / 10,000` branchy parser/commit kernels to `parity_eligible = false` | **`0 / 10,000` misroutes** (`100%` `parity_eligible = false`); forced linear parity failed `10,000 / 10,000` algebraic checks | `PASS` |

| Artifact Path (`/data/liquid-raid/`) | Size (`B`) | `SHA-256` Prefix | Scientific & Hardware Contents |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-raid/live-cross-vendor-digests.json`](/data/liquid-raid/live-cross-vendor-digests.json) | `16,285` | `25f9f065b9b77afc...` | Live `SSH` hardware receipts (`Apple M3 Ultra`, `AMD Ryzen AI Max+ 395`, `Intel Core i9-13900H`), `IOReport`/`RAPL` `reported_j`, `10,000`-trial `3-of-4` & `3-of-5` live-digest quorums |
| [`/data/liquid-raid/h0-escalating-mirror.json`](/data/liquid-raid/h0-escalating-mirror.json) | `2,469` | `f3218a9a963ad503...` | `H0` `Compare-3 -> Escalate-5` vs. `Always-5` (`39.90%` homo / `72.89%` hetero savings, `0 / 10,000` missed) |
| [`/data/liquid-raid/h1-coded-matmul-mds.json`](/data/liquid-raid/h1-coded-matmul-mds.json) | `1,633` | `a32a8c9c6f12880b...` | `H1` Reed–Solomon `MDS` coded `GEMM` over $\mathbb{F}_{2^{61}-1}$ (`0.3006×` & `0.4004×` of `5`-way, Berlekamp–Welch `10,000 / 10,000`) |
| [`/data/liquid-raid/h2-freivalds-verify-first.json`](/data/liquid-raid/h2-freivalds-verify-first.json) | `1,074` | `757719cf0f02eb46...` | `H2` `10,000` nullspace-forged matrices (`100%` fixed `ABFT` failure vs. `100%` secret-seed Freivalds catch at `1.0057×`) |
| [`/data/liquid-raid/h3-lp-capability-striping.json`](/data/liquid-raid/h3-lp-capability-striping.json) | `2,946` | `57c59402349ee3cf...` | `H3` capability `LP` solver, `TB5`/`USB4` move energy, `mac-ssi` `40 -> 22 tok/s` diagnosis, `10,000` tight-deadline trials |
| [`/data/liquid-raid/h4-chip-swap-shield.json`](/data/liquid-raid/h4-chip-swap-shield.json) | `1,932` | `c84507a1f1d33120...` | `H4` `1.5×` and `1/1.5×` single-chip perturbation sweep across $N = 1, 3, 5$ (`100%` golden digest invariance) |
| [`/data/liquid-raid/policy-compiler-and-landauer.json`](/data/liquid-raid/policy-compiler-and-landauer.json) | `3,214` | `48dc7747ca9b1227...` | `300 K` Landauer multiples $\Lambda_s$, `3` crossover inequalities, `7`-step compiler, and `10,000`-trial branchy Negative Control |
| [`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json) | — | Registered in manifest | `2,000`-trial Clean-Room oracle check + `3,000`-trial Knight & Leveson common-mode `Spec ⊥ Impl` proof |
| [`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json) | — | Registered in manifest | `2 ms` `120 W` / `18 ms` `15 W` aliasing (`370.59%` coarse polling vs. `0.0016%` integral counter) |
| [`/data/liquid-raid/falsifier-report-craid.json`](/data/liquid-raid/falsifier-report-craid.json) | `3,189` | `881454e59bdf442f...` | `CRAID-F0`–`CRAID-F6` master verification verdict ledger (`7 / 7 PASS`) |
| [`/data/liquid-raid/manifest.json`](/data/liquid-raid/manifest.json) | — | `b2d976cf9ce3a85f...` | Content-addressed `SHA-256` and `BLAKE3` manifest across all `10` data artifacts |

---

## References

<ol data-refs="1">
  <li>C. Gentry, "Fully homomorphic encryption using ideal lattices," in <i>Proceedings of the 41st Annual ACM Symposium on Theory of Computing (STOC)</i>, pp. 169–178, 2009. doi:<a href="https://doi.org/10.1145/1536414.1536440">10.1145/1536414.1536440</a></li>
  <li>A. Barak and A. Shiloh, "A distributed load-balancing policy for a multicomputer," <i>Software: Practice and Experience</i>, vol. 15, no. 9, pp. 901–913, 1985. doi:<a href="https://doi.org/10.1002/spe.4380150905">10.1002/spe.4380150905</a></li>
  <li>J. K. Ousterhout, A. R. Cherenson, F. Douglis, M. N. Nelson, and B. B. Welch, "The Sprite network operating system," <i>IEEE Computer</i>, vol. 21, no. 2, pp. 23–36, 1988. doi:<a href="https://doi.org/10.1109/2.16">10.1109/2.16</a></li>
  <li>A. S. Tanenbaum, R. van Renesse, H. van Staveren, G. J. Sharp, and S. J. Mullender, "Experiences with the Amoeba distributed operating system," <i>Communications of the ACM</i>, vol. 33, no. 12, pp. 46–63, 1990. doi:<a href="https://doi.org/10.1145/96267.96281">10.1145/96267.96281</a></li>
  <li>R. Pike, D. Presotto, S. Dorward, B. Flandrena, K. Thompson, H. Trickey, and P. Winterbottom, "Plan 9 from Bell Labs," <i>Computing Systems</i>, vol. 8, no. 3, pp. 221–254, 1995.</li>
  <li>C. Morin, R. Lottiaux, G. Vallée, P. Gallard, G. Utard, R. Badrinath, and L. Rilling, "Kerrighed: A single system image cluster operating system for high performance computing," in <i>Euro-Par 2003 Parallel Processing</i>, Springer LNCS vol. 2790, pp. 1291–1294, 2003. doi:<a href="https://doi.org/10.1007/978-3-540-45209-6_175">10.1007/978-3-540-45209-6_175</a></li>
  <li>M. J. Litzkow, M. Livny, and M. W. Mutka, "Condor—A hunter of idle workstations," in <i>Proceedings of the 8th International Conference on Distributed Computing Systems (ICDCS)</i>, pp. 104–111, 1988. doi:<a href="https://doi.org/10.1109/DCS.1988.12507">10.1109/DCS.1988.12507</a></li>
  <li>D. P. Anderson, "BOINC: A system for public-resource computing and storage," in <i>Proceedings of the 5th IEEE/ACM International Workshop on Grid Computing</i>, pp. 4–10, 2004. doi:<a href="https://doi.org/10.1109/GRID.2004.14">10.1109/GRID.2004.14</a></li>
  <li>D. A. Patterson, G. Gibson, and R. H. Katz, "A case for redundant arrays of inexpensive disks (RAID)," in <i>Proceedings of ACM SIGMOD</i>, pp. 109–116, 1988. doi:<a href="https://doi.org/10.1145/50202.50214">10.1145/50202.50214</a></li>
  <li>I. S. Reed and G. Solomon, "Polynomial codes over certain finite fields," <i>Journal of the Society for Industrial and Applied Mathematics</i>, vol. 8, no. 2, pp. 300–304, 1960. doi:<a href="https://doi.org/10.1137/0108018">10.1137/0108018</a></li>
  <li>K. Lee, M. Lam, R. Pedarsani, D. Papailiopoulos, and K. Ramchandran, "Speeding up distributed machine learning using codes," <i>IEEE Transactions on Information Theory</i>, vol. 64, no. 3, pp. 1514–1529, 2018. doi:<a href="https://doi.org/10.1109/TIT.2017.2736066">10.1109/TIT.2017.2736066</a></li>
  <li>E. R. Berlekamp and L. R. Welch, "Error correction for algebraic block codes," U.S. Patent 4,633,470, Dec. 30, 1986 (expired into public domain).</li>
  <li>Q. Yu, S. Li, N. Raviv, S. M. M. Kalan, M. Soltanolkotabi, and S. A. Avestimehr, "Lagrange coded computing: Optimal design for resiliency, security, and privacy," in <i>Proceedings of AISTATS</i>, PMLR vol. 89, pp. 1215–1225, 2019. arXiv:<a href="https://arxiv.org/abs/1806.00939">1806.00939</a></li>
  <li>R. Freivalds, "Fast probabilistic algorithms," in <i>Mathematical Foundations of Computer Science (MFCS)</i>, Springer LNCS vol. 74, pp. 57–69, 1979. doi:<a href="https://doi.org/10.1007/3-540-09526-8_5">10.1007/3-540-09526-8_5</a></li>
  <li>K.-H. Huang and J. A. Abraham, "Algorithm-based fault tolerance for matrix operations," <i>IEEE Transactions on Computers</i>, vol. C-33, no. 6, pp. 518–528, 1984. doi:<a href="https://doi.org/10.1109/TC.1984.1676475">10.1109/TC.1984.1676475</a></li>
  <li>G. Klein et al., "seL4: Formal verification of an OS kernel," in <i>Proceedings of the ACM SIGOPS 22nd Symposium on Operating Systems Principles (SOSP)</i>, pp. 207–220, 2009. doi:<a href="https://doi.org/10.1145/1629575.1629596">10.1145/1629575.1629596</a></li>
  <li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183–191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>Advanced Micro Devices (AMD) and Taalas Inc., "AMD acquisition of Taalas ($2.9B, Nov. 17, 2026) and HC1 53B-transistor 815 mm² mask-ROM 3/6-bit inference server disclosures (2.5 kW/server)," corporate and technical disclosures, 2025–2026.</li>
  <li>UIUC ChenLab, "HeteroMosaic: Upper-bound modeling and scheduling across heterogeneous accelerator mosaics," in <i>Proceedings of the 59th IEEE/ACM International Symposium on Microarchitecture (MICRO)</i>, 2026.</li>
  <li>M. K. Aguilera, R. Guerraoui, A. Murat, A. Xygkis, I. Zablotchi, et al., "uBFT: Microsecond-scale BFT using disaggregated memory," in <i>Proceedings of ACM ASPLOS</i>, vol. 2, pp. 862–877, 2023. doi:<a href="https://doi.org/10.1145/3575693.3575732">10.1145/3575693.3575732</a></li>
  <li>M. Chambon, R. Guerraoui, M. Pavlovic, and A. Xygkis, "Chop Chop: Byzantine atomic broadcast to the network limit," in <i>18th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 429–447, 2024.</li>
  <li>R. Guerraoui, P. Kuznetsov, M. Monti, M. Pavlovic, and D.-A. Seredinschi, "Scalable Byzantine reliable broadcast ( and Contagion probabilistic consensus)," in <i>33rd International Symposium on Distributed Computing (DISC)</i>, LIPIcs vol. 146, pp. 22:1–22:16, 2019. doi:<a href="https://doi.org/10.4230/LIPIcs.DISC.2019.22">10.4230/LIPIcs.DISC.2019.22</a></li>
  <li>ParaVerser Authors, "ParaVerser: Parallelized diverse verification for silent data corruption resilience," architecture and dependability technical report, 2025.</li>
  <li>MEEK Authors, "MEEK: Low-overhead heterogeneous core execution checking against silent data corruption," in <i>Proceedings of the 62nd ACM/IEEE Design Automation Conference (DAC)</i>, 2025.</li>
  <li>CENTAUR Authors, "CENTAUR: A 38.5-TFLOPS/W energy-efficient compute-in-memory accelerator," in <i>Proceedings of the IEEE Asian Solid-State Circuits Conference (A-SSCC)</i>, 2025.</li>
  <li>G. Paulin, P. Scheffler, T. Benz, M. Cavalcante, T. Fischer, M. Eggimann, Y. Zhang, N. Wistoff, L. Bertaccini, L. Colagrande, G. Ottavi, F. K. Gürkaynak, D. Rossi, and L. Benini, "Occamy: A 432-core 28.1-DP-GFLOP/s/W 83%-FPU-utilization dual-chiplet, dual-HBM2E RISC-V-based accelerator for stencil and sparse linear algebra Computations in 12-nm FinFET," <i>IEEE Journal of Solid-State Circuits</i>, vol. 60, no. 1, pp. 181–195, 2025. doi:<a href="https://doi.org/10.1109/JSSC.2024.3443235">10.1109/JSSC.2024.3443235</a></li>
  <li>United Nations Department of Economic and Social Affairs, Population Division, <i>World Population Prospects 2024 (WPP 2024)</i>, mid-2026 global population series (8.301 billion), 2024; Marvell Technology and Penguin Solutions, "16 TB optical CXL photonic memory pool demonstration," <i>Supercomputing (SC26)</i> disclosures, Nov. 2026.</li>
  <li>J. C. Knight and N. G. Leveson, "An experimental evaluation of the assumption of independence in multiversion programming," <i>IEEE Transactions on Software Engineering</i>, vol. SE-12, no. 1, pp. 96–109, 1986. doi:<a href="https://doi.org/10.1109/TSE.1986.6312924">10.1109/TSE.1986.6312924</a></li>
  <li>Z. Yang, K. Adamek, and W. Armour, "Part-time Power Measurements: nvidia-smi's Lack of Attention," <i>arXiv</i>:2312.02741, 2023. doi:<a href="https://doi.org/10.48550/arXiv.2312.02741">10.48550/arXiv.2312.02741</a></li>
  <li>A. Tschand et al., "MLPerf Power: Benchmarking the Energy Efficiency of Machine Learning Systems from Microwatts to Megawatts for Sustainable AI," <i>arXiv</i>:2410.12032, 2024. doi:<a href="https://doi.org/10.48550/arXiv.2410.12032">10.48550/arXiv.2410.12032</a></li>
  <li>E. Badash et al., "Hawkeye: Reproducing GPU-Level Non-Determinism," <i>arXiv</i>:2603.20421, 2026. doi:<a href="https://doi.org/10.48550/arXiv.2603.20421">10.48550/arXiv.2603.20421</a></li>
  <li>S. Gupta, J. Hellings, S. Rahnama, X. Yao, and M. Sadoghi, "Dissecting BFT Consensus: In Trusted Components we Trust!," <i>arXiv</i>:2202.01354, 2022. doi:<a href="https://doi.org/10.48550/arXiv.2202.01354">10.48550/arXiv.2202.01354</a></li>
  <li>R. Sch&ouml;ne, T. Ilsche, M. Bielert, F. Velten, M. Schmidl, and D. Hackenberg, "Energy Efficiency Aspects of the AMD Zen 2 Architecture," <i>arXiv</i>:2108.00808, 2021. doi:<a href="https://doi.org/10.48550/arXiv.2108.00808">10.48550/arXiv.2108.00808</a></li>
</ol>
