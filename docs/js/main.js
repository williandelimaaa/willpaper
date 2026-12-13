/* Willpaper — site. Sem bibliotecas, sem rastreamento, nada é enviado para fora. */
(function () {
  "use strict";
  var D = document, root = D.documentElement;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia && matchMedia("(hover:hover) and (pointer:fine)").matches;
  var $ = function (s, c) { return (c || D).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || D).querySelectorAll(s)); };
  root.classList.add("js");

  /* ---------- idioma ---------- */
  var TITLES = {
    pt: "Willpaper — Sua tela, do seu jeito. Editor de wallpaper para Windows 11",
    en: "Willpaper — Your screen, your way. Wallpaper editor for Windows 11"
  };
  function setLang(l, save) {
    root.classList.toggle("en", l === "en");
    root.lang = l === "en" ? "en" : "pt-BR";
    D.title = TITLES[l];
    $$("[data-alt-pt]").forEach(function (el) { el.alt = el.getAttribute("data-alt-" + l) || ""; });
    $$(".lang button").forEach(function (b) { b.classList.toggle("on", b.dataset.l === l); b.setAttribute("aria-pressed", b.dataset.l === l); });
    if (save) { try { localStorage.setItem("wp-lang", l); } catch (e) {} }
  }
  var saved = null;
  try { saved = localStorage.getItem("wp-lang"); } catch (e) {}
  var qs = /[?&]lang=(en|pt)/.exec(location.search);
  setLang(qs ? qs[1] : (saved || ((navigator.language || "pt").toLowerCase().indexOf("pt") === 0 ? "pt" : "en")), false);
  $$(".lang button").forEach(function (b) { b.addEventListener("click", function () { setLang(b.dataset.l, true); }); });

  /* ---------- navegação, progresso, menu ---------- */
  var nav = $(".nav"), prog = $("#prog"), hero = $(".hero");
  var mock = $(".mock .main"), floats = $$(".mock .fl");
  var ticking = false;
  function onScroll() {
    var y = window.scrollY || 0, h = root.scrollHeight - window.innerHeight;
    nav.classList.toggle("on", y > 12);
    prog.style.transform = "scaleX(" + (h > 0 ? y / h : 0) + ")";
    if (!reduce && mock && y < window.innerHeight * 1.4) {
      var p = Math.min(1, y / (window.innerHeight * 0.55));
      mock.style.transform = "rotateX(" + (14 * (1 - p)).toFixed(2) + "deg) translateY(" + (30 * (1 - p)).toFixed(1) + "px) scale(" + (0.94 + 0.06 * p).toFixed(3) + ")";
      floats.forEach(function (f, i) { f.style.marginTop = (-(y * (0.05 + i * 0.03))).toFixed(1) + "px"; });
    }
    ticking = false;
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  var burger = $(".burger"), menu = $(".menu");
  function closeMenu() { menu.classList.remove("on"); burger.setAttribute("aria-expanded", "false"); }
  burger.addEventListener("click", function () { var o = menu.classList.toggle("on"); burger.setAttribute("aria-expanded", o); });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", closeMenu); });

  /* ---------- revelar ao rolar ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }) : null;
  $$(".rv").forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });

  /* ---------- slideshow do topo ---------- */
  var hs = $$(".hero-bg .hs"), hi = 0;
  function loadHs(i) { var im = $("img", hs[i]); if (im && im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } }
  window.addEventListener("load", function () { for (var i = 1; i < hs.length; i++) loadHs(i); });
  if (hs.length > 1 && !reduce) {
    setInterval(function () {
      if (D.hidden || window.scrollY > window.innerHeight * 1.2) return;
      hs[hi].classList.remove("on"); hi = (hi + 1) % hs.length; loadHs(hi); hs[hi].classList.add("on");
    }, 6500);
  }

  /* ---------- brilho do mouse no topo ---------- */
  var glow = $(".glow");
  if (glow && fine && !reduce) {
    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      glow.style.left = (e.clientX - r.left) + "px"; glow.style.top = (e.clientY - r.top) + "px";
    });
  }

  /* ---------- tilt 3D e brilho nos cartões ---------- */
  if (fine && !reduce) {
    $$(".tilt").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = "perspective(1000px) rotateY(" + (x * 7).toFixed(2) + "deg) rotateX(" + (-y * 7).toFixed(2) + "deg) translateZ(0)";
      });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });
  }
  $$(".tile").forEach(function (t) {
    t.addEventListener("mousemove", function (e) {
      var r = t.getBoundingClientRect();
      t.style.setProperty("--mx", (e.clientX - r.left) + "px"); t.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  /* ---------- abas com slides que deslizam ---------- */
  $$("[data-tabs]").forEach(function (box) {
    var tabs = $$(".tab", box), slides = $$("[data-slide]", box), texts = $$(".tab-text p", box);
    var cur = 0, timer = null, auto = parseInt(box.dataset.auto || "0", 10), visible = false, stopped = false;
    function show(n) {
      cur = n;
      tabs.forEach(function (t, i) { t.classList.toggle("on", i === n); t.setAttribute("aria-selected", i === n); });
      slides.forEach(function (s, i) { s.classList.toggle("on", i === n); s.classList.toggle("before", i < n); });
      texts.forEach(function (p, i) { p.classList.toggle("on", i === n); });
    }
    function loop() { clearInterval(timer); if (auto && visible && !stopped && !reduce) timer = setInterval(function () { show((cur + 1) % tabs.length); }, auto); }
    tabs.forEach(function (t, i) { t.addEventListener("click", function () { stopped = true; clearInterval(timer); show(i); }); });
    show(0);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; loop(); }, { threshold: 0.35 }).observe(box);
    }
  });

  /* ---------- máscara: na frente / atrás ---------- */
  var ms = $(".mscene"), sw = $(".sw"), lblF = $(".lbl-f"), lblB = $(".lbl-b");
  if (ms && sw) {
    var mStop = false, mVisible = false, mTimer = null;
    var setM = function (back) {
      ms.dataset.state = back ? "back" : "front"; sw.setAttribute("aria-checked", back ? "true" : "false");
      lblF.classList.toggle("on", !back); lblB.classList.toggle("on", back);
    };
    sw.addEventListener("click", function () { mStop = true; clearInterval(mTimer); setM(sw.getAttribute("aria-checked") !== "true"); });
    [lblF, lblB].forEach(function (l, i) { l.addEventListener("click", function () { mStop = true; clearInterval(mTimer); setM(i === 1); }); });
    setM(false);
    if ("IntersectionObserver" in window && !reduce) {
      new IntersectionObserver(function (es) {
        mVisible = es[0].isIntersecting; clearInterval(mTimer);
        if (mVisible && !mStop) mTimer = setInterval(function () { setM(sw.getAttribute("aria-checked") !== "true"); }, 3400);
      }, { threshold: 0.4 }).observe(ms);
    }
  }

  /* ---------- ampliar imagem ---------- */
  var lb = $(".lb"), lbi = $("img", lb);
  function closeLb() { lb.classList.remove("on"); }
  $$(".zoom").forEach(function (im) {
    im.addEventListener("click", function () { lbi.src = im.currentSrc || im.src; lbi.alt = im.alt; lb.classList.add("on"); });
  });
  lb.addEventListener("click", closeLb);
  D.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeLb(); closeMenu(); } });
})();
