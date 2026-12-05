/* Page 4 — the gang photo with the song looping in the background.
   Browsers only allow sound after a tap, so "Tap to drop the beat"
   reveals the photo and starts the music in the same tap. */
(function () {
  "use strict";
  const G = window.BIRTHDAY.gang;
  const { Confetti, initTransitions, startFloaters, initSparkleTrail } = window.BDay;
  const $ = (id) => document.getElementById(id);

  $("title").textContent = G.title;
  $("subtitle").textContent = G.subtitle;
  $("gangPhoto").src = G.photo;
  $("gangPhoto").alt = G.title;
  $("dropBeat").textContent = G.tapPrompt;
  $("closing").textContent = G.closing;
  $("againBtn").textContent = G.againButton;

  const audio = $("bgm"), btn = $("musicBtn");
  audio.src = G.song.src;

  function setPlaying(on) {
    btn.classList.toggle("playing", on);
    btn.setAttribute("aria-label", on ? "Pause music" : "Play music");
  }
  audio.addEventListener("play", () => setPlaying(true));
  audio.addEventListener("pause", () => setPlaying(false));

  function play() {
    if (G.song.start && audio.currentTime < G.song.start) audio.currentTime = G.song.start;
    const p = audio.play();
    if (p && p.catch) p.catch(() => setPlaying(false)); // the button still lets her start it
  }

  $("dropBeat").addEventListener("click", () => {
    $("frame").classList.remove("veiled");
    $("frame").classList.add("revealed");
    document.body.classList.add("beat-dropped");
    btn.hidden = false;
    play();
    const r = $("frame").getBoundingClientRect();
    Confetti.burst({ x: r.left + r.width / 2, y: r.top + r.height * 0.45, angle: -90, spread: 360, speed: 13, count: 150 });
  });
  btn.addEventListener("click", () => (audio.paused ? play() : audio.pause()));

  // pause when she leaves the tab or the page
  document.addEventListener("visibilitychange", () => { if (document.hidden) audio.pause(); });
  window.addEventListener("pagehide", () => audio.pause());

  initTransitions();
  startFloaters(["😎", "🕶️", "✨", "🎵", "🔥", "🎶"], 1700);
  initSparkleTrail();
})();
