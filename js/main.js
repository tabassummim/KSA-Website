/* Shared header, footer, cards and the post viewer. */
const ICONS = {
  facebook:'<svg viewBox="0 0 24 24"><path d="M14 8V6.2c0-.8.2-1.2 1.4-1.2H17V2h-2.6C11.4 2 10.5 3.6 10.5 6v2H8v3h2.5v11H14V11h2.6l.4-3z"/></svg>',
  instagram:'<svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 8.2a3.2 3.2 0 110-6.4 3.2 3.2 0 010 6.4zM17.3 5.5a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4zM12 2c-2.7 0-3 0-4.1.1C4.3 2.3 2.3 4.3 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.2 3.6 2.2 5.6 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c3.6-.2 5.6-2.2 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.2-3.6-2.2-5.6-5.8-5.8C15 2 14.7 2 12 2zm0 1.8c2.7 0 3 0 4 .1 2.7.1 4 1.4 4.1 4.1.1 1 .1 1.3.1 4s0 3-.1 4c-.1 2.7-1.4 4-4.1 4.1-1 .1-1.3.1-4 .1s-3 0-4-.1c-2.7-.1-4-1.4-4.1-4.1-.1-1-.1-1.3-.1-4s0-3 .1-4C4 5.3 5.3 4 8 3.9c1-.1 1.3-.1 4-.1z"/></svg>',
  youtube:'<svg viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31 31 0 000 12a31 31 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31 31 0 0024 12a31 31 0 00-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>',
  tiktok:'<svg viewBox="0 0 24 24"><path d="M19.6 6.7a4.8 4.8 0 01-3.8-4.2V2h-3.4v13.6a2.9 2.9 0 11-2-2.7V9.4a6.3 6.3 0 105.4 6.2V8.8a8.2 8.2 0 004.8 1.5V6.9l-1-.2z"/></svg>'
};
ICONS.email = '<svg viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4.2l-8 5-8-5V6l8 5 8-5v2.2z"/></svg>';
const NAMES ={facebook:"Facebook",instagram:"Instagram",youtube:"YouTube",tiktok:"TikTok"};
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const socialRow = () => `<div class="socials">${Object.keys(NAMES).map(k =>
  `<a class="soc" href="${SOCIAL[k]}" target="_blank" rel="noopener" aria-label="${NAMES[k]}" title="${NAMES[k]}">${ICONS[k]}</a>`).join("")}</div>`;
const pixels = n => `<div class="pixels" aria-hidden="true">${Array.from({length:n},(_,i)=>
  `<i style="left:${i%2 ? 84+(i*7)%13 : 1+(i*5)%10}%;top:${(i*53+11)%88}%"></i>`).join("")}</div>`;

function chrome(){
  const page = document.body.dataset.page;
  const link = (href,label,key) => `<a href="${href}" class="${page===key?"on":""}">${label}</a>`;
  document.body.insertAdjacentHTML("afterbegin", `
  <header class="top"><div class="wrap nav">
    <a class="brand" href="index.html"><img src="assets/logo.jpg" alt="">
      <span>Knowledge &amp; Skill<small>ACADEMY</small></span></a>
    <button class="burger" aria-label="Menu" onclick="this.nextElementSibling.classList.toggle('open')">☰</button>
    <nav class="menu">${link("index.html","Home","home")}${link("articles.html","Articles","articles")}${link("videos.html","Video Library","videos")}${link("contact.html","Contact","contact")}</nav>
  </div></header>`);
  document.body.insertAdjacentHTML("beforeend", `
  <footer><div class="wrap foot">
    <a class="brand" href="index.html"><img src="assets/logo.jpg" alt=""><span>Knowledge &amp; Skill Academy<small>WE TALK ABOUT YOUR GROWTH.</small></span></a>
    ${socialRow()}
    <div class="copy">© ${new Date().getFullYear()} Knowledge &amp; Skill Academy</div>
  </div></footer>`);
  document.querySelectorAll("[data-socials]").forEach(el => el.innerHTML = socialRow());
  document.querySelectorAll("[data-pixels]").forEach(el => el.insertAdjacentHTML("afterbegin", pixels(+el.dataset.pixels || 10)));
}

