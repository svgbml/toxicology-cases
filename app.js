'use strict';
// The screen of the toxicology practice tool. kit.js supplies $, el, t, num,
// recall, remember and start(); calc.js does the sums; cases.js holds the cases.

let pane = recall('pane', 'cases');
let caseIdx = 0;          // which case is open
let stepIdx = 0;          // which question of that case
let given = null;         // the answer typed or picked for the open question
let checked = false;      // has the open question been checked?
let answers = [];         // the answers of this run, for the case code
let points = 0;           // points of this case
let done = recall('done', {}); // case id -> points, kept between visits

const txt = (o) => (o && typeof o === 'object' ? o[lang] ?? o.nl : o);
const kase = () => CASES[caseIdx];
const step = () => kase().steps[stepIdx];

// ---------------------------------------------------------------- panes
function showPane() {
  for (const b of document.querySelectorAll('.tab')) b.classList.toggle('on', b.dataset.pane === pane);
  for (const p of document.querySelectorAll('main .pane')) p.hidden = p.id !== `pane-${pane}`;
}

// ---------------------------------------------------------------- cases
function startCase(i) {
  caseIdx = i;
  stepIdx = 0;
  given = null;
  checked = false;
  answers = [];
  points = 0;
  for (const st of CASES[i].steps) if (st.follow) { delete st.follow.asked; delete st.follow.answered; }
  render();
}

function renderDossier() {
  const c = kase();
  $('casePick').value = String(caseIdx);
  $('caseTitle').textContent = `${t('caseOf', { n: c.id, total: CASES.length })} \u2014 ${txt(c.title)}`;
  $('caseHistory').textContent = txt(c.history);
  $('caseAutopsy').textContent = txt(c.autopsy);
  $('casePmi').textContent = txt(c.pmi);
  $('findingRows').replaceChildren(...c.findings.map((f) => {
    const value = f.positive ? t('detected')
      : f.below ? (f.value > 0 ? `< ${num(f.value, 4)} ${f.unit}` : t('belowLoq'))
        : `${num(f.value, 4)} ${f.unit}`;
    return el('tr', {},
      el('th', { scope: 'row' }, f.analyte, f.note ? el('span', { className: 'dim' }, ` \u2014 ${txt(f.note)}`) : ''),
      el('td', {}, t(`m_${f.matrix}`)),
      el('td', { className: 'n v' }, value));
  }));
  const got = Object.values(done).reduce((a, b) => a + b, 0);
  const max = CASES.reduce((a, c2) => a + Calc.maxScore(c2), 0);
  $('caseScore').textContent = Object.keys(done).length ? t('scoreAll', { got: num(got, 0), max: num(max, 0), n: Object.keys(done).length }) : '';
  showProgress($('caseScore'), CASES.filter((k) => k.id in done).map((k) => [k.title.nl, k.title.en, done[k.id], Calc.maxScore(k)]), true);
}

// Builds the options of a question. A band question gets its options and its
// explanation from the reference table, so the two can never drift apart.
function optionsOf(s) {
  if (s.kind === 'band') return Calc.bands.map((b) => t(`band_${b}`));
  if (s.kind === 'mc') return s.options.map(txt);
  if (s.follow) return s.follow.options.map(txt);
  return [];
}
function answerOf(s) {
  if (s.kind === 'band') return Calc.bands.indexOf(Calc.band(s.analyte, s.value));
  return s.answer;
}
function questionOf(s) {
  if (s.kind === 'band') {
    const r = Calc.ref(s.analyte);
    return t('bandQ', { drug: s.analyte, value: num(s.value, 4), n: num(r.n, 0) });
  }
  return txt(s.q);
}

