(function () {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const safeUrl = u => (/^https?:\/\//i.test((u || "").trim()) ? u.trim() : "");

/* =====================================================================
   EDIT YOUR CONTENT HERE
   ===================================================================== */

// Your promo code, shown on every prop firm
const PROMO_CODE = "RYZE";

// Paste your links between the quotes. Leave blank until you have them
// (buttons show "Link coming soon"; social icons stay hidden).
const LINKS = {
  trial:     "https://whop.com/ryzetrades/products/free-community-access-5e/",   // Whop link for the free 7-day trial
  monthly:   "https://whop.com/ryzetrades/products/ryzetrading-options-room/",   // Whop checkout link for the $97 monthly plan
  lifetime:  "",   // Whop checkout link for the $499 lifetime plan
  apply:     "",   // Your Typeform link for 1-on-1 applications
  broker:    "",   // Broker / platform affiliate link (Prop Firms page)
  youtube:   "",
  x:         "",
  instagram: "",
  discord:   ""
};

// Featured video on the homepage ("Start here" section).
// Paste a YouTube link (or the 11-character video ID). Leave "" until it's uploaded.
const MENTOR_VSL = "";   // YouTube link for the 1-on-1 page video (#mentorpage)
const FEATURED_VIDEO = "https://youtu.be/JcVLffIBDls";

// Prop firms. "link" is your affiliate link for that firm.
const FIRMS = [
  { name: "Apex Trader Funding", short: "AX", color: "#1f6feb", market: "Futures", off: 80, note: "On all evaluation sizes", badge: "Hot", link: "" },
  { name: "Lucid Trading", short: "LT", color: "#7c3aed", market: "Futures", off: 30, note: "Instant funding options", badge: "", link: "" },
  { name: "Topstep", short: "TS", color: "#0ea5e9", market: "Futures", off: 25, note: "First month of Combine", badge: "", link: "" },
  { name: "Tradeify", short: "TF", color: "#10b981", market: "Futures", off: 30, note: "Growth & Select plans", badge: "New", link: "" },
  { name: "FTMO", short: "FT", color: "#2563eb", market: "Forex", off: 10, note: "2-step challenge", badge: "", link: "" },
  { name: "Blue Guardian", short: "BG", color: "#3b82f6", market: "Forex", off: 35, note: "All challenge types", badge: "", link: "" },
  { name: "BrightFunded", short: "BF", color: "#f59e0b", market: "Forex", off: 20, note: "Crypto & forex", badge: "", link: "" },
  { name: "Funded Elite", short: "FE", color: "#ef4444", market: "Futures", off: 35, note: "Limited-time deal", badge: "Hot", link: "" },
];

// Lessons. For each one:
//   video: paste the YouTube link (or just the 11-character video ID). Leave "" until it's uploaded.
//   notes: the key notes shown on the right side of the pop-up. Edit these to match your videos.
const LESSONS = [
  { t: "Reading market structure like a pro", d: "Swing points, breaks of structure and how to define trend on any timeframe.", tag: "Structure", lvl: "b", date: "Nov 20", min: 18, video: "",
    notes: ["A swing high is a candle high with lower highs on both sides; a swing low is the mirror image.",
            "Uptrend = higher highs and higher lows. Downtrend = lower highs and lower lows.",
            "A break of structure (BOS) is a candle body closing beyond the last swing point in the trend's direction.",
            "A close through the opposite swing point is the first sign the trend may be changing.",
            "Mark structure on a higher timeframe first, then drop down to find entries."] },
  { t: "Where liquidity really sits", d: "Equal highs, session ranges and why price hunts stops before moving.", tag: "Liquidity", lvl: "i", date: "Nov 16", min: 22, video: "",
    notes: ["Liquidity is where stop orders cluster: above equal highs and below equal lows.",
            "Price often sweeps these levels before it reverses or continues.",
            "Previous day and week highs and lows are common targets.",
            "A sweep on its own is not an entry. Wait for confirmation back in your direction.",
            "Use liquidity as a target for your trade, not just as an entry trigger."] },
  { t: "The NY open playbook", d: "A simple model for the first 90 minutes of the New York session.", tag: "Sessions", lvl: "i", date: "Nov 12", min: 26, video: "",
    notes: ["The first 90 minutes after the open often carry the most volume and movement.",
            "Mark the pre-market high and low and the overnight range before the open.",
            "Wait for price to take one side of the range, then look for structure to shift back.",
            "Define your entry, stop and target before the open and stick to one setup.",
            "If there's no clear bias, skipping the session is a valid trade."] },
  { t: "Risk management for prop firms", d: "Position sizing around trailing drawdown so you never blow an eval.", tag: "Risk", lvl: "b", date: "Nov 8", min: 15, video: "",
    notes: ["Risk a fixed, small percentage of the account on every trade.",
            "Size the position from your stop distance, not from how much you want to make.",
            "Know your firm's rules: daily loss limit, max or trailing drawdown, consistency rules.",
            "A trailing drawdown moves up with your profits, so protect the buffer early.",
            "Stop trading for the day once you hit your daily loss limit."] },
  { t: "SMT divergence: NQ vs ES", d: "Using correlated markets to confirm reversals.", tag: "Liquidity", lvl: "a", date: "Nov 4", min: 20, video: "",
    notes: ["SMT divergence is when correlated markets (like NQ and ES) fail to confirm each other's highs or lows.",
            "If one market makes a new high and the other doesn't, that move is showing weakness.",
            "It works best at key levels or right after a liquidity sweep.",
            "Treat it as a confirmation tool, not a standalone signal.",
            "Always check the higher-timeframe bias before acting on it."] },
  { t: "Building a trading journal that works", d: "What to track, how to review, and turning data into rules.", tag: "Psychology", lvl: "b", date: "Oct 30", min: 12, video: "",
    notes: ["Log the setup, entry, stop, target, result and a screenshot for every trade.",
            "Record how you felt and whether you followed your rules.",
            "Review weekly and look for patterns in your wins and your losses.",
            "Turn each recurring mistake into one concrete rule.",
            "Track process (did I follow the plan?) as well as profit."] },
  { t: "Fair value gaps & imbalances", d: "When gaps act as support/resistance and when to ignore them.", tag: "Structure", lvl: "i", date: "Oct 26", min: 19, video: "",
    notes: ["A fair value gap forms when candles 1 and 3 don't overlap, leaving a gap across candle 2.",
            "Price often returns to rebalance the gap.",
            "Gaps in the direction of structure are more reliable than counter-trend ones.",
            "A candle closing through the gap invalidates it.",
            "Don't trade every gap. Pair them with structure and liquidity."] },
  { t: "Weekly recap: CPI week breakdown", d: "How the framework played out around a high-impact news week.", tag: "Recaps", lvl: "a", date: "Oct 22", min: 31, video: "",
    notes: ["Big news releases cause fast, unpredictable moves, and many traders stay out around the release.",
            "Mark your levels before the data, let the first spike happen, then look for a reaction at a key level.",
            "Spreads and slippage widen, so reduce your size.",
            "Review how the week's bias played out against your plan."] },
  { t: "Overtrading and how to stop it", d: "Rules, checklists and routines that keep you out of bad trades.", tag: "Psychology", lvl: "b", date: "Oct 18", min: 14, video: "",
    notes: ["Set a maximum number of trades per day.",
            "Use a written checklist. No checklist, no trade.",
            "Take a break after a loss before the next entry.",
            "Stop for the day when you hit your max loss or your target.",
            "Overtrading is usually emotional, so notice what triggers it."] },
];

const FAQS = [
  ["Is this for beginners?", "Yes. Start with the free lessons, which cover everything you need before joining. The mentorship builds on them with advanced material and live feedback."],
  ["What markets do you cover?", "The main focus is index futures (NQ, ES), with concepts that apply to forex, gold and crypto."],
  ["How does the free trial work?", "You get 7 days of member access so you can see if the mentorship is the right fit. Start it from the plans above. Checkout is handled by Whop."],
  ["Monthly or Lifetime?", "Monthly is $97 a month and you can cancel any time. Lifetime is a single $499 payment with no renewals."],
  ["How does 1-on-1 work?", "Fill out the short application. I'll review it and get back to you if it's a good fit."],
  ["When does the indicator launch?", "It's coming soon. Follow on YouTube and Discord to hear about the launch first."],
  ["Do you guarantee profits?", "No. Trading involves real risk and no one can guarantee results. The goal is to give you a clear process and the discipline to follow it."],
];
/* ===================================================================== */

$("#yr").textContent = new Date().getFullYear();

/* ---------- toast + copy ---------- */
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("show"), 2000); }
function copyCode() { return (navigator.clipboard ? navigator.clipboard.writeText(PROMO_CODE) : Promise.reject()).then(() => toast(`Code ${PROMO_CODE} copied`)).catch(() => toast(`Your code: ${PROMO_CODE}`)); }
document.addEventListener("click", e => {
  const c = e.target.closest(".copy"); if (c) { e.preventDefault(); copyCode(); return; }
  const a = e.target.closest(".claim");
  if (a) { if (a.getAttribute("href") === "#") { e.preventDefault(); toast("Deal link coming soon"); } else copyCode(); return; }
  const l = e.target.closest("a[data-link]");
  if (l && l.dataset.empty === "1" && l.dataset.fallback === "#") { e.preventDefault(); toast("Link coming soon"); }
});

/* ---------- editable links ---------- */
function applyLinks() {
  $$("[data-link]").forEach(a => {
    if (a.dataset.fallback == null) a.dataset.fallback = a.getAttribute("href") || "#";
    const v = safeUrl(LINKS[a.dataset.link]);
    if (v) { a.href = v; a.target = "_blank"; a.rel = "noopener"; a.dataset.empty = "0"; }
    else { a.href = a.dataset.fallback; a.removeAttribute("target"); a.dataset.empty = "1"; }
    if (a.hasAttribute("data-hide-empty") || a.closest(".socials")) a.style.display = v ? "" : "none";
  });
}

/* ---------- ticker + prop firms ---------- */
const items = FIRMS.map(f => `<span>${esc(f.name)} <b>${esc(f.off)}% OFF</b> · code ${esc(PROMO_CODE)}</span>`).join("");
$("#ticker").innerHTML = items + items;
function firmCard(f) {
  const link = safeUrl(f.link) || "#";
  const color = /^#[0-9a-f]{3,8}$/i.test(f.color) ? f.color : "#3a4157";
  return `<div class="firm">
    ${f.badge ? `<span class="badge ${String(f.badge).toLowerCase() === "hot" ? "hot" : ""}">${esc(f.badge)}</span>` : ""}
    <div class="firm-top"><div class="mono-logo" style="background:${color}">${esc(f.short || (f.name || "?").slice(0, 2).toUpperCase())}</div><div><h4>${esc(f.name)}</h4><div class="type">${esc(f.market)}</div></div></div>
    <div class="off grad-text">${esc(f.off)}%<small style="-webkit-text-fill-color:var(--muted)">off</small></div>
    <div class="note">${esc(f.note)}</div>
    <div class="row"><a class="btn btn-primary btn-sm claim" href="${esc(link)}" ${link !== "#" ? 'target="_blank" rel="noopener"' : ""}>Claim deal</a><button class="btn btn-ghost btn-sm copy">Copy code</button></div>
  </div>`;
}
let firmFilter = "All";
function renderFirms() {
  $("#homeFirms").innerHTML = FIRMS.slice(0, 4).map(firmCard).join("");
  const markets = ["All", ...new Set(FIRMS.map(f => f.market).filter(Boolean))];
  $("#firmFilters").innerHTML = markets.map(m => `<button class="chip ${m === firmFilter ? "on" : ""}" data-m="${esc(m)}">${esc(m)}</button>`).join("");
  $("#allFirms").innerHTML = FIRMS.filter(f => firmFilter === "All" || f.market === firmFilter).map(firmCard).join("");
  $$(".code-chip").forEach(c => c.firstChild.textContent = PROMO_CODE + " ");
  $$(".promo-code-text").forEach(c => c.textContent = PROMO_CODE);
}
$("#firmFilters").addEventListener("click", e => { const b = e.target.closest(".chip"); if (!b) return; firmFilter = b.dataset.m; renderFirms(); });
renderFirms();

/* ---------- lessons ---------- */
function ytId(s) {
  s = (s || "").trim(); if (!s) return "";
  if (/^[\w-]{11}$/.test(s)) return s;
  const m = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/);
  return m ? m[1] : "";
}
function thumb(seed) {
  let r = seed * 9301 + 49297, rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  let p = 90, out = "", w = 300 / 26;
  for (let i = 0; i < 26; i++) {
    const o = p, c = o + (rnd() - .47) * 22, h = Math.min(o, c) - rnd() * 10, l = Math.max(o, c) + rnd() * 10; p = c;
    const col = c < o ? "#2bd9a0" : "#ff4d6d", x = i * w + w / 2;
    out += `<line x1="${x}" x2="${x}" y1="${h}" y2="${l}" stroke="${col}" stroke-width="1"/><rect x="${x - w * .3}" y="${Math.min(o, c)}" width="${w * .6}" height="${Math.max(2, Math.abs(c - o))}" fill="${col}" rx="1"/>`;
  }
  return `<svg viewBox="0 0 300 160" preserveAspectRatio="none"><defs><linearGradient id="g${seed}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0c1426"/><stop offset="1" stop-color="#0e1016"/></linearGradient></defs><rect width="300" height="160" fill="url(#g${seed})"/>${out}</svg>`;
}
const lvlName = { b: "Beginner", i: "Intermediate", a: "Advanced" };
function lessonCard(l, i) {
  const id = ytId(l.video);
  const img = id ? `<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" onerror="this.remove()">` : "";
  return `<div class="lesson" data-i="${i}" role="button" tabindex="0" aria-label="Watch: ${esc(l.t)}"><div class="thumb">${thumb(i + 3)}${img}<div class="play"><span><svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff"><path d="M7 4l14 8-14 8z"/></svg></span></div></div>
  <div class="l-body"><div class="l-meta"><span class="lvl ${l.lvl}">${lvlName[l.lvl]}</span><span>${esc(l.tag)}</span><span>· ${l.min} min</span><span style="margin-left:auto">${esc(l.date)}</span></div>
  <h4>${esc(l.t)}</h4><p>${esc(l.d)}</p></div></div>`;
}
$("#homeLessons").innerHTML = LESSONS.slice(0, 3).map(lessonCard).join("");
const tags = ["All", ...new Set(LESSONS.map(l => l.tag))];
$("#lessonFilters").innerHTML = tags.map((t, i) => `<button class="chip ${i ? "" : "on"}" data-t="${esc(t)}">${esc(t)}</button>`).join("");
function renderLessons(t) { $("#allLessons").innerHTML = LESSONS.map((l, i) => ({ l, i })).filter(o => t === "All" || o.l.tag === t).map(o => lessonCard(o.l, o.i)).join(""); }
renderLessons("All");
$("#lessonFilters").addEventListener("click", e => { const b = e.target.closest(".chip"); if (!b) return; $$("#lessonFilters .chip").forEach(x => x.classList.toggle("on", x === b)); renderLessons(b.dataset.t); });

