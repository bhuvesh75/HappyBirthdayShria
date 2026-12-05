/* Shared helpers: page transitions, floating emojis, sparkle trail,
   confetti, typewriter and the synthesised Happy Birthday song. */
(function () {
  "use strict";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  /* ---------------- page fade in / out ---------------- */
  function initTransitions() {
    requestAnimationFrame(() => document.body.classList.add("is-loaded"));
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[data-go]");
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      document.body.classList.add("is-leaving");
      setTimeout(() => (window.location.href = a.getAttribute("href")), reduceMotion ? 0 : 650);
    });
    // coming back with the browser's back button restores a faded page from cache
    window.addEventListener("pageshow", (e) => {
      if (e.persisted) document.body.classList.remove("is-leaving");
    });
  }

  /* ---------------- floating emojis ---------------- */
  function startFloaters(emojis, everyMs) {
    if (reduceMotion) return;
    const layer = document.createElement("div");
    layer.className = "floaters";
    layer.setAttribute("aria-hidden", "true");
    document.body.appendChild(layer);
    const spawn = () => {
      if (document.hidden) return;
      const el = document.createElement("span");
      el.className = "floater";
      el.textContent = pick(emojis);
      el.style.left = rand(2, 96) + "vw";
      el.style.fontSize = rand(16, 34) + "px";
      el.style.setProperty("--dur", rand(9, 16) + "s");
      el.style.setProperty("--sway", rand(-60, 60) + "px");
      el.style.setProperty("--spin", rand(-90, 90) + "deg");
      layer.appendChild(el);
      el.addEventListener("animationend", () => el.remove());
    };
    for (let i = 0; i < 4; i++) setTimeout(spawn, i * 500);
    setInterval(spawn, everyMs || 1400);
  }

  /* ---------------- sparkle trail (mouse only) ---------------- */
  function initSparkleTrail() {
    if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;
    let last = 0;
    document.addEventListener("pointermove", (e) => {
      const now = performance.now();
      if (now - last < 45) return;
      last = now;
      const s = document.createElement("span");
      s.className = "sparkle";
      s.textContent = pick(["✦", "✧", "♥", "·"]);
      s.style.left = e.clientX + "px";
      s.style.top = e.clientY + "px";
      s.style.color = pick(["#ff6fa5", "#ffc857", "#b388ff", "#ff9ec4"]);
      document.body.appendChild(s);
      s.addEventListener("animationend", () => s.remove());
    });
  }

  /* ---------------- typewriter ---------------- */
  function typeText(el, text, speed) {
    return new Promise((resolve) => {
      if (reduceMotion) { el.textContent = text; resolve(); return; }
      const chars = Array.from(text); // keeps emojis whole
      const token = {};
      el._typing = token; // a newer typeText on the same element cancels this one
      el.textContent = "";
      el.classList.add("typing");
      let i = 0;
      const step = () => {
        if (el._typing !== token) { resolve(); return; }
        el.textContent += chars[i++];
        if (i < chars.length) setTimeout(step, speed || 55);
        else { el.classList.remove("typing"); resolve(); }
      };
      step();
    });
  }

  /* ---------------- confetti ---------------- */
  const Confetti = (() => {
    const colors = ["#ff4d8d", "#ffc857", "#7bdff2", "#b388ff", "#ff8fab", "#9bf6ff", "#caffbf", "#ffd6a5", "#ffffff"];
    let canvas, ctx, W, H, parts = [], raf = null;
    function ensure() {
      if (canvas) return;
      canvas = document.createElement("canvas");
      canvas.className = "confetti-canvas";
      canvas.setAttribute("aria-hidden", "true");
      document.body.appendChild(canvas);
      ctx = canvas.getContext("2d");
      resize();
      window.addEventListener("resize", resize);
    }
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function make(x, y, angle, speed) {
      const r = Math.random();
      return {
        x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        w: rand(6, 11), h: rand(9, 16), rot: rand(0, 6.28), vr: rand(-0.2, 0.2),
        tilt: rand(0, 6.28), vt: rand(0.05, 0.14), color: pick(colors),
        shape: r < 0.12 ? "heart" : r < 0.3 ? "circle" : "rect", life: 0,
      };
    }
    function add(p) { parts.push(p); if (!raf) raf = requestAnimationFrame(tick); }
    function heart(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(-s, -s * 0.3, -s * 0.45, -s, 0, -s * 0.45);
      ctx.bezierCurveTo(s * 0.45, -s, s, -s * 0.3, 0, s * 0.35);
      ctx.fill();
    }
    function tick() {
      ctx.clearRect(0, 0, W, H);
      for (const p of parts) {
        p.vy += 0.16; p.vx *= 0.985; p.vy *= 0.982;
        p.tilt += p.vt; p.rot += p.vr; p.life++;
        p.x += p.vx + Math.sin(p.tilt) * 0.9; p.y += p.vy;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, Math.cos(p.tilt));
        ctx.globalAlpha = p.life > 520 ? Math.max(0, 1 - (p.life - 520) / 60) : 1;
        ctx.fillStyle = p.color;
        if (p.shape === "rect") ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * 0.6);
        else if (p.shape === "circle") { ctx.beginPath(); ctx.arc(0, 0, p.w / 2, 0, 6.283); ctx.fill(); }
        else heart(ctx, p.w);
        ctx.restore();
      }
      parts = parts.filter((p) => p.y < H + 40 && p.life < 580);
      if (parts.length) raf = requestAnimationFrame(tick);
      else { raf = null; ctx.clearRect(0, 0, W, H); }
    }
    function burst(opts) {
      ensure();
      const o = Object.assign({ x: W / 2, y: H / 2, count: 120, angle: -90, spread: 70, speed: 13 }, opts);
      const n = reduceMotion ? Math.round(o.count / 4) : o.count;
      for (let i = 0; i < n; i++) {
        const a = ((o.angle + rand(-o.spread / 2, o.spread / 2)) * Math.PI) / 180;
        add(make(o.x, o.y, a, o.speed * rand(0.45, 1.15)));
      }
    }
    function rain(ms) {
      ensure();
      const end = performance.now() + (ms || 4000);
      const drop = () => {
        for (let i = 0; i < (reduceMotion ? 1 : 4); i++) add(make(rand(0, W), -20, Math.PI / 2, rand(1, 4)));
        if (performance.now() < end) setTimeout(drop, 45);
      };
      drop();
    }
    function celebrate() {
      ensure();
      burst({ x: 0, y: H * 0.85, angle: -58, spread: 40, speed: 22, count: 110 });
      burst({ x: W, y: H * 0.85, angle: -122, spread: 40, speed: 22, count: 110 });
      setTimeout(() => burst({ x: W / 2, y: H * 0.45, angle: -90, spread: 360, speed: 12, count: 140 }), 350);
      setTimeout(() => rain(5000), 700);
    }
    return { burst, rain, celebrate };
  })();

  /* ---------------- heart burst at a point ---------------- */
  function heartBurst(x, y, count) {
    for (let i = 0; i < (count || 14); i++) {
      const h = document.createElement("span");
      h.className = "burst-heart";
      h.textContent = pick(["💖", "💗", "💕", "💞", "🤍"]);
      h.style.left = x + "px";
      h.style.top = y + "px";
      const a = rand(0, Math.PI * 2), d = rand(60, 160);
      h.style.setProperty("--dx", Math.cos(a) * d + "px");
      h.style.setProperty("--dy", Math.sin(a) * d - 40 + "px");
      document.body.appendChild(h);
      h.addEventListener("animationend", () => h.remove());
    }
  }

  /* ---------------- audio: Happy Birthday music box ---------------- */
  const Audio = (() => {
    let ctx = null, master = null;
    function ensure() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) {
        ctx = new AC();
        const comp = ctx.createDynamicsCompressor();
        master = ctx.createGain();
        master.gain.value = 0.9;
        // a touch of echo so the music box sounds like it is in a room
        const delay = ctx.createDelay(1);
        const fb = ctx.createGain();
        const wet = ctx.createGain();
        delay.delayTime.value = 0.22; fb.gain.value = 0.28; wet.gain.value = 0.22;
        master.connect(comp);
        master.connect(delay); delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(comp);
        comp.connect(ctx.destination);
      }
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    }
    const hz = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

    function bell(midi, t, dur, vol) {
      const g = ctx.createGain();
      g.connect(master);
      const v = vol || 0.2;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(v, t + 0.012);
      g.gain.exponentialRampToValueAtTime(v * 0.4, t + 0.3);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.9);
      [[1, 1], [2, 0.32], [3, 0.1], [4.16, 0.05]].forEach(([mult, amp]) => {
        const o = ctx.createOscillator();
        const og = ctx.createGain();
        o.type = "sine";
        o.frequency.value = hz(midi) * mult;
        og.gain.value = amp;
        o.connect(og); og.connect(g);
        o.start(t); o.stop(t + dur + 1);
      });
    }
    function pad(notes, t, dur) {
      const g = ctx.createGain();
      const f = ctx.createBiquadFilter();
      f.type = "lowpass"; f.frequency.value = 900;
      g.connect(master); f.connect(g);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.06, t + 0.12);
      g.gain.setValueAtTime(0.06, t + Math.max(0.15, dur - 0.15));
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.25);
      notes.forEach((n) => {
        const o = ctx.createOscillator();
        o.type = "triangle";
        o.frequency.value = hz(n);
        o.connect(f);
        o.start(t); o.stop(t + dur + 0.3);
      });
    }
    function whoosh() {
      if (!ensure()) return;
      const t = ctx.currentTime;
      const len = Math.floor(ctx.sampleRate * 0.5);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const f = ctx.createBiquadFilter();
      f.type = "bandpass"; f.Q.value = 0.8;
      f.frequency.setValueAtTime(1400, t);
      f.frequency.exponentialRampToValueAtTime(300, t + 0.45);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.35, t + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
      src.connect(f); f.connect(g); g.connect(master);
      src.start(t); src.stop(t + 0.5);
    }

    const CHORDS = { C: [48, 52, 55], G: [43, 47, 50, 53], F: [41, 45, 48], C7: [48, 52, 55, 58] };
    /* Happy Birthday (traditional, public domain) in C major.
       [midi, beats, syllable, chord?, line] */
    function score(nameSyl) {
      const s = nameSyl && nameSyl.length ? nameSyl : ["you"];
      const nameNotes = s.length === 1
        ? [[71, 1, s[0] + " ", null], [69, 2, "", null]]
        : s.length === 2
          ? [[71, 1, s[0], null], [69, 2, s[1] + " ", null]]
          : [[71, 0.5, s[0], null], [71, 0.5, s.slice(1, -1).join(""), null], [69, 2, s[s.length - 1] + " ", null]];
      nameNotes[0][3] = "F";
      return [
        [[67, 0.75, "Hap", "C"], [67, 0.25, "py "], [69, 1, "birth"], [67, 1, "day "], [72, 1, "to "], [71, 2, "you", "G"]],
        [[67, 0.75, "Hap"], [67, 0.25, "py "], [69, 1, "birth", "G"], [67, 1, "day "], [74, 1, "to "], [72, 2, "you", "C"]],
        [[67, 0.75, "Hap"], [67, 0.25, "py "], [79, 1, "birth", "C7"], [76, 1, "day "], [72, 1, "dear "], ...nameNotes],
        [[77, 0.75, "Hap"], [77, 0.25, "py "], [76, 1, "birth", "C"], [72, 1, "day "], [74, 1, "to ", "G"], [72, 3, "you", "C"]],
      ];
    }
    let timers = [];
    function stopSong() { timers.forEach(clearTimeout); timers = []; }

    /* Plays the song. onLine(lineIndex), onSyllable(lineIndex, sylIndex), onEnd() */
    function playSong(nameSyl, cb) {
      if (!ensure()) { cb && cb.onEnd && cb.onEnd(); return 0; }
      stopSong();
      const lines = score(nameSyl);
      const beat = 0.6;
      const t0 = ctx.currentTime + 0.35;
      let t = t0;
      const chordEvents = [];
      const at = (time, fn) => timers.push(setTimeout(fn, Math.max(0, (time - ctx.currentTime) * 1000)));
      lines.forEach((line, li) => {
        line.forEach((n, si) => {
          const [midi, beats, , chord] = n;
          const dur = beats * beat;
          bell(midi, t, dur, si === 0 && li === 0 ? 0.17 : 0.2);
          if (chord) chordEvents.push([chord, t]);
          if (cb && cb.onSyllable) at(t, () => cb.onSyllable(li, si));
          t += dur;
        });
        t += 0.05;
      });
      const end = t;
      chordEvents.forEach(([c, ct], i) => {
        const next = i + 1 < chordEvents.length ? chordEvents[i + 1][1] : end;
        pad(CHORDS[c], ct, next - ct);
      });
      // little sparkle arpeggio at the end
      [72, 76, 79, 84].forEach((m, i) => bell(m, end + 0.1 + i * 0.12, 0.4, 0.12));
      if (cb && cb.onEnd) at(end + 0.9, cb.onEnd);
      return { lines, duration: end - ctx.currentTime };
    }
    return { ensure, whoosh, playSong, stopSong, score, get ctx() { return ctx; } };
  })();

  window.BDay = { reduceMotion, rand, pick, initTransitions, startFloaters, initSparkleTrail, typeText, Confetti, heartBurst, Audio };
})();
