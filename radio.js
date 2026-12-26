/* radio.js — 신호 계산. 화면도 소리도 여기서 나온 같은 숫자를 쓴다(그래서 소리를 꺼도 정보가 같다) */
export const LOCK = 0.72, CMAX = 0.89, BIN = 10, BINS = 1001;
const lerpLen = { mel: [0.5, 0.64], tune: [0.46, 0.5], inst: [0.5, 0.52] };
/** 방송 내용을 시간표로 바꾼다. items = 받아 적는 단위, ev = 실제로 울리는 소리 하나하나 */
export function program(p, from = 0, to = p.a.length) {
  const ev = [], items = []; let t = 0.15;
  for (let i = from; i < to; i++) {
    const a = p.a[i], t0 = t;
    if (p.k === "code") { const d = a ? 0.62 : 0.2; ev.push({ i, t, d, l: 4 }); t += d; items.push({ i, t0, t1: t }); t += 0.26; }
    else if (p.k === "num") { for (let k = 0; k < a; k++) { ev.push({ i, t, d: 0.22, l: 3, k: k + 1 }); t += 0.3; } items.push({ i, t0, t1: t }); t += 0.62; }
    else if (p.k === "word") { for (const v of p.v[i]) { ev.push({ i, t, d: 0.2, l: 2 + ((v + i) % 3), v }); t += 0.25; } items.push({ i, t0, t1: t }); t += 0.5; }
    else { const [d, s] = lerpLen[p.k]; ev.push({ i, t, d, l: a }); t += s; items.push({ i, t0, t1: t0 + d }); }
  }
  return { ev, items, len: t };
}
/** 방송국을 전파에 올린다 */
export function station(s) {
  const f = [].concat(s.f), n = s.p.a.length, h = Math.ceil(n / 2);
  const segs = f.length > 1 ? [program(s.p, 0, h), program(s.p, h, n)] : [program(s.p)];
  const gap = f.length > 1 ? 3.4 : 1.1, cyc = segs.reduce((x, g) => x + g.len + gap, 0);
  return { str: 1, ...s, f, segs, gap, cyc, burst: f.length > 1, got: Array(n).fill(false), good: {}, near: 0 };
}
/** 시각 T에 이 방송이 어디서 무엇을 내보내는가 */
export function at(s, T) {
  let t = ((T % s.cyc) + s.cyc) % s.cyc, k = 0; while (t >= s.segs[k].len + s.gap) { t -= s.segs[k].len + s.gap; k++; }
  const seg = s.segs[k], on = !s.burst || t < seg.len + 0.2, ev = seg.ev.find((e) => t >= e.t && t < e.t + e.d) || null, item = seg.items.find((e) => t >= e.t0 && t < e.t1) || null;
  let f = s.f[k]; if (s.drift) f += s.drift[0] * Math.sin((T * 2 * Math.PI) / s.drift[1]);
  const x = ev ? (t - ev.t) / ev.d : 0, inst = s.p.inst || s.inst;
  const g = !ev ? 0 : inst === "bell" || inst === "glass" ? Math.exp(-2.2 * x) * Math.min(1, x * 20) : Math.min(1, x * 9, (1 - x) * 7);
  return { f, on, ev, item, g, wait: on ? 0 : cycLeft(s, k, t), next: s.burst ? s.f[(k + 1) % s.f.length] : f };
}
const cycLeft = (s, k, t) => s.segs[k].len + s.gap - t;
export const angDiff = (a, b) => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };
export const antGain = (s, R) => { if (s.dir == null || !R.use.ant) return 1; const c = Math.max(0, Math.cos((angDiff(s.dir, R.ant) * Math.PI) / 180)); return 0.1 + 0.9 * c * c; };
export const filtGain = (s, R) => (s.band == null || !R.use.filt || !R.filt || R.filt === s.band ? 1 : 0.12);
/** 다이얼, 안테나, 거르개, 증폭에 따라 방송마다 세기와 선명도를 낸다 */
export function receive(R, T) {
  const amp = R.amp ? 2.4 : 1, base = 0.35 * (R.use.filt && R.filt ? 0.8 : 1), hum = R.hum && (!R.filt || R.filt === 1) ? 0.95 : 0, boom = R.boom > 0 ? 1.6 : 0;
  const list = R.st.map((s) => { const a = at(s, T), d = a.f - R.dial, raw = (a.on ? 1 : 0) * s.str * amp * antGain(s, R) * filtGain(s, R); return { s, a, d, raw, sig: raw * Math.exp(-((d / s.w) ** 2)) }; });
  const all = list.reduce((x, o) => x + o.sig ** 2, 0), n2 = base ** 2 + hum ** 2 + boom ** 2;
  for (const o of list) o.c = o.sig ** 2 / (o.sig ** 2 + n2 + 0.85 * (all - o.sig ** 2));
  list.sort((p, q) => q.sig - p.sig);
  return { list, top: list[0], hum, boom, base };
}
/** 폭포 화면 한 줄: 눈금 0~100을 1001칸으로 */
export function row(R, rx, out) {
  const lo = rx.hum ? 0.16 : 0, bo = rx.boom ? 0.55 : 0;
  for (let i = 0; i < BINS; i++) { const r = Math.random(); out[i] = r * r * r * 0.42 + lo * (0.6 + 0.4 * Math.sin(i * 0.9)) + bo * Math.random(); }
  for (const { s, a, raw } of rx.list) {
    if (!a.on) continue; const lv = Math.min(1.1, raw) * (0.3 + 0.75 * (a.ev ? Math.max(0.55, a.g) : 0)), c = (a.f + (a.ev ? (a.ev.l - 3) * 0.13 : 0)) * BIN, w = 1.7 + s.w * 1.6;
    for (let i = Math.max(0, Math.floor(c - 9)); i <= Math.min(BINS - 1, c + 9); i++) out[i] += lv * Math.exp(-(((i - c) / w) ** 2));
  }
  return out;
}
/** 받아 적기: 또렷한 채로 한 단위를 4분의 3 넘게 들으면 테이프에 남는다. 새로 적힌 번호를 돌려준다 */
export function capture(o, dt) {
  const { s, a, c } = o, it = a.item; if (s.cur && (!it || s.cur.i !== it.i)) { const { i, t0, t1 } = s.cur; s.cur = null; const ok = s.sum >= (t1 - t0) * 0.72; s.sum = 0; if (it) { s.cur = it; s.sum = c >= LOCK ? dt : 0; } if (ok && !s.got[i]) { s.got[i] = true; return i; } return -1; }
  if (it) { if (!s.cur) { s.cur = it; s.sum = 0; } if (c >= LOCK) s.sum += dt; } return -1;
}
/** 무한 근무: n번째 의뢰를 만든다. rnd = 0~1 난수 */
export function endless(n, D, ai, rnd = Math.random) {
  const pick = (a) => a[Math.floor(rnd() * a.length)], shuf = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const type = pick(["mel", "code", "num", "inst", "word"]), conds = shuf(["ant", "filt", "drift", "bolt", "burst", "amp", "twin"]).slice(0, Math.min(3, 1 + Math.floor(n / 3)));
  const has = (c) => conds.includes(c), id = { mel: "light", code: "boat", num: pick(["post", "tide"]), inst: "galley", word: "orvel" }[type], use = [], q = { s: id, type };
  if (has("drift") && has("burst")) conds.splice(conds.indexOf("burst"), 1); if (has("ant") || has("twin")) use.push("ant"); if (has("filt")) use.push("filt"); if (has("amp")) use.push("amp"); if (has("bolt")) use.push("shield");
  const f = Math.round((14 + rnd() * 72) * 10) / 10, len = 4 + (n > 5 ? 1 : 0), dir = use.includes("ant") ? Math.floor(rnd() * 24) * 15 : null, s = { id, f, w: 0.75, dir, band: has("filt") ? 2 + Math.floor(rnd() * 2) : null };
  if (type === "mel") s.p = { k: "mel", a: Array.from({ length: len }, () => 1 + Math.floor(rnd() * 5)) };
  if (type === "num") s.p = { k: "num", a: Array.from({ length: 3 + (n > 5 ? 1 : 0) }, () => 1 + Math.floor(rnd() * 5)) };
  if (type === "code") { q.opt = shuf(Object.keys(D.CODE)).slice(0, 5); q.ans = pick(q.opt); s.p = { k: "code", a: D.CODE[q.ans].p }; }
  if (type === "inst") s.p = { k: "inst", inst: pick(Object.keys(D.INST)), a: shuf([1, 2, 3, 4, 5]) };
  if (type === "word") { const mine = ai && rnd() < 0.5 ? pick(ai) : null; s.ai = mine; s.p = { k: "word", a: mine ? mine.next : shuf(Object.keys(D.WORD)).slice(0, 3) }; q.opt = shuf([...new Set([...s.p.a, ...shuf(Object.keys(D.WORD))])].slice(0, 6)); }
  if (has("drift")) s.drift = [1.8, 26]; if (has("amp")) s.str = 0.42; if (has("burst")) s.f = [f, f + (f > 50 ? -6.5 : 6.5)];
  const st = [s]; if (has("twin")) st.push({ id: "clock", f: f + 0.5, w: 0.8, dir: (dir + 160) % 360, str: 1.1, p: { k: "tune", a: [5, 1, 5, 1, 5] } });
  const free = D.STN_IDS.filter((x) => !["light", "boat", "post", "tide", "galley", "orvel", "clock", "isle"].includes(x)), g = f + (f > 50 ? -14 : 14); st.push({ id: pick(free), f: g, w: 0.7, p: { k: "tune", a: [2, 3, 5, 1] } });
  const lo = Math.max(0, Math.floor(f / 5) * 5 - 5); q.seen = [`${lo}~${lo + 15}`, `${lo}-${lo + 15}`];
  return { use, conds, q: [q], s: st, hum: has("filt") ? 1 : 0, bolt: has("bolt") ? [8, 5] : null, start: Math.max(4, Math.min(96, f + (rnd() < 0.5 ? -1 : 1) * (13 + rnd() * 10))), dir };
}
