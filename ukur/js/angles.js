// Sudut disimpan dalam saat (arka). 360° = 1 296 000".
export const FULL = 1296000;
export const HALF = 648000;

export function norm(s) {
  s = s % FULL;
  if (s < 0) s += FULL;
  // elak 1295999.9999 akibat apungan
  if (Math.abs(s - FULL) < 1e-7) s = 0;
  return s;
}

// Bundar separuh ke atas (bukan bundar bank). Untuk nilai negatif, bundar magnitud.
export function roundTo(x, step = 1) {
  const sign = x < 0 ? -1 : 1;
  const v = Math.abs(x) / step;
  const k = Math.floor(v + 0.5 + 1e-9);
  return sign * (step < 1 ? k / Math.round(1 / step) : k * step);
}

// Terima: 280.3902 (DD.MMSS), 280 39 02, 280°39'02", 280"39'02 (gaya contoh), 280-39-02, 280:39:02
export function parseAngle(input) {
  if (input == null) return NaN;
  let s = String(input).trim();
  if (!s) return NaN;
  let neg = false;
  if (s[0] === '-' || s[0] === '+') { neg = s[0] === '-'; s = s.slice(1).trim(); }
  let d, m, sec;
  if (/[^0-9.]/.test(s)) {
    const parts = s.split(/[^0-9.]+/).filter(Boolean);
    if (!parts.length || parts.length > 3) return NaN;
    [d, m = '0', sec = '0'] = parts;
    d = Number(d); m = Number(m); sec = Number(sec);
  } else if (s.includes('.')) {
    const [di, frac] = s.split('.');
    if (s.split('.').length > 2) return NaN;
    const f = (frac + '0000').slice(0, Math.max(4, frac.length));
    d = Number(di || '0');
    m = Number(f.slice(0, 2));
    const rest = f.slice(2);
    sec = Number(rest.slice(0, 2) + (rest.length > 2 ? '.' + rest.slice(2) : ''));
  } else {
    d = Number(s); m = 0; sec = 0;
  }
  if (![d, m, sec].every(Number.isFinite)) return NaN;
  if (m >= 60 || sec >= 60) return NaN;
  const v = d * 3600 + m * 60 + sec;
  return neg ? -v : v;
}

// style: 'deg' → 280°39'02"   'contoh' → 280"39'02 (seperti cetakan buku kerja luar contoh)
export function fmtDMS(sec, { step = 1, style = 'deg', decimals = 0, sign = false } = {}) {
  if (!Number.isFinite(sec)) return '';
  let v = decimals > 0 ? sec : roundTo(sec, step);
  const neg = v < 0;
  v = Math.abs(v);
  if (decimals > 0) v = Math.round(v * 10 ** decimals) / 10 ** decimals;
  let d = Math.floor(v / 3600 + 1e-12);
  let m = Math.floor((v - d * 3600) / 60 + 1e-12);
  let s = v - d * 3600 - m * 60;
  if (s < 0) s = 0;
  let sStr = decimals > 0 ? s.toFixed(decimals) : String(Math.round(s));
  if (Number(sStr) >= 60) { sStr = decimals > 0 ? (0).toFixed(decimals) : '0'; m += 1; }
  if (m >= 60) { m -= 60; d += 1; }
  const [si, sf] = sStr.split('.');
  const ss = si.padStart(2, '0') + (sf ? '.' + sf : '');
  const mm = String(m).padStart(2, '0');
  const pre = sign ? (neg ? '- ' : '+ ') : (neg ? '-' : '');
  return style === 'contoh' ? `${pre}${d}"${mm}'${ss}` : `${pre}${d}°${mm}'${ss}"`;
}

export function fmtBearing(sec, opts = {}) {
  return fmtDMS(norm(roundTo(sec, opts.step || 1)), opts);
}

export const toRad = sec => (sec / 3600) * Math.PI / 180;
export const fromRad = r => (r * 180 / Math.PI) * 3600;

// Bering grid dari dE, dN (Utara = 0, ikut jam)
export function bearingOf(dE, dN) {
  return norm(fromRad(Math.atan2(dE, dN)));
}
