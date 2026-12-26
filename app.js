/* app.js — 화면 흐름, 다이얼·안테나 입력, 받아 적기, 정산, 야간 통역사 */
import { $, $$, S, DEMO, initCore, setupChrome, applyI18n, store, t, esc, toast, gemini, langName } from "./core.js";
import * as D from "./data.js";
import * as X from "./radio.js";
import * as A from "./art.js";
import * as U from "./sound.js";

initCore("nradio");
const l = (p) => (p ? p[S.lang === "ko" ? 0 : 1] : ""), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), TURN = 12, SPAN = () => (innerWidth < 600 ? 15 : 20);
const sv = store.get("save", { stars: [], best: [], dex: {}, end: 0, ai: [] }), save = () => store.set("save", sv);
let G = null, V = null, clockT = performance.now(), rowT = 0, prevRx = null;

/* ---------- 소리: 첫 탭 뒤에 켜진다 ---------- */
const buf = new Float32Array(X.BINS);
let AC = null, SN = null, OUT = null;
function audio() {
  if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); OUT = AC.createGain(); OUT.gain.value = 0; OUT.connect(AC.destination); SN = U.build(AC, OUT); vol(); } catch { AC = null; return; } }
  if (AC.state !== "running") AC.resume().catch(() => {});
}
const vol = () => OUT && OUT.gain.setTargetAtTime(S.sound && !document.hidden ? S.vol : 0, AC.currentTime, 0.06);
const fx = (name, a) => { window.__alog?.push({ t: performance.now() / 1000, fx: name, a }); if (SN && S.sound) U.fx(SN, name, AC.currentTime + 0.005, a); };
let touchLast = false; addEventListener("pointerdown", (e) => { touchLast = e.pointerType === "touch"; audio(); }, true); addEventListener("pointerup", audio, true); addEventListener("keydown", audio, true); document.addEventListener("visibilitychange", () => { vol(); clockT = performance.now(); });
/** 수신 상태 → 소리 상태값. 잡음은 최대 음량을 정해 두어 갑자기 커지지 않는다 */
function soundState(R, rx, dead) {
  const st = { noise: 0, tone: 1500, rain: 0.028, hum: 0, wf: 400, wg: 0, v: [null, null] }; if (!R || dead) return st;
  const c = rx.top.c; st.noise = Math.min(0.13, 0.022 + 0.062 * (1 - c) * (R.filt ? 0.75 : 1) + (rx.boom ? 0.05 : 0)); st.tone = [1500, 520, 1300, 2700][R.filt || 0]; st.hum = rx.hum ? 0.075 : 0;
  const near = rx.list.filter((o) => o.raw > 0.08 && Math.abs(o.d) < o.s.w * 3).sort((p, q) => Math.abs(p.d) - Math.abs(q.d))[0]; if (near) { const x = Math.abs(near.d) / near.s.w; st.wf = 160 + x * 620; st.wg = 0.02 * Math.min(1, near.raw) * Math.exp(-((x / 1.7) ** 2)) * (1 - Math.exp(-((x * 1.6) ** 2))); }
  rx.list.slice(0, 2).forEach((o, i) => { const { s, a } = o, inst = s.p.inst || s.inst, L = a.ev?.l || 3; if (o.sig > 0.05) st.v[i] = { inst, f: U.PITCH[L] * (inst === "voice" ? 0.5 : inst === "beep" ? 1.2 : 1) * (1 + o.d * 0.05), g: a.g * Math.min(1, o.sig) * (0.35 + 0.65 * o.c) * ({ bell: 0.24, glass: 0.24, flute: 0.2, string: 0.13, accordion: 0.13, beep: 0.09, voice: 0.2 })[inst], v: a.ev?.v }; });
  return st;
}

