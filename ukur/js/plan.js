// Gambarajah pelan (kanvas): terabas, datum, DFT, cerapan sisi, sempadan, petak, DXF latar.
import { fmtDMS, norm, roundTo } from './angles.js';
import { aciColor, dxfVertices } from './dxf.js';

const COL = { red: '#d62828', navy: '#141a33', blue: '#1c7ed6', orange: '#e07b00', grey: '#6c7689', dxf: '#b8bfcc' };

export class PlanView {
  constructor(canvas) {
    this.cv = canvas;
    this.ctx = canvas.getContext('2d');
    this.view = null; // {cx, cy, s}
    this.opts = { dxf: true, dxfColor: false, labels: true, sisi: true };
    this.pointers = new Map();
    this.onPick = null;
    this.bind();
    new ResizeObserver(() => this.draw()).observe(canvas);
  }

  set(project, res, dxf) {
    const first = !this.res;
    this.project = project; this.res = res; this.dxf = dxf;
    this._verts = null;
    if (first || !this.view) this.fit(); else this.draw();
  }

  bounds(includeDxf) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const c of this.res?.coords?.values() || []) { x0 = Math.min(x0, c.E); x1 = Math.max(x1, c.E); y0 = Math.min(y0, c.N); y1 = Math.max(y1, c.N); }
    if ((includeDxf || !Number.isFinite(x0)) && this.dxf?.bounds && this.opts.dxf) {
      const b = this.dxf.bounds; x0 = Math.min(x0, b.x0); x1 = Math.max(x1, b.x1); y0 = Math.min(y0, b.y0); y1 = Math.max(y1, b.y1);
    }
    return Number.isFinite(x0) ? { x0, y0, x1, y1 } : null;
  }

  fit(includeDxf = false) {
    const b = this.bounds(includeDxf);
    const { w, h } = this.size();
    if (!b || !w) { this.view = { cx: 0, cy: 0, s: 5 }; this.draw(); return; }
    const sw = Math.max(b.x1 - b.x0, 1), sh = Math.max(b.y1 - b.y0, 1);
    const padX = Math.min(160, w * 0.18), padY = Math.min(220, h * 0.3);
    const s = Math.min((w - padX) / sw, (h - padY) / sh);
    this.view = { cx: (b.x0 + b.x1) / 2, cy: (b.y0 + b.y1) / 2, s: Math.max(s, 1e-6) };
    this.draw();
  }

  size() { const r = this.cv.getBoundingClientRect(); return { w: r.width, h: r.height }; }
  toScreen(E, N) { const { w, h } = this.size(); const v = this.view; return [(E - v.cx) * v.s + w / 2, -(N - v.cy) * v.s + h / 2]; }
  toWorld(x, y) { const { w, h } = this.size(); const v = this.view; return [(x - w / 2) / v.s + v.cx, -(y - h / 2) / v.s + v.cy]; }

  bind() {
    const cv = this.cv;
    cv.addEventListener('wheel', e => {
      e.preventDefault();
      const r = cv.getBoundingClientRect();
      this.zoomAt(e.clientX - r.left, e.clientY - r.top, Math.exp(-e.deltaY * 0.0015));
    }, { passive: false });
    cv.addEventListener('pointerdown', e => {
      cv.setPointerCapture(e.pointerId);
      this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY });
    });
    cv.addEventListener('pointermove', e => {
      const p = this.pointers.get(e.pointerId); if (!p || !this.view) return;
      if (this.pointers.size === 1) {
        this.view.cx -= (e.clientX - p.x) / this.view.s; this.view.cy += (e.clientY - p.y) / this.view.s;
      } else if (this.pointers.size === 2) {
        const [a, b] = [...this.pointers.values()];
        const other = a === p ? b : a;
        const d0 = Math.hypot(p.x - other.x, p.y - other.y), d1 = Math.hypot(e.clientX - other.x, e.clientY - other.y);
        const r = cv.getBoundingClientRect();
        if (d0 > 0) this.zoomAt((e.clientX + other.x) / 2 - r.left, (e.clientY + other.y) / 2 - r.top, d1 / d0, false);
      }
      p.x = e.clientX; p.y = e.clientY;
      this.draw();
    });
    const end = e => {
      const p = this.pointers.get(e.pointerId);
      this.pointers.delete(e.pointerId);
      if (p && Math.hypot(e.clientX - p.x0, e.clientY - p.y0) < 6 && this.onPick) {
        const r = cv.getBoundingClientRect();
        this.pick(e.clientX - r.left, e.clientY - r.top);
      }
    };
    cv.addEventListener('pointerup', end);
    cv.addEventListener('pointercancel', e => this.pointers.delete(e.pointerId));
  }

  zoomAt(x, y, f, redraw = true) {
    if (!this.view) return;
    const [wx, wy] = this.toWorld(x, y);
    this.view.s *= f;
    const [nx, ny] = this.toWorld(x, y);
    this.view.cx += wx - nx; this.view.cy += wy - ny;
    if (redraw) this.draw();
  }

  pick(x, y) {
    if (!this.dxf) return;
    this._verts ||= dxfVertices(this.dxf);
    let best = null, bd = 24;
    for (const v of this._verts) {
      const [sx, sy] = this.toScreen(v[0], v[1]);
      const d = Math.hypot(sx - x, sy - y);
      if (d < bd) { bd = d; best = v; }
    }
    const cb = this.onPick; this.onPick = null;
    cb(best);
  }

  draw() {
    const cv = this.cv, ctx = this.ctx;
    const { w, h } = this.size();
    if (!w || !h) return;
    const dpr = window.devicePixelRatio || 1;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h);
    if (!this.view) return;
    if (this.dxf && this.opts.dxf) this.drawDxf();
    if (this.res) this.drawSurvey();
    this.drawFurniture();
  }

  drawDxf() {
    const ctx = this.ctx, d = this.dxf;
    ctx.save();
    ctx.lineWidth = 1;
    const col = c => this.opts.dxfColor ? aciColor(c) : COL.dxf;
    for (const l of d.lines) {
      ctx.strokeStyle = col(l.color);
      ctx.beginPath();
      l.pts.forEach((p, k) => { const [x, y] = this.toScreen(p[0], p[1]); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
      ctx.stroke();
    }
    for (const c of d.circles) {
      ctx.strokeStyle = col(c.color);
      const [x, y] = this.toScreen(c.x, c.y);
      ctx.beginPath(); ctx.arc(x, y, Math.max(c.r * this.view.s, 1), 0, Math.PI * 2); ctx.stroke();
    }
    ctx.fillStyle = this.opts.dxfColor ? '#444' : '#9aa3b2';
    for (const t of d.texts) {
      const px = t.h * this.view.s;
      if (px < 5) continue;
      const [x, y] = this.toScreen(t.x, t.y);
      ctx.save(); ctx.translate(x, y); ctx.rotate(-t.rot * Math.PI / 180);
      ctx.font = `${Math.min(px, 60)}px system-ui, sans-serif`;
      ctx.textAlign = t.center ? 'center' : 'left';
      ctx.fillText(t.text, 0, 0); ctx.restore();
    }
    ctx.restore();
  }

  drawSurvey() {
    const ctx = this.ctx, res = this.res, st = this.project?.settings || {};
    const C = n => res.coords.get(n);
    const S = c => this.toScreen(c.E, c.N);
    const seg = (a, b, color, width, dash = []) => {
      const [x1, y1] = S(a), [x2, y2] = S(b);
      ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
    };
    // Cerapan sisi
    if (this.opts.sisi) for (const b of res.blocks) if (!b.invalid && b.jenis === 'M' && C(b.at) && Number.isFinite(b.E)) seg(C(b.at), { E: b.E, N: b.N }, COL.grey, 1, [3, 3]);
    // Sempadan
    for (const l of res.boundaries) seg(C(l.from), C(l.to), l.shared ? '#3d4766' : COL.navy, l.shared ? 1.6 : 2.6);
    // Terabas
    for (const b of res.blocks) if (!b.invalid && b.jenis === 'C' && C(b.at) && C(b.fs)) seg(C(b.at), C(b.fs), COL.red, 2.4, [10, 7]);
    // DFT
    const dft = res.dft;
    if (dft && C(dft.A) && C(dft.B)) seg(C(dft.A), C(dft.B), COL.orange, 3);
    // Datum
    const d = res.datum;
    if (C(d.from) && C(d.to)) seg(C(d.from), C(d.to), COL.red, 3.4);

    if (this.opts.labels) {
      const fmtB = s => fmtDMS(norm(roundTo(s, st.boundaryStep || 1)), { step: st.boundaryStep || 1, style: st.bearingStyle || 'deg' });
      for (const l of res.boundaries) this.lineLabel(C(l.from), C(l.to), `${fmtB(l.bearing)}  ${l.dist.toFixed(3)}m`);
      if (C(d.from) && C(d.to)) this.callout(C(d.from), C(d.to), `DATUM ${d.from}-${d.to} : ${d.dist?.toFixed(3)} m (${fmtDMS(d.bearing, { style: st.bearingStyle || 'deg' })})`, COL.red, -1);
      if (dft && C(dft.A) && C(dft.B)) this.callout(C(dft.A), C(dft.B), `DFT ${dft.A}-${dft.B} : ${dft.ab.toFixed(3)} m (Ralat ${Math.abs(dft.ralat).toFixed(3)} m)`, COL.orange, 1);
      for (const l of res.lots) if (l.area) {
        const [x, y] = S(l.label);
        ctx.save(); ctx.fillStyle = COL.navy; ctx.textAlign = 'center'; ctx.font = '600 15px system-ui, sans-serif';
        ctx.fillText(l.name, x, y - 4); ctx.font = '14px system-ui, sans-serif'; ctx.fillText(`${Math.round(l.area).toLocaleString('en')} m²`, x, y + 15); ctx.restore();
      }
    }
    // Titik
    const centroid = (() => { let e = 0, n = 0, k = 0; for (const c of res.coords.values()) { e += c.E; n += c.N; k++; } return k ? { E: e / k, N: n / k } : { E: 0, N: 0 }; })();
    for (const [name, c] of res.coords) {
      const [x, y] = S(c);
      const m = (c.mark || '').toUpperCase();
      ctx.save();
      if (c.role === 'stn') {
        ctx.fillStyle = '#fff'; ctx.strokeStyle = COL.red; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = COL.red; ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.fillStyle = m === 'BKB' ? COL.blue : m === 'BKL' ? COL.red : '#2f9e44';
        ctx.strokeStyle = COL.navy; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(x, y, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      if (this.opts.labels) {
        const src = c.role !== 'stn' && c.from ? res.coords.get(c.from) : null;
        let dx = src ? c.E - src.E : c.E - centroid.E, dy = src ? c.N - src.N : c.N - centroid.N;
        if (src && Math.hypot(dx, dy) * this.view.s < 2) { dx = c.E - centroid.E; dy = c.N - centroid.N; }
        const L = Math.hypot(dx, dy) || 1;
        const ox = (dx / L) * 22, oy = -(dy / L) * 22;
        ctx.font = '13px system-ui, sans-serif';
        ctx.fillStyle = c.role === 'stn' ? COL.red : m === 'BKB' ? COL.blue : COL.red;
        ctx.textAlign = ox < -4 ? 'right' : ox > 4 ? 'left' : 'center';
        ctx.textBaseline = 'middle';
        const txt = c.role === 'stn' ? `${st.prefixP !== false ? 'P' : ''}${name}` : `${name}${c.mark ? ` (${c.mark})` : ''}`;
        ctx.fillText(txt, x + ox, y + oy);
      }
      ctx.restore();
    }
  }

  lineLabel(a, b, text) {
    const ctx = this.ctx;
    const [x1, y1] = this.toScreen(a.E, a.N), [x2, y2] = this.toScreen(b.E, b.N);
    const len = Math.hypot(x2 - x1, y2 - y1);
    ctx.save(); ctx.font = '12px system-ui, sans-serif';
    const tw = ctx.measureText(text).width;
    if (len < tw + 12) { ctx.restore(); return; }
    let ang = Math.atan2(y2 - y1, x2 - x1);
    if (ang > Math.PI / 2) ang -= Math.PI; if (ang < -Math.PI / 2) ang += Math.PI;
    ctx.translate((x1 + x2) / 2, (y1 + y2) / 2); ctx.rotate(ang); ctx.translate(0, -11);
    ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.strokeStyle = '#c5cad6'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.roundRect(-tw / 2 - 4, -9, tw + 8, 18, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = COL.navy; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 0.5);
    ctx.restore();
  }

  callout(a, b, text, color, side) {
    const ctx = this.ctx;
    const [x1, y1] = this.toScreen(a.E, a.N), [x2, y2] = this.toScreen(b.E, b.N);
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    let nx = -(y2 - y1), ny = x2 - x1; const L = Math.hypot(nx, ny) || 1; nx /= L; ny /= L;
    // pilih arah keluar dari pusat pelan
    const { w, h } = this.size();
    if ((mx + nx * 10 - w / 2) * nx + (my + ny * 10 - h / 2) * ny < 0) { nx = -nx; ny = -ny; }
    const bx = mx + nx * 80, by = my + ny * 80;
    ctx.save(); ctx.font = '600 13px system-ui, sans-serif';
    const tw = ctx.measureText(text).width;
    ctx.strokeStyle = color; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(bx, by); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#fff'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(bx - tw / 2 - 8, by - 13, tw + 16, 26, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, bx, by + 0.5);
    ctx.restore();
  }

  drawFurniture() {
    const ctx = this.ctx, { w, h } = this.size();
    // Anak panah utara
    ctx.save(); ctx.translate(w - 50, 52);
    ctx.strokeStyle = COL.navy; ctx.fillStyle = COL.navy; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 22); ctx.lineTo(0, -22); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(-6, -12); ctx.lineTo(6, -12); ctx.closePath(); ctx.fill();
    ctx.font = '600 12px system-ui'; ctx.textAlign = 'center'; ctx.fillText('U', 0, 46 - 30 + 34); ctx.restore();
    // Bar skala
    const s = this.view.s; const target = 140 / s;
    const p10 = 10 ** Math.floor(Math.log10(target));
    const len = [1, 2, 5, 10].map(k => k * p10).filter(v => v <= target).pop() || p10;
    const px = len * s;
    const narrow = w < 640;
    ctx.save(); ctx.translate(w - px - 30, narrow ? h - 92 : h - 40);
    ctx.fillStyle = COL.navy; ctx.strokeStyle = COL.navy; ctx.lineWidth = 1;
    ctx.fillRect(0, 0, px / 2, 8); ctx.strokeRect(0, 0, px, 8);
    ctx.font = '11px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('0', 0, -4); ctx.fillText(fmtLen(len / 2), px / 2, -4); ctx.fillText(fmtLen(len) + ' m', px, -4);
    ctx.restore();
    // Petunjuk
    if (!this.res) return;
    const st = this.project?.settings || {};
    const res = this.res;
    const cnt = { BKL: 0, BKB: 0, stn: 0 };
    for (const c of res.coords.values()) { if (c.role === 'stn') cnt.stn++; else if ((c.mark || '').toUpperCase() === 'BKB') cnt.BKB++; else if ((c.mark || '').toUpperCase() === 'BKL') cnt.BKL++; }
    const t1 = st.title || `PELAN TERABAS — LOT ${this.project?.fahrasat?.noLot || ''}`;
    const t2 = `● BKL Asal (${cnt.BKL})   ● BKB Baharu (${cnt.BKB})   ◎ Piket Terabas [${res.kelas.nama}] (${cnt.stn})` +
      (res.linear ? `   Nisbah Tutup: 1 : ${Number.isFinite(res.linear.ratio) ? Math.floor(res.linear.ratio).toLocaleString('en') : '∞'}` : '');
    ctx.save(); ctx.font = '12px system-ui';
    const lines = narrow ? [t1, t2.split('   ').slice(0, 3).join('  '), t2.split('   ').slice(3).join('  ')].filter(Boolean) : [t1, t2];
    const maxW = narrow ? w - 40 : w - 220;
    const tw = Math.max(...lines.map(t => ctx.measureText(t).width));
    const bw = Math.min(tw, maxW) + 16, bh = lines.length * 17 + 8;
    ctx.fillStyle = 'rgba(255,255,255,.94)'; ctx.strokeStyle = COL.navy; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.roundRect(12, h - 12 - bh, bw, bh, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = COL.navy;
    lines.forEach((t, k) => ctx.fillText(t, 20, h - 12 - bh + 18 + k * 17, maxW));
    ctx.restore();
  }

  toPNG() { return this.cv.toDataURL('image/png'); }
}

const fmtLen = v => (v >= 1 ? String(+v.toFixed(2)) : String(+v.toPrecision(2)));
