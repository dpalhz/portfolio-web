---
date: 2026-12-25
---

# Menjaga notifikasi real-time tetap responsif saat koneksi makin banyak

Begitu laporan selesai dibuat, notifikasinya harus tetap ada, walaupun pengguna sudah menutup tab-nya. Dari kebutuhan itu saya merancang inbox dan stream real-time, sekaligus menjaga supaya jumlah koneksi tidak lepas kendali.

## Kenapa alurnya saya pisah

Ada beberapa service yang bisa mengirim notifikasi, sementara satu stream di browser bisa terbuka berjam-jam. Saya tidak mau proses bisnis ikut tertahan hanya karena pengiriman notifikasi sedang lambat. Browser juga harus bisa mengejar notifikasi yang terlewat setelah koneksinya putus, tanpa harus minta service pengirimnya mengirim ulang.

```mermaid
flowchart TD
  accTitle: Arsitektur push dan pull notifikasi
  accDescr: Service bisnis mencatat notifikasi ke outbox. Worker mengirimnya ke notification service, lalu gateway meneruskan update langsung ke browser atau memuat inbox saat diminta.
  Product["Service bisnis"] -->|Catat notifikasi| Outbox[("Transactional outbox")]
  Outbox -->|Ambil antrean| Worker["Worker pengiriman"]
  Worker -->|Kirim notifikasi| Hub["Notification service"]
  Hub -->|Simpan dulu| Inbox[("Inbox tersimpan")]
  Hub -->|Sinyal setelah tersimpan| Relay["Relay publish–subscribe"]
  Relay --> Gateway["Gateway aplikasi"]
  Gateway -->|Update langsung lewat SSE| Browser["Browser"]
  Browser -. Ambil inbox atau kejar ketinggalan .-> Gateway
  Gateway -. Baca sesuai hak akses .-> Hub
  classDef storage fill:#233f66,stroke:#93c5fd,color:#eff6ff
  classDef edge fill:#194553,stroke:#5eead4,color:#ecfeff
  class Outbox,Inbox storage
  class Gateway,Browser edge
```

- **Dari service bisnis ke inbox.** Service mencatat notifikasi yang mau dikirim ke transactional outbox, dalam transaksi yang sama dengan perubahan bisnisnya. Worker lalu mengambil antrean itu dan mengirimkannya ke notification service. Kalau request yang sama terkirim dua kali karena retry, penerima mengenalinya, jadi tidak ada notifikasi dobel di inbox.
- **Dari inbox ke browser.** Setelah notifikasi tersimpan, relay publish–subscribe memberi tahu instance yang sedang memegang koneksi pengguna. Gateway lalu meneruskannya ke browser lewat Server-Sent Events (SSE).
- **Kalau browser ketinggalan.** Aplikasi bisa mengambil isi inbox dan jumlah notifikasi yang belum dibaca kapan saja. Setelah koneksi putus, browser cukup minta notifikasi sejak posisi terakhir yang diterimanya. Kalau ketinggalannya sudah terlalu jauh, browser memuat ulang inbox.

Relay inilah yang bikin ikon lonceng langsung berubah. Inbox yang tersimpan memastikan pengguna tetap bisa melihat apa saja yang terjadi selama mereka tidak membuka aplikasi.

## Kenapa SSE

Notifikasi cuma mengalir satu arah, dari server ke browser. Kalau pengguna menandai notifikasi sebagai sudah dibaca, itu cukup lewat request biasa. Jadi saya tidak butuh jalur bagi browser untuk mengirim pesan balik. SSE jalan di atas HTTP biasa, bisa lewat gateway dan autentikasi yang sudah ada, dan dari awal sudah dirancang untuk menyambung ulang dari event terakhir yang diterima. WebSocket sebenarnya bisa, tapi terlalu berlebihan untuk kebutuhan ini: protokolnya dua arah dan koneksinya perlu dikelola sendiri, padahal fitur ini tidak pernah memakai jalur baliknya.

