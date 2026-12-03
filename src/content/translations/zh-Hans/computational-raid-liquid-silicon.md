---
title: "面向液态硅基的计算 RAID：异构自有硬件上的能力沙箱条带化、递进仲裁、编码线性代数与热力学方案编译"
deck: "摒弃静态五副本复制与峰值 TOPS 采购迷信，构建面向能力隔离液态硅基工作负载的完整代数与热力学计算 RAID 体系：在 Apple ARM64、AMD Zen 5 与 Intel x86_64 三家异构芯片上完成实机逐位一致执行，并验证递进拜占庭仲裁、Lagrange 编码矩阵乘法、提交后秘密种子 Freivalds 校验与线性规划截止期条带化。"
lang: "zh-Hans"
source: "computational-raid-liquid-silicon"
complete: false
---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

硬件归其所有者保有；能力封装的 `.liq` / `LIQB1` 沙箱才是调度的基本单元 (“算力可及性本身就是产品，护城河不是”)。然而，静态五副本拜占庭投票在每次核函数上消耗 `5x` 能量，经典固定向量 `Huang-Abraham ABFT` 校验和会被零空间伪造 `100%` 绕过，而无视 `UltraFusion` (`2.5 TB/s`) 与 `Thunderbolt 5` (`10 GB/s`) 之间 `250x` 带宽断崖的均分条带化反而会拖慢推理。

本研究在三家竞争厂商的真实物理芯片 (`Apple M3 Ultra` `macmon IOReport`、`AMD Ryzen AI Max+ 395` `RAPL` 与 `Intel Core i9-13900H` `RAPL`，均为 `reported_j`) 上实机运行 `W1` 至 `W4` 五组确定性整数与 Mill 核负载，全部取得 `100%` 逐位一致的 `SHA-256` 与 `BLAKE3` 摘要，同时揭示随负载形态翻转的能效排序。配合 `ucb-silicon` v2.3.0 中的 `#![no_std]` 7 步有序策略编译器与每项假说 `10,000` 次故障注入试验 (`7 / 7 PASS`)：递进 `3-to-5` 仲裁节省 `72.89%` 异构能量 (`H0`)；`F_{2^61-1}` 上的编码 `GEMM` 以五副本 `0.3006x` 至 `0.4004x` 的能量修复全部 `28 / 28` 双厂商拜占庭故障对 (`H1`)；提交后秘密种子 `Freivalds` 以 `1.0057x` 能量拦截 `10,000 / 10,000` 伪造攻击 (`H2`)；能力感知 `LP` 条带化在紧截止期下降低 `45.02%` 能量并提速 `2.535x` (`H3`)；分支提交核被严格拦截在线性奇偶校验之外 (`10,000 / 10,000`，核验回执见 [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json))。
