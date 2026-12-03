---
title: "\"AI\" Membaca Bahasa Manusia: Pengodean Bahasa Manusia pada Kecepatan Mesin dan Biaya Energinya"
deck: "Pekerjaan sedang berlangsung. Mengapa begitu banyak data yang dipertukarkan antarmesin ditulis untuk dibaca manusia, berapa biayanya dalam byte, token, waktu, serta energi rusage kernel per-proses Apple Silicon (reported_j) di seluruh 34 beban kerja penguraian dan tokenisasi, serta mengapa pengukuran energi meter dinding eksternal (measured_j) masih terbuka."
lang: "id"
source: "ai-reads-human"
complete: false
---

<div id="ai-reads-human-human-language-encoding-at-machine-speed-and-the-energy-cost" class="anchor-alias" aria-hidden="true"></div>
<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Abstrak

Agen-agen perangkat lunak saling mengirimkan data dalam format yang dirancang agar mudah dibaca manusia, seperti JSON, YAML, Markdown, XML, dan CSV. Studi ini menamai kerja ekstra yang ditimbulkannya sebagai pajak impedansi (*impedance tax*), mendefinisikannya lengkap dengan satuannya, lalu mengukur tiga komponennya pada korpus berbenih berisi 20,000 rekaman: waktu penguraian (*parse time*), jumlah token pada lima penoken terbuka, serta pencacah `reported_j` dwi-kanal sistem operasi/di-dalam-cip Apple M5 Max di seluruh 34 beban kerja penguraian dan `tiktoken` (bagian 5c pada makalah lengkap). Meskipun percobaan awal tingkat cip-utuh tanpa isolasi pada dua laptop sibuk tidak mampu memisahkan penguraian dari pergeseran latar belakang sesama penghuni (bagian 5b), pengisolasian setiap beban kerja di dalam subproses pekerja khusus menggunakan `proc_pid_rusage(RUSAGE_INFO_V6).ri_energy_nj` kernel per-proses macOS (`L3`, label `D`) berhasil memisahkan rentang energi penguraian sebesar `2,053.8×`, mulai dari `280.4 nJ/record` untuk biner tetap (`struct.iter_unpack`) hingga `2,212.1 nJ/record` untuk JSON pustaka standar (`7.89×`), `69,922.1 nJ/record` untuk `libyaml` C (`249.4×`), dan `575,799.3 nJ/record` untuk YAML Python murni (`2,053.8×`), sekaligus menunjukkan bahwa tokenisasi `cl100k_base` atas JSON ringkas (`27,679.2 nJ/record`, `98.7×` biner tetap) menghabiskan `12.5×` `reported_j` di-dalam-cip dibandingkan `json.loads()` itu sendiri. Secara bersamaan, `IOReport` cip-utuh (`L2`, label `A2`) memicu Pemfalsifikasi 6 (`> 5.0%` pergeseran garis dasar diam pra/pasca) pada `109` dari `170` jendela pengukuran inang bersama, yang mengukuhkan alasan mengapa pengurangan paket tanpa isolasi gagal pada inang aktif. Tidak ada kuar daya segaris eksternal maupun meter dinding yang dipasang (`measured_j = None`, `board_metered = false`), dan pengukuran joule praisi/dekode model GPU masih direncanakan (M4).

**Dalam bahasa sederhana**

1. Komputer dan manusia sering kali memakai format tertulis yang sama. Format tersebut mudah dibaca manusia, tetapi komputer harus melakukan kerja ekstra untuk membacanya kembali.
2. Pada korpus uji berisi 20,000 rekaman kami, membaca biner tetap (`struct.iter_unpack`) memakan biaya `280.4 nJ/record` dalam `ri_energy_nj` kernel per-proses Apple M5 Max (`reported_j`), dibandingkan dengan `2,212 nJ/record` (`7.89×`) untuk pembaca JSON bawaan Python, `69,922 nJ/record` (`249.4×`) untuk YAML berakselerasi C, dan `575,799 nJ/record` (`2,053.8×`) untuk YAML Python murni.
3. Menokenisasi JSON ringkas bagi model AI memakai `tiktoken` (`cl100k_base`) menghabiskan `27,679 nJ/record` (`1.69×` tokenisasi CSV dan `12.5×` penguraian `json.loads()` itu sendiri), bahkan sebelum model bahasa menjalankan satu pun perkalian matriks. Seluruh angka energi pada halaman ini merupakan pencacah `reported_j` kernel/di-dalam-cip (`measured_j = None`, `board_metered = false`); energi praisi/dekode model GPU dan kuar daya perangkat keras eksternal masih berada dalam tahap perencanaan.

> **Status: pekerjaan sedang berlangsung dan akan terus bertambah.** Bagian-bagian yang ditandai *Direncanakan* (seperti pencacah praisi/dekode GPU M4, korpus bahasa alami M6, serta pengurai lintas-bahasa C/Rust M8) belum dirampungkan. Setiap angka pada studi ini dihitung ulang dari berkas yang dapat diunduh di bawah `/living/ai-reads-human/`. Pencacah energi di-dalam-cip tercatat secara ketat sebagai `reported_j` (`measured_j = None`, `board_metered = false`).
