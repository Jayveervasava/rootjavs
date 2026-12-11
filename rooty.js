/* Rooty (the mascot), 3D scene panels and card motion for every page.
   Loads after pages.js and 3d-scenes. Never reads or stores the password. */
(function () {
const still = matchMedia("(prefers-reduced-motion:reduce)").matches, page = document.body.dataset.page || "", app = document.getElementById("app");
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const eye = x => `<g class="rt-eye"><circle cx="${x}" cy="929" r="39" fill="#fff"/><g class="rt-pupil"><circle cx="${x}" cy="931" r="20" fill="#0A1128"/><circle cx="${x + 7}" cy="923" r="7" fill="#fff"/></g></g><path class="rt-lid" d="M${x - 32} 930q32 28 64 0" fill="none" stroke="#0A1128" stroke-width="9" stroke-linecap="round"/>`;
const hand = (cls, x) => `<g class="rt-hand ${cls}"><ellipse cx="${x}" cy="1002" rx="50" ry="47" fill="#8DBBFF"/><path d="M${x - 17} 962v30M${x + 1} 957v32M${x + 19} 963v28" stroke="#3B74DB" stroke-width="6" stroke-linecap="round"/></g>`;
const rooty = mood => `<svg class="rooty" data-mood="${mood}" viewBox="330 800 420 460" aria-hidden="true"><defs><linearGradient id="rtg" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5B9AFF"/><stop offset="1" stop-color="#2F6FE0"/></linearGradient></defs>
<ellipse cx="540" cy="1236" rx="134" ry="17" fill="#000" opacity=".3"/><g class="rt-body"><g fill="#2A60CC"><rect x="449" y="1110" width="56" height="87" rx="26"/><rect x="575" y="1110" width="56" height="87" rx="26"/></g>
<g class="rt-arm" fill="#3070E2"><ellipse cx="379" cy="1002" rx="30" ry="48"/><ellipse cx="701" cy="1002" rx="30" ry="48"/></g><rect x="388" y="834" width="303" height="303" rx="84" fill="url(#rtg)"/>
<g class="rt-eyes">${eye(484)}${eye(596)}</g><g fill="#C58AC0" opacity=".85"><ellipse cx="436" cy="985" rx="17" ry="11"/><ellipse cx="644" cy="985" rx="17" ry="11"/></g>
<path class="rt-mouth" d="M514 985q26 28 52 0" fill="none" stroke="#0A1128" stroke-width="9" stroke-linecap="round"/><path class="rt-open" d="M508 980h64q-4 38-32 38t-32-38z" fill="#0A1128"/>
<rect x="458" y="1029" width="164" height="77" rx="20" fill="#0A1128"/><path d="M484 1048l22 18-22 18M532 1081h25" fill="none" stroke="#7FB2FF" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
${hand("rt-hl", 379)}${hand("rt-hr", 701)}</g><text class="rt-z" x="690" y="850" font-size="58" font-weight="800" fill="#7FB2FF" font-family="Sora,sans-serif">z</text></svg>`;
const gaze = (svg, x, y) => svg.querySelectorAll(".rt-pupil").forEach(p => p.style.transform = `translate(${x}px,${y}px)`);
addEventListener("pointermove", e => document.querySelectorAll(".rt-follow .rooty").forEach(s => { const r = s.getBoundingClientRect(); gaze(s, clamp((e.clientX - r.left - r.width / 2) / 25, -15, 15), clamp((e.clientY - r.top - r.height / 2) / 25, -15, 15)); }), { passive: true });

/* ---------- login ---------- */
function login() {
  const f = document.getElementById("af"), card = f && f.closest(".card"); if (!f || card.querySelector(".rt-login")) return;
  const logo = card.querySelector("h1").previousElementSibling; if (logo) logo.remove();
  card.insertAdjacentHTML("afterbegin", `<div class="rt-login">${rooty("sleep")}</div>`);
  const svg = card.querySelector(".rooty"), name = f.querySelector("#an"), mail = f.querySelector("#ae"), pw = f.querySelector("#ap");
  f.insertAdjacentHTML("beforebegin", `<p class="rt-say" aria-hidden="true"></p>`); const say = card.querySelector(".rt-say");
  const wrap = document.createElement("span"); wrap.className = "rt-pw"; pw.before(wrap); wrap.append(pw); wrap.insertAdjacentHTML("beforeend", `<button type="button" aria-pressed="false" aria-label="Show password">Show</button>`);
  const tg = wrap.querySelector("button"), mood = (m, t) => { if (svg.dataset.mood !== m) svg.dataset.mood = m; say.textContent = t; };
  const first = () => ((name && name.value.trim().split(/\s+/)[0]) || "").slice(0, 16);
  const look = el => { gaze(svg, clamp(-15 + el.value.length * 1.1, -15, 15), 13); };
  const update = () => { const a = document.activeElement;
    if (a === pw || a === tg) return pw.type === "text" ? mood("peek", "Just one little peek!") : mood("cover", "I am not looking!");
    if (a === name || a === mail) { look(a); return mood("awake", a === name ? (first() ? `Hi, ${first()}!` : "I am awake! What is your name?") : (first() ? `Nice to meet you, ${first()}!` : "Hello! Type your email.")); }
    if ([name, mail, pw].some(x => x && x.value)) { gaze(svg, 0, 0); return mood("awake", "Ready when you are."); }
    mood("sleep", name ? "Type your name to wake Rooty." : "Type your email to wake Rooty."); };
  tg.onmousedown = e => e.preventDefault();
  tg.onclick = () => { const show = pw.type === "password"; pw.type = show ? "text" : "password"; tg.textContent = show ? "Hide" : "Show"; tg.setAttribute("aria-pressed", show); tg.setAttribute("aria-label", show ? "Hide password" : "Show password"); if (document.activeElement !== tg) pw.focus(); update(); };
  f.addEventListener("focusin", update); f.addEventListener("input", update); f.addEventListener("focusout", () => setTimeout(update, 60));
  f.addEventListener("submit", () => setTimeout(() => { if (card.querySelector("#aerr .bad")) { mood("awake", "Hmm, check that again."); svg.classList.remove("no"); void svg.getBoundingClientRect(); svg.classList.add("no"); } }, 120));
  update();
}

/* ---------- 3D panels on the other pages ---------- */
const HEAD = { courses: 5, labs: 0, challenges: 0, tools: 0, roadmaps: 4, interview: 4, dashboard: 4, mock: 1, cheats: 3, typing: 3, glossary: 5, about: 5 };
const REAL = { labs: "linux-fundamentals", challenges: "ctf-for-beginners", tools: "nmap-burp-suite-metasploit", roadmaps: "stairs", interview: "stairs", dashboard: "stairs", mock: "certification-prep-security-ceh-oscp", cheats: "keyboard-shortcuts", typing: "typing-mastery", glossary: "computer-fundamentals", about: "cyber-security-fundamentals" };
const inTrack = () => { let f = "All"; try { f = decodeURIComponent(location.hash.slice(1)) || "All"; } catch (e) {} const ids = (RJ.CATALOG || []).filter(e => f === "All" || e.track === f).sort((a, b) => (b.ready ? 1 : 0) - (a.ready ? 1 : 0)).map(e => e.id); return f === "Career" ? ["resume-linkedin", ...ids.filter(x => x !== "resume-linkedin")] : ids; };
const TRACK = { "Cyber Security": 0, "AI": 1, "Cloud": 2, "Development": 3, "Career": 4, "Basics": 5, "Emerging Tech": 6 };
function panels() {
  const R = window.RJ3D; if (!R) return;
  if (page in HEAD) { const h = app.querySelector(".page-head"); if (h && !h.classList.contains("has3")) { h.classList.add("has3"); let p = R.real && R.real(page === "courses" ? inTrack() : [REAL[page]]); if (p && page === "courses") { const sync = () => setTimeout(() => p.setList(inTrack()), 60); document.addEventListener("click", sync); addEventListener("hashchange", sync); } h.append(p || R.panel(HEAD[page])); } }
  if (page !== "course" && page !== "lesson") return;
  const id = String(RJ.qp("c") || "").replace(/-new$/, ""), D = (window.RJ_DIAGRAMS || {})[id], n = Number(RJ.qp("l") || 0);
  if (page === "lesson") app.querySelectorAll(".diagram-box").forEach((b, k) => { const spec = D && D[n] && D[n][k]; if (spec && R.diagram) { if (!b.dataset.done) { b.dataset.done = 1; b.style.display = "none"; b.after(R.diagram(spec)); } } });
  if (app.querySelector(".rj3-sec")) return;
  const s = document.createElement("section"), own = id === "upi-payment-fraud"; s.className = "rj3-sec";
  if (page === "lesson") { if (!own || n) return; const h = app.querySelector("h1"); if (!h) return; s.innerHTML = `<h2>${R.title(7)}</h2>`; s.append(R.panel(7)); s.style.marginTop = "20px"; h.after(s); return; }
  const c = RJ.course && RJ.course(RJ.qp("c")), tr = c && TRACK[RJ.trackOf ? RJ.trackOf(c) : c.track], h = [...app.querySelectorAll("h2")].find(x => /what you will learn/i.test(x.textContent)); if (!h) return;
  const rp = R.real && R.real([id]); if (rp) s.append(rp); else if (own) { s.innerHTML = `<h2>${R.title(7)}</h2>`; s.append(R.panel(7)); } else if (D && R.diagram) s.append(R.diagram(D[0][0])); else if (tr != null) { s.innerHTML = `<h2>${R.title(tr)}</h2>`; s.append(R.panel(tr)); } else return;
  s.style.marginBottom = "40px"; (h.closest("section") || h).before(s);
}
/* ---------- card motion ---------- */
const CARDS = ".card.hover,a.card,.ccard,.nh-cc";
if (!still) {
  let cur = null; const drop = () => { if (cur) { cur.style.transform = ""; cur = null; } };
  document.addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; const k = e.target.closest && e.target.closest(CARDS); if (k !== cur) drop(); if (!k) return; cur = k; k.classList.add("rt-tilt"); const r = k.getBoundingClientRect(); k.style.transform = `perspective(900px) rotateX(${(.5 - (e.clientY - r.top) / r.height) * 9}deg) rotateY(${((e.clientX - r.left) / r.width - .5) * 9}deg) translateY(-4px)`; }, { passive: true });
  document.addEventListener("pointerleave", drop);
}
const seen = new WeakSet(), io = still ? null : new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("rt-in"); io.unobserve(e.target); } }));
const reveal = () => io && app.querySelectorAll(CARDS).forEach(k => { if (!seen.has(k)) { seen.add(k); io.observe(k); } });

