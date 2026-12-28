// node --test    (only invented cases and published reference values)
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const { execFileSync } = require('node:child_process');
const TOOL = require('./tool.js');
for (const f of ['kit-text', 'kit', 'data', 'sources', 'cases', 'calc', 'text']) require(`./${f}.js`);
const read = (f) => fs.readFileSync(`${__dirname}/${f}`, 'utf8');

// ---------- the reference table ----------

test('the reference table has all 129 drugs and rising percentiles', () => {
  assert.equal(REF.length, 129);
  for (const r of REF) {
    assert.ok(r.n > 0 && r.fatal >= 0 && r.fatal <= 100, r.drug);
    assert.ok(r.median <= r.p90 && r.p90 <= r.p95 && r.p95 <= r.p975, r.drug);
  }
  assert.equal(new Set(REF.map((r) => r.drug)).size, 129);
});

test('spot checks against table 2 of Launiainen & Ojanpera 2014', () => {
  // read off the published table by hand; if make-data.py drifts, these break
  const rows = { Amlodipine: [313, 0.07, 0.2, 0.34, 3, 4.5], Amitriptyline: [1589, 0.4, 2.9, 8.8, 27, 1.3],
    Citalopram: [3542, 0.4, 1.4, 5.3, 4, 3.6], Fentanyl: [419, 0.0058, 0.023, 0.061, 12, 1],
    Morphine: [1094, 0.07, 0.37, 1.1, 4, 1], Hydroxychloroquine: [165, 10, 30, 52, 14, 100] };
  for (const [drug, [n, median, p90, p975, fatal, rel]] of Object.entries(rows)) {
    const r = Calc.ref(drug);
    assert.deepEqual([r.n, r.median, r.p90, r.p975, r.fatal, r.rel], [n, median, p90, p975, fatal, rel], drug);
  }
});

// ---------- the sums ----------

test('bands follow the percentiles, at the boundaries too', () => {
  const r = Calc.ref('Amitriptyline'); // median 0.40, p90 2.9, p97.5 8.8
  assert.equal(Calc.band('Amitriptyline', 0.1), 'median');
  assert.equal(Calc.band('Amitriptyline', r.median), 'median');      // on the median counts as median
  assert.equal(Calc.band('Amitriptyline', 0.41), 'above');
  assert.equal(Calc.band('Amitriptyline', r.p90), 'above');
  assert.equal(Calc.band('Amitriptyline', 3), 'high');
  assert.equal(Calc.band('Amitriptyline', r.p975), 'high');
  assert.equal(Calc.band('Amitriptyline', 8.81), 'fatal');
  assert.equal(Calc.band('amitriptyline', 9.5), 'fatal');            // name is case-insensitive
  assert.equal(Calc.band('Nonesuch', 1), null);
  assert.equal(Calc.band('Amitriptyline', NaN), null);
});

test('back-calculating with a half-life', () => {
  const b = Calc.backCalculate(42, 30, 4);
  assert.equal(b.halves, 7.5);
  assert.ok(Math.abs(b.start - 42 * 2 ** 7.5) < 1e-9);
  assert.ok(Math.abs(b.start - 7602.8) < 0.1);             // the paracetamol case
  assert.equal(Calc.backCalculate(10, 0, 4).start, 10);    // no time passed, no change
  assert.equal(Calc.backCalculate(10, 5, 0), null);        // a half-life of zero cannot work
  assert.equal(Calc.backCalculate(10, -1, 4), null);
  assert.equal(Calc.backCalculate('x', 5, 4), null);
  // forwards and backwards must undo each other
  assert.ok(Math.abs(Calc.decay(Calc.backCalculate(5, 12, 3).start, 12, 3) - 5) < 1e-9);
});

test('ratios and how they are read', () => {
  assert.ok(Math.abs(Calc.ratio(28, 9.5) - 2.947) < 1e-3);
  assert.equal(Calc.ratio(1, 0), null);
  assert.equal(Calc.readCp(Calc.ratio(28, 9.5)), 'cp_high');
  assert.equal(Calc.readCp(1), 'cp_one');
  assert.equal(Calc.readCp(0.64), 'cp_low');               // THC redistributes the other way
  assert.equal(Calc.readLp(Calc.ratio(210, 9.5)), 'lp_high');
  assert.equal(Calc.readLp(4.9), 'lp_low');
  assert.equal(Calc.readLp(12), 'lp_mid');
  assert.equal(Calc.readLp(null), null);
});