function renderQuestion() {
  const c = kase(), s = step();
  const total = c.steps.length;
  $('quiz').hidden = false;
  $('caseEnd').hidden = true;
  $('qCount').textContent = t('question', { n: stepIdx + 1, total });
  $('qText').textContent = questionOf(s);
  $('qHint').hidden = !s.hint;
  if (s.hint) $('qHint').textContent = `${t('hint')}: ${txt(s.hint)}`;

  const body = $('qBody');
  if (s.kind === 'calc' || s.kind === 'ratio') {
    // a typed number; for a ratio the two concentrations are shown as a reminder
    const kids = [];
    if (s.kind === 'ratio') kids.push(el('p', { className: 'dim' }, `${txt(s.label)}: ${num(s.num, 4)} / ${num(s.den, 4)}`));
    const input = el('input', { type: 'number', step: 'any', id: 'qNum', value: given ?? '' });
    input.oninput = () => { given = Kit.number(input.value); };
    kids.push(el('label', { className: 'answer' }, el('span', {}, s.unit || ''), input));
    body.replaceChildren(...kids);
  } else {
    body.replaceChildren(...optionsOf(s).map((label, i) => {
      const id = `opt${i}`;
      const radio = el('input', { type: 'radio', name: 'opt', id, value: String(i), checked: given === i });
      radio.onchange = () => { given = i; };
      return el('label', { className: 'opt', htmlFor: id }, radio, el('span', {}, label));
    }));
  }
  $('qCheck').hidden = checked;
  $('qCheck').disabled = false;
  $('qNext').hidden = !checked;
  $('qFeedback').hidden = true;
}

// Why an answer is right, built from the case or from the reference table.
function explain(s, forFollow) {
  if (forFollow) return txt(s.follow.why);
  if (s.kind === 'band') {
    const r = Calc.ref(s.analyte), b = Calc.band(s.analyte, s.value);
    return `${t(`bandWhy_${b}`, {
      drug: s.analyte, value: num(s.value, 4), median: num(r.median, 4),
      p90: num(r.p90, 4), p975: num(r.p975, 4), fatal: num(r.fatal, 0),
    })} ${t('bandCare')}`;
  }
  return txt(s.why);
}

function checkAnswer() {
  const s = step();
  let ok = false, shown = '', right = '';
  if (s.kind === 'calc' || s.kind === 'ratio') {
    ok = Calc.near(given, s.answer, s.tol);
    shown = given === null || given === undefined ? '\u2014' : num(given, 4);
    right = num(s.answer, 4);
  } else {
    const a = answerOf(s);
    ok = given === a;
    shown = given === null ? '\u2014' : optionsOf(s)[given];
    right = optionsOf(s)[a];
  }
  if (ok) points++;
  answers.push(String(given));
  checked = true;
  renderQuestion();

  const box = $('qFeedback');
  box.hidden = false;
  box.className = ok ? 'good' : 'bad';
  const kids = [el('p', { className: 'mark' }, t(ok ? 'correct' : 'wrong'))];
  if (!ok) kids.push(el('p', {}, el('span', { className: 'dim' }, `${t('yourAnswer')}: `), shown),
    el('p', {}, el('span', { className: 'dim' }, `${t('rightAnswer')}: `), right));
  kids.push(el('p', {}, explain(s, false)));
  if (s.kind === 'band') kids.push(refBlock(s.analyte));
  box.replaceChildren(...kids);

  // a ratio or calc question with a follow-up: ask it in the same box
  if (s.follow) {
    const wrap = el('div', { className: 'follow' }, el('h4', {}, txt(s.follow.q)));
    s.follow.options.forEach((o, i) => {
      const id = `fol${i}`;
      const radio = el('input', { type: 'radio', name: 'fol', id, value: String(i) });
      radio.onchange = () => { given = i; $('qCheck').hidden = false; };
      wrap.append(el('label', { className: 'opt', htmlFor: id }, radio, el('span', {}, txt(o))));
    });
    box.append(wrap);
    given = null;
    checked = false;
    $('qCheck').hidden = true;   // appears once an option is picked
    $('qNext').hidden = true;
    step().follow.asked = true;
  }
}

