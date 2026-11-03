/* Burundi Star Coffee — interactions & cinematic motion.
   Everything works without this file; it layers motion and conveniences on top. */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  root.classList.add("js");

  /* ---------- header: solid after scroll, hides on scroll down ---------- */
  var header = $(".site-header"), orderBar = $(".order-bar"), lastY = window.scrollY;
  function onScroll() {
    var y = window.scrollY;
    if (header) {
      header.classList.toggle("is-solid", y > 40);
      if (!doc.body.classList.contains("menu-open")) header.classList.toggle("is-hidden", y > 400 && y > lastY + 4);
      if (y < lastY - 4) header.classList.remove("is-hidden");
    }
    if (orderBar) orderBar.classList.toggle("is-visible", y > window.innerHeight * 0.6);
    lastY = y;
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- full-screen menu ---------- */
  var toggle = $(".menu-toggle"), panel = $(".menu-panel");
  function setMenu(open) {
    doc.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".label").textContent = open ? "Close" : "Menu";
    panel.setAttribute("aria-hidden", String(!open));
    if (open) { header.classList.remove("is-hidden"); setTimeout(function () { var a = $("a", panel); a && a.focus(); }, 300); }
    else toggle.focus();
  }
  if (toggle && panel) {
    toggle.addEventListener("click", function () { setMenu(!doc.body.classList.contains("menu-open")); });
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape" && doc.body.classList.contains("menu-open")) setMenu(false); });
    panel.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      var f = $$("a, button", panel).concat([toggle]); var i = f.indexOf(doc.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); toggle.focus(); }
      else if (!e.shiftKey && doc.activeElement === toggle) { e.preventDefault(); f[0].focus(); }
    });
  }

  /* ---------- page transitions (curtain), skipped when the browser does view transitions ---------- */
  var curtain = $(".curtain");
  var hasVT = "onpagereveal" in window;
  if (curtain && !reduce && !hasVT) {
    doc.addEventListener("click", function (e) {
      var a = e.target.closest("a"); if (!a) return;
      var href = a.getAttribute("href") || "";
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || a.target === "_blank" || a.hasAttribute("download")) return;
      if (!/\.html$|^\.\/$/.test(href.split("#")[0]) || href.charAt(0) === "#") return;
      e.preventDefault();
      curtain.classList.add("is-leaving");
      setTimeout(function () { window.location.href = a.href; }, 480);
    });
    window.addEventListener("pageshow", function () { curtain.classList.remove("is-leaving"); });
  }

  /* ---------- open-now status (America/New_York) ---------- */
  function nyNow() {
    var parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
    var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
    var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { day: days[o.weekday], mins: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10) };
  }
  var hoursData = window.BSC_HOURS || [];
  if (hoursData.length) {
    var now = nyNow(), today = hoursData[now.day];
    $$("[data-day='" + now.day + "']").forEach(function (tr) { tr.classList.add("is-today"); });
    $$(".status").forEach(function (el) {
      var open = today && today.open != null && now.mins >= today.open && now.mins < today.close;
      el.classList.toggle("is-open", !!open);
      el.textContent = open ? "Open now · until " + today.closeLabel : (today && today.open != null && now.mins < today.open ? "Opens today at " + today.openLabel : "Closed now");
    });
  }

  /* ---------- copy to clipboard ---------- */
  $$("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      var done = function () { var t = btn.textContent; btn.textContent = "Copied"; setTimeout(function () { btn.textContent = t; }, 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { selectText(btn.previousElementSibling); });
      else selectText(btn.previousElementSibling);
    });
  });
  function selectText(el) { if (!el) return; var r = doc.createRange(); r.selectNodeContents(el); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); }

  /* ---------- menu tabs (ARIA tabs) ---------- */
  $$("[role='tablist']").forEach(function (list) {
    var tabs = $$("[role='tab']", list);
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1;
        var p = doc.getElementById(t.getAttribute("aria-controls")); if (p) p.hidden = !on;
      });
      if (focus) tab.focus();
      var panel = doc.getElementById(tab.getAttribute("aria-controls"));
      if (panel && window.gsap && !reduce) gsap.from($$("li", panel), { y: 18, opacity: 0, duration: 0.6, stagger: 0.04, ease: "power3.out", clearProps: "all" });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t); });
      t.addEventListener("keydown", function (e) {
        var k = e.key, n = null;
        if (k === "ArrowRight") n = tabs[(i + 1) % tabs.length]; else if (k === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (k === "Home") n = tabs[0]; else if (k === "End") n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
  });

  /* ---------- coffee configurator ---------- */
  var config = $("#coffee-config");
  if (config) {
    var out = $("#config-output");
    var update = function () {
      var v = function (n) { var el = $("input[name='" + n + "']:checked", config); return el ? el.value : ""; };
      out.textContent = v("caffeine") + " · " + v("grind") + " · " + v("size");
      $$(".products").forEach(function (g) { g.classList.add("has-config"); });
      $$(".product").forEach(function (p) { p.classList.toggle("is-match", p.dataset.caffeine === v("caffeine")); });
    };
    config.addEventListener("change", update); update();
  }

  /* ---------- product card tilt ---------- */
  if (!reduce && window.matchMedia("(pointer: fine)").matches) {
    $$(".product").forEach(function (card) {
      var media = $(".product__media", card); if (!media) return;
      card.addEventListener("pointermove", function (e) {
        var r = media.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        media.style.setProperty("--ry", (x * 8).toFixed(2) + "deg"); media.style.setProperty("--rx", (-y * 8).toFixed(2) + "deg");
      });
      card.addEventListener("pointerleave", function () { media.style.setProperty("--ry", "0deg"); media.style.setProperty("--rx", "0deg"); });
    });
    /* magnetic primary buttons */
    $$(".btn--solid").forEach(function (b) {
      b.addEventListener("pointermove", function (e) { var r = b.getBoundingClientRect(); b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.12).toFixed(1) + "px," + ((e.clientY - r.top - r.height / 2) * 0.2).toFixed(1) + "px)"; });
      b.addEventListener("pointerleave", function () { b.style.transform = ""; });
    });
  }

  /* ---------- gallery filters + lightbox ---------- */
  var tiles = $$(".tile");
  $$(".filters [data-filter]").forEach(function (btn, _, all) {
    btn.addEventListener("click", function () {
      var f = btn.dataset.filter;
      all.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      tiles.forEach(function (t) { t.hidden = !(f === "all" || t.dataset.cat === f); });
      var shown = tiles.filter(function (t) { return !t.hidden; });
      var count = $("#gallery-count"); if (count) count.textContent = shown.length + " of " + tiles.length + " frames";
      if (window.gsap && !reduce) gsap.from(shown, { y: 30, opacity: 0, duration: 0.7, stagger: 0.04, ease: "power3.out", clearProps: "all" });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  });
  var box = $("#lightbox");
  if (box && tiles.length) {
    var idx = 0, plate = $(".plate", box), cap = $("#lightbox-caption"), cnt = $("#lightbox-count");
    var visibleTiles = function () { return tiles.filter(function (t) { return !t.hidden; }); };
    var show = function (i) {
      var list = visibleTiles(); idx = (i + list.length) % list.length; var src = $(".plate", list[idx]);
      plate.dataset.art = src.dataset.art; plate.dataset.seed = src.dataset.seed || "3"; plate.dataset.opts = src.dataset.opts || "{}";
      if (plate.__img) { plate.__img.remove(); plate.__img = null; }
      plate.dataset.photo = src.dataset.photo || ""; plate.setAttribute("aria-label", src.getAttribute("aria-label") || "");
      cap.textContent = list[idx].dataset.caption; cnt.textContent = (idx + 1) + " / " + list.length;
      requestAnimationFrame(function () { window.BSCPlates && BSCPlates.paint(plate); });
      if (window.gsap && !reduce) gsap.fromTo(plate, { opacity: 0.2, scale: 1.02 }, { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" });
    };
    tiles.forEach(function (t) {
      t.addEventListener("click", function () { if (typeof box.showModal !== "function") return; box.showModal(); show(visibleTiles().indexOf(t)); });
    });
    $("[data-lb='prev']", box).addEventListener("click", function () { show(idx - 1); });
    $("[data-lb='next']", box).addEventListener("click", function () { show(idx + 1); });
    $("[data-lb='close']", box).addEventListener("click", function () { box.close(); });
    box.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") show(idx + 1); if (e.key === "ArrowLeft") show(idx - 1); });
    box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
    var sx = 0; box.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (e) { var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); });
  }

  /* ---------- click-to-load map (no third-party request until asked) ---------- */
  $$("[data-map-embed]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var wrap = btn.closest(".map"), f = doc.createElement("iframe");
      f.src = btn.getAttribute("data-map-embed"); f.title = "Map showing Burundi Star Coffee, 261 St. John Street, Portland, Maine";
      f.loading = "lazy"; f.referrerPolicy = "no-referrer-when-downgrade"; f.allowFullscreen = true;
      wrap.appendChild(f); btn.remove();
    });
  });

  var yr = $("#year"); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- GSAP choreography ---------- */
  if (reduce || !window.gsap) return;
  gsap.registerPlugin(window.ScrollTrigger);
  var ease = "expo.out";

  // hero entrance
  var hero = $(".hero");
  if (hero) {
    var tl = gsap.timeline({ defaults: { ease: ease } });
    tl.from($$(".hero__art", hero), { scale: 1.12, opacity: 0, duration: 2.4 }, 0)
      .from($$(".hero .eyebrow", hero), { opacity: 0, x: -20, duration: 1.2 }, 0.3)
      .from($$("h1 .line > span", hero), { yPercent: 115, rotate: 2, duration: 1.5, stagger: 0.12 }, 0.35)
      .from($$(".lede, .row, .coords", hero), { opacity: 0, y: 24, duration: 1.2, stagger: 0.12 }, 0.9);
    // cinematic scroll-out: artwork drifts and the copy lifts away
    gsap.to($(".hero__art", hero), { yPercent: 14, scale: 1.06, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
    gsap.to($(".hero__content", hero), { yPercent: -18, opacity: 0.1, ease: "none", scrollTrigger: { trigger: hero, start: "35% top", end: "bottom top", scrub: true } });
  }

  // headline line reveals outside the hero
  $$("[data-split]").forEach(function (h) {
    if (h.closest(".hero")) return;
    gsap.from($$(".line > span", h), { yPercent: 110, duration: 1.3, stagger: 0.1, ease: ease, scrollTrigger: { trigger: h, start: "top 88%" } });
  });

  // generic reveals; elements already on screen at load are left alone
  $$("[data-reveal]").forEach(function (el) {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    var kids = el.hasAttribute("data-stagger") ? el.children : el;
    gsap.from(kids, { y: 40, opacity: 0, duration: 1.2, stagger: 0.09, ease: ease, scrollTrigger: { trigger: el, start: "top 88%" } });
  });

  // layered image reveal: clip opens, artwork settles
  $$("[data-clip]").forEach(function (el) {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    var p = $(".plate", el) || el;
    gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%" } })
      .from(p, { clipPath: "inset(18% 0% 18% 0%)", duration: 1.6, ease: "power4.inOut" })
      .from($$("canvas, img", p), { scale: 1.25, duration: 2, ease: ease }, 0);
  });

  // parallax drift
  $$("[data-parallax]").forEach(function (el) {
    var amt = parseFloat(el.getAttribute("data-parallax")) || 10;
    gsap.fromTo(el, { yPercent: -amt / 2 }, { yPercent: amt / 2, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
  });

  // story timeline progress line
  var tlLine = $(".timeline__progress");
  if (tlLine) gsap.to(tlLine, { height: "calc(100% - 16px)", ease: "none", scrollTrigger: { trigger: ".timeline", start: "top 70%", end: "bottom 70%", scrub: true } });

  // origin journey: step numerals count up as each stage arrives
  $$(".stage").forEach(function (st) {
    var media = $(".stage__media", st), copy = $(".stage__copy", st);
    if (st.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    gsap.timeline({ scrollTrigger: { trigger: st, start: "top 75%" } })
      .from(media, { clipPath: "inset(0 0 100% 0)", duration: 1.4, ease: "power4.inOut" })
      .from(copy ? copy.children : [], { y: 30, opacity: 0, duration: 1, stagger: 0.08, ease: ease }, 0.3);
  });

  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
