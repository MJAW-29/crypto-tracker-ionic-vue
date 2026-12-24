# Crypto Tracker (Ionic Vue + RESTful API)

Aplikasi mobile sederhana berbasis Ionic dan Vue.js untuk menampilkan daftar harga mata uang kripto secara *real-time* dari RESTful API publik Coinlore.

## Fitur Utama
- Mengambil 100 data mata uang kripto dari API Coinlore (`https://api.coinlore.net/api/tickers/`).
- Menampilkan peringkat (`rank`), nama (`name`), simbol (`symbol`), dan harga dalam USD (`price_usd`) dengan tata letak 3 kolom (`ion-grid`).
- Tombol **REFRESH** di *toolbar* untuk memperbarui data kapan saja.
- Fitur **pull-to-refresh** menggunakan `ion-refresher`.

## Struktur File
- `src/main.ts` — Konfigurasi utama aplikasi, registrasi `IonicVue`, `VueAxios`, `axios`, dan `router`.
- `src/components/CryptoListItem.vue` — Komponen tampilan satu baris data koin.
- `src/views/HomePage.vue` — Halaman utama daftar kripto, integrasi API, dan logika *refresh*.

## Tech Stack
- **Framework:** Ionic Framework & Vue.js
- **Bahasa:** TypeScript
- **HTTP Client:** Axios & Vue Axios
- **API:** Coinlore Cryptocurrency API

## Cara Menjalankan
1. Buat proyek Ionic Vue baru:
   ```bash
   npm install -g @ionic/cli
   ionic start crypto-tracker list --type=vue
   cd crypto-tracker
