// Projek contoh: Lot 86451, Mukim Batu Rakit (data buku kerja luar yang dibekalkan pengguna).
export function sampleProject() {
  return {
    name: 'Contoh — Lot 86451 Batu Rakit',
    fahrasat: {
      negeri: 'TERENGGANU', daerah: 'KUALA NERUS', mukim: 'BATU RAKIT', seksyen: '000', noFail: 'PROJEK',
      noLot: '86451', jenisKerja: '', noBuku: '1', pengukur: '', ic: '', tarikhMula: '2026-12-06',
      tarikhTamat: '2026-12-06', kelas: '1', unit: 'Meter', noSiriAlat: '', catitan: '',
    },
    settings: { bearingStyle: 'deg', boundaryStep: 1, prefixP: true, title: 'PELAN TERABAS & PECAH SEMPADAN — LOT 86451 (MUKIM BATU RAKIT, KUALA NERUS)' },
    start: { E: '0', N: '0' },
    datum: { from: '2', to: '1', fromMark: 'Pkt', toMark: 'Pkt', jenis: 'Andaian', bearing: '280.3902',
      zFL: '90.4936', zFR: '269.1032', dFL: '34.091', dFR: '34.091', tarikh: '2026-12-06', knownBearing: '', knownDist: '' },
    dft: { A: '6', B: '10', ab1: '65.487', ab2: '65.487', ca1: '28.814', ca2: '28.814', cb1: '36.673', cb2: '36.673' },
    obs: [
      o('2', '1', '3', 'BKB', '280.3902', '210.1550', '100.3902', '30.1544', '89.3305', '270.2705', '4.278', '4.278'),
      o('2', '1', '4', 'Pkt', '280.3902', '105.5532', '100.3902', '285.5530', '89.5308', '270.0704', '38.997', '38.997'),
      o('4', '2', '5', 'BKL', '285.5531', '261.4136', '105.5531', '81.4132', '90.1005', '269.5003', '4.347', '4.347'),
      o('4', '2', '6', 'Pkt', '285.5531', '222.3039', '105.5531', '42.3036', '89.5543', '270.0419', '40.697', '40.697'),
      o('6', '4', '7', 'BKL', '42.3038', '356.0731', '222.3038', '176.0729', '90.3705', '269.2303', '4.513', '4.513'),
      o('6', '4', '8', 'BKL', '42.3038', '298.5907', '222.3038', '118.5904', '90.5350', '269.0616', '28.506', '28.506'),
      o('6', '4', '9', 'BKB', '42.3038', '297.4406', '222.3038', '117.4404', '89.3557', '270.2417', '33.541', '33.541'),
      o('6', '4', '10', 'Pkt', '42.3038', '290.0544', '222.3038', '110.0541', '90.5051', '269.0921', '65.494', '65.494'),
      o('10', '6', '11', 'BKL', '110.0543', '61.5022', '290.0543', '241.5020', '89.5151', '270.0813', '6.376', '6.376'),
      o('10', '6', '1', 'Pkt', '110.0543', '36.1817', '290.0543', '216.1814', '90.4026', '269.1940', '30.403', '30.403'),
      o('1', '10', '2', 'Pkt', '216.1816', '100.3904', '36.1816', '280.3900', '', '', '', ''),
      o('1', '10', '12', 'BKL', '216.1816', '135.4840', '36.1816', '315.4838', '90.3955', '269.2017', '5.697', '5.697'),
    ],
    known: [],
    planOld: [],
    lots: [
      { name: 'PETAK (1)', pts: '12, 3, 9, 11' },
      { name: 'PETAK (2)', pts: '3, 5, 7, 8, 9' },
    ],
    lines: '12-5, 5-7, 7-8, 11-8, 11-12, 3-9',
  };
}

function o(at, bs, fs, fsMark, flBs, flFs, frBs, frFs, zFL, zFR, dFL, dFR) {
  return { at, atMark: 'Pkt', bs, fs, fsMark, jenis: 'auto', flBs, flFs, frBs, frFs, zFL, zFR, dFL, dFR, bsBearing: '', catatan: '' };
}
