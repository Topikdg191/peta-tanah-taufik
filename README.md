# Peta Tanah Taufik

Peta lot tanah dengan paparan satelit, penapis harga, kawasan, kategori dan status.

## Tambah atau kemas kini lot

Sunting `data/lots.json`. Setiap lot satu blok `{ ... }`, dipisahkan dengan koma.

| Medan | Contoh | Nota |
|---|---|---|
| lot | "Lot 1481" | |
| kawasan | "Serada, Marang" | |
| negeri | "Terengganu" | |
| kategori | "Pertanian" | Pertanian / Bangunan / Perusahaan |
| status | "Belum terjual" | Belum terjual / Tempahan / Terjual |
| luas, unit | 2, "ekar" | unit: ekar / kps / hektar |
| harga | 38000 | RM, tanpa koma |
| lat, lng | 5.250111, 103.058471 | dari Google Maps |
| sempadan | [[5.2505,103.058],[5.2502,103.059],...] | pilihan: titik sudut lot |

Repo ini awam: jangan letak nama pemilik, no. geran penuh atau harga jual sebenar.
