---
date: 2026-12-25
---

# Memberi asisten AI akses data bisnis yang bisa diandalkan

Coba tanya karyawan baru yang pintar, "Berapa penjualan yang closing bulan ini?" Jawabannya tetap bisa salah kalau belum ada yang bilang bahwa penjualan baru dihitung setelah dibayar. Asisten AI yang terhubung ke data perusahaan punya masalah yang sama. Saya membangun service MCP untuk memberinya konteks itu, sekaligus cara yang aman untuk mengambil datanya.

## Kenapa AI tidak saya biarkan menulis query sendiri

Cara paling gampang untuk menghubungkan AI ke database adalah memberinya akses, lalu membiarkannya menyusun SQL sendiri dari pertanyaan pengguna. Masalahnya, AI tidak tahu aturan bisnis yang tidak tertulis di tabel. Misalnya, penjualan baru dihitung setelah dibayar, atau data yang sudah dibatalkan ternyata masih ada di database. Query-nya kelihatan benar, hasilnya keluar, tapi jawabannya salah. Lebih bahaya lagi kalau query-nya bisa mengubah data, karena kerusakannya susah dicegah dan susah dibereskan.

Karena itu saya pakai tool yang input-nya sudah ditentukan. Aturan bisnisnya ada di kode, jadi bisa saya review dan tes. AI boleh memilih tool mana yang dipakai dan input-nya apa, tapi cara data dibaca tetap ditentukan oleh kode.

Ibaratnya begini: daripada memberi karyawan baru kunci gudang, lebih aman menempatkannya di loket. Dia cukup mengisi formulir permintaan, lalu petugas yang sudah paham aturannya yang mengambilkan barang.

```mermaid
flowchart LR
  accTitle: Query bebas dibandingkan dengan tool yang sudah ditentukan
  accDescr: Saat asisten menulis SQL sendiri, ia langsung ke database dan harus menebak aturan bisnis. Dengan tool yang sudah ditentukan, permintaan lewat tool berinput tetap dan mesin baca yang menerapkan aturan bisnis serta hak akses.
  subgraph Raw["AI menulis SQL sendiri"]
    direction LR
    A1["Asisten AI"] -->|Menebak aturan| D1[("Database")]
  end
  subgraph Tools["Tool yang sudah ditentukan"]
    direction LR
    A2["Asisten AI"] -->|Tool dan input| T2["Kontrak tool"]
    T2 --> E2["Mesin baca dengan aturan dan hak akses"]
    E2 --> D2[("Database")]
  end
  classDef risk fill:#4a2330,stroke:#fca5a5,color:#fff1f2
  classDef safe fill:#194553,stroke:#5eead4,color:#ecfeff
  class A1,D1 risk
  class T2,E2 safe
```

## Dari pertanyaan sampai jadi panggilan tool

```mermaid
flowchart TD
  accTitle: Arsitektur MCP dengan cakupan akses
  accDescr: Asisten AI menemukan tool dan konsep bisnis melalui MCP lalu memanggil tool yang membatasi query sesuai akses pengguna.
  AI["Asisten AI"] --> MCP["Service MCP"]
  MCP --> Catalog["Katalog tool dan data"]
  MCP --> Policy["Tool dan aturan akses"]
  Policy --> Engine["Mesin baca bersama"]
  Engine --> Source[("Data bisnis yang diizinkan")]
  Engine --> Result["Hasil terstruktur"]
  classDef contract fill:#233f66,stroke:#93c5fd,color:#eff6ff
  classDef result fill:#194553,stroke:#5eead4,color:#ecfeff
  class Catalog,Policy contract
  class Result result
```

1. **Cari tahu datanya dulu.** Asisten mulai dari katalog yang menjelaskan jenis-jenis data bisnis, hubungannya satu sama lain, serta tool dan filter yang bisa dipakai. Katalog ini memakai definisi yang sama dengan tool-nya, jadi apa pun yang dijelaskan di katalog pasti bisa dijalankan.
2. **Minta hasil yang spesifik.** Tool pencarian mengembalikan data yang cocok per halaman, misalnya semua tagihan bulan lalu yang belum dibayar. Kalau butuh lebih detail, tool detail mengambil informasi lengkap untuk satu data. Input setiap tool jelas, dan hasilnya berupa field yang langsung bisa dipakai asisten untuk menjawab.
3. **Ambil seperlunya.** Dengan pemilihan field dan paginasi, asisten hanya mengambil data yang dibutuhkan. Kalau ternyata kurang, tinggal panggil lagi.

## Bagian tersulitnya justru konteks bisnis

Bikin mesin bacanya relatif gampang. Yang susah adalah menjelaskan bisnisnya supaya AI paham sama seperti tim paham: arti tiap jenis data, bagaimana dokumen saling terhubung, dan filter mana yang menjawab pertanyaan apa. Kalau konteksnya kurang jelas, AI salah pilih tool atau memberi jawaban yang terdengar meyakinkan padahal keliru. Karena deskripsi di katalog dan definisi tool berasal dari satu sumber, memperbaiki deskripsi berarti ikut memperbaiki tool-nya. Keduanya tidak pernah jalan sendiri-sendiri.

## Supaya gampang ditambah

Saya ingin bisa menambah tool tanpa harus membuat ulang logika pencarian dan paginasi untuk tiap domain. Bagian itu sudah diurus oleh mesin baca bersama. Domain baru cukup menyediakan definisi data dan filternya. Kalau ada kasus yang butuh logika khusus, baru dibuatkan tool tersendiri.

Service-nya stateless, jadi request berikutnya bisa ditangani replika mana pun. Menambah replika memang menambah kapasitas service, tapi database-nya tetap dipakai bersama. Karena itu setiap query juga dikasih batas waktu dan batas jumlah hasil.

Sejauh ini sudah ada lebih dari 30 tool yang jalan di atas desain ini. Menambah tool baru sekarang kebanyakan cuma soal menentukan data apa yang boleh diambil dan seperti apa bentuk hasilnya.

## Dipakai untuk apa

Untuk sekarang, service ini dipakai di internal: menelusuri data yang hilang, membantu rekonsiliasi, analitik cepat, dan mencari informasi umum. Dibanding UI atau dashboard, asisten bisa menggabungkan dan mengagregasi data sesuai pertanyaannya, tidak terbatas pada tampilan yang sudah dibuat sebelumnya.

## Di mana hak akses dicek

Server mengenali siapa yang bertanya, menentukan tool apa saja yang boleh dilihatnya, lalu mengecek akses lagi saat tool dijalankan. Query-nya otomatis dibatasi ke data yang boleh dibaca orang itu, dan field sensitif bisa disembunyikan atau disamarkan sesuai kebijakan. Jadi, AI boleh minta apa saja, tapi service yang menentukan apa yang dikembalikan.

## Yang saya pelajari

Dengan asisten AI, bagus tidaknya jawaban lebih ditentukan oleh konteks dan batasan yang kita berikan, bukan oleh seberapa pintar modelnya. Sebagian besar waktu saya habis untuk menjelaskan bisnisnya dengan jelas, bukan untuk menulis kode query.
