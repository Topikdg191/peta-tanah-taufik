# Peta Tanah Taufik

Peta lot tanah dengan paparan satelit, penapis harga, kawasan, kategori dan status.

## Tambah atau kemas kini lot

Sunting `data/lots.json`. Setiap lot satu blok `{ ... }`, dipisahkan dengan koma.

| Medan | Contoh | Nota |
|---|---|---|
| lot | "Lot 1481" | |
| negeri | "Terengganu" | |
| daerah | "Marang" | Besut / Setiu / Kuala Nerus / Kuala Terengganu / Marang / Hulu Terengganu / Dungun / Kemaman |
| mukim | "Serada" | |
| jenis | "Pertanian" | Tanah lot / Pertanian / Lot banglo / Lot semi-D / Rumah teres / Rumah sewa / Projek perumahan |
| kategori | "Bangunan" | pilihan: automatik ikut jenis (Pertanian → Pertanian, lain-lain → Bangunan) |
| status | "Belum terjual" | Belum terjual / Tempahan / Terjual |
| luas, unit | 2, "ekar" | unit: ekar / hektar / m2 / kps |
| harga | 38000 | RM, tanpa koma (Rumah sewa: sewa sebulan) |
| lat, lng | 5.250111, 103.058471 | dari Google Maps |
| sempadan | [[5.2505,103.058],[5.2502,103.059],...] | pilihan: titik sudut lot |

Lot baru ditambah di hujung fail (susunan "Terbaru ditambah" ikut susunan fail).

Peta ini awam dan boleh dikongsi dengan pelanggan. Setiap lot ada butang WhatsApp ke 019-706 1286.
Jangan letak nama pemilik atau no. geran penuh.

## App di telefon

Buka laman ini, kemudian:
- **iPhone (Safari):** Kongsi → Add to Home Screen
- **Android (Chrome):** tekan butang "Pasang app", atau menu ⋮ → Install app

App bernama **Peta Lot TRG**. Untuk tukar nama, sunting `short_name` dalam `manifest.webmanifest`
dan `apple-mobile-web-app-title` dalam `index.html`. Ikon ada dalam folder `icons/`.
