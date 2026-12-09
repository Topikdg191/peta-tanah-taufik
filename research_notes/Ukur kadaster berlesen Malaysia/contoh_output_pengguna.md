# Contoh output daripada pengguna (Lot 86451, Mukim Batu Rakit, Kuala Nerus, Terengganu)

Sumber: PDF "Buku Kerja Luar Terabas Kadaster – Lot 86451 BATU RAKIT" dan imej pelan yang dimuat naik oleh pengguna (06/12/2026). Ini ialah format output SASARAN app.

## Halaman Fahrasat (kepala buku kerja luar)
Negeri, Daerah, Mukim/Bandar, Seksyen, No fail, No Lot, Jenis Kerja Ukur, No Buku Kerja Luar, Pengukur, Kad Pengenalan, Tarikh Mula, Tarikh Tamat, Kelas Ukur (CLASS 1), Unit ukuran (Meter), No. Siri Alat ukur, Catitan.

## Lajur jadual cerapan
Stesen | Penyilang Kiri (FL) | Penyilang Kanan (FR) | Purata | Dari | Bering Muktamad | Ke | Sudut Zenith (FL/FR) | Jarak (cerap, condong; dalam kurungan ulangan) | Jarak Muktamad (ufuk).
Setiap blok: baris atas = stesen belakang (BS), tengah = stesen diduduki + jenis tanda (Pkt), bawah = stesen hadapan (FS). Format sudut ditulis 280"39'02 (darjah ditanda ").

## Logik yang disahkan dengan pengiraan semula (Python)
- Purata = bering BS + purata sudut FL dan FR. Contoh stn 2: FL FS 210°15'50, FR FS 30°15'44 (+180 = 210°15'44) → purata 210°15'47.
- Bering BS di stesen seterusnya = purata (TIDAK dibundarkan) garisan terdahulu + 180°. Cth 105°55'31 → BS di stn 4 = 285°55'31.
- Lajur "C1+ / M1+ 0"00'00": pembetulan bering terkumpul. C = garisan terabas (kawalan), M = cerapan sisi ke tanda (mark); "1" = nombor tutupan [CLS 1].
- Bering Muktamad = purata + pembetulan, dibundarkan ke 10" terdekat (105°55'31→105°55'30, 222°30'38→222°30'40, 261°41'34→261°41'30).
- Zenith purata = (FL + (360° − FR))/2; Jarak Muktamad = jarak condong × sin(zenith purata), 0.001 m. Disahkan: 28.506 @ 90°53'47 → 28.503; 65.494 @ 90°50'45 → 65.487; datum 34.091 @ 90°49'32 → 34.087.
- Datum: "Andaian" (bering andaian) 280°39'02 dari 2 ke 1, jarak 34.087, bertarikh.
- Differential Field Test (ujian EDM): A-B 65.487, C atas garisan A-B: C-A 28.814 + C-B 36.673 = 65.487 Jum → Ralat 0.000 m. Garisan DFT = 6-10.
- Bering Tertutup [CLS 1]: "Garisan 1 - 2 dibaca 100"39'02 / Sepatut dibaca 100"39'02 / Tikaian ialah 0"00'00 dlm 5 stn iaitu 2,4,6,10,1 / Pembetulan ialah + 0"00'00.00 satu stn".
- Tikaian lurus: Nisbah Tutup 1 : 356,490 — dihasilkan semula TEPAT menggunakan bering PURATA (tidak dibundar) dan Jarak Muktamad terabas 2-4-6-10-1-2 (dE −0.00057, dN −0.00015, jum jarak 209.669). Dengan bering dibundar 10" nisbah jadi 1:243,078 — jadi app pengguna guna bering purata untuk tikaian.

## Pelan (imej)
- Piket Terabas P1,P2,P4,P6,P10 (tanda bulat merah); BKL asal 5,7,8,11,12 (merah); BKB baharu 3,9 (biru).
- Label: "DATUM 2-1 : 34.087 m (280"39'02)", "DFT 6-10 : 65.487 m (Ralat 0.000 m)", bering & jarak garisan sempadan (cth 12-5 102°10'59 64.173; 11-12 43°12'29 23.881; 5-7 223°23'01 34.218; 7-8 290°42'21 26.329; 11-8 290°42'20 33.083; 3-9 39°19'47 27.661), keluasan PETAK (1) 654 m², PETAK (2) 941 m², anak panah utara, skala bar 0–20 m, petunjuk dan tajuk "PELAN TERABAS & PECAH SEMPADAN — LOT 86451".
- Pengiraan semula koordinat (bering purata + Bowditch) memberi keluasan 653.52 m² dan 941.00 m² (dibundar 654 / 941 ✓) dan bering sempadan dalam lingkungan 0–3" daripada pelan; jarak sepadan ±0.001 m. Perbezaan kecil bering (cth 5-7: kira 223°22'58" lawan pelan 223°23'01") — kaedah tepat (pelarasan cerapan sisi / bundar) PERLU DISAHKAN dengan pengguna.

## Pengesahan pengguna (09/12/2026)
- "CLASS 1" / "[CLS 1]" dalam app pengguna = **ukuran bandar**, menggunakan had tikaian lurus **1:8000** (sepadan dengan nota spesifikasi data KPUP 6/2009: "First class survey can have only 1:8000 ratio or less"). Had bering tetap 15"√n (PUK 2009 Per. 41(1)(a); KPUP 6/2009 4.12.1).
- Pengguna mahu app menyokong juga **"CLASS 2" = ukuran luar bandar, had tikaian lurus 1:4000** (keputusan pengguna; nisbah 1:4000 juga muncul dalam PUK 2009 takrif "Pelan pra-hitungan"). Had bering untuk kedua-dua kelas: 15"√n mengikut PUK 2009 Per. 41(1)(a).
