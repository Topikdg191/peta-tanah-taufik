import { compute, KELAS, HAD } from './compute.js';
import { fmtDMS, parseAngle, norm, roundTo, HALF } from './angles.js';
import { parseDxf, decodeDxf, writeDxf } from './dxf.js';
import { PlanView } from './plan.js';
import { buildReport } from './report.js';
import { sampleProject } from './sample.js';
import * as db from './db.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const app = $('#app');
export const PENAFIAN = 'App ini ialah alat bantu kiraan dan lukisan sahaja. Ia bukan perisian yang diluluskan oleh JUPEM. ' +
  'Semua hasil (bering, jarak, tikaian, koordinat, keluasan, pelan dan laporan) mesti disemak oleh Jurukur Tanah Berlesen sebelum digunakan. ' +
  'Tanggungjawab ke atas ukuran, pematuhan PUK 2009 dan pekeliling KPUP, serta penyerahan kepada JUPEM kekal pada Jurukur Tanah Berlesen. ' +
  'Pembangun app tidak bertanggungjawab atas sebarang kesilapan atau kerugian akibat penggunaan app ini.';
const PENAFIAN_KEY = 'ukur-penafian-v1';
function showPenafian(force = false) {
  if (!force && localStorage.getItem(PENAFIAN_KEY)) return;
  const ov = document.createElement('div');
  ov.className = 'modal-ov';
  ov.innerHTML = `<div class="modal"><h2>Penafian</h2><p>${PENAFIAN}</p>
    <button class="btn primary" id="pen-ok">Saya faham dan bersetuju</button></div>`;
  document.body.append(ov);
  $('#pen-ok').onclick = () => { localStorage.setItem(PENAFIAN_KEY, new Date().toISOString()); ov.remove(); };
}
const MARKS = ['Pkt', 'BKL', 'BKB', 'BT', 'PB', 'PL', 'PpBB', 'CRM', 'TT', 'Lain'];
const TABS = [
  ['fahrasat', 'Fahrasat'], ['fail', 'DXF & PDF'], ['datum', 'Datum & DFT'], ['terabas', 'Terabas'],
  ['tutupan', 'Tutupan'], ['baseline', 'Baseline'], ['lot', 'Lot & Sempadan'], ['pelan', 'Pelan'], ['output', 'Output'],
];

let P = null;        // projek semasa
let R = null;        // hasil pengiraan
let DXF = null;      // DXF diparse
let pdfUrl = null;
let plan = null;
let tab = 'terabas';
let saveTimer = null;

