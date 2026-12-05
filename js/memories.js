/* Page 3 — photo memories, a lightbox, and the letter. */
(function () {
  "use strict";
  const B = window.BIRTHDAY, M = B.memories;
  const { Confetti, heartBurst, initTransitions, startFloaters, initSparkleTrail, reduceMotion } = window.BDay;
  const $ = (id) => document.getElementById(id);

  $("title").textContent = M.title;
  $("intro").textContent = M.intro || "";
  $("intro").hidden = !M.intro;
  $("letterTitle").textContent = M.letterTitle;
  $("envHint").textContent = M.letterButton + " 👆";
  $("finalLine").textContent = M.finalLine;
  $("hugBtn").textContent = M.hugButton;
  $("nextBtn").textContent = M.nextButton;

  /* ---------------- gallery ---------------- */
  const gallery = $("gallery");
  const tilts = [-3, 2, -1.5, 3, -2.5, 1.5, -2, 2.5, -1];
  M.photos.forEach((p, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "memory";
    b.style.setProperty("--r", tilts[i % tilts.length] + "deg");
    b.setAttribute("aria-label", `Open photo: ${p.title}`);
    const box = document.createElement("div");
    box.className = "img-box";
    const img = document.createElement("img");
    img.src = p.thumb || p.src;
    img.alt = p.title;
    img.loading = i < 3 ? "eager" : "lazy";
    box.appendChild(img);
    const t = document.createElement("div"); t.className = "memory-title"; t.textContent = p.title;
    const c = document.createElement("p"); c.className = "memory-caption"; c.textContent = p.caption;
    b.append(box, t);
    if (p.date) { const d = document.createElement("div"); d.className = "memory-date"; d.textContent = p.date; b.appendChild(d); }
    b.appendChild(c);
    b.addEventListener("click", () => openLightbox(i));
    gallery.appendChild(b);
  });

  // fade the polaroids in as they scroll into view
  const cards = [...gallery.children];
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("seen"); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    cards.forEach((c) => io.observe(c));
  } else {
    cards.forEach((c) => c.classList.add("seen"));
  }

  /* ---------------- lightbox ---------------- */
  const lb = $("lightbox"), lbImg = $("lbImg");
  let idx = 0, lastFocus = null;
  function show(i) {
    idx = (i + M.photos.length) % M.photos.length;
    const p = M.photos[idx];
    lbImg.classList.add("swap");
    const pre = new Image();
    pre.onload = pre.onerror = () => {
      lbImg.src = p.src;
      lbImg.alt = p.title;
      lbImg.classList.remove("swap");
    };
    pre.src = p.src;
    $("lbTitle").textContent = p.title;
    $("lbCaption").textContent = p.caption;
    $("lbCount").textContent = `${idx + 1} / ${M.photos.length}${p.date ? " · " + p.date : ""}`;
    // warm up the neighbours
    [idx + 1, idx - 1].forEach((j) => { new Image().src = M.photos[(j + M.photos.length) % M.photos.length].src; });
  }
  function openLightbox(i) {
    lastFocus = document.activeElement;
    show(i);
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("lbClose").focus();
  }
  function closeLightbox() {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  $("lbClose").addEventListener("click", closeLightbox);
  $("lbPrev").addEventListener("click", () => show(idx - 1));
  $("lbNext").addEventListener("click", () => show(idx + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowRight") show(idx + 1);
    else if (e.key === "ArrowLeft") show(idx - 1);
  });
  // swipe on phones
  let sx = null, sy = null;
  lb.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(idx + (dx < 0 ? 1 : -1));
    sx = sy = null;
  });

  /* ---------------- letter ---------------- */
  const env = $("envelope");
  env.addEventListener("click", () => {
    if (env.classList.contains("open")) return;
    env.classList.add("open");
    $("envHint").textContent = "";
    setTimeout(() => {
      env.hidden = true;
      const letter = $("letter");
      letter.innerHTML = "";
      const last = M.photos[M.photos.length - 1];
      if (last) {
        const pol = document.createElement("div");
        pol.className = "polaroid letter-photo";
        const img = document.createElement("img");
        img.src = last.thumb || last.src;
        img.alt = "";
        pol.appendChild(img);
        letter.appendChild(pol);
      }
      // **bold** and *italic* inside a paragraph, built as DOM nodes (no innerHTML)
      const rich = (el, text) => {
        text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).forEach((part) => {
          if (!part) return;
          if (part.startsWith("**")) { const b = document.createElement("strong"); b.textContent = part.slice(2, -2); el.appendChild(b); }
          else if (part.startsWith("*")) { const i = document.createElement("em"); i.textContent = part.slice(1, -1); el.appendChild(i); }
          else el.appendChild(document.createTextNode(part));
        });
      };
      const blocks = [...M.letter, { sign: M.signature }];
      blocks.forEach((item, i) => {
        let el;
        if (item && item.poem) {
          el = document.createElement("blockquote");
          el.className = "poem";
          item.poem.forEach((line) => { const l = document.createElement("span"); l.textContent = line; el.appendChild(l); });
        } else if (item && item.sign !== undefined) {
          el = document.createElement("p");
          el.className = "sign";
          el.textContent = item.sign || "";
        } else {
          el = document.createElement("p");
          rich(el, item);
        }
        el.style.animationDelay = reduceMotion ? "0s" : 0.3 + i * 0.7 + "s";
        letter.appendChild(el);
      });
      const paras = blocks;
      letter.hidden = false;
      letter.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => {
        $("finale").hidden = false;
        Confetti.burst({ x: window.innerWidth / 2, y: window.innerHeight * 0.8, angle: -90, spread: 120, speed: 14, count: 110 });
      }, reduceMotion ? 0 : 300 + paras.length * 700);
    }, reduceMotion ? 0 : 1300);
  });

  $("hugBtn").addEventListener("click", (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    heartBurst(r.left + r.width / 2, r.top + r.height / 2, 22);
    Confetti.burst({ x: r.left + r.width / 2, y: r.top, angle: -90, spread: 90, speed: 12, count: 60 });
    e.currentTarget.textContent = "Hug sent! 🤗💞";
  });

  initTransitions();
  startFloaters(["💝", "💖", "💗", "✨", "🌸", "📸"], 1800);
  initSparkleTrail();
})();