/* ---------- lesson pop-up (video + key notes) ---------- */
const lm = $("#lessonModal"); let cur = -1, lastFocus = null;
function openLesson(i) {
  if (i < 0 || i >= LESSONS.length) return;
  cur = i; const l = LESSONS[i], id = ytId(l.video);
  $("#lmFrame").innerHTML = id
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1" title="${esc(l.t)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
    : `<div class="lm-soon"><div><b>Video coming soon</b>This lesson is being recorded.<br>The key notes are ready on the right.</div></div>`;
  $("#lmMeta").innerHTML = `<span class="lvl ${l.lvl}">${lvlName[l.lvl]}</span><span>${esc(l.tag)}</span><span>· ${l.min} min</span>`;
  $("#lmTitle").textContent = l.t;
  $("#lmDesc").textContent = l.d;
  $("#lmNotes").innerHTML = (l.notes || []).map(n => `<li>${esc(n)}</li>`).join("");
  $("#lmPrev").disabled = i === 0; $("#lmNext").disabled = i === LESSONS.length - 1;
  if (!lm.classList.contains("show")) { lastFocus = document.activeElement; lm.classList.add("show"); document.body.style.overflow = "hidden"; }
  $(".lm-notes").scrollTop = 0; lm.querySelector(".lm-x").focus();
}
function closeLesson() {
  lm.classList.remove("show"); $("#lmFrame").innerHTML = ""; document.body.style.overflow = "";
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}
document.addEventListener("click", e => {
  const c = e.target.closest(".lesson[data-i]"); if (c) { openLesson(+c.dataset.i); return; }
  if (e.target.closest("[data-close]")) closeLesson();
});
document.addEventListener("keydown", e => {
  const c = e.target.closest && e.target.closest(".lesson[data-i]");
  if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openLesson(+c.dataset.i); return; }
  if (e.key === "Escape" && lm.classList.contains("show")) closeLesson();
});
lm.addEventListener("click", e => { if (e.target === lm) closeLesson(); });
$("#lmPrev").addEventListener("click", () => openLesson(cur - 1));
$("#lmNext").addEventListener("click", () => openLesson(cur + 1));