/* ---------- Rooty in the corner ---------- */
const TIPS = ["A bank never asks for your OTP.", "Your UPI PIN is only for sending money.", "Lost money online? Call 1930 first.", "Try ls -a to see hidden files in Linux.", "One lesson a day beats ten in one night."];
function corner() {
  if (["login", "exam", "lab"].includes(page)) return; let n = Math.random() * TIPS.length | 0, t;
  const b = document.createElement("button"); b.className = "rt-float rt-follow"; b.type = "button"; b.setAttribute("aria-label", "Ask Rooty for a tip"); b.innerHTML = rooty("awake");
  const d = document.createElement("div"); d.className = "rt-tip"; d.setAttribute("role", "status"); document.body.append(b, d);
  b.onclick = () => { d.textContent = TIPS[n++ % TIPS.length]; d.classList.add("on"); b.firstChild.dataset.mood = "happy"; clearTimeout(t); t = setTimeout(() => { d.classList.remove("on"); b.firstChild.dataset.mood = "awake"; }, 5000); };
}

const old = document.getElementById("bot"); if (old) { old.innerHTML = rooty("awake"); old.classList.add("rt-follow"); }
if (!app) return;
let q = 0; const run = () => { q = 0; if (page === "login") login(); panels(); reveal(); };
new MutationObserver(() => { if (!q) q = setTimeout(run, 16); }).observe(app, { childList: true, subtree: true });
run(); corner();
})();
