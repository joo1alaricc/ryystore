# RYY STORE

Toko digital milik sendiri untuk menjual produk digital (file, lisensi, akses
GitHub) di Cloudflare Workers + D1 + R2. Pembayaran hanya melalui **BTZPay (QRIS)**.

## Fitur

- Storefront, halaman produk, kategori, halaman kustom, dan portal pelanggan
- Pengiriman file (R2), lisensi, dan akses repo GitHub privat
- Diskon, affiliate, email campaign, invoice, dan webhook keluar
- API key + endpoint MCP untuk otomasi
- Dashboard admin dikunci berdasarkan IP

## Akses admin hanya dari IP tertentu

Dashboard (`/dashboard`, `/login`, `/signup`, `/setup`, editor) dan API admin
hanya bisa diakses dari IP **103.150.16.3**. Untuk menambah IP admin lain, isi
`ADMIN_ALLOWED_IPS` di `wrangler.jsonc` (dipisah koma) lalu deploy ulang:

```jsonc
"vars": { "ADMIN_ALLOWED_IPS": "203.0.113.5, 198.51.100.7" }
```

IP dibaca dari header `CF-Connecting-IP` milik Cloudflare. Gunakan IP yang
sama dengan yang terlihat di Cloudflare (IPv4 atau IPv6 persis).

## Variabel lingkungan

| Variabel | Fungsi |
|----------|--------|
| `AUTH_SECRET`, `ENCRYPTION_SECRET` | String acak panjang |
| `NEXT_PUBLIC_APP_URL` | URL publik HTTPS |
| `BTZPAY_APIKEY` | API key metode pembayaran BTZPay |
| `BTZPAY_WEBHOOK_SECRET` | String acak untuk URL callback BTZPay |
| `BTZPAY_FEE` | Opsional |
| `EMAIL_FROM`, `EMAIL_REPLY_TO` | Pengirim email (Cloudflare Email Service) |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | Opsional, untuk pengiriman repo privat |
| `ADMIN_ALLOWED_IPS` | Opsional, IP admin tambahan |

## Deploy

Lihat [DEPLOY-RYYSTORE.md](DEPLOY-RYYSTORE.md).

```bash
npm install
npm run build
npm run deploy
```

Setelah deploy pertama buka `/setup` dari IP admin untuk membuat akun dan toko.