test('units convert both ways and back again', () => {
  assert.equal(Calc.convert(0.009, 'mg/L', 'ng/mL'), 9);
  assert.ok(Math.abs(Calc.convert(9, 'ng/mL', 'mg/L') - 0.009) < 1e-15);
  assert.equal(Calc.convert(1, 'mg/L', 'ug/mL'), 1);       // the same thing
  assert.equal(Calc.convert(1.4, 'g/L', 'mg/L'), 1400);
  assert.equal(Calc.convert(1, 'mg/L', 'nonsense'), null);
  for (const u of Object.keys(Calc.units)) assert.ok(Math.abs(Calc.convert(Calc.convert(7, 'mg/L', u), u, 'mg/L') - 7) < 1e-9, u);
});

test('answers are judged within their tolerance', () => {
  assert.ok(Calc.near(2.9, 2.95, 0.2) && Calc.near(3.1, 2.95, 0.2));
  assert.ok(!Calc.near(3.3, 2.95, 0.2) && !Calc.near(null, 2.95, 0.2));
});

test('a case code is stable and depends on the answers', () => {
  assert.equal(Calc.code(3, ['1', '0']), Calc.code(3, ['1', '0']));
  assert.notEqual(Calc.code(3, ['1', '0']), Calc.code(3, ['1', '1']));
  assert.match(Calc.code(7, ['2']), /^7-\d{4}$/);
});

// ---------- the cases ----------

test('every case is complete and its answers are the right shape', () => {
  assert.ok(CASES.length >= 8);
  const ids = new Set();
  for (const c of CASES) {
    assert.ok(!ids.has(c.id), `duplicate id ${c.id}`);
    ids.add(c.id);
    for (const k of ['title', 'history', 'autopsy', 'pmi', 'lesson']) {
      assert.ok(c[k].nl && c[k].en, `${c.id} ${k}`);
      assert.notEqual(c[k].nl, c[k].en, `${c.id} ${k} is not translated`);
    }
    assert.ok(c.findings.length && c.steps.length && c.sources.length, c.id);
    for (const s of c.sources) assert.ok(s in SOURCES, `${c.id}: unknown source ${s}`);
    for (const s of c.steps) {
      if (s.kind === 'mc') {
        assert.ok(s.options.length >= 2 && s.answer >= 0 && s.answer < s.options.length, `${c.id} answer out of range`);
        assert.ok(s.why.nl && s.why.en);
      } else if (s.kind === 'band') {
        assert.ok(Calc.ref(s.analyte), `${c.id}: ${s.analyte} is not in the reference table`);
        assert.ok(Calc.band(s.analyte, s.value), `${c.id}: no band for ${s.analyte} ${s.value}`);
      } else if (s.kind === 'ratio') {
        assert.ok(Math.abs(Calc.ratio(s.num, s.den) - s.answer) <= s.tol, `${c.id}: ratio answer is wrong`);
      } else if (s.kind === 'calc') {
        assert.ok(s.tol > 0 && s.answer > 0, `${c.id}: calc answer`);
      } else assert.fail(`${c.id}: unknown kind ${s.kind}`);
      if (s.follow) assert.ok(s.follow.options.length >= 2 && s.follow.answer < s.follow.options.length, `${c.id} follow-up`);
    }
  }
});

test('every concentration in a case report that has a reference lands where the case says', () => {
  // the band question of a case must match the value in its own laboratory report
  for (const c of CASES) {
    for (const s of c.steps.filter((x) => x.kind === 'band')) {
      const f = c.findings.find((x) => x.analyte === s.analyte && x.matrix === 'fb');
      assert.ok(f, `${c.id}: ${s.analyte} is asked about but not in the report as femoral blood`);
      assert.equal(f.value, s.value, `${c.id}: ${s.analyte} differs between report and question`);
    }
    // a ratio question must use two concentrations that really are in the report
    for (const s of c.steps.filter((x) => x.kind === 'ratio')) {
      const has = (v) => c.findings.some((x) => x.value === v);
      assert.ok(has(s.num) && has(s.den), `${c.id}: ratio uses values that are not in the report`);
    }
  }
});