/* ---------- featured homepage video ---------- */
(function () {
  const frame = $("#featFrame"), btn = $("#featWatch"); if (!frame) return;
  const id = ytId(FEATURED_VIDEO);
  if (id) {
    frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0" title="Featured video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    btn.href = `https://www.youtube.com/watch?v=${id}`;
  } else {
    frame.innerHTML = `<div class="lm-soon"><div><div class="vf-play"><svg width="30" height="30" viewBox="0 0 24 24" fill="#fff"><path d="M8 5l12 7-12 7z"/></svg></div><b>Featured video coming soon</b>Check back shortly, or start with the free lessons.</div></div>`;
    const yt = safeUrl(LINKS.youtube);
    if (yt) btn.href = yt; else btn.style.display = "none";
  }
})();

/* ---------- 1-on-1 VSL page video ---------- */
(function () {
  const frame = $("#vslFrame"); if (!frame) return;
  const id = ytId(MENTOR_VSL);
  frame.innerHTML = id
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0" title="1-on-1 mentorship video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
    : `<div class="lm-soon"><div><div class="vf-play"><svg width="30" height="30" viewBox="0 0 24 24" fill="#fff"><path d="M8 5l12 7-12 7z"/></svg></div><b>Your video goes here</b>Add the YouTube link to MENTOR_VSL in site.js.</div></div>`;
})();

