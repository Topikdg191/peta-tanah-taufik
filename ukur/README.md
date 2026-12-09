# Ukur Kadaster — Buku Kerja Luar Terabas

App untuk kerja ukur kadaster (Jurukur Tanah Berlesen): isian buku kerja luar, hitungan tutupan, pelan dan output.
Ia berasingan daripada peta lot di folder utama, dan boleh digunakan dalam talian atau luar talian (PWA).
Selepas dibuka sekali, app boleh dipasang ke skrin utama dan berfungsi tanpa internet.

Semua data projek (termasuk fail DXF dan PDF) disimpan dalam pelayar peranti itu sahaja (IndexedDB).
Tiada data dihantar ke mana-mana pelayan. Gunakan **Output → Sandaran projek** untuk simpan salinan atau pindah ke peranti lain.

## Aliran kerja

1. **Projek baru** → isi **Fahrasat** (negeri, daerah, mukim, lot, kelas ukur).
2. **DXF & PDF**: muat naik lukisan DXF (latar pelan) dan PDF rujukan. Isi koordinat stesen mula,
   atau ketik **Pilih titik dari DXF**, supaya terabas bertindih dengan lukisan.
3. **Datum & DFT**: stesen Dari/Ke, bering datum (andaian atau diketahui), zenith dan jarak; ujian DFT.
4. **Terabas**: satu blok bagi setiap pointing, seperti buku kerja luar:
   stesen, BS, Ke, bacaan penyilang kiri/kanan untuk BS dan hadapan, zenith dan jarak.
   - **+ Cerapan (stesen sama)**: pointing lain dari stesen yang sama.
   - **+ Pindah stesen**: duduki stesen hadapan terakhir. Bacaan BS diisi awal dengan bering belakang.
   - **+ Tutup ke datum**: cerapan bering tutup.
5. **Tutupan**: kenyataan bering tertutup, tikaian lurus dan koordinat.
6. **Baseline**: semakan datum, DFT, tanda lama lawan NDCDB, garisan lama lawan pelan.
7. **Lot & Sempadan**: tanda keliling setiap petak untuk keluasan, dan garisan sempadan pada pelan.
8. **Output**: DXF (R12), laporan Buku Kerja Luar (cetak / simpan PDF), PNG pelan, sandaran JSON.

Pelan dikemas kini serta-merta setiap kali data berubah. Di skrin besar ia sentiasa di sebelah kanan; di telefon, buka tab **Pelan**.

Sudut boleh ditaip `280.3902` (DD.MMSS), `280 39 02` atau `280°39'02"`.

## Kaedah hitungan

| Perkara | Kaedah | Rujukan |
|---|---|---|
| Purata | Bering belakang + purata sudut penyilang kiri dan kanan, dibundar ke 1"; dibawa ke stesen seterusnya | Contoh Lot 86451 |
| Pembetulan bering | Tikaian ÷ bilangan stesen, terkumpul ikut urutan stesen (C1+ / M1+) | KPUP 6/2009 Lampiran M2 |
| Bering Muktamad | Purata + pembetulan, dibundar ke 10" | Keputusan pengguna |
| Had tikaian bering | 15"√n | PUK 2009 Per. 41(1)(a) |
| Jarak Muktamad | Purata jarak condong × sin(purata zenith), 0.001 m | — |
| Tikaian lurus | Bering purata dibetulkan (tidak dibundar), jarak muktamad, termasuk garisan datum | Contoh Lot 86451 (1 : 356,490) |
| Had nisbah | CLASS 1 bandar 1 : 8000, CLASS 2 luar bandar 1 : 4000 (semakan sendiri) | KPUP 6/2009 Lampiran M2; keputusan pengguna |
| Pelarasan koordinat | Bowditch | — |
| Anjakan tanda lama | ≤ 0.050 m (bandar), ≤ 0.10 m (lain) | PUK 2009 Per. 39(2) |
| Garisan datum | > 30 m | PUK 2009 Per. 17 |
| Penyilang / jarak | Beza ≤ 20" / ≤ 0.005 m | KPUP 6/2009 |
| DFT | Ralat ≤ 0.010 m | KPUP 6/2009 |

Penerimaan rasmi eKadaster ialah pelarasan kuasa dua terkecil oleh JUPEM. Nisbah dalam app ini ialah semakan sendiri sebelum hantar.
DXF adalah untuk lukisan; penyerahan eKadaster menggunakan fail ASCII JUPEM. Kajian penuh: `reports/Ukur kadaster berlesen Malaysia.md`.

## Ujian

```
node --test ukur/test/*.test.js
```

Ujian menyemak semula contoh Lot 86451: setiap purata, Bering Muktamad dan Jarak Muktamad, bering tertutup,
nisbah 1 : 356,490, DFT, serta keluasan 654 m² dan 941 m².