test('the paracetamol case really does give an impossible answer', () => {
  const c = CASES.find((x) => x.id === 7);
  const s = c.steps[0];
  assert.ok(s.answer > 1000, 'the point of the case is that the outcome is absurd');
});

// ---------- the same in every tool: keep these ----------

test('tables: separators, quotes and numbers', () => {
  assert.deepEqual(Kit.parseCsv('\uFEFFa;b\r\n"x;1";"say ""hi"""\r\n\r\n'), [['a', 'b'], ['x;1', 'say "hi"']]);
  assert.deepEqual(['12,4', '1.234,5', '1,234.5', '1.234.567', '-0.5', '1e-3', 'A1', '', '1,2,3'].map(Kit.number), [12.4, 1234.5, 1234.5, 1234567, -0.5, 0.001, null, null, null]);
  assert.ok(Kit.isNewer('1.10.0', '1.9.3') && !Kit.isNewer('1.0.0', '1.0.0') && !Kit.isNewer('0.9.9', '1.0.0'));
});

test('Dutch and English have the same texts, and every text that is used exists', () => {
  const gaps = (s) => [...JSON.stringify(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
  for (const T of [TEXT, KIT_TEXT]) {
    assert.deepEqual(Object.keys(T.nl).sort(), Object.keys(T.en).sort());
    for (const k of Object.keys(T.nl)) {
      assert.deepEqual(gaps(T.nl[k]), gaps(T.en[k]), k);
      assert.equal(Array.isArray(T.nl[k]) && T.nl[k].length, Array.isArray(T.en[k]) && T.en[k].length, k);
    }
  }
  const source = read('index.html') + read('app.js') + read('kit.js');
  for (const [, k] of source.matchAll(/(?:data-t="|\bt\(')(\w+)["']/g)) if (!k.endsWith('_')) assert.ok(k in TEXT.nl || k in KIT_TEXT.nl, k);
});

test('every text key built at run time exists in both languages', () => {
  for (const b of Calc.bands) for (const p of ['band_', 'bandWhy_']) for (const L of ['nl', 'en']) assert.ok(p + b in TEXT[L], p + b);
  for (const m of ['fb', 'hb', 'liver', 'ur', 'vh', 'am']) for (const L of ['nl', 'en']) assert.ok(`m_${m}` in TEXT[L], m);
  for (const k of ['cp_low', 'cp_one', 'cp_high', 'lp_low', 'lp_mid', 'lp_high']) for (const L of ['nl', 'en']) assert.ok(k in TEXT[L], k);
  for (let i = 1; i <= 6; i++) for (const L of ['nl', 'en']) assert.ok(`n${i}h` in TEXT[L] && `n${i}` in TEXT[L], i);
  // every matrix used in a case has a name
  for (const c of CASES) for (const f of c.findings) assert.ok(`m_${f.matrix}` in TEXT.nl, `${c.id}: ${f.matrix}`);
});

test('every source has a citation, a doi and a reason for being there', () => {
  for (const [k, s] of Object.entries(SOURCES)) {
    assert.ok(s.cite.length > 40, k);
    assert.match(s.doi, /^10\.\d{4,}\//, k);
    assert.ok(s.use.nl && s.use.en, k);
  }
});

test('every element that the code asks for is on the page', () => {
  const html = read('index.html');
  for (const [, id] of (read('app.js') + read('kit.js')).matchAll(/\$\('([\w-]+)'\)/g)) assert.ok(html.includes(`id="${id}"`), id);
  for (const p of ['cases', 'calc', 'ref', 'notes', 'sources']) assert.ok(html.includes(`id="pane-${p}"`) && html.includes(`data-pane="${p}"`), p);
});

test('the build is one file that loads nothing from elsewhere', () => {
  execFileSync(process.execPath, [`${__dirname}/build.js`]);
  const html = read(`dist/${TOOL.file}`);
  assert.match(html, /Content-Security-Policy" content="default-src 'none'/);
  assert.doesNotMatch(html, /<script[^>]+src=|<link[^>]+href="(?!data:)|@import/);
  assert.ok(html.includes('Launiainen'), 'the source of the table must travel with the program');
});
