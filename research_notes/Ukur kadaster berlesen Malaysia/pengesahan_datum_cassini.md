# Pengesahan parameter Cassini-Soldner negeri (GDM2000), RSO, GDM2020 dan pekeliling GNSS/datum (Semenanjung Malaysia)

> **Nota metodologi (9 Dis 2026).**
> - **epsg.io dibaca sepenuhnya.** Diambil dengan `curl -L`: fail `.wkt`, `.wkt2`, `.proj4` dan halaman HTML bagi EPSG 3375–3385, 4742, 6742, 3168, 4390–4398 serta conversion 19871–19893. Salinan disimpan di `/tmp/claude-0/s/008768614012/scratchpad/pdfs2/epsg/` dan `.../pdfs2/conv/`.
> - **Pangkalan data PROJ diperiksa.** proj.db dalam pyproj 3.8.0 / PROJ 9.8.1 menggunakan set data EPSG v12.029 (bertarikh 2025-10-02).
> - **PDF PKPUP tidak dapat dibaca.**
>   - Halaman indeks people.utm.my/tlchoon masih menyenaraikan PDF PKPUP 2/2021, 3/2021, 4/2021, 5/2021, 12/2021 dan PEK-3-2009.
>   - Tetapi **setiap** URL `wp-content/uploads/...pdf` di people.utm.my (termasuk PDF yang tiada kaitan) memberi HTTP 301 ke `.../file.pdf/`, kemudian halaman HTML WordPress. Tiada bait PDF diterima. Ini diuji pada 7+ fail, termasuk `14-Cadastral-Survey-and-Regulations-Field-BM.pdf` dan PDF di people.utm.my/shahabuddin.
>   - www.jupem.gov.my, jupem.gov.my, web.archive.org, core.ac.uk, isprs-archives, journal.ump.edu.my dan repository.tudelft.nl semuanya disekat oleh proksi/DNS sesi ini.
>   - Akibatnya, **kandungan PKPUP 3/2009, 2/2021, 3/2021, 4/2021 dan 5/2021 masih belum disahkan dari teks penuh**. Tiada TLS dipintas.
> - **Ujian proj4js.** proj4js 2.23.0 (npm) dibandingkan dengan PROJ 9.8.1 bagi semua 10 CRS. Perbezaan ialah 0.00 mm pada titik ujian di setiap negeri.

## 1. Jadual penuh Cassini-Soldner negeri GDM2000 (Semenanjung) & perbezaan dengan asalan semakan 2009 (PKPUP 3/2009)

### Takeaway
Kesemua sembilan grid Cassini GDM2000 Semenanjung kini **CONFIRMED** dari epsg.io. Nilai yang disahkan ialah latitud/longitud asalan, FE, FN, elipsoid GRS80 dan nama stesen asalan (EPSG 3377–3385, conversion 19885–19893). Nilai ini datang dari "GDM2000 Technical Manual" JUPEM; conversion bertarikh semakan 2006-03-16. EPSG (sehingga v12.029, Okt 2025) **tidak mempunyai** CRS berasingan untuk "GDM2000 (2009)" atau asalan negeri yang ditakrif semula oleh PKPUP 3/2009. Jadi nilai asalan 2009 dan beza antaranya dengan nilai EPSG kekal **PERLU DISAHKAN** dari PKPUP 3/2009.

### Cited Findings

**Jadual A: Cassini-Soldner GDM2000 (CONFIRMED, epsg.io).** Elipsoid GRS80 (a = 6378137, 1/f = 298.257222101), datum GDM2000 (EPSG 6742), CRS geografi EPSG 4742, k = 1 (Cassini), unit metre, paksi E,N. Skop CRS: "Cadastre". DMS di bawah ditukar sendiri daripada nilai perpuluhan EPSG.

