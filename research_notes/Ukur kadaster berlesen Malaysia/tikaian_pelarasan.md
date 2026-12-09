# Piawaian Ketepatan Hitungan Terabas Ukur Kadaster Malaysia (JUPEM / Juruukur Tanah Berlesen): Tikaian, Pelarasan, Pembundaran

> **Nota kaedah (penting untuk penulis laporan):** Semua WebFetch ke sumber primer gagal kerana rangkaian sesi menyekat hos `www.jupem.gov.my`, `people.utm.my` dan `repositori.mypolycc.edu.my` (ralat DNS / allow-list). Semua angka di bawah datang daripada **petikan carian web** (snippet) yang memetik teks PUK 2009, PKPUP 6/2009, PK 3/2003 dan nota kuliah. Petikan biasanya dipetik secara verbatim (Bahasa Melayu), tetapi saya tidak dapat membaca PDF penuh untuk mengesahkan nombor peraturan dan konteks. Item yang hanya disokong satu sumber sekunder ditanda **PERLU DISAHKAN**. Untuk mengesahkan, buka:
> - PKPUP Bil. 5/2009 (PUK 2009): https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf
> - KPUP Bil. 6/2009 (Garis Panduan Amalan Kerja Ukur Kadaster dalam persekitaran eKadaster): https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf
> - PK 3/2003 (dibatalkan, rujukan sejarah): https://www.jupem.gov.my/storage/upload/pekeliling/da25f-6.-pek-3-2003.pdf

## 1. Had tikaian lurus (linear misclosure) dan sumber pekeliling

### Takeaway
Di bawah PUK 2009 (dikuatkuasakan melalui PKPUP Bil. 5/2009), Peraturan 41 "Tikaian Maksimum" menetapkan tikaian lurus **1 dalam 8000 bagi keseluruhan ukuran baru**, atau **tidak kurang daripada 1 dalam 4000 bagi ukuran minimum** (sebahagian sempadan lot diterima pakai daripada ukuran lama). Pembahagian rasmi semasa ialah "ukuran baru vs ukuran minimum", bukan "Kelas 1 / Kelas 2"; label Kelas 1 (1:8000) / Kelas 2 (1:4000) ialah terminologi lama/nota kuliah.

