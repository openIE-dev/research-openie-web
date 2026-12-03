---
title: "Gerbang Komit Terukur: Energi-Hingga-Penyelesaian-Benar bagi Sistem Agen"
deck: "Sebuah gerbang yang mengizinkan agen bertindak hanya setelah pemeriksaan lulus, sebuah kaskade yang mencoba metode termurah lebih dahulu, serta pengukuran energi untuk keduanya yang masing-masing diberi label berdasarkan cara perolehannya."
lang: "id"
source: "gates"
complete: false
---

<div id="notational-intelligence-as-commit-law" class="anchor-alias" aria-hidden="true"></div>
<div id="metered-commit-gates-energy-to-correct-completion-for-agentic-systems" class="anchor-alias" aria-hidden="true"></div>
<div id="0-overview" class="anchor-alias" aria-hidden="true"></div>
<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Abstrak

Makalah ini mendefinisikan sebuah gerbang yang mengizinkan mesin bertindak hanya setelah pemeriksaan lulus, serta kaidah yang mencoba metode termurah terlebih dahulu. Makalah ini melaporkan hasil perangkat lunak dan satu pengukuran energi tingkat-papan, yang masing-masing diberi label sesuai cara perolehannya.

**Dalam bahasa sederhana**

1. Komputer tidak boleh mengambil tindakan yang tak dapat dibatalkan sebelum pemeriksaan sederhana menyatakan tindakan tersebut aman.
2. Komputer harus mencoba cara paling murah untuk menyelesaikan pekerjaan lebih dahulu dan baru memakai model AI besar apabila tidak ada metode yang lebih hemat yang berhasil.
3. Setiap keputusan dicatat beserta jumlah energi yang digunakannya sehingga siapa pun dapat memeriksanya di kemudian hari.

Makalah ini terdiri atas dua bagian yang berbagi satu kaidah tunggal: kebenaran adalah gerbangnya, dan joule adalah pemeringkatnya. Bagian I membahas gerbang komit. Sebuah usulan tidak boleh mengesahkan dirinya sendiri. Tindakan tak terbalikkan hanya dijalankan di balik sertifikat, dan setiap keputusan, baik komit maupun penolakan, dituliskan ke dalam tanda terima. Bagian II membahas Mixture of Limits (campuran batas): suatu tugas membutuhkan ekspektasi energi minimum untuk ditutup, dan energi yang dihabiskan setelah tugas tuntas tidak membeli kemajuan terverifikasi apa pun. Instans standarnya adalah sebuah kaskade yang mencoba gigi termurah lebih dahulu: Pencarian (*Lookup*), lalu Rumus (*Formula*), lalu Pemecah (*Solver*), lalu Model. Kaskade berhenti segera setelah predikat penyelesaian tugas $C(z)$ terpenuhi, dan menolak disertai tanda terima apabila gigi berikutnya akan melampaui anggaran. Di antara sistem-sistem yang menyelesaikan tugas dengan benar, sistem yang memerlukan lebih sedikit joule menempati peringkat lebih tinggi.

Satu pengukuran tingkat-papan menjangkarkan fabrik gerbang ini. Pada papan AMD Kria KV260, sensor INA260 bawaan membaca selisih A/B/A tingkat-SOM sebesar 11,428 pJ per siklus gerbang (galat baku 129 pJ, N = 4) untuk fabrik gerbang Wise Computer Automation (WCA), dan 98.0 pJ per siklus benih (galat baku 30.8 pJ, N = 4) untuk fabrik benih. Sensor INA260 berada pada rel `VCC_SOM` yang mencatu sistem pemrosesan, logika terprogram, memori DDR, serta regulator modul ([pohon perangkat KV260, `ina260@40`](https://gbmc.googlesource.com/linux/+/ccd1cdca5cd433c8a5dff78b69a79b31d9b77ee1/arch/arm64/boot/dts/xilinx/zynqmp-sck-kv-g-revB.dtso)), sehingga angka-angka tersebut merupakan selisih modul utuh, bukan angka khusus rel inti atau khusus logika terprogram semata. Pada catu 5 V yang dinyatakan untuk perbandingan ini, selisih fabrik benih sebesar +0.0098 W (galat baku 0.0031 W, yakni 9.8 mW atau 98.0 pJ per siklus benih pada sekitar 100 MHz) setara dengan arus 1.96 mA yang berdekatan dengan resolusi arus komponen sebesar 1.25 mA, sehingga selisih tersebut dilaporkan sebagai belum konklusif sampai alat ukur khusus rel PL dan sekurang-kurangnya 10 lintasan dijalankan.
