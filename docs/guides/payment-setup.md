---
title: Payment setup
audience: store-owners-and-operators
render: web
last-verified: 2026-12-03
---

# Payment setup

RYY STORE menerima pembayaran hanya melalui **BTZPay (QRIS, IDR)**. Pembayaran
dicatat sebagai order dan produk dikirim otomatis setelah BTZPay mengirim
webhook "paid".

## Langkah

1. Ambil API key metode pembayaran dari web.btzpay.my.id.
2. Set `BTZPAY_APIKEY` dan `BTZPAY_WEBHOOK_SECRET` (string acak panjang) di
   Variables and Secrets Cloudflare.
3. Callback URL dikirim otomatis saat QRIS dibuat:
   `<NEXT_PUBLIC_APP_URL>/api/webhooks/btzpay/<BTZPAY_WEBHOOK_SECRET>`
4. Buka Dashboard → Settings → Payments dan pastikan status terhubung.
5. Lakukan satu checkout uji sebelum dipakai pelanggan.

## Batasan

- Hanya produk sekali bayar dalam IDR. Produk langganan tidak didukung.
- Jangan menaruh rahasia pembayaran di produk, kode browser, atau pesan dukungan.
