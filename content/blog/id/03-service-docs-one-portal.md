# Menskalakan dokumentasi layanan dengan satu portal engineering

Saya membangun portal dokumentasi agar engineer bisa memahami hubungan antarsistem, sementara setiap tim tetap bertanggung jawab atas dokumentasi alur kerja layanannya sendiri.

## Masalah

Saat mempelajari alur yang baru, engineer butuh lebih dari referensi API. Mereka perlu tahu alasan fitur dibuat, layanan mana yang bertanggung jawab di setiap tahap, serta perilakunya dalam kondisi normal dan saat terjadi kegagalan. Konteks itu tersebar di repositori masing-masing layanan. Salinan terpusat akan mudah dibaca, tetapi sulit diselaraskan dengan layanan yang dirilis secara independen.

Saya memusatkan penelusuran dan pengalaman membaca. Penulisan dan publikasi dokumentasi tetap menjadi tanggung jawab layanan yang memiliki alurnya.

## Desain yang saya bangun

```mermaid
flowchart TD
  accTitle: Dokumentasi milik layanan, dibaca di satu portal
  accDescr: Tiap layanan menyertakan Markdown dalam rilis. Indeks dan halaman tersedia melalui antarmuka bersama dan gateway yang memeriksa akses menuju satu portal internal.
  A["Layanan A · Markdown berversi"] --> Contract["Antarmuka dokumen bersama"]
  B["Layanan B · Markdown berversi"] --> Contract
  C["Layanan C · Markdown berversi"] --> Contract
  Contract -->|Indeks dan halaman pilihan| Gateway["Gateway dengan pemeriksaan akses"]
  Gateway --> Portal["Satu portal engineering"]
  classDef service fill:#233f66,stroke:#93c5fd,color:#eff6ff
  classDef reader fill:#194553,stroke:#5eead4,color:#ecfeff
  class A,B,C service
  class Portal reader
```

- **Tulis alur kerja di dekat implementasi.** Setiap layanan menyimpan Markdown tentang tujuan, alur, aturan, dan skenario fitur. Engineer dapat memperbarui perilaku dan dokumentasinya dalam tinjauan kode yang sama.
- **Publikasikan bersama rilis layanan.** Layanan menyertakan dokumen dalam rilis dan membangun indeks darinya. Antarmuka bersama menyediakan daftar dokumen serta halaman yang dipilih.
- **Temukan dan baca di satu tempat.** Portal membangun navigasi dari indeks lalu mengambil dokumen yang dipilih. Engineer bisa mengikuti referensi antarlayanan dengan pengalaman membaca yang konsisten.

Sebagai contoh, engineer yang menelusuri pembaruan terlambat dapat mulai dari alur kerja layanan penghasil event, lalu membuka dokumentasi layanan pengiriman untuk memahami tanggung jawab di setiap sisi.

## Mengikuti pertumbuhan jumlah layanan dan tim

Portal tidak perlu menyalin atau merilis ulang Markdown dari setiap tim. Saat jumlah layanan bertambah, layanan baru memublikasikan dokumennya melalui kontrak yang sama dan tetap dapat merilis secara independen. Portal memuat indeks dan halaman layanan yang dipilih, sehingga tidak perlu mengambil dokumentasi dari semua layanan sekaligus.

## Batas keamanan dan operasional

Portal mengambil dokumen internal melalui gateway yang memeriksa akses. Tiap layanan hanya menyajikan halaman yang terdaftar dalam indeks dari Markdown yang disertakan saat rilis. Karena dokumentasi disajikan bersama layanan yang berjalan, gangguan layanan dapat membuat dokumentasinya tidak tersedia untuk sementara. Portal menangani gangguan itu pada layanan yang terdampak.

Hasilnya adalah satu tempat untuk mempelajari sistem, dengan kepemilikan dan versi dokumentasi tetap terikat pada kode yang mendefinisikan setiap alur kerja.
