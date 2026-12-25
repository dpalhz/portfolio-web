# Membangun notifikasi lintas layanan yang tetap responsif saat skala bertambah

Saya merancang sistem notifikasi dalam aplikasi agar beberapa layanan bisa menerbitkan pembaruan secara mandiri, sementara browser tetap responsif saat trafik melonjak, koneksi terputus, atau pengguna membuka banyak tab.

## Masalah

Bayangkan laporan yang dibuat oleh proses latar belakang. Browser perlu tahu saat laporan siap, tetapi proses bisnisnya harus bisa selesai meski layanan notifikasi sedang terganggu. Pengguna juga bisa berpindah tab, kehilangan koneksi, atau kembali belakangan dan tetap berharap notifikasi muncul di kotak masuk.

Saya memisahkan jalur pengiriman yang andal dari stream langsung ke browser. Tiap jalur bisa menangani jenis beban yang berbeda.

## Alur push dan pull antarlayanan

```mermaid
flowchart TD
  accTitle: Arsitektur push dan pull notifikasi
  accDescr: Layanan bisnis mencatat niat pengiriman. Worker mengirim ke layanan notifikasi, lalu gateway meneruskan pembaruan langsung atau memuat kotak masuk sesuai permintaan.
  Product["Layanan bisnis"] -->|Catat niat pengiriman| Outbox[("Transactional outbox")]
  Outbox -->|Ambil pekerjaan tertunda| Worker["Worker pengiriman"]
  Worker -->|Push notifikasi| Hub["Layanan notifikasi"]
  Hub -->|Simpan sebelum memberi sinyal| Inbox[("Kotak masuk persisten")]
  Hub -->|Sinyal setelah data tersimpan| Relay["Relay publish–subscribe"]
  Relay --> Gateway["Gateway aplikasi"]
  Gateway -->|Pembaruan langsung lewat SSE| Browser["Browser"]
  Browser -. Pull kotak masuk atau pulihkan data .-> Gateway
  Gateway -. Baca sesuai hak akses .-> Hub
  classDef storage fill:#233f66,stroke:#93c5fd,color:#eff6ff
  classDef edge fill:#194553,stroke:#5eead4,color:#ecfeff
  class Outbox,Inbox storage
  class Gateway,Browser edge
```

- **Push dari layanan penghasil event.** Layanan bisnis mencatat niat pengiriman dalam **transactional outbox** bersama perubahan bisnisnya. Worker mengambil entri tertunda dan mengirimnya ke layanan notifikasi. Penerima mengenali pengulangan permintaan yang sama agar retry tidak membuat entri ganda.
- **Push ke browser.** Layanan notifikasi menyimpan entri kotak masuk terlebih dahulu, lalu memakai **publish–subscribe** untuk memberi sinyal ke instans yang menangani koneksi aktif. Gateway meneruskan pembaruan ke browser melalui **Server-Sent Events (SSE)**.
- **Pull untuk membaca kondisi terbaru.** Aplikasi dapat meminta isi kotak masuk dan jumlah notifikasi belum dibaca melalui jalur baca biasa. Jalur ini tetap bisa dipakai saat stream terputus atau klien perlu memuat ulang setelah melewatkan pembaruan.

Kotak masuk yang tersimpan menjadi sumber data utama. Sinyal real-time mempercepat pembaruan di layar, sementara penyimpanan membuat notifikasi tetap tersedia untuk dibaca ulang.

## Mengelola banyak koneksi

```mermaid
sequenceDiagram
  accTitle: Stream bersama dan pemulihan data
  accDescr: Satu tab memegang stream dan membagikan pembaruan ke tab lain. Tab pengganti bisa melanjutkan dari posisi terakhir atau memuat ulang kotak masuk.
  participant Tabs as Tab lain
  participant Leader as Tab aktif
  participant Edge as Gateway streaming
  participant Inbox as Layanan kotak masuk
  Leader->>Edge: Buka stream bersama
  Edge-->>Leader: Kirim pembaruan
  Leader-->>Tabs: Bagikan pembaruan
  Note over Tabs,Leader: Tab lain bisa mengambil alih
  Leader->>Edge: Lanjutkan dari posisi terakhir
  Edge->>Inbox: Baca pembaruan terlewat
  Inbox-->>Edge: Hasil replay atau instruksi refresh
  Edge-->>Leader: Pulihkan pembaruan
```

- **Bagikan satu stream ke beberapa tab.** Pada browser yang mendukung koordinasi antartab, satu tab memegang koneksi dan membagikan pembaruan. Jika tab itu ditutup, tab lain bisa mengambil alih dari posisi terakhir.
- **Pisahkan umur stream dari akses database.** Setiap instans menyimpan koneksi aktifnya di memori dan menerima sinyal melalui relay bersama. Stream browser yang sedang idle tidak menahan koneksi database selama stream terbuka.
- **Terapkan backpressure.** Jumlah koneksi dan buffer per stream dibatasi. Klien lambat bisa terputus dan pulih sendiri, sehingga tidak menahan pembaruan pengguna lain. Jika terlalu banyak pembaruan terlewat, klien memuat ulang kotak masuk.

Pemisahan ini membuat worker pengiriman dan layanan streaming bisa diskalakan menurut beban masing-masing. Bertambahnya event bisnis menambah pekerjaan pengiriman, sedangkan bertambahnya pengguna terutama menambah beban streaming.

## Batas keamanan

Browser membaca dan berlangganan pembaruan melalui gateway aplikasi. Pembacaan, perubahan status baca, dan pemulihan data dibatasi pada pengguna serta organisasi yang terautentikasi. Penerbitan notifikasi merupakan operasi internal yang terpisah. Browser tidak bisa menentukan penerima lain melalui permintaannya.

Hasilnya adalah kotak masuk yang responsif dan bisa dipulihkan. Sinyal yang gagal dapat menunda pembaruan di layar, tetapi notifikasi yang sudah tersimpan tetap tersedia lewat jalur baca.