/* ---------- FAQ ---------- */
$("#faq").innerHTML = FAQS.map(f => `<div class="faq-item"><div class="faq-q">${esc(f[0])}<b>+</b></div><div class="faq-a"><p>${esc(f[1])}</p></div></div>`).join("");
$("#faq").addEventListener("click", e => { const q = e.target.closest(".faq-q"); if (q) q.parentElement.classList.toggle("open"); });

/* ---------- starfield background ---------- */
(function stars() {
  const cv = $("#stars"); if (!cv) return;
  const ctx = cv.getContext("2d"); if (!ctx) return;
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W = 0, H = 0, S = [];
  function size() {
    const d = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    S = Array.from({ length: Math.round(W * H / 9000) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.1 + .3, p: Math.random() * 6.28, s: Math.random() * .02 + .005, a: Math.random() * .5 + .35 }));
  }
  function draw(t) {
    ctx.clearRect(0, 0, W, H); ctx.fillStyle = "#cfe0ff";
    for (const s of S) { ctx.globalAlpha = Math.max(0, s.a * (reduce ? 1 : .55 + .45 * Math.sin(t * s.s * .06 + s.p))); ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill(); }
  }
  let last = 0;
  function loop(t) { if (!document.hidden && t - last > 33) { draw(t); last = t; } requestAnimationFrame(loop); }
  size(); draw(0);
  if (!reduce) requestAnimationFrame(loop);
  let rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { size(); draw(0); }, 150); });
})();

