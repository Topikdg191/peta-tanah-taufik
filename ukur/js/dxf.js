// Baca DXF ASCII (lukisan latar) dan tulis DXF R12 (output pelan).
import { fmtDMS, norm, roundTo } from './angles.js';

// ---------------- Baca ----------------
export function decodeDxf(buf) {
  const head = new Uint8Array(buf.slice(0, 22));
  if (String.fromCharCode(...head).startsWith('AutoCAD Binary DXF')) throw new Error('DXF binari tidak disokong. Simpan semula sebagai DXF ASCII.');
  try { return new TextDecoder('utf-8', { fatal: true }).decode(buf); }
  catch { return new TextDecoder('windows-1252').decode(buf); }
}

export function parseDxf(text) {
  const lines = text.split(/\r\n|\r|\n/);
  const pairs = [];
  for (let i = 0; i + 1 < lines.length; i += 2) pairs.push([parseInt(lines[i].trim(), 10), lines[i + 1]]);
  const blocks = new Map();
  const ents = [];
  const layers = new Map();
  let i = 0;
  const readEntity = () => { // pairs[i] ialah [0, JENIS]
    const type = pairs[i][1].trim();
    const e = { type, layer: '0', v: [] };
    i++;
    while (i < pairs.length && pairs[i][0] !== 0) {
      const [c, raw] = pairs[i]; const val = raw.trim();
      switch (c) {
        case 8: e.layer = val; break;
        case 62: e.color = parseInt(val, 10); break;
        case 10: e.v.push([parseFloat(val), NaN]); e.x = parseFloat(val); break;
        case 20: if (e.v.length) e.v[e.v.length - 1][1] = parseFloat(val); e.y = parseFloat(val); break;
        case 11: e.x2 = parseFloat(val); break;
        case 21: e.y2 = parseFloat(val); break;
        case 40: e.r = parseFloat(val); e.h = parseFloat(val); break;
        case 41: e.sx = parseFloat(val); break;
        case 42: e.sy = parseFloat(val); break;
        case 50: e.a1 = parseFloat(val); e.rot = parseFloat(val); break;
        case 51: e.a2 = parseFloat(val); break;
        case 70: e.flags = parseInt(val, 10); break;
        case 2: e.name = raw; break;
        case 1: e.text = (e.text || '') + raw; break;
        case 3: e.text = (e.text || '') + raw; break;
        case 72: e.halign = parseInt(val, 10); break;
      }
      i++;
    }
    return e;
  };
  let section = null, curBlock = null, pendingPoly = null;
  const push = e => {
    if (curBlock) curBlock.ents.push(e); else if (section === 'ENTITIES') ents.push(e);
  };
  while (i < pairs.length) {
    const [c, raw] = pairs[i]; const v = raw?.trim();
    if (c !== 0) { i++; continue; }
    if (v === 'SECTION') { section = pairs[i + 1]?.[1]?.trim(); i += 2; continue; }
    if (v === 'ENDSEC') { section = null; i++; continue; }
    if (v === 'EOF') break;
    if (section === 'TABLES' && v === 'LAYER') {
      const e = readEntity();
      if (e.name) layers.set(e.name.trim(), { color: Math.abs(e.color ?? 7) });
      continue;
    }
    if (section === 'BLOCKS' && v === 'BLOCK') {
      const e = readEntity();
      curBlock = { name: (e.name || '').trim(), bx: e.x || 0, by: e.y || 0, ents: [] };
      continue;
    }
    if (section === 'BLOCKS' && v === 'ENDBLK') { if (curBlock) blocks.set(curBlock.name, curBlock); curBlock = null; readEntity(); continue; }
    if (section === 'ENTITIES' || (section === 'BLOCKS' && curBlock)) {
      if (v === 'POLYLINE') { pendingPoly = readEntity(); pendingPoly.v = []; continue; }
      if (v === 'VERTEX') { const e = readEntity(); if (pendingPoly && Number.isFinite(e.x)) pendingPoly.v.push([e.x, e.y]); continue; }
      if (v === 'SEQEND') { readEntity(); if (pendingPoly) { pendingPoly.type = 'LWPOLYLINE'; push(pendingPoly); } pendingPoly = null; continue; }
      push(readEntity());
      continue;
    }
    i++;
  }
  // Ratakan kepada primitif: garisan (polyline), bulatan, teks
  const out = { lines: [], circles: [], texts: [], points: [], layers };
  const tf = (x, y, T) => {
    if (!T) return [x, y];
    const X = (x - T.bx) * T.sx, Y = (y - T.by) * T.sy;
    return [T.x + X * T.cos - Y * T.sin, T.y + X * T.sin + Y * T.cos];
  };
  const emit = (e, T, depth) => {
    const col = e.color && e.color !== 256 && e.color !== 0 ? e.color : (layers.get(e.layer)?.color ?? 7);
    const L = { layer: e.layer, color: col };
    switch (e.type) {
      case 'LINE': if ([e.x, e.y, e.x2, e.y2].every(Number.isFinite)) out.lines.push({ ...L, pts: [tf(e.x, e.y, T), tf(e.x2, e.y2, T)] }); break;
      case 'LWPOLYLINE': {
        const pts = e.v.filter(p => Number.isFinite(p[0]) && Number.isFinite(p[1])).map(p => tf(p[0], p[1], T));
        if (pts.length > 1) { if (e.flags & 1) pts.push(pts[0]); out.lines.push({ ...L, pts }); }
        break;
      }
      case 'CIRCLE': if (Number.isFinite(e.x)) { const [x, y] = tf(e.x, e.y, T); out.circles.push({ ...L, x, y, r: e.r * (T ? Math.abs(T.sx) : 1) }); } break;
      case 'ARC': {
        if (!Number.isFinite(e.x)) break;
        let a1 = e.a1 || 0, a2 = e.a2 ?? 360; if (a2 < a1) a2 += 360;
        const n = Math.max(4, Math.ceil((a2 - a1) / 10)); const pts = [];
        for (let k = 0; k <= n; k++) { const a = (a1 + (a2 - a1) * k / n) * Math.PI / 180; pts.push(tf(e.x + e.r * Math.cos(a), e.y + e.r * Math.sin(a), T)); }
        out.lines.push({ ...L, pts }); break;
      }
      case 'POINT': if (Number.isFinite(e.x)) { const [x, y] = tf(e.x, e.y, T); out.points.push({ ...L, x, y }); } break;
      case 'TEXT': case 'MTEXT': case 'ATTRIB': {
        if (!Number.isFinite(e.x) || !e.text) break;
        let tx = e.x, ty = e.y;
        if (e.type === 'TEXT' && e.halign && Number.isFinite(e.x2)) { tx = e.x2; ty = e.y2; }
        const [x, y] = tf(tx, ty, T);
        const txt = cleanText(e.text);
        out.texts.push({ ...L, x, y, h: (e.h || 1) * (T ? Math.abs(T.sy) : 1), rot: (e.rot || 0) + (T ? T.rotDeg : 0), text: txt, center: e.type === 'TEXT' && e.halign === 1 });
        break;
      }
      case 'INSERT': {
        const b = blocks.get((e.name || '').trim());
        if (!b || depth > 6) break;
        const rot = (e.rot || 0) * Math.PI / 180;
        const [ix, iy] = tf(e.x || 0, e.y || 0, T);
        const T2 = { bx: b.bx, by: b.by, sx: (e.sx ?? 1) * (T ? T.sx : 1), sy: (e.sy ?? e.sx ?? 1) * (T ? T.sy : 1),
          x: ix, y: iy, cos: Math.cos(rot + (T ? T.rotDeg * Math.PI / 180 : 0)), sin: Math.sin(rot + (T ? T.rotDeg * Math.PI / 180 : 0)),
          rotDeg: (e.rot || 0) + (T ? T.rotDeg : 0) };
        b.ents.forEach(be => emit(be, T2, depth + 1));
        break;
      }
    }
  };
  ents.forEach(e => emit(e, null, 0));
  out.bounds = boundsOf(out);
  return out;
}