// ---------- Utiliti ----------
const style = () => P?.settings?.bearingStyle || 'deg';
const B = (s, step = 1) => Number.isFinite(s) ? fmtDMS(norm(roundTo(s, step)), { step, style: style() }) : '—';
const D3 = x => Number.isFinite(x) ? x.toFixed(3) : '—';
const toDDMMSS = sec => { // untuk isian awal
  const v = norm(roundTo(sec, 1)); const d = Math.floor(v / 3600), m = Math.floor((v % 3600) / 60), s = Math.round(v % 60);
  return `${d}.${String(m).padStart(2, '0')}${String(s).padStart(2, '0')}`;
};
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
function getPath(o, path) { return path.split('.').reduce((a, k) => a?.[k], o); }
function setPath(o, path, v) {
  const ks = path.split('.'); let t = o;
  ks.slice(0, -1).forEach((k, i) => { if (t[k] == null) t[k] = /^\d+$/.test(ks[i + 1]) ? [] : {}; t = t[k]; });
  t[ks.at(-1)] = v;
}
function toast(msg, ms = 2600) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => { t.hidden = true; }, ms);
}
function download(name, data, type) {
  const blob = data instanceof Blob ? data : new Blob([data], { type });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
const safeName = s => String(s || 'projek').replace(/[^\w\-]+/g, '_').slice(0, 60);

function blankProject() {
  return {
    id: uid(), created: Date.now(), name: 'Projek baru',
    fahrasat: { negeri: 'TERENGGANU', daerah: '', mukim: '', seksyen: '', noFail: '', noLot: '', jenisKerja: '', noBuku: '1', pengukur: '', ic: '',
      tarikhMula: new Date().toISOString().slice(0, 10), tarikhTamat: new Date().toISOString().slice(0, 10), kelas: '1', unit: 'Meter', noSiriAlat: '', catitan: '' },
    settings: { bearingStyle: 'deg', boundaryStep: 1, prefixP: true, title: '' },
    start: { E: '0', N: '0' },
    datum: { from: '', to: '', fromMark: 'Pkt', toMark: 'Pkt', jenis: 'Andaian', bearing: '', zFL: '', zFR: '', dFL: '', dFR: '', tarikh: new Date().toISOString().slice(0, 10), knownBearing: '', knownDist: '' },
    dft: { A: '', B: '', ab1: '', ab2: '', ca1: '', ca2: '', cb1: '', cb2: '' },
    obs: [], known: [], planOld: [], lots: [], lines: '',
    files: {},
  };
}

// ---------- Laluan ----------
window.addEventListener('hashchange', route);
async function route() {
  const m = location.hash.match(/^#\/p\/([^/]+)(?:\/(\w+))?/);
  if (!m) return home();
  if (!P || P.id !== m[1]) {
    const p = await db.getProject(m[1]);
    if (!p) { location.hash = ''; return; }
    await loadProject(p);
  }
  tab = m[2] || tab;
  renderProject();
}

async function loadProject(p) {
  P = p;
  P.files ||= {};
  DXF = null;
  if (pdfUrl) { URL.revokeObjectURL(pdfUrl); pdfUrl = null; }
  const dxfText = await db.getFile(p.id, 'dxf');
  if (dxfText) { try { DXF = parseDxf(dxfText); } catch (e) { toast('DXF gagal dibaca: ' + e.message); } }
  const pdf = await db.getFile(p.id, 'pdf');
  if (pdf) pdfUrl = URL.createObjectURL(pdf);
  R = compute(P);
}

// ---------- Laman utama ----------
async function home() {
  P = null; R = null; document.title = 'Ukur Kadaster';
  $('#title').textContent = 'Ukur Kadaster';
  $('#back').hidden = true;
  const list = (await db.listProjects()).sort((a, b) => (b.updated || 0) - (a.updated || 0));
  app.className = 'home';
  app.innerHTML = `
    <div class="home-actions">
      <button class="btn primary" id="new">+ Projek baru</button>
      <button class="btn" id="sample">Muat contoh Lot 86451</button>
      <label class="btn">Import sandaran<input type="file" id="imp" accept=".json,application/json" hidden></label>
    </div>
    ${list.length ? '' : '<p class="muted">Tiada projek lagi. Data projek disimpan dalam peranti ini sahaja dan boleh digunakan tanpa internet.</p>'}
    <div class="cards">${list.map(p => `
      <a class="card" href="#/p/${p.id}">
        <div class="card-t">${esc(p.name || 'Projek')}</div>
        <div class="muted">Lot ${esc(p.fahrasat?.noLot || '—')} · ${esc(p.fahrasat?.mukim || '')} ${esc(p.fahrasat?.daerah || '')}</div>
        <div class="muted small">${(p.obs || []).length} cerapan · ${KELAS[p.fahrasat?.kelas]?.nama || ''} · dikemas kini ${new Date(p.updated || p.created).toLocaleString('ms-MY')}</div>
        <button class="del" data-del="${p.id}" title="Padam">✕</button>
      </a>`).join('')}</div>
    <p class="disclaimer"><b>Penafian:</b> ${PENAFIAN} <a href="#" id="pen-show">Papar</a></p>`;
  $('#pen-show').onclick = e => { e.preventDefault(); showPenafian(true); };
  $('#new').onclick = async () => { const p = blankProject(); await db.saveProject(p); location.hash = `#/p/${p.id}/fahrasat`; };
  $('#sample').onclick = async () => { const p = { ...blankProject(), ...sampleProject(), id: uid(), created: Date.now(), files: {} }; await db.saveProject(p); location.hash = `#/p/${p.id}/terabas`; };
  $('#imp').onchange = e => importBackup(e.target.files[0]);
  $$('[data-del]').forEach(b => b.onclick = async e => {
    e.preventDefault(); e.stopPropagation();
    const p = list.find(x => x.id === b.dataset.del);
    if (!confirm(`Padam projek "${p?.name}"? Tindakan ini tidak boleh dibatalkan.`)) return;
    await db.deleteProject(b.dataset.del); home();
  });
}

// ---------- Projek ----------
function renderProject() {
  document.title = `${P.name} — Ukur Kadaster`;
  $('#title').textContent = P.name;
  $('#back').hidden = false;
  app.className = 'project';
  const wide = tab === 'output' && $('#rpt-open');
  app.innerHTML = `
    <nav class="tabs">${TABS.map(([k, n]) => `<a href="#/p/${P.id}/${k}" class="${k === tab ? 'on' : ''} ${k === 'pelan' ? 'only-narrow' : ''}">${n}</a>`).join('')}</nav>
    <div class="split ${tab === 'pelan' ? 'show-plan' : ''} ${wide ? '' : ''}">
      <section class="edit" id="edit"></section>
      <section class="planpane">
        <div class="plantools">
          <button class="btn sm" id="fit">Muat penuh</button>
          <button class="btn sm" id="fitdxf" ${DXF ? '' : 'hidden'}>Muat + DXF</button>
          <label class="chk"><input type="checkbox" id="o-dxf" ${plan?.opts.dxf !== false ? 'checked' : ''} ${DXF ? '' : 'disabled'}> DXF</label>
          <label class="chk"><input type="checkbox" id="o-lbl" ${plan?.opts.labels !== false ? 'checked' : ''}> Label</label>
          <label class="chk"><input type="checkbox" id="o-sisi" ${plan?.opts.sisi !== false ? 'checked' : ''}> Cerapan sisi</label>
          <button class="btn sm" id="png">PNG</button>
        </div>
        <div class="canvaswrap"><canvas id="cv"></canvas><div class="pickhint" id="pickhint" hidden>Ketik titik pada lukisan DXF…</div></div>
        <div class="status" id="status"></div>
      </section>
    </div>`;
  const opts = plan?.opts;
  plan = new PlanView($('#cv'));
  if (opts) plan.opts = opts;
  plan.set(P, R, DXF);
  $('#fit').onclick = () => plan.fit();
  $('#fitdxf').onclick = () => plan.fit(true);
  $('#o-dxf').onchange = e => { plan.opts.dxf = e.target.checked; plan.draw(); };
  $('#o-lbl').onchange = e => { plan.opts.labels = e.target.checked; plan.draw(); };
  $('#o-sisi').onchange = e => { plan.opts.sisi = e.target.checked; plan.draw(); };
  $('#png').onclick = () => download(`${safeName(P.name)}_pelan.png`, dataURLtoBlob(plan.toPNG()));
  renderTab();
  renderStatus();
  $('.tabs a.on')?.scrollIntoView({ inline: 'center', block: 'nearest' });
}

function renderTab() {
  const el = $('#edit');
  const fn = { fahrasat: tabFahrasat, fail: tabFail, datum: tabDatum, terabas: tabTerabas, tutupan: tabTutupan,
    baseline: tabBaseline, lot: tabLot, pelan: () => '<p class="muted only-narrow">Seret untuk alih, cubit / roda tetikus untuk zum.</p>', output: tabOutput }[tab] || tabTerabas;
  el.innerHTML = fn();
  bindInputs(el);
  afterRender[tab]?.(el);
  refreshOutputs();
}

// Pengikatan input: data-k="laluan.dalam.projek"
function bindInputs(root) {
  $$('[data-k]', root).forEach(inp => {
    const v = getPath(P, inp.dataset.k);
    if (inp.type === 'checkbox') inp.checked = !!v; else inp.value = v ?? '';
    validate(inp);
    inp.addEventListener(inp.tagName === 'SELECT' || inp.type === 'checkbox' ? 'change' : 'input', () => {
      let val = inp.type === 'checkbox' ? inp.checked : inp.value;
      if (inp.dataset.num === 'int') val = Number(val);
      setPath(P, inp.dataset.k, val);
      if (inp.dataset.k === 'name') $('#title').textContent = P.name;
      validate(inp);
      changed(inp.dataset.rerender != null);
    });
  });
}
function validate(inp) {
  const t = inp.dataset.t; if (!t) return;
  const v = inp.value.trim();
  let ok = true;
  if (v) ok = t === 'a' ? Number.isFinite(parseAngle(v)) : Number.isFinite(Number(v.replace(',', '.')));
  inp.classList.toggle('bad', !ok);
}

function changed(rerender = false) {
  R = compute(P);
  plan?.set(P, R, DXF);
  if (rerender) renderTab(); else refreshOutputs();
  renderStatus();
  clearTimeout(saveTimer);
  $('#saved').textContent = '…';
  saveTimer = setTimeout(async () => { await db.saveProject(P); $('#saved').textContent = 'Disimpan'; }, 400);
}

function renderStatus() {
  const s = $('#status'); if (!s || !R) return;
  const chips = [];
  for (const c of R.closes) chips.push(`<span class="chip ${c.ok ? 'ok' : 'bad'}">Bering [CLS ${c.no}]: ${fmtDMS(Math.abs(roundTo(c.tikaian, 1)), { style: style() })} / had ${c.had.toFixed(1)}"</span>`);
  if (R.linear) chips.push(`<span class="chip ${R.linear.ok ? 'ok' : 'bad'}">Nisbah 1 : ${Number.isFinite(R.linear.ratio) ? Math.floor(R.linear.ratio).toLocaleString('en') : '∞'} (${R.kelas.nama} 1:${R.kelas.nisbah})</span>`);
  if (R.dft) chips.push(`<span class="chip ${Math.abs(R.dft.ralat) <= HAD.dft ? 'ok' : 'bad'}">DFT ralat ${Math.abs(R.dft.ralat).toFixed(3)} m</span>`);
  R.lots.filter(l => l.area).forEach(l => chips.push(`<span class="chip">${esc(l.name)}: ${Math.round(l.area)} m²</span>`));
  const n = R.errors.length + R.warnings.length;
  if (n) chips.push(`<a class="chip warn" href="#/p/${P.id}/tutupan">${R.errors.length ? `${R.errors.length} ralat` : ''}${R.errors.length && R.warnings.length ? ', ' : ''}${R.warnings.length ? `${R.warnings.length} amaran` : ''}</a>`);
  s.innerHTML = chips.join('') || '<span class="muted">Masukkan datum dan cerapan untuk melihat pelan.</span>';
}

// Kemas kini nilai terhitung tanpa melukis semula borang (fokus input kekal)
function refreshOutputs() {
  const el = $('#edit'); if (!el) return;
  refreshers[tab]?.(el);
}
const refreshers = {};
const afterRender = {};

// ---------- Tab: Fahrasat ----------
function field(label, k, opt = {}) {
  const attrs = `data-k="${k}" ${opt.t ? `data-t="${opt.t}" inputmode="decimal"` : ''} ${opt.ph ? `placeholder="${esc(opt.ph)}"` : ''} ${opt.rr ? 'data-rerender' : ''}`;
  const input = opt.sel
    ? `<select ${attrs}>${opt.sel.map(o => Array.isArray(o) ? `<option value="${esc(o[0])}">${esc(o[1])}</option>` : `<option>${esc(o)}</option>`).join('')}</select>`
    : opt.area ? `<textarea ${attrs} rows="${opt.rows || 3}"></textarea>`
    : `<input type="${opt.type || 'text'}" ${attrs} autocomplete="off">`;
  return `<label class="f ${opt.cls || ''}"><span>${label}</span>${input}</label>`;
}
function tabFahrasat() {
  return `<h2>Fahrasat</h2>
  <div class="grid2">
    ${field('Nama projek', 'name', { cls: 'span2' })}
    ${field('Negeri', 'fahrasat.negeri')}${field('Daerah', 'fahrasat.daerah')}
    ${field('Mukim/Bandar', 'fahrasat.mukim')}${field('Seksyen', 'fahrasat.seksyen')}
    ${field('No fail', 'fahrasat.noFail')}${field('No Lot', 'fahrasat.noLot')}
    ${field('Jenis Kerja Ukur', 'fahrasat.jenisKerja')}${field('No Buku Kerja Luar', 'fahrasat.noBuku')}
    ${field('Pengukur', 'fahrasat.pengukur')}${field('Kad Pengenalan', 'fahrasat.ic')}
    ${field('Tarikh Mula', 'fahrasat.tarikhMula', { type: 'date' })}${field('Tarikh Tamat', 'fahrasat.tarikhTamat', { type: 'date' })}
    ${field('Kelas Ukur', 'fahrasat.kelas', { sel: [['1', 'CLASS 1 — Ukuran bandar (1 : 8000)'], ['2', 'CLASS 2 — Ukuran luar bandar (1 : 4000)']] })}
    ${field('Unit ukuran', 'fahrasat.unit', { sel: ['Meter'] })}
    ${field('No. Siri Alat ukur', 'fahrasat.noSiriAlat')}${field('Catitan', 'fahrasat.catitan')}
  </div>
  <h3>Tetapan paparan</h3>
  <div class="grid2">
    ${field('Format bering', 'settings.bearingStyle', { sel: [['deg', '280°39\'02"'], ['contoh', '280"39\'02 (gaya cetakan contoh)']], rr: true })}
    ${field('Bering garisan sempadan pada pelan', 'settings.boundaryStep', { sel: [['1', 'Kepada 1"'], ['10', 'Kepada 10"']] })}
    ${field('Tajuk pelan', 'settings.title', { cls: 'span2', ph: 'PELAN TERABAS & PECAH SEMPADAN — LOT …' })}
    <label class="f chkf"><input type="checkbox" data-k="settings.prefixP"> Label stesen terabas dengan awalan "P" (P1, P2…)</label>
  </div>
  <p class="note">Had tikaian bering untuk kedua-dua kelas: 15"√n (PUK 2009 Per. 41(1)(a)). Nisbah 1:8000 / 1:4000 ialah semakan sendiri sebelum hantar;
  penerimaan eKadaster sebenar ialah pelarasan kuasa dua terkecil oleh JUPEM.</p>`;
}
afterRender.fahrasat = el => { $$('[data-k="settings.boundaryStep"]', el).forEach(s => s.dataset.num = 'int'); };

// ---------- Tab: DXF & PDF ----------
function tabFail() {
  const f = P.files || {};
  return `<h2>Fail lukisan & rujukan</h2>
  <div class="box">
    <h3>Lukisan DXF</h3>
    ${DXF ? `<p><b>${esc(f.dxfName || 'lukisan.dxf')}</b> — ${DXF.lines.length} garisan, ${DXF.texts.length} teks, ${DXF.circles.length} bulatan, ${DXF.layers.size} lapisan.</p>
      <label class="chk"><input type="checkbox" id="dxfcol" ${plan?.opts.dxfColor ? 'checked' : ''}> Warna asal lapisan</label>` : '<p class="muted">Belum ada DXF. Lukisan dipaparkan sebagai latar dalam pelan.</p>'}
    <div class="row">
      <label class="btn">${DXF ? 'Ganti DXF' : 'Pilih fail DXF'}<input type="file" id="dxfin" accept=".dxf" hidden></label>
      ${DXF ? '<button class="btn" id="dxfdel">Buang DXF</button>' : ''}
    </div>
  </div>
  <div class="box">
    <h3>Koordinat stesen mula (datum "Dari")</h3>
    <p class="muted small">Biar 0, 0 untuk koordinat andaian. Isi koordinat Cassini sebenar supaya terabas bertindih dengan lukisan DXF.</p>
    <div class="grid2">${field('Timur (E)', 'start.E', { t: 'n' })}${field('Utara (N)', 'start.N', { t: 'n' })}</div>
    ${DXF ? '<button class="btn" id="pick">Pilih titik dari DXF</button>' : ''}
  </div>
  <div class="box">
    <h3>Fail PDF</h3>
    ${pdfUrl ? `<p><b>${esc(f.pdfName || 'rujukan.pdf')}</b> <a class="btn sm" href="${pdfUrl}" target="_blank" rel="noopener">Buka</a></p>
      <iframe class="pdf" src="${pdfUrl}" title="PDF"></iframe>` : '<p class="muted">Belum ada PDF (cth pelan akui, PU atau buku kerja lama).</p>'}
    <div class="row">
      <label class="btn">${pdfUrl ? 'Ganti PDF' : 'Pilih fail PDF'}<input type="file" id="pdfin" accept="application/pdf,.pdf" hidden></label>
      ${pdfUrl ? '<button class="btn" id="pdfdel">Buang PDF</button>' : ''}
    </div>
  </div>`;
}
afterRender.fail = el => {
  $('#dxfin', el).onchange = async e => {
    const file = e.target.files[0]; if (!file) return;
    try {
      const text = decodeDxf(await file.arrayBuffer());
      const d = parseDxf(text);
      if (!d.bounds) throw new Error('Tiada entiti dikenali dalam DXF.');
      await db.putFile(P.id, 'dxf', text);
      DXF = d; P.files.dxfName = file.name; changed(true);
      plan.opts.dxf = true; plan.fit(true);
      toast(`DXF dimuat: ${d.lines.length} garisan, ${d.texts.length} teks`);
      renderProject();
    } catch (err) { toast('DXF gagal: ' + err.message, 5000); }
  };
  const del = $('#dxfdel', el); if (del) del.onclick = async () => { if (!confirm('Buang DXF?')) return; await db.delFile(P.id, 'dxf'); DXF = null; delete P.files.dxfName; changed(); renderProject(); };
  const col = $('#dxfcol', el); if (col) col.onchange = () => { plan.opts.dxfColor = col.checked; plan.draw(); };
  $('#pdfin', el).onchange = async e => {
    const file = e.target.files[0]; if (!file) return;
    await db.putFile(P.id, 'pdf', file);
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    pdfUrl = URL.createObjectURL(file); P.files.pdfName = file.name; changed(true);
  };
  const pdel = $('#pdfdel', el); if (pdel) pdel.onclick = async () => { if (!confirm('Buang PDF?')) return; await db.delFile(P.id, 'pdf'); URL.revokeObjectURL(pdfUrl); pdfUrl = null; delete P.files.pdfName; changed(true); };
  const pick = $('#pick', el); if (pick) pick.onclick = () => {
    plan.opts.dxf = true; plan.fit(true);
    $('#pickhint').hidden = false;
    if (matchMedia('(max-width: 999px)').matches) $('.split').classList.add('show-plan');
    plan.onPick = v => {
      $('#pickhint').hidden = true; $('.split').classList.toggle('show-plan', tab === 'pelan');
      if (!v) { toast('Tiada titik DXF berhampiran. Cuba lagi.'); return; }
      P.start = { E: v[0].toFixed(3), N: v[1].toFixed(3) };
      changed(true); plan.fit(true);
      toast(`Stesen ${P.datum.from || 'mula'}: E ${v[0].toFixed(3)}, N ${v[1].toFixed(3)}`);
    };
  };
};

// ---------- Tab: Datum & DFT ----------
function tabDatum() {
  return `<h2>Datum</h2>
  <div class="grid4">
    ${field('Dari stesen', 'datum.from', { rr: true })}${field('Tanda', 'datum.fromMark', { sel: MARKS })}
    ${field('Ke stesen', 'datum.to', { rr: true })}${field('Tanda', 'datum.toMark', { sel: MARKS })}
    ${field('Jenis', 'datum.jenis', { sel: ['Andaian', 'Diketahui'] })}
    ${field('Bering Dari→Ke', 'datum.bearing', { t: 'a', ph: '280.3902' })}
    ${field('Tarikh', 'datum.tarikh', { type: 'date', cls: 'span2' })}
    ${field('Zenith kiri', 'datum.zFL', { t: 'a', ph: '90.4936' })}${field('Zenith kanan', 'datum.zFR', { t: 'a', ph: '269.1032' })}
    ${field('Jarak (kiri)', 'datum.dFL', { t: 'n' })}${field('Jarak (kanan)', 'datum.dFR', { t: 'n' })}
  </div>
  <div class="out" id="o-datum"></div>
  <p class="note">Sudut boleh ditaip 280.3902 (DD.MMSS), 280 39 02 atau 280°39'02". Garisan datum mesti melebihi ${HAD.datumMin} m (PUK 2009 Per. 17).</p>
  <h2>Differential Field Test (DFT)</h2>
  <div class="grid4">
    ${field('Stesen A', 'dft.A')}${field('Stesen B', 'dft.B')}<span></span><span></span>
    ${field('A–B', 'dft.ab1', { t: 'n' })}${field('A–B (ulang)', 'dft.ab2', { t: 'n' })}
    ${field('C–A', 'dft.ca1', { t: 'n' })}${field('C–A (ulang)', 'dft.ca2', { t: 'n' })}
    ${field('C–B', 'dft.cb1', { t: 'n' })}${field('C–B (ulang)', 'dft.cb2', { t: 'n' })}
  </div>
  <div class="out" id="o-dft"></div>`;
}
refreshers.datum = () => {
  const d = R.datum;
  $('#o-datum').innerHTML = `Bering Muktamad <b>${B(d.bearingFinal, 10)}</b> · Purata zenith ${B(d.z)} · Jarak Muktamad <b>${D3(d.dist)} m</b>`;
  const t = R.dft;
  $('#o-dft').innerHTML = t ? `C–A + C–B = ${D3(t.jum)} m · A–B = ${D3(t.ab)} m · <b class="${Math.abs(t.ralat) <= HAD.dft ? 'okt' : 'badt'}">Ralat ${D3(t.ralat)} m</b> (had semakan ${HAD.dft.toFixed(3)} m)` : '<span class="muted">Isi jarak DFT.</span>';
};

// ---------- Tab: Terabas (cerapan) ----------
function obsCard(o, i) {
  const k = f => `obs.${i}.${f}`;
  const inp = (f, t, ph = '') => `<input data-k="${k(f)}" data-t="${t}" inputmode="decimal" placeholder="${ph}" autocomplete="off">`;
  return `<div class="ob" data-i="${i}">
    <div class="ob-h">
      <span class="ob-n">${i + 1}</span>
      <label>Stesen <input data-k="${k('at')}" data-rerender class="stn"></label>
      <select data-k="${k('atMark')}">${MARKS.map(m => `<option>${m}</option>`).join('')}</select>
      <label>BS <input data-k="${k('bs')}" data-rerender class="stn"></label>
      <label>Ke <input data-k="${k('fs')}" data-rerender class="stn"></label>
      <select data-k="${k('fsMark')}">${MARKS.map(m => `<option>${m}</option>`).join('')}</select>
      <select data-k="${k('jenis')}" title="Jenis cerapan"><option value="auto">Auto</option><option value="C">Terabas</option><option value="M">Tanda (sisi)</option><option value="T">Bering tutup</option></select>
      <span class="ob-act"><button data-up="${i}" title="Naik">↑</button><button data-dn="${i}" title="Turun">↓</button><button data-rm="${i}" title="Padam">✕</button></span>
    </div>
    <div class="ob-g">
      <span></span><span class="hd">Penyilang Kiri</span><span class="hd">Penyilang Kanan</span>
      <span class="lb">BS <b class="bsn">${esc(o.bs)}</b></span>${inp('flBs', 'a')}${inp('frBs', 'a')}
      <span class="lb">Ke <b class="fsn">${esc(o.fs)}</b></span>${inp('flFs', 'a')}${inp('frFs', 'a')}
      <span class="lb">Zenith</span>${inp('zFL', 'a', '90.0000')}${inp('zFR', 'a', '270.0000')}
      <span class="lb">Jarak</span>${inp('dFL', 'n')}${inp('dFR', 'n', '(ulang)')}
    </div>
    <details class="ob-more"><summary>Lagi</summary>
      <div class="grid2">
        <label class="f"><span>Bering belakang manual (jika tiada)</span><input data-k="${k('bsBearing')}" data-t="a" inputmode="decimal"></label>
        <label class="f"><span>Catatan</span><input data-k="${k('catatan')}"></label>
      </div>
    </details>
    <div class="ob-out" id="oo-${i}"></div>
  </div>`;
}
function tabTerabas() {
  const n = P.obs.length;
  return `<h2>Cerapan terabas <span class="muted small">(${n} blok)</span></h2>
  ${!P.datum.from || !Number.isFinite(parseAngle(P.datum.bearing)) ? `<p class="warnbox">Isi datum dahulu di tab <a href="#/p/${P.id}/datum">Datum & DFT</a>.</p>` : ''}
  <p class="note">Satu blok = satu pointing dari stesen diduduki, seperti buku kerja luar. Jenis "Auto": stesen hadapan yang kemudiannya diduduki = garisan terabas;
  balik ke garisan datum = bering tutup; selainnya = tanda sempadan (cerapan sisi).</p>
  <div id="obs">${P.obs.map(obsCard).join('')}</div>
  <div class="row sticky-add">
    <button class="btn primary" id="add-same">+ Cerapan (stesen sama)</button>
    <button class="btn" id="add-next">+ Pindah stesen</button>
    <button class="btn" id="add-close">+ Tutup ke datum</button>
  </div>`;
}
afterRender.terabas = el => {
  $$('[data-rm]', el).forEach(b => b.onclick = () => { const i = +b.dataset.rm; if (!confirm(`Padam blok ${i + 1}?`)) return; P.obs.splice(i, 1); changed(true); });
  $$('[data-up]', el).forEach(b => b.onclick = () => { const i = +b.dataset.up; if (i > 0) { [P.obs[i - 1], P.obs[i]] = [P.obs[i], P.obs[i - 1]]; changed(true); } });
  $$('[data-dn]', el).forEach(b => b.onclick = () => { const i = +b.dataset.dn; if (i < P.obs.length - 1) { [P.obs[i + 1], P.obs[i]] = [P.obs[i], P.obs[i + 1]]; changed(true); } });
  $('#add-same', el).onclick = () => addObs('same');
  $('#add-next', el).onclick = () => addObs('next');
  $('#add-close', el).onclick = () => addObs('close');
};
function newObs(at, atMark, bs, fs = '', fsMark = 'BKL') {
  // Isian awal bacaan BS = bering belakang yang dibawa (amalan setting bacaan pada bering)
  let bb = R && findBearing(at, bs);
  return { at, atMark, bs, fs, fsMark, jenis: 'auto', flBs: Number.isFinite(bb) ? toDDMMSS(bb) : '', flFs: '',
    frBs: Number.isFinite(bb) ? toDDMMSS(bb + HALF) : '', frFs: '', zFL: '', zFR: '', dFL: '', dFR: '', bsBearing: '', catatan: '' };
}
function findBearing(a, b) {
  const d = R.datum;
  if (a === d.from && b === d.to) return d.bearing;
  if (a === d.to && b === d.from) return norm(d.bearing + HALF);
  for (const x of R.blocks) {
    if (x.invalid || x.jenis === 'T' || !Number.isFinite(x.purata)) continue;
    if (x.at === a && x.fs === b) return x.purata;
    if (x.at === b && x.fs === a) return norm(x.purata + HALF);
  }
  return NaN;
}
function addObs(mode) {
  const last = P.obs.at(-1);
  const d = P.datum;
  let o;
  if (!last) o = newObs(d.from, d.fromMark || 'Pkt', d.to);
  else if (mode === 'same') { o = newObs(last.at, last.atMark, last.bs); o.flBs = last.flBs; o.frBs = last.frBs; }
  else {
    // Stesen seterusnya: pointing terakhir ke garisan terabas atau ke piket (Pkt) yang belum diduduki
    const lastC = [...R.blocks].reverse().find(b => b.fs && b.jenis !== 'T' && (b.jenis === 'C' || (b.fsMark || '').toUpperCase() === 'PKT'))
      || [...R.blocks].reverse().find(b => b.fs && b.jenis !== 'T');
    if (!lastC) { toast('Tiada stesen hadapan untuk dipindah.'); return; }
    o = newObs(lastC.fs, lastC.fsMark || 'Pkt', lastC.at);
    if (mode === 'close') {
      if (lastC.fs !== d.to) { toast(`Terabas belum sampai ke stesen datum ${d.to}.`); return; }
      o.fs = d.from; o.fsMark = d.fromMark || 'Pkt';
    }
  }
  P.obs.push(o);
  changed(true);
  setTimeout(() => {
    const card = $(`.ob[data-i="${P.obs.length - 1}"]`); card?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const first = o.fs ? $(`[data-k="obs.${P.obs.length - 1}.flFs"]`) : $(`[data-k="obs.${P.obs.length - 1}.fs"]`); first?.focus();
  }, 50);
}
refreshers.terabas = () => {
  R.blocks.forEach((b, i) => {
    const out = $(`#oo-${i}`); if (!out) return;
    const card = out.closest('.ob');
    $('.bsn', card).textContent = b.bs; $('.fsn', card).textContent = b.fs;
    if (b.invalid) { out.innerHTML = `<span class="badt">${esc(b.flags.join(' '))}</span>`; card.dataset.j = ''; return; }
    const jn = { C: 'Terabas', M: 'Tanda', T: 'Bering tutup' }[b.jenis];
    card.dataset.j = b.jenis;
    const corr = `${b.corrLabel}${b.corr < 0 ? '−' : '+'}${fmtDMS(Math.abs(b.corr), { style: style() })}`;
    const cl = b.jenis === 'T' ? R.closes.find(c => R.blocks[c.blockIdx] === b) : null;
    out.innerHTML = `<span class="tag t-${b.jenis}">${jn}</span>
      <span>BB ${B(b.bsBearing)}</span><span>Purata <b>${B(b.purata)}</b></span><span>${corr}</span>
      ${b.jenis === 'T' ? `<span>Sepatut ${B(b.sepatut)}</span>${cl ? `<span class="${cl.ok ? 'okt' : 'badt'}">Tikaian ${cl.tikaian < 0 ? '−' : ''}${fmtDMS(Math.abs(roundTo(cl.tikaian, 1)), { style: style() })} (had ${cl.had.toFixed(1)}")</span>` : ''}`
        : `<span>Muktamad <b>${B(b.muktamad, 10)}</b></span><span>Jarak <b>${D3(b.dist)}</b></span>`}
      ${Number.isFinite(b.zMean) ? `<span class="muted">Z ${B(b.zMean)}</span>` : ''}
      ${b.flags.map(f => `<div class="badt">⚠ ${esc(f)}</div>`).join('')}`;
  });
};

// ---------- Tab: Tutupan ----------
function tabTutupan() { return '<div id="o-tut"></div>'; }
refreshers.tutupan = () => {
  const s = style();
  const dms = x => fmtDMS(x, { style: s });
  let h = '<h2>Bering tertutup</h2>';
  if (!R.closes.length) h += '<p class="muted">Belum ada bering tutup. Tutup terabas ke garisan datum.</p>';
  for (const c of R.closes) {
    h += `<pre class="cls">Garisan  ${esc(c.at)} - ${esc(c.fs)}  dibaca   ${dms(norm(roundTo(c.dibaca, 1)))}
Sepatut           dibaca   ${dms(norm(roundTo(c.sepatut, 1)))}
Tikaian           ialah    ${c.tikaian < 0 ? '- ' : ''}${dms(Math.abs(roundTo(c.tikaian, 1)))}  dlm ${c.n} stn iaitu ${c.stns.map(esc).join(',')}
Pembetulan        ialah    ${c.per < 0 ? '-' : '+'} ${fmtDMS(Math.abs(c.per), { style: s, decimals: 2 })}  satu stn
[CLS ${c.no}]</pre>
    <p class="${c.ok ? 'okt' : 'badt'}">Had 15"√${c.n} = ${c.had.toFixed(1)}" — ${c.ok ? 'DALAM HAD' : 'MELEBIHI HAD'} (PUK 2009 Per. 41(1)(a))</p>`;
  }
  const L = R.linear;
  h += '<h2>Tikaian lurus</h2>';
  if (L) {
    h += `<table class="t"><tr><th>Garisan</th><th class="r">Bering</th><th class="r">Jarak</th><th class="r">Latit (ΔU)</th><th class="r">Dipat (ΔT)</th></tr>
      ${L.legs.map(l => `<tr><td>${esc(l.from)}-${esc(l.to)}</td><td class="r">${B(l.bearing)}</td><td class="r">${D3(l.dist)}</td><td class="r">${l.dN.toFixed(4)}</td><td class="r">${l.dE.toFixed(4)}</td></tr>`).join('')}
      <tr><td>Datum ${esc(R.datum.to)}-${esc(R.datum.from)}</td><td class="r">${B(norm(R.datum.bearing + HALF))}</td><td class="r">${D3(R.datum.dist)}</td><td class="r">${(-R.datum.dist * Math.cos(R.datum.bearing / 3600 * Math.PI / 180)).toFixed(4)}</td><td class="r">${(-R.datum.dist * Math.sin(R.datum.bearing / 3600 * Math.PI / 180)).toFixed(4)}</td></tr>
      <tr class="sum"><td>Jumlah</td><td></td><td class="r">${L.perim.toFixed(3)}</td><td class="r">${L.misN.toFixed(4)}</td><td class="r">${L.misE.toFixed(4)}</td></tr></table>
      <p>Tikaian lurus = √(ΔU² + ΔT²) = <b>${L.mis.toFixed(4)} m</b> · Nisbah = <b>1 : ${Number.isFinite(L.ratio) ? Math.floor(L.ratio).toLocaleString('en') : '∞'}</b></p>
      <p class="${L.ok ? 'okt' : 'badt'}">${R.kelas.nama} (${R.kelas.ket}) had 1 : ${R.kelas.nisbah.toLocaleString('en')} — ${L.ok ? 'LULUS' : 'GAGAL'} (semakan sendiri)</p>
      <p class="note">Bering yang digunakan: purata dibetulkan (tidak dibundar), jarak muktamad. Koordinat dilaras dengan kaedah Bowditch.</p>`;
  } else h += '<p class="muted">Terabas belum ditutup ke stesen datum.</p>';
  h += `<h2>Koordinat</h2><table class="t"><tr><th>Titik</th><th>Tanda</th><th class="r">Utara (N)</th><th class="r">Timur (E)</th></tr>
    ${[...R.coords].map(([n, c]) => `<tr><td>${esc(n)}</td><td>${esc(c.mark || '')}</td><td class="r">${c.N.toFixed(3)}</td><td class="r">${c.E.toFixed(3)}</td></tr>`).join('')}</table>`;
  if (R.errors.length || R.warnings.length) h += `<h2>Ralat & amaran</h2><ul class="warns">${R.errors.map(e => `<li class="badt">${esc(e)}</li>`).join('')}${R.warnings.map(w => `<li>${esc(w)}</li>`).join('')}</ul>`;
  $('#o-tut').innerHTML = h;
};

// ---------- Tab: Baseline ----------
function rowsTable(listKey, cols, addLabel) {
  const list = P[listKey] || [];
  return `<table class="t edit-t"><tr>${cols.map(c => `<th>${c[1]}</th>`).join('')}<th></th></tr>
    ${list.map((r, i) => `<tr>${cols.map(c => `<td><input data-k="${listKey}.${i}.${c[0]}" ${c[2] ? `data-t="${c[2]}" inputmode="decimal"` : ''}></td>`).join('')}<td><button class="x" data-rmrow="${listKey}.${i}">✕</button></td></tr>`).join('')}
  </table><button class="btn sm" data-addrow="${listKey}">${addLabel}</button>`;
}
function tabBaseline() {
  return `<h2>Baseline & semakan</h2>
  <div class="box"><h3>Semakan garisan datum</h3>
    <p class="muted small">Isi nilai garisan datum dari pelan akui / NDCDB untuk dibanding dengan cerapan.</p>
    <div class="grid2">${field('Bering diketahui', 'datum.knownBearing', { t: 'a' })}${field('Jarak diketahui', 'datum.knownDist', { t: 'n' })}</div>
    <div class="out" id="o-dchk"></div></div>
  <div class="box"><h3>DFT (baseline jarak EDM)</h3><div class="out" id="o-dft2"></div></div>
  <div class="box"><h3>Tanda sempadan lama lawan NDCDB (PUK 2009 Per. 39)</h3>
    <p class="muted small">Masukkan koordinat NDCDB. Sah hanya jika koordinat stesen mula ialah Cassini sebenar. Had anjakan vektor: ${R.kelas.anjakan.toFixed(3)} m (${R.kelas.ket}).</p>
    ${rowsTable('known', [['name', 'Tanda'], ['E', 'Timur (E)', 'n'], ['N', 'Utara (N)', 'n']], '+ Tanda')}
    <div class="out" id="o-old"></div></div>
  <div class="box"><h3>Garisan lama lawan pelan</h3>
    <p class="muted small">Bering & jarak dari pelan akui lama untuk garisan antara tanda.</p>
    ${rowsTable('planOld', [['from', 'Dari'], ['to', 'Ke'], ['bearing', 'Bering pelan', 'a'], ['dist', 'Jarak pelan', 'n']], '+ Garisan')}
    <div class="out" id="o-pl"></div></div>
  <div class="box"><h3>Tanda dicerap dua kali</h3><div class="out" id="o-dup"></div></div>`;
}
afterRender.baseline = el => bindRows(el);
afterRender.lot = el => bindRows(el);
function bindRows(el) {
  $$('[data-addrow]', el).forEach(b => b.onclick = () => { const k = b.dataset.addrow; (P[k] ||= []).push({}); changed(true); });
  $$('[data-rmrow]', el).forEach(b => b.onclick = () => { const [k, i] = b.dataset.rmrow.split('.'); P[k].splice(+i, 1); changed(true); });
}
refreshers.baseline = () => {
  const c = R.datumCheck, s = style();
  $('#o-dchk').innerHTML = c ? `Cerapan ${B(R.datum.bearing)} / ${D3(R.datum.dist)} m · Beza bering <b>${Number.isFinite(c.bezaBering) ? (c.bezaBering < 0 ? '−' : '+') + fmtDMS(Math.abs(c.bezaBering), { style: s }) : '—'}</b> · Beza jarak <b>${Number.isFinite(c.bezaJarak) ? c.bezaJarak.toFixed(3) + ' m' : '—'}</b>
    ${R.datum.dist <= HAD.datumMin ? `<div class="badt">Garisan datum mesti melebihi ${HAD.datumMin} m.</div>` : ''}` : '<span class="muted">Tiada nilai diketahui diisi.</span>';
  const t = R.dft;
  $('#o-dft2').innerHTML = t ? `A–B ${D3(t.ab)} m · C–A + C–B ${D3(t.jum)} m · <b class="${Math.abs(t.ralat) <= HAD.dft ? 'okt' : 'badt'}">Ralat ${D3(t.ralat)} m</b> (had ${HAD.dft.toFixed(3)} m)` : '<span class="muted">Isi DFT di tab Datum & DFT.</span>';
  $('#o-old').innerHTML = R.oldMarks.length ? `<table class="t"><tr><th>Tanda</th><th class="r">ΔE</th><th class="r">ΔN</th><th class="r">Anjakan</th><th></th></tr>${R.oldMarks.map(m => m.missing ? `<tr><td>${esc(m.name)}</td><td colspan="4" class="muted">tiada koordinat cerapan / NDCDB</td></tr>` : `<tr><td>${esc(m.name)}</td><td class="r">${m.dE.toFixed(3)}</td><td class="r">${m.dN.toFixed(3)}</td><td class="r">${m.anjakan.toFixed(3)}</td><td class="${m.ok ? 'okt' : 'badt'}">${m.ok ? 'Dalam had' : 'Tanam pastian'}</td></tr>`).join('')}</table>` : '';
  $('#o-pl').innerHTML = R.planChecks.length ? `<table class="t"><tr><th>Garisan</th><th class="r">Cerapan</th><th class="r">Beza bering</th><th class="r">Beza jarak</th></tr>${R.planChecks.map(r => r.missing ? `<tr><td>${esc(r.from)}-${esc(r.to)}</td><td colspan="3" class="muted">tiada koordinat</td></tr>` : `<tr><td>${esc(r.from)}-${esc(r.to)}</td><td class="r">${B(r.bearing)} / ${D3(r.dist)}</td><td class="r">${Number.isFinite(r.bezaBering) ? (r.bezaBering < 0 ? '−' : '+') + fmtDMS(Math.abs(r.bezaBering), { style: s }) : '—'}</td><td class="r">${Number.isFinite(r.bezaJarak) ? r.bezaJarak.toFixed(3) : '—'}</td></tr>`).join('')}</table>` : '';
  $('#o-dup').innerHTML = R.dupChecks.length ? R.dupChecks.map(d => `<div class="${d.ok ? 'okt' : 'badt'}">${esc(d.name)}: dari ${esc(d.from1)} dan ${esc(d.from2)}, beza ${d.beza.toFixed(3)} m</div>`).join('') : '<span class="muted">Tiada.</span>';
};

// ---------- Tab: Lot & sempadan ----------
function tabLot() {
  return `<h2>Lot / petak</h2>
  <p class="muted small">Senaraikan tanda mengikut urutan keliling, dipisah koma (cth: 12, 3, 9, 11).</p>
  ${rowsTable('lots', [['name', 'Nama'], ['pts', 'Tanda keliling']], '+ Lot / petak')}
  <div class="out" id="o-lots"></div>
  <h2>Garisan sempadan pada pelan</h2>
  ${field('Garisan (pilihan)', 'lines', { area: true, rows: 2, ph: '12-5, 5-7, 7-8, 11-8, 11-12, 3-9' })}
  <p class="muted small">Kosongkan untuk guna sisi semua lot. Garisan lurus melalui tanda boleh ditulis sebagai satu garisan (cth 12-5).</p>
  <div class="out" id="o-bnd"></div>`;
}
refreshers.lot = () => {
  $('#o-lots').innerHTML = R.lots.length ? `<table class="t"><tr><th>Lot</th><th class="r">Luas (m²)</th><th class="r">Hektar</th><th></th></tr>${R.lots.map(l => `<tr><td>${esc(l.name)}</td><td class="r">${l.area ? l.area.toFixed(1) : '—'}</td><td class="r">${l.area ? (l.area / 1e4).toFixed(4) : '—'}</td><td class="badt">${l.missing.length ? 'Tiada koordinat: ' + esc(l.missing.join(', ')) : ''}</td></tr>`).join('')}</table>` : '';
  $('#o-bnd').innerHTML = R.boundaries.length ? `<table class="t"><tr><th>Garisan</th><th class="r">Bering</th><th class="r">Jarak (m)</th></tr>${R.boundaries.map(l => `<tr><td>${esc(l.from)}-${esc(l.to)}</td><td class="r">${B(l.bearing, P.settings.boundaryStep || 1)}</td><td class="r">${l.dist.toFixed(3)}</td></tr>`).join('')}</table>` : '';
};

// ---------- Tab: Output ----------
function tabOutput() {
  return `<h2>Output</h2>
  <div class="row">
    <button class="btn primary" id="o-dxf">Muat turun DXF</button>
    <button class="btn primary" id="o-rpt">Laporan Buku Kerja Luar</button>
    <button class="btn" id="o-png">Pelan (PNG)</button>
    <button class="btn" id="o-bak">Sandaran projek (.json)</button>
  </div>
  <p class="note">DXF (R12) untuk lukisan sahaja: lapisan TERABAS, DATUM, DFT, SEMPADAN, PECAH_SEMPADAN, CERAPAN_SISI, STESEN, TANDA_BKL, TANDA_BKB, TEKS_*.
  Penyerahan eKadaster menggunakan fail ASCII JUPEM, bukan DXF.</p>
  <p class="note">Laporan dibuka dalam halaman ini; tekan "Cetak / Simpan PDF" dan pilih "Save as PDF".</p>`;
}
afterRender.output = el => {
  $('#o-dxf', el).onclick = () => {
    if (!R.coords.size) { toast('Tiada koordinat untuk dieksport.'); return; }
    download(`${safeName(P.name)}.dxf`, writeDxf(P, R), 'application/dxf');
  };
  $('#o-rpt', el).onclick = showReport;
  $('#o-png', el).onclick = () => download(`${safeName(P.name)}_pelan.png`, dataURLtoBlob(plan.toPNG()));
  $('#o-bak', el).onclick = exportBackup;
};

function showReport() {
  const ov = document.createElement('div');
  ov.className = 'rpt-ov';
  ov.innerHTML = `<div class="rpt-bar noprint"><button class="btn" id="rpt-x">← Tutup</button><button class="btn primary" id="rpt-p">Cetak / Simpan PDF</button></div>${buildReport(P, R)}`;
  document.body.append(ov);
  document.body.classList.add('printing');
  $('#rpt-x').onclick = () => { ov.remove(); document.body.classList.remove('printing'); };
  $('#rpt-p').onclick = () => window.print();
}

// ---------- Sandaran ----------
async function exportBackup() {
  const dxf = await db.getFile(P.id, 'dxf');
  const pdf = await db.getFile(P.id, 'pdf');
  const pdfData = pdf ? await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(pdf); }) : null;
  download(`${safeName(P.name)}_sandaran.json`, JSON.stringify({ app: 'ukur-kadaster', v: 1, project: P, dxf, pdf: pdfData }), 'application/json');
}
async function importBackup(file) {
  if (!file) return;
  try {
    const j = JSON.parse(await file.text());
    if (j.app !== 'ukur-kadaster' || !j.project) throw new Error('Bukan fail sandaran app ini.');
    const p = { ...j.project, id: uid() };
    await db.saveProject(p);
    if (j.dxf) await db.putFile(p.id, 'dxf', j.dxf);
    if (j.pdf) await db.putFile(p.id, 'pdf', dataURLtoBlob(j.pdf));
    location.hash = `#/p/${p.id}/terabas`;
  } catch (e) { toast('Import gagal: ' + e.message, 5000); }
}
function dataURLtoBlob(u) {
  const [h, b] = u.split(','); const mime = h.match(/:(.*?);/)[1];
  const bin = atob(b); const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], { type: mime });
}

// ---------- Mula ----------
$('#back').onclick = () => { location.hash = ''; };
const net = () => { $('#net').textContent = navigator.onLine ? '' : 'Luar talian'; };
window.addEventListener('online', net); window.addEventListener('offline', net); net();
db.persist();
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
showPenafian();
route();
