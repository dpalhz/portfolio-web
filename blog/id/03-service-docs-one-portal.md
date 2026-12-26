---
date: 2026-12-25
---

# Mengumpulkan dokumentasi service di satu portal

Setiap kali membuka alur kerja yang belum saya kenal, ada tiga hal yang ingin saya tahu: alur ini buat apa, kenapa dibuat seperti ini, dan aturan desain apa yang diikuti kodenya. Saya membangun portal dokumentasi supaya jawaban itu bisa ditemukan di satu tempat.

## Dokumentasinya disimpan di mana

Yang paling paham cara kerja sebuah service adalah tim yang mengerjakannya. Karena itu Markdown-nya saya simpan di repo masing-masing service, supaya engineer yang mengubah alur kerja bisa me-review kode dan dokumentasinya sekaligus.

```mermaid
flowchart TD
  accTitle: Dokumentasi milik service, dibaca di satu portal
  accDescr: Tiap service menyertakan Markdown saat rilis. Daftar dan halaman dokumen tersedia lewat antarmuka bersama dan gateway yang mengecek akses, lalu dibaca di satu portal internal.
  A["Service A · Markdown berversi"] --> Contract["Antarmuka dokumen bersama"]
  B["Service B · Markdown berversi"] --> Contract
  C["Service C · Markdown berversi"] --> Contract
  Contract -->|Daftar dan halaman| Gateway["Gateway dengan cek akses"]
  Gateway --> Portal["Satu portal engineering"]
  classDef service fill:#233f66,stroke:#93c5fd,color:#eff6ff
  classDef reader fill:#194553,stroke:#5eead4,color:#ecfeff
  class A,B,C service
  class Portal reader
```

Setiap service membawa dokumentasinya saat rilis, dan semuanya punya cara yang sama untuk menampilkan daftar dokumen dan mengambil halaman tertentu. Portal memakai daftar itu untuk membangun navigasi, lalu menampilkan artikel yang dibuka.

Sekarang isinya kebanyakan catatan alasan di balik sebuah alur, apa yang berubah dan kenapa, serta aturan desain yang dipakai tiap service. Ke depannya saya ingin portal ini juga membantu investigasi masalah, tapi untuk saat ini belum sampai ke sana.

## Kenapa tidak di Confluence

Kami pernah memakai Confluence, dan sampai sekarang masih dipakai untuk beberapa jenis dokumen. Tapi untuk dokumentasi alur kerja, masalahnya ada di perawatan. Kode ada di satu tempat, penjelasannya di tempat lain, jadi setiap perubahan berarti kerja dua kali. Lama-lama dokumennya ketinggalan dan susah dicari, bahkan lewat AI.

Ibaratnya buku manual mesin yang disimpan di gedung sebelah. Setiap kali ada yang menyetel mesin, dia harus jalan ke gedung itu untuk memperbarui manualnya. Lama-lama tidak ada yang mau repot. Menyimpan dokumentasi di repo itu seperti menempelkan manualnya langsung di mesin.

```mermaid
flowchart TD
  accTitle: Dokumentasi di platform terpisah dibandingkan dengan dokumentasi di repo
  accDescr: Dengan wiki terpisah, memperbarui dokumentasi jadi langkah tambahan setelah perubahan kode dan sering terlewat. Dengan dokumentasi di repo, kode dan dokumentasi berubah dalam satu pull request dan portal menampilkan versi yang dirilis.
  subgraph Before["Dokumentasi di platform terpisah"]
    C1["Ubah kode"] --> P1["Pull request dan rilis"]
    C1 -.->|Langkah tambahan, sering lupa| W1["Perbarui halaman wiki"]
  end
  subgraph After["Dokumentasi di repo"]
    C2["Ubah kode dan dokumentasinya"] --> P2["Satu pull request dan rilis"]
    P2 --> R2["Portal menampilkan versi baru"]
  end
  classDef risk fill:#4a2330,stroke:#fca5a5,color:#fff1f2
  classDef safe fill:#194553,stroke:#5eead4,color:#ecfeff
  class W1 risk
  class R2 safe
```

Sekarang kami banyak kerja bareng AI agent, dan dokumentasi di repo jadi makin berguna. Agent yang sedang mengerjakan sebuah service bisa langsung membaca dokumentasi di sebelah kodenya, jadi konteksnya tepat dan tidak gampang halusinasi. Waktu agent mengubah kode, dokumentasinya juga bisa langsung diperbarui di perubahan yang sama. Pakai Confluence sebenarnya bisa saja, tapi Markdown di tiap repo jauh lebih gampang dijaga supaya tetap update.

## Kalau service-nya makin banyak

Service baru tinggal memublikasikan dokumentasinya lewat antarmuka yang sama. Portal hanya mengambil daftar dan halaman dari service yang sedang dibuka. Jadi menambah service tidak berarti ada orang yang harus menyalin Markdown semua tim ke satu repo, atau menerbitkan ulang semuanya dari portal.

Konsekuensinya, kalau service yang menyajikan sebuah dokumen sedang down, halamannya juga ikut tidak bisa dibuka. Tapi masalahnya hanya di service itu. Dokumentasi service lain tetap bisa dibaca.

## Siapa yang boleh membaca

Portal mengambil dokumen lewat gateway yang mengecek akses. Setiap service hanya menyajikan halaman yang terdaftar dari Markdown yang ikut dirilis bersamanya. Jadi dokumen yang bisa dibaca selalu sesuai dengan versi yang sedang jalan.

## Yang saya pelajari

Dokumentasi bakal tetap update kalau memperbaruinya jadi bagian dari perubahan kode yang sama. Memilih opsi yang lebih sederhana, Markdown di repo, ternyata lebih penting daripada memilih tool dengan fitur paling lengkap.
