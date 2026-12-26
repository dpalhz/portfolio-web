---
date: 2026-12-25
---

# Mengurangi beban database saat menulis data secara batch

Waktu pertama kali butuh endpoint batch dan deadline-nya mepet, memakai ulang alur tulis per item adalah pilihan yang masuk akal. Validasi dan aturan bisnisnya sudah ada di sana, jadi versi pertamanya bisa cepat jadi. Saat saya kembali untuk memperbaikinya, tantangannya adalah mengurangi beban database tanpa mengubah aturan yang sudah dipakai pengguna.

## Di mana bebannya menumpuk

Masalah ini ketahuan dari monitoring. Kami memantau latensi API dengan tool seperti SigNoz. Endpoint yang butuh lebih dari satu detik kami anggap lambat, karena targetnya semua endpoint di bawah itu. Endpoint batch ini salah satunya.

Ternyata endpoint ini memanggil alur tulis lama untuk setiap item, lengkap dengan semua query di dalamnya. Kalau batch-nya kecil, hampir tidak terasa. Tapi setiap item tambahan berarti satu putaran query lagi, jadi jumlah query dan waktu responsnya naik linear mengikuti ukuran batch. Padahal kebanyakan item memakai data referensi yang sama. Ini masalah N+1 klasik.

Ada satu beban lagi: pembacaan di awal ikut memuat data relasi yang sebenarnya tidak dipakai. Database tetap harus mengambil dan mengirim datanya, lalu aplikasi juga harus memprosesnya. Semua itu terjadi bahkan sebelum insert pertama.

Ibaratnya bolak-balik ke warung untuk setiap barang di daftar belanja. Warungnya dekat, jadi sekali jalan memang cepat, tapi sepuluh barang tetap berarti sepuluh kali jalan. Solusinya, tulis dulu semua daftarnya, lalu belanja sekali jalan.

```mermaid
sequenceDiagram
  accTitle: Bolak-balik ke database sebelum dan sesudah perubahan
  accDescr: Sebelumnya, endpoint mencari data referensi dan menyimpan satu baris untuk setiap item, jadi jumlah bolak-balik naik mengikuti ukuran batch. Sesudahnya, referensi bersama dimuat sekali dan baris disimpan berkelompok.
  participant API as Endpoint batch
  participant DB as Database
  rect rgb(74, 35, 48)
  Note over API,DB: Sebelum: satu putaran per item
  loop Untuk setiap item (N kali)
    API->>DB: Cari data referensi
    API->>DB: Insert satu baris
  end
  end
  rect rgb(25, 69, 83)
  Note over API,DB: Sesudah: dikerjakan per batch
  API->>DB: Muat semua referensi sekaligus
  API->>DB: Insert baris per kelompok
  end
```

## Apa yang saya cek sebelum mengubahnya

Pertama, saya petakan dulu: lookup mana yang hasilnya sama untuk semua item, validasi mana yang tergantung item masing-masing, dan penulisan mana yang harus berhasil bersamaan. Query baru aman dipindah ke luar loop kalau hasilnya memang berlaku untuk semua item yang memakainya. Prinsip yang sama berlaku kalau ada pekerjaan yang mau dipindah ke sebelum atau sesudah transaksi.

Lalu saya pakai tiga skenario sebagai pegangan: batch yang semuanya valid, ada satu item yang gagal validasi, dan proses tulis yang gagal di tengah jalan. Untuk tiap skenario, pertanyaannya sama: data mana yang tersimpan, error apa yang diterima pemanggil, dan kapan proses lanjutan boleh jalan? Jawaban-jawaban itu yang tidak boleh berubah setelah dioptimasi.

## Apa yang saya ubah

```mermaid
flowchart TD
  accTitle: Alur database untuk operasi tulis secara batch
  accDescr: Service mengambil data seperlunya, memuat referensi bersama, memvalidasi tiap item, lalu menulis data per kelompok dalam satu transaksi.
  Input["Terima sekumpulan item"] --> Projection["Ambil field dan relasi yang dibutuhkan"]
  Projection --> Shared["Muat data referensi bersama"]
  Shared --> Validate["Validasi dan siapkan tiap item"]
  Validate --> Write[("Tulis data per kelompok")]
  Write --> FollowUp["Jalankan proses lanjutan setelah commit"]
  classDef read fill:#233f66,stroke:#93c5fd,color:#eff6ff
  classDef persist fill:#194553,stroke:#5eead4,color:#ecfeff
  class Projection,Shared read
  class Write persist
```

- **Ambil data yang benar-benar dipakai.** Pembacaan saya batasi ke field dan relasi yang dibutuhkan saja. Lookup tambahan baru jalan kalau hasilnya memang diperlukan.
- **Keluarkan lookup bersama dari loop.** Saya kumpulkan semua referensi unik dari seluruh batch, lalu ambil sekaligus. Validasi tetap dilakukan per item, jadi kalau ada error, pesannya tetap menunjuk ke item yang salah.
- **Kelompokkan proses tulis.** Semua baris saya siapkan dulu, lalu insert yang saling terkait dikelompokkan dalam satu transaksi. Proses lanjutan baru jalan setelah commit.

## Kenapa dipecah per kelompok, bukan satu insert raksasa

Setelah semua baris siap, godaannya adalah mengirim semuanya dalam satu statement. Alasan utama saya tidak melakukannya adalah batas parameter. Setiap nilai di insert dihitung sebagai satu parameter, dan PostgreSQL membatasi maksimal 65.535 parameter per statement. Kalikan jumlah baris dengan jumlah kolom, dan batch yang besar bisa melewati batas itu, lalu query-nya gagal.

Memecah baris ke kelompok berukuran tetap juga membantu di dua hal lain:

- **Memori lebih terkendali.** Aplikasi menyusun satu kelompok setiap kali, bukan satu statement raksasa, dan database memproses statement yang ukurannya bisa diperkirakan.
- **Tiap statement tetap singkat.** Satu insert yang sangat besar bisa kena statement timeout. Beberapa insert berukuran sedang masing-masing selesai jauh sebelum batas itu.

Ibaratnya truk pengiriman yang punya batas muatan. Kita tidak menumpuk semua barang dalam satu kali jalan sambil berharap muat. Isi sampai batasnya, kirim, lalu jalan lagi.

## Kenapa saya tidak menambah index

Menambah index biasanya jadi solusi pertama yang terpikir saat endpoint lambat. Di kasus ini, justru bakal makin parah. Bagian yang lambat ada di proses tulis, dan setiap baris yang di-insert sudah harus memperbarui semua index di tabelnya. Index tambahan berarti kerja tambahan di setiap insert. Index juga tidak menghilangkan bolak-balik ke database. Kalau aplikasi menjalankan lookup yang sama untuk setiap item, tiap lookup memang jadi lebih cepat, tapi tetap saja satu perjalanan terpisah ke database.

Jadi yang saya ubah adalah cara endpoint membaca dan menulis datanya. Lookup bersama cukup dijalankan sekali per batch, dan insert per kelompok mengurangi jumlah request tulis.

## Yang saya pelajari

Mulai dari data monitoring, lalu cari tahu di mana waktunya benar-benar habis sebelum memilih solusi. Index membantu proses baca, tapi kalau bebannya ada di proses tulis, index justru menambah beban.
