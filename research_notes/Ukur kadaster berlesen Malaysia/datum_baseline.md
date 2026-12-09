# Datum, sistem koordinat & kawalan bearing/garis dasar untuk ukur kadaster Malaysia (Semenanjung)

> Methodology note: WebFetch was blocked in this session for every host tried (people.utm.my, jupem.gov.my, epsg.io), so every finding below comes from search-result snippets/summaries of the cited pages, not full-text reads. The search engine sometimes paraphrased; numbers taken from secondary sources (lecture notes, Scribd, blogs) are marked **PERLU DISAHKAN**. The primary JUPEM PDFs to verify against are listed with each item. To read them in full, people.utm.my, www.jupem.gov.my and epsg.io must be allowed in the session's network settings.

## 1. Sistem koordinat: Cassini-Soldner negeri, RSO, GDM2000, CCS. Mana yang wajib untuk koordinat kadaster?

### Takeaway
Datum geodetik rasmi ialah GDM2000 (GRS80/ITRF2000), dilancarkan oleh JUPEM pada 26 Ogos 2003. Koordinat kadaster di Semenanjung disimpan dalam **Cassini-Soldner negeri berasaskan GDM2000** (sistem kadaster berkoordinat / CCS, NDCDB, eKadaster). Peninsular RSO (GDM2000) pula digunakan untuk pemetaan topografi dan kejuruteraan, bukan untuk kadaster. Asalan negeri ditakrif semula dalam PKPUP 3/2009, menjadi "GDM2000 (2009)". Aplikasi perlu menyokong 9 grid Cassini negeri (EPSG 3377–3385) dan RSO (EPSG 3375), serta mengenal pasti versi datum (GDM2000 asal lawan GDM2000 (2009)) bagi setiap set data.

