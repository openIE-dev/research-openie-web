---
title: "RCE-VC: Hukum Kendali Versi"
deck: "RCE-VC (sebuah implementasi acuan kendali versi yang terpisah dari bahasa Reality Code Engine) meloloskan setiap perubahan ke dalam satu keadaan repositori kanonis atau menolaknya disertai alasan tercatat, memecah berkas Rust dan Python menjadi butir tingkat-atas bebas-nama, serta membaca dan menulis riwayat Git biasa. Tonggak capaian M0, M1, dan M2 diimplementasikan pada komit publik aba99fce (49 pengujian luring). Pada skala 100,000 unit di Apple M5 Max, proses penerimaan memakan waktu 69.7 hingga 73.6 mikrodetik serta 317 hingga 365 mikrojoule energi rusage kernel per-proses (reported_j; measured_j tidak ditetapkan)."
lang: "id"
source: "rce-vc"
complete: false
---

<div id="rce-vc-law-of-version-control" class="anchor-alias" aria-hidden="true"></div>
<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Abstrak

RCE-VC adalah rancangan kendali versi beserta implementasi acuan ringkas dalam bahasa Rust. Banyak penulis, baik manusia maupun program komputer, mengajukan perubahan terhadap satu keadaan bersama. Pemeriksaan bernama meloloskan hasilnya, atau perubahan tersebut ditolak dan alasannya disimpan. Para penulis tetap dapat bekerja menggunakan Git. Implementasi acuan ini bukanlah bahasa Reality Code Engine, namun memakai kerangka yang sama: sebuah Form, langkah transisi total, catatan berantai-hash, kunci bebas-nama, dan tangga gigi dengan model ditempatkan paling akhir.

**Dalam bahasa sederhana**

1. Berapa pun jumlah orang dan program komputer boleh menulis secara bersamaan. Sebuah perubahan masuk ke dalam riwayat bersama hanya apabila pemeriksaan bernama menerima hasilnya. Jika pemeriksaan tidak menerimanya, perubahan tersebut tetap berada di luar dan alasannya dituliskan; siapa penulisnya tidak menentukan keputusan.
2. Perubahan-perubahan yang tidak menyentuh bagian yang sama tidak perlu saling menunggu. Ketika terjadi tumpang-tindih, harga biaya yang telah ditetapkan di muka mengurutkan hasil yang lulus, dan hasil yang pernah diterima satu kali, termasuk resolusi konflik yang telah selesai, digunakan ulang. Model hanya dimintai bantuan setelah langkah-langkah yang lebih murah gagal, dan jawabannya tetap wajib lulus pemeriksaan.
3. Implementasi acuan ini membaca dan menulis riwayat Git biasa serta kini memecah berkas Rust dan Python menjadi butir tingkat-atas bebas-nama (`rcevc-keys`), sehingga penulis tidak perlu meninggalkan Git. Pada komit `aba99fce` di Apple M5 Max, meloloskan perubahan terhadap repositori berkapasitas 100,000 unit memerlukan waktu `69.7-73.6 µs` dan energi `317-365 µJ` pada `ri_energy_nj` kernel per-proses sistem operasi (`reported_j`). Medan tanda terima `est_uj` tetap berupa tabel bilangan bulat yang dinyatakan (`424,153 µJ` rerata pada beban kerja yang sama), dan tidak ada pemantau rel perangkat keras maupun dinding eksternal yang dipasang (`measured_j = None`, `board_metered = false`).
