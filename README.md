# MANA PETA — Game MPI Matematika Kelas VII

**MANA PETA** adalah media pembelajaran interaktif berbasis web untuk materi **Skala** kelas VII SMPN 2 Pasrepan. Pemain mengikuti petualangan mencari kotak harta karun dengan menyelesaikan soal jarak sebenarnya, jarak pada peta, dan skala.

## Fitur
- Lima titik petualangan dengan latar tempat di Kabupaten Pasuruan.
- Tiga jenis soal: menghitung jarak sebenarnya, jarak pada peta, dan menentukan skala.
- Skor, progres, kunci, petunjuk, umpan balik, dan halaman kemenangan.
- Tampilan responsif untuk ponsel, tablet, dan komputer.
- Tidak memerlukan server atau instalasi package.

## Cara menjalankan
1. Unduh atau clone repositori.
2. Buka `index.html` di browser.
3. Untuk menerbitkan secara online, unggah semua file ke repositori GitHub.
4. Buka **Settings → Pages**.
5. Pada **Build and deployment**, pilih **Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu proses publikasi dan buka alamat GitHub Pages yang diberikan.

## Struktur
```text
MANA-PETA/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Mengubah soal atau lokasi
Edit array `locations` di bagian awal `script.js`. Setiap lokasi memiliki:
- `name`, `area`, `icon`, `desc`
- `type`, `question`, `hint`
- `answer`, `unit`, `explain`

Jawaban numerik ditulis sebagai angka. Untuk soal skala, masukkan nilai penyebut `n` (contoh skala 1 : 100.000, jawaban yang dimasukkan adalah `100000`).

## Catatan pembelajaran dan akurasi
Tokoh Untung Suropati ditampilkan sebagai pemandu bergaya ilustrasi/karakter permainan, bukan potret sejarah yang autentik. Lokasi-lokasi yang disebut merupakan tempat di Kabupaten Pasuruan; jalur pada peta adalah ilustrasi permainan dan **bukan peta geografis atau rute perjalanan sebenarnya**. Silakan sesuaikan soal, nama sekolah, dan tokoh lokal sesuai kebutuhan pembelajaran.

## Sumber rujukan lokasi
- [Portal Pariwisata Kabupaten Pasuruan — Wisata Sejarah](https://ontrip.pasuruankab.go.id/category/historical-tourism)
- [Pemerintah Kabupaten Pasuruan — Danau Ranu Grati](https://pasuruankab.go.id/potensi/pariwisata/danau-ranu-grati-1)
- [Pemerintah Kabupaten Pasuruan — Gambaran Umum Kabupaten Pasuruan](https://www.pasuruankab.go.id/halaman/gambaran-umum-kabupaten-pasuruan)
