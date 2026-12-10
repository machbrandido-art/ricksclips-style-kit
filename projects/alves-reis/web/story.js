// Alves Reis: shot plan. 34 shots from projects/alves-reis/timeline.md, aligned to the real Whisper word times
// (work/words.json), 30 fps, voice_tight 65.45 s = 1963 frames. Each shot starts on its first word; the silence
// before the next word stays inside the previous shot.
// `set` = the set number (S1..S10) when timeline.md states it, null when it does not.
// PLACEHOLDER: camera, lights, world state, actors and fx below are temporary so stills can render. They are replaced
// phase by phase (7c world, 7d actors, 7e fx, camera keys from the timeline's camera column).
export const FPS = 30, TOTAL = 1963;
export const SHOTS = [
  { id: 's01', n: 1, a: 0, b: 26, set: 1, light: 'day' },
  { id: 's02', n: 2, a: 27, b: 46, set: 1, light: 'day' },
  { id: 's03', n: 3, a: 47, b: 129, set: null, light: 'day' },
  { id: 's04', n: 4, a: 130, b: 205, set: 2, light: 'day' },
  { id: 's05', n: 5, a: 206, b: 249, set: null, light: 'day' },
  { id: 's06', n: 6, a: 250, b: 321, set: null, light: 'day' },
  { id: 's07', n: 7, a: 322, b: 339, set: null, light: 'day' },
  { id: 's08', n: 8, a: 340, b: 393, set: null, light: 'day' },
  { id: 's09', n: 9, a: 394, b: 429, set: 3, light: 'day' },
  { id: 's10', n: 10, a: 430, b: 479, set: null, light: 'day' },
  { id: 's11', n: 11, a: 480, b: 552, set: null, light: 'day' },
  { id: 's12', n: 12, a: 553, b: 587, set: null, light: 'day' },
  { id: 's13', n: 13, a: 588, b: 678, set: 4, light: 'day' },
  { id: 's14', n: 14, a: 679, b: 710, set: null, light: 'day' },
  { id: 's15', n: 15, a: 711, b: 737, set: null, light: 'day' },
  { id: 's16', n: 16, a: 738, b: 788, set: null, light: 'day' },
  { id: 's17', n: 17, a: 789, b: 847, set: null, light: 'day' },
  { id: 's18', n: 18, a: 848, b: 867, set: 5, light: 'day' },
  { id: 's19', n: 19, a: 868, b: 930, set: null, light: 'day' },
  { id: 's20', n: 20, a: 931, b: 1012, set: null, light: 'day' },
  { id: 's21', n: 21, a: 1013, b: 1019, set: null, light: 'day' },
  { id: 's22', n: 22, a: 1020, b: 1068, set: null, light: 'day' },
  { id: 's23', n: 23, a: 1069, b: 1110, set: null, light: 'day' },
  { id: 's24', n: 24, a: 1111, b: 1156, set: 6, light: 'day' },
  { id: 's25', n: 25, a: 1157, b: 1218, set: null, light: 'day' },
  { id: 's26', n: 26, a: 1219, b: 1296, set: 1, light: 'day' },
  { id: 's27', n: 27, a: 1297, b: 1353, set: null, light: 'day' },
  { id: 's28', n: 28, a: 1354, b: 1441, set: 1, light: 'day' },
  { id: 's29', n: 29, a: 1442, b: 1518, set: 7, light: 'day' },
  { id: 's30', n: 30, a: 1519, b: 1614, set: 8, light: 'day' },
  { id: 's31', n: 31, a: 1615, b: 1648, set: 9, light: 'day' },
  { id: 's32', n: 32, a: 1649, b: 1729, set: 9, light: 'day' },
  { id: 's33', n: 33, a: 1730, b: 1814, set: 5, light: 'day' },
  { id: 's34', n: 34, a: 1815, b: 1962, set: 10, light: 'day' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
export const ramp = (f, a, b) => clamp((f - a) / (b - a));

// ---------- lights (PLACEHOLDER: the template's day preset) ----------
export const LIGHTS = {
  day: { az: 140, el: 46, sky: '#c4d6f2', ground: '#8a8262', hemi: 1.15, sun: '#fff1dc', sunI: 2.5, fog: '#cadcf0', fogNear: 70, fogFar: 900,
    skyTop: '#3f80d4', skyHor: '#c3daf2', sat: 1.1, waterDeep: '#2c6c8c', waterShal: '#5aaec4', glint: '#effaff', vig: 0.2, shadowExt: 18 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });

// ---------- camera (PLACEHOLDER: one fixed view) ----------
export const camAt = (f) => ({ pos: [-30.5, 10.8, 12.0], look: [-15.5, 5.4, -3.5], fov: 46, roll: 0, flash: 0 });

// ---------- lens (PLACEHOLDER) ----------
export const dofAt = (f) => ({ focus: 10, cinf: 0 });

// ---------- world state (PLACEHOLDER: keys the template world expects) ----------
export const worldAt = (f) => ({ collapse: 0, banner: 'gone', bannerFall: 0, old: false, braceFall: 0, helmet: null });

// ---------- actors and fx (none yet) ----------
export const actorsAt = (f, T) => [];
export const fxAt = (f, T) => [];