| EPSG CRS | Conversion | Grid | Lat asalan (°) | Lat (DMS) | Long asalan (°) | Long (DMS) | FE (m) | FN (m) | Stesen asalan (remarks EPSG) | Ofset dari asalan grid lama (remarks) | Menggantikan |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 3377 | 19893 | Johor | 2.12167974444444 | 2°07'18.04708" | 103.427936236111 | 103°25'40.57045" | -14810.562 | 8758.320 | GP58, Institut Haiwan, Kluang | -14810.562 E, 8758.320 N | 4390 |
| 3378 | 19892 | Sembilan & Melaka | 2.68234763611111 | 2°40'56.45149" | 101.974905041667 | 101°58'29.65815" | 3673.785 | -4240.573 | GP10, K. Perindustrian Senawang, Seremban | 3915.790 E, -3292.026 N | 4391 |
| 3379 | 19891 | Pahang | 3.76938808888889 | 3°46'09.79712" | 102.368298983333 | 102°22'05.87634" | -7368.228 | 6485.858 | GP31, Sek. Ren. Keb. Kuala Mai, Jerantut | -7368.228 E, 6485.858 N | 4392 |
| 3380 | 19890 | Selangor | 3.68464905 | 3°41'04.73658" | 101.389107913889 | 101°23'20.78849" | -34836.161 | 56464.049 | 251D, Felda Soeharto, K. Kubu Baharu ("K. Kuba Baharu" dalam EPSG) | -13076.704 E, 503.095 N | 4393 |
| 3381 | 19889 | Terengganu | 4.9762852 | 4°58'34.62672" | 103.070275625 | 103°04'12.99225" | 19594.245 | 3371.895 | P253, Kg. Matang, Hulu Terengganu | 19594.245 E, 3371.895 N | 4394 |
| 3382 | 19888 | Pinang | 5.42151754166667 | 5°25'17.46315" | 100.344376963889 | 100°20'39.75707" | -23.414 | 62.283 | P314, TLDM Georgetown | -23.414 E, 62.2832 N | 4395 |
| 3383 | 19887 | Kedah & Perlis | 5.96467271388889 | 5°57'52.82177" | 100.636371111111 | 100°38'10.93600" | 0 | 0 | TG35, Gunung Perak, Kuala Muda | (tiada) | 4396 |
| 3384 | 19886 | Perak | 4.85906302222222 | 4°51'32.62688" | 100.815410586111 | 100°48'55.47811" | -1.769 | 133454.779 | TG26, Gunung Larut Hijau, Taiping | -1.769 E, 0.994 N | 4397 (Perak Revised) |
| 3385 | 19885 | Kelantan | 5.97254365833333 | 5°58'21.15717" | 102.295241669444 | 102°17'42.87001" | 13227.851 | 8739.894 | P243, B. Polis Melor, Kota Bharu | 13227.851 E, 8739.894 N | 4398 |