### Cited Findings
- JUPEM melancarkan GDM2000 pada 26 Ogos 2003 sebagai datum rujukan geodetik baru yang seragam bagi ukur dan pemetaan di Malaysia — [UTM, Preparation for Cadastre Survey (BM)](https://people.utm.my/tlchoon/wp-content/uploads/sites/891/2023/10/1-Preparation-for-Cadastre-Survey-BM.pdf)
- Unjuran Cassini telah lama digunakan di Semenanjung Malaysia untuk pemetaan kadaster — [UTM search snippet, same doc set](https://people.utm.my/tlchoon/wp-content/uploads/sites/891/2023/10/1-Preparation-for-Cadastre-Survey-BM.pdf)
- CCS (Coordinated Cadastral System) mengkoordinatkan tanda sempadan terpilih kepada GDM2000 menggunakan GPS, dan GDM2000 berasaskan ITRF2000 — [UTM, CCS Malaysia](https://people.utm.my/tlchoon/wp-content/uploads/sites/891/2016/02/CCS-Malaysia.pdf)
- Datum geodetik yang tidak konsisten dalam sistem kadaster dikenal pasti sebagai masalah yang menjadi asas CCS untuk Semenanjung — [UTM paper via CORE](https://core.ac.uk/download/11781792.pdf)
- PKPUP 3/2009 (bertarikh 5 Jun 2009) mempunyai bahagian "Redefinition of State Origins in GDM2000 and GDM2000 (2009)" dan transformasi Cassini-Soldner bagi Semenanjung — [JUPEM PKPUP 3/2009](https://jupem.gov.my/jupem18a/assets/uploads/files/pekeliling/e6846-pkpup3-2009.pdf); [UTM copy PEK 3 2009](https://people.utm.my/tlchoon/wp-content/uploads/sites/891/2015/09/PEK-3-2009.pdf)
- GDM2000 (2009) diterbitkan pada 25 Mei 2009 (data GPS 1 Jan 2006 hingga 30 Apr 2009). Semakan kedua ini dibuat untuk membetulkan anjakan akibat gempa bumi 2007. Asalan sembilan negeri kadaster ditakrif semula untuk eKadaster — [JUPEM PKPUP 3/2021](https://www.jupem.gov.my/jupem18a/assets/uploads/files/pekeliling/d9d1d-pkpup-3-2021.pdf)
  - Catatan: satu blog mengaitkan perubahan ini dengan "gempa bumi di Indonesia". Gempa Sumatera 30 Sep 2009 berlaku *selepas* 25 Mei 2009, jadi ia tidak boleh menjadi punca. Sumber JUPEM menyebut gempa 2007 — [dominoc925 blog](https://dominoc925.blogspot.com/2011/05/convert-between-gdm2000-and-penisular.html)
- Satu kajian Malaysia melaporkan perbezaan "arc-length" kira-kira 13 km antara nilai asalan PKPUP 3/2009 dan nilai asalan GDM2000. Nilai ini dipetik dalam ringkasan carian; konteks/maksud **PERLU DISAHKAN**, mungkin merujuk kepada asalan lama Kertau lawan asalan GDM2000 — [ResearchGate, NDCDB data handling in GIS](https://www.researchgate.net/publication/328683747_INVESTIGATING_THE_NATIONAL_DIGITAL_CADASTRAL_DATABASE_NDCDB_DATA_HANDLING_WITHIN_GIS_APPLICATIONS)
- Pembetulan GDM2000 → GDM2000 (2009) ialah GDM2000 + pembetulan anjakan pada komponen E, N dan U. Snippet menunjukkan sebutan "ZN/30, ZE/30", jadi bentuk formula yang tepat **PERLU DISAHKAN** — [JUPEM PKPUP 3/2009](https://jupem.gov.my/jupem18a/assets/uploads/files/pekeliling/e6846-pkpup3-2009.pdf)
- JUPEM menerbitkan parameter transformasi (anjakan, putaran, skala) untuk PMGSN94 → GDM2000 dan EMGSN97 → GDM2000 — [Scribd, Coordinate Conversion Parameters Malaysia](https://www.scribd.com/doc/310565182/Transformation-Projection-Parameters); [Seminar GDM2000 paper, CORE](https://files01.core.ac.uk/download/pdf/11779867.pdf)

#### Parameter Peninsular RSO (GDM2000), EPSG:3375 — [epsg.org WKT](https://epsg.org/crs/wkt/id/3375); [epsg.io/3375](https://epsg.io/3375)
- Kaedah: Hotine Oblique Mercator (variant A), EPSG 9812
- Pusat unjuran: lat 4°, long 102.25°
- Azimut pada pusat: 323.025796466667°; sudut rectified-to-skew: 323.130102361111°
- Faktor skala pada pusat: 0.99984
- FE 804671 m; FN 0 m; elipsoid GRS80 (a = 6378137, 1/f = 298.257222101)
- Menggantikan Kertau (RSO) / RSO Malaya (EPSG 3167–3168). Skop: "Engineering survey, topographic mapping" (bukan kadaster)
- Faktor skala RSO/BRSO berubah antara 0.99984 dan 1.0016 di seluruh negara, iaitu herotan skala maksimum 1:6250 — [Academia, GDM2000 for Malaysia: implementation and implications](https://www.academia.edu/73581392/Geocentric_Datum_GDM2000_for_Malaysia_implementation_andimplications)

#### Grid Cassini-Soldner negeri (GDM2000), EPSG 3377–3385

| EPSG | Grid | Lat asalan (°) | Meridian tengah (°) | FE (m) | FN (m) | Stesen asalan | Sumber |
|---|---|---|---|---|---|---|---|
| 3377 | Johor | 2.12167974444444 | 103.427936236111 | -14810.562 | 8758.320 | GP58, Institut Haiwan, Kluang | [epsg.io/3377](https://epsg.io/3377), [EPSG 19893](https://epsg.io/19893) |
| 3378 | N. Sembilan & Melaka | PERLU DISAHKAN | PERLU DISAHKAN | 3673.785 | -4240.573 | PERLU DISAHKAN | [epsg.io/3378](https://epsg.io/3378) |
| 3379 | Pahang | PERLU DISAHKAN | PERLU DISAHKAN | -7368.228 | 6485.858 | PERLU DISAHKAN | [epsg.io/3379](https://epsg.io/3379) |
| 3380 | Selangor | PERLU DISAHKAN | PERLU DISAHKAN | -34836.161 | 56464.049 | Bukit Asa (lama) | [epsg.io/3380](https://epsg.io/3380), [epsg.io/4117](https://epsg.io/4117) |
| 3381 | Terengganu | 4.9762852 | 103.070275625 | 19594.245 | 3371.895 | PERLU DISAHKAN | [epsg.io/3381](https://epsg.io/3381) |
| 3382 | Pinang | 5.42151754166667 | 100.344376963889 | -23.414 | 62.283 | PERLU DISAHKAN | [epsg.io/3382](https://epsg.io/3382) |
| 3383 | Kedah & Perlis | PERLU DISAHKAN (≈5°57'52"N) | PERLU DISAHKAN (≈100°38'10"E) | 0 | 0 | TG35, Gunung Perak, Kuala Muda | [epsg.io/3383](https://epsg.io/3383), [epsg.io/4320](https://epsg.io/4320) |
| 3384 | Perak | PERLU DISAHKAN | PERLU DISAHKAN | -1.769 | 133454.779 | PERLU DISAHKAN (satu senarai menyebut TG26, Gunung Larut Hijau, Taiping) | [epsg.io/3384](https://epsg.io/3384) |
| 3385 | Kelantan | 5.97254365833333 | 102.295241669444 | 13227.851 | 8739.894 | PERLU DISAHKAN | [epsg.io/3385](https://epsg.io/3385) |

- Grid lama Kertau 1968 / Johor (EPSG:4390): asalan 2.04258333333333°, 103.562758333333°, FE = FN = 0. Grid GDM2000 Johor menggantikannya dengan asalan di GP58 dan ofset -14810.562 m E, 8758.320 m N — [epsg.io/4390](https://epsg.io/4390); [epsg.io/3377](https://epsg.io/3377)
- Setiap grid GDM2000 negeri menggantikan grid Kertau 1968 yang sepadan (cth. Perak Revised 4397, Selangor 4393, Pahang 4392, Kedah & Perlis 4396) — [epsg.io/3384](https://epsg.io/3384); [epsg.io/3380](https://epsg.io/3380); [epsg.io/3379](https://epsg.io/3379); [epsg.io/3383](https://epsg.io/3383)
- Koordinat GP58: 2°07'18.04708"N. Satu sumber memberi longitud 100°25'40.57045"E, tetapi ini mesti 103°25'40.57045"E kerana sepadan dengan meridian EPSG 3377 iaitu 103.427936° — [Academia GDM2000 paper](https://www.academia.edu/73581392/Geocentric_Datum_GDM2000_for_Malaysia_implementation_andimplications); [epsg.io/3377](https://epsg.io/3377)

### Inferences
- FE/FN bukan sifar dalam grid GDM2000 menunjukkan JUPEM memilih asalan baru supaya nilai koordinat grid lama Kertau lebih kurang kekal. Oleh itu koordinat GDM2000-Cassini dan Kertau-Cassini kelihatan "hampir sama" walaupun sebenarnya berbeza datum. Aplikasi mesti menyimpan tag CRS yang eksplisit pada setiap koordinat dan tidak boleh meneka datum daripada julat nilai.
- Nilai EPSG mungkin mewakili GDM2000 asal atau GDM2000 (2009). Perlu semak nilai mana yang EPSG gunakan berbanding jadual PKPUP 3/2009 sebelum digunakan untuk pelan akui (**PERLU DISAHKAN**).
- Peninsular RSO tidak sesuai untuk pengiraan kadaster kerana skala grid boleh mencapai 1:6250, satu tahap herotan yang tidak boleh diabaikan.

### Gaps
- Latitud/longitud asalan bagi NS&Melaka, Pahang, Selangor, Perak dan Kedah&Perlis (GDM2000) tidak dapat dibaca kerana fetch disekat. Sumber terbaik ialah jadual PKPUP 3/2009 atau WKT epsg.io/epsg.org.
- Tiada kenyataan undang-undang yang dibaca secara penuh yang menyatakan "Cassini GDM2000 wajib". Ia disimpulkan daripada amalan eKadaster/NDCDB. **PERLU DISAHKAN** dalam PUK 2009 / Peraturan Ukur Geomatik 2021 (PKPUP 12/2021).

## 2. "Datum" dalam buku kerjaluar: garisan datum, permulaan dari dua tanda diketahui, semakan bearing & jarak datum serta had terima

### Takeaway
Setiap ukuran kadaster baru mesti bermula dari "datum yang memuaskan". Datum ialah garisan antara tanda sempadan lama (NDCDB) atau stesen CRM yang disemak dari segi bearing dan jarak. Had yang paling kerap dipetik ialah: garisan datum > 30 m, beza sudut antara dua garisan datum ≤ 10" (20" bagi ukuran kelas dua terdahulu), anjakan tanda ≤ 0.050 m (bandar/pekan/pembangunan baru) atau ≤ 0.10 m (kawasan lain). Dalam persekitaran eKadaster, datum perlu terdiri daripada **3 tanda** (CRM atau tanda NDCDB), bukan 2. Semua nilai ini berasal dari sumber sekunder: **PERLU DISAHKAN** terhadap PUK 2009 (PKPUP 5/2009) dan KPUP 6/2009.

### Cited Findings
- "Setiap kerja ukuran baru hendaklah dilaksanakan berasaskan datum yang memuaskan". Datum boleh menggunakan stesen CRM atau tanda sempadan ukuran terdahulu (dua tanda bersebelahan) — [UTM, Cadastral Survey and Regulations Field (BM)](https://people.utm.my/tlchoon/wp-content/uploads/sites/891/2023/10/14-Cadastral-Survey-and-Regulations-Field-BM.pdf)
- Had datum: jarak garisan datum melebihi 30 m (PKPUP 5 & 6/2009). Sudut antara dua garisan datum tidak melebihi 10", atau 20" bagi ukuran kelas dua terdahulu — [UTM Field BM notes](https://people.utm.my/tlchoon/wp-content/uploads/sites/891/2023/10/14-Cadastral-Survey-and-Regulations-Field-BM.pdf) (**PERLU DISAHKAN**)
- Garisan datum mesti melebihi 30 m dan memenuhi had anjakan di bawah Peraturan 39(2), dengan sudut dalaman antara dua garisan ≤ 10". Datum perlu menggunakan NDCDB atau tanda CRM — [JUPEM PKPUP 5/2009 (PUK 2009)](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf) (snippet OCR, **PERLU DISAHKAN**)
- Had anjakan vektor tanda sempadan: 0.050 m bagi bandar, pekan dan pembangunan baru; 0.10 m bagi kawasan lain — [JUPEM PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf) (**PERLU DISAHKAN**)
- Tanda hilang atau berganjak melebihi had perlu ditanam pastian (ganti). Ofset menggantikan tanda lama dibuat sedekat mungkin dengan stesen dan tidak melebihi 300 m dari koordinat asal NDCDB. Jarak minimum antara tanda sempadan ialah 0.1 m — [JUPEM PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf) (**PERLU DISAHKAN**)
- Dalam eKadaster, "datum ukuran hendaklah terdiri daripada 3 tanda CRM" yang mematuhi pekeliling. Datum yang asalnya menggunakan CRM perlu ditukar kepada tiga tanda sempadan NDCDB (teks berpecah) — [JUPEM pekeliling 1bf1e-9](https://www.jupem.gov.my/jupem18a/assets/uploads/files/pekeliling/1bf1e-9.pdf); [Garis Panduan eKadaster 2009 (dokumen.tips copy)](https://dokumen.tips/documents/garis-panduan-amalan-kerja-ukur-kadaster-dalam-persekitaran-.html) (**PERLU DISAHKAN**)
- Ukuran dalam persekitaran eKadaster hanya boleh dilaksanakan sepenuhnya di kawasan yang mempunyai liputan NDCDB — [JUPEM pekeliling 1bf1e-9](https://www.jupem.gov.my/jupem18a/assets/uploads/files/pekeliling/1bf1e-9.pdf)
- Pilihan datum GNSS: dua CRM sekurang-kurangnya 30 m terpisah, dicerap serentak (satu titik dengan MyRTKnet, satu dengan GNSS statik) — [Coordinates magazine, GNSS for modern cadastre](https://mycoordinates.org/suitability-analysis-of-satellite-surveying-using-gnss-for-modern-cadastre-practice/)
- Peraturan Ukur Geomatik 2021 (PKPUP 12/2021) mentakrifkan CRM sebagai tanda rujukan berkoordinat GDM2000 yang digunakan untuk pelarasan data ukur kadaster — [UTM copy PKPUP 12/2021](https://people.utm.my/tlchoon/wp-content/uploads/sites/891/2022/10/pkpup-12_2021-peraturan-ukur-geomatik-2021.pdf)
- Garisan tergantung (suspended lines): memadai satu semakan bearing pada satu penyilang berdasarkan rujukan bearing yang berlainan, dengan beza tidak melebihi 01' — [UTM lecture notes (search snippet)](https://people.utm.my/tlchoon/wp-content/uploads/sites/891/2023/10/14-Cadastral-Survey-and-Regulations-Field-BM.pdf) (**PERLU DISAHKAN**)
- KPUP 6/2009 (9 Dis 2009), "Garis Panduan Amalan Kerja Ukur Kadaster Dalam Persekitaran eKadaster", terpakai kepada JUPEM dan JTB — [JUPEM KPUP 6/2009](https://www.jupem.gov.my/v1/wp-content/uploads/2016/07/KPUP-Bil.-6-2009.pdf)
- Sistem eKadaster mengikut KPUP 6/2009: semakan bearing tutup, semakan jarak antara tanda sempadan; garisan sempadan > 300 m atau < 10 cm memberi amaran dan menyekat sistem — [UTM eKadaster Get to Know the Basic](https://people.utm.my/tlchoon/wp-content/uploads/sites/891/2020/08/20200505-eKADASTER-GET-TO-KNOW-THE-BASIC.pdf)
- Senarai pekeliling KPUP yang masih berkuat kuasa — [prestigegeomatic.com list](https://www.prestigegeomatic.com/pekeliling/p1bqg57rvgfqf8btv1k18j612634.pdf); PKPUP 11/2021 — [JUPEM](https://www.jupem.gov.my/storage/upload/pekeliling/8257b-pekeliling-kpup-bilangan-11_2021.pdf)

#### Had tikaian ukuran (berkaitan penerimaan datum/trabas)
- Peraturan 41 PUK 2009: tikaian sudut 10" setiap stesen, dengan perbezaan terkumpul maksimum 01'15" semasa menutup bearing. Tikaian lurus 1:8000 bagi keseluruhan ukuran baru, dan tidak kurang 1:4000 bagi ukuran minimum — [JUPEM PKPUP 5/2009](https://www.jupem.gov.my/v1/wp-content/uploads/2016/07/PekKPUPBil52009.pdf); [Scribd Kadaster](https://www.scribd.com/doc/258427586/Kadaster) (**PERLU DISAHKAN**)
- Sumber sekunder: kelas pertama 1'15", kelas dua 2'30", kelas tiga > 2'30". Nilai ini bercanggah dengan jadual per stesen dalam sumber lain — [Scribd Full Report](https://www.scribd.com/doc/40531426/Full-Report) (**PERLU DISAHKAN**)

### Inferences
- Bagi aplikasi: aliran "Semakan Datum" sepatutnya (a) menerima 2–3 tanda (CRM/NDCDB) dengan koordinat GDM2000-Cassini; (b) mengira bearing & jarak daripada koordinat; (c) membandingkannya dengan bearing & jarak cerapan; (d) menyemak jarak garisan > 30 m, beza sudut antara garisan datum ≤ 10" (boleh dikonfigurasi, 20" bagi kelas 2 lama) dan anjakan vektor setiap tanda ≤ 0.05 m (bandar) / 0.10 m (luar bandar); (e) menanda tanda yang gagal untuk penggantian. Semua had harus disimpan sebagai jadual konfigurasi kerana nilainya perlu disahkan dan mungkin dipinda.
- Peralihan dari "2 tanda" ke "3 tanda" dalam eKadaster memberi semakan berlebihan (redundant): dengan tiga tanda, dua sudut boleh disemak.

### Gaps
- Had beza jarak datum secara eksplisit (mm atau nisbah) tidak ditemui dalam snippet; kemungkinan ia dinyatakan melalui had anjakan vektor 0.05/0.10 m. **PERLU DISAHKAN**.
- Teks penuh Peraturan 39 & 41 PUK 2009 dan bahagian semakan datum KPUP 6/2009 tidak dapat dibaca.
- Sama ada PUK 2009 telah digantikan sepenuhnya oleh Peraturan Ukur Geomatik 2021 (PKPUP 12/2021) dan sama ada had berubah: **PERLU DISAHKAN**.

## 3. Garis dasar (baseline): bearing GNSS/MyRTKnet, cerapan matahari — bila, berapa kerap, had ketepatan

### Takeaway
Cerapan matahari (Lampiran K, KPUP 6/2009) digunakan untuk menentusahkan bearing datum/kawalan. Hadnya ialah altitud matahari ≥ 10°, beza azimut antara dua set ≤ 10", beza azimut cerapan lawan dikira ≤ 10", dan jarak stesen ke tanda rujukan ≥ 30 m (**PERLU DISAHKAN**). GNSS (statik, MyRTKnet RTK) dibenarkan untuk mewujudkan datum/CRM di bawah PUK 2009. Kekerapan cerapan semakan bearing (setiap N stesen/km) tidak dijumpai.

### Cited Findings
- KPUP 6/2009 mempunyai prosedur penentuan azimut melalui cerapan matahari (Lampiran K): altitud matahari minimum 10°, cerapan pagi atau petang, azimut dikira menggunakan pekali polinomial dari Almanak Ukur tahun berkenaan — [JUPEM KPUP 6/2009](https://www.jupem.gov.my/v1/wp-content/uploads/2016/07/KPUP-Bil.-6-2009.pdf)
- Borang Lampiran K1 (melalui sumber sekunder): beza azimut antara dua set ≤ 10"; purata azimut cerapan berbanding dikira ≤ 10"; jarak stesen ke tanda rujukan ≥ 30 m — [Garis Panduan eKadaster (dokumen.tips)](https://dokumen.tips/documents/garis-panduan-amalan-kerja-ukur-kadaster-dalam-persekitaran-.html) (**PERLU DISAHKAN**)
- Cerapan matahari digunakan dalam trabas untuk menentusahkan datum dan bearing kawalan — [ResearchGate, Amali Cerapan Matahari](https://www.researchgate.net/publication/395172704_AMALI_CERAPAN_MATAHARI_BAGI_KEGUNAAN_ASTRONOMI_LAPANGAN)
- Kajian MaTRiX'21 membandingkan azimut cerapan matahari dengan Star Almanac for Land Surveyors 2021 dan Almanak Falak Syarie 2021, serta asalan Old Cassini lawan GDM2000 — [ResearchGate MaTRiX'21](https://www.researchgate.net/publication/395131052_Malaysia_TVET_on_Research_via_Exposition_MaTRiX'21_PERBANDINGAN_PENENTUAN_BEARING_AZIMUTH_ANTARA_CERAPAN_MATAHARI_MENGGUNAKAN_STAR_ALMANAC_FOR_LAND_SURVEYORS_2021_ALMANAK_FALAK_SYARIE_MALAYSIA_2021_SE)
- PUK 2009 membenarkan GNSS untuk kawalan kadaster dan pengukuran lot. Format rekod gabungan GNSS + trabas menggunakan fail GNSS JUPEM dan ASCII — [JUPEM KPUP 6/2009](https://www.jupem.gov.my/v1/wp-content/uploads/2016/07/KPUP-Bil.-6-2009.pdf)
- Di bawah PUK 2009, RTK rangkaian (MyRTKnet) boleh mewujudkan datum awal melalui CRM — [ISPRS 2016, Legal traceability of GNSS in Malaysian cadastral practice](https://isprs-archives.copernicus.org/articles/XLII-4-W1/191/2016/isprs-archives-XLII-4-W1-191-2016.pdf)
- Piawaian kadaster JUPEM: < 2 cm mendatar, < 6 cm menegak — [GIM International, Cadastral System in Malaysia](https://www.gim-international.com/content/article/cadastral-system-in-malaysia) (**PERLU DISAHKAN**)
- MyRTKnet VRS: 1–3 cm mendatar, 3–6 cm menegak — [FIG 2010, Hasan Azhari et al.](http://fig.net/resources/proceedings/fig_proceedings/fig2010/papers/ts08f/ts08f_hasan_azhari_et_al_4742.pdf)
- Ketepatan reka bentuk perkhidmatan masa nyata MyRTKnet dinyatakan pada keyakinan 95% dalam PKPUP 4/2021 (nilai tidak diperoleh) — [JUPEM PKPUP 4/2021](https://www.jupem.gov.my/storage/upload/pekeliling/0114c-pkpup-4-2021.pdf); garis panduan GNSS juga dalam [PKPUP 2/2021](https://www.jupem.gov.my/jupem18a/assets/uploads/files/pekeliling/d95f4-pkpup-2-2021.pdf)
- RTK dan Rapid Static mencapai ketepatan yang serupa bila stesen rujukan berada dalam ~20 km — [Coordinates magazine 2025](https://mycoordinates.org/suitability-analysis-of-satellite-surveying-using-gnss-for-modern-cadastre-practice/). RTK kurang kebolehkesanan (traceability) undang-undang berbanding Rapid Static — [ISPRS 2016](https://isprs-archives.copernicus.org/articles/XLII-4-W1/191/2016/isprs-archives-XLII-4-W1-191-2016.pdf)

### Inferences
- Pada jarak 30 m, ralat kedudukan 2 cm pada setiap hujung boleh menghasilkan ralat bearing kira-kira atan(0.028/30) ≈ 3' (pengiraan sendiri). Ini jauh melebihi 10". Jadi bearing yang diterbitkan GNSS hanya sesuai pada garisan panjang, atau dengan GNSS statik. Aplikasi patut memaparkan amaran "ketepatan bearing anggaran" berdasarkan panjang garis dan ketepatan GNSS.
- Modul cerapan matahari dalam aplikasi perlukan: input masa/sudut, pekali Almanak Ukur tahunan, semakan altitud ≥ 10°, semakan beza set ≤ 10".

### Gaps
- Kekerapan wajib cerapan azimut/semakan bearing (cth. setiap N stesen atau km trabas) tidak ditemui. **PERLU DISAHKAN** dalam KPUP 6/2009 / PUK 2009.
- Nilai ketepatan MyRTKnet dalam PKPUP 4/2021 tidak dibaca.

## 4. Putaran (swing) bearing & faktor skala antara Cassini lama dan GDM2000

### Takeaway
Tiada sumber yang dibaca menyatakan nilai "swing" bearing rasmi antara Cassini lama (Kertau/MRT) dan Cassini GDM2000. Penukaran dibuat melalui transformasi koordinat JUPEM (PKPUP 3/2009 untuk Cassini, parameter PMGSN94 → GDM2000), bukan melalui pemalar putaran mudah. Aplikasi patut mengira semula bearing/jarak daripada koordinat yang telah ditransformasi.

### Cited Findings
- Parameter transformasi (anjakan, putaran, skala) PMGSN94 → GDM2000 dan EMGSN97 → GDM2000 diterbitkan JUPEM — [Scribd Transformation-Projection Parameters](https://www.scribd.com/doc/310565182/Transformation-Projection-Parameters)
- PKPUP 3/2009 menyediakan transformasi Cassini-Soldner Semenanjung dan formula pembetulan GDM2000 → GDM2000 (2009) — [JUPEM PKPUP 3/2009](https://jupem.gov.my/jupem18a/assets/uploads/files/pekeliling/e6846-pkpup3-2009.pdf)
- PKPUP 3/2021 menangani perbezaan koordinat yang berpunca daripada penggunaan datum geodetik yang berbeza — [JUPEM PKPUP 3/2021](https://www.jupem.gov.my/jupem18a/assets/uploads/files/pekeliling/d9d1d-pkpup-3-2021.pdf)
- Kajian UiTM membandingkan bearing & jarak di bawah datum yang berbeza — [UiTM IR 87779](https://ir.uitm.edu.my/87779/1/87779.pdf); [UiTM IR 43520](https://ir.uitm.edu.my/43520/1/43520.pdf) (nilai tidak diperoleh)

### Inferences
- Kerana grid GDM2000 Cassini mengekalkan nilai grid hampir sama dengan Kertau, beza bearing yang dijangka adalah kecil tetapi tidak sifar dan berbeza mengikut lokasi. Jangan gunakan satu pemalar swing untuk seluruh negeri. Kira semula daripada koordinat yang ditransformasi.
- Untuk ukuran semula lot lama (bearing pelan akui lama), aplikasi patut menyokong pengiraan "pembetulan bearing" tempatan: swing = bearing GDM2000 (dari koordinat CRM/NDCDB) − bearing pelan lama, dikira dari datum yang diterima, lalu digunakan pada bearing lama. Ini amalan biasa tetapi **PERLU DISAHKAN** dari teks KPUP 6/2009.

### Gaps
- Nilai swing/rotation tipikal per negeri dan prosedur rasmi "pembetulan bearing pelan lama" tidak ditemui.

## 5. Jarak grid lawan bumi, faktor skala, pembetulan suhu/cerun EDM

### Takeaway
Cassini-Soldner mempunyai skala 1 sepanjang meridian tengah, dan herotan bertambah dengan jarak timur–barat dari meridian. Grid negeri yang kecil menjadikan skala hampir 1, maka kadaster Cassini secara tradisi menganggap jarak grid ≈ jarak mendatar bumi. Bagi RSO, herotan sehingga 1:6250 tidak boleh diabaikan. Keperluan rasmi pembetulan EDM (suhu, tekanan, cerun) untuk kadaster tidak dijumpai dalam snippet.

### Cited Findings
- RSO: faktor skala berubah 0.99984–1.0016, iaitu herotan maksimum 1:6250 — [Academia GDM2000 paper](https://www.academia.edu/73581392/Geocentric_Datum_GDM2000_for_Malaysia_implementation_andimplications)
- Garis panduan Pentauliahan/Tentukuran Peralatan Ukur (EDM) wujud dalam set dokumen JUPEM/UTM — [UTM, Tentukuran Peralatan Ukur](https://people.utm.my/tlchoon/wp-content/uploads/sites/891/2015/09/TENTUKURAN-PERALATAN-UKUR.pdf) (kandungan tidak dibaca)
- PK.03 Semakan Kualiti Data Ukuran Kerjaluar (JUPEM) — [JUPEM PK.03](https://www.jupem.gov.my/v1/wp-content/uploads/2016/04/PK.03.NEG-Semakan-Kualiti-Data-Ukuran-Kerjaluar.pdf) (kandungan tidak dibaca)

### Inferences
- Faktor skala Cassini pada jarak timur–barat x dari meridian tengah ialah k ≈ 1 + x²/(2R²) (formula piawai Cassini; R ≈ 6371 km). Pada x = 50 km, k ≈ 1.0000308 (~31 ppm, 3 mm per 100 m). Pada x = 100 km, ~123 ppm (12 mm per 100 m). Ini boleh melebihi tolerans untuk garisan panjang di negeri besar (Pahang, Perak). Aplikasi patut mengira dan memaparkan k tempatan. (Pengiraan sendiri; bukan sumber JUPEM.)
- Aplikasi patut menyokong: pembetulan atmosfera EDM (ppm dari suhu/tekanan, atau ditetapkan di alat), pengurangan cerun ke mendatar (sudut menegak/zenit), dan pilihan faktor skala grid. Semua nilai yang digunakan perlu direkod dalam buku kerjaluar digital.

### Gaps
- Keperluan PUK 2009 / KPUP 6/2009 mengenai pembetulan suhu/tekanan EDM, pengurangan cerun, dan sama ada jarak pelan adalah grid Cassini atau mendatar bumi: tidak ditemui (**PERLU DISAHKAN**).
- Kekerapan tentukuran EDM (cth. garisan dasar ujian EDM tahunan): tidak ditemui.