function videoCard(v){
  const hsc = v.channel === "hsc";
  const href = v.url || (hsc ? HSC_CHANNEL.youtube : SOCIAL.youtube);
  return `<a class="card ${v.shape} reveal" href="${href}" target="_blank" rel="noopener">
    <div class="thumb"><img src="${v.thumb}" alt="${esc(v.title)}" loading="lazy"><span class="badge">${esc(v.tag)}</span><div class="play"><i></i></div></div>
    <div class="meta"><h3>${esc(v.title)}</h3><div class="sub">${hsc ? esc(HSC_CHANNEL.name) : esc(v.topic)} · Watch on YouTube</div></div></a>`;
}
function hscBanner(){
  const H = HSC_CHANNEL;
  return `<div class="subch reveal"><img src="${H.logo}" alt="${esc(H.name)} logo">
    <div><div class="eyebrow">Our sub-channel</div><h3>${esc(H.name)}</h3><p>HSC Physics 2nd Paper, topic by topic.</p></div>
    <div class="socials"><a class="soc" href="${H.youtube}" target="_blank" rel="noopener" aria-label="YouTube" title="YouTube">${ICONS.youtube}</a><a class="soc" href="${H.facebook}" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook">${ICONS.facebook}</a></div></div>`;
}
function postCard(a){
  return `<div class="card post reveal" role="button" tabindex="0" data-open="${a.id}">
    <div class="thumb"><img src="assets/articles/${a.id}/01.jpg" alt="${esc(a.title)}" loading="lazy">
      <span class="badge">${esc(a.topic)}</span>${a.slides>1?`<span class="count">⧉ ${a.slides}</span>`:""}</div>
    <div class="meta"><h3 lang="${a.lang}">${esc(a.title)}</h3><div class="sub">${a.lang==="bn"?"বাংলা":"English"} · ${a.slides>1?a.slides+" slides":"Post"}</div></div></div>`;
}

/* ---------- post viewer ---------- */
let cur = null, idx = 0;
function buildViewer(){
  document.body.insertAdjacentHTML("beforeend", `<div class="viewer" id="viewer" aria-modal="true" role="dialog">
    <button class="close" aria-label="Close">✕</button>
    <div class="vbox"><div class="slider"><img id="vimg" alt=""><button class="arrow l" aria-label="Previous">‹</button><button class="arrow r" aria-label="Next">›</button><div class="dots"></div></div>
    <div class="vtext" id="vtext"></div></div></div>`);
  const V = document.getElementById("viewer");
  V.querySelector(".close").onclick = closeViewer;
  V.onclick = e => { if (e.target === V) closeViewer(); };
  V.querySelector(".l").onclick = () => go(-1);
  V.querySelector(".r").onclick = () => go(1);
  document.addEventListener("keydown", e => { if (!V.classList.contains("open")) return;
    if (e.key==="Escape") closeViewer(); if (e.key==="ArrowRight") go(1); if (e.key==="ArrowLeft") go(-1); });
  let x0 = null; const s = V.querySelector(".slider");
  s.addEventListener("touchstart", e => x0 = e.touches[0].clientX, {passive:true});
  s.addEventListener("touchend", e => { if (x0===null) return; const d = e.changedTouches[0].clientX - x0; if (Math.abs(d)>40) go(d<0?1:-1); x0=null; });
  document.addEventListener("click", e => { const c = e.target.closest("[data-open]"); if (c) openViewer(c.dataset.open); });
  document.addEventListener("keydown", e => { const c = e.target.closest && e.target.closest("[data-open]"); if (c && e.key==="Enter") openViewer(c.dataset.open); });
}
function openViewer(id){
  cur = ARTICLES.find(a => a.id === id); if (!cur) return; idx = 0;
  const V = document.getElementById("viewer");
  V.querySelector(".dots").innerHTML = cur.slides>1 ? Array.from({length:cur.slides},(_,i)=>`<b data-i="${i}"></b>`).join("") : "";
  V.querySelectorAll(".dots b").forEach(b => b.onclick = () => { idx = +b.dataset.i; show(); });
  V.querySelectorAll(".arrow").forEach(b => b.style.display = cur.slides>1 ? "" : "none");
  document.getElementById("vtext").innerHTML = `<div class="eyebrow">${esc(cur.topic)}</div>
    <h2 lang="${cur.lang}">${esc(cur.title)}</h2>
    ${cur.intro?`<p lang="${cur.lang}">${esc(cur.intro)}</p>`:""}
    ${cur.points.length?`<ol lang="${cur.lang}">${cur.points.map(p=>`<li>${esc(p)}</li>`).join("")}</ol>`:""}
    ${cur.tags?`<div class="tags">${esc(cur.tags)}</div>`:""}
    <p style="margin-top:20px"><a class="btn ghost" href="${SOCIAL.facebook}" target="_blank" rel="noopener">See more on Facebook</a></p>`;
  show(); V.classList.add("open"); document.body.style.overflow = "hidden";
  history.replaceState(null, "", "#" + id);
}
function show(){
  const n = String(idx+1).padStart(2,"0");
  document.getElementById("vimg").src = `assets/articles/${cur.id}/${n}.jpg`;
  document.getElementById("vimg").alt = `${cur.title}, slide ${idx+1}`;
  document.querySelectorAll(".dots b").forEach((b,i) => b.classList.toggle("on", i===idx));
}
function go(d){ if (!cur || cur.slides<2) return; idx = (idx + d + cur.slides) % cur.slides; show(); }
function closeViewer(){ document.getElementById("viewer").classList.remove("open"); document.body.style.overflow = ""; history.replaceState(null,"",location.pathname); }

/* ---------- reveal on scroll ---------- */
function reveal(){
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target);} }), {threshold:.08});
  document.querySelectorAll(".reveal:not(.in)").forEach(el => io.observe(el));
}

chrome();
