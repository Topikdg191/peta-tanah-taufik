# Peta Tanah Taufik

Peta lot tanah Terengganu dan Kelantan: paparan satelit, penapis harga, keluasan, kategori dan status,
tema cerah/gelap, dan boleh tambah atau sunting lot terus dalam app.

## Tambah atau sunting lot terus dalam app

1. Buat kunci akses GitHub (sekali sahaja), di github.com → Settings → Developer settings →
   Personal access tokens → **Fine-grained tokens** → Generate new token:
   - Repository access: **Only select repositories** → `peta-tanah-taufik`
   - Permissions → Repository permissions → **Contents: Read and write**
   - Expiration: pilih tempoh (cth 1 tahun)
2. Dalam app: **Lagi** → *Akses sunting* → tampal kunci, isi nama dan no. telefon → **Simpan & uji**.
3. Butang **+** (bawah tengah) dan **Sunting** pada setiap lot akan muncul.

Setiap simpanan menjadi satu commit ke `data/lots.json`. Laman awam dikemas kini dalam ~1 minit.
Kunci hanya disimpan dalam telefon itu. Jika telefon hilang, padam kunci itu di GitHub.

### Kawan ejen (cth dari Kelantan)

Cara paling mudah: buat **satu kunci berasingan** untuk kawan (langkah 1, namakan cth "Ejen Kelantan")
dan hantar kepadanya. Dia isi nama dan no. telefonnya sendiri di *Akses sunting*, jadi lot yang dia
tambah akan ada butang WhatsApp ke nombornya. Untuk tarik balik akses, padam kunci itu di GitHub.
Kunci ini boleh mengubah semua fail dalam repo, jadi beri kepada orang yang dipercayai sahaja.

## Sunting fail data secara manual

Sunting `data/lots.json`. Setiap lot satu blok `{ ... }`, dipisahkan dengan koma.

| Medan | Contoh | Nota |
|---|---|---|
| lot | "Lot 1481" | |
| negeri | "Terengganu" | Terengganu / Kelantan |
| daerah | "Marang" | Terengganu: Besut / Setiu / Kuala Nerus / Kuala Terengganu / Marang / Hulu Terengganu / Dungun / Kemaman. Kelantan: Kota Bharu / Pasir Mas / Tumpat / Pasir Puteh / Bachok / Kuala Krai / Machang / Tanah Merah / Jeli / Gua Musang / Lojing |
| mukim | "Serada" | |
| jenis | "Pertanian" | Tanah lot / Pertanian / Lot banglo / Lot semi-D / Rumah teres / Rumah sewa / Projek perumahan |
| kategori | "Bangunan" | pilihan: automatik ikut jenis (Pertanian → Pertanian, lain-lain → Bangunan) |
| status | "Belum terjual" | Belum terjual / Tempahan / Terjual |
| luas, unit | 2, "ekar" | unit: ekar / hektar / m2 / kps |
| harga | 38000 | RM, tanpa koma (Rumah sewa: sewa sebulan) |
| ejen, telefon | "Taufik", "019-706 1286" | pilihan: ejen lot ini; butang WhatsApp ke nombor ini (asal 019-706 1286) |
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
