# Pengesahan origin Cassini daripada PKPUP 3/2009 (teks penuh dibekal pengguna)

Sumber: SUMBER_PRIMER_PKPUP_3_2009_teks_penuh.txt, s.4.5 Jadual 5 "Re-definition of State Cadastral Origins in GDM2000 and GDM2000 (2009) Coordinates" (ms 34) dan s.4.6 Test Examples (ms 35). Diuji dengan pyproj 3.8 (+proj=cass, GRS80, x_0=y_0=0).

## Takeaway
- Cassini kadaster ("Geocentric Cassini") menggunakan origin negeri TRADISIONAL dengan Northing = Easting = 0.000 di origin (BUKAN origin GP58/P253 dsb. dengan FE/FN offset seperti EPSG 3377–3385).
- Setiap negeri ada DUA set koordinat origin: baris pertama = **GDM2000 (2009)**, baris kedua = **GDM2000**. Disahkan dengan contoh ujian rasmi s.4.6 (Kedah/Perlis) — padanan 0.1 mm:
  - Origin baris pertama + titik GDM2000(2009) (6°08'22.98682", 100°23'06.56827") → N 19364.3084, E −27805.4141 ✓ (sama tepat dengan contoh "Geocentric Cassini (2009)").
  - Origin baris kedua + titik GDM2000 (6°08'22.98892", 100°23'06.57684") → N 19364.3195, E −27805.4063 ✓ (sama tepat dengan contoh "Geocentric Cassini").
- **EPSG 3383 TIDAK sepadan** dengan contoh rasmi: memberi N 19364.3127, E −27805.3264 (beza ~8 cm). **EPSG 3381 (Terengganu)** berbeza ~16 m Easting dan ~1.4 m Northing daripada origin Jadual 5 pada titik ujian 5.45°N 103.05°E (sistem koordinat berbeza origin; tidak boleh digunakan bersilih). → App MESTI guna parameter Jadual 5 PKPUP 3/2009 (2009), bukan EPSG/epsg.io. Ini membatalkan cadangan proj4 dalam pengesahan_datum_cassini.md untuk kegunaan kadaster.

## Jadual 5 (lat N, long E; N=E=0.000 di origin)
| Negeri | Stesen origin | GDM2000 (2009) | GDM2000 |
|---|---|---|---|
| Johor | Gunung Belumut | 2°02'33.20279" 103°33'39.83599" | 2°02'33.20196" 103°33'39.83730" |
| Negeri Sembilan & Melaka | Gun Hill | 2°42'43.63412" 101°56'22.92628" | 2°42'43.63383" 101°56'22.92969" |
| Pahang | Gunung Sinyum | 3°42'38.69308" 102°26'04.60447" | 3°42'38.69263" 102°26'04.60772" |
| Selangor | Bukit Asa | 3°40'48.37751" 101°30'24.48130" | 3°40'48.37778" 101°30'24.48581" |
| Terengganu | Gunung Gajah Trom | 4°56'44.97144" 102°53'37.00068" | 4°56'44.97184" 102°53'37.00496" |
| Pulau Pinang & Seberang Perai | Fort Cornwallis | 5°25'15.20204" 100°20'40.75188" | 5°25'15.20433" 100°20'40.76024" |
| Kedah & Perlis | Gunung Perak | 5°57'52.81981" 100°38'10.93028" | 5°57'52.82155" 100°38'10.93860" |
| Perak | Gunung Hijau Larut | 4°51'32.64361" 100°48'55.46334" | 4°51'32.64488" 100°48'55.47038" |
| Kelantan | Bukit Panau (Baru) | 5°53'37.07908" 102°10'32.24004" | 5°53'37.07975" 102°10'32.24529" |

Contoh proj4 (Terengganu, GDM2000 2009):
`+proj=cass +lat_0=4.945825400 +lon_0=102.893611300 +x_0=0 +y_0=0 +ellps=GRS80 +units=m +no_defs` (nilai perpuluhan dikira daripada DMS di atas: lat_0 = 4+56/60+44.97144/3600, lon_0 = 102+53/60+37.00068/3600 — app hendaklah kira daripada DMS, jangan salin bundaran).

## Gaps
- Sama ada GDM2000 (2009) masih yang terkini pada 2026 (GDM2020 / Rev2016 belum disahkan) — PERLU DISAHKAN.