Sumber: [epsg.io/3377](https://epsg.io/3377.wkt), [3378](https://epsg.io/3378.wkt), [3379](https://epsg.io/3379.wkt), [3380](https://epsg.io/3380.wkt), [3381](https://epsg.io/3381.wkt), [3382](https://epsg.io/3382.wkt), [3383](https://epsg.io/3383.wkt), [3384](https://epsg.io/3384.wkt), [3385](https://epsg.io/3385.wkt); remarks stesen: [epsg.io/19885](https://epsg.io/19885) hingga [epsg.io/19893](https://epsg.io/19893).

- Metadata EPSG bagi semua grid di atas: "Information source: GDM2000 Technical Manual; Department of Survey and Mapping Malaysia". Revision CRS 2014-11-21; revision conversion 2006-03-16. "Scope: Cadastre. Remarks: Replaces Kertau 1968 / Johor Grid (CRS code 4390)" — [epsg.io/3377](https://epsg.io/3377); [epsg.io/3383](https://epsg.io/3383)
- Conversion 19885–19893 sendiri berskop "Engineering survey, topographic mapping", manakala CRS 3377–3385 berskop "Cadastre" — [epsg.io/19893](https://epsg.io/19893); [epsg.io/3377](https://epsg.io/3377)
- Datum GDM2000 (EPSG 6742): "Scope: Geodesy, cadastre, engineering survey, topographic mapping. Remarks: Replaces all older Malaysian datums." Revision 2006-03-16 — [epsg.io/6742-datum](https://epsg.io/6742-datum)
- Transformasi lalai EPSG ke WGS 84 ialah EPSG 10543 "GDM2000 to WGS 84 (1)", iaitu anjakan sifar dengan ketepatan ±1 m. Ini bukan transformasi ukur — [epsg.io/3377](https://epsg.io/3377)
- Set data EPSG v12.029 (2025-10-02) dalam PROJ 9.8.1 mengandungi hanya satu datum Malaysia (6742 GDM2000), CRS 4742/4920/4921 dan grid 3375–3385. **Tiada** entri "GDM2000 (2009)" atau "GDM2020" — [semakan proj.db, pyproj 3.8.0 / PROJ 9.8.1](https://pypi.org/project/pyproj/) (pemeriksaan tempatan)

**Jadual B: grid Kertau 1968 lama (Everest 1830 Modified, "evrst48"), untuk perbandingan (CONFIRMED, epsg.io).**

| EPSG | Grid | Lat asalan | Long asalan | FE | FN |
|---|---|---|---|---|---|
| 4390 | Johor | 2.04258333333333 | 103.562758333333 | 0 | 0 |
| 4391 | Sembilan & Melaka | 2.71228333333333 | 101.941166666667 | -242.005 | -948.547 |
| 4392 | Pahang | 3.71097222222222 | 102.436177777778 | 0 | 0 |
| 4393 | Selangor | 3.68034444444444 | 101.508244444444 | -21759.438 | 55960.906 |
| 4394 | Terengganu | 4.94614166666667 | 102.895208333333 | 0 | 0 |
| 4395 | Pinang | 5.421325 | 100.345869444444 | 0 | 0 |
| 4396 | Kedah & Perlis | 5.96514722222222 | 100.637594444444 | 0 | 0 |
| 4397 | Perak Revised | 4.85938055555556 | 100.816766666667 | 0 | 133453.669 |
| 4398 | Kelantan | 5.89392222222222 | 102.177291666667 | 0 | 0 |

Sumber: [epsg.io/4390.proj4](https://epsg.io/4390.proj4) hingga [epsg.io/4398.proj4](https://epsg.io/4398.proj4). Proj4 epsg.io bagi grid-grid ini menggunakan `+towgs84=-11,851,5` (anjakan kasar Kertau → WGS84, bukan parameter JUPEM).

- PKPUP 3/2009 (5 Jun 2009) mengandungi bahagian "Redefinition of State Origins in GDM2000 and GDM2000 (2009)". GDM2000 (2009) diterbitkan 25 Mei 2009 — [baseline notes, snippet JUPEM](https://jupem.gov.my/jupem18a/assets/uploads/files/pekeliling/e6846-pkpup3-2009.pdf). Teks penuh **tidak dapat dibaca** dalam sesi ini, jadi nilai asalan 2009 **PERLU DISAHKAN**.

### Inferences
- **Semakan kendiri ofset "old grid origin" (pengiraan sendiri; disokong data EPSG):**
  - NS&Melaka: FE GDM2000 = FE Kertau + ofset, iaitu -242.005 + 3915.790 = 3673.785. FN: -948.547 + (-3292.026) = -4240.573. Kedua-duanya tepat.
  - Selangor: -21759.438 + (-13076.704) = -34836.142, berbanding FE EPSG -34836.161 (beza 19 mm). 55960.906 + 503.095 = 56464.001, berbanding FN 56464.049 (beza 48 mm).
  - Perak: 133453.669 + 0.994 = 133454.663, berbanding FN 133454.779 (beza 116 mm).
  - Kesimpulan: FE/FN GDM2000 ialah "asalan palsu lama + ofset ke stesen asalan baru". Jadi koordinat grid GDM2000 sengaja dibuat hampir sama dengan Cassini lama. Beza kecil Selangor/Perak mungkin disebabkan pembundaran atau pelarasan. **PERLU DISAHKAN**.
- **Nilai EPSG ialah set GDM2000 asal (2003/2006), bukan GDM2000 (2009).** Asasnya: revision 2006 dan sumber "GDM2000 Technical Manual". Jika PKPUP 3/2009 menakrif semula lat/long asalan (koordinat geodetik stesen GP58, GP10 dll. dalam GDM2000 (2009)), maka sistem eKadaster/NDCDB selepas 2009 mungkin menggunakan nilai asalan yang berbeza beberapa cm dari EPSG.
  - **Implikasi aplikasi:** untuk paparan/GIS, EPSG 3377–3385 memadai (beza dijangka pada paras cm). Untuk pengiraan kadaster bertaraf pelan akui, aplikasi perlu membenarkan parameter asalan GDM2000 (2009) dari PKPUP 3/2009 dimasukkan sebagai CRS tersuai. **PERLU DISAHKAN**.
- "Perbezaan arc-length ~13 km" yang dipetik dalam nota asas hampir pasti merujuk kepada jarak antara asalan Kertau lama dan asalan GDM2000 baru, bukan beza antara GDM2000 dan GDM2000 (2009).
  - Contoh: ofset Selangor -13076.704 m E ≈ 13 km. Ofset Johor -14810.562 m E dan 8758.320 m N, iaitu ~17 km.
  - (Inferens; **PERLU DISAHKAN**.)

### Gaps
- Jadual asalan negeri GDM2000 (2009) dalam PKPUP 3/2009 (lat/long baru, sama ada FE/FN berubah, magnitud beza) tidak dibaca: PDF people.utm.my tidak boleh dimuat turun dan jupem.gov.my disekat.
- Bentuk formula pembetulan GDM2000 → GDM2000 (2009) tidak dibaca (snippet "ZN/30, ZE/30").
- Tiada kod EPSG untuk "GDM2000 (2009)" atau Cassini GDM2020 dalam EPSG v12.029. Jika JUPEM menerbitkannya, ia di luar pendaftaran EPSG.

## 2. Peninsular RSO GDM2000: parameter penuh

### Takeaway
**CONFIRMED** (EPSG 3375): Hotine Oblique Mercator varian A, dengan parameter berikut:
- lat pusat 4°, long pusat 102.25°
- azimut 323.025796466667°, sudut grid 323.130102361111°
- k0 = 0.99984
- FE 804671 m, FN 0 m
- elipsoid GRS80

### Cited Findings
- WKT: `PROJECTION["Hotine_Oblique_Mercator"]`, `latitude_of_center 4`, `longitude_of_center 102.25`, `azimuth 323.025796466667`, `rectified_grid_angle 323.130102361111`, `scale_factor 0.99984`, `false_easting 804671`, `false_northing 0`, GRS 1980 — [epsg.io/3375.wkt](https://epsg.io/3375.wkt)
- Proj4: `+proj=omerc +no_uoff +lat_0=4 +lonc=102.25 +alpha=323.025796466667 +gamma=323.130102361111 +k=0.99984 +x_0=804671 +y_0=0 +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs` — [epsg.io/3375.proj4](https://epsg.io/3375.proj4)
- Kertau (RSO) / RSO Malaya (m), EPSG 3168, untuk perbandingan:
  - azimut 323.0257905 (bukan 323.025796466667)
  - FE 804670.24
  - elipsoid Everest 1830 (1967 definition) "evrst69"
  - `+towgs84=-11,851,5`
  - [epsg.io/3168.proj4](https://epsg.io/3168.proj4)
- Conversion RSO Malaya (metre) 19872: "Uses metric conversion factor of 0.914398 metres per yard exactly. If using Hotine Oblique Mercator (variant B) … Ec=472854.710m, Nc=442420.693m" — [epsg.io/19872](https://epsg.io/19872)
- Untuk rujukan Borneo: EPSG 3376 GDM2000 / East Malaysia BRSO: lonc 115, alpha 53.31580995, gamma 53.1301023611111, k 0.99984, FE = FN = 0 — [epsg.io/3376.proj4](https://epsg.io/3376.proj4)

### Inferences
- Gunakan `+no_uoff` (varian A). Tanpanya, proj4js/PROJ akan mengira varian B dan hasilnya tersasar ratusan km.

### Gaps
- Skop rasmi RSO (topografi/kejuruteraan, bukan kadaster) diambil dari nota asas. Halaman 3375 tidak diperiksa semula untuk skop.

## 3. Status GDM2020: dilancarkan? Adakah ia mengubah koordinat kadaster sekarang (2026)?

### Takeaway
GDM2020 wujud sebagai datum semi-kinematik JUPEM yang sejajar dengan ITRF2014. Ia diterangkan dalam kertas 2020 dan disebut sebagai "telah berjaya diwujudkan" oleh JUPEM dalam pos UTM bertarikh April 2022. Walau bagaimanapun, **tiada sumber utama yang dibaca menyatakan tarikh penguatkuasaan untuk kadaster**. EPSG (v12.029, Okt 2025) belum mendaftarkan GDM2020. Sama ada koordinat kadaster (NDCDB/eKadaster) sudah beralih ke GDM2020 pada 2026 adalah **PERLU DISAHKAN**. Bukti yang ada menunjukkan kadaster masih menggunakan Cassini GDM2000.

### Cited Findings
- "JUPEM has successfully established a more accurate, precise and contemporary GDM2020. This newly derived geodetic datum system is fully aligned to ITRF2014, where velocities and PSD are modelled as an intrinsic component of the kinematic/semi-kinematic concept of the CORS coordinates." Pos ini juga merujuk dokumen parameter "JUPEM2021" (PDF tidak dapat dimuat turun) — [Dr. Shah, UTM, 28 Apr 2022](https://people.utm.my/shahabuddin/?p=5460)
- Kertas Journal of Geodetic Science (diterima Okt 2020) mencadangkan datum semi-kinematik GDM2020 untuk GIS, pemetaan dan kadaster bagi menggantikan GDM2000 yang statik. Kertas itu juga menyatakan satu suite transformasi GDM2000 → GDM2020 dibangunkan (mengikut ringkasan carian) — [DOAJ, Journal of Geodetic Science 2020](https://doaj.org/article/ebfa949110a547e28d1eb83292a09b49); [TU Delft repository](https://repository.tudelft.nl/record/uuid:f18bbb60-1470-46ef-81ae-db6d63b2199d)
- Nama pos UTM menyenaraikan siri datum: GDM2000, GDM2000 (Rev2006), GDM2000 (Rev2009), GDM2000 (Rev2016), GDM2020 — [people.utm.my/shahabuddin](https://people.utm.my/shahabuddin/?p=5460)
- EPSG v12.029 tidak mengandungi GDM2020 atau sebarang semakan GDM2000 — [semakan proj.db PROJ 9.8.1](https://pypi.org/project/pyproj/)

### Inferences
- Wujud sekurang-kurangnya empat realisasi GDM2000: asal, Rev2006, Rev2009 dan Rev2016. Aplikasi patut menyimpan **tag realisasi** (cth. "GDM2000(2009)") bersama setiap koordinat, bukan hanya "GDM2000".
- Untuk aplikasi kadaster 2026, anggapan selamat ialah: koordinat kadaster rasmi = Cassini negeri GDM2000 (realisasi yang digunakan NDCDB, kemungkinan 2009), dan GDM2020 hanya untuk geodesi/CORS. Ini **PERLU DISAHKAN** dengan JUPEM / PKPUP 2/2021.

### Gaps
- Tarikh pelancaran rasmi GDM2020, pekeliling penguatkuasaan dan status penukaran NDCDB ke GDM2020 tidak ditemui. Ia kemungkinan dinyatakan dalam PKPUP 2/2021 ("Sistem Rujukan Koordinat bagi tujuan ukur dan pemetaan di Malaysia") dan PKPUP 3/2021 ("penukaran koordinat, transformasi datum dan unjuran peta"), tetapi kedua-duanya tidak dapat dimuat turun.
- Parameter GDM2000 → GDM2020 tidak diperoleh.

## 4. Peraturan MyRTKnet/GNSS untuk mewujudkan datum kadaster/CRM (PKPUP 2/2021, 4/2021, 5/2021): bilangan CRM, ketepatan, peraturan 30 km

### Takeaway
Tiada satu pun PKPUP 2021 dapat dibaca kerana muat turun dari people.utm.my gagal dan jupem.gov.my disekat. Tajuk pekeliling disahkan dari pautan indeks people.utm.my/tlchoon. Semua peraturan teknikal (bilangan CRM, ketepatan, had jarak 30 km ke stesen rujukan) kekal **PERLU DISAHKAN**. Hanya maklumat sekunder dari nota asas wujud.

### Cited Findings
- Tajuk pekeliling (CONFIRMED dari nama fail dalam halaman indeks [people.utm.my/tlchoon](https://people.utm.my/tlchoon/)):
  - PKPUP 2/2021: "Garis panduan mengenai sistem rujukan koordinat bagi tujuan ukur dan pemetaan di Malaysia"
  - PKPUP 3/2021: "Garis panduan teknikal mengenai penukaran koordinat, transformasi datum dan unjuran peta untuk tujuan ukur dan pemetaan"
  - PKPUP 4/2021: "Garis panduan teknikal mengenai MyRTKnet di bawah platform Leica Spider Business Center"
  - PKPUP 5/2021: "Garis panduan teknikal ukur sistem penentududukan Global Navigation Satellite System"
  - PKPUP 6/2021: "Ukur aras GNSS"
  - PKPUP 10/2021: "Cerapan astrogeodetik"
  - PKPUP 12/2021: "Peraturan Ukur Geomatik 2021"
  - Juga "PERKHIDMATAN MALAYSIAN RTK GPS NETWORK MyRTKnet" dan "Garis Panduan Amalan Kerja Ukur Kadaster Dalam Persekitaran eKadaster 2009"
- Ringkasan carian: dokumen latihan peraturan kadaster menerangkan kaedah "sekurang-kurangnya dua tanda CRM dengan jarak tidak kurang 30 m dicerap serentak, satu dengan MyRTKnet dan satu dengan statik". Penerima mesti boleh mencerap fasa pembawa pada sekurang-kurangnya dua gelombang (L1, L2, L2C atau L5). Sumber pekeliling tidak dinyatakan. Ini sumber sekunder, **PERLU DISAHKAN** — [UTM 14-Cadastral-Survey-and-Regulations-Field-BM (via carian)](https://people.utm.my/tlchoon/wp-content/uploads/sites/891/2023/10/14-Cadastral-Survey-and-Regulations-Field-BM.pdf); [Coordinates magazine](https://mycoordinates.org/suitability-analysis-of-satellite-surveying-using-gnss-for-modern-cadastre-practice/)
- MyRTKnet dibangunkan JUPEM secara berfasa sejak 2002 (ringkasan carian PKPUP 4/2021) — [PKPUP 4/2021 (UTM)](https://people.utm.my/tlchoon/wp-content/uploads/sites/891/2022/10/pkpup-4-2021-garis-panduan-teknikal-mengenai-MyRTKnet-di-bawah-platform-Leica-spider-business-center.pdf)
- "30 m" yang muncul berulang kali dalam sumber ialah jarak minimum antara dua CRM/tanda datum, **bukan** had 30 km ke stesen rujukan. Tiada sumber yang dibaca menyatakan "peraturan 30 km". Nota asas memetik ~20 km sebagai jarak di mana RTK ≈ Rapid Static — [Coordinates magazine 2025](https://mycoordinates.org/suitability-analysis-of-satellite-surveying-using-gnss-for-modern-cadastre-practice/)

### Inferences
- Kemungkinan "30 km" dalam soalan berasal dari kekeliruan dengan "30 m" (jarak garisan datum/CRM). Satu lagi kemungkinan ialah had jarak baseline RTK tunggal dalam PKPUP 5/2021 (lazimnya 10–30 km dalam garis panduan antarabangsa). Kedua-duanya **PERLU DISAHKAN**. Aplikasi patut menyimpan had ini sebagai konfigurasi.

### Gaps
- Bilangan CRM minimum, ketepatan mendatar/menegak, masa cerapan, sela epok, sudut mask, PDOP, had jarak ke CORS/VRS, dan prosedur semakan dalam PKPUP 5/2021 tidak dibaca.
- Ketepatan reka bentuk MyRTKnet (95%) dalam PKPUP 4/2021 tidak dibaca.
- **Cadangan:** benarkan www.jupem.gov.my (TLS gagal) atau dapatkan salinan PDF secara manual. Pelayan people.utm.my kini tidak menyampaikan fail `wp-content/uploads` (semua ditukar ke halaman HTML).

## 5. Rentetan proj4 untuk aplikasi JavaScript (proj4js)

### Takeaway
Rentetan di bawah (dari epsg.io, dengan `+type=crs` dibuang) diuji dalam proj4js 2.23.0 terhadap PROJ 9.8.1/pyproj. Hasilnya sama dalam < 0.01 mm untuk semua 10 CRS, termasuk RSO `omerc` dengan `+no_uoff +gamma`. **CONFIRMED** sebagai setara EPSG. Ia **tidak** mengandungi realisasi GDM2000 (2009) mahupun transformasi datum ke Kertau. `+towgs84=0,...` bermaksud GDM2000 ≡ WGS84 pada paras ±1 m sahaja.

### Cited Findings
Rentetan berikut diambil dari [epsg.io/<kod>.proj4](https://epsg.io/3377.proj4), dengan `+type=crs` dibuang:
```js
proj4.defs([
 ["EPSG:4742","+proj=longlat +ellps=GRS80 +no_defs"],
 ["EPSG:3375","+proj=omerc +no_uoff +lat_0=4 +lonc=102.25 +alpha=323.025796466667 +gamma=323.130102361111 +k=0.99984 +x_0=804671 +y_0=0 +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs"],
 ["EPSG:3377","+proj=cass +lat_0=2.12167974444444 +lon_0=103.427936236111 +x_0=-14810.562 +y_0=8758.32 +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs"],
 ["EPSG:3378","+proj=cass +lat_0=2.68234763611111 +lon_0=101.974905041667 +x_0=3673.785 +y_0=-4240.573 +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs"],
 ["EPSG:3379","+proj=cass +lat_0=3.76938808888889 +lon_0=102.368298983333 +x_0=-7368.228 +y_0=6485.858 +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs"],
 ["EPSG:3380","+proj=cass +lat_0=3.68464905 +lon_0=101.389107913889 +x_0=-34836.161 +y_0=56464.049 +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs"],
 ["EPSG:3381","+proj=cass +lat_0=4.9762852 +lon_0=103.070275625 +x_0=19594.245 +y_0=3371.895 +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs"],
 ["EPSG:3382","+proj=cass +lat_0=5.42151754166667 +lon_0=100.344376963889 +x_0=-23.414 +y_0=62.283 +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs"],
 ["EPSG:3383","+proj=cass +lat_0=5.96467271388889 +lon_0=100.636371111111 +x_0=0 +y_0=0 +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs"],
 ["EPSG:3384","+proj=cass +lat_0=4.85906302222222 +lon_0=100.815410586111 +x_0=-1.769 +y_0=133454.779 +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs"],
 ["EPSG:3385","+proj=cass +lat_0=5.97254365833333 +lon_0=102.295241669444 +x_0=13227.851 +y_0=8739.894 +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs"]
]);
```
- Ujian silang (pengiraan tempatan): proj4js 2.23.0 lawan pyproj 3.8.0/PROJ 9.8.1, satu titik dalam setiap negeri. Beza E/N = 0.00 mm bagi 3375 dan 3377–3385. Contoh: (101.6°E, 3.1°N) dalam 3380 memberi E -11393.886, N -8183.042 — [proj4js npm](https://www.npmjs.com/package/proj4); [pyproj](https://pypi.org/project/pyproj/)
- Grid Kertau lama untuk penukaran data lama: proj4 epsg.io menggunakan `+ellps=evrst48 +towgs84=-11,851,5,0,0,0,0`. Ini anjakan 3-parameter kasar (EPSG 1158 "Kertau 1968 to WGS 84 (1)"), bukan parameter rasmi JUPEM — [epsg.io/4390.proj4](https://epsg.io/4390.proj4); proj.db helmert table

### Inferences
- Untuk aplikasi: gunakan rentetan di atas untuk paparan, penukaran GDM2000 ↔ Cassini dan pengiraan bearing/jarak grid. Jangan gunakan `+towgs84` Kertau dari epsg.io untuk menukar pelan lama ke GDM2000 bagi tujuan kadaster: ketepatannya hanya pada paras meter. Gunakan parameter JUPEM (PKPUP 3/2021) apabila diperoleh. **PERLU DISAHKAN**.
- Penukaran antara negeri (cth. Cassini Perak → Selangor) dalam proj4js adalah tepat secara matematik kerana kedua-duanya berdatum GDM2000. Proj4js tidak memerlukan grid file.
- Jika asalan GDM2000 (2009) diperoleh dari PKPUP 3/2009, tambah CRS tersuai (cth. `"JUPEM:3377-2009"`) dengan `+lat_0/+lon_0` baru, dan simpan rujukan pekeliling sebagai metadata.

### Gaps
- Rentetan proj4 untuk asalan GDM2000 (2009) dan GDM2020 tidak dapat dihasilkan kerana parameter tidak diperoleh.
