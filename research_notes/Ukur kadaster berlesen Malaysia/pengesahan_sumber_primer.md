# Pengesahan Toleransi Ukur Kadaster Semenanjung Malaysia Berdasarkan Teks Primer (PUK 2009 / KPUP 6/2009 / PKPUP 12/2021)

> **Nota kaedah (baca dahulu):**
> - **Sumber primer yang dibaca penuh** ialah dua fail teks yang diekstrak daripada PDF rasmi yang dimuat naik oleh pengguna:
>   - `SUMBER_PRIMER_PKPUP_5_2009_teks_penuh.txt` (Pekeliling KPUP Bil. 5/2009 + Peraturan Ukur Kadaster 2009, "PUK 2009"; ruj. JUPEM 18/7/2.148 Jld. 3 (31), bertarikh 29 Julai 2009, berkuat kuasa 1 Ogos 2009). Salinan dalam talian: [PKPUP 5/2009, JUPEM](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf)
>   - `SUMBER_PRIMER_KPUP_6_2009_teks_penuh.txt` (Pekeliling KPUP Bil. 6/2009 "Garis Panduan Amalan Kerja Ukur Kadaster Dalam Persekitaran eKadaster"; ruj. JUPEM 18/7/2.148 Jld. 3 (39), bertarikh 9 Disember 2009, 228 ms). Salinan dalam talian: [KPUP 6/2009, JUPEM](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
>   - Dalam nota ini, "L.nnnn" ialah nombor baris dalam fail teks, dan "ms" ialah nombor halaman yang tercetak dalam dokumen.
> - **Muat turun daripada people.utm.my/tlchoon GAGAL untuk semua PDF.** Semua 229 pautan PDF di halaman Pekeliling KPUP / Surat Pekeliling / Lecture Notes (diperiksa 9 Dis 2026) memulangkan `HTTP 301` WordPress ke URL dengan "/" di hujung, yang mendarat di laman utama (HTML, ~80 KB). Muat naik pada laman UTM lain (cth. site 890 /shahabuddin) berfungsi, jadi fail tlchoon (site 891) nampaknya telah dibuang daripada storan pelayan. WebFetch ke www.jupem.gov.my gagal (`ENOTFOUND`, hos di luar senarai rangkaian dibenarkan). Tiada percubaan memintas TLS dibuat.
> - **Akibatnya, PKPUP 12/2021 (Peraturan Ukur Geomatik 2021) TIDAK dapat dibaca.** Maklumat mengenainya hanya daripada snippet carian (lihat §7).
> - Label: **[DISAHKAN]** = disahkan daripada teks primer (dengan rujukan). **[PERLU DISAHKAN]** = belum disahkan. **[DIBETULKAN]** = membetulkan nota terdahulu (tikaian_pelarasan.md, pekeliling_peraturan.md, fieldbook_format_ekadaster.md) yang hanya berasaskan snippet.

## 1. Per. 41 Tikaian Maksimum: tikaian bearing dan tikaian lurus

### Takeaway
PUK 2009 Per. 41(1) menetapkan **15"√n** (n = bilangan stesen), had GNSS statik dan had aras stratum. **Tiada had tikaian lurus 1:8000 / 1:4000, dan tiada had "10" setiap stesen / maksimum 01'15"" dalam PUK 2009 atau KPUP 6/2009.** Nilai-nilai lama itu datang daripada rejim PUK 2002 / PK 3/2003, yang dibatalkan. Penerimaan dalam eKadaster sebaliknya berasaskan pelarasan kuasa dua terkecil (LSA), ujian Chi-Square dan ketepatan koordinat 0.050 m.

### Cited Findings
- **[DISAHKAN]** PUK 2009 Per. 41 "Tikaian Maksimum" (Bab V, ms 29; L.1500–1525), verbatim: "(1) Tikaian maksimum yang dibenarkan dalam ukuran kadaster adalah sebagaimana berikut: (a) 15" √n di mana "n" adalah bilangan stesen; (b) bagi ukuran GNSS secara statik, tikaian yang dibenarkan untuk sesuatu garisan adalah tidak melebihi 10 mm atau ketepatan relatif yang tidak melebihi daripada (a + bL) mm di mana a = 5 mm, b = 2 ppm dan L adalah jarak garisan asas dalam kilometer; dan (c) tikaian bagi ukuran aras stratum hendaklah tidak lebih daripada 0.012√K meter, di mana "K" adalah jumlah jarak dalam kilometer. (2) Tiada apa-apa dalam Peraturan ini yang menghalang Pengarah Ukur dan Pemetaan daripada menggunakan budibicaranya untuk menerima ukuran yang tikaiannya tidak menepati kehendak di atas dengan alasan yang munasabah." — [PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf)
- **[DISAHKAN]** KPUP 6/2009 para 4.12.1 "Tikaian Ukuran" (ms 42–43; L.2121–2147) mengulangi (a)–(c) yang sama. Satu perbezaan: (b) berbunyi "bagi ukuran GNSS" tanpa perkataan "secara statik". — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- **[DISAHKAN]** KPUP 6/2009 4.12.1 iii "Pemberat (Weightage)" (ms 43; L.2150–2169): "Sama ada sesuatu kerja itu boleh diterima oleh sistem juga bergantung kepada pemberat yang ditetapkan di dalam perisian pemprosesan … (a) Bagi bearing, pemberat yang ditetapkan adalah 15 saat; (b) Bagi jarak, pemberat yang ditetapkan adalah 0.010 meter; dan (c) Bagi CRM held fixed, pemberat yang ditetapkan adalah 0.020 meter bagi komponen utaraan dan timuran." — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- **[DISAHKAN]** Para 4.12 (ms 42; L.2112–2118): "Melalui hasil output daripada pelarasan kuasadua terkecil, pegawai kerjaluar atau JTB hendaklah memastikan bahawa ketepatan kerjaluar telah dipenuhi sebelum sesuatu ukuran kadaster dimajukan kepada Pengarah Ukur dan Pemetaan (PUPN) Negeri." — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- **[DISAHKAN]** PUK 2009 Per. 37 (ms 24): "Ketepatan koordinat larasan adalah 0.050 meter." Per. 38(1): "Hasil pelarasan mestilah lulus ujian statistik Chi Square." — [PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf)
- **[DISAHKAN]** Contoh laporan LSA (Lampiran R1–R5, perisian STAR*NET-PRO 6.0.25) menunjukkan status "The Chi-Square Test at 5.00% Level Passed", "Exceeded Lower Bound", "Exceeded Upper Bound" dan "Adjustment Failed" (L.7963, 8277, 8532, 8590). Para 5.1.4 ii–iii (ms 57): hanya data berstatus "lower bound dan level passed" boleh dimajukan untuk data lodgement. Bagi status upper bound/failed, PUPN boleh menerimanya atas budi bicara dengan justifikasi. — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- **[DISAHKAN — tetapi bukan peraturan]** Satu-satunya sebutan "1:8000" dalam KPUP 6/2009 ialah nota pembangun sistem dalam Lampiran M2 (L.6585): "37 First class survey can have only 1:8000 ratio or less". Nota L.6583 berbunyi "35 First class survey can have only 5% difference or less". Ia ialah nota keterangan medan pangkalan data (kemungkinan medan `Misclosure` dan `Percentage` dalam fail *.acs), bukan peruntukan peraturan. Satu-satunya sebutan "Bowditch" pula ialah L.6659 ("Calculated Value (Min Comp, Bowditch-misclosure or Graphics – scale line)"). — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- **[DIBETULKAN]** Nota terdahulu memetik "10" setiap stesen … maksimum 01'15"" dan "1 dalam 8000 / 1 dalam 4000" sebagai Per. 41 PUK 2009. Rentetan "8000", "4000", "1 dalam" dan "01'15"" tidak wujud dalam teks penuh PUK 2009 (carian grep dibuat pada fail teks penuh). Nilai tersebut berasal daripada PK 3/2003 / PUK 2002 (dibatalkan oleh PKPUP 5/2009 para 7: "Pekeliling Ketua Pengarah Ukur dan Pemetaan Bilangan 3 Tahun 2002 dan Peraturan Ukur Kadaster 2002 adalah dengan ini dibatalkan"). Ukuran ikut PUK 2002 diterima sehingga 31 Disember 2009 (para 6). — [PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf)
- **[DISAHKAN]** Tiada pembezaan bandar/luar bandar untuk had tikaian dalam Per. 41. Pembezaan bandar/luar bandar wujud hanya untuk kekerapan tutupan (Per. 21(2)) dan had anjakan tanda lama (Per. 39(2)). — [PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf)

### Inferences
- "15"√n" tidak dilabel secara eksplisit sebagai tikaian bearing/sudut. Konteksnya (unit saat, n = bilangan stesen) menunjukkan ia ialah had tikaian bearing (sudut) terabas. Ini inferens kuat tetapi tidak dinyatakan perkataan demi perkataan. Contoh had: n = 9 → 45"; n = 25 (maksimum stesen sebelum tutupan, Per. 20(2)) → 75" = 01'15".
- Aplikasi mod "eKadaster/PUK 2009" patut menyemak `|tikaian_bearing| ≤ 15"·√n`. Tikaian lurus 1:x boleh dipaparkan sebagai maklumat (dan sebagai mod warisan PUK 2002: 1:8000/1:4000), tetapi tidak sebagai kriteria lulus/gagal rasmi PUK 2009. Kriteria rasmi ialah LSA + Chi-Square (5%) + ketepatan koordinat 0.050 m.
- Pemberat a priori LSA yang patut digunakan untuk meniru sistem JUPEM: σ_bearing = 15", σ_jarak = 0.010 m, σ_CRM tetap = 0.020 m (U & T).

### Gaps
- **[PERLU DISAHKAN]** Sama ada "n" termasuk stesen tutup/datum, dan sama ada 15"√n dikenakan pada setiap gelung tertutup atau keseluruhan rangkaian. Teks tidak menyatakannya.
- Darjah kebebasan dan had Chi-Square yang tepat bergantung pada perisian. Contoh R1 menunjukkan bound 0.522/1.480, dan R2/R3 menunjukkan 0.685/1.315.

## 2. Tanda lama (Per. 39), tutupan ke CRM (Per. 20/21) dan syarat datum (Per. 17)

### Takeaway
Dalam PUK 2009, **Per. 39 ialah semakan anjakan vektor koordinat berbanding NDCDB (0.050 m bandar/pekan/pembangunan baru; 0.10 m kawasan lain)**, bukan toleransi bearing 01'/30" dan jarak 0.015/0.006 m. Per. 43 dan Per. 44 bukan toleransi. Tutupan dibuat ke CRM/tanda lama sah setiap 25 stesen atau 1 km (bandar) / 2.5 km (luar bandar). Datum memerlukan ≥2 CRM berjarak ≥30 m (≥75 m untuk RTK dua initialisasi), atau 2 tanda NDCDB ≥40 m.

### Cited Findings
- **[DISAHKAN] [DIBETULKAN]** PUK 2009 Per. 39 "Tentusah Kedudukan Tanda Sempadan Lama" (ms 27; L.1478–1487): "(1) Perbandingan dengan koordinat NDCDB dibuat bagi memastikan bahawa tanda-tanda sempadan lama yang digunakan bagi ukuran tidak berganjak dengan ketara dari kedudukan asalnya. (2) Had anjakan vektor tanda sempadan yang dibenarkan adalah 0.050 meter bagi kawasan bandar/pekan serta pembangunan baru manakala bagi kawasan lain had anjakan vektor adalah 0.10 meter." Teks "bearing 01' dan jarak 0.015 meter … bearing 30" dan jarak 0.006 meter setiap 20 meter" yang dipetik nota terdahulu sebagai "Per. 39(2) PUK 2009" tiada dalam PUK 2009. Ia kemungkinan teks PUK 2002 / PK 3/2003. — [PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf)
- **[DISAHKAN]** Per. 40 (ms 27–28): "(1) Nilai asal koordinat NDCDB adalah digunapakai sekiranya tanda-tanda sempadan yang berganjak tidak melebihi had … Peraturan 39. (2) Tanda-tanda sempadan yang hilang atau berganjak melebihi had … perlu ditanam pastian mengikut nilai asal koordinat NDCDB." — [PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf)
- **[DISAHKAN]** KPUP 6/2009 para 4.14.1 (ms 44) mengulang had 0.050/0.10 m. Para 4.14.2 menambah: "Had anjakan tiga (3) tanda lama bagi tujuan tanam pastian hendaklah separuh (1/2) daripada had maksima anjakan vektor tanda sempadan yang dibenarkan" (iaitu 0.025 m bandar / 0.05 m lain-lain). Lampiran R6 item 11 mengulang "tidak melebihi 0.050m bagi kawasan bandar … 0.100m bagi kawasan lain". Lampiran O Jadual 1 mengira perbezaan sebagai jarak vektor √(ΔU²+ΔT²) (cth. stn 6: 0.073 m). — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- **[DISAHKAN]** KPUP 6/2009 para 4.17 (ms 46): bagi kawasan yang ukuran dahulunya "kelas tiga (3) dan ke bawah", tanda diterima sebagai berkedudukan asal kecuali ada perbezaan ketara. Ukuran demarkasi mempunyai kriteria khas. — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- **[DISAHKAN] [DIBETULKAN]** Per. 43 PUK 2009 ialah "Pindaan Pelan Akui" (ms 31) dan Per. 44 ialah "Pelan Akui Bagi Ukuran Semula" (anotasi "Sempadan lot … telah disahkan pada … dalam fail …"; ms 32). Kedua-duanya bukan toleransi tanda lama atau kekerapan tutupan. — [PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf)
- **[DISAHKAN]** Kekerapan tutupan. Per. 20(2) (ms 14): "Terabas hendaklah ditutup kepada stesen CRM berdekatan atau tanda-tanda lama yang disahkan di dalam kedudukan asal tidak melebihi 25 stesen atau kawalan bearing dilakukan dengan cerapan astronomi." Per. 21(2)(b): "Bagi kawasan bandar … bagi setiap 25 stesen terabas atau 1 km, yang mana lebih dahulu dicapai." Per. 21(2)(c): "Bagi kawasan luar bandar … bagi setiap 25 stesen terabas atau 2.5 km, yang mana lebih dahulu dicapai." Per. 20(3): kawasan pembangunan baru (perumahan dan komersial) perlu stesen CRM "dengan grid maksimum bersela 500 meter x 500 meter". KPUP 6/2009 para 4.2.2 i–ii (ms 29) mengulang perkara yang sama. — [PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf); [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- **[DISAHKAN]** Datum. Per. 17 (ms 12–13): datum hendaklah terdiri daripada:
  - (1)(a) ≥2 CRM baru berjarak ≥30 m, dicerap serentak dengan MyRTKnet (tanda pertama) + statik (tanda kedua);
  - (b) ≥2 CRM baru ≥30 m, statik serentak kedua-duanya;
  - (c) ≥2 CRM baru ≥30 m, MyRTKnet kedua-dua tanda dalam satu initialisasi (KPUP 6/2009 4.1.1(c) menambah: "Proses yang sama perlu diulang dalam initialisasi kedua");
  - (d) ≥2 CRM baru ≥75 m, MyRTKnet masa hakiki dalam dua initialisasi;
  - (e) jika dua CRM lama digunakan, dibuktikan dengan tanda ketiga (sudut & jarak) dari CRM lama atau NDCDB;
  - (2) dua tanda NDCDB berjarak ≥40 m yang dibuktikan dengan ukuran terus/terabas + cerapan astronomi untuk azimut atau cerapan MyRTKnet;
  - (3) dua tanda NDCDB bersebelahan yang diperakui dan dibuktikan dengan tanda ketiga.
  — [PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf)
- **[DISAHKAN]** KPUP 6/2009 para 4.1.4 "Syarat-syarat Datum" (ms 28; L.1511–1515): "Jarak garisan yang akan dijadikan sebagai datum hendaklah melebihi 30 meter dan memenuhi had anjakan yang dibenarkan seperti dinyatakan pada Peraturan 39(2), PUK 2009, manakala sudut dalaman di antara dua garisan yang diperolehi mengikut prosedur 4.1.1 (iii) hendaklah tidak melebihi 10"." Oleh itu, had 10" di sini ialah semakan sudut bagi datum dua tanda NDCDB + tanda ketiga, bukan had per stesen. Para 4.1.1 ii juga menyatakan cerapan MyRTKnet "hanya untuk membuktikan tanda sempadan berada dalam kedudukan asal … tetapi nilai bearing dan jarak yang terhasil tidak digunapakai". — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- **[DISAHKAN]** KPUP 6/2009 para 4.3.2–4.3.3 (ms 31): ukuran boleh bermula dari ≥2 CRM yang merentasi kawasan. Di kawasan tanpa NDCDB, kawasan ukuran kelas 3/demarkasi, atau kawasan bukan R&R, ukuran mesti bermula dengan ≥2 CRM "serta perlu diikat kepada satu tanda lama atau satu lagi tanda CRM". R6 item 12: "Asas koordinat adalah dari stesen CRM atau NDCDB (senaraikan 2 tanda CRM atau 3 tanda NDCDB yang digunakan untuk kawalan)". — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- **[DISAHKAN]** Kriteria pelarasan. Per. 35(2): "Bagi pelarasan Kekangan Minimum, hanya dua stesen CRM atau dua tanda lama dari NDCDB sahaja diperlukan". Per. 35(3): "Bagi pelarasan Kekangan Maksimum, tiga atau lebih stesen CRM atau tanda lama dari NDCDB yang bertaburan seimbang di kawasan kerja diperlukan". — [PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf)
- **[DISAHKAN]** Toleransi lapangan lain dalam KPUP 6/2009:
  - 4.3.5: bearing direkod ke 01".
  - 4.3.6: beza penyilang kiri–kanan ≤ 20".
  - 4.3.7: sudut pugak pertama setiap hari, beza penyilang ≤ 01'.
  - 4.4.2: jarak direkod ke 0.001 m, beza penyilang ≤ 0.005 m.
  - 4.4.4: DFT, beza jarak Total Station vs jarak kiraan dua CRM ≤ 0.020 m (jarak CRM digunakan).
  - 4.4.5: semakan harian ≤ 10 mm.
  - 4.5.2 iii(c): tanda on-line, beza bearing dikira vs asal ≤ 20".
  - 4.2.3: radiasi ≤ 300 m, single-leg.
  - Per. 26: sela tanda ≤ 300 m (saling nampak) / 200 m; perentas lengkung ≤ 0.2 m; jarak minimum antara tanda 0.1 m.
  — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf); [PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf)

### Inferences
- Semakan tanda lama dalam aplikasi mod PUK 2009: `d = √(ΔU²+ΔT²)` antara koordinat terlaras dan NDCDB. Lulus jika d ≤ 0.050 m (bandar/pekan/pembangunan baru) atau ≤ 0.100 m (lain-lain). Untuk tiga tanda lama yang dijadikan asas tanam pastian, gunakan separuh had.
- Semakan bearing/jarak 01'/30"/0.015 m/0.006 m per 20 m boleh dikekalkan hanya sebagai mod "PUK 2002 (warisan)".
- Amaran tutupan: kira stesen dan jarak kumulatif sejak kawalan terakhir. Beri amaran jika > 25 stesen atau > 1 km (bandar) / 2.5 km (luar bandar).

### Gaps
- **[PERLU DISAHKAN]** Teks PUK 2002 / PK 3/2003 untuk nilai warisan 01'/30" tidak dibaca daripada sumber primer.
- Lampiran O merujuk "Peraturan 18, PUK 2009" untuk datum, sedangkan datum ialah Per. 17 (Per. 18 = Sistem Unjuran). Ini kesilapan rujukan dalam dokumen asal.

## 3. Pembundaran / paparan bearing, jarak, koordinat dan keluasan; had keluasan Per. 38(4)

### Takeaway
Bearing dicerap dan dilaras ke **01"**, tetapi **dipaparkan pada Pelan Akui ke 10"**. Jarak ke **0.001 m**. Koordinat ke **0.001 m** (3 titik perpuluhan). Keluasan dijana daripada NDCDB ke 0.1 m² dan dipaparkan mengikut jadual Per. 38(3). Had perbezaan luas ialah Per. 38(4)(a).

### Cited Findings
- **[DISAHKAN]** KPUP 6/2009 para 4.11.2: "Bearing muktamad hendaklah dilaraskan kepada 01" terhampir." Para 4.11.3: "Jarak muktamad hendaklah dilaras kepada 0.001 meter terhampir." (ms 42; L.2098–2103) — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- **[DISAHKAN]** KPUP 6/2009 para 5.2.2 i(h) (ms 61; L.2917–2919), maklumat Pelan Akui: "nilai bearing dan jarak hendaklah dijana dalam bentuk tabulasi serta ditunjukkan kepada 10" bagi bearing dan 0.001 meter terhampir bagi jarak". Para 5.2.2 i(g): "nilai-nilai koordinat bagi dua tanda penjuru ekstrim lot kepada 0.001m terhampir". — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- **[DISAHKAN]** PUK 2009 Per. 36(2): "Koordinat pelarasan hendaklah dikira dan ditunjukkan kepada tiga titik perpuluhan." KPUP 6/2009 5.1.1 v(b): "Koordinat bagi setiap titik hendaklah dihitung dan ditunjukkan kepada 0.001 meter terhampir." Per. 42(2): "Nilai bearing dan jarak hendaklah dijana daripada koordinat NDCDB." — [PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf); [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- **[DISAHKAN]** Ofset: KPUP 6/2009 4.18.2: cerapan bearing dan jarak "memadai dibuat pada satu (1) penyilang sahaja kepada 01' terhampir". — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- **[DISAHKAN]** PUK 2009 Per. 38(3) Keluasan (ms 25–26):
  - (a) "Luas lot hendaklah dijana daripada NDCDB kepada 0.1 meter persegi terhampir."
  - (b) Dalam hektar: (i) ≤ 1 ha → 0.0001 ha; (ii) > 1 ha dan ≤ 10 ha → 0.001 ha; (iii) > 10 ha → 0.01 ha.
  - (c) Lot bukan dalam hektar ditunjuk dalam m² "digenapkan kepada meter persegi terhampir"; pecahan lot < 1 m² ke 0.1 m².
  - (d) Hektar bagi lot pertanian, dan bagi lot perumahan/bangunan/perusahaan/perindustrian/bandar/pekan yang > 2 ha.
  - (e) m² bagi lot jenis tersebut yang < 2 ha.
  - (f) Strata: petak dan aksesori dengan penskalaan, ke m² terhampir; petak tanah berdasarkan nilai ukuran, ke m².
  - (g) Isipadu stratum dihitung ke 0.1 m³ dan ditunjuk ke m³.
  — [PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf)
- **[DISAHKAN]** Per. 38(4)(a) (ms 26–27): "Dalam keadaan biasa, perbezaan luas ukuran yang dibenarkan berbanding keluasan yang diluluskan dalam Permintaan Ukur hendaklah - (i) tidak melebihi 5% bagi luas di bawah 40 hektar; (ii) tidak melebihi 2 hektar bagi luas antara 40 hektar dan 200 hektar; dan (iii) tidak melebihi 1% bagi luas melebihi 200 hektar." Per. 38(4)(b): perbezaan melebihi had dimaklumkan kepada Pengarah Ukur dan Pemetaan. Jika ketara, perkara itu dirujuk kepada Pihak Berkuasa Negeri melalui Pentadbir Tanah. KPUP 6/2009 4.13.2 menambah: had ini "tidak terpakai dalam keadaan di mana lot yang diukur dilingkungi oleh sempadan-sempadan lama". — [PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf); [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- **[DISAHKAN]** Format nilai sudut dalam fail ASCII ialah `deg.mmss` (cth. M2 nota 79: "Deg.mmss e.g. 103.3010"; Lampiran O Jadual 2: bearing `225.3247`, `180.3731`). — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)

### Inferences
- Aplikasi: simpan ketepatan penuh dalaman. Paparkan bearing kerja/laras ke 1". Paparkan jadual Pelan Akui ke 10" (bundar ke 10" terhampir, dengan carry darjah/minit). Jarak dan koordinat ke 0.001 m. Luas ikut jadual Per. 38(3).
- Pemilihan baris had luas Per. 38(4) berdasarkan "keluasan yang diluluskan dalam Permintaan Ukur" (teks merujuk luas PU sebagai asas).

### Gaps
- Kaedah pembundaran (half-up vs half-even) tidak dinyatakan dalam mana-mana teks primer.

## 4. Kaedah pelarasan

### Takeaway
**Kuasa dua terkecil (LSA) adalah mandatori** dalam PUK 2009 dan KPUP 6/2009. Bowditch/Transit disebut hanya sebagai kaedah konvensional lama yang digantikan.

### Cited Findings
- **[DISAHKAN]** PUK 2009 Per. 7: "Kaedah bagi pelarasan tikaian hendaklah berdasarkan kepada kaedah yang dibenarkan oleh Jabatan." Per. 33(1) (ms 23): "Kaedah pelarasan data cerapan hendaklah menggunakan kaedah pelarasan kuasadua terkecil." Per. 35(1): "Cerapan bearing dan jarak mendatar akan digunakan untuk tujuan pelarasan." Per. 36(1): output pelarasan mengandungi "cerapan terlaras, koordinat terlaras berserta kejituannya, analisis statistik dan grafik ralat elips." — [PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf)
- **[DISAHKAN]** KPUP 6/2009 para 2.1 (L.369–377): eKadaster "melibatkan rombakan daripada proses kerja ukuran konvensional Bowditch dan Transit kepada Survey Accurate Coordinate melalui Pelarasan Ganda Dua Terkecil". Para 4.11.1 mengulang kewajipan LSA. Para 5.1.1 i: pelarasan "hanya dibenarkan kepada pengguna yang berdaftar dengan JUPEM, menggunakan Sistem Pemprosesan Berpusat … secara atas talian". Para 5.1.1 iii: pengguna "hendaklah menetapkan fixed point dan ditunjukkan di dalam fail *.tps". — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- **[DISAHKAN]** Fail Corrections (*.cor) dan Bearing Close Statement (*.bcs) masih wujud dalam format ASCII. Medan `DiffBearing`, `TotalOccStn` dan `CorrPerStn` disertai nota M2 "Correction per stone. DiffBearing/TotalOccStn" (L.6587). Ini menunjukkan semakan/pembetulan tutupan bearing secara agihan sama rata per stesen diduduki masih direkod, walaupun pelarasan muktamad ialah LSA. — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- **[DIBETULKAN]** Kenyataan nota terdahulu, "pelarasan tikaian bearing dan jarak … Bowditch, … koordinat … Transit", ialah teks PK 3/2003 (dibatalkan), bukan PUK 2009 / KPUP 6/2009.

### Inferences
- Aplikasi boleh mengekalkan Bowditch untuk semakan pra-hantar / pendidikan dan mengira "bearing close statement" (beza bearing / bilangan stesen diduduki). Hasil "rasmi" yang meniru JUPEM perlu LSA 2D dengan pemberat 15" / 0.010 m / 0.020 m dan ujian Chi-Square 5%.

### Gaps
- Model LSA tepat (sentering, ppm, skala) yang digunakan oleh Sistem Pemprosesan Berpusat tidak diterangkan. Contoh R1 menggunakan tetapan contoh STAR*NET (FeetUS), bukan tetapan JUPEM.

## 5. Format fail JUPEM ASCII eKadaster (Lampiran M1/M2) dan cerapan matahari (Lampiran K)

### Takeaway
Total station menghasilkan **16 fail JUPEM ASCII**. Empat daripadanya mandatori untuk pelarasan: *.fbk, *.coo, *.tps dan *.sob (jika ada). Yang lain dihantar walaupun NULL. M1 memberikan susunan medan dan saiz medan (aksara). Pemisah medan dinyatakan hanya untuk *.tps ("crlf delimitered", rekod T/B/C/L/K, berakhir "END"). Contoh dalam M2 menunjukkan pemisah koma. Tiada fail bernama "*.crm" untuk total station; *.crm ialah fail GNSS.

### Cited Findings
- **[DISAHKAN]** KPUP 6/2009 para 4.7.1 (ms 39; L.1967–1986), senarai fail JUPEM ASCII: field book (*.fbk), corrections (*.cor), solar observation (*.sob), bearing close statement (*.bcs), area comparison (*.acs), deduced field data (*.ncp), traverses (*.tps), fahrasat (*.fah), coordinates information (*.coo), EDM test (*.edm), topography (*.tpo), job details (*.job), lot details (*.lot), bearing distance & coordinates (*.bdy), old value (*.po), base line (*.bln). Para 4.7.3 (fail JUPEM GNSS): *.crm, *.pot (CRM Point), *.crd (checkroll), *.dry (diari), *.fah, *.gnss, *.tpo, RINEX/V-RINEX (*.0xo), raw (*.T01, *.dat), *.jxl, RTGA (*.html), *.dc, PVM (*.html), eVRSCal (*.html). Para 5.1.1 ii (ms 50): mandatori untuk pelarasan terabas ialah *.fbk, *.coo, *.tps dan *.sob (jika ada). Para 5.1.2 ii (GNSS penuh): *.crm, *.pot, *.crd, *.dry, *.fah, *.tps. Lampiran R6 item 3: "16 ASCII + *.LST + *.prj + *.xml". Para 4.10.2: JTB menandatangani fail secara berdigit. — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- **[DISAHKAN]** Lampiran M1 "Struktur Fail JUPEM ASCII" (L.6414–6515). Susunan medan, dengan saiz (aksara) dan Null (Y/N):
  - **EDM (*.edm):** InstNo 50 N, Negeri 2 N, SurveyorIC 50 N, Location 50 Y, Code 1 N, JUBLID 10 Y, PillarFrom 2 N, PillarTo 2 N, StdPillarDist 10 N, InstPillarDist 10 N, DistanceDiff 10 N, SumDiff 10 N, ObsTime 6 (hhmmss) N, ObsDate 8 (yyyymmdd) N, Temp 10 N, Updated 8 N.
  - **Fahrasat (*.fah):** FileName 10, FileNo 20, SurveyType 2, Negeri 2, Daerah 2, Mukim 2, Seksyen 3, Lot 7, SurveyorIC 50, StartDate 8, EndDate 8, InstNo 50, Remarks 50 (Y).
  - **Fieldbook (*.fbk):** FileName 10, FileNo 20, StnFromNo 10 Y, StnFromType 10 Y, StnFromSerial 10 Y, OccStnNo 10, OccStnType 10, OccStnSerial 10 Y, StnToNo 10, StnToType 10, StnToSerial 10 Y, CLFrom 8 (deg.mmss) Y, CRFrom 8 Y, CLTo 8, CRTo 8, AvgBearing 8, VAToCL 8, VAToCR 8, SDToCL 10, SDToCR 10, HD 10, ObsDate 8, ObsTime 6, LineCode 2, Remarks 30 Y, ParentFrom 10 Y, ParentTo 10 Y.
  - **Corrections (*.cor):** FileName 10, FileNo 20, StnFromNo 10 Y, OccStnNo 10, StnToNo 10, CorrectionNo 10, ValuePerStone 16, Index 10, CorrectionType 2, StartStation 10, LineCode 2.
  - **Solar Observations (*.sob):** FileName, FileNo, OccStnNo, OccStnType, OccStnSerial, OccCorNorth 12, OccCorEast 12, StnToNo, StnToType, StnToSerial, SurveyorName 50, InstNo 50 Y, Date 8, OBS_NO 2, CL_RO_1, H_CL_SUN_TR, V_CL_SUN_TR, OBS_TIME_1, H_CL_SUN_TL, V_CL_SUN_TL, OBS_TIME_2, H_CR_SUN_TL, V_CR_SUN_TL, OBS_TIME_3, H_CR_SUN_TR, V_CR_SUN_TR, OBS_TIME_4, AVG_TIME, CR_RO, AVG_ZENITH, AVG_H, AVG_RO, REF_COOR, DECLINATION, AZIMUTH_CAL, TRUE_BEARING. Sudut berformat 8 (deg.mmss) dan masa 6 (hhmmss). Lampiran K2 memberikan senarai 36 medan yang sama.
  - **Bearing Close Statement (*.bcs):** FileName, FileNo, StnFromNo, StnFromType, StnFromSerial Y, OccStnNo, OccStnType, OccStnSerial Y, StnToNo, StnToType, StnToSerial Y, ReadBearing 8 (deg.mmss), SReadBearing 8, DiffBearing 8, TotalOccStn 3, CorrNo 3, CorrPerStn 8 (deg.mmss), Remarks 30 Y.
  - **Area Comparison (*.acs):** FileName, FileNo, Negeri 2, Daerah 2, Mukim 2, Seksyen 3, Lot 7, SKLArea 16, PUArea 16, SvyArea 16, Percentage 16, Misclosure 16.
  - **NCP (*.ncp):** OccStnNo 10, OccStnType 10 Y, OccStnSerial 10 Y, StnToNo 10, StnToType 10 Y, StnToSerial 10 Y, FinalBearing 10 (deg.mmss), FinalDistance 10, Remarks 10 Y, LineCode 2 Y.
  - **TPS (*.tps), "crlf delimitered":** ObjectInfo 256, Ordinate GLOB, RecordsDelim 3 ("END").
  - **LOT (*.lot):** UPI 16, CentroidX 12, CentroidY 12, Area 16, Unit 3.
  - **BOUNDARY (*.bdy):** UPI 16, FromMarkDesc 13, FromStnNo 10, FromX 12, FromY 12, FromCoorType 1, Bearing 9, Distance 10, Unit 3, ToMarkDesc 13, ToStnNo 10, ToX 12, ToY 12, ToCoorType 1, Class 1, LineCode 2, ValueCode 2, Plan 12 Y, Remark 12 Y.
  - **JOB (*.job):** SurveyedFileNo 18, CompletedDate 10, CVApprovedDate 10 Y, StartCalVolNo 4 Y, StartPageNo 3 Y, EndCalVolNo 4 Y, EndPageNo 3 Y.
  - **Surveyed Station (*.coo):** FileName 10, FileNo 20, StnNo 10, MarkDesc 10, Serial 10 Y, North 12, East 12, Code 10, Remarks 30 Y.
  - **Topo Offset (*.tpo):** Filename, Fileno, StnFromNo, OccStnNo, StnToNo, Code 5 Y, StringNo 10, Ordered 10, MS1759 10, StnFromNo, StnFromPointKey 40, StnFromType, StnFromSerial, StnFromNorth 12, StnFromEast 12, StnOccNo, StnOccPointKey, StnOccType, StnOccSerial, StnOccNorth, StnOccEast, StnToNo, StnToPointKey, StnToType, StnToSerial, StnToNorth, StnToEast.
  - **PO (*.po):** FileName, FileNo, Plan 12, UPI 16, ApDate 8, Class 1, Bearing 8, Distance 10, Unit 1.
  - **Baseline (*.bln):** FileName, FileNo, StnFromNo Y, OccStnNo, StnToNo, BaseLineNo 10, Index 10, BaseLineType 3, LineCode 2.
  — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- **[DISAHKAN]** Lampiran M2 "Keterangan Format JUPEM ASCII" (L.6516–6679), nota terpilih:
  - Rekod TPS: "T = Traverse e.g. T, 1 / B = Boundary e.g. B, 2 / C = Connection e.g. C, 3 / L = Lot (LotNo, Negeri, Daerah, Mukim/Pekan/Bandar, Seksyen, Area) e.g. L, 2183, 06, 05, 07, 000, 1300.000 / K = Coordinate, R = Rigid, P = Plotting e.g. K, 20, R or K, 20, P"; "For T, B, C, L e.g. 54, 45, 44, 55"; "For K (x, y,,,, unit) e.g. 52475.890, -4142.304,,,, M"; "Fill with "END"".
  - Kod jenis cerapan: "1 = datum, 2 = normal, 3 = on_line, 4 = bering_tutup, 5 = azimuth, 6 = ki, 7 = batal, 8 = offset, 9 = tp, 10 = topo, 11 = dpi, 99 = Cancel".
  - "C = Circle, L = Let[Left], R = Right, RO = Reference Object, V = Vertical, H = Horizontal, T = Target, A = Angle, S = Slope, D = Distance" (menerangkan nama medan CL/CR/RO/SD/VA).
  - Kod negeri: "01 = Johor, 02 = Kedah, 03 = Kelantan, 04 = Melaka, 05 = Negeri Sembilan, 06 = Pahang, 07 = Pulau Pinang, 08 = Perak, 09 = Perlis, 10 = Selangor, 11 = Terengganu, 14 = Wilayah Persekutuan KL".
  - Kelas: "1 = First Class, 2 = Second Class, 3 = Third Class, D = Demarcation".
  - Unit luas: "A = Acre, F = Squere Feet, H = Hectare, M = Square Meter, R = Acre.rod.poles".
  - Unit panjang: "F = Feet, L = Link, I = Inch, D = Depa (Kelantan); 1F = .3048 M; 1L = .201168 M".
  - Nama fail ikut No. Fail, cth. "PUSEL12-2002.job"; FileName + FileNo, cth. "PUPWP12/2002".
  - "Correction per stone. DiffBearing/TotalOccStn".
  — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- **[DISAHKAN]** Lampiran K "Tatacara Penentuan Azimut Dengan Cerapan Matahari" (L.5949–6183):
  - Altitud matahari "sekurang-kurangnya 10º".
  - "Sekurang-kurangnya dua (2) set cerapan yang berterusan, dengan setiap set cerapan mengandungi dua (2) purata ke tengah matahari di penyilang kiri dan kanan. Set ketiga (3) hendaklah diambil sekiranya perbezaan bearing grid antara set pertama (1) dan set kedua (2) melebihi 10"."
  - Jarak stesen ke tanda rujukan ≥ 30 m.
  - Waktu direkod ke 1 minit, dan bacaan mengufuk/pugak ke 01".
  - "Waktu Universal cerapan = Purata waktu tempatan cerapan – 8j 00m".
  - Pembetulan biasan & bedalihat (formula kabur dalam ekstrak teks).
  - Sudutistiwa daripada Almanak Ukur Malaysia (UTM), secara interpolasi atau polinomial δ = a0 + a1x + … + a4x⁴ dengan x = d/32.
  - Latitud stesen: Φs = [(±Koordinat origin − ±Koordinat stesen) × (0.03256/3600) + Φo].
  - Tirusan = [(±origin − ±stesen) × (0.03246/3600) × sin Φs].
  - Cos(Az) = (sin δ − sin Φ sin α)/(cos Φ cos α).
  - Pembetulan aras = a/8 (ΣR − ΣL) tan α.
  - "Bearing Grid = Purata TR + Az − Purata ke Matahari ± Aras ± Tirusan".
  - Para 4.4: "Perbezaan hitungan bearing grid di antara dua (2) set cerapan hendaklah tidak melebihi 10", manakala purata bearing grid antara dua (2) set hendaklah dikira kepada 01" terhampir."
  - R6 item 9(c) menambah: "Perbezaan purata azimut yang dicerap dan dihitung oleh sistem tidak melebihi 10"."
  — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)

### Inferences
- Semua had "10"" dalam KPUP 6/2009 berkaitan dengan (i) sudut semakan datum tiga tanda (4.1.4), dan (ii) cerapan matahari (beza antara set, dan beza purata cerapan vs sistem). Tiada had "10" per stesen" untuk tikaian terabas.
- Pengeksport aplikasi boleh menjana *.coo dan *.fbk mengikut susunan medan M1, dengan sudut `deg.mmss`, tarikh `yyyymmdd` dan masa `hhmmss`. *.tps menggunakan rekod berbaris (CRLF) dengan nilai dipisah koma (berdasarkan contoh M2) dan diakhiri `END`.

### Gaps
- **[PERLU DISAHKAN]** Pemisah medan (koma? panjang tetap?) untuk fail selain *.tps tidak dinyatakan secara eksplisit. Saiz "Type (Char)" mungkin saiz maksimum medan pangkalan data, bukan lebar lajur tetap.
- **[PERLU DISAHKAN]** Nombor superskrip nota dalam M1 tidak sepadan dengan penomboran nota M2 (cth. `Misclosure`¹⁹ vs nota 37 "1:8000"). Dalam nota ini padanan dibuat berdasarkan kandungan.
- Lampiran M3 hanya mengandungi definisi RINEX 2.10, tanpa contoh fail ASCII total station. Tiada contoh fail *.fbk/*.coo sebenar ditemui.
- Fail CRM untuk total station: tiada. *.crm/*.pot hanya dalam set fail GNSS, dan struktur medannya tidak diberikan dalam M1.

## 6. Penyata tutupan / buku kerja luar dan Pelan Akui

### Takeaway
Rekod cerapan mesti berdigit terus daripada alat dan dihantar atas talian. Kemasukan manual dilarang. Tiada borang buku kerja luar kertas. "Close statement" diwujudkan sebagai fail *.bcs (bearing) dan *.acs (keluasan).

### Cited Findings
- **[DISAHKAN]** PUK 2009 Per. 19 (ms 13–14): "(1) Semua cerapan di lapangan hendaklah direkod dalam bentuk berdigit dan hantar ke Jabatan secara online. (2) Rekod cerapan hendaklah menunjukkan:- (a) nama Pegawai Ukur atau Juruukur Tanah Berlesen. (b) cerapan yang diperolehi dari lapangan dan nilai pelarasan mengikut Peraturan 21. (c) maklumat-maklumat lain yang diperlukan oleh Jabatan. (3) Juruukur Tanah Berlesen hendaklah menandatangani secara berdigit rekod cerapan serta merekodkan tarikh cerapan tersebut." Per. 9(1): "Sebarang pindaan bagi membuat pembetulan data cerapan adalah ditegah sama sekali. Data cerapan yang silap hendaklah dicerap semula." Per. 21(2)(a): "Bearing dan jarak dibaca dengan menggunakan penyilang kiri dan kanan." — [PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf)
- **[DISAHKAN]** KPUP 6/2009 4.6.1–4.6.3: rekod berdigit "secara terus daripada peralatan ukur". Rekod mesti mengandungi nama PU/JTB, data mengikut format 4.7 dan maklumat kalibrasi alat yang dimuat turun daripada sistem. 4.4.3: "Sebarang kemasukan data secara manual (key-in) adalah dilarang sama sekali." 4.8.3: nombor stesen integer, berturutan mengikut susunan cerapan, dan digunakan sekali sahaja setiap ukuran. 4.3.4: penyilang kiri didahulukan. — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- **[DISAHKAN]** KPUP 6/2009 5.2.2 ii (ms 61–62), ruangan teks Pelan Akui: penunjuk utara; nama negeri; daerah/jajahan; mukim/bandar/pekan; nombor seksyen; nombor lot; skala; nombor PA terdahulu (ukuran semula); nombor lot asal dan nombor PA (pecah sempadan dsb.); sejarah lot; nombor fail ukur; nombor fail Pejabat Tanah; nombor Peta Kadaster; "Diluluskan" dan nama PUPN; nombor PA; 2D Barcode. Sijil JTB 5.2.3: "Saya … seorang Juruukur Tanah yang dilesenkan di bawah Akta Juruukur Tanah Berlesen 1958 (Akta 458), memperakui bahawa pengukuran telah dijalankan dan ditanda di atas tanah oleh saya atau di bawah arahan saya sendiri secara langsung di lapangan pada … haribulan …, 20 … semata-mata mengikut Peraturan–peraturan Juruukur Tanah Berlesen. Bahawa saya bertanggungjawab sepenuhnya ke atas salah betulnya ukuran ini." — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- **[DISAHKAN]** Kalibrasi (R6 item 6): tempoh sah EDM 6 bulan dan GNSS 12 bulan. Beza kalibrasi EDM vs jarak piawai ≤ 0.010 m. GNSS ≤ 0.030 m (U/T) dan 0.060 m (tinggi). — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)

### Inferences
- Laporan "buku kerja luar" aplikasi sebaiknya meniru medan *.fbk (StnFrom/Occ/To, CL/CR From/To, AvgBearing, VA CL/CR, SD CL/CR, HD, tarikh/masa, LineCode, Remarks). Penyata tutupan meniru *.bcs (ReadBearing, SReadBearing, DiffBearing, TotalOccStn, CorrPerStn) dan *.acs (SKLArea, PUArea, SvyArea, Percentage, Misclosure).

### Gaps
- Contoh grafik format PA (Lampiran S1–S4) tidak boleh dibaca daripada ekstrak teks.

## 7. Adakah PKPUP 12/2021 (Peraturan Ukur Geomatik 2021) mengubah toleransi kadaster?

### Takeaway
**PERLU DISAHKAN.** PDF tidak dapat dimuat turun (UTM: pautan mati; JUPEM: hos disekat). Snippet carian menunjukkan PUG 2021 diedarkan dan dikuatkuasakan melalui pekeliling sehingga diwartakan, dan mengandungi definisi seperti CRM. Tiada bukti bahawa ia menggantikan PUK 2009 atau mengubah Per. 39/41.

### Cited Findings
- PUG 2021 diedarkan melalui PKPUP Bil. 12/2021: "Pekeliling ini bertujuan untuk mengedarkan Peraturan Ukur Geomatik 2021 serta menguatkuasakan peraturan-peraturan yang termaktub". "Sehingga ianya diwartakan, Peraturan Ukur Geomatik 2021 adalah dikuatkuasakan melalui Pekeliling ini". Ia disokong pekeliling-pekeliling KPUP lain. Struktur sekurang-kurangnya 31 peraturan hingga Bab X Pengecualian (snippet carian sahaja). — [PKPUP 12/2021, salinan UTM](https://people.utm.my/tlchoon/wp-content/uploads/sites/891/2022/10/pkpup-12_2021-peraturan-ukur-geomatik-2021.pdf) (pautan kini mati, 301 ke laman utama); [JUPEM](https://www.jupem.gov.my/jupem18a/assets/uploads/files/pekeliling/98dfb-pkpup-12_2021-peraturan-ukur-geomatik.pdf)
- PUK 2009 Per. 2 dan PKPUP 5/2009 para 1 menyatakan PUK 2009 terpakai bagi ukuran kadaster di Semenanjung dan WP KL, Putrajaya dan Labuan. — [PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf)

### Inferences
- Berdasarkan nama ("Geomatik", 31 peraturan) dan pemisahan ukur geomatik daripada ukur hakmilik dalam pindaan P.U.(A) 309/2024 (lihat pekeliling_peraturan.md), PUG 2021 berkemungkinan besar meliputi ukur bukan-hakmilik (topografi, kejuruteraan, utiliti dan sebagainya) dan tidak menggantikan PUK 2009 untuk ukuran hakmilik. Ini inferens dan **PERLU DISAHKAN**.

### Gaps
- Teks penuh PKPUP 12/2021 diperlukan. Ia boleh dimuat naik oleh pengguna, seperti PKPUP 5/2009 dan KPUP 6/2009, atau dibaca setelah www.jupem.gov.my dibenarkan dalam rangkaian sesi.
- Sama ada mana-mana pekeliling selepas 2009 (cth. PKPUP 2/2021 sistem rujukan koordinat, PKPUP 5/2021 GNSS) mengubah had GNSS Per. 41(1)(b) atau prosedur CRM belum disemak.
