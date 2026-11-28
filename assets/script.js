/* ==========================================================
   HYYWA – TRAVEL & CARE – shared script for every page
   ----------------------------------------------------------
   CHANGE PHONE NUMBERS HERE
   Use full international format, digits only (no +, spaces or dashes).
   Maldives: Mohamed Rashid. Kochi: Abdul Samad. Oman: Muscat office.
   ========================================================== */
const CONFIG = {
  maldives: "9607360733",
  kochi: "919207360733",  // Abdul Samad, Kochi office
  oman: "96894892023"     // Oman office, Al Hosn Street, Quriyat, Muscat
};

function waNumber(office){
  return CONFIG[office] || CONFIG.maldives;
}
function waLink(office, text){
  return "https://wa.me/" + waNumber(office) + "?text=" + encodeURIComponent(text || "");
}

// All WhatsApp links (any element with class js-wa)
document.querySelectorAll(".js-wa").forEach(a => {
  a.href = waLink(a.dataset.office, a.dataset.msg);
  a.target = "_blank";
  a.rel = "noopener";
});


// Highlight current page in the menu
const page = document.body.dataset.page;
document.querySelectorAll('[data-nav="' + page + '"]').forEach(a => a.classList.add("active"));

// Header style on scroll
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, {passive:true}); onScroll();

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
menuBtn.addEventListener("click", () => {
  const open = document.body.classList.toggle("menu-open");
  menuBtn.setAttribute("aria-expanded", open);
});
document.querySelectorAll("#mobileMenu a").forEach(a => a.addEventListener("click", () => {
  document.body.classList.remove("menu-open");
  menuBtn.setAttribute("aria-expanded", "false");
}));

// Floating WhatsApp chooser
const waPop = document.getElementById("waPop");
document.getElementById("waFloat").addEventListener("click", e => { e.stopPropagation(); waPop.classList.toggle("open"); });
document.addEventListener("click", e => { if (!waPop.contains(e.target)) waPop.classList.remove("open"); });

// Itinerary tabs (itineraries page). Link to e.g. itineraries.html#kerala to open a tab.
function showTab(name){
  if (!document.getElementById("tab-" + name)) return;
  document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.dataset.tab === name));
  document.querySelectorAll(".panel").forEach(p => p.classList.toggle("active", p.id === "tab-" + name));
}
document.querySelectorAll(".tab").forEach(t => t.addEventListener("click", () => {
  showTab(t.dataset.tab);
  history.replaceState(null, "", "#" + t.dataset.tab);
}));
if (location.hash) {
  const name = location.hash.slice(1);
  if (document.getElementById("tab-" + name)) {
    showTab(name);
    const tabs = document.querySelector(".tabs");
    if (tabs) setTimeout(() => tabs.scrollIntoView({block:"start"}), 50);
  }
}

// Contact form: preselect "Interested in" from contact.html?interest=...
const interest = document.getElementById("fInterest");
if (interest) {
  const want = new URLSearchParams(location.search).get("interest");
  if (want && [...interest.options].some(o => o.value === want)) interest.value = want;
}

// Enquiry form -> opens WhatsApp with the details filled in
const form = document.getElementById("enquiryForm");
if (form) form.addEventListener("submit", e => {
  e.preventDefault();
  const name = form.name.value.trim(), phone = form.phone.value.trim();
  if (!name || !phone) {
    const bad = name ? form.phone : form.name;
    bad.style.borderColor = "#d9534f"; bad.focus();
    return;
  }
  const choice = form.interest.value;
  const office = /^Oman/.test(choice) ? "oman" : /^(Maldives|Itinerary - (Maldives|Thoddoo))/.test(choice) ? "maldives" : "kochi";
  const lines = [
    "Hello Hyywa, I would like to make an enquiry.",
    "",
    "Name: " + name,
    "Phone: " + phone,
    "Interested in: " + choice,
    "Travel dates: " + (form.dates.value.trim() || "Not decided yet"),
    "Message: " + (form.message.value.trim() || "-")
  ];
  window.open(waLink(office, lines.join("\n")), "_blank", "noopener");
});

// Reveal on scroll
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
  }), {threshold:.1, rootMargin:"0px 0px -40px 0px"});
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach(el => el.classList.add("in"));
}

const yr = document.getElementById("year");
if (yr) yr.textContent = new Date().getFullYear();

// Home slideshow (auto-plays every 6 seconds, pauses on hover, swipe on phones)
(function(){
  const wrap = document.getElementById("heroSlides");
  if (!wrap) return;
  const slides = [...wrap.querySelectorAll(".hero-slide")];
  const dots = document.getElementById("slideDots");
  const cap = document.getElementById("slideCap");
  let i = 0, timer = null;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  slides.forEach((s, n) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", "Show photo " + (n + 1));
    b.addEventListener("click", () => { go(n); restart(); });
    dots.appendChild(b);
  });
  function go(n){
    slides[i].classList.remove("active");
    i = (n + slides.length) % slides.length;
    const s = slides[i];
    const img = s.querySelector("img");
    if (img.loading === "lazy") img.loading = "eager";
    s.classList.add("active");
    [...dots.children].forEach((d, k) => d.classList.toggle("active", k === i));
    const fc = s.querySelector("figcaption");
    if (cap && fc) cap.textContent = fc.textContent;
    // warm up the next image
    const nx = slides[(i + 1) % slides.length].querySelector("img");
    if (nx.loading === "lazy") nx.loading = "eager";
  }
  function restart(){ clearInterval(timer); if (!reduce) timer = setInterval(() => go(i + 1), 6000); }
  document.getElementById("slidePrev").addEventListener("click", () => { go(i - 1); restart(); });
  document.getElementById("slideNext").addEventListener("click", () => { go(i + 1); restart(); });
  const hero = wrap.parentElement;
  hero.addEventListener("mouseenter", () => clearInterval(timer));
  hero.addEventListener("mouseleave", restart);
  let x0 = null;
  hero.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, {passive:true});
  hero.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) { go(dx < 0 ? i + 1 : i - 1); restart(); }
    x0 = null;
  });
  go(0); restart();
})();

// Home video: stay still for visitors who prefer reduced motion
(function(){
  const v = document.querySelector(".hero-video video");
  if (!v) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { v.pause(); v.removeAttribute("autoplay"); }
})();

// Scroll progress bar, back-to-top button
(function(){
  const bar = document.createElement("div"); bar.className = "scroll-progress"; document.body.appendChild(bar);
  const top = document.createElement("button"); top.className = "to-top"; top.type = "button"; top.setAttribute("aria-label", "Back to top");
  top.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>';
  top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.body.appendChild(top);
  const update = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (h > 0 ? Math.min(window.scrollY / h, 1) : 0) + ")";
    top.classList.toggle("show", window.scrollY > 700);
  };
  window.addEventListener("scroll", update, { passive: true }); update();
})();

// Count-up numbers (home page)
(function(){
  const nums = document.querySelectorAll("[data-count]");
  if (!nums.length || !("IntersectionObserver" in window)) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    io.unobserve(en.target);
    const el = en.target, end = +el.dataset.count, t0 = performance.now(), dur = 1400;
    const step = t => { const p = Math.min((t - t0) / dur, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    el.textContent = "0"; requestAnimationFrame(step);
  }), { threshold: .6 });
  nums.forEach(n => io.observe(n));
})();
