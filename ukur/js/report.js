// Laporan Buku Kerja Luar (HTML untuk dicetak / simpan PDF), mengikut susun atur contoh pengguna.
import { fmtDMS, norm, roundTo } from './angles.js';
import { HAD } from './compute.js';

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const dmy = iso => { if (!iso) return ''; const [y, m, d] = String(iso).split('-'); return d ? `${d}/${m}/${y}` : iso; };

export function buildReport(p, res) {
  const st = p.settings || {};
  const style = st.bearingStyle || 'deg';
  const A = (s, step = 1) => Number.isFinite(s) ? fmtDMS(norm(roundTo(s, step)), { step, style }) : '';
  const Z = s => Number.isFinite(s) ? fmtDMS(s, { style }) : '';
  const D = x => Number.isFinite(x) ? x.toFixed(3) : '';
  const f = p.fahrasat || {};
  const kelas = res.kelas;
  const parts = [];

  // ---------- Fahrasat ----------
  const rows = [
    ['Negeri', f.negeri], ['Daerah', f.daerah], ['Mukim/Bandar', f.mukim], ['Seksyen', f.seksyen], ['No fail.', f.noFail],
    ['No Lot', f.noLot], ['Jenis Kerja Ukur', f.jenisKerja], ['No Buku Kerja Luar', f.noBuku], ['Pengukur', f.pengukur],
    ['Kad Pengenalan', f.ic], ['Tarikh Mula', dmy(f.tarikhMula)], ['Tarikh Tamat', dmy(f.tarikhTamat)], ['Kelas Ukur', kelas.nama],
    ['Unit ukuran', f.unit || 'Meter'], ['No. Siri Alat ukur', f.noSiriAlat], ['Catitan', f.catitan],
  ];
  parts.push(`<section class="pg fah"><h2>Fahrasat</h2><hr><table>${rows.map(([k, v]) => `<tr><td>${k}</td><td>: ${esc(v)}</td></tr>`).join('')}</table></section>`);

  // ---------- Cerapan ----------
  const head = `<tr class="hd"><th>Stesen</th><th>Penyilang<br>Kiri</th><th>Penyilang<br>Kanan</th><th>Purata</th><th>Dari</th><th>Bering<br>Muktamad</th><th>Ke</th><th>Sudut<br>Zenith</th><th>Jarak</th><th>Jarak<br>Muktamad</th></tr>`;
  const blocks = [];
  // DFT
  if (res.dft) {
    const t = res.dft;
    blocks.push(`<tbody class="blk"><tr><td></td><td colspan="3">Differential Field Test</td><td>A</td><td></td><td>B</td><td class="r">H</td><td class="r">${D(t.ab1)}<br>(${D(Number.isFinite(t.ab2) ? t.ab2 : t.ab1)})</td><td class="r">${D(t.ab)}</td></tr></tbody>`);
    blocks.push(`<tbody class="blk"><tr><td>C</td><td colspan="3">pkt atas garisan A-B</td><td>C</td><td></td><td>A</td><td class="r">H</td><td class="r">${D(t.ca1)}<br>(${D(Number.isFinite(t.ca2) ? t.ca2 : t.ca1)})</td><td class="r">${D(t.ca)}</td></tr></tbody>`);
    blocks.push(`<tbody class="blk"><tr><td></td><td colspan="3">Lihat ruangan atas</td><td>C</td><td></td><td>B</td><td class="r">H</td><td class="r">${D(t.cb1)}<br>(${D(Number.isFinite(t.cb2) ? t.cb2 : t.cb1)})</td><td class="r">${D(t.cb)}</td></tr>
      <tr><td></td><td colspan="3"></td><td>C<br>A</td><td></td><td>A<br>B</td><td></td><td></td><td class="r">${D(t.ca)}<br>${D(t.jum)} Jum</td></tr>
      <tr><td></td><td colspan="9">Stesen A = ${esc(t.A)}, B = ${esc(t.B)}. Ralat = ${D(t.ab)} − ${D(t.jum)} = ${D(t.ralat)} m (had semakan ${HAD.dft.toFixed(3)} m)</td></tr></tbody>`);
  }
  // Datum
  const d = res.datum;
  blocks.push(`<tbody class="blk"><tr><td>Datum<br>Dari</td><td>${esc(d.jenis)}</td><td></td><td class="r">${A(d.bearing)}<br><br>${A(d.bearing)}</td><td>${esc(d.from)}<br>Pkt</td><td class="r">${A(d.bearingFinal, 10)}</td><td>${esc(d.to)}<br>Pkt</td>
    <td class="r">${Z(d.zFL)}<br>${Z(d.zFR)}</td><td class="r">${D(d.d1)}<br>(${D(Number.isFinite(d.d2) ? d.d2 : d.d1)})</td><td class="r">${D(d.dist)}<br><br>${dmy(d.tarikh)}</td></tr></tbody>`);

  for (const b of res.blocks) {
    if (b.invalid) {
      blocks.push(`<tbody class="blk"><tr><td>${esc(b.bs)}<br>${esc(b.at)} ${esc(b.atMark)}<br>${esc(b.fs)}</td><td colspan="9" class="warn">Cerapan tidak lengkap: ${esc(b.flags.join(' '))}</td></tr></tbody>`);
      continue;
    }
    const corr = `${b.corrLabel}${b.corr < 0 ? '−' : '+'} ${fmtDMS(Math.abs(b.corr), { style })}`;
    const isT = b.jenis === 'T';
    blocks.push(`<tbody class="blk">
      <tr><td class="c">${esc(b.bs)}</td><td class="r">${A(b.flBs)}</td><td class="r">${A(b.frBs)}</td><td class="r">${A(b.purata)}</td><td>${esc(b.at)}</td>
        <td class="r">${A(b.muktamad)}</td><td>${esc(b.fs)}</td><td class="r">${Z(b.zFL)}</td><td class="r">${D(b.d1)}</td><td class="r">${isT ? '' : D(b.dist)}</td></tr>
      <tr><td>${esc(b.at)} ${esc(b.atMark)}</td><td></td><td></td><td class="r">${corr}</td><td>${isT ? 'Pkt' : ''}</td><td class="r">${isT ? 'Bering<br>Tertutup' : ''}</td><td>${esc(isT ? 'Pkt' : b.fsMark)}</td>
        <td class="r">${Z(b.zFR)}</td><td class="r">${Number.isFinite(b.d2) || Number.isFinite(b.d1) ? `(${D(Number.isFinite(b.d2) ? b.d2 : b.d1)})` : ''}</td><td></td></tr>
      <tr><td class="c">${esc(b.fs)}</td><td class="r">${A(b.flFs)}</td><td class="r">${A(b.frFs)}</td><td class="r">${A(b.bearing)}</td><td colspan="6">${esc(b.catatan)}</td></tr>
      ${isT ? closeRows(res.closes.find(c => c.at === b.at && c.fs === b.fs && res.blocks[c.blockIdx] === b), style) : ''}
    </tbody>`);
  }
  const PER = 8;
  for (let k = 0; k < blocks.length; k += PER) {
    parts.push(`<section class="pg"><div class="pno">Page No: ${k / PER + 1}</div><table class="fb">${head}${blocks.slice(k, k + PER).join('')}</table></section>`);
  }

  // ---------- Ringkasan hitungan ----------
  const L = res.linear;
  const sum = [];
  sum.push(`<h3>Kenyataan Tutup</h3>`);
  for (const c of res.closes) {
    sum.push(`<p>[CLS ${c.no}] Garisan ${esc(c.at)} - ${esc(c.fs)}: tikaian bering ${fmtDMS(Math.abs(c.tikaian), { style })} dalam ${c.n} stesen; had 15"√${c.n} = ${c.had.toFixed(1)}" — <b>${c.ok ? 'DALAM HAD' : 'MELEBIHI HAD'}</b> (PUK 2009 Per. 41(1)(a)).</p>`);
  }
  if (L) {
    sum.push(`<table class="kv">
      <tr><td>Jumlah latit (ΔU)</td><td>${L.misN >= 0 ? '+' : ''}${L.misN.toFixed(4)} m</td></tr>
      <tr><td>Jumlah dipat (ΔT)</td><td>${L.misE >= 0 ? '+' : ''}${L.misE.toFixed(4)} m</td></tr>
      <tr><td>Tikaian lurus</td><td>${L.mis.toFixed(4)} m</td></tr>
      <tr><td>Jumlah jarak (termasuk datum)</td><td>${L.perim.toFixed(3)} m</td></tr>
      <tr><td>Nisbah tutup</td><td><b>1 : ${Number.isFinite(L.ratio) ? Math.floor(L.ratio).toLocaleString('en') : '∞'}</b></td></tr>
      <tr><td>Had ${kelas.nama} (${kelas.ket})</td><td>1 : ${kelas.nisbah.toLocaleString('en')} — <b>${L.ok ? 'LULUS' : 'GAGAL'}</b> (semakan sendiri)</td></tr>
    </table>`);
  } else sum.push('<p>Terabas belum ditutup — tiada tikaian lurus.</p>');

  const crd = [...res.coords.entries()];
  sum.push(`<h3>Koordinat (Terlaras Bowditch)</h3><table class="grid"><tr><th>Titik</th><th>Tanda</th><th class="r">Utara (N)</th><th class="r">Timur (E)</th><th>Catatan</th></tr>
    ${crd.map(([n, c]) => `<tr><td>${esc(n)}</td><td>${esc(c.mark || '')}</td><td class="r">${c.N.toFixed(3)}</td><td class="r">${c.E.toFixed(3)}</td><td>${c.fixed ? 'Tetap' : c.role === 'stn' ? 'Stesen terabas' : `Dari ${esc(c.from)}`}</td></tr>`).join('')}</table>`);

  if (res.boundaries.length) {
    sum.push(`<h3>Garisan Sempadan</h3><table class="grid"><tr><th>Dari</th><th>Ke</th><th class="r">Bering</th><th class="r">Jarak (m)</th></tr>
      ${res.boundaries.map(l => `<tr><td>${esc(l.from)}</td><td>${esc(l.to)}</td><td class="r">${A(l.bearing, st.boundaryStep || 1)}</td><td class="r">${l.dist.toFixed(3)}</td></tr>`).join('')}</table>`);
  }
  if (res.lots.length) {
    sum.push(`<h3>Keluasan</h3><table class="grid"><tr><th>Lot / Petak</th><th>Tanda</th><th class="r">Luas (m²)</th><th class="r">Luas (hektar)</th></tr>
      ${res.lots.map(l => `<tr><td>${esc(l.name)}</td><td>${esc(l.pts.join(' - '))}</td><td class="r">${l.area ? l.area.toFixed(1) : '—'}</td><td class="r">${l.area ? (l.area / 10000).toFixed(4) : '—'}</td></tr>`).join('')}</table>`);
  }
  if (res.errors.length || res.warnings.length) {
    sum.push(`<h3>Amaran</h3><ul>${[...res.errors, ...res.warnings].map(w => `<li>${esc(w)}</li>`).join('')}</ul>`);
  }
  sum.push(`<p class="sig">Disediakan oleh: ____________________________ &nbsp; Tarikh: ______________</p>`);
  sum.push(`<p class="disc">Dijana oleh app Ukur Kadaster (alat bantu kiraan, bukan perisian diluluskan JUPEM). Hasil mesti disemak dan disahkan oleh Jurukur Tanah Berlesen.</p>`);
  parts.push(`<section class="pg sum">${sum.join('')}</section>`);
  return `<div class="report">${parts.join('')}</div>`;
}

function closeRows(c, style) {
  if (!c) return '';
  const dms = s => fmtDMS(s, { style });
  return `<tr><td></td><td colspan="9" class="cls">
    <div>Garisan <u>${esc(c.at)} - ${esc(c.fs)}</u> &nbsp; dibaca &nbsp;&nbsp; ${dms(norm(roundTo(c.dibaca, 1)))}</div>
    <div>Sepatut &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; dibaca &nbsp;&nbsp; ${dms(norm(roundTo(c.sepatut, 1)))}</div>
    <div>Tikaian &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ialah &nbsp;&nbsp;&nbsp; ${c.tikaian < 0 ? '- ' : ''}${dms(Math.abs(roundTo(c.tikaian, 1)))} &nbsp; dlm ${c.n} stn iaitu ${c.stns.map(esc).join(',')}</div>
    <div>Pembetulan &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ialah &nbsp;&nbsp;&nbsp; ${c.per < 0 ? '-' : '+'} ${fmtDMS(Math.abs(c.per), { style, decimals: 2 })} &nbsp; satu stn</div>
    <div>[CLS ${c.no}]</div></td></tr>`;
}
