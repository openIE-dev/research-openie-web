---
title: "面向液態矽基的計算 RAID：異質自有硬體上的能力沙箱條帶化、遞進仲裁、編碼線性代數與熱力學方案編譯"
deck: "摒棄靜態五副本複製與峰值 TOPS 採購迷信，建構面向能力隔離液態矽基工作負載的完整代數與熱力學計算 RAID 體系：在 Apple ARM64、AMD Zen 5 與 Intel x86_64 三家異質晶片上完成實機逐位元一致執行，並驗證遞進拜占庭仲裁、Lagrange 編碼矩陣乘法、提交後秘密種子 Freivalds 校驗與線性規劃截止期條帶化。"
lang: "zh-Hant"
source: "computational-raid-liquid-silicon"
complete: false
---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

硬體歸其擁有者保有；能力封裝的 `.liq` / `LIQB1` 沙箱才是排程的基本單元（「算力可及性本身就是產品，護城河不是」）。然而，靜態五副本拜占庭投票在每次核心運算上消耗 `5x` 能量，經典固定向量 `Huang-Abraham ABFT` 校驗和會被零空間偽造 `100%` 繞過，而無視 `UltraFusion` (`2.5 TB/s`) 與 `Thunderbolt 5` (`10 GB/s`) 之間 `250x` 頻寬斷崖的均分條帶化反而會拖慢推論。

本研究在三家競爭廠商的真實物理晶片 (`Apple M3 Ultra` `macmon IOReport`、`AMD Ryzen AI Max+ 395` `RAPL` 與 `Intel Core i9-13900H` `RAPL`，均為 `reported_j`) 上實機執行 `W1` 至 `W4` 五組確定性整數與 Mill 核心負載，全數取得 `100%` 逐位元一致的 `SHA-256` 與 `BLAKE3` 摘要，同時揭示隨負載形態翻轉的能效排序。配合 `ucb-silicon` v2.3.0 中的 `#![no_std]` 7 步有序策略編譯器與每項假說 `10,000` 次故障注入試驗 (`7 / 7 PASS`)：遞進 `3-to-5` 仲裁節省 `72.89%` 異質能量 (`H0`)；`F_{2^61-1}` 上的編碼 `GEMM` 以五副本 `0.3006x` 至 `0.4004x` 的能量修復全部 `28 / 28` 雙廠商拜占庭故障對 (`H1`)；提交後秘密種子 `Freivalds` 以 `1.0057x` 能量攔截 `10,000 / 10,000` 偽造攻擊 (`H2`)；能力感知 `LP` 條帶化在緊截止期下降低 `45.02%` 能量並提速 `2.535x` (`H3`)；分支提交核心被嚴格攔截在線性奇偶校驗之外 (`10,000 / 10,000`，簽核回執見 [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json))。
