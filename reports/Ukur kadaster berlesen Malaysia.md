# PUK 2009 dan eKadaster menetapkan peraturan app

**Ringkasan utama.** Ukur kadaster berlesen di Semenanjung Malaysia masih dikawal oleh **Peraturan Ukur Kadaster 2009 (PUK 2009, diedarkan melalui PKPUP 5/2009, berkuat kuasa 1 Ogos 2009)** dan **KPUP 6/2009 (Garis Panduan Amalan Kerja Ukur Kadaster Dalam Persekitaran eKadaster)**. Koordinat pula dikawal oleh **PKPUP 3/2009**, yang menetapkan Cassini Geosentrik dengan origin negeri GDM2000 (2009) dan N = E = 0 di origin. Banyak nilai yang biasa dipetik ialah nilai PUK 2002 / PK 3/2003 yang telah dibatalkan, bukan peraturan semasa. Contohnya "10" setiap stesen, maksimum 01'15"", "1:8000 / 1:4000 sebagai Per. 41", dan had tanda lama "01' / 0.015 m". Peraturan semasa mempunyai empat perkara teras. Pertama, had tikaian bearing ialah **15"√n**. Kedua, pelarasan mesti dibuat dengan **kuasa dua terkecil (LSA) yang lulus ujian Chi-Square**, dengan **ketepatan koordinat 0.050 m**. Ketiga, tanda lama disemak dengan **anjakan vektor 0.050 m (bandar) / 0.10 m (lain-lain)**. Keempat, data diserahkan sebagai **16 fail JUPEM ASCII**; DXF bukan format penyerahan. Akibatnya, app boleh memaparkan tikaian lurus 1:8000 (CLASS 1, bandar) dan 1:4000 (CLASS 2, luar bandar), tetapi mesti melabelnya sebagai **pilihan pengguna**, bukan kriteria lulus/gagal PUK 2009. App juga mesti menggunakan **Jadual 5 PKPUP 3/2009** dan bukan EPSG 3377–3385, kerana beza antara kedua-duanya disahkan antara 8 cm hingga 16 m. Satu lagi risiko pematuhan yang besar: KPUP 6/2009 4.4.3 **melarang kemasukan data jarak secara manual (key-in)**. Maka, untuk penyerahan, "Fieldbook Data Entry" mesti mengimport data terus dari alat dan tidak boleh bergantung pada taipan tangan.

## Pekeliling yang berkuat kuasa: PUK 2009 dan KPUP 6/2009 mengatasi nilai lama