### Cited Findings
- PUK 2009 digubal dan dikuatkuasakan melalui Pekeliling Ketua Pengarah Ukur dan Pemetaan Malaysia Bil. 5/2009; ukuran mengikut PUK 2002 masih diterima sehingga 31 Disember 2009. — [PKPUP 5/2009, JUPEM](https://www.jupem.gov.my/storage/upload/pekeliling/5b7e2-pekkpupbil52009.pdf); [Blog Budak Ukur UTM](https://budakukur9396utm.blogspot.com/2010/03/peraturan-ukur-kadaster-2009.html)
- PKPUP 5/2009 menyenaraikan "TIKAIAN YANG DIBENARKAN — 41. Tikaian Maksimum" (tajuk disahkan dalam snippet; jadual nilai terpotong). — [PKPUP 5/2009](https://www.jupem.gov.my/jupem18a/assets/uploads/files/pekeliling/5b7e2-pekkpupbil52009.pdf)
- Teks peraturan (diterbitkan semula): "tikaian lurus ialah (i) 1 dalam 8000 bagi keseluruhan ukuran baru; atau (ii) tidak kurang daripada 1 dalam 4000 bagi ukuran minimum" — 1:4000 terpakai "bilamana tikaian lurusnya tidak dapat dicapai disebabkan oleh tikaian lurus dari ukuran lama yang kurang memuaskan." — [Freelance Land Surveyor blog 2009](http://geomaticms.blogspot.com/2009/); [Peraturan Ukur, pdfcoffee](https://pdfcoffee.com/peraturan-ukur-pdf-free.html)
- Nilai sama dalam PK 3/2003 (dibatalkan): "tidak kurang daripada 1 dalam 8000 bagi keseluruhan ukuran baru" dan 1 dalam 4000 bagi ukuran minimum dengan sebahagian sempadan lot diterima pakai; tikaian lurus dihitung ke atas setiap lot. — [PK 3/2003, JUPEM](https://www.jupem.gov.my/storage/upload/pekeliling/da25f-6.-pek-3-2003.pdf)
- PEK 1/2007 juga menyatakan tikaian lurus minimum tidak kurang daripada 1:8,000 (merujuk peraturan 2003). — [PEK 1 2007, UTM tlchoon](https://people.utm.my/tlchoon/wp-content/uploads/sites/891/2015/09/PEK-1-2007.pdf) (snippet carian sahaja)
- Slaid kuliah UTM menyenaraikan "1 : 8000 dan ke atas" dengan rujukan PKPUP 5 & 6/2009. — [UTM, 2 Implementation of Cadastre Survey](https://people.utm.my/tlchoon/wp-content/uploads/sites/891/2023/10/2-Implementation-of-Cadastre-Survey-BM.pdf) (snippet)
- Pengarah Ukur boleh menggunakan budi bicara menerima ukuran yang tidak mencapai had jika ada justifikasi munasabah. — [Freelance Land Surveyor blog](http://geomaticms.blogspot.com/2009/)
- Terminologi kelas (sumber tidak rasmi): Kelas Satu = kawalan & ukuran hakmilik bandar/pekan, tikaian lurus 1/8000 hingga 1/25000; Kelas Kedua = kawasan desa, 1/4000 hingga 1/15000. — [Malaysia SurveyTeam blog](https://surveyorteam.blogspot.com/2011/04/ukuran-kelas.html)
- Nota kuliah: "Ukur Terabas kelas satu 1 : 8,000; Ukur Terabas kelas dua 1 : 4,000". — [Cg302 Kadaster Ukur 3, Slideshare](https://www.slideshare.net/slideshow/cg302-kadaster-ukur-3/40526519)
- Perbandingan serantau: Arahan Kerja Kadaster Brunei mensyaratkan tikaian linear ≥ 1:4000 atau Q-factor ≤ 0.008. — [Survey Dept Brunei](https://www.survey.gov.bn/wp-content/uploads/2026/01/Cadastral-Work-Instruction-Malay-FINAL_16-Okt-2021-1.pdf) (bukan Malaysia; konteks sahaja)

### Inferences
- Aplikasi patut menyediakan dua mod semakan: `UKURAN_BARU` (had 1:8000) dan `UKURAN_MINIMUM` (had 1:4000), dengan label alternatif "Kelas 1/Kelas 2" untuk keserasian istilah lama.
- Tikaian lurus = √(ΣΔU² + ΣΔT²) ... dinyatakan sebagai 1 : (Σjarak / tikaian), dibundarkan ke bawah (konservatif) kepada integer; lulus jika nisbah ≥ 8000 (atau 4000).
- Hitungan dibuat bagi setiap lot (PK 3/2003), jadi aplikasi patut mengira tikaian per poligon lot, bukan hanya terabas keseluruhan.

### Gaps
- Teks verbatim Peraturan 41 PUK 2009 dari PDF rasmi tidak dapat dibaca (hos disekat) — **PERLU DISAHKAN** subperenggan tepat (41(a)/(b)?).
- Sama ada label "Kelas Pertama/Kedua" masih wujud secara rasmi dalam PUK 2009 — **PERLU DISAHKAN**; bukti menunjukkan tidak.
- Tiada sumber untuk had khusus PKPUP 6/2009 per jenis ukuran (cth. ukuran strata / SKL).

## 2. Had tikaian sudut / bearing, penutupan bearing, dan agihan pembetulan

### Takeaway
Tikaian bearing maksimum: **10" setiap stesen, dengan perbezaan terkumpul maksimum 01' 15" semasa menutup bearing** (PUK 2009 Per. 41 / PK 3/2003). Pembetulan tikaian bearing **diagihkan secara kumulatif mengikut bilangan stesen** dalam terabas tertutup (iaitu sama rata per stesen, terkumpul). Jadual "1'15" / 2'30"" yang beredar dalam nota kuliah ialah klasifikasi kelas terabas umum (Pekeliling 3/2003 menurut slaid UTM), bukan had kadaster semasa.

### Cited Findings
- "10" setiap stesen dengan perbezaan terkumpul maksimum 01' 15" semasa menutup bearing" — PK 3/2003 dan teks PUK 2009 diterbitkan semula. — [PK 3/2003, JUPEM](https://www.jupem.gov.my/storage/upload/pekeliling/da25f-6.-pek-3-2003.pdf); [Freelance Land Surveyor blog](http://geomaticms.blogspot.com/2009/); [Kadaster, Scribd](https://www.scribd.com/doc/258427586/Kadaster)
- Pembetulan tikaian bearing "diagihkan secara kolektif mengikut bilangan stesen yang diduduki dalam terabas tertutup"; bearing dihitung kepada 10" terhampir (PK 3/2003). — [PK 3/2003, JUPEM](https://www.jupem.gov.my/storage/upload/pekeliling/da25f-6.-pek-3-2003.pdf)
- Klasifikasi kelas (blog/nota kuliah): tikaian sudut Kelas Pertama 1' 15", Kelas Dua 2' 30", Kelas Tiga > 2' 30". — [Blog Budak Ukur UTM](https://budakukur9396utm.blogspot.com/2010/03/peraturan-ukur-kadaster-2009.html)
- Slaid UTM (rujuk Pekeliling 3/2003): Kelas 1 < 1'15" & > 1:8000; Kelas 2 1'15"–2'30" & 1:4000–1:8000; Kelas 3 > 2'30" & < 1:4000. — [UTM 910 Office Practice](https://people.utm.my/tlchoon/wp-content/uploads/sites/891/2023/10/910-Office-Practice-BM.pdf) (snippet carian; tidak dapat dibaca penuh)
- KPUP 6/2009 seksyen 4.12.1 "Tikaian Ukuran" (ms 42–43) menetapkan tikaian maksimum; snippet memetik "15" √n di mana 'n' adalah bilangan stesen", tikaian GNSS ≤ 10 mm atau (a + bL) mm dengan a = 5 mm, b = 2 ppm, dan tikaian ukur aras stratum ≤ 0.012√K m (K dalam km). — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf); [Garis Panduan Amalan Kerja eKadaster, dokumen.tips](https://dokumen.tips/documents/garis-panduan-amalan-kerja-ukur-kadaster-dalam-persekitaran-.html) — **PERLU DISAHKAN**: konteks 15"√n tidak jelas (kemungkinan had bearing bagi ukuran stratum/kawalan, bukan terabas kadaster am; ringkasan carian salah melabelnya sebagai "linear").
- Slaid UTM: had sudut dalaman antara dua garisan tidak melebihi 10 saat (PKPUP 5 & 6/2009); 10" dikaitkan dengan Per. 39(2) PUK 2009. — [UTM, 2 Implementation of Cadastre Survey](https://people.utm.my/tlchoon/wp-content/uploads/sites/891/2023/10/2-Implementation-of-Cadastre-Survey-BM.pdf) (snippet) — **PERLU DISAHKAN**
- Tesis UiTM: ukur kadaster Malaysia menggunakan bearing sebagai data utama pelarasan kadaster. — [UiTM IR 87966](https://ir.uitm.edu.my/87966/1/87966.pdf)

### Inferences
- Semakan aplikasi: `|tikaian_bearing| ≤ min(10" × n, 75")` di mana n = bilangan stesen (cth. n ≤ 7 had ialah 10"·n; n ≥ 8 had dihadkan 01'15"). Tafsiran "10" setiap stesen DAN maksimum terkumpul 01'15"" ini ialah inferens daripada teks — **PERLU DISAHKAN** sama ada kedua-dua syarat digabung begini.
- Agihan: pembetulan stesen ke-i = −(tikaian / n) × i (kumulatif), kemudian dibundarkan; baki pembundaran perlu diserap supaya bearing penutup tepat sama dengan bearing datum.
- Bearing tutup dibuat ke garisan datum (bearing asal/terima pakai), bukan sudut dalaman Σ = (n−2)×180°; terabas kadaster Malaysia adalah berasaskan bearing (whole-circle bearing).

### Gaps
- Nilai tepat KPUP 6/2009 4.12.1 untuk bearing terabas kadaster tidak dapat dibaca.
- Kaedah rasmi bagi pembundaran pembetulan per stesen (1" atau 10") — **PERLU DISAHKAN**.

## 3. Kaedah pelarasan dan persembahan bearing/jarak terlaras

### Takeaway
Pekeliling JUPEM menetapkan **pelarasan tikaian bearing dan jarak dengan kaedah Bowditch**, manakala **pelarasan koordinat dengan kaedah Transit atau kaedah lain yang diperakukan**. Dalam persekitaran eKadaster / Sistem Kadaster Berkoordinat (CCS), JUPEM menggunakan pelarasan kuasa dua terkecil (LSA) di peringkat jabatan, tetapi hitungan juruukur (fail kerja) masih Bowditch.

### Cited Findings
- "pelarasan tikaian bearing dan jarak hendaklah dibuat dengan menggunakan kaedah Bowditch, manakala pelarasan koordinat dibuat dengan kaedah Transit atau kaedah lain yang diperakukan." — [PK 3/2003, JUPEM](https://www.jupem.gov.my/storage/upload/pekeliling/da25f-6.-pek-3-2003.pdf) (snippet carian; **PERLU DISAHKAN** sama ada ayat sama dikekalkan dalam KPUP 6/2009)
- Bowditch: pembetulan berkadaran panjang garisan; pembetulan latit = tikaian latit × (jarak garisan / jumlah jarak); sama bagi dipat. — [USM, Analisis Data Terabas](https://civil.eng.usm.my/wamin/lecture1/FYPGeomatik/Travers/index/web/analisis_data.htm)
- Slaid UTM menyenaraikan Bowditch dan Transit sebagai kaedah pelarasan; tikaian segi empat (ΔU, ΔT) ditukar ke bentuk polar dan dinyatakan sebagai nisbah panjang terabas : tikaian. — [UTM 910 Office Practice](https://people.utm.my/tlchoon/wp-content/uploads/sites/891/2023/10/910-Office-Practice-BM.pdf) (snippet)
- LSA lebih jitu berbanding Bowditch; Sistem Kadaster Berkoordinat menggantikan Bowditch/Transit dengan pelarasan kuasa dua terkecil. — [Sistem Kadaster Berkoordinat, hazis.wordpress](https://hazis.wordpress.com/amalan-dan-kerja-kerja-di-topografi/sistem-kadaster-berkoordinat-pengenalan/); [Malaysia Coordinated Cadastral System, PTSB](https://upk.ptsb.edu.my/penerbitan/Malaysia_Coordinated_Cadastral_System.pdf)
- Tesis UiTM: pelarasan sudut mengurangkan perambatan ralat dalam rangkaian kadaster lebih baik berbanding pelarasan bearing. — [UiTM IR 42520](https://ir.uitm.edu.my/42520/1/42520.pdf) (snippet)

### Inferences
- Aliran hitungan aplikasi: (1) bearing cerapan → semak & laras tikaian bearing (agihan per stesen); (2) kira latit = jarak × cos(bearing), dipat = jarak × sin(bearing); (3) Jumlah Latit/Dipat → tikaian ΔU, ΔT; (4) tikaian lurus & nisbah 1:x; (5) laras Bowditch → latit/dipat terlaras; (6) kira semula bearing & jarak terlaras daripada latit/dipat terlaras (inverse); (7) koordinat terlaras.
- Lajur jadual tipikal ("pembetulan", "bearing terlaras", "jarak terlaras") — tiada sumber primer mengenai susun atur borang, **PERLU DISAHKAN** dengan contoh fail kerja/borang JUPEM.
- Pilihan Transit/LSA boleh ditawarkan sebagai opsyen, tetapi Bowditch patut menjadi lalai.

### Gaps
- Tiada sumber mengenai format borang hitungan rasmi (cth. "Borang Hitungan Terabas") dalam eKadaster.

## 4. Unit dan pembundaran (bearing, jarak, koordinat, format DMS)

### Takeaway
Rejim 2009 (KPUP 6/2009 / eKadaster): **bacaan jarak ke 0.001 m (perbezaan dibenarkan ≤ 0.005 m), jarak akhir terlaras ke 0.001 m, bearing akhir terlaras ke 01", koordinat ke 0.001 m.** Rejim lama (PK 3/2003 / PUK 2002): bearing dihitung ke 10" terhampir (atau ke saat dan ditunjuk pada Pelan Akui ke 10"), jarak ke 0.001 m, perbezaan bacaan jarak ≤ 0.004 m.

### Cited Findings
- KPUP 6/2009: bacaan jarak direkod ke 0.001 meter terhampir, perbezaan dibenarkan tidak melebihi 0.005 meter; jarak akhir dilaraskan ke 0.001 meter terhampir; bearing akhir dilaraskan ke 01" terhampir; koordinat setiap titik dihitung dan ditunjukkan ke 0.001 meter terhampir. — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf) (snippet; **PERLU DISAHKAN** untuk bearing 01" dan koordinat 0.001 m kerana ringkasan carian menggabungkan beberapa sumber)
- PK 3/2003: "bearing hendaklah dihitung kepada 10" terhampir dan jarak kepada 0.001 meter terhampir"; perbezaan bacaan jarak "tidak melebihi 0.004 meter"; pekeliling ini dibatalkan oleh pekeliling 2009. — [PK 3/2003, JUPEM](https://www.jupem.gov.my/storage/upload/pekeliling/da25f-6.-pek-3-2003.pdf)
- PUK 2002 (salinan PDF): setiap bearing dihitung ke saat terhampir dan direkod sebagai bearing akhir, ditunjukkan pada Pelan Akui ke 10" terhampir. — [Peraturan Ukur, pdfcoffee](https://pdfcoffee.com/peraturan-ukur-pdf-free.html) — **PERLU DISAHKAN**
- Blog memetik toleransi bearing 10" dan jarak 0.0025 m daripada PK 3/2003 — tidak dapat disahkan. — [aazale blogspot](https://aazale.blogspot.com/2013/07/jenis-kerja-di-topografi-1.html)

### Inferences
- Simpan semua nilai dalaman dalam ketepatan penuh (double / radian); bundarkan hanya untuk paparan/output: bearing ke 1" (mod eKadaster) atau 10" (mod warisan, pilihan), jarak & koordinat ke 0.001 m.
- Format DMS lazim pelan Malaysia: `123°45'20"` (darjah 0–359, minit & saat 2 digit). Tiada sumber primer untuk format typografi tepat — **PERLU DISAHKAN**.
- Pembundaran bearing ke 10" memerlukan pengendalian carry (cth. 59'55" → 1°00'00").

### Gaps
- Peraturan pembundaran half-up vs half-even tidak dinyatakan dalam mana-mana sumber.

## 5. Latit/dipat, Jumlah Latit/Dipat, ungkapan tikaian 1:xxxx, dan keluasan

### Takeaway
Latit = jarak × cos(bearing) (Utara +), dipat = jarak × sin(bearing) (Timur +); Jumlah Latit dan Jumlah Dipat bagi terabas tertutup memberi tikaian ΔU, ΔT; tikaian lurus = √(ΔU²+ΔT²) dinyatakan 1 : (Σjarak/tikaian). Perbezaan keluasan diukur vs diluluskan PBN: **≤ 5% bagi luas < 40 ha; ≤ 2 ha bagi 40–200 ha; ≤ 1% bagi > 200 ha** (PUK, Per. 38(4) dirujuk oleh KPUP 6/2009 seksyen 4.13).

### Cited Findings
- Tikaian dalam bentuk segi empat ditukar ke polar dan dinyatakan sebagai nisbah panjang terabas kepada jarak tikaian. — [UTM 910 Office Practice](https://people.utm.my/tlchoon/wp-content/uploads/sites/891/2023/10/910-Office-Practice-BM.pdf) (snippet)
- Pembetulan Bowditch latit/dipat = tikaian × jarak garisan / jumlah jarak. — [USM Analisis Data](https://civil.eng.usm.my/wamin/lecture1/FYPGeomatik/Travers/index/web/analisis_data.htm)
- KPUP 6/2009 seksyen 4.13 "Perbezaan Keluasan" (ms 44); 4.13.1 "Had penerimaan perbezaan keluasan yang diukur berbanding keluasan yang diluluskan oleh Pihak Berkuasa Negeri (PBN) adalah seperti berikut"; perbezaan keluasan lot SKL dengan kelulusan PU mematuhi Peraturan 38(4), PUK 2009. — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- "tidak melebihi 5 % bagi luas di bawah 40 hektar"; "tidak melebihi 2 hektar bagi luas antara 40 hektar dan 200 hektar"; "tidak melebihi 1 % bagi luas melebihi 200 hektar"; perbezaan melebihi had dilaporkan kepada Pengarah Ukur dan dirujuk kepada PBN melalui Pentadbir Tanah. — [Peraturan Ukur, pdfcoffee](https://pdfcoffee.com/peraturan-ukur-pdf-free.html); [Freelance Land Surveyor blog](http://geomaticms.blogspot.com/2009/); [Cg302 Slideshare](https://slideshare.net/MDIKDSZANMDINTAM/cg302-kadaster-ukur-3) — nilai konsisten merentas sumber sekunder; **PERLU DISAHKAN** nombor peraturan (38(4)?) dalam teks rasmi.
- Jika keluasan diukur kurang daripada keluasan diluluskan, surat persetujuan tuan tanah diperlukan sebagai alternatif surat kelulusan PBN. — [JUPEM PK.03.NEG Semakan Kualiti Data Ukuran Kerjaluar](https://www.jupem.gov.my/v1/wp-content/uploads/2016/04/PK.03.NEG-Semakan-Kualiti-Data-Ukuran-Kerjaluar.pdf)
- 1 ha = 10,000 m². — (umum)

### Inferences
- Keluasan dikira dengan formula koordinat (shoelace / double meridian distance) daripada koordinat terlaras, bukan cerapan mentah.
- Semakan keluasan aplikasi: `luas_ha < 40 → |Δ|/luas_lulus ≤ 5%`; `40 ≤ luas_ha ≤ 200 → |Δ| ≤ 2 ha`; `> 200 → |Δ|/luas_lulus ≤ 1%`; amaran tambahan jika Δ negatif (perlu persetujuan tuan tanah).

### Gaps
- Peraturan pembundaran keluasan untuk Pelan Akui (cth. m² ke integer, atau hektar ke 4 tempat perpuluhan) — tiada sumber ditemui, **PERLU DISAHKAN**.
- Takrif "luas" untuk pemilihan baris jadual (luas diluluskan atau luas diukur) — tidak jelas.

## 6. Sambungan kepada tanda sempadan, semakan tanda lama dan had penerimaan

### Takeaway
Had anjakan sempadan (Per. 39(2) PUK 2009): **garisan ≤ 40 m: bearing 01' dan jarak 0.015 m; garisan > 40 m: bearing 30" dan jarak 0.006 m setiap 20 m, anjakan maksimum 0.05 m.** Garisan yang dijadikan datum mesti > 30 m dan memenuhi had ini. Tanda hilang/berganjak melebihi had mesti ditanam pastian.

### Cited Findings
- Per. 39(2) PUK 2009: "Penentuan anjakan sempadan adalah seperti berikut - (a) bagi garisan yang tidak melebihi 40 meter, bearing 01' dan jarak 0.015 meter; dan (b) bagi garisan yang melebihi 40 meter, bearing 30" dan jarak 0.006 meter setiap 20 meter dengan anjakan maksimum 0.05 meter." — [Freelance Land Surveyor blog](http://geomaticms.blogspot.com/2009/); [Peraturan Ukur, pdfcoffee](https://pdfcoffee.com/peraturan-ukur-pdf-free.html); [Kadaster, Scribd](https://www.scribd.com/doc/258427586/Kadaster)
- KPUP 6/2009: "jarak garisan yang akan dijadikan sebagai datum hendaklah melebihi 30 meter dan memenuhi had anjakan yang dibenarkan seperti dinyatakan pada Peraturan 39(2), PUK 2009." — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf)
- PK 3/2003 mempunyai nilai sama (">40 m: bearing melebihi 30" dan jarak melebihi 0.006 meter setiap 20 meter, anjakan maksimum 0.050 meter"). — [PK 3/2003](https://www.jupem.gov.my/storage/upload/pekeliling/da25f-6.-pek-3-2003.pdf)
- KPUP 6/2009: tanda di atas sempadan lurus ditanam pada sela tidak melebihi 300 m (jarak minimum 0.1 m); offset untuk menggantikan tanda lama tidak melebihi 300 m berdasarkan koordinat asal (NDCDB); had anjakan tiga tanda lama untuk tanam pastian ialah separuh daripada had maksimum anjakan vektor; tanda hilang/berganjak melebihi had dikehendaki tanam pastian. — [KPUP 6/2009](https://www.jupem.gov.my/storage/upload/pekeliling/cb282-kpup-bil.-6-2009.pdf) (snippet; **PERLU DISAHKAN** maksud tepat "separuh had anjakan vektor")
- Brunei (perbandingan): > 40 m toleransi 0.006 m per 20 m, maksimum 0.05 m. — [Survey Dept Brunei](https://www.survey.gov.bn/wp-content/uploads/2026/01/Cadastral-Work-Instruction-Malay-FINAL_16-Okt-2021-1.pdf)

### Inferences
- Semakan tanda lama dalam aplikasi: bagi setiap garisan antara dua tanda lama, bandingkan bearing & jarak cerapan dengan rekod (Pelan Akui / NDCDB):
  - L ≤ 40 m: |Δbearing| ≤ 60", |Δjarak| ≤ 0.015 m
  - L > 40 m: |Δbearing| ≤ 30", |Δjarak| ≤ min(0.006 × L/20, 0.050) m
  - Pemilihan datum: garisan > 30 m yang lulus ujian di atas.
- Sama ada 0.006 m "setiap 20 m" dikira berkadar (L/20) atau per segmen penuh (ceil(L/20)) — **PERLU DISAHKAN**.

### Gaps
- Had spesifik untuk sambungan ke BM, CRM (Cadastral Reference Mark) atau stesen GNSS/MyRTKnet tidak ditemui (selain GNSS ≤ 10 mm atau 5 mm + 2 ppm dalam 4.12.1 KPUP 6/2009 — **PERLU DISAHKAN** konteks).
- PKPUP 12/2021 "Peraturan Ukur Geomatik 2021" wujud ([UTM salinan](https://people.utm.my/tlchoon/wp-content/uploads/sites/891/2022/10/pkpup-12_2021-peraturan-ukur-geomatik-2021.pdf); [JUPEM](https://www.jupem.gov.my/jupem18a/assets/uploads/files/pekeliling/98dfb-pkpup-12_2021-peraturan-ukur-geomatik.pdf)) — kemungkinan mengemas kini/menggantikan sebahagian PUK 2009; kandungannya tidak dapat dibaca. **PERLU DISAHKAN** sama ada had tikaian & anjakan masih sama selepas 2021.