function checkFollow() {
  const s = step(), f = s.follow;
  const ok = given === f.answer;
  if (ok) points++;
  answers.push(`f${given}`);
  const box = $('qFeedback');
  box.querySelector('.follow').replaceChildren(
    el('h4', {}, txt(f.q)),
    el('p', { className: `mark ${ok ? 'good' : 'bad'}` }, t(ok ? 'correct' : 'wrong')),
    ok ? '' : el('p', {}, el('span', { className: 'dim' }, `${t('rightAnswer')}: `), txt(f.options[f.answer])),
    el('p', {}, txt(f.why)));
  f.answered = true;
  checked = true;
  $('qCheck').hidden = true;
  $('qNext').hidden = false;
}

function refBlock(drug) {
  const r = Calc.ref(drug);
  if (!r) return '';
  const cells = [['n', num(r.n, 0)], ['mediaan', num(r.median, 4)], ['p90', num(r.p90, 4)],
    ['p95', num(r.p95, 4)], ['p97,5', num(r.p975, 4)], [t('refTher'), r.ther], [t('refFatal'), `${num(r.fatal, 0)}%`]];
  return el('div', { className: 'refbox' },
    el('h4', {}, t('refFor', { drug })),
    el('dl', {}, ...cells.flatMap(([k, v]) => [el('dt', {}, k), el('dd', {}, String(v))])));
}

function nextStep() {
  const c = kase();
  if (stepIdx + 1 < c.steps.length) {
    stepIdx++;
    given = null;
    checked = false;
    render();
    return;
  }
  done = { ...done, [c.id]: Math.max(done[c.id] || 0, points) };
  remember('done', done);
  $('quiz').hidden = true;
  $('caseEnd').hidden = false;
  $('endScore').textContent = t('score', { got: num(points, 0), max: num(Calc.maxScore(c), 0) });
  $('endCode').textContent = Calc.code(c.id, answers);
  $('endLesson').textContent = txt(c.lesson);
  $('endSources').replaceChildren(...c.sources.map((k) => el('li', {},
    SOURCES[k].cite, ' ', el('span', { className: 'dim' }, `doi:${SOURCES[k].doi}`))));
  $('endNext').hidden = caseIdx + 1 >= CASES.length;
  renderDossier();
}

// ---------------------------------------------------------------- calculators
function renderCalc() {
  const meas = Kit.number($('hMeas').value), hrs = Kit.number($('hTime').value), half = Kit.number($('hHalf').value);
  const back = Calc.backCalculate(meas, hrs, half);
  $('hOut').textContent = back ? num(back.start, back.start >= 100 ? 0 : 3) : '\u2014';
  $('hHalves').textContent = back ? `(${num(back.halves, 1)} ${t('halves')})` : '';
  drawCurve(back, meas, hrs, half);
  $('hWarn').replaceChildren(...TEXT[lang].halfWarnings.map((w) => el('li', {}, w)));

  const cp = Calc.ratio(Kit.number($('rHeart').value), Kit.number($('rFem').value));
  const lp = Calc.ratio(Kit.number($('rLiver').value), Kit.number($('rFem').value));
  $('rCp').textContent = cp === null ? '\u2014' : num(cp, 2);
  $('rCpWhy').textContent = cp === null ? '' : t(Calc.readCp(cp));
  $('rLp').textContent = lp === null ? '\u2014' : num(lp, 1);
  $('rLpWhy').textContent = lp === null ? '' : t(Calc.readLp(lp));

  const out = Calc.convert(Kit.number($('uVal').value), $('uFrom').value, $('uTo').value);
  $('uOut').textContent = out === null ? '\u2014' : `${num(out, 6)} ${$('uTo').value}`;
}

