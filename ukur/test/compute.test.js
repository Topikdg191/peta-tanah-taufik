// Ujian: hasil pengiraan mesti sama dengan buku kerja luar dan pelan contoh Lot 86451.
// Jalankan: node --test ukur/test
import test from 'node:test';
import assert from 'node:assert/strict';
import { compute } from '../js/compute.js';
import { fmtDMS, parseAngle } from '../js/angles.js';
import { sampleProject } from '../js/sample.js';

const f = (s, step = 1) => fmtDMS(s, { step });
const r = compute(sampleProject());
const blk = (at, fs) => r.blocks.find(b => b.at === at && b.fs === fs);

test('bacaan sudut', () => {
  assert.equal(parseAngle('280.3902'), 280 * 3600 + 39 * 60 + 2);
  assert.equal(parseAngle('280°39\'02"'), parseAngle('280 39 02'));
  assert.equal(parseAngle('280"39\'02'), parseAngle('280-39-02'));
  assert.equal(parseAngle('36.3'), 36 * 3600 + 30 * 60);
  assert.ok(Number.isNaN(parseAngle('10.6000')));
});

test('tiada ralat', () => {
  assert.deepEqual(r.errors, []);
});

test('purata dan bering muktamad sama dengan buku kerja luar', () => {
  const expect = [
    ['2', '3', '210°15\'47"', '210°15\'50"', 4.278, 'M'],
    ['2', '4', '105°55\'31"', '105°55\'30"', 38.997, 'C'],
    ['4', '5', '261°41\'34"', '261°41\'30"', 4.347, 'M'],
    ['4', '6', '222°30\'38"', '222°30\'40"', 40.697, 'C'],
    ['6', '7', '356°07\'30"', '356°07\'30"', 4.513, 'M'],
    ['6', '8', '298°59\'06"', '298°59\'10"', 28.503, 'M'],
    ['6', '9', '297°44\'05"', '297°44\'10"', 33.540, 'M'],
    ['6', '10', '290°05\'43"', '290°05\'40"', 65.487, 'C'],
    ['10', '11', '61°50\'21"', '61°50\'20"', 6.376, 'M'],
    ['10', '1', '36°18\'16"', '36°18\'20"', 30.401, 'C'],
    ['1', '12', '135°48\'39"', '135°48\'40"', 5.697, 'M'],
  ];
  for (const [at, fs, pur, muk, d, j] of expect) {
    const b = blk(at, fs);
    assert.equal(f(b.purata), pur, `purata ${at}-${fs}`);
    assert.equal(f(b.muktamad), muk, `muktamad ${at}-${fs}`);
    assert.equal(b.dist, d, `jarak ${at}-${fs}`);
    assert.equal(b.jenis, j, `jenis ${at}-${fs}`);
  }
});

test('datum', () => {
  assert.equal(f(r.datum.bearingFinal), '280°39\'00"');
  assert.equal(r.datum.bearingFinal, 280 * 3600 + 39 * 60);
  assert.equal(r.datum.dist, 34.087);
});

test('bering tertutup', () => {
  assert.equal(r.closes.length, 1);
  const c = r.closes[0];
  assert.equal(f(c.dibaca), '100°39\'02"');
  assert.equal(f(c.sepatut), '100°39\'02"');
  assert.equal(c.tikaian, 0);
  assert.deepEqual(c.stns, ['2', '4', '6', '10', '1']);
  assert.ok(c.ok);
});

test('tikaian lurus 1 : 356,490', () => {
  assert.equal(Math.floor(r.linear.ratio), 356490);
  assert.equal(r.linear.perim.toFixed(3), '209.669');
  assert.ok(r.linear.ok);
});

test('DFT', () => {
  assert.equal(r.dft.jum, 65.487);
  assert.equal(r.dft.ralat, 0);
});

test('keluasan petak (pelan: 654 m² dan 941 m²)', () => {
  assert.equal(Math.round(r.lots[0].area), 654);
  assert.equal(Math.round(r.lots[1].area), 941);
});

test('garisan sempadan hampir sama dengan pelan (≤ 6" / 1.5 mm; beza kecil kaedah perisian asal masih PERLU DISAHKAN)', () => {
  const plan = { '12-5': ['102 10 59', 64.173], '5-7': ['223 23 01', 34.218], '7-8': ['290 42 21', 26.329],
    '11-8': ['290 42 20', 33.083], '11-12': ['43 12 29', 23.881], '3-9': ['219 19 47', 27.661] };
  for (const l of r.boundaries) {
    const [b, d] = plan[`${l.from}-${l.to}`];
    // pelan boleh tulis arah bertentangan (cth 8→11), jadi banding modulo 180°
    const diff = Math.abs(((l.bearing - parseAngle(b)) % 648000 + 648000 + 324000) % 648000 - 324000);
    assert.ok(diff <= 6, `${l.from}-${l.to} bering ${f(l.bearing)} lwn ${b}`);
    assert.ok(Math.abs(l.dist - d) <= 0.0015, `${l.from}-${l.to} jarak ${l.dist.toFixed(3)} lwn ${d}`);
  }
});
