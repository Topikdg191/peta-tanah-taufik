// Pengiraan buku kerja luar kadaster: purata penyilang, bering belakang dibawa, pembetulan bering
// tertutup, jarak ufuk, tikaian lurus, pelarasan Bowditch, koordinat, keluasan dan semakan.
import { FULL, HALF, norm, roundTo, parseAngle, toRad, bearingOf } from './angles.js';

export const KELAS = {
  '1': { nama: 'CLASS 1', ket: 'Ukuran bandar', nisbah: 8000, anjakan: 0.050 },
  '2': { nama: 'CLASS 2', ket: 'Ukuran luar bandar', nisbah: 4000, anjakan: 0.10 },
};

export const HAD = {
  beringPerAkarN: 15,     // 15"√n — PUK 2009 Per. 41(1)(a); KPUP 6/2009 4.12.1
  bezaPenyilang: 20,      // beza sudut penyilang kiri/kanan — KPUP 6/2009
  bezaJarak: 0.005,       // beza bacaan jarak — KPUP 6/2009
  datumMin: 30,           // garisan datum > 30 m — PUK 2009 Per. 17; KPUP 6/2009 4.1.4
  dft: 0.010,             // ujian jarak EDM (DFT) — KPUP 6/2009 Borang Q
  semakDuaKali: 0.010,    // tanda dicerap dua kali dari stesen berlainan (semakan dalaman)
};

const num = v => {
  if (v === '' || v == null) return NaN;
  const n = Number(String(v).replace(',', '.'));
  return Number.isFinite(n) ? n : NaN;
};
const r3 = x => roundTo(x, 0.001);
const key = (a, b) => `${a}>${b}`;
const nm = s => String(s ?? '').trim();

function meanOf(a, b) {
  const A = Number.isFinite(a), B = Number.isFinite(b);
  if (A && B) return (a + b) / 2;
  return A ? a : B ? b : NaN;
}

// Purata sudut zenith: (Z kiri + (360° − Z kanan)) / 2
function zenithMean(zFL, zFR) {
  const a = parseAngle(zFL), b = parseAngle(zFR);
  const bb = Number.isFinite(b) ? FULL - b : NaN;
  return meanOf(a, bb);
}

// Jarak ufuk = purata jarak condong × sin(zenith). Tiada zenith → jarak dianggap ufuk.
function reduceDistance(dFL, dFR, zFL, zFR) {
  const d1 = num(dFL), d2 = num(dFR);
  const d = meanOf(d1, d2);
  const z = zenithMean(zFL, zFR);
  const horiz = Number.isFinite(z) ? d * Math.sin(toRad(z)) : d;
  return { d1, d2, slope: d, z, horiz, final: Number.isFinite(horiz) ? r3(horiz) : NaN };
}

function angleDiff(a, b) { // a − b dinormalkan ke 0..360
  return norm(a - b);
}

