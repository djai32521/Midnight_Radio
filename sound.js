/* sound.js — 모든 소리를 WebAudio로 합성한다. 음원 파일 없음.
 * build()로 만든 장치에 apply()로 매 프레임 같은 상태값을 넣는다. 실시간 재생과 영상용 오프라인 렌더가 같은 함수를 쓴다. */
export const PITCH = [0, 294, 349, 392, 466, 587]; // 다섯 음(레·파·솔·시플랫·레) 단계
/** 악기마다의 물결 모양. 화면에도 이 모양 그대로 그린다. ph = 0~1 */
export function shape(inst, ph) {
  ph -= Math.floor(ph); const s = Math.sin(ph * 2 * Math.PI);
  if (inst === "string") return 1 - 2 * ph; if (inst === "accordion" || inst === "beep") return Math.max(-0.8, Math.min(0.8, s * 6));
  if (inst === "bell") return 0.55 * s + 0.45 * Math.sin(ph * 10 * Math.PI); if (inst === "glass") return 0.8 * s + 0.2 * Math.sin(ph * 6 * Math.PI);
  if (inst === "voice") return 0.6 * s + 0.3 * Math.sin(ph * 6 * Math.PI + 1) + 0.2 * Math.sin(ph * 10 * Math.PI); return s;
}
const VOWEL = [[800, 1250], [480, 1900], [480, 900], [320, 2300], [340, 780]];
const wave = (ctx, inst) => { const N = 256, H = 24, re = new Float32Array(H), im = new Float32Array(H); for (let h = 1; h < H; h++) for (let i = 0; i < N; i++) { const v = shape(inst, i / N), w = (2 * Math.PI * h * i) / N; re[h] += (v * Math.cos(w) * 2) / N; im[h] += (v * Math.sin(w) * 2) / N; } return ctx.createPeriodicWave(re, im, { disableNormalization: true }); };
export function build(ctx, out) {
  const G = (v, to) => { const g = ctx.createGain(); g.gain.value = v; g.connect(to); return g; }, F = (type, f, q, to) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; };
  const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -16; lim.ratio.value = 12; lim.attack.value = 0.003; lim.release.value = 0.2; const mk = ctx.createGain(); mk.gain.value = 1.7; lim.connect(mk); mk.connect(out);
  const n = { ctx, lim, inst: [], waves: {} }, buf = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate), d = buf.getChannelData(0); let a = 9; for (let i = 0; i < d.length; i++) { a = (a * 16807) % 2147483647; d[i] = (a / 2147483647) * 2 - 1; } n.buf = buf;
  const src = (to, off) => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.connect(to); s.start(0, off); };
  n.noise = G(0, lim); n.nf = F("bandpass", 1500, 0.45, n.noise); src(n.nf, 0); n.rain = G(0, lim); src(F("lowpass", 620, 0.3, n.rain), 1.7);
  n.hum = G(0, lim); const hf = F("lowpass", 300, 0.7, n.hum), ho = ctx.createOscillator(); ho.type = "sawtooth"; ho.frequency.value = 98; ho.connect(hf); ho.start();
  n.wg = G(0, lim); n.wo = ctx.createOscillator(); n.wo.frequency.value = 400; n.wo.connect(n.wg); n.wo.start();
  n.v = [0, 1].map(() => { const g = G(0, lim), o = ctx.createOscillator(), o2 = ctx.createOscillator(), dry = G(1, g), wet = G(0, g), f1 = F("bandpass", 700, 6, wet), f2 = F("bandpass", 1300, 8, wet); o2.detune.value = 7; for (const x of [o, o2]) { x.connect(dry); x.connect(f1); x.connect(f2); x.start(); } return { g, o, o2, dry, wet, f1, f2 }; });
  return n;
}
/** 상태값 st = { noise, tone, rain, hum, wf, wg, v: [{inst, f, g, v}] } 를 장치에 넣는다 */
export function apply(n, st, t) {
  const set = (p, v, k = 0.015) => p.setTargetAtTime(v, t, k);
  set(n.noise.gain, st.noise, 0.03); set(n.nf.frequency, st.tone, 0.05); set(n.rain.gain, st.rain, 0.2); set(n.hum.gain, st.hum, 0.05); set(n.wo.frequency, st.wf, 0.02); set(n.wg.gain, st.wg, 0.03);
  n.v.forEach((x, i) => { const s = st.v[i]; if (!s) return set(x.g.gain, 0);
    if (n.inst[i] !== s.inst) { n.inst[i] = s.inst; const w = (n.waves[s.inst] ||= wave(n.ctx, s.inst)); x.o.setPeriodicWave(w); x.o2.setPeriodicWave(w); const vo = s.inst === "voice"; x.dry.gain.value = vo ? 0.12 : 0.5; x.wet.gain.value = vo ? 1.5 : 0; }
    if (s.g > 0.001) { set(x.o.frequency, s.f, 0.006); set(x.o2.frequency, s.f, 0.006); if (s.v != null) { set(x.f1.frequency, VOWEL[s.v][0], 0.02); set(x.f2.frequency, VOWEL[s.v][1], 0.02); } } set(x.g.gain, s.g, 0.01); });
}
/** 짧은 효과음 */
export function fx(n, name, t, a) {
  const { ctx, lim, buf } = n, tone = (f, at, d, vol, type = "sine") => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t + at); g.gain.exponentialRampToValueAtTime(vol, t + at + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + at + d); o.connect(g).connect(lim); o.start(t + at); o.stop(t + at + d + 0.05); };
  const hiss = (at, d, vol, f, q = 0.8) => { const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = buf; b.type = "bandpass"; b.frequency.value = f; b.Q.value = q; g.gain.setValueAtTime(0.0001, t + at); g.gain.exponentialRampToValueAtTime(vol, t + at + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + at + d); s.connect(b).connect(g).connect(lim); s.start(t + at, 1); s.stop(t + at + d + 0.05); };
  if (name === "tick") hiss(0, 0.03, 0.05, 2600, 2); if (name === "note") tone(PITCH[a], 0, 0.45, 0.16, "triangle"); if (name === "key") hiss(0, 0.05, 0.09, 1200, 2);
  if (name === "got") tone(880, 0, 0.12, 0.05); if (name === "lock") [587, 880].forEach((f, i) => tone(f, i * 0.08, 0.35, 0.08)); if (name === "ok") [392, 466, 587, 784].forEach((f, i) => tone(f, i * 0.11, 0.6, 0.11, "triangle"));
  if (name === "no") [294, 247].forEach((f, i) => tone(f, i * 0.16, 0.3, 0.1, "triangle")); if (name === "found") [784, 988, 1175].forEach((f, i) => tone(f, i * 0.07, 0.4, 0.07)); if (name === "thunder") { hiss(0, 1.3, 0.3, 160, 0.5); hiss(0.05, 0.5, 0.12, 900, 0.5); } if (name === "shield") tone(196, 0, 0.2, 0.12, "triangle");
}
