/* Page 1 — a real cake photo with real candle flames.
   The base photo has the flames removed; each real flame is laid back on
   top as its own flickering layer, so they can be blown out one by one. */
(function () {
  "use strict";
  const C = window.BIRTHDAY;
  const { Confetti, Audio, typeText, rand, reduceMotion } = window.BDay;
  const $ = (id) => document.getElementById(id);
  const setHint = (t) => { const h = $("hint"); h._typing = null; h.classList.remove("typing"); h.textContent = t; };

  /* photo geometry (images/cake-*.jpg are 683 x 760) */
  const IMG_W = 683, IMG_H = 760;
  /* x = flame centre, top = flame tip, base = flame bottom, stick = top of the wax
     nudge = shifts the flame mask a little so neighbouring flames don't overlap */
  const FLAMES = [
    { x: 264, top: 88, base: 162, stick: 164, nudge: -3 },
    { x: 281, top: 80, base: 167, stick: 175, nudge: 3 },
    { x: 345, top: 104, base: 169, stick: 175, nudge: 0 },
    { x: 409, top: 116, base: 177, stick: 182, nudge: 0 },
    { x: 460, top: 104, base: 183, stick: 191, nudge: 0 },
  ];
  const pctX = (v) => (v / IMG_W) * 100 + "%";
  const pctY = (v) => (v / IMG_H) * 100 + "%";

  /* ---------------- the name, piped in white chocolate ---------------- */
  function drawName() {
    const svg = $("cakeName");
    svg.innerHTML = `
      <defs>
        <linearGradient id="ice" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#efdfc2"/><stop offset="1" stop-color="#b99d78"/>
        </linearGradient>
        <filter id="piped" x="-10%" y="-40%" width="120%" height="180%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.8" result="b"/>
          <feSpecularLighting in="b" surfaceScale="4" specularConstant=".85" specularExponent="20" lighting-color="#fff0d2" result="s">
            <feDistantLight azimuth="270" elevation="50"/>
          </feSpecularLighting>
          <feComposite in="s" in2="SourceAlpha" operator="in" result="si"/>
          <feComposite in="SourceGraphic" in2="si" operator="arithmetic" k2="1" k3=".55" result="lit"/>
          <feOffset in="SourceAlpha" dy="2.5" result="o"/>
          <feGaussianBlur in="o" stdDeviation="1.8" result="ob"/>
          <feFlood flood-color="#120804" flood-opacity=".75"/>
          <feComposite in2="ob" operator="in" result="sh"/>
          <feMerge><feMergeNode in="sh"/><feMergeNode in="lit"/></feMerge>
        </filter>
        <path id="namePath" d="M140,512 Q340,538 540,512" fill="none"/>
      </defs>
      <text font-family="Satisfy, 'Dancing Script', cursive" font-size="72" fill="url(#ice)" filter="url(#piped)" text-anchor="middle">
        <textPath href="#namePath" startOffset="50%"></textPath>
      </text>`;
    svg.querySelector("textPath").textContent = C.name;
  }

  /* ---------------- flames ---------------- */
  const flamesEl = $("flames"), wrap = $("cakeWrap");
  let lit = 0, done = false;
  const total = FLAMES.length;

  function buildFlames() {
    flamesEl.innerHTML = "";
    FLAMES.forEach((f, k) => {
      // the real flame: a small window onto the lit photo
      const bx = f.x - 17, by = f.top - 14, bw = 34, bh = f.base - f.top + 20;
      const g = document.createElement("div");
      g.className = "flame";
      g.dataset.k = k;
      const real = document.createElement("span");
      real.className = "real";
      Object.assign(real.style, {
        left: pctX(bx), top: pctY(by), width: pctX(bw), height: pctY(bh),
        backgroundSize: `${(IMG_W / bw) * 100}% ${(IMG_H / bh) * 100}%`,
        backgroundPosition: `${(bx / (IMG_W - bw)) * 100}% ${(by / (IMG_H - bh)) * 100}%`,
        transformOrigin: `50% ${((f.base - by) / bh) * 100}%`,
      });
      real.style.setProperty("--mx", 50 + (f.nudge / bw) * 100 + "%");
      real.style.setProperty("--d", rand(0.7, 1.3).toFixed(2) + "s");
      real.style.setProperty("--delay", (-rand(0, 2)).toFixed(2) + "s");
      // warm light the flame throws on the wall and cake
      const halo = document.createElement("span");
      halo.className = "halo";
      Object.assign(halo.style, { left: pctX(f.x), top: pctY((f.top + f.base) / 2) });
      halo.style.setProperty("--delay", (-rand(0, 2)).toFixed(2) + "s");
      // glowing wick + smoke once it's out
      const tip = document.createElement("span");
      tip.className = "tip";
      Object.assign(tip.style, { left: pctX(f.x + 1.5), top: pctY(f.stick - 8) });
      tip.innerHTML = '<i class="ember"></i><span class="smoke"><i></i><i></i><i></i><i></i><i></i></span>';
      g.append(halo, real, tip);
      flamesEl.appendChild(g);

      // a generous invisible tap target over each flame
      const hit = document.createElement("button");
      hit.type = "button";
      hit.className = "flame-hit";
      hit.setAttribute("aria-label", `Blow out candle ${k + 1}`);
      Object.assign(hit.style, { left: pctX(f.x - 20), top: pctY(f.top - 20), width: pctX(40), height: pctY(f.stick - f.top + 26) });
      hit.addEventListener("click", () => { Audio.ensure(); if (!g.classList.contains("out")) { Audio.whoosh(); blowOut(k); } });
      flamesEl.appendChild(hit);
    });
  }

  function setLight() {
    const f = lit / total;
    // the room gets darker as each candle goes out
    $("roomDim").style.opacity = done ? 0 : ((1 - f) * 0.62).toFixed(3);
    document.body.style.setProperty("--lit", f.toFixed(3));
  }

  function blowOut(k) {
    if (done) return;
    const g = flamesEl.querySelector(`.flame[data-k="${k}"]`);
    if (!g || g.classList.contains("out")) return;
    g.classList.add("out");
    const hit = flamesEl.querySelectorAll(".flame-hit")[k];
    if (hit) { hit.disabled = true; hit.setAttribute("aria-label", "Candle blown out"); }
    lit--;
    setLight();
    if (lit <= 0) celebrate();
  }

  /* the Blow button: one big gust, candles go out one after another */
  function bigBlow() {
    if (done || lit <= 0) return;
    Audio.ensure();
    Audio.whoosh();
    wrap.classList.add("gust");
    $("blowBtn").disabled = true;
    const order = FLAMES.map((_, k) => k).filter((k) => !flamesEl.querySelector(`.flame[data-k="${k}"]`).classList.contains("out"));
    order.forEach((k, i) => setTimeout(() => blowOut(k), 180 + i * 140));
    setTimeout(() => wrap.classList.remove("gust"), 260 + order.length * 140);
  }

  /* ---------------- celebration ---------------- */
  function renderLyricLine(line) {
    const box = $("lyrics");
    box.innerHTML = "";
    const p = document.createElement("p");
    p.className = "lyric-line";
    line.forEach((n) => {
      const s = document.createElement("span");
      s.textContent = n[2];
      p.appendChild(s);
    });
    box.appendChild(p);
  }
  function playSong() {
    const lines = Audio.score(C.songSyllables);
    let current = -1;
    const finished = () => { $("lyrics").innerHTML = '<p class="lyric-line done">🎶 Happy birthday to you! 🎶</p>'; };
    const res = Audio.playSong(C.songSyllables, {
      onSyllable(li, si) {
        if (li !== current) { current = li; renderLyricLine(lines[li]); }
        const spans = $("lyrics").querySelectorAll("span");
        if (spans[si]) spans[si].classList.add("sung");
      },
      onEnd: finished,
    });
    if (!res) finished();
  }

  function releaseBalloons() {
    if (reduceMotion) return;
    const layer = $("balloons");
    const cols = ["#ff4d8d", "#ffc857", "#7bdff2", "#b388ff", "#ff8fab", "#5fd38d", "#ff8a65"];
    for (let i = 0; i < 14; i++) {
      const b = document.createElement("span");
      b.className = "balloon";
      b.style.left = rand(2, 92) + "vw";
      b.style.setProperty("--c", cols[i % cols.length]);
      b.style.setProperty("--dur", rand(7, 12) + "s");
      b.style.setProperty("--delay", rand(0, 3.5) + "s");
      b.style.setProperty("--sway", rand(-40, 40) + "px");
      b.style.setProperty("--s", rand(0.75, 1.15));
      layer.appendChild(b);
      b.addEventListener("animationend", () => b.remove());
    }
  }

  function buildBunting() {
    const bunting = $("bunting");
    bunting.innerHTML = "";
    const cols = ["#ff4d8d", "#ffc857", "#7bdff2", "#b388ff", "#5fd38d", "#ff8a65"];
    Array.from("HAPPY BIRTHDAY").forEach((ch, i) => {
      const f = document.createElement("span");
      f.className = "pennant" + (ch === " " ? " gap" : "");
      f.textContent = ch === " " ? "" : ch;
      f.style.setProperty("--c", cols[i % cols.length]);
      f.style.setProperty("--i", i);
      f.style.setProperty("--y", (4 + Math.sin((Math.PI * i) / 13) * 16).toFixed(1) + "px");
      bunting.appendChild(f);
    });
  }

  function celebrate() {
    if (done) return;
    done = true;
    $("controls").classList.add("hide");
    setHint("Yaaay! 🥳");
    setTimeout(() => {
      $("controls").hidden = true;
      document.body.classList.add("lights-on");
      $("stage").classList.add("celebrating");
      setLight();
      const title = $("title");
      title.textContent = C.cake.titleAfter;
      title.classList.remove("pop"); void title.offsetWidth; title.classList.add("pop");
      setHint("");
      $("after").hidden = false;
      Confetti.celebrate();
      releaseBalloons();
      playSong();
      typeText($("greeting"), C.cake.greetingAfter, 45);
      const next = $("afterActions");
      next.classList.remove("show");
      setTimeout(() => next.classList.add("show"), 2500);
    }, 1500);
  }

  function relight() {
    done = false;
    Audio.stopSong();
    document.body.classList.remove("lights-on");
    $("stage").classList.remove("celebrating");
    $("after").hidden = true;
    $("controls").hidden = false;
    $("controls").classList.remove("hide");
    $("blowBtn").disabled = false;
    $("title").textContent = C.cake.titleBefore;
    setHint(C.cake.hintBefore);
    lit = total;
    buildFlames();
    setLight();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------------- warm fairy-light bokeh ---------------- */
  function buildBokeh() {
    const box = $("bokeh");
    for (let i = 0; i < 26; i++) {
      const s = document.createElement("i");
      const size = rand(8, 46);
      s.style.width = s.style.height = size + "px";
      s.style.left = rand(0, 100) + "%";
      s.style.top = rand(0, 100) + "%";
      s.style.setProperty("--o", rand(0.08, 0.32).toFixed(2));
      s.style.setProperty("--d", rand(4, 9).toFixed(1) + "s");
      s.style.animationDelay = -rand(0, 9).toFixed(1) + "s";
      box.appendChild(s);
    }
  }

  /* ---------------- init ---------------- */
  document.title = `Happy Birthday ${C.name} 🎂`;
  $("title").textContent = C.cake.titleBefore;
  $("blowBtn").textContent = C.cake.blowButton;
  $("nextBtn").textContent = C.cake.nextButton;
  drawName();
  lit = total;
  buildFlames();
  setLight();
  buildBokeh();
  buildBunting();
  window.BDay.initTransitions();
  window.BDay.initSparkleTrail();
  setTimeout(() => typeText($("hint"), C.cake.hintBefore, 40), 600);

  $("blowBtn").addEventListener("click", bigBlow);
  $("replayBtn").addEventListener("click", () => { Audio.ensure(); playSong(); });
  $("relightBtn").addEventListener("click", relight);
})();