// A small picture of the decay, drawn backwards from the measured point.
function drawCurve(back, meas, hrs, half) {
  const box = $('hCurve');
  if (!back || back.start <= 0 || !isFinite(back.start)) return box.replaceChildren();
  const w = 560, h = 160, pad = 4;
  const span = Math.max(hrs, half * 3);
  const pts = [];
  for (let i = 0; i <= 80; i++) {
    const tt = (span * i) / 80;
    const y = Calc.decay(back.start, tt, half);
    pts.push([pad + (tt / span) * (w - 2 * pad), h - pad - (y / back.start) * (h - 2 * pad)]);
  }
  const path = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const mx = pad + (hrs / span) * (w - 2 * pad);
  const my = h - pad - (meas / back.start) * (h - 2 * pad);
  box.innerHTML = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${t('backCalc')}">
    <path d="${path}" fill="none" stroke="currentColor" stroke-width="2"/>
    <line x1="${mx.toFixed(1)}" y1="${pad}" x2="${mx.toFixed(1)}" y2="${h - pad}" stroke="currentColor" stroke-dasharray="3 3" opacity=".4"/>
    <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="4" fill="currentColor"/>
  </svg>`;
}

// ---------------------------------------------------------------- reference
function renderRef() {
  $('refTitle').textContent = t('tabRef');
  $('refIntro').textContent = SOURCES.launiainen2014.cite + ` doi:${SOURCES.launiainen2014.doi}`;
  $('refCare').textContent = txt(SOURCES.launiainen2014.use);
  $('thMedian').textContent = t('refMedian');
  $('thTher').textContent = t('refTher');
  $('thFatal').textContent = t('refFatal');
  $('thRel').textContent = t('refRel');
  const find = $('refFind').value.trim().toLowerCase();
  const rows = REF.filter((r) => !find || r.drug.toLowerCase().includes(find));
  $('refRows').replaceChildren(...rows.map((r) => el('tr', {},
    el('th', { scope: 'row' }, r.drug),
    ...[num(r.n, 0), r.loq, num(r.median, 4), num(r.p90, 4), num(r.p95, 4), num(r.p975, 4), r.ther, `${num(r.fatal, 0)}%`, num(r.rel, 2)]
      .map((v) => el('td', { className: 'n' }, String(v))))));
}

// ---------------------------------------------------------------- notes and sources
function renderNotes() {
  $('notes').replaceChildren(...[1, 2, 3, 4, 5, 6].flatMap((i) => [el('h3', {}, t(`n${i}h`)), el('p', {}, t(`n${i}`))]));
  $('sourceList').replaceChildren(...Object.values(SOURCES).map((s) => el('li', {},
    el('p', {}, s.cite),
    el('p', {}, el('a', { href: `https://doi.org/${s.doi}`, target: '_blank', rel: 'noreferrer' }, `doi:${s.doi}`),
      s.licence ? el('span', { className: 'dim' }, ` \u2014 ${t('licence')}: ${s.licence}`) : ''),
    el('p', { className: 'dim' }, `${t('usedFor')}: ${txt(s.use)}`))));
}

// ---------------------------------------------------------------- one render
function render() { // called at the start, after a change of language and after every answer
  showPane();
  $('casePick').replaceChildren(...CASES.map((c, i) => el('option', { value: String(i) }, `${c.id}. ${txt(c.title)}`)));
  $('uFrom').replaceChildren(...Object.keys(Calc.units).map((u) => el('option', { value: u, selected: u === ($('uFrom').value || 'mg/L') }, u)));
  $('uTo').replaceChildren(...Object.keys(Calc.units).map((u) => el('option', { value: u, selected: u === ($('uTo').value || 'ng/mL') }, u)));
  renderDossier();
  if ($('caseEnd').hidden) renderQuestion();
  renderCalc();
  renderRef();
  renderNotes();
}

// ---------------------------------------------------------------- wiring
for (const b of document.querySelectorAll('.tab')) b.onclick = () => { pane = b.dataset.pane; remember('pane', pane); showPane(); };
$('casePick').onchange = () => startCase(Number($('casePick').value));
$('qCheck').onclick = () => { if (step().follow && step().follow.asked && !step().follow.answered) checkFollow(); else checkAnswer(); };
$('qNext').onclick = nextStep;
$('endNext').onclick = () => startCase(Math.min(caseIdx + 1, CASES.length - 1));
$('endAgain').onclick = () => startCase(caseIdx);
for (const id of ['hMeas', 'hTime', 'hHalf', 'rHeart', 'rFem', 'rLiver', 'uVal']) $(id).oninput = renderCalc;
for (const id of ['uFrom', 'uTo']) $(id).onchange = renderCalc;
$('refFind').oninput = renderRef;
start();
