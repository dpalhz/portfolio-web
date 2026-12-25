# Menskalakan akses data bisnis dengan MCP

Saya membangun layanan MCP agar asisten AI punya cara yang konsisten untuk menemukan data bisnis, menjalankan kueri yang diizinkan, dan mendapat hasil sesuai hak akses pengguna.

## Masalah

Pertanyaan operasional bisa melintasi beberapa domain aplikasi. Untuk menjawab pesanan mana yang perlu ditindaklanjuti, asisten perlu tahu data mana yang mewakili pesanan, filter apa yang tersedia, dan bagaimana mengambil informasi terkait. Saat jumlah tool bertambah, deskripsi manual dan kueri yang dibuat sendiri-sendiri makin sulit dijaga konsistensinya.

Saya membagi layanan menjadi katalog penemuan, kontrak tool dengan input terstruktur, dan mesin baca yang dipakai bersama.

## Desain yang saya bangun

```mermaid
flowchart TD
  accTitle: Arsitektur MCP dengan cakupan akses
  accDescr: Asisten AI menemukan tool dan konsep bisnis melalui MCP lalu memanggil tool terstruktur yang membatasi kueri sesuai akses pengguna.
  AI["Asisten AI"] --> MCP["Layanan MCP"]
  MCP --> Catalog["Katalog tool dan data"]
  MCP --> Policy["Tool terstruktur dan aturan akses"]
  Policy --> Engine["Mesin baca bersama"]
  Engine --> Source[("Data bisnis yang diizinkan")]
  Engine --> Result["Hasil terstruktur"]
  classDef contract fill:#233f66,stroke:#93c5fd,color:#eff6ff
  classDef result fill:#194553,stroke:#5eead4,color:#ecfeff
  class Catalog,Policy contract
  class Result result
```

1. **Temukan data.** Asisten dapat bertanya ke katalog tentang jenis data, maknanya, serta filter dan relasi yang tersedia bagi pengguna. Katalog memakai definisi yang sama dengan tool baca, sehingga penjelasan dan perilaku tool tetap selaras.
2. **Panggil tool dengan input terstruktur.** Tool pencarian dan detail menerima input yang jelas. Untuk pertanyaan tentang pesanan, pencarian mengembalikan satu halaman hasil, lalu tool detail hanya mengambil catatan yang perlu dilihat lebih jauh.
3. **Kembalikan bentuk hasil yang konsisten.** Tool mengembalikan field, relasi yang diminta, dan informasi paginasi. Asisten bisa merangkum data yang benar-benar dikembalikan atau melakukan panggilan lanjutan.

## Menambah tool dan menangani data yang lebih besar

Mesin baca bersama menangani pola operasi yang berulang. Tiap domain baru membawa definisi data dan filter yang diizinkan sambil memakai ulang perilaku pencarian, detail, dan paginasi. Tool khusus tetap bisa menangani kebutuhan yang tidak cocok untuk pola umum.

Saya memakai paginasi dan pemilihan field untuk membatasi hasil. Tool hanya perlu mengembalikan field dan relasi yang relevan dengan pertanyaan. Ini mengurangi pengambilan data yang tidak perlu dan menjaga konteks percakapan tetap ringkas saat katalog bertambah.

Layanan MCP bersifat **stateless antarpanggilan**. Replika mana pun dapat menangani panggilan tool berikutnya tanpa menyimpan percakapan sebelumnya. Lapisan baca juga memberi batas waktu pada tiap kueri, karena menambah replika tidak serta-merta mengurangi beban pada penyimpanan data.

## Batas keamanan

Identitas pengguna diperiksa sebelum tool dipakai. Server menentukan tool mana yang terlihat, memeriksa hak akses lagi saat tool dipanggil, lalu membatasi pembacaan sesuai cakupan pengguna. Field sensitif dapat dibatasi atau disamarkan sesuai kebijakan. Daftar tool membantu asisten memilih opsi yang valid, sedangkan pemeriksaan saat eksekusi tetap menegakkan hak akses.

Saya membuat lebih dari 30 tool dengan antarmuka ini. Model yang dipakai bersama memudahkan penambahan kapabilitas tanpa membuat arsitektur atau model hak akses baru untuk setiap tool.
