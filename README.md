# B.Max Traffic Intelligence

Dashboard pemantauan lalu lintas dengan tema Dark Command Center.

## Isi proyek
- `index.html` — struktur dashboard
- `style.css` — tampilan responsif
- `app.js` — logika dashboard dan pembaruan data
- `map.js` — peta interaktif
- `charts.js` — grafik kecepatan
- `api/traffic.js` — serverless endpoint untuk TomTom Traffic Flow
- `vercel.json` — konfigurasi Vercel

## Menjalankan demo di komputer
1. Buka folder ini di VS Code.
2. Pastikan `DEMO_MODE = true` di `app.js`.
3. Jalankan dengan Live Server untuk melihat tampilan.
4. Peta dan library grafik membutuhkan koneksi internet.

Demo menggunakan data simulasi, bukan data lalu lintas sungguhan.

## Mengaktifkan TomTom API di Vercel
1. Buat akun TomTom Developer dan buat API key yang memiliki akses Traffic Flow.
2. Upload folder proyek ke GitHub, lalu hubungkan repository ke Vercel.
3. Di Vercel buka Project Settings → Environment Variables.
4. Tambahkan:
   - Name: `TOMTOM_API_KEY`
   - Value: API key milikmu
5. Redeploy project.
6. Ubah `const DEMO_MODE = true;` menjadi `false` di `app.js`, lalu commit dan deploy ulang.

API key disimpan sebagai environment variable server, jangan tulis API key langsung di file JavaScript frontend.

## Catatan data
- Integrasi awal mengambil kondisi arus pada satu titik koordinat (Medan City Center).
- Kecepatan saat ini dan kecepatan arus bebas digunakan untuk menghitung indeks kemacetan sederhana.
- Ini belum merupakan pemantauan seluruh kota, deteksi insiden, atau sistem prediksi.
- Untuk grafik historis yang nyata, simpan hasil pengukuran secara berkala ke database. Grafik demo saat ini hanya menampilkan titik data selama sesi berjalan.

## Mengubah titik pemantauan
Edit `DEFAULT_LOCATION` di `map.js` (nama, lat, lon). `app.js` menggunakan koordinat yang sama untuk meminta data API.