PUK 2009 terpakai kepada semua ukuran kadaster di Semenanjung dan WP Kuala Lumpur, Putrajaya dan Labuan. Para 7 PKPUP 5/2009 menyatakan bahawa "Pekeliling Ketua Pengarah Ukur dan Pemetaan Bilangan 3 Tahun 2002 dan Peraturan Ukur Kadaster 2002 adalah dengan ini dibatalkan". Ukuran ikut PUK 2002 hanya diterima sehingga 31 Disember 2009 ([PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf)). KPUP 6/2009 bertarikh 9 Disember 2009. Ia menetapkan amalan kerja luar dan pejabat dalam eKadaster, dan mengandungi Lampiran M1/M2 yang mentakrif struktur fail ASCII ([KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)). PKPUP 11/2021 (berdasarkan snippet carian) mengarahkan supaya ia dibaca bersama "PUK 2009 dan PKPUP 6/2009 yang masih berkuat kuasa". Ini bukti terbaik bahawa kedua-duanya belum diganti ([PKPUP 11/2021](https://www.jupem.gov.my/storage/upload/pekeliling/8257b-pekeliling-kpup-bilangan-11_2021.pdf)). Per. 18 PUK 2009 mewajibkan sistem koordinat: "Semua pengukuran di Semenanjung Malaysia mestilah menggunakan Sistem Koordinat Cassini Geosentrik" ([PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf)). PKPUP 3/2009 s.4.3.1 menegaskan bahawa sembilan origin negeri Cassini "shall continue to be used for cadastral surveys in the new geodetic frame" ([PKPUP 3/2009](https://jupem.gov.my/jupem18a/assets/uploads/files/pekeliling/e6846-pkpup3-2009.pdf)).

Pekeliling 2021 masih belum dapat dibaca dari teks penuh. PKPUP 12/2021 mengedarkan Peraturan Ukur Geomatik 2021. Snippet menunjukkan ia meliputi ukur geodetik, topografi, hidrografi dan utiliti, bukan ukur hakmilik ([PKPUP 12/2021](https://www.jupem.gov.my/jupem18a/assets/uploads/files/pekeliling/98dfb-pkpup-12_2021-peraturan-ukur-geomatik.pdf)). PKPUP 2/2021 dan 3/2021 memperkenalkan GDM2020 dan penukaran Cassini geosentrik kepada GDM2020 ([PKPUP 2/2021](https://www.jupem.gov.my/jupem18a/assets/uploads/files/pekeliling/d95f4-pkpup-2-2021.pdf); [PKPUP 3/2021](https://www.jupem.gov.my/jupem18a/assets/uploads/files/pekeliling/d9d1d-pkpup-3-2021.pdf)). Bagaimanapun, belum ada bukti bahawa NDCDB/eKadaster sudah beralih ke GDM2020 pada 2026. Untuk JTB pula, Akta Juruukur Tanah Berlesen 1958 (Akta 458) dipinda pada 2024 ([PEJUTA, taklimat Akta JTB Pindaan 2024](https://www.pejuta.com.my/wp-content/uploads/2025/03/Taklimat-Akta-dan-Peraturan-JTB-Pindaan-2024.pdf)), dan Peraturan JTB dipinda oleh P.U.(A) 309/2024 ([LJT](http://www.ljt.org.my/sites/default/files/ex_pdf/PUA309_2024.pdf)). Akta itu tidak menetapkan toleransi teknikal. Kesannya kepada app ialah sijil JTB pada Pelan Akui (KPUP 6/2009 5.2.3): "Saya … seorang Juruukur Tanah yang dilesenkan di bawah Akta Juruukur Tanah Berlesen 1958 (Akta 458), memperakui bahawa pengukuran telah dijalankan … semata-mata mengikut Peraturan–peraturan Juruukur Tanah Berlesen" ([KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)).

Jadual berikut membetulkan nilai lama yang masih beredar dalam nota snippet, blog dan nota kuliah. Semua nilai "betul" disemak dengan grep pada teks penuh yang dibekalkan pengguna.

| Perkara | Nilai lama (salah untuk 2009) | Nilai betul (sumber primer) | Asal nilai lama |
|---|---|---|---|
| Had tikaian bearing | 10"/stesen, maks 01'15" | **15"√n**, n = bilangan stesen (PUK 2009 Per. 41(1)(a); KPUP 6/2009 4.12.1) | PUK 2002 / PK 3/2003 |
| Tikaian lurus | 1:8000 ukuran baru / 1:4000 ukuran minimum "Per. 41" | **Tiada** dalam PUK 2009. Penerimaan dibuat melalui LSA + Chi-Square + 0.050 m (Per. 33, 37, 38(1)). "1:8000" hanya muncul dalam nota medan data Lampiran M2; "1:4000" hanya dalam takrif "Pelan pra-hitungan" | PUK 2002 / PK 3/2003 |
| Tanda lama | ≤40 m: 01', 0.015 m; >40 m: 30", 0.006 m/20 m | **Anjakan vektor √(ΔU²+ΔT²) ≤ 0.050 m** (bandar/pekan/pembangunan baru) / **0.10 m** (lain) (Per. 39(2)). Separuh had bagi tiga tanda asas tanam pastian (4.14.2) | PUK 2002 |
| Kaedah pelarasan | Bowditch (bearing/jarak), Transit (koordinat) | **Kuasa dua terkecil** (Per. 33(1); KPUP 6/2009 2.1, 4.11.1) | PK 3/2003 |
| "10" sudut antara garisan datum" | Per. 39(2) | KPUP 6/2009 **4.1.4** (semakan datum dua tanda NDCDB + tanda ketiga) | Salah rujuk |
| Bundar bearing muktamad | 10" | **01"** (4.11.2). Paparan pada Pelan Akui 10" (5.2.2 i(h)) | PK 3/2003 |
| Tanam pastian | Per. 43 | **Per. 40(2)** (Per. 43 = Pindaan Pelan Akui) | Salah rujuk |
| Origin Cassini | EPSG 3377–3385 (GP58, P253 dll. dengan FE/FN) | **PKPUP 3/2009 Jadual 5**, GDM2000 (2009), N=E=0 di origin | EPSG / GDM2000 Technical Manual |
| Datum | "3 tanda CRM" | **≥2 CRM berjarak ≥30 m** (≥75 m RTK dua initialisasi), atau 2 tanda NDCDB ≥40 m, dsb. (Per. 17). R6 item 12: senarai 2 CRM atau 3 NDCDB untuk kawalan | Snippet bercampur |
| Fail ASCII | "16 ASCII ialah format pra-eKadaster" | **16 fail JUPEM ASCII** masih disenaraikan dalam KPUP 6/2009 4.7.1 dan R6 item 3 | Inferens snippet yang salah |

## Fieldbook data entry: datum, terabas dan penutupan bearing ikut Per. 17–21 dan KPUP 6/2009 Bab 4

**Datum.** Per. 17 PUK 2009 mensyaratkan datum terdiri daripada salah satu daripada berikut. Pilihan pertama ialah sekurang-kurangnya dua CRM baru berjarak ≥30 m yang dicerap dengan GNSS, dalam empat kombinasi: MyRTKnet + statik; statik serentak; MyRTKnet dalam satu initialisasi (diulang dalam initialisasi kedua); atau ≥75 m dengan dua initialisasi. Pilihan kedua ialah dua tanda NDCDB berjarak ≥40 m yang dibuktikan dengan cerapan astronomi atau MyRTKnet. Pilihan ketiga ialah dua tanda NDCDB bersebelahan yang dibuktikan dengan tanda ketiga ([PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf)). KPUP 6/2009 4.1.4 menambah bahawa jarak garisan datum "hendaklah melebihi 30 meter dan memenuhi had anjakan … Peraturan 39(2)", dan sudut dalaman antara dua garisan "tidak melebihi 10"". Para 4.1.1 ii pula menyatakan bahawa bearing/jarak MyRTKnet hanya membuktikan kedudukan tanda dan "tidak digunapakai". Para 4.3.1 masih membenarkan ukuran **bermula** daripada "bearing anggaran, bearing kompas prismatik, bearing cerapan matahari atau nilai-nilai lama dari Surihan Kerjaluar atau Pelan Pra hitungan" ([KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)). Jadi datum "Andaian" dalam contoh pengguna sah sebagai titik mula buku kerja. Namun koordinat muktamad masih perlu diikat kepada titik tetap CRM/NDCDB dalam fail *.tps (5.1.1 iii). Semakan datum pula dibuat melalui anjakan vektor Per. 39 terhadap NDCDB.

**Terabas.** KPUP 6/2009 menetapkan peraturan rekod berikut ([KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)):

| Para | Peraturan |
|---|---|
| 4.3.4 | Cerapan pada dua penyilang, **penyilang kiri didahulukan** |
| 4.3.5 | Bearing direkod ke **01"** |
| 4.3.6 | Beza penyilang kiri–kanan **≤ 20"**; jika melebihi, cerap semula |
| 4.3.7 | Sudut pugak pertama setiap hari dibaca pada kedua-dua penyilang; beza **≤ 01'** |
| 4.4.1 | Jarak muktamad **mestilah jarak mendatar** |
| 4.4.2 | Jarak dibaca pada kedua-dua penyilang ke 0.001 m; beza **≤ 0.005 m** |
| 4.8.3 | Nombor stesen ialah integer, berturutan, dan digunakan sekali sahaja |

Kekerapan tutupan ditetapkan oleh Per. 20(2) dan 21(2): setiap **25 stesen atau 1 km (bandar)** atau **25 stesen atau 2.5 km (luar bandar)**, yang mana lebih dahulu dicapai ([PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf)). Per. 9(1) menegaskan bahawa "Sebarang pindaan bagi membuat pembetulan data cerapan adalah ditegah sama sekali. Data cerapan yang silap hendaklah dicerap semula". KPUP 6/2009 4.4.3 pula menyatakan "Sebarang kemasukan data secara manual (key-in) adalah dilarang sama sekali". Ini memberi kesan reka bentuk yang terus. Rekod cerapan mentah mesti tidak boleh diubah (immutable). Pembetulan dibuat dengan rekod "batal" (kod 7/99) diikuti cerapan semula, bukan dengan menyunting nilai. Mod taip tangan pula mesti ditanda dan disekat daripada eksport eKadaster.

**Bearing close dan close statement.** Per. 41(1)(a) menetapkan "15" √n di mana "n" adalah bilangan stesen". KPUP 6/2009 4.12.1 mengulanginya dan menetapkan pemberat LSA berikut: bearing 15", jarak 0.010 m, dan CRM tetap 0.020 m (U & T) ([KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)). Fail *.bcs (Bearing Close Statement) mentakrif kandungan penyata secara formal: ReadBearing ("dibaca"), SReadBearing ("Should read bearing", iaitu "sepatut dibaca"), DiffBearing, TotalOccStn, CorrNo dan CorrPerStn. Nota M2 39 menerangkan CorrPerStn sebagai "Correction per stone. DiffBearing/TotalOccStn". Pembetulan dicatat dalam fail *.cor, dengan medan CorrectionNo, ValuePerStone, Index, CorrectionType, StartStation dan LineCode. Format penyata pengguna sepadan satu-satu dengan medan *.bcs. Format itu ialah "Garisan 1-2 dibaca … / Sepatut dibaca … / Tikaian ialah … dlm 5 stn iaitu 2,4,6,10,1 / Pembetulan ialah … satu stn". Teks tidak menyatakan sama ada n termasuk stesen datum/tutup. Dalam contoh pengguna, n = bilangan stesen diduduki (TotalOccStn), dan ini paling selaras dengan *.bcs.

## Computation: misclose dan baseline ialah semakan pra-hantar, bukan penerimaan rasmi

**Misclose.** Kriteria penerimaan rasmi PUK 2009 ialah pelarasan "kaedah pelarasan kuasadua terkecil" (Per. 33(1)) yang hasilnya "mestilah lulus ujian statistik Chi Square" (Per. 38(1)), dengan "ketepatan koordinat larasan adalah 0.050 meter" (Per. 37) ([PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf)). Pelarasan rasmi dijalankan atas talian oleh Sistem Pemprosesan Berpusat JUPEM (5.1.1 i). Hanya status "lower bound dan level passed" boleh dimajukan untuk data lodgement (5.1.4) ([KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)). Oleh itu, pengiraan tikaian lurus dan Bowditch dalam app ialah alat semakan kendiri JTB sebelum menghantar. Ia sah dan berguna, tetapi tidak menggantikan LSA. Satu-satunya jejak "1:8000" dalam KPUP 6/2009 ialah nota M2 37, "First class survey can have only 1:8000 ratio or less". Nota itu menerangkan medan `Misclosure` dalam *.acs. Nota M2 35, "First class survey can have only 5% difference or less", pula menerangkan `Percentage`, selaras dengan had luas 5% Per. 38(4)(a). Nota M2 88 menyebut "Bowditch-misclosure" sebagai satu kaedah nilai kiraan. Kesimpulannya, tikaian lurus masih *direkod* dalam data eKadaster walaupun tidak menjadi syarat lulus dalam peraturan.

**Baseline.** Istilah "baseline" dalam app merangkumi beberapa semakan yang mempunyai asas peraturan berbeza:

| Semakan | Peraturan | Had |
|---|---|---|
| DFT (KPUP 6/2009 4.4.4) | Dijalankan setiap kali memulakan kerja baru. Jika bermula dari dua CRM yang saling nampak, DFT dibuat di atas garisan CRM–CRM | Beza jarak cerapan TS vs jarak kiraan koordinat CRM ≤ 0.020 m, dan jarak kiraan CRM digunapakai. Jika beza melebihi had, DFT "dalam had 0.010 meter" menentukan sama ada CRM ditentukan semula atau alat dikalibrasi |
| Semakan harian (4.4.5) | Jarak hari ini vs cerapan hari sebelumnya | ≤ 10 mm |
| Ujian EDM (Lampiran Q, Borang KPU 143) | C = Σ(A−B)/n; tempoh sah 6 bulan (R6 item 6) | Beza kalibrasi ≤ 0.010 m |
| Garis dasar GNSS (Per. 41(1)(b)) | — | ≤ 10 mm atau (5 mm + 2 ppm·L) |
| CRM GNSS masa hakiki (Lampiran GNSS para 3.4–3.6, 4.3.5) | Dua epok berasingan initialisasi, ≥5 satelit, PDOP < 6, hanya penyelesaian "Ambiguity Fixed" | Beza epok < 2 cm (U/T) dan 6 cm (tinggi) |
| Bearing cerapan matahari (Lampiran K) | Altitud ≥ 10°, jarak ke tanda rujukan ≥ 30 m | Beza antara set ≤ 10" |

Sumber bagi semua baris di atas: [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf). Fail *.bln (Base line) mempunyai medan FileName, FileNo, StnFromNo, OccStnNo, StnToNo, BaseLineNo, Index, BaseLineType dan LineCode. Maksud kod BaseLineType tidak dapat dipadankan daripada nota M2 (penomboran superskrip M1 tidak sepadan dengan nota M2).

## Output: fail JUPEM ASCII untuk eKadaster, DXF untuk lukisan sahaja

KPUP 6/2009 4.7.1 menyenaraikan 16 fail ASCII total station: *.fbk, *.cor, *.sob, *.bcs, *.acs, *.ncp, *.tps, *.fah, *.coo, *.edm, *.tpo, *.job, *.lot, *.bdy, *.po dan *.bln. Fail **mandatori untuk pelarasan** ialah *.fbk, *.coo, *.tps dan *.sob jika ada (5.1.1 ii). Fail lain tetap dihantar walaupun NULL, dan JTB menandatangani fail secara digital (4.10.2) ([KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)). **DXF tidak tersenarai di mana-mana** sebagai format penyerahan. Pelan Akui dijana oleh JUPEM daripada data terlaras. Per. 42(2) menyatakan "Nilai bearing dan jarak hendaklah dijana daripada koordinat NDCDB" ([PKPUP 5/2009](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf)). Maka DXF app ialah pelan kerja/pelanggan. Ia patut meniru konvensyen paparan Pelan Akui: bearing ke 10", jarak ke 0.001 m, dan luas mengikut Per. 38(3). Ia juga tidak boleh dilabel sebagai Pelan Akui.

**Laporan fieldbook** perlu memenuhi Per. 19(2)–(3): nama JTB, cerapan dan nilai pelarasan, maklumat lain yang diperlukan Jabatan, tandatangan digital JTB dan tarikh cerapan. KPUP 6/2009 4.6 menambah keperluan maklumat kalibrasi alat. Kepala laporan pengguna (Negeri, Daerah, Mukim, Seksyen, No fail, Lot, Jenis Kerja Ukur, Pengukur, KP, Tarikh Mula/Tamat, No. Siri Alat, Catitan) hampir sama dengan medan *.fah: FileName, FileNo, SurveyType, Negeri, Daerah, Mukim, Seksyen, Lot, SurveyorIC, StartDate, EndDate, InstNo dan Remarks. Lajur cerapan pengguna pula sepadan dengan *.fbk, seperti dalam jadual pemetaan di bawah.

## Contoh Lot 86451: format pengguna dipetakan kepada peraturan

Contoh output pengguna ialah Buku Kerja Luar Terabas Kadaster, Lot 86451, Mukim Batu Rakit, Kuala Nerus, Terengganu (fail `contoh_output_pengguna.md`). Logiknya telah dihasilkan semula dengan Python. Jadual berikut memisahkan **keperluan peraturan** daripada **amalan/pilihan pengguna**.

| Elemen dalam contoh pengguna | Logik (disahkan dengan kiraan semula) | Medan ASCII | Status |
|---|---|---|---|
| Stesen / BS / Pkt / FS (3 baris per blok) | Stesen belakang, stesen diduduki + jenis tanda, stesen hadapan | StnFromNo/Type, OccStnNo/Type, StnToNo/Type | Peraturan (struktur *.fbk) |
| FL, FR, Purata | Purata = bearing BS + purata sudut FL dan FR (FR + 180°). Cth. 210°15'50 dan 30°15'44 → 210°15'47 | CLTo, CRTo, AvgBearing (deg.mmss) | Peraturan: FL dahulu, ≤20", rekod 1" |
| BS stesen seterusnya | Purata **tidak dibundar** + 180° (105°55'31 → 285°55'31) | CLFrom/CRFrom | Amalan pengguna (wajar) |
| C1+/M1+ (pembetulan terkumpul) | C = garisan terabas, M = cerapan sisi ke tanda; "1" = nombor tutupan | *.cor (CorrectionNo, ValuePerStone, StartStation) | Konsep *.cor ialah peraturan; label C/M ialah amalan pengguna |
| Bering Muktamad | Purata + pembetulan, dibundar ke **10"** terhampir (31→30, 38→40, 34→30) | FinalBearing (*.ncp) | **Pilihan pengguna**. KPUP 6/2009 4.11.2 menetapkan bearing muktamad ke **01"**; 10" ialah ketepatan paparan Pelan Akui |
| Zenith, Jarak Muktamad | z = (FL + (360° − FR))/2; HD = SD·sin z, ke 0.001 m (28.506 @ 90°53'47 → 28.503) | VAToCL/CR, SDToCL/CR, HD | Peraturan: jarak muktamad mendatar, 0.001 m, beza ≤0.005 m |
| Datum "Andaian" 2→1 280°39'02, 34.087 m | Bearing andaian, garisan > 30 m | LineCode 1 = datum | Dibenarkan oleh 4.3.1; ikatan ke CRM/NDCDB masih wajib untuk LSA |
| DFT 6-10: 28.814 + 36.673 = 65.487, ralat 0.000 | Ujian A-B lawan C-A + C-B | *.edm / *.bln | Konsep DFT ialah peraturan (4.4.4); kaedah tiga titik ialah amalan pengguna |
| Bering Tertutup [CLS 1] | dibaca / sepatut dibaca / tikaian dlm n stn / pembetulan satu stn | *.bcs | Peraturan (15"√n; n=5 → 33.5") |
| Tikaian lurus 1:356,490 | Guna bearing **purata tidak dibundar** + Jarak Muktamad (dE −0.00057, dN −0.00015, Σ 209.669). Dengan bearing dibundar 10" → 1:243,078 | *.acs Misclosure | **Pilihan pengguna**: had 1:8000 (CLASS 1 bandar) / 1:4000 (CLASS 2 luar bandar) |
| Keluasan Petak 654 / 941 m² | Koordinat (bearing purata + Bowditch) → 653.52 / 941.00 m² | *.lot Area | Paparan Per. 38(3); kaedah Bowditch ialah semakan pengguna (rasmi = LSA) |

Pengguna mengesahkan pada 09/12/2026 bahawa CLASS 1 = ukuran bandar (1:8000) dan CLASS 2 = ukuran luar bandar (1:4000), dengan had bearing 15"√n untuk kedua-dua kelas. Pembezaan bandar/luar bandar ini sebenarnya **mempunyai kesan peraturan yang sah** di tempat lain, dan app wajar memanfaatkannya. Pemilihan CLASS boleh memacu Per. 21(2) (tutupan 1 km lawan 2.5 km) dan Per. 39(2) (anjakan tanda lama 0.050 lawan 0.10 m). Untuk tikaian lurus, kesannya hanya amalan. Satu amaran penting: nota M2 92 mentakrif medan `Class` dalam *.bdy/*.po sebagai "1 = First Class, 2 = Second Class, 3 = Third Class, D = Demarcation … **Only 1 is used in PU/QT**" ([KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)). Maka "CLASS 2" dalam UI pengguna (luar bandar) **tidak boleh** dieksport sebagai `Class = 2` dalam *.bdy untuk ukuran PU/QT. Kelas data eKadaster dan kelas UI pengguna ialah dua konsep berbeza.

Kod jenis tanda "Pkt" (piket) dalam contoh pengguna tiada dalam senarai M2 80. Senarai itu ialah BKB, BKBB, BL, BKL, PpBB dan diakhiri "etc…". Perbezaan kecil bearing sempadan (0–3") antara kiraan semula dan pelan pengguna, contohnya 5-7: 223°22'58" lawan 223°23'01", menunjukkan pengguna menggunakan kaedah pelarasan cerapan sisi atau pembundaran tertentu. Kaedah ini perlu disahkan dengan pengguna.

## Spesifikasi untuk app

**A. Formula teras**

```
Purata bearing     = BS_bearing + ((FL_FS − FL_BS) + (FR_FS − FR_BS))/2   [mod 360]
Semak FL/FR        = |FL − (FR ± 180°)| ≤ 20"  (4.3.6)
Zenith purata      z = (FL_V + (360° − FR_V))/2
Jarak mendatar     HD = SD · sin z ; |SD_FL − SD_FR| ≤ 0.005 m (4.4.2)
Bearing hadapan    BS(i+1) = Purata(i) + 180° (tidak dibundar)
Tikaian bearing    Δβ = dibaca − sepatut dibaca ; lulus jika |Δβ| ≤ 15"·√n
Pembetulan         c = −Δβ / n (CorrPerStn) ; stesen ke-k: k·c (terkumpul)
Latit/Dipat        ΔN = HD·cos β ; ΔE = HD·sin β  (β = purata, belum dibundar)
Tikaian lurus      e = √((ΣΔN)² + (ΣΔE)²) ; nisbah 1 : floor(ΣHD / e)
Bowditch (semakan) δN_i = −(ΣΔN)·HD_i/ΣHD ; δE_i = −(ΣΔE)·HD_i/ΣHD
Inverse            β = atan2(ΔE, ΔN) mod 360 ; s = √(ΔE² + ΔN²)
Tanda lama         d = √(ΔU² + ΔT²) vs NDCDB ≤ 0.050 / 0.100 m (separuh bagi 3 tanda asas)
Luas               shoelace pada koordinat terlaras
Skala Cassini      s' = s·[1 + cos²φo·(Ea² + EaEb + Eb²)/(6R²)]  (PKPUP 3/2009 4.3.2(c))
```

Formula skala dan arc-to-chord diambil daripada [PKPUP 3/2009](https://jupem.gov.my/jupem18a/assets/uploads/files/pekeliling/e6846-pkpup3-2009.pdf). Contoh kiraan: di Batu Rakit (E ≈ 17 km dari origin Terengganu), pembetulan skala ≈ 3.7 ppm, iaitu < 1 mm bagi terabas 209 m. Jadi kesannya boleh diabaikan untuk lot kecil, tetapi app tetap perlu mengiranya untuk garisan panjang.

**B. Toleransi (keperluan peraturan, kecuali yang ditanda)**

| Semakan | Had | Sumber |
|---|---|---|
| Tikaian bearing | 15"√n | Per. 41(1)(a) |
| GNSS garis dasar | ≤10 mm atau 5 mm + 2 ppm·L | Per. 41(1)(b) |
| Aras stratum | 0.012√K m | Per. 41(1)(c) |
| Ketepatan koordinat larasan | 0.050 m; Chi-Square 5% lulus | Per. 37, 38(1) |
| Pemberat LSA | 15", 0.010 m, CRM 0.020 m | 4.12.1 iii |
| FL–FR bearing / sudut pugak / jarak | 20" / 01' / 0.005 m | 4.3.6, 4.3.7, 4.4.2 |
| DFT / CRM–TS / harian / EDM | 0.010 / 0.020 / 0.010 / 0.010 m | 4.4.4, 4.4.5, R6 |
| Datum | > 30 m; sudut semakan ≤ 10" | 4.1.4, Per. 17 |
| Tanda on-line | bearing kiraan vs asal ≤ 20" | 4.5.2 iii(c) |
| Tutupan | 25 stn / 1 km bandar; 25 stn / 2.5 km luar bandar | Per. 21(2) |
| Sela tanda / radiasi | ≤ 300 m (saling nampak) / 200 m; radiasi ≤ 300 m single-leg; jarak minimum 0.1 m | Per. 26, 4.2.3 |
| Luas vs PU | 5% (<40 ha); 2 ha (40–200 ha); 1% (>200 ha) | Per. 38(4)(a) |
| Matahari | altitud ≥10°; beza set ≤10" | Lampiran K |
| Tikaian lurus | **CLASS 1: 1:8000; CLASS 2: 1:4000** | **Pilihan pengguna** + nota M2 37 (bukan peraturan) |

**C. Pembundaran.** Simpan semua nilai dalam ketepatan penuh. Bacaan bearing dan bearing muktamad laras ke **1"** (4.3.5, 4.11.2). Paparan jadual Pelan Akui/DXF ke **10"** dengan carry darjah/minit (5.2.2 i(h)). Pengguna memilih 10" untuk "Bering Muktamad" pada laporan fieldbook; jadikan ini tetapan dan simpan 1" dalam eksport ASCII. Jarak dan koordinat ke **0.001 m** (4.11.3, Per. 36(2)). Luas dijana ke 0.1 m² dan dipaparkan mengikut Per. 38(3): ≤1 ha → 0.0001 ha; 1–10 ha → 0.001 ha; >10 ha → 0.01 ha; m² dibundar ke integer. Kaedah half-up atau half-even tidak dinyatakan; guna half-up dan tandakan sebagai PERLU DISAHKAN.

**D. Kod rekod (Lampiran M2).**

| Kategori | Kod |
|---|---|
| LineCode (jenis cerapan) | 1 datum, 2 normal, 3 on_line, 4 bering_tutup, 5 azimuth, 6 ki, 7 batal, 8 offset, 9 tp, 10 topo, 11 dpi, 99 Cancel |
| Rekod *.tps | T (Traverse), B (Boundary), C (Connection), L (Lot: LotNo, Negeri, Daerah, Mukim, Seksyen, Area), K (Coordinate, R = Rigid / P = Plotting); fail diakhiri `END`; CRLF |
| Tanda | BKB, BKBB, BL, BKL, PpBB, … |
| Negeri | 01 Johor … 11 Terengganu, 14 WP KL |
| Kelas data | 1/2/3/D (PU/QT = 1 sahaja) |
| Unit | M, H, A, F, R; panjang F/L/I/D |
| Jenis garisan *.bdy | 1 Boundary, 2 Connection; ValueCode: 0 Survey, 1 Ki(ra), 2 Scaled, 3 Not Set |

**E. Format fail ASCII.** Sudut ditulis dalam `deg.mmss` (cth. `103.3010` = 103°30'10"), tarikh `yyyymmdd` dan masa `hhmmss`. Nama fail ikut No. Fail, cth. `PUSEL12-2002.fbk`. Susunan medan:

| Fail | Medan |
|---|---|
| *.fbk | FileName(10), FileNo(20), StnFromNo/Type/Serial, OccStnNo/Type/Serial, StnToNo/Type/Serial, CLFrom, CRFrom, CLTo, CRTo, AvgBearing, VAToCL, VAToCR, SDToCL(10), SDToCR(10), HD(10), ObsDate, ObsTime, LineCode(2), Remarks(30), ParentFrom, ParentTo |
| *.bcs | FileName, FileNo, StnFrom…, OccStn…, StnTo…, ReadBearing, SReadBearing, DiffBearing, TotalOccStn(3), CorrNo(3), CorrPerStn, Remarks |
| *.coo | FileName, FileNo, StnNo, MarkDesc, Serial, North(12), East(12), Code, Remarks |
| *.ncp | OccStnNo/Type/Serial, StnToNo/Type/Serial, FinalBearing(10, deg.mmss), FinalDistance, Remarks, LineCode |
| *.edm | InstNo, Negeri, SurveyorIC, Location, Code, JUBLID, PillarFrom, PillarTo, StdPillarDist, InstPillarDist, DistanceDiff, SumDiff, ObsTime, ObsDate, Temp, Updated |

Sumber: Lampiran M1/M2 ([KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)). Contoh M2 menunjukkan pemisah koma, tetapi pemisah untuk fail selain *.tps tidak dinyatakan secara eksplisit.

**F. Cassini (PKPUP 3/2009 Jadual 5, GDM2000 (2009), GRS80, FE = FN = 0).** Sumber: [PKPUP 3/2009](https://jupem.gov.my/jupem18a/assets/uploads/files/pekeliling/e6846-pkpup3-2009.pdf).

| Negeri | Origin | Lat | Long |
|---|---|---|---|
| Johor | Gunung Belumut | 2°02'33.20279" | 103°33'39.83599" |
| N. Sembilan & Melaka | Gun Hill | 2°42'43.63412" | 101°56'22.92628" |
| Pahang | Gunung Sinyum | 3°42'38.69308" | 102°26'04.60447" |
| Selangor | Bukit Asa | 3°40'48.37751" | 101°30'24.48130" |
| **Terengganu** | **Gunung Gajah Trom** | **4°56'44.97144"** | **102°53'37.00068"** |
| P. Pinang & S. Perai | Fort Cornwallis | 5°25'15.20204" | 100°20'40.75188" |
| Kedah & Perlis | Gunung Perak | 5°57'52.81981" | 100°38'10.93028" |
| Perak | Gunung Hijau Larut | 4°51'32.64361" | 100°48'55.46334" |
| Kelantan | Bukit Panau (Baru) | 5°53'37.07908" | 102°10'32.24004" |

Contoh untuk Terengganu: `+proj=cass +lat_0=4.945825400 +lon_0=102.893611300 +x_0=0 +y_0=0 +ellps=GRS80 +units=m +no_defs`. Nilai perpuluhan mesti dikira daripada DMS dalam kod, bukan disalin dalam bentuk dibundar. Bagi titik 5.45°N, 103.05°E, parameter ini memberi **N 55755.586, E 17330.935**. EPSG 3381 pula memberi N 55756.949, E 17347.308 (beza ~1.4 m U, ~16.4 m T) ([epsg.io/3381](https://epsg.io/3381)). Ujian kawalan wajib dalam app: contoh rasmi s.4.6 (Kedah/Perlis), dengan input 6°08'22.98682"N 100°23'06.56827"E, mesti memberi **N 19364.3084, E −27805.4141**. Nilai ini dihasilkan semula tepat dengan pyproj. Simpan juga baris kedua Jadual 5 (GDM2000 asal) sebagai pilihan, dan tag realisasi datum pada setiap koordinat. Formula GDM2000 → GDM2000 (2009) ialah φ″ + ZN/30 dan λ″ + ZE/30, dengan Z = A00 + A01N + A10E + A11EN.

**G. Perkara PERLU DISAHKAN**

1. Sama ada n dalam 15"√n termasuk stesen datum/tutup, dan sama ada had dikenakan per gelung atau per rangkaian.
2. Pemisah medan dan lebar tetap bagi fail ASCII selain *.tps; maksud kod CorrectionType dan BaseLineType (superskrip M1 tidak sepadan dengan M2).
3. Status GDM2020 untuk kadaster pada 2026, dan kandungan PKPUP 2/2021, 3/2021, 5/2021 dan 12/2021 (belum dibaca dari teks penuh). Ini termasuk dakwaan snippet "30 km dari stesen MyRTKnet".
4. Sama ada GDM2000 (2009) masih realisasi NDCDB terkini, atau Rev2016 telah digunakan.
5. Kaedah pembundaran (half-up/half-even), dan sama ada CorrPerStn boleh menyimpan perpuluhan saat (contoh pengguna: "0°00'00.00").
6. Kod tanda "Pkt" (piket) dalam *.fbk/*.coo; senarai M2 80 tidak lengkap ("etc…").
7. Kaedah tepat pengguna bagi bearing sempadan (beza 0–3", cth. 5-7), sama ada melalui pelarasan cerapan sisi atau pembundaran.
8. Model LSA Sistem Pemprosesan Berpusat (sentering, ppm, darjah kebebasan): contoh R1 menggunakan tetapan STAR*NET contoh, bukan tetapan JUPEM.
9. Bentuk "DFT dalam had 0.010 m": teks 4.4.4 iv(a) menyebutnya secara tidak langsung, tanpa formula.
10. Sama ada Akta 458 (pindaan 2024) dan P.U.(A) 309/2024 menambah keperluan rekod/tandatangan buku kerja luar; tarikh kuat kuasa pindaan juga belum disahkan.

## Kesimpulan

Pada dasarnya, app ini mempunyai dua lapisan yang mesti dipisahkan dengan jelas dalam kod dan UI. **Lapisan pertama ialah lapisan peraturan**: rekod cerapan dua penyilang yang tidak boleh diubah, had 15"√n, jarak mendatar ke 0.001 m, semakan anjakan vektor dan tutupan 25 stesen / 1 km / 2.5 km, eksport 16 fail ASCII dengan `deg.mmss`, serta Cassini Jadual 5 PKPUP 3/2009. **Lapisan kedua ialah lapisan amalan pengguna**: bundar 10" pada Bering Muktamad, tikaian lurus 1:8000/1:4000 mengikut CLASS, Bowditch untuk keluasan semakan, dan DXF. Lapisan kedua sah sebagai semakan kendiri, tetapi tidak boleh mencetak "LULUS" seolah-olah ia keputusan eKadaster. Keputusan rasmi hanya datang daripada LSA dan Chi-Square JUPEM. Contoh Lot 86451 menunjukkan logik pengguna sudah sangat hampir dengan medan *.fbk/*.bcs/*.cor. Dari segi kejuruteraan, kerja paling penting bukan lagi formula. Kerja paling penting ialah tiga perkara. Pertama, mengimport data terus dari alat untuk mematuhi larangan key-in 4.4.3. Kedua, memastikan medan `Class` dalam *.bdy kekal `1` untuk PU/QT walaupun pengguna memilih CLASS 2. Ketiga, mengunci parameter Cassini kepada Jadual 5 dengan ujian regresi Kedah/Perlis rasmi, supaya ralat EPSG antara sentimeter hingga meter tidak terlepas ke dalam pelan.