Pilihan lainnya polling, dan ini yang paling boros. Setiap browser yang terbuka bakal bertanya ke server tiap beberapa detik, ada perubahan atau tidak. Makin banyak pengguna dan makin sering mereka bertanya, makin berat beban server, padahal hampir semua jawabannya "belum ada". Dengan SSE, server baru mengirim sesuatu kalau memang ada notifikasi.

Bayangkan perjalanan jauh naik mobil. Polling itu seperti anak di kursi belakang yang tiap lima menit nanya, "Udah sampai belum?" WebSocket itu seperti pasang HT di mobil, padahal yang punya kabar cuma sopirnya. SSE itu sopir yang cukup bilang "Udah sampai, ya" begitu tiba.

```mermaid
sequenceDiagram
  accTitle: Polling dibandingkan dengan SSE
  accDescr: Dengan polling, browser terus bertanya dan kebanyakan jawabannya kosong. Dengan SSE, browser membuka satu stream dan server hanya mengirim pesan saat ada notifikasi.
  participant B as Browser
  participant S as Server
  rect rgb(74, 35, 48)
  Note over B,S: Polling: nanya terus
  B->>S: Ada yang baru?
  S-->>B: Belum
  B->>S: Ada yang baru?
  S-->>B: Belum
  B->>S: Ada yang baru?
  S-->>B: Ada, satu notifikasi
  end
  rect rgb(25, 69, 83)
  Note over B,S: SSE: buka sekali, tinggal tunggu
  B->>S: Buka satu stream
  S-->>B: Notifikasi, begitu ada
  S-->>B: Notifikasi berikutnya, begitu ada
  end
```

## Kalau pengguna membuka banyak tab

```mermaid
sequenceDiagram
  accTitle: Stream bersama dan pemulihan data
  accDescr: Satu tab memegang stream dan membagikan notifikasi ke tab lain. Tab pengganti bisa melanjutkan dari posisi terakhir atau memuat ulang inbox.
  participant Tabs as Tab lain
  participant Leader as Tab aktif
  participant Edge as Gateway streaming
  participant Inbox as Inbox service
  Leader->>Edge: Buka stream bersama
  Edge-->>Leader: Kirim notifikasi
  Leader-->>Tabs: Bagikan notifikasi
  Note over Tabs,Leader: Tab lain bisa mengambil alih
  Leader->>Edge: Lanjut dari posisi terakhir
  Edge->>Inbox: Ambil notifikasi yang terlewat
  Inbox-->>Edge: Kirim yang terlewat, atau minta refresh
  Edge-->>Leader: Kejar ketinggalan
```

Di browser yang mendukung, cukup satu tab yang membuka stream, lalu tab itu membagikan notifikasinya ke tab lain. Kalau tab itu ditutup, tab lain langsung mengambil alih. Di sisi server, tiap instance menyimpan koneksi aktifnya sendiri. Browser yang dibiarkan terbuka tanpa aktivitas pun tidak menahan koneksi database selama stream-nya hidup.

Kalau ada klien yang lambat, yang penuh hanya buffer miliknya sendiri, lalu klien itu menyambung ulang. Pengguna lain tidak ikut terhambat selama klien itu mengejar ketinggalan. Desain ini juga memisahkan dua jenis beban: makin banyak event bisnis berarti butuh kapasitas pengiriman lebih besar, sedangkan makin banyak browser yang terbuka terutama menambah beban di instance streaming.

## Siapa yang boleh mengirim dan membaca

Mengirim notifikasi hanya bisa dilakukan antar-service di internal. Gateway hanya melayani baca dan stream untuk pengguna yang sedang login, sesuai organisasinya. Aturan yang sama berlaku saat browser mengambil notifikasi yang terlewat atau mengubah status baca.

## Yang saya pelajari

Saya memilih cara pengiriman dari arah aliran datanya, dan ternyata opsi paling sederhana yang cocok sudah cukup. Jaminan bahwa notifikasi tidak hilang datang dari outbox dan inbox yang tersimpan, bukan dari koneksi real-time-nya. Begitu sadar soal itu, saya berhenti menuntut bagian real-time harus sempurna. Yang penting cepat.