export function compute(p) {
  const errors = [], warnings = [];
  const kelas = KELAS[p.fahrasat?.kelas] || KELAS['1'];
  const known = new Map();      // bering diketahui/dicerap: key(a,b) → saat
  const coords = new Map();     // nama → {E,N,...}

  // ---------- Datum ----------
  const D = p.datum || {};
  const dFrom = nm(D.from), dTo = nm(D.to);
  const datumBrg = parseAngle(D.bearing);
  const datumDist = reduceDistance(D.dFL, D.dFR, D.zFL, D.zFR);
  const datum = { from: dFrom, to: dTo, jenis: D.jenis || 'Andaian', bearing: datumBrg,
    bearingFinal: Number.isFinite(datumBrg) ? norm(roundTo(datumBrg, 10)) : NaN,
    d1: datumDist.d1, d2: datumDist.d2, slope: datumDist.slope, z: datumDist.z, zFL: parseAngle(D.zFL), zFR: parseAngle(D.zFR),
    dist: datumDist.final, tarikh: D.tarikh || '' };
  if (!dFrom || !dTo) errors.push('Datum: isi stesen "Dari" dan "Ke".');
  else if (!Number.isFinite(datumBrg)) errors.push('Datum: bering tidak sah.');
  else {
    known.set(key(dFrom, dTo), norm(datumBrg));
    known.set(key(dTo, dFrom), norm(datumBrg + HALF));
  }
  const sE = num(p.start?.E), sN = num(p.start?.N);
  const E0 = Number.isFinite(sE) ? sE : 0, N0 = Number.isFinite(sN) ? sN : 0;
  if (dFrom) coords.set(dFrom, { E: E0, N: N0, role: 'stn', mark: D.fromMark || 'Pkt', fixed: true });
  if (dFrom && dTo && Number.isFinite(datumBrg) && Number.isFinite(datumDist.final)) {
    const t = toRad(datumBrg);
    coords.set(dTo, { E: E0 + datumDist.final * Math.sin(t), N: N0 + datumDist.final * Math.cos(t),
      role: 'stn', mark: D.toMark || 'Pkt', fixed: true, viaDatum: true });
  }
  if (Number.isFinite(datumDist.final) && datumDist.final <= HAD.datumMin)
    warnings.push(`Garisan datum ${dFrom}-${dTo} ${datumDist.final.toFixed(3)} m — mesti melebihi ${HAD.datumMin} m (PUK 2009 Per. 17).`);
  if (Number.isFinite(datumDist.d1) && Number.isFinite(datumDist.d2) && Math.abs(datumDist.d1 - datumDist.d2) > HAD.bezaJarak + 1e-9)
    warnings.push(`Datum: beza bacaan jarak ${Math.abs(datumDist.d1 - datumDist.d2).toFixed(3)} m melebihi ${HAD.bezaJarak} m.`);

  // ---------- Blok cerapan ----------
  const obs = (p.obs || []).map((o, i) => ({ ...o, i, at: nm(o.at), bs: nm(o.bs), fs: nm(o.fs) }));
  const laterAt = new Set();
  const blocks = [];
  // Jenis automatik: stesen hadapan yang kemudiannya diduduki = garisan terabas (C)
  obs.forEach((o, idx) => {
    o.occupiedLater = obs.slice(idx + 1).some(x => x.at === o.fs);
  });

  const reachedByTraverse = new Set(dFrom ? [dFrom] : []);
  for (const o of obs) {
    const b = { i: o.i, at: o.at, bs: o.bs, fs: o.fs, atMark: o.atMark || 'Pkt', fsMark: o.fsMark || '', flags: [], catatan: o.catatan || '' };
    blocks.push(b);
    if (!o.at || !o.bs || !o.fs) { b.flags.push('Isi stesen, stesen belakang dan stesen hadapan.'); b.invalid = true; continue; }
    // Bering belakang
    let bsB = known.get(key(o.at, o.bs));
    const manual = parseAngle(o.bsBearing);
    if (Number.isFinite(manual)) bsB = norm(manual);
    if (!Number.isFinite(bsB)) { b.flags.push(`Bering ${o.at}→${o.bs} belum diketahui (cerap dahulu garisan itu atau isi bering belakang).`); b.invalid = true; continue; }
    b.bsBearing = bsB;
    const flBs = parseAngle(o.flBs), flFs = parseAngle(o.flFs), frBs = parseAngle(o.frBs), frFs = parseAngle(o.frFs);
    const aL = Number.isFinite(flBs) && Number.isFinite(flFs) ? angleDiff(flFs, flBs) : NaN;
    const aR = Number.isFinite(frBs) && Number.isFinite(frFs) ? angleDiff(frFs, frBs) : NaN;
    if (!Number.isFinite(aL) && !Number.isFinite(aR)) { b.flags.push('Isi bacaan penyilang kiri dan/atau kanan.'); b.invalid = true; continue; }
    let ang;
    if (Number.isFinite(aL) && Number.isFinite(aR)) {
      let d = aR - aL;
      if (d > HALF) d -= FULL; if (d < -HALF) d += FULL;
      if (Math.abs(d) > HAD.bezaPenyilang + 1e-9) b.flags.push(`Beza penyilang kiri/kanan ${Math.abs(d).toFixed(0)}" melebihi ${HAD.bezaPenyilang}".`);
      ang = norm(aL + d / 2);
      b.bezaPenyilang = d;
    } else ang = Number.isFinite(aL) ? aL : aR;
    b.angL = aL; b.angR = aR; b.angle = ang;
    // Purata dibundar ke 1" (seperti buku kerja luar), dan nilai ini dibawa ke stesen seterusnya
    b.purata = norm(roundTo(bsB + ang, 1));
    // Bacaan asal untuk laporan
    Object.assign(b, { flBs, flFs, frBs, frFs, zFL: parseAngle(o.zFL), zFR: parseAngle(o.zFR) });
    const dist = reduceDistance(o.dFL, o.dFR, o.zFL, o.zFR);
    Object.assign(b, { d1: dist.d1, d2: dist.d2, slope: dist.slope, zMean: dist.z, horiz: dist.horiz, dist: dist.final });
    if (Number.isFinite(dist.d1) && Number.isFinite(dist.d2) && Math.abs(dist.d1 - dist.d2) > HAD.bezaJarak + 1e-9)
      b.flags.push(`Beza bacaan jarak ${Math.abs(dist.d1 - dist.d2).toFixed(3)} m melebihi ${HAD.bezaJarak} m.`);

    // Jenis
    const isDatumPair = (o.at === dFrom && o.fs === dTo) || (o.at === dTo && o.fs === dFrom);
    let jenis = o.jenis && o.jenis !== 'auto' ? o.jenis : null;
    if (!jenis) {
      if (isDatumPair && reachedByTraverse.has(o.at) && o.at !== dFrom) jenis = 'T';
      else if (o.occupiedLater || o.fs === dTo) jenis = 'C';
      else jenis = 'M';
    }
    b.jenis = jenis;
    if (jenis === 'T') {
      b.sepatut = known.get(key(o.at, o.fs));
      if (!Number.isFinite(b.sepatut)) { b.flags.push(`Bering sepatut ${o.at}→${o.fs} tidak diketahui.`); }
    }
    if (jenis === 'C') {
      known.set(key(o.at, o.fs), b.purata);
      known.set(key(o.fs, o.at), norm(b.purata + HALF));
      reachedByTraverse.add(o.fs);
      if (!Number.isFinite(b.dist)) b.flags.push('Garisan terabas tiada jarak.');
    }
    if (jenis === 'M' && !Number.isFinite(b.dist)) b.flags.push('Tiada jarak — tanda tidak dapat dikoordinatkan.');
  }

  // ---------- Bering tertutup & pembetulan ----------
  const closes = [];
  const corrAt = new Map(); // stesen → {corr, closeNo}
  let segStart = 0, base = 0;
  blocks.forEach((b, idx) => {
    if (b.invalid || b.jenis !== 'T' || !Number.isFinite(b.sepatut)) return;
    const seg = blocks.slice(segStart, idx + 1).filter(x => !x.invalid && (x.jenis === 'C' || x.jenis === 'T'));
    const stns = [];
    seg.forEach(x => { if (!stns.includes(x.at)) stns.push(x.at); });
    const dibaca = norm(b.purata + base);
    let tik = b.sepatut - dibaca;
    if (tik > HALF) tik -= FULL; if (tik < -HALF) tik += FULL;
    const n = stns.length;
    const per = n ? tik / n : 0;
    const had = HAD.beringPerAkarN * Math.sqrt(n);
    const no = closes.length + 1;
    stns.forEach((s, k) => { if (!corrAt.has(s)) corrAt.set(s, { corr: base + per * (k + 1), no }); });
    closes.push({ no, at: b.at, fs: b.fs, blockIdx: idx, dibacaAsal: b.purata, dibaca, sepatut: b.sepatut,
      tikaian: tik, stns, n, per, had, ok: Math.abs(tik) <= had + 1e-9 });
    if (Math.abs(tik) > had + 1e-9) errors.push(`Bering tertutup [CLS ${no}]: tikaian ${Math.abs(tik).toFixed(0)}" melebihi had 15"√${n} = ${had.toFixed(1)}" (PUK 2009 Per. 41).`);
    base += tik;
    segStart = idx + 1;
  });
  if (!closes.length && blocks.some(b => b.jenis === 'C')) warnings.push('Tiada bering tertutup — terabas belum ditutup ke garisan datum.');

  for (const b of blocks) {
    if (b.invalid) continue;
    const c = corrAt.get(b.at);
    const prev = closes.length ? closes[closes.length - 1] : null;
    b.corr = c ? c.corr : (prev ? base : 0);
    b.closeNo = c ? c.no : (prev ? prev.no + 1 : 1);
    b.corrLabel = `${b.jenis === 'M' ? 'M' : 'C'}${b.closeNo}`;
    b.bearing = norm(b.purata + b.corr);          // dibetulkan, tidak dibundar (untuk hitungan)
    b.muktamad = norm(roundTo(b.bearing, 10));    // Bering Muktamad dibundar ke 10"
  }

  // ---------- Terabas: koordinat, tikaian lurus, Bowditch ----------
  const legs = blocks.filter(b => !b.invalid && b.jenis === 'C' && Number.isFinite(b.dist));
  const raw = new Map([[dFrom, coords.get(dFrom)]]);
  const chain = [];
  let linear = null;
  for (const b of legs) {
    const from = raw.get(b.at) || coords.get(b.at);
    if (!from) { b.flags.push(`Koordinat stesen ${b.at} belum diketahui.`); continue; }
    const t = toRad(b.bearing);
    const pt = { E: from.E + b.dist * Math.sin(t), N: from.N + b.dist * Math.cos(t) };
    chain.push({ b, from: b.at, to: b.fs, dE: b.dist * Math.sin(t), dN: b.dist * Math.cos(t), dist: b.dist });
    if (b.fs === dTo && coords.get(dTo)?.viaDatum) {
      const tgt = coords.get(dTo);
      const sumL = chain.reduce((s, l) => s + l.dist, 0);
      const misE = pt.E - tgt.E, misN = pt.N - tgt.N;
      const mis = Math.hypot(misE, misN);
      const perim = sumL + datumDist.final;
      const ratio = mis > 0 ? perim / mis : Infinity;
      linear = { misE, misN, mis, sumL, perim, ratio, had: kelas.nisbah, ok: ratio >= kelas.nisbah, kelas,
        legs: chain.map(l => ({ from: l.from, to: l.to, bearing: l.b.bearing, dist: l.dist, dE: l.dE, dN: l.dN })) };
      // Bowditch: pembetulan berkadar jarak terkumpul
      let cum = 0;
      for (const l of chain) {
        cum += l.dist;
        if (l.to === dTo) continue;
        const r = raw.get(l.to);
        raw.set(l.to, { ...r, E: r.E - misE * cum / sumL, N: r.N - misN * cum / sumL, adjusted: true });
      }
      chain.length = 0;
      if (!linear.ok) errors.push(`Tikaian lurus 1 : ${Math.floor(ratio).toLocaleString('en')} tidak menepati had ${kelas.nama} 1 : ${kelas.nisbah.toLocaleString('en')}.`);
    } else if (!raw.has(b.fs)) {
      raw.set(b.fs, { ...pt, role: 'stn', mark: b.fsMark || 'Pkt' });
    }
  }
  if (!linear && legs.length) warnings.push('Terabas belum ditutup ke stesen datum — tiada pelarasan dan tikaian lurus.');
  for (const [k, v] of raw) if (k && !coords.has(k)) coords.set(k, v);
  // tanda stesen terabas
  for (const b of blocks) if (!b.invalid && coords.has(b.at) && coords.get(b.at).role === 'stn' && b.atMark) coords.get(b.at).mark = b.atMark;

  // ---------- Cerapan sisi (tanda sempadan) ----------
  const dupChecks = [];
  for (const b of blocks) {
    if (b.invalid || b.jenis !== 'M' || !Number.isFinite(b.dist)) continue;
    const from = coords.get(b.at);
    if (!from) { b.flags.push(`Koordinat stesen ${b.at} belum diketahui.`); continue; }
    const t = toRad(b.bearing);
    const pt = { E: from.E + b.dist * Math.sin(t), N: from.N + b.dist * Math.cos(t), role: 'mark', mark: b.fsMark || '', from: b.at };
    b.E = pt.E; b.N = pt.N;
    if (coords.has(b.fs)) {
      const c = coords.get(b.fs);
      const d = Math.hypot(pt.E - c.E, pt.N - c.N);
      dupChecks.push({ name: b.fs, from1: c.from || '(terabas)', from2: b.at, beza: d, ok: d <= HAD.semakDuaKali });
      if (d > HAD.semakDuaKali) b.flags.push(`Tanda ${b.fs} dicerap semula: beza ${d.toFixed(3)} m.`);
    } else coords.set(b.fs, pt);
  }

  // ---------- Lot / petak ----------
  const lots = (p.lots || []).map(l => {
    const pts = String(l.pts || '').split(/[\s,;]+/).map(nm).filter(Boolean);
    const missing = pts.filter(x => !coords.has(x));
    const out = { name: l.name || '', pts, missing, edges: [] };
    if (pts.length < 3 || missing.length) return out;
    let s = 0;
    pts.forEach((a, i) => {
      const P = coords.get(a), Q = coords.get(pts[(i + 1) % pts.length]);
      s += P.E * Q.N - Q.E * P.N;
      out.edges.push(lineOf(coords, a, pts[(i + 1) % pts.length]));
    });
    out.area = Math.abs(s) / 2;
    let cx = 0, cy = 0;
    pts.forEach(a => { cx += coords.get(a).E; cy += coords.get(a).N; });
    out.label = { E: cx / pts.length, N: cy / pts.length };
    return out;
  });

  // Garisan sempadan: senarai eksplisit (cth "12-5, 5-7, 3-9") atau sisi semua lot
  let boundaries = [];
  const explicit = String(p.lines || '').trim();
  if (explicit) {
    for (const tok of explicit.split(/[,;\n]+/)) {
      const ch = tok.split('-').map(nm).filter(Boolean);
      for (let i = 0; i + 1 < ch.length; i++) {
        if (coords.has(ch[i]) && coords.has(ch[i + 1])) boundaries.push(lineOf(coords, ch[i], ch[i + 1]));
        else warnings.push(`Garisan ${ch[i]}-${ch[i + 1]}: tanda tiada koordinat.`);
      }
    }
  } else {
    const seen = new Map();
    for (const l of lots) for (const e of l.edges) {
      const k2 = [e.from, e.to].sort().join('|');
      if (seen.has(k2)) seen.get(k2).shared = true; else { seen.set(k2, e); boundaries.push(e); }
    }
  }
  lots.forEach(l => { if (l.missing.length) warnings.push(`${l.name || 'Lot'}: tanda ${l.missing.join(', ')} tiada koordinat.`); });

  // ---------- Baseline / semakan ----------
  const dft = computeDFT(p.dft);
  if (dft && Number.isFinite(dft.ralat) && Math.abs(dft.ralat) > HAD.dft + 1e-9)
    warnings.push(`DFT: ralat ${dft.ralat.toFixed(3)} m melebihi ${HAD.dft} m.`);

  const datumCheck = (() => {
    const kb = parseAngle(D.knownBearing), kd = num(D.knownDist);
    if (!Number.isFinite(kb) && !Number.isFinite(kd)) return null;
    let db = Number.isFinite(kb) && Number.isFinite(datumBrg) ? datumBrg - kb : NaN;
    if (db > HALF) db -= FULL; if (db < -HALF) db += FULL;
    return { knownBearing: kb, knownDist: kd, bezaBering: db, bezaJarak: Number.isFinite(kd) ? datumDist.final - kd : NaN };
  })();

  const oldMarks = (p.known || []).filter(k => nm(k.name)).map(k => {
    const c = coords.get(nm(k.name)); const E = num(k.E), N = num(k.N);
    if (!c || !Number.isFinite(E) || !Number.isFinite(N)) return { name: nm(k.name), jenis: k.jenis, missing: true };
    const dE = c.E - E, dN = c.N - N, v = Math.hypot(dE, dN);
    return { name: nm(k.name), jenis: k.jenis, E, N, cE: c.E, cN: c.N, dE, dN, anjakan: v, had: kelas.anjakan, ok: v <= kelas.anjakan + 1e-9 };
  });
  oldMarks.forEach(m => { if (m.ok === false) warnings.push(`Tanda ${m.name}: anjakan ${m.anjakan.toFixed(3)} m melebihi ${m.had} m (PUK 2009 Per. 39(2)) — tanam pastian.`); });

  const planChecks = (p.planOld || []).filter(r => nm(r.from) && nm(r.to)).map(r => {
    const a = nm(r.from), b2 = nm(r.to);
    if (!coords.has(a) || !coords.has(b2)) return { from: a, to: b2, missing: true };
    const L = lineOf(coords, a, b2);
    const pb = parseAngle(r.bearing), pd = num(r.dist);
    let db = Number.isFinite(pb) ? L.bearing - pb : NaN;
    if (db > HALF) db -= FULL; if (db < -HALF) db += FULL;
    return { from: a, to: b2, bearing: L.bearing, dist: L.dist, planBearing: pb, planDist: pd, bezaBering: db, bezaJarak: Number.isFinite(pd) ? L.dist - pd : NaN };
  });

  blocks.forEach(b => b.flags.forEach(f => warnings.push(`Cerapan ${b.at}→${b.fs}: ${f}`)));

  return { kelas, datum, blocks, closes, linear, coords, lots, boundaries, dft, datumCheck, oldMarks, planChecks, dupChecks, errors, warnings };
}

export function lineOf(coords, a, b) {
  const P = coords.get(a), Q = coords.get(b);
  const dE = Q.E - P.E, dN = Q.N - P.N;
  return { from: a, to: b, bearing: bearingOf(dE, dN), dist: Math.hypot(dE, dN) };
}

export function computeDFT(t) {
  if (!t) return null;
  const ab = meanOf(num(t.ab1), num(t.ab2)), ca = meanOf(num(t.ca1), num(t.ca2)), cb = meanOf(num(t.cb1), num(t.cb2));
  if (![ab, ca, cb].some(Number.isFinite)) return null;
  const jum = ca + cb;
  return { A: nm(t.A) || 'A', B: nm(t.B) || 'B', ab: r3(ab), ca: r3(ca), cb: r3(cb), jum: r3(jum), ralat: r3(ab) - r3(jum),
    ab1: num(t.ab1), ab2: num(t.ab2), ca1: num(t.ca1), ca2: num(t.ca2), cb1: num(t.cb1), cb2: num(t.cb2) };
}