/* ---------- header: add a blurred bar once the page scrolls ---------- */
(function () {
  const nav = $("nav.top"); if (!nav) return;
  const f = () => nav.classList.toggle("scrolled", window.scrollY > 24);
  window.addEventListener("scroll", f, { passive: true }); f();
})();

/* ---------- routing ---------- */
const views = ["home", "education", "prop-firms", "mentorship", "mentorpage", "indicator"];
function route() {
  let h = location.hash.slice(1), anchor = null;
  if (h === "plans") { anchor = h; h = "mentorship"; }
  if (!views.includes(h)) h = "home";
  $$(".view").forEach(v => v.classList.toggle("on", v.id === "v-" + h));
  $$(".links a").forEach(a => a.classList.toggle("active", a.dataset.v === h));
  $("#links").classList.remove("open");
  if (lm.classList.contains("show")) closeLesson();
  if (anchor) setTimeout(() => document.getElementById(anchor).scrollIntoView({ behavior: "smooth" }), 50); else window.scrollTo(0, 0);
  observe();
}
window.addEventListener("hashchange", route);
$("#burger").addEventListener("click", () => $("#links").classList.toggle("open"));

let io;
function observe() {
  if (!("IntersectionObserver" in window)) { $$(".reveal").forEach(e => e.classList.add("in")); return; }
  io && io.disconnect();
  io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .12 });
  $$(".view.on .reveal:not(.in)").forEach(e => io.observe(e));
}
applyLinks();
route();
})();
