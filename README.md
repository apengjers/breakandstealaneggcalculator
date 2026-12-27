# Break and Steal an Egg Calculator

Kalkulator buat memperkirakan berapa lama grind sampai bisa beli Pickaxe atau Trail incaran di game Roblox **Break and Steal an Egg**.

## Fitur

- Estimasi waktu untuk 8 Pickaxe dan 3 Trail
- Suffix `K`, `M`, `B`, `T`, `Qa`, `Qi`, dengan desimal titik atau koma (`1.5T` atau `1,5T`)
- Opsi X2 Money
- Uang sekarang, supaya yang dihitung cuma sisanya
- Input terakhir tersimpan di browser

## Rumus

```
estimasi = (harga - uang sekarang) / (earning per detik × 2 jika X2 Money) × 1,2
```

Pengali 1,2 adalah cadangan waktu 20%.

## Menjalankan

Tidak perlu build atau install. Buka `index.html` di browser.

Test butuh Node.js 22 atau lebih baru:

```
node --test tests/*.test.js
```

## Mengubah data

Semua ada di bagian `<script>` dalam `index.html`:

- `items`: daftar item, harga, dan gambar
- `WHATSAPP_NUMBER`: nomor tujuan tombol WhatsApp

Fan-made, tidak berafiliasi dengan Roblox.