/* ---------- 라디오 하나를 화면에 잇는다 ---------- */
const mk = (stations, o) => ({ dial: 50, ant: 0, filt: 0, amp: false, use: [], hum: 0, boom: 0, turn: 0, st: stations.map((s) => { const p = s.p.k === "word" ? { ...s.p, v: s.p.a.map((w) => D.WORD[w].v) } : s.p; return X.station({ inst: D.STN[s.id].inst, ...s, p }); }), ...o, use: Object.fromEntries((o.use || []).map((u) => [u, true])) });
const fit = (cv) => { const r = cv.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1), w = Math.round(r.width * k), h = Math.round(r.height * k); if (w && h && (cv.width !== w || cv.height !== h)) { cv.width = w; cv.height = h; } return [cv.getContext("2d"), cv.width, cv.height, k]; };
function view(pre) { return { glass: $(pre ? "#hGlass" : "#glass"), band: $(pre ? "#hBand" : "#band"), dial: $(pre ? "#hDial" : "#dial") }; }
const VM = view(true), VP = view(false);
function tuneBy(R, d) { const o = R.dial; R.dial = clamp(R.dial + d, 0, 100); R.turn += ((R.dial - o) / TURN) * Math.PI * 2; if (Math.floor(o * 2) !== Math.floor(R.dial * 2)) fx("tick"); }
function dialInput(cv, getR, touch) {
  let a0 = null; const ang = (e) => { const r = cv.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2); };
  cv.addEventListener("pointerdown", (e) => { cv.setPointerCapture(e.pointerId); a0 = ang(e); touch?.(); e.preventDefault(); cv.focus({ preventScroll: true }); });
  cv.addEventListener("pointermove", (e) => { if (a0 == null || !getR()) return; const a = ang(e); let d = a - a0; if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; a0 = a; tuneBy(getR(), (d / (Math.PI * 2)) * TURN); });
  for (const n of ["pointerup", "pointercancel", "lostpointercapture"]) cv.addEventListener(n, () => (a0 = null));
  cv.addEventListener("wheel", (e) => { e.preventDefault(); touch?.(); if (getR()) tuneBy(getR(), clamp(e.deltaY / 100, -2, 2) * 0.25); }, { passive: false });
}
function bandInput(cv, getR, touch) { let x0 = null; cv.addEventListener("pointerdown", (e) => { cv.setPointerCapture(e.pointerId); x0 = e.clientX; touch?.(); }); cv.addEventListener("pointermove", (e) => { if (x0 == null || !getR()) return; tuneBy(getR(), ((x0 - e.clientX) / cv.clientWidth) * SPAN()); x0 = e.clientX; }); for (const n of ["pointerup", "pointercancel"]) cv.addEventListener(n, () => (x0 = null)); cv.addEventListener("wheel", (e) => { e.preventDefault(); touch?.(); if (getR()) tuneBy(getR(), clamp(e.deltaY / 100, -2, 2) * 0.25); }, { passive: false }); }
const playing = () => (G && G.phase === "play" ? G.R : null);
dialInput(VM.dial, () => H, () => (H.auto = false)); bandInput(VM.band, () => H, () => (H.auto = false)); dialInput(VP.dial, playing); bandInput(VP.band, playing);
const hold = {}; // 누르고 있는 조작
for (const [id, d] of [["#fineL", -1], ["#fineR", 1]]) { const b = $(id); b.addEventListener("pointerdown", (e) => { e.preventDefault(); b.setPointerCapture(e.pointerId); if (playing()) tuneBy(G.R, d * 0.1); hold.fine = { d, t: 0 }; }); for (const n of ["pointerup", "pointercancel", "lostpointercapture"]) b.addEventListener(n, () => (hold.fine = null)); b.addEventListener("click", (e) => { if (e.detail === 0 && playing()) tuneBy(G.R, d * 0.1); }); b.oncontextmenu = (e) => e.preventDefault(); }
{ const cv = $("#ant"); let on = false; const go = (e) => { if (!playing()) return; const r = cv.getBoundingClientRect(); G.R.ant = ((Math.atan2(e.clientX - r.left - r.width / 2, -(e.clientY - r.top - r.height / 2)) * 180) / Math.PI + 360) % 360; }; cv.addEventListener("pointerdown", (e) => { on = true; cv.setPointerCapture(e.pointerId); go(e); }); cv.addEventListener("pointermove", (e) => on && go(e)); for (const n of ["pointerup", "pointercancel"]) cv.addEventListener(n, () => (on = false)); }
const KEY = {}; addEventListener("blur", () => { for (const k in KEY) KEY[k] = 0; hold.fine = null; });
addEventListener("keyup", (e) => (KEY[e.code] = 0));
addEventListener("keydown", (e) => {
  if ($("#keyDlg").open || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; const k = e.code;
  if (!playing()) { if (document.activeElement === VM.dial && /^Arrow(Left|Right)$/.test(k)) { H.auto = false; tuneBy(H, k === "ArrowLeft" ? -0.4 : 0.4); e.preventDefault(); } return; }
  const R = G.R; if (/^Arrow(Left|Right)$/.test(k)) { e.preventDefault(); if (document.activeElement?.id === "ant") { R.ant = (R.ant + (k === "ArrowLeft" ? 350 : 10)) % 360; return; } if (!e.repeat) { KEY[k] = 0.001; tuneBy(R, k === "ArrowLeft" ? -0.1 : 0.1); } return; }
  if (e.repeat) return; if (k === "KeyA" || k === "KeyD") KEY[k] = 1; const fi = ["KeyZ", "KeyX", "KeyC", "KeyV"].indexOf(k); if (fi >= 0 && R.use.filt) setFilt(fi); if (k === "KeyE" && R.use.amp) setAmp(); if (k === "Space" && R.use.shield) { e.preventDefault(); shield(); }
  if (/^Digit[1-6]$/.test(k)) enter(+k.slice(5) - 1, true); if (k === "Backspace") back(); if (k === "Enter" && e.target.tagName !== "BUTTON") submit();
});
const setFilt = (i) => { G.R.filt = i; fx("key"); ctlUI(); }, setAmp = () => { G.R.amp = !G.R.amp; fx("key"); ctlUI(); };
function shield() { if (!playing() || G.T < G.shT) return; G.shT = G.T + 1.5; fx("shield"); }
$("#ampBtn").onclick = setAmp; $("#shBtn").addEventListener("pointerdown", (e) => { e.preventDefault(); shield(); }); $("#shBtn").onclick = (e) => e.detail === 0 && shield();
function ctlUI() { const R = G.R; $("#antW").hidden = !R.use.ant; $("#filtW").hidden = !R.use.filt; $("#ampBtn").hidden = !R.use.amp; $("#shBtn").hidden = !R.use.shield; $("#filtW").setAttribute("aria-label", t("filter")); $("#filtW").innerHTML = `<small>${t("filter")}</small>` + [0, 1, 2, 3].map((i) => `<button data-f="${i}" aria-pressed="${R.filt === i}">${t("f" + i)}</button>`).join(""); $$("#filtW button").forEach((b) => (b.onclick = () => setFilt(+b.dataset.f))); $("#ampBtn").textContent = t("amp"); $("#ampBtn").setAttribute("aria-pressed", R.amp); $("#shBtn").textContent = t("shield"); }

/* ---------- 밤 시작 ---------- */
function start(i, seed) { // i = 0~9, 또는 -1 무한 근무
  const N = i >= 0 ? D.NIGHTS[i] : (seed || X.endless(G?.n || 0, D, sv.ai)); const keep = i < 0 && G?.i === -1 && G.phase !== "over" ? G : null;
  G = { i, N, phase: "brief", T: 0, stage: 0, wrong: 0, spare: 0, shT: -9, boltT: N.bolt ? N.bolt[0] : 1e9, flash: 0, bat: 1, n: keep?.n || 0, left: keep ? keep.left : 150, bon: 0, R: mk(N.s, { dial: N.start, ant: N.ant ?? 0, use: N.use, hum: N.hum || 0 }), msg: null };
  prefill(G.R, 0); prevRx = null; V = VP; $("#menu").hidden = true; $("#play").hidden = false; $("#stat").hidden = false; document.body.classList.add("inplay"); $("#play").dataset.use = N.use.join(" "); scrollTo(0, 0); stage(0); ctlUI(); if (keep) { G.phase = "play"; sheet(null); } else brief(true);
}
/** 폭포 화면을 지난 6초로 채워 둔다 */
function prefill(R, T) { A.clearBand(); for (let i = A.ROWS; i > 0; i--) A.pushRow(X.row(R, X.receive(R, T - i * 0.08), buf)); }
const ORD = ["첫째", "둘째", "셋째", "넷째", "다섯째", "여섯째", "일곱째", "여덟째", "아홉째", "열째"], ord = (i) => (S.lang === "ko" ? ORD[i] : i + 1);
const goalOf = (q) => G.R.st.find((s) => s.id === q.s);
function stage(k) { G.stage = k; G.q = G.N.q[k]; G.tgt = goalOf(G.q); G.inp = G.q.pre ? [...G.q.pre] : []; G.bad = new Set(); G.stT = G.T; G.sel = null; const r = (G.q.seen || G.N.seen)[0].split("~").map(Number); G.zone = r; noteUI(); deskUI(); }
const ansOf = () => { const q = G.q, p = G.tgt.p; return q.type === "code" ? [q.ans] : q.type === "inst" ? [p.inst] : [...(q.pre || []), ...p.a]; };
const title = () => (G.i >= 0 ? `${t("nightN", { n: ord(G.i) })} · ${l(G.N.t)}` : t("endT"));
function noteText() { const N = G.N; if (N.note) return l(N.note); const R = N.use, w = []; const c = { ko: { mel: "네 음을", num: "종소리를 세어 번호를", code: "신호를 부호표에서 찾아", inst: "무슨 악기인지", word: "오르벨 말을 옮겨" }, en: { mel: "the notes", num: "the number of chimes", code: "the code", inst: "which instrument it is", word: "the Orvelian words" } }[S.lang][G.q.type]; return S.lang === "ko" ? `${l(D.STN[G.q.s].n)}, 눈금 ${G.q.seen[0]}. ${c} 적어 주세요.` : `${l(D.STN[G.q.s].n)}, ${G.q.seen[1]} on the dial. Write down ${c}.`; }
const askText = () => (G.q.ask ? l(G.q.ask) : noteText());
function brief(first) { const N = G.N; G.phase = "brief"; sheet(`<div class="card note"><p class="from">${G.i >= 0 ? t("from", { n: l(N.from) }) : t("endT")}</p><h2>${esc(title())}</h2><p class="body">${G.i >= 0 ? l(N.note) : t("endD")}</p>${N.tip ? `<div class="tip"><b>${t("newTool")}</b><p>${l(N.tip)}</p></div>` : ""}<div class="row"><button data-a="menu">${t("menu")}</button><button class="primary" data-a="go">${t(first ? "go" : "back")}</button></div>${matchMedia("(hover:hover)").matches ? `<p class="keys">${t("keys")}</p>` : ""}</div>`, { menu, go: () => { G.phase = "play"; clockT = performance.now(); sheet(null); fx("key"); if (!touchLast) VP.dial.focus({ preventScroll: true }); } }); }
function noteUI() { $("#note").innerHTML = `<p>${G.i >= 0 ? l(G.N.note) : l(D.STN[G.q.s].d)}</p><button>${t("read")}</button>`; $("#note button").onclick = () => G.phase === "play" && brief(false); }

/* ---------- 받아 적은 테이프와 답 칸 ---------- */
const bars = (n) => `<svg viewBox="0 0 24 40" class="lv l${n}"><rect x="3" y="${37 - n * 7}" width="18" height="${n * 7}" rx="3"/></svg>`, pulse = (a) => `<i class="${a ? "lg" : "sh"}"></i>`, dots = (n) => `<span class="dots">${"<i></i>".repeat(n)}</span>`;
const waveSvg = (inst) => { let d = ""; for (let x = 0; x <= 120; x += 1) d += `${x ? "L" : "M"}${x} ${(20 - U.shape(inst, x / 48) * 14).toFixed(1)}`; return `<svg viewBox="0 0 120 40" class="wv"><path d="${d}"/></svg>`; };
function cell(p, i) { const a = p.a[i]; return p.k === "code" ? pulse(a) : p.k === "num" ? dots(a) : p.k === "word" ? `<b>${l(D.WORD[a].w)}</b>` : p.k === "inst" ? waveSvg(p.inst) : bars(a); }
function deskUI() { tapeUI(); padUI(); $("#ask").textContent = askText(); }
function tapeUI() { const s = G.tgt, any = s.got.some(Boolean); $("#tape").className = s.p.k + (any ? "" : " none"); $("#tape").innerHTML = s.got.map((g, i) => (s.p.k === "inst" && i > 2 ? "" : `<span class="cell ${g ? "on" : ""}">${g ? cell(s.p, i) : ""}</span>`)).join("") + (any ? "" : `<em>${t("tapeE")}</em>`); }
function padUI() {
  const q = G.q, p = $("#pad"), n = ansOf().length; let h = ""; const slots = (f) => `<div class="slots">${Array.from({ length: n }, (_, i) => `<span class="${G.inp[i] != null ? "on" : ""} ${q.pre && i < q.pre.length ? "pre" : ""} ${i === G.inp.findIndex((x) => x == null) || (i === G.inp.length && !G.inp.includes(null)) ? "cur" : ""}">${G.inp[i] != null ? f(G.inp[i]) : ""}</span>`).join("")}</div>`;
  if (q.type === "mel") h = slots(bars) + `<div class="keys5">${[1, 2, 3, 4, 5].map((k, i) => `<button data-k="${i}" aria-label="${k}">${bars(k)}</button>`).join("")}</div>`;
  if (q.type === "num") h = slots((x) => x) + `<div class="keys6">${[1, 2, 3, 4, 5, 6].map((k, i) => `<button data-k="${i}">${k}</button>`).join("")}</div>`;
  if (q.type === "code") h = `<div class="book">${q.opt.map((o, i) => `<button data-k="${i}" aria-pressed="${G.sel === o}" ${G.bad.has(o) ? "disabled" : ""}><span class="pl">${D.CODE[o].p.map(pulse).join("")}</span>${l(D.CODE[o].m)}</button>`).join("")}</div>`;
  if (q.type === "inst") h = `<div class="insts">${Object.keys(D.INST).map((o, i) => `<button data-k="${i}" aria-pressed="${G.sel === o}" ${G.bad.has(o) ? "disabled" : ""}>${waveSvg(o)}${l(D.INST[o])}</button>`).join("")}</div>`;
  if (q.type === "word") h = `<p class="dict"><b>${t("dict")}</b>${[...new Set([...q.opt, ...G.tgt.p.a])].filter((w) => w !== q.hide).sort((a, b) => l(D.WORD[a].w).localeCompare(l(D.WORD[b].w))).map((w) => `<span>${l(D.WORD[w].w)} <i>${l(D.WORD[w].m)}</i></span>`).join("")}</p>` + slots((x) => l(D.WORD[x].m)) + `<div class="tiles">${q.opt.map((w, i) => `<button data-k="${i}">${l(D.WORD[w].m)}</button>`).join("")}</div>`;
  const pick = q.type === "code" || q.type === "inst"; p.innerHTML = h + `<div class="row">${pick ? "" : `<button id="bkBtn">${t("bksp")}</button>`}<button id="okBtn" class="primary">${t("submit")}</button></div>`;
  $$("#pad [data-k]").forEach((b) => (b.onclick = () => enter(+b.dataset.k))); if (!pick) $("#bkBtn").onclick = back; $("#okBtn").onclick = submit; readyUI();
}
const full = () => (["code", "inst"].includes(G.q.type) ? G.sel != null : G.inp.length === ansOf().length && !G.inp.includes(null));
const readyUI = () => $("#okBtn").classList.toggle("dim", !full());
function enter(k) { if (!playing()) return; const q = G.q; if (q.type === "code" || q.type === "inst") { const o = q.type === "code" ? q.opt[k] : Object.keys(D.INST)[k]; if (!o || G.bad.has(o)) return; G.sel = o; fx("key"); return padUI(); }
  const v = q.type === "word" ? q.opt[k] : k + 1; if (v == null || (q.type === "mel" && v > 5)) return; const h = G.inp.indexOf(null), i = h >= 0 ? h : G.inp.length; if (i >= ansOf().length) return; G.inp[i] = v; q.type === "mel" ? fx("note", v) : fx("key"); padUI(); }
function back() { if (!playing() || !G.inp.length) return; const lo = G.q.pre?.length || 0; let i = G.inp.length - 1; while (i >= lo && G.inp[i] == null) i--; if (i < lo) return; G.inp = G.inp.slice(0, i); fx("key"); padUI(); }
function submit() {
  if (!playing()) return; const q = G.q, pick = q.type === "code" || q.type === "inst"; if (!full()) return say(t(pick ? "pickOne" : "fill"), 1.6); const a = ansOf();
  if (pick ? G.sel === a[0] : a.every((x, i) => x === G.inp[i])) return solved();
  G.wrong++; fx("no"); if (G.i < 0) { G.left -= 12; toast(t("minus", { n: 12 })); } if (pick) { G.bad.add(G.sel); G.sel = null; say(t("wrong"), 2.4); } else { G.inp = G.inp.map((x, i) => (x === a[i] ? x : null)); while (G.inp.length && G.inp.at(-1) === null) G.inp.pop(); say(t("wrong") + " · " + t("wrongKeep"), 2.6); } padUI();
}
const say = (m, s) => (G.msg = { m, until: G.T + s });
function solved() { G.phase = "solved"; G.solT = 0; fx("ok"); G.tgt.got.fill(true); tapeUI(); logStn(G.tgt); if (G.i < 0) { const b = Math.max(18, 46 - G.n * 2); G.left = Math.min(180, G.left + b); G.n++; toast(t("plus", { n: b })); } }
function logStn(s) { if (sv.dex[s.id] || s.ai) return; sv.dex[s.id] = 1; save(); fx("found"); toast(t("newStn", { n: l(D.STN[s.id].n) }), 3000); }

/* ---------- 매 프레임 ---------- */
function step(dt) {
  const R = G.R; G.T += dt; if (G.i < 0) { G.left -= dt; if (G.left <= 0) return over(); }
  if (hold.fine) { hold.fine.t += dt; if (hold.fine.t > 0.3) tuneBy(R, hold.fine.d * 1.3 * dt); }
  for (const [k, d] of [["ArrowLeft", -1], ["ArrowRight", 1]]) if (KEY[k]) { KEY[k] += dt; if (KEY[k] > 0.18) tuneBy(R, d * dt * (KEY.ShiftLeft || KEY.ShiftRight ? 0.8 : Math.min(9, 1 + KEY[k] * 5))); }
  if (R.use.ant) for (const [k, d] of [["KeyA", -1], ["KeyD", 1]]) if (KEY[k]) R.ant = (R.ant + d * 100 * dt + 360) % 360;
  if (G.N.bat || (G.i < 0 && R.use.amp)) { if (G.dark > 0) { G.dark -= dt; if (G.dark <= 0) { G.bat = 1; G.spare++; if (G.i < 0) G.left -= 12; } } else { G.bat -= dt * (1 / 240 + (R.amp ? 1 / 42 : 0)); if (G.bat <= 0) { G.bat = 0; G.dark = 3; R.amp = false; ctlUI(); say(t("mDark"), 3); } } }
  // 번개: 번쩍인 뒤 1.6초 뒤에 잡음이 온다
  R.boom = Math.max(0, R.boom - dt); G.flash = Math.max(0, G.flash - dt * 1.4); if (G.T > G.boltT - 1.6 && !G.warn) { G.warn = true; G.flash = 1; fx("key"); }
  if (G.T > G.boltT) { G.warn = false; G.boltT = G.T + G.N.bolt[0] + Math.random() * G.N.bolt[1]; fx("thunder"); if (G.T < G.shT) { say(t("mSafe"), 1.6); fx("got"); } else { R.boom = 1.1; const g = G.tgt.got.map((x, i) => (x ? i : -1)).filter((i) => i >= 0).slice(-2); if (g.length && !G.tgt.got.every(Boolean)) { g.forEach((i) => (G.tgt.got[i] = false)); tapeUI(); say(t("mLost"), 2.2); } } }
  const rx = X.receive(R, G.T), dead = G.dark > 0 || G.T < G.shT; if (dead) for (const o of rx.list) { o.c = 0; o.sig = 0; }
  for (const o of rx.list) { const i = X.capture(o, dt); if (i >= 0 && o.s === G.tgt) { tapeUI(); fx(G.tgt.got.every(Boolean) ? "lock" : "got"); } if (o.c >= X.LOCK) { o.s.near += dt; if (o.s.near > 3 && o.s !== G.tgt) logStn(o.s); } }
  return rx;
}
function status(rx) {
  if (G.phase === "solved") return [t("mSolved"), "ok"]; if (G.dark > 0) return [t("mDark"), "bad"]; if (G.warn && G.T >= G.shT) return [t("mBolt"), "warn"]; if (G.msg && G.T < G.msg.until) return [G.msg.m, ""]; const R = G.R, o = rx.list.find((q) => q.s === G.tgt), top = rx.top, d = Math.abs(o.d);
  if (G.tgt.got.every(Boolean)) return [t("mAll"), "ok"]; if (o.c >= X.LOCK) return [t("mLock"), "ok"]; if (!o.a.on && G.tgt.heard) return [t("mGone", { f: Math.round(o.a.next) }), ""]; if (top.s !== G.tgt && top.c >= X.LOCK && !G.N.q.slice(0, G.stage).some((q) => q.s === top.s.id)) return [t("mOther", { n: l(D.STN[top.s.id].n) }), ""];
  if (d > 6) return [t("mFind", { r: l(G.q.seen || G.N.seen) }), ""]; if (d < 3) { if (X.antGain(G.tgt, R) < 0.6) return [t(top.s !== G.tgt && top.sig > 0.4 ? "mTwin" : "mAnt"), ""]; if (rx.hum) return [t("mFilt"), ""]; if (X.filtGain(G.tgt, R) < 1) return [t("mFilt2"), ""]; } if (d < G.tgt.w * 0.66 && G.tgt.str < 0.6 && !R.amp) return [t("mAmp"), ""]; return [t(d < 1 ? "mNear" : "mTune"), ""];
}
const SCR = "·:∴~≈░▒-=+*"; let scT = 0, scSeed = 1;
const scramble = (s, c) => [...s].map((ch, i) => { const h = Math.abs(Math.sin(i * 91.7 + scSeed * 13.1)); return ch === " " || h < (c - 0.25) * 2.1 ? ch : SCR[Math.floor(h * 997) % SCR.length]; }).join("");
function caption(o, T) { const s = o.s; if (s.p.k === "word") { const w = s.p.a.map((x) => l(D.WORD[x].w)); return o.a.on ? w.map((x, i) => (o.a.item?.i === i ? `【${x}】` : x)).join("  ") : "…"; } const c = D.STN[s.id].cap; return l(c[Math.floor(T / 7) % c.length]); }
const set = (el, v) => { if (el.textContent !== v) el.textContent = v; };
function draw(R, rx, T, o) {
  const top = rx.top, live = top.sig > 0.12 && !o.dead, k = live ? clamp(top.c / X.CMAX, 0, 1) : 0, lk = top.c >= X.LOCK && live; { const [c, w, h] = fit(V.glass); A.glass(c, w, h, { id: o.id || (live ? top.s.ai ? "gen" : top.s.id : null), k: o.k ?? k, g: top.a.g, l: top.a.ev?.l, t: T, inst: top.s.p.inst || top.s.inst, boom: rx.boom, flash: o.flash || 0 }); if (o.dead) { c.fillStyle = "rgba(7,11,24,.72)"; c.fillRect(0, 0, w, h); } }
  const [b, w, h, q] = fit(V.band); A.band(b, w, h, { dial: R.dial, span: SPAN(), pins: o.pins, hint: o.hint, lock: lk, F: q }); { const [c, s] = fit(V.dial); A.knob(c, s, R.turn, lk); } V.dial.setAttribute("aria-valuenow", R.dial.toFixed(1)); return { k, lk, top, live };
}
let H = null; // 첫 화면의 작은 라디오: 가만두면 혼자 돌고, 만지면 직접 돌릴 수 있다
const heroInit = () => { H = mk(["light", "cats", "isle", "galley", "whale"].map((id, i) => ({ id, f: 12 + i * 19, w: 1.1, p: { k: "tune", a: [D.LULL_A, [4, 3, 4, 5, 1], D.LULL_B, [1, 3, 5, 4], [1, 2, 1, 3]][i] } })), { dial: 5 }); H.T = 0; H.auto = true; H.k = 0; H.w = 0; };
function frame() {
  requestAnimationFrame(frame); const now = performance.now(), dt = Math.min(0.1, (now - clockT) / 1000); clockT = now; if (dt <= 0) return; rowT += dt; scT += dt; if (scT > 0.12) { scT = 0; scSeed = Math.random() * 100; }
  if (endA) return endFrame(dt); if (G && !$("#play").hidden) {
    const R = G.R; let rx; if (G.phase === "play") rx = step(dt); if (!G) return; if (G.phase === "over") return; if (!rx) { rx = prevRx || X.receive(R, G.T); if (G.phase === "solved") { G.solT += dt; G.T += dt; rx = X.receive(R, G.T); if (G.solT > (G.i < 0 ? 1.5 : 2.2)) return after(); } } prevRx = rx; const dead = G.dark > 0 || G.T < G.shT; const tg = rx.list.find((o) => o.s === G.tgt); if (Math.abs(tg.d) < 5 && tg.raw > 0.3) G.tgt.heard = true;
    if (rowT > 0.08 && G.phase !== "brief") { rowT = 0; A.pushRow(X.row(R, dead ? { ...rx, list: [], hum: 0 } : rx, buf)); }
    const late = G.T - G.stT > 45 && !G.tgt.got.some(Boolean), hint = late ? [Math.min(...G.tgt.f) - 1.5 - (G.tgt.drift?.[0] || 0), Math.max(...G.tgt.f) + 1.5 + (G.tgt.drift?.[0] || 0)] : G.zone, sol = G.phase === "solved";
    const v = draw(R, rx, G.T, { dead: dead && !sol, hint, flash: G.flash, pins: R.st.filter((s) => s.near > 3 && !s.drift).flatMap((s) => s.f.map((f) => ({ f }))), id: sol ? G.tgt.id : null, k: sol ? 1 : undefined }); if (R.use.ant) { const [c, s] = fit($("#ant")); A.antenna(c, s, R.ant, [t("N"), t("E"), t("S"), t("W")]); $("#ant").setAttribute("aria-valuenow", Math.round(R.ant)); }
    const pc = Math.round(v.k * 100), m = $("#meter"); m.style.setProperty("--k", v.k); m.classList.toggle("on", v.lk); set($("#meter b"), pc + "%"); m.setAttribute("aria-label", `${t("clar")} ${pc}%`); set($("#cap"), v.live && !dead ? scramble(caption(v.top, G.T), v.lk ? 9 : v.k) : ""); const [s, cl] = status(rx), me = $("#msg"); set(me, s); if (me.className !== cl) me.className = cl;
    set($("#pName"), G.i >= 0 ? `${G.i + 1}. ${l(G.N.t)}` : `${t("endT")} · ${G.n}`); set($("#pNowL"), t(G.i >= 0 ? "now" : "left")); set($("#pNow"), G.i >= 0 ? hm(G.T) : t("sec", { n: Math.ceil(G.left) })); $("#pGoalW").hidden = G.i < 0; set($("#pGoal"), "3:00"); $("#batW").hidden = !(G.N.bat || (G.i < 0 && R.use.amp)); set($("#bat"), Math.ceil(G.bat * 100) + "%"); $("#pNow").className = (G.i >= 0 ? G.T > G.N.par : G.left < 20) ? "late" : ""; $("#shBtn").classList.toggle("hot", !!G.warn && G.T >= G.shT); $("#shBtn").classList.toggle("up", G.T < G.shT);
    snd(soundState(R, rx, G.phase === "brief" || dead));
  } else if (!$("#menu").hidden && H) {
    H.T += dt; if (H.auto) { H.w -= dt; if (H.w <= 0) { const tf = H.st[H.k].f[0], d = tf - H.dial; if (Math.abs(d) < 0.12) { H.k = (H.k + 1) % 5; H.w = 3.2; } else H.dial += clamp(d * 1.5, -14, 14) * dt + Math.sign(d) * 0.05 * dt, (H.turn = (H.dial / TURN) * Math.PI * 2); } }
    const r = VM.glass.getBoundingClientRect(); if (r.bottom < 0) return snd(soundState(null)); const rx = X.receive(H, H.T); if (rowT > 0.08) { rowT = 0; A.pushRow(X.row(H, rx, buf)); } V = VM; const v = draw(H, rx, H.T, {}); set($("#hName"), v.lk ? l(D.STN[v.top.s.id].n) : t("heroTry")); snd(soundState(H.auto ? null : H, rx));
  }
}
function snd(st) { window.__alog?.push({ t: performance.now() / 1000, st }); if (SN && AC.state === "running") U.apply(SN, st, AC.currentTime); }
const hm = (T) => { const m = Math.min(359, Math.floor((T / G.N.par) * 180)); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`; };

/* ---------- 정산과 결말 ---------- */
function after() {
  if (G.i < 0) return start(-1); if (G.stage + 1 < G.N.q.length) { G.phase = "play"; return stage(G.stage + 1); }
  const i = G.i, r = [true, !G.wrong && !G.spare, G.T <= G.N.par], n = r.filter(Boolean).length, first = !sv.stars[i]; sv.stars[i] = Math.max(sv.stars[i] || 0, n); sv.best[i] = Math.min(sv.best[i] || 1e9, G.T); save(); G.phase = "done"; G.res = { n, T: G.T, wrong: G.wrong, spare: G.spare }; snd(soundState(null));
  const hid = G.N.s.find((s) => (G.N.hid ? s.id === G.N.hid : !G.N.q.some((q) => q.s === s.id))), got = sv.dex[hid.id], word = G.N.q.some((q) => q.type === "word");
  sheet(`<div class="card res"><canvas id="resCv" width="640" height="250"></canvas><h2>${t("doneT", { n: ord(i) })}</h2><div class="stars" aria-label="${n}/3">${r.map((x) => `<span class="${x ? "on" : ""}">★</span>`).join("")}</div><ul>${["s1", G.N.bat ? "s2b" : "s2", "s3"].map((k, j) => `<li class="${r[j] ? "on" : ""}">${t(k)}</li>`).join("")}</ul><blockquote>${l(D.LETTER[i])}</blockquote><p class="hid">${got ? t("hidGot", { n: l(D.STN[hid.id].n) }) : t("hidNo")}</p><div class="row"><button data-a="menu">${t("menu")}</button><button data-a="re">${t("retry")}</button>${word ? `<button data-a="ai">${t("aiAsk")}</button>` : ""}<button class="primary" data-a="next">${i === 9 ? t("letEnd") : t("next")}</button></div></div>`, { menu, re: () => start(i), next: () => (i === 9 ? ending() : start(i + 1)), ai: () => aiSheet(G.N.s.find((s) => s.p.k === "word").p.a) }); A.thumb($("#resCv"), G.tgt.id, 2.2, 1);
}
function over() { G.phase = "over"; const best = G.n > sv.end; sv.end = Math.max(sv.end, G.n); save(); snd(soundState(null)); fx("lock"); const n = G.n; sheet(`<div class="card res"><canvas id="resCv" width="640" height="250"></canvas><h2>${t("overT")}</h2><p class="big">${t("overD", { n })}</p><p class="hid">${best && n ? t("overBest") : t("endBest", { n: sv.end })}</p><div class="row"><button data-a="menu">${t("menu")}</button><button class="primary" data-a="re">${t("retry")}</button></div></div>`, { menu, re: () => { G = null; start(-1); } }); A.ending($("#resCv").getContext("2d"), 640, 250, 3, 0.8); return null; }
let endA = null;
function ending() { sheet(`<div class="card end"><canvas id="endCv"></canvas><h2>${t("endingT")}</h2><p>${t("endingD")}</p><ol class="letter">${D.LETTER.map((x) => `<li>${l(x)}</li>`).join("")}</ol><div class="row"><button class="primary" data-a="menu">${t("menu")}</button></div></div>`, { menu }); endA = { t: 0, n: 0 }; }
function endFrame(dt) { const cv = $("#endCv"); if (!cv) return (endA = null); endA.t += dt; const [c, w, h] = fit(cv); A.ending(c, w, h, endA.t, Math.min(1, endA.t / 9)); const s = [...D.LULL_A, ...D.LULL_B]; if (endA.n < 16 && endA.t > 0.8 + endA.n * 0.62) { fx("note", s[endA.n % 8]); endA.n++; } snd(soundState(null)); }
function sheet(html, acts = {}) { const o = $("#sheet"); endA = null; o.hidden = !html; o.innerHTML = html || ""; if (!html) return; o.scrollTop = 0; $$("[data-a]", o).forEach((b) => (b.onclick = () => acts[b.dataset.a]())); $(".primary", o)?.focus({ preventScroll: true }); }

/* ---------- 야간 통역사(Gemini) ---------- */
const SCHEMA = { type: "OBJECT", required: ["translation", "mood", "story", "next", "nextText"], properties: { translation: { type: "STRING" }, mood: { type: "STRING" }, story: { type: "STRING" }, next: { type: "ARRAY", minItems: 3, maxItems: 3, items: { type: "STRING", enum: Object.keys(D.WORD) } }, nextText: { type: "STRING" } } };
const usable = () => (S.key && !DEMO);
async function interpret(words) {
  if (!usable()) return { ...D.EXAMPLE[S.lang], ex: true, src: ["miruka", "sorel", "tuli"] };
  const dict = Object.entries(D.WORD).map(([k, w]) => `${k} = ${l(w.m)}`).join(", "), last = sv.ai.at(-1);
  const r = await gemini(`You are the night interpreter at a small seaside listening post in a cozy, all-ages radio game. Orvelian is an invented language. Dictionary: ${dict}. The broadcast heard tonight, word by word: ${words.join(" ")}.${last ? ` Earlier story: ${last.story}` : ""} Answer in ${langName()}. translation: one natural sentence using every word of the broadcast. mood: the speaker's tone, under 20 characters if Korean or 8 words if English. story: continue the story of the small boat Pebble (cook, cat, letter writer) and the Orvel fishers in 3 short warm sentences, no danger or real places. next: exactly three dictionary keys for the following broadcast. nextText: its natural translation.`, SCHEMA);
  if (!r || typeof r.translation !== "string" || typeof r.story !== "string" || !Array.isArray(r.next) || r.next.length !== 3 || new Set(r.next).size !== 3 || r.next.some((w) => !Object.hasOwn(D.WORD, w))) throw new Error(t("aiBad")); return { ...r, src: words };
}
const aiHtml = (r) => `<div class="tr">${r.ex ? `<p class="ex"><b>${t("ex")}</b> ${t("exTag")}</p>` : ""}<p class="src">${r.src.map((w) => l(D.WORD[w].w)).join(" ")}</p><p class="big">${esc(r.translation)}</p><p class="mood">${t("aiMood")}: ${esc(r.mood)}</p><p>${esc(r.story)}</p><p class="nx"><b>${t("aiNext")}</b> ${r.next.map((w) => l(D.WORD[w].w)).join(" ")}<br>${esc(r.nextText)}</p><small>${t("aiAdded")}</small></div>`;
async function runAi(el, btn, words) { btn.disabled = true; el.innerHTML = `<p class="busy">${t("aiBusy")}</p>`; try { const r = await interpret(words); if (!sv.ai.some((x) => x.next.join() === r.next.join())) { sv.ai = [...sv.ai, { next: r.next, story: r.story }].slice(-12); save(); } el.innerHTML = aiHtml(r); } catch (e) { el.innerHTML = `<p class="busy">${t("fail")}: ${esc(e.message)}</p>`; } btn.disabled = false; }
function aiSheet(words) { sheet(`<div class="card"><h2>${t("aiT")}</h2><div id="aiS"></div><div class="row"><button data-a="menu">${t("menu")}</button><button class="primary" data-a="next">${t("next")}</button></div></div>`, { menu, next: () => (G.i >= 9 ? ending() : start(G.i + 1)) }); runAi($("#aiS"), $("#sheet .primary"), words); }

/* ---------- 첫 화면 ---------- */
function menu() {
  G = null; prevRx = null; sheet(null); $("#play").hidden = true; $("#menu").hidden = false; $("#stat").hidden = true; document.body.classList.remove("inplay"); heroInit(); prefill(H, 0); V = VM; const done = sv.stars.filter(Boolean).length, nx = Math.min(done, 9);
  $("#startBtn").textContent = done === 0 ? t("start") : done < 10 ? t("cont", { n: ord(nx) }) : t("again"); $("#startBtn").onclick = () => start(done < 10 ? nx : -1);
  $("#nights").innerHTML = D.NIGHTS.map((n, i) => { const open = i <= done, s = sv.stars[i] || 0; return `<button data-i="${i}" ${open ? "" : "disabled"} class="${s ? "done" : ""}"><canvas width="320" height="130"></canvas><small>${t("nightN", { n: ord(i) })}</small><b>${open ? l(n.t) : t("locked")}</b><span class="st" aria-label="${s}/3">${[1, 2, 3].map((k) => `<i class="${k <= s ? "on" : ""}">★</i>`).join("")}</span></button>`; }).join("");
  $$("#nights button").forEach((b, i) => { b.onclick = () => start(i); const c = $("canvas", b); if (sv.stars[i]) A.thumb(c, D.NIGHTS[i].q.at(-1).s, i + 1, 0.8); else snow(c, i <= done); });
  $("#letterBox").innerHTML = `<h2>${t("letT")}</h2><p>${t("letD")}</p><p class="ln">${t("letN", { n: done })}</p>${done ? `<button id="letBtn">${t(done === 10 ? "letEnd" : "letGo")}</button>` : ""}`; if (done) $("#letBtn").onclick = () => (done === 10 ? ending() : sheet(`<div class="card"><h2>${t("letT")}</h2><ol class="letter">${D.LETTER.map((x, i) => `<li class="${sv.stars[i] ? "" : "no"}">${sv.stars[i] ? l(x) : "· · ·"}</li>`).join("")}</ol><div class="row"><button class="primary" data-a="menu">${t("close")}</button></div></div>`, { menu: () => sheet(null) }));
  const eo = done >= 5; $("#endBox").innerHTML = `<h2>${t("endT")}</h2><p>${t("endD")}</p><p class="ln">${eo ? (sv.end ? t("endBest", { n: sv.end }) : "") : t("endLock")}</p><button id="endBtn" ${eo ? "" : "disabled"}>${t("endGo")}</button>`; $("#endBtn").onclick = () => start(-1);
  $("#dexN").textContent = t("dexN", { n: Object.keys(sv.dex).length }); $("#dex").innerHTML = D.STN_IDS.map((k) => `<div class="${sv.dex[k] ? "" : "no"}"><canvas width="300" height="150"></canvas><b>${sv.dex[k] ? l(D.STN[k].n) : t("unk")}</b><p>${sv.dex[k] ? l(D.STN[k].d) : ""}</p></div>`).join(""); $$("#dex canvas").forEach((c, i) => (sv.dex[D.STN_IDS[i]] ? A.thumb(c, D.STN_IDS[i], 3, 0.8) : snow(c)));
  $("#aiBtn").textContent = t(usable() ? "aiGo" : "aiDemo"); $("#aiCard").innerHTML = ""; $("#aiBtn").onclick = () => { const k = Object.keys(D.WORD).sort(() => Math.random() - 0.5).slice(0, 3); runAi($("#aiCard"), $("#aiBtn"), k); };
}
function snow(cv, warm) { const c = cv.getContext("2d"); c.fillStyle = warm ? "#1d3560" : "#131e3e"; c.fillRect(0, 0, cv.width, cv.height); for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(190,215,240,${Math.random() * (warm ? 0.5 : 0.18)})`; c.fillRect(Math.random() * cv.width, Math.random() * cv.height, 3, 2); } }

$("#homeBtn").onclick = menu;
setupChrome({ onLang: () => { if (G && !$("#play").hidden) { const p = G.phase; ctlUI(); noteUI(); deskUI(); if (p === "brief") brief(G.T === 0); else if (p !== "play" && p !== "solved") menu(); } else menu(); }, onSound: vol }); $("#keyDlg").addEventListener("close", () => { if (!G) $("#aiBtn").textContent = t(usable() ? "aiGo" : "aiDemo"); });
A.icon(document.createElement("canvas")); menu(); if (DEMO) toast(t("demoOn")); requestAnimationFrame(frame);
window.__nr = { get G() { return G; }, get H() { return H; }, sv, save, start, menu, ending, D, X, A, U, step, ansOf, tuneBy };
