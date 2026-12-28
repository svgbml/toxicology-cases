'use strict';
// The sums of this tool, kept apart from the screen so that test.js can check them.

const Calc = {
  // Looks a drug up in the reference table (data.js), case-insensitively.
  ref(drug) {
    const key = String(drug).trim().toLowerCase();
    return REF.find((r) => r.drug.toLowerCase() === key) || null;
  },

  // Where a femoral blood concentration falls in the reference distribution.
  // The four names are a reading aid of this tool, derived from the
  // percentiles in the table; they are not an official classification.
  //   median = at or below the median
  //   above  = above the median, up to the 90th percentile
  //   high   = above the 90th, up to the 97.5th percentile
  //   fatal  = above the 97.5th percentile
  band(drug, value) {
    const r = Calc.ref(drug);
    if (!r || typeof value !== 'number' || !isFinite(value)) return null;
    if (value <= r.median) return 'median';
    if (value <= r.p90) return 'above';
    if (value <= r.p975) return 'high';
    return 'fatal';
  },
  bands: ['median', 'above', 'high', 'fatal'],

  // First-order elimination backwards: C0 = Ct * 2^(t / tHalf).
  // Returns null when the inputs cannot give an answer.
  backCalculate(measured, hours, halfLife) {
    if (![measured, hours, halfLife].every((n) => typeof n === 'number' && isFinite(n))) return null;
    if (measured < 0 || hours < 0 || halfLife <= 0) return null;
    const halves = hours / halfLife;
    return { halves, start: measured * Math.pow(2, halves) };
  },

  // Forwards, for drawing the curve: C(t) = C0 * 0.5^(t / tHalf).
  decay(start, hours, halfLife) {
    if (![start, hours, halfLife].every((n) => typeof n === 'number' && isFinite(n)) || halfLife <= 0) return null;
    return start * Math.pow(0.5, hours / halfLife);
  },

  ratio(a, b) {
    if (![a, b].every((n) => typeof n === 'number' && isFinite(n)) || b <= 0 || a < 0) return null;
    return a / b;
  },

  // C/P: central (heart) over peripheral (femoral) blood. Around 1 means no
  // sign of redistribution between the two sites; clearly above 1 fits
  // redistribution towards the central blood.
  readCp(cp) {
    if (cp === null) return null;
    if (cp < 0.8) return 'cp_low';
    if (cp <= 1.2) return 'cp_one';
    return 'cp_high';
  },

  // L/P: liver over peripheral blood, with the bands of McIntyre 2014
  // (below 5 little or no redistribution, above 20-30 marked redistribution).
  readLp(lp) {
    if (lp === null) return null;
    if (lp < 5) return 'lp_low';
    if (lp <= 20) return 'lp_mid';
    return 'lp_high';
  },

  // Concentration units, all as a factor towards mg/L.
  units: { 'mg/L': 1, 'ug/mL': 1, 'ug/L': 1e-3, 'ng/mL': 1e-3, 'ng/L': 1e-6, 'g/L': 1e3, 'mg/kg': 1 },
  convert(value, from, to) {
    const [a, b] = [Calc.units[from], Calc.units[to]];
    if (typeof value !== 'number' || !isFinite(value) || !a || !b) return null;
    return (value * a) / b;
  },

  // Is a typed answer close enough to the expected one?
  near(given, expected, tol) {
    return typeof given === 'number' && isFinite(given) && Math.abs(given - expected) <= tol;
  },

  // Points: one per question, one per follow-up question.
  maxScore(kase) {
    return kase.steps.reduce((n, s) => n + 1 + (s.follow ? 1 : 0), 0);
  },

  // A short code so that a finished case can be found back, e.g. "3-0418".
  // Built from the case number and the answers given, so the same run of
  // answers always gives the same code.
  code(caseId, answers) {
    let h = 7;
    for (const a of answers) h = (h * 31 + String(a).split('').reduce((x, c) => (x * 33 + c.charCodeAt(0)) % 99991, 5)) % 99991;
    return `${caseId}-${String(h % 10000).padStart(4, '0')}`;
  },
};

globalThis.Calc = Calc;
if (typeof module !== 'undefined') module.exports = Calc;