function cleanText(t) {
  return t.replace(/\\P/gi, ' ').replace(/\\[A-Za-z][^;]*;/g, '').replace(/[{}]/g, '')
    .replace(/%%[dD]/g, '°').replace(/%%[pP]/g, '±').replace(/%%[cC]/g, 'Ø').replace(/\\U\+([0-9A-Fa-f]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

function boundsOf(o) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const add = (x, y) => { if (!Number.isFinite(x) || !Number.isFinite(y)) return; x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); };
  o.lines.forEach(l => l.pts.forEach(p => add(p[0], p[1])));
  o.circles.forEach(c => { add(c.x - c.r, c.y - c.r); add(c.x + c.r, c.y + c.r); });
  o.texts.forEach(t => add(t.x, t.y));
  o.points.forEach(p => add(p.x, p.y));
  return Number.isFinite(x0) ? { x0, y0, x1, y1 } : null;
}

// Semua bucu (untuk pilih titik dari DXF)
export function dxfVertices(d) {
  const v = [];
  d.lines.forEach(l => l.pts.forEach(p => v.push(p)));
  d.circles.forEach(c => v.push([c.x, c.y]));
  d.points.forEach(p => v.push([p.x, p.y]));
  return v;
}

// ACI → warna (asas)
const ACI = { 1: '#e03131', 2: '#d4a106', 3: '#2f9e44', 4: '#1098ad', 5: '#1c4fd6', 6: '#ae3ec9', 7: '#222', 8: '#868e96', 9: '#adb5bd' };
export const aciColor = c => ACI[c] || '#555';

// ---------------- Tulis (R12) ----------------
const LAYERS = [
  ['TERABAS', 1], ['DATUM', 1], ['DFT', 30], ['SEMPADAN', 5], ['PECAH_SEMPADAN', 5], ['CERAPAN_SISI', 8],
  ['STESEN', 1], ['TANDA_BKL', 1], ['TANDA_BKB', 5], ['TANDA_LAIN', 3], ['TEKS_STESEN', 7], ['TEKS_BERING', 7],
  ['TEKS_LUAS', 7], ['TEKS_TAJUK', 7],
];

export function writeDxf(project, res, { textH } = {}) {
  const st = project.settings || {};
  const out = [];
  const g = (c, v) => { out.push(String(c), String(v)); };
  const pts = [...res.coords.values()];
  const xs = pts.map(p => p.E), ys = pts.map(p => p.N);
  const ext = Math.max(1, Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  const H = textH || Math.max(0.2, roundTo(ext / 90, 0.05));
  const fmtB = s => fmtDMS(norm(roundTo(s, st.boundaryStep || 1)), { step: st.boundaryStep || 1 }).replace('°', '%%d');
  const label = (n, c) => (c.role === 'stn' && st.prefixP !== false ? 'P' : '') + n;

  g(0, 'SECTION'); g(2, 'HEADER'); g(9, '$ACADVER'); g(1, 'AC1009');
  g(9, '$INSUNITS'); g(70, 6);
  g(9, '$EXTMIN'); g(10, Math.min(...xs)); g(20, Math.min(...ys));
  g(9, '$EXTMAX'); g(10, Math.max(...xs)); g(20, Math.max(...ys));
  g(0, 'ENDSEC');
  g(0, 'SECTION'); g(2, 'TABLES');
  g(0, 'TABLE'); g(2, 'LTYPE'); g(70, 2);
  g(0, 'LTYPE'); g(2, 'CONTINUOUS'); g(70, 0); g(3, 'Solid line'); g(72, 65); g(73, 0); g(40, 0);
  g(0, 'LTYPE'); g(2, 'DASHED'); g(70, 0); g(3, '__ __ __'); g(72, 65); g(73, 2); g(40, H * 3); g(49, H * 2); g(49, -H);
  g(0, 'ENDTAB');
  g(0, 'TABLE'); g(2, 'LAYER'); g(70, LAYERS.length);
  for (const [n, c] of LAYERS) { g(0, 'LAYER'); g(2, n); g(70, 0); g(62, c); g(6, n === 'TERABAS' || n === 'CERAPAN_SISI' ? 'DASHED' : 'CONTINUOUS'); }
  g(0, 'ENDTAB');
  g(0, 'TABLE'); g(2, 'STYLE'); g(70, 1); g(0, 'STYLE'); g(2, 'STANDARD'); g(70, 0); g(40, 0); g(41, 1); g(50, 0); g(71, 0); g(42, H); g(3, 'txt'); g(4, ''); g(0, 'ENDTAB');
  g(0, 'ENDSEC');
  g(0, 'SECTION'); g(2, 'ENTITIES');
  const line = (layer, a, b) => { g(0, 'LINE'); g(8, layer); g(10, f6(a.E)); g(20, f6(a.N)); g(30, 0); g(11, f6(b.E)); g(21, f6(b.N)); g(31, 0); };
  const circle = (layer, p, r) => { g(0, 'CIRCLE'); g(8, layer); g(10, f6(p.E)); g(20, f6(p.N)); g(30, 0); g(40, r); };
  const point = (layer, p) => { g(0, 'POINT'); g(8, layer); g(10, f6(p.E)); g(20, f6(p.N)); g(30, 0); };
  const text = (layer, x, y, h, s, rot = 0, center = true) => {
    g(0, 'TEXT'); g(8, layer); g(10, f6(x)); g(20, f6(y)); g(30, 0); g(40, h); g(1, s); g(50, rot.toFixed(4));
    if (center) { g(72, 1); g(11, f6(x)); g(21, f6(y)); g(31, 0); }
  };
  const C = n => res.coords.get(n);
  // Datum
  const d = res.datum;
  if (C(d.from) && C(d.to)) {
    line('DATUM', C(d.from), C(d.to));
    lineText('DATUM', C(d.from), C(d.to), `DATUM ${d.from}-${d.to} : ${d.dist?.toFixed(3)} m (${fmtDMS(d.bearing).replace('°', '%%d')})`, H * 2.2);
  }
  // Terabas
  for (const b of res.blocks) if (!b.invalid && b.jenis === 'C' && C(b.at) && C(b.fs)) line('TERABAS', C(b.at), C(b.fs));
  // DFT
  if (res.dft && C(res.dft.A) && C(res.dft.B)) {
    line('DFT', C(res.dft.A), C(res.dft.B));
    lineText('DFT', C(res.dft.A), C(res.dft.B), `DFT ${res.dft.A}-${res.dft.B} : ${res.dft.ab.toFixed(3)} m (Ralat ${Math.abs(res.dft.ralat).toFixed(3)} m)`, -H * 2.2);
  }
  // Cerapan sisi
  for (const b of res.blocks) if (!b.invalid && b.jenis === 'M' && C(b.at) && Number.isFinite(b.E)) line('CERAPAN_SISI', C(b.at), { E: b.E, N: b.N });
  // Sempadan
  for (const l of res.boundaries) {
    line(l.shared ? 'PECAH_SEMPADAN' : 'SEMPADAN', C(l.from), C(l.to));
    lineText('TEKS_BERING', C(l.from), C(l.to), `${fmtB(l.bearing)}  ${l.dist.toFixed(3)}`, H * 0.9);
  }
  // Tanda
  for (const [n, c] of res.coords) {
    const m = (c.mark || '').toUpperCase();
    if (c.role === 'stn') { circle('STESEN', c, H * 0.6); circle('STESEN', c, H * 0.2); }
    else { point(m === 'BKB' ? 'TANDA_BKB' : m === 'BKL' ? 'TANDA_BKL' : 'TANDA_LAIN', c); circle(m === 'BKB' ? 'TANDA_BKB' : m === 'BKL' ? 'TANDA_BKL' : 'TANDA_LAIN', c, H * 0.3); }
    text('TEKS_STESEN', c.E + H * 0.8, c.N + H * 0.8, H, c.role === 'stn' ? label(n, c) : `${n}${c.mark ? ` (${c.mark})` : ''}`, 0, false);
  }
  // Luas
  for (const l of res.lots) if (l.area) {
    text('TEKS_LUAS', l.label.E, l.label.N + H * 0.8, H * 1.2, l.name);
    text('TEKS_LUAS', l.label.E, l.label.N - H * 0.8, H * 1.2, `${Math.round(l.area)} m2`);
  }
  // Tajuk
  if (pts.length) {
    const ttl = st.title || `PELAN TERABAS — LOT ${project.fahrasat?.noLot || ''}`;
    text('TEKS_TAJUK', Math.min(...xs), Math.min(...ys) - H * 6, H * 1.2, ttl, 0, false);
    if (res.linear) text('TEKS_TAJUK', Math.min(...xs), Math.min(...ys) - H * 8, H, `Nisbah Tutup 1 : ${Math.floor(res.linear.ratio).toLocaleString('en')}   ${res.kelas.nama}`, 0, false);
  }
  g(0, 'ENDSEC'); g(0, 'EOF');
  return out.join('\r\n') + '\r\n';

  function lineText(layer, a, b, s, off) {
    let ang = Math.atan2(b.N - a.N, b.E - a.E) * 180 / Math.PI;
    if (ang > 90) ang -= 180; if (ang < -90) ang += 180;
    const r = ang * Math.PI / 180;
    const mx = (a.E + b.E) / 2 - Math.sin(r) * off, my = (a.N + b.N) / 2 + Math.cos(r) * off;
    text(layer, mx, my, Math.abs(off) > H * 1.5 ? H : H * 0.8, s, ang);
  }
}

const f6 = x => Number(x).toFixed(4);
