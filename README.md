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
| status | "Belum terjual" | Belum terjual / Tempahan / Terjual |
| luas, unit | 2, "ekar" | unit: ekar / kps / hektar |
| harga | 38000 | RM, tanpa koma (Rumah sewa: sewa sebulan) |
| lat, lng | 5.250111, 103.058471 | dari Google Maps |
| sempadan | [[5.2505,103.058],[5.2502,103.059],...] | pilihan: titik sudut lot |

Repo ini awam: jangan letak nama pemilik, no. geran penuh atau harga jual sebenar.
