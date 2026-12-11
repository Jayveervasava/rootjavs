/* rootjavs: one interactive 3D scene per track. No libraries. */
(function () {
const still = matchMedia("(prefers-reduced-motion:reduce)").matches, TAU = Math.PI * 2;
const DPR = Math.min(devicePixelRatio || 1, 1.75), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const OK = [61, 214, 140], BAD = [255, 107, 107], GREY = [70, 90, 130];

/* small 3D engine: boxes, balls, lines and labels, drawn back to front */
function engine(s) {
  const c = s.c, g = {}; let L = [], cy, sy, cp, sp, S;
  g.begin = (yaw, pitch, scale) => { L = []; cy = Math.cos(yaw); sy = Math.sin(yaw); cp = Math.cos(pitch); sp = Math.sin(pitch); S = Math.min(s.w / 8.6, s.h / 6.2) * (scale || 1); };
  g.p = ([x, y, z]) => { const a = x * cy + z * sy, b = -x * sy + z * cy, v = y * cp - b * sp, d = y * sp + b * cp, k = 11 / (11 - d); return [s.w / 2 + a * S * k, s.h / 2 - v * S * k, d, k * S]; };
  g.ball = (p, r, col, a = 1) => { const q = g.p(p); L.push([q[2], () => { c.globalAlpha = a; const R = Math.max(1, r * q[3]), h = c.createRadialGradient(q[0] - R * .35, q[1] - R * .35, R * .1, q[0], q[1], R); h.addColorStop(0, "#fff"); h.addColorStop(.35, `rgb(${col})`); h.addColorStop(1, `rgb(${col.map(v => v * .45 | 0)})`); c.fillStyle = h; c.beginPath(); c.arc(q[0], q[1], R, 0, TAU); c.fill(); c.globalAlpha = 1; }]); return q; };
  g.line = (a, b, col, w = 1.5, al = 1) => { const p = g.p(a), q = g.p(b); L.push([(p[2] + q[2]) / 2 - .4, () => { c.strokeStyle = `rgba(${col},${al})`; c.lineWidth = w; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); }]); };
  g.label = (p, t, col = "#E9EEFA", size = 14) => { const q = g.p(p); L.push([99, () => { c.font = `600 ${size}px Figtree,"Segoe UI",sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; const w = c.measureText(t).width + 14, x = clamp(q[0], w / 2 + 4, s.w - w / 2 - 4), y = clamp(q[1], size, s.h - size); c.fillStyle = "rgba(7,11,20,.82)"; c.beginPath(); c.rect(x - w / 2, y - size * .8, w, size * 1.6); c.fill(); c.fillStyle = col; c.fillText(t, x, y); }]); return q; };
  const F = [[[0, 1, 3, 2], .62], [[4, 6, 7, 5], .8], [[0, 4, 5, 1], .45], [[2, 3, 7, 6], 1.12], [[0, 2, 6, 4], .7], [[1, 5, 7, 3], .92]];
  g.box = (x, y, z, w, h, d, col, a = 1, rot = 0) => {
    const cr = Math.cos(rot), sr = Math.sin(rot), v = [];
    for (let i = 0; i < 8; i++) { const X = (i & 1 ? .5 : -.5) * w, Y = (i & 2 ? .5 : -.5) * h, Z = (i & 4 ? .5 : -.5) * d; v.push(g.p([x + X * cr + Z * sr, y + Y, z - X * sr + Z * cr])); }
    F.forEach(([f, k]) => { const m = f.map(i => v[i]); let ar = 0; for (let i = 0; i < 4; i++) { const p = m[i], q = m[(i + 1) % 4]; ar += p[0] * q[1] - q[0] * p[1]; } const side = f[0] === 0 && f[1] === 1 ? 1 : 0;
      const ctr = m.reduce((t, p) => t + p[2], 0) / 4, mid = v.reduce((t, p) => t + p[2], 0) / 8; if (ctr < mid - .001 && a === 1) return;
      L.push([ctr, () => { c.globalAlpha = a; c.fillStyle = `rgb(${col.map(q => Math.min(255, q * k | 0))})`; c.strokeStyle = `rgba(255,255,255,.22)`; c.lineWidth = 1; c.beginPath(); m.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fill(); c.stroke(); c.globalAlpha = 1; }]); });
    return g.p([x, y, z]);
  };
  g.end = () => { L.sort((a, b) => a[0] - b[0]).forEach(l => l[1]()); };
  return g;
}
const near = (list, x, y, max) => { let b = -1, d = max; list.forEach((q, i) => { if (!q) return; const r = Math.hypot(q[0] - x, q[1] - y); if (r < d) { d = r; b = i; } }); return b; };

const WORLDS = [
{ n: "Cyber Security", c: [91, 140, 255], h: "A virus is loose. Save the network.", p: "Red computers are infected and infect the ones next to them. Click a red one to clean it, or a blue one to protect it.", b: "Start again",
  make(say) {
    const cols = 5, rows = 3, N = cols * rows; let st, pos = [], T = 0, done;
    const links = []; for (let i = 0; i < N; i++) { if (i % cols < cols - 1) links.push([i, i + 1]); if (i + cols < N) links.push([i, i + cols]); }
    const reset = () => { st = Array(N).fill(0); st[Math.random() * N | 0] = 1; T = 0; done = false; say("One computer is infected. Act fast."); }; reset();
    const at = i => [(i % cols - 2) * 1.6, 0, (Math.floor(i / cols) - 1) * 1.9];
    return { draw(s, dt, g, mx) {
      T += dt; if (T > 1.9 && !done) { T = 0; const o = links.flatMap(([a, b]) => st[a] === 1 && !st[b] ? [b] : st[b] === 1 && !st[a] ? [a] : []); if (o.length) st[o[Math.random() * o.length | 0]] = 1; const bad = st.filter(v => v === 1).length; if (bad && o.length) say(`${bad} ${bad === 1 ? "computer is" : "computers are"} infected. Act fast.`); if (!bad || !o.length) { done = true; say(bad ? `${bad} computers were infected. Start again and try to be faster.` : `Network saved. ${st.filter(v => v === 0).length} computers never needed help.`); } }
      g.begin(Math.sin(s.t * .25) * .18 + mx * .35, .62, 1.02);
      links.forEach(([a, b]) => { const r = st[a] + st[b] === 1; g.line(at(a), at(b), r ? BAD : GREY, r ? 2.4 : 1.4, .8); if (r) { const p = at(st[a] === 1 ? a : b), q = at(st[a] === 1 ? b : a), k = T / 1.9; g.ball(p.map((v, i) => v + (q[i] - v) * k), .12, BAD); } });
      st.forEach((v, i) => { const [x, , z] = at(i), col = [[91, 140, 255], BAD, OK][v], y = v === 1 ? Math.sin(s.t * 9 + i) * .05 : 0; g.box(x, .42 + y, z, .85, .62, .1, col); g.box(x, .06, z + .12, .3, .1, .3, GREY); pos[i] = g.p([x, .4, z]); });
      g.end(); },
      click(x, y) { const i = near(pos, x, y, 60); if (i < 0 || done) return; st[i] = 2; if (!st.includes(1)) { done = true; say(`Network saved. You protected or cleaned ${st.filter(v => v === 2).length} computers.`); } else say(`${st.filter(v => v === 1).length} still infected.`); }, act: reset };
  } },
{ n: "AI", c: [180, 140, 255], h: "Watch a machine decide.", p: "A message goes in. Signals pass through layers, and an answer comes out. This is a simple picture of how a neural network works.", b: "Try another message",
  make(say) {
    const M = [["You won a lottery. Pay a fee now", 1], ["Mummy: buy milk on the way", 0], ["KYC expired. Click this link", 1], ["Your exam starts at 10 AM", 0]], L = [4, 6, 6, 2]; let k = 0, T = 0, told = -1;
    const at = (l, i) => [(l - 1.5) * 2.2, (i - (L[l] - 1) / 2) * -.8, Math.sin(i * 2.1 + l) * .8];
    return { draw(s, dt, g, mx) {
      T += dt; const t = Math.min(3.01, T * 1.5), out = M[k][1] ? 0 : 1; g.begin(Math.sin(s.t * .4) * .3 + mx * .4, .12, .98);
      for (let l = 0; l < 3; l++) for (let i = 0; i < L[l]; i++) for (let j = 0; j < L[l + 1]; j++) { const a = at(l, i), b = at(l + 1, j), use = (i * 3 + j * 5 + k) % 4 < 2, f = t - l; g.line(a, b, use && f > 0 ? [180, 140, 255] : GREY, use && f > 0 ? 1.8 : .8, use && f > 0 ? .75 : .3); if (use && f > 0 && f < 1) g.ball(a.map((v, q) => v + (b[q] - v) * f), .08, [255, 255, 255]); }
      L.forEach((n, l) => { for (let i = 0; i < n; i++) g.ball(at(l, i), .24, l === 3 && t > 3 ? (i === out ? (out ? OK : BAD) : GREY) : t >= l ? [180, 140, 255] : GREY); });
      g.label([0, 2.75, 0], "“" + M[k][0] + "”"); if (t > 3) { g.label([3.3, out ? -1.05 : 1.05, 0], out ? "SAFE" : "SCAM", out ? "#3DD68C" : "#FF6B6B", 18); if (told !== k) { told = k; say(out ? "The network says: safe." : "The network says: scam."); } }
      g.end(); },
      click() { this.act(); }, act() { k = (k + 1) % M.length; T = 0; told = -1; say("Reading the message…"); } };
  } },
{ n: "Cloud", c: [56, 198, 232], h: "Too many visitors? Add servers.", p: "When more people open a website, the cloud switches on more computers by itself. This is called auto scaling.", b: "Send more visitors",
  make(say) {
    let v = 3, up = [1]; const set = () => say(`${v} visitors, ${Math.ceil(v / 3)} ${v > 3 ? "servers" : "server"} working.`); set();
    return { draw(s, dt, g, mx) {
      const n = Math.ceil(v / 3); g.begin(.55 + Math.sin(s.t * .3) * .15 + mx * .3, .35, 1);
      for (let i = 0; i < 6; i++) { up[i] = (up[i] || 0) + ((i < n ? 1 : 0) - (up[i] || 0)) * Math.min(1, dt * 5); const x = (i % 3 - 1) * 1.7, z = -(Math.floor(i / 3)) * 1.8 - .3, u = up[i]; if (u < .03) { g.box(x, -1.5, z, 1.1, .06, 1, GREY, .5); continue; } for (let j = 0; j < 4; j++) { const y = -1.3 + j * .62 * u; g.box(x, y, z, 1.15, .5 * u, 1.05, [30, 120, 160]); g.ball([x + .35, y, z + .56], .06, Math.sin(s.t * 6 + i * 2 + j) > 0 ? OK : [56, 198, 232]); } }
      for (let i = 0; i < v; i++) { const f = (s.t * .35 + i / v) % 1, t = i % n, x = (t % 3 - 1) * 1.7, z = -Math.floor(t / 3) * 1.8 - .3, x0 = ((i * 37) % 7 - 3) * .9; g.ball([x0 + (x - x0) * f, 1.6 - 2.1 * f + Math.sin(f * 3.14) * .9, 3.4 + (z - 3) * f], .13, [255, 198, 92]); }
      g.end(); },
      click() { this.act(); }, act() { v = v >= 18 ? 3 : v + 3; set(); } };
  } },
{ n: "Development", c: [61, 214, 140], h: "Write a line. See it happen.", p: "Code is a list of instructions. Run each line and watch the cube obey.", b: "Run next line",
  make(say) {
    const C = ["cube = new Cube()", 'cube.color = "green"', "cube.size = 2", "cube.spin()", "cube.copy(3)"]; let k = 0, sz = 1, r = 0;
    return { draw(s, dt, g, mx) {
      sz += ((k >= 2 ? 1.75 : 1.1) - sz) * Math.min(1, dt * 5); if (k >= 3) r += dt * 1.5; g.begin(.5 + mx * .4, .4, 1); const n = k >= 4 ? 3 : 1, w = n === 3 ? sz * .72 : sz;
      for (let i = 0; i < n; i++) g.box((i - (n - 1) / 2) * 2.1, -.9 + (k >= 3 ? Math.sin(s.t * 2 + i) * .15 : 0), 0, w, w, w, k >= 1 ? OK : [120, 135, 165], 1, r);
      g.end(); const c = s.c, f = clamp(s.w / 36, 13, 17); c.font = `500 ${f}px "JetBrains Mono",Consolas,monospace`; c.textAlign = "left"; c.textBaseline = "top";
      C.forEach((t, i) => { c.fillStyle = i === k ? "#3DD68C" : i < k ? "rgba(233,238,250,.8)" : "rgba(233,238,250,.28)"; c.fillText(`${i + 1}  ${t}`, 20, 20 + i * f * 1.55); }); },
      click() { this.act(); }, act() { k = (k + 1) % C.length; say(["A new cube is made.", "The cube turns green.", "The cube grows.", "The cube spins.", "Now there are three cubes."][k]); } };
  } },
{ n: "Career", c: [255, 198, 92], h: "Four steps to your first job.", p: "Learn how to write a resume, build a LinkedIn profile and answer interview questions.", b: "Climb a step",
  make(say) {
    const S = ["Resume", "LinkedIn", "Interview", "Job offer"], at = i => [(i - 1.5) * 1.75, -1.6 + i * .42, 0]; let k = 0, f = 1, from = 0;
    return { draw(s, dt, g, mx) {
      f = Math.min(1, f + dt * 2.2); g.begin(-.35 + Math.sin(s.t * .3) * .12 + mx * .35, .28, 1);
      S.forEach((t, i) => { const h = .8 + i * .84; g.box((i - 1.5) * 1.75, -2 + h / 2, 0, 1.65, h, 1.7, i <= k ? [255, 198, 92] : [66, 78, 108]); g.label([(i - 1.5) * 1.75, -1.75, 1], t, i <= k ? "#FFC65C" : "#A3B0CC", 13); });
      const top = i => -1.2 + i * .84, x = ((from + (k - from) * f) - 1.5) * 1.75, y = top(from) + (top(k) - top(from)) * f + Math.sin(f * Math.PI) * .8 + (f === 1 ? Math.abs(Math.sin(s.t * 3)) * .08 : 0);
      g.ball([x, y + 1, 0], .27, [255, 224, 189]); g.box(x, y + .42, 0, .42, .62, .3, [91, 140, 255]);
      if (k === 3 && f === 1) for (let i = 0; i < 26; i++) { const q = (s.t * .5 + i * .137) % 1; g.box(Math.sin(i * 5) * 3, 3 - q * 5, Math.cos(i * 3) * 1.4, .12, .12, .03, [[255, 107, 107], OK, [56, 198, 232], [255, 198, 92]][i % 4], .9, s.t * 4 + i); }
      g.end(); },
      click() { this.act(); }, act() { from = k === 3 ? 0 : k; k = (k + 1) % 4; f = 0; say(["Step 1: write a one-page resume.", "Step 2: build your LinkedIn profile.", "Step 3: practise interview answers.", "Step 4: you got the job."][k]); } };
  } },
{ n: "Basics", c: [255, 148, 102], h: "Open a computer. Touch the parts.", p: "Click a part to learn what it does. Nothing can break here.", b: "Close or open the computer",
  make(say) {
    const P = [["CPU", "the brain. It runs every instruction.", -.7, .2, -.5, .9, .18, .9, [255, 148, 102], 1.7], ["RAM", "short-term memory. It is cleared when you switch off.", 1, .35, -.5, .2, .5, 1.9, [61, 214, 140], 1.2], ["SSD", "storage. Your files stay here.", -.9, .18, 1.1, 1.2, .14, .6, [56, 198, 232], 1], ["Graphics card", "draws pictures, videos and games on the screen.", 1.1, .3, 1.1, 1.6, .4, .7, [180, 140, 255], 2.1]]; let open = true, e = 0, sel = -1, pos = [];
    say("Click any part.");
    return { draw(s, dt, g, mx) {
      e += ((open ? 1 : 0) - e) * Math.min(1, dt * 4); g.begin(s.t * .22 + mx * .5, .55, .98); const b = -1.3;
      g.box(0, b, 0, 4.2, .16, 3.4, [32, 92, 72]);
      P.forEach((p, i) => { const y = b + p[3] + e * p[9] * (sel === i ? 1.12 : 1); g.box(p[2], y, p[4], p[5], p[6], p[7], sel === i ? [255, 255, 255] : p[8]); if (e > .3) g.line([p[2], b, p[4]], [p[2], y, p[4]], p[8], 1.2, .5); pos[i] = g.p([p[2], y, p[4]]); if (e > .5) g.label([p[2], y + .5, p[4]], p[0], sel === i ? "#fff" : `rgb(${p[8]})`, 13); });
      g.box(0, b + .95 + e * 2.6, 0, 4.3, .08, 3.5, [120, 135, 165], .22);
      g.end(); },
      click(x, y) { const i = near(pos, x, y, 70); if (i >= 0) { sel = i; open = true; say(P[i][0] + ": " + P[i][1]); } }, act() { open = !open; sel = -1; say(open ? "Click any part." : "Everything is packed inside."); } };
  } },
{ n: "Emerging Tech", c: [255, 121, 198], h: "Try to cheat a blockchain.", p: "Each block stores the fingerprint of the one before it. Click a block to change its data and see who notices.", b: "Repair the chain",
  make(say) {
    const N = 5, hash = t => { let h = 2166136261; for (const ch of t) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0; return h.toString(16).padStart(8, "0").slice(0, 4); }; let D, prev, pos = [], kick = [];
    const own = i => hash(D[i] + prev[i]); const reset = () => { D = Array.from({ length: N }, (_, i) => "pay " + (i + 1) * 100); prev = ["0000"]; for (let i = 0; i < N; i++) prev[i + 1] = own(i); say("The chain is valid. Click a block to cheat."); }; reset();
    return { draw(s, dt, g, mx) {
      g.begin(Math.sin(s.t * .3) * .25 + mx * .4, .25, 1); let bad = false;
      for (let i = 0; i < N; i++) { if (i && prev[i] !== own(i - 1)) bad = true; kick[i] = Math.max(0, (kick[i] || 0) - dt * 2); const x = (i - 2) * 1.65, y = Math.sin(s.t * 1.5 + i * .7) * .18, broken = bad; g.box(x, y, 0, 1.05, 1.05, 1.05, broken ? BAD : kick[i] > 0 || D[i].includes("9999") ? [255, 198, 92] : [255, 121, 198], 1, kick[i] * 3); pos[i] = g.label([x, y, .9], own(i), "#fff", 13); g.label([x, y - 1, .5], D[i], "#A3B0CC", 12);
        if (i) { const ok = prev[i] === own(i - 1); g.line([x - 1.13, y, 0], [x - .52, y, 0], ok ? [255, 121, 198] : BAD, ok ? 5 : 2, ok ? .9 : .4); } }
      g.end(); },
      click(x, y) { const i = near(pos, x, y, 60); if (i < 0) return; D[i] = "pay 9999"; kick[i] = 1; say(i === N - 1 ? "This is the newest block, so nothing after it can notice yet. Try an older block." : `You changed block ${i + 1}. Its fingerprint changed, so every block after it is now invalid. Caught!`); }, act: reset };
  } },
{ n: "UPI", c: [61, 190, 220], h: "Can you keep your ₹10,000?", p: "", b: "Enter your PIN",
  make(say) {
    const at = i => [(i - 2) * 1.75, [.2, -.15, -.3, -.15, .2][i], [.5, -.3, -.6, -.3, .5][i]], R = String.fromCharCode(8377), ask = "The buyer says: \u201cEnter your PIN to receive " + R + "2,000.\u201d Enter it, or click the red buyer to report."; let bal = 10000, f = -1, safe = false, pos = null; say(ask);
    return { draw(s, dt, g, mx) {
      if (f >= 0) { f += dt * 1.5; if (f > 4.8) { f = -1; say(`Your money went OUT. Balance: ${R}${bal.toLocaleString("en-IN")}. A PIN only sends money.` + (bal ? "" : " Nothing is left. Press the button to try again.")); } }
      g.begin(Math.sin(s.t * .3) * .16 + mx * .3, .3, .98);
      for (let i = 0; i < 4; i++) g.line(at(i), at(i + 1), f >= 0 && !safe ? BAD : GREY, 2, .8);
      ["You", "Your bank", "NPCI", "Their bank", safe ? "Reported" : "Buyer"].forEach((t, i) => { const [x, y, z] = at(i), end = i === 0 || i === 4, col = i === 4 ? (safe ? GREY : BAD) : i === 0 ? OK : i === 2 ? [180, 140, 255] : [61, 150, 220]; if (end) { g.box(x, y + .1, z, .72, 1.3, .12, [24, 32, 52]); g.box(x, y + .12, z + .08, .6, 1.06, .02, col); } else { g.box(x, y, z, 1, .7, .8, col); g.box(x, y + .45, z, 1.2, .12, 1, col); } g.label([x, y - .95, z + .4], t, i === 4 && !safe ? "#FF8A8A" : "#E9EEFA", 13); if (i === 4) pos = g.p([x, y, z]); });
      g.label([at(0)[0], 1.5, .5], R + bal.toLocaleString("en-IN"), bal < 10000 ? "#FF8A8A" : "#3DD68C", 15);
      if (f >= 0) for (let i = 0; i < 6; i++) { const q = f - i * .13; if (q < 0 || q > 4) continue; const a = Math.min(3, Math.floor(q)), k = q - a, A = at(a), B = at(a + 1); g.ball([A[0] + (B[0] - A[0]) * k, A[1] + .75 + Math.sin(k * Math.PI) * .6, A[2] + (B[2] - A[2]) * k], .15, [255, 198, 92]); }
      g.end(); },
      click(x, y) { if (pos && Math.hypot(pos[0] - x, pos[1] - y) < 70 && !safe) { safe = true; f = -1; say(bal === 10000 ? "Well done! You never need a PIN to receive money. Your money is safe." : "Reported. Next, call 1930 quickly about the money you lost."); } },
      act() { if (f >= 0) return; if (safe || !bal) { bal = 10000; safe = false; say(ask); return; } bal -= 2000; f = 0; say("Sending\u2026"); } };
  } }
];

let mx = 0;
addEventListener("pointermove", e => mx = e.clientX / innerWidth * 2 - 1, { passive: true });
function run(cv, out, btn, i) {
  const c = cv.getContext("2d"), s = { c, w: 0, h: 0, t: 0 }, g = engine(s), sc = (typeof i === "object" ? i : WORLDS[i]).make(t => out.textContent = t); let vis = false, last = 0, raf = 0;
  const paint = dt => { if (!s.w) return; c.clearRect(0, 0, s.w, s.h); sc.draw(s, dt, g, mx); };
  const loop = n => { raf = 0; if (!vis) return; const dt = Math.min(.05, (n - last) / 1000); last = n; s.t += dt; paint(dt); raf = requestAnimationFrame(loop); };
  const nudge = () => { if (still) for (let k = 0; k < 60; k++) { s.t += .05; paint(.05); } };
  new ResizeObserver(() => { const r = cv.getBoundingClientRect(); s.w = r.width; s.h = r.height; cv.width = s.w * DPR; cv.height = s.h * DPR; c.setTransform(DPR, 0, 0, DPR, 0, 0); paint(0); }).observe(cv);
  new IntersectionObserver(e => { vis = e[0].isIntersecting && !still; if (vis && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }).observe(cv);
  cv.onclick = e => { const r = cv.getBoundingClientRect(); sc.click(e.clientX - r.left, e.clientY - r.top); nudge(); };
  btn.onclick = () => { sc.act(); nudge(); };
}
function worlds() { const root = document.querySelector("#worlds"); if (!root || root.children.length) return;
if (root) {
root.innerHTML = WORLDS.slice(0, 7).map((w, i) => `<article class="world" style="--c:rgb(${w.c})"><div class="wt"><h3>${w.h}</h3><p>${w.p}</p><button class="btn wb">${w.b}</button><a class="wl" href="courses.html"><b>${w.n}</b> <span></span></a></div><div class="wv"><canvas role="img" aria-label="${w.n}: ${w.h}"></canvas><div class="ws" role="status"></div></div></article>`).join("");
[...root.children].forEach((el, i) => { const p = i === 4 && RJ3D.real && RJ3D.real(["stairs"]); if (p) { p.style.height = "100%"; p.style.minHeight = "340px"; el.querySelector(".wv").replaceChildren(p); el.querySelector(".wb").onclick = () => p.children[1].click(); } else run(el.querySelector("canvas"), el.querySelector(".ws"), el.querySelector(".wb"), i); });
}
if (root) fetch("content/catalog.json").then(r => r.json()).then(j => [...root.children].forEach((el, i) => { const a = j.courses.filter(x => x.category === WORLDS[i].n), o = a.filter(x => x.status === "ready"), l = el.querySelector(".wl"); l.querySelector("span").textContent = o.length ? "Start with " + o[0].title : "Courses coming soon"; if (o.length) l.href = "course.html?c=" + o[0].id; }));
}
setTimeout(worlds);
window.RJ3D = { worlds, title: i => WORLDS[i].h, panel(i) { const w = typeof i === "object" ? i : WORLDS[i], d = document.createElement("div"); d.className = "rj3"; d.style.setProperty("--c", `rgb(${w.c})`); d.innerHTML = `<canvas role="img" aria-label="${w.n}: ${w.h}"></canvas><button type="button">${w.b}</button><div class="rj3s" role="status"></div>`; run(d.children[0], d.children[2], d.children[1], i); return d; } };
})();
