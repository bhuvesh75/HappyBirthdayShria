/* Page 2 — reasons, revealed one at a time. */
(function () {
  "use strict";
  const W = window.BIRTHDAY.wishes;
  const { Confetti, heartBurst, initTransitions, startFloaters, initSparkleTrail } = window.BDay;
  const $ = (id) => document.getElementById(id);

  $("title").textContent = W.title;
  $("intro").textContent = W.intro;
  $("nextReason").textContent = W.nextButton;
  $("toMemories").textContent = W.doneButton;

  let shown = 0;
  function showNext() {
    if (shown >= W.items.length) return;
    const item = W.items[shown];
    const card = document.createElement("article");
    card.className = "reason";

    if (item.photo) {
      const pol = document.createElement("div");
      pol.className = "polaroid";
      const img = document.createElement("img");
      img.src = item.photo;
      img.alt = "";
      img.loading = "lazy";
      pol.appendChild(img);
      card.appendChild(pol);
    }
    const body = document.createElement("div");
    const num = document.createElement("div");
    num.className = "reason-num";
    num.textContent = `Reason #${shown + 1}`;
    const text = document.createElement("p");
    text.className = "reason-text";
    const em = document.createElement("span");
    em.className = "reason-emoji";
    em.textContent = item.emoji || "💖";
    text.append(em, document.createTextNode(item.text));
    body.append(num, text);
    card.appendChild(body);
    $("reasons").appendChild(card);

    shown++;
    $("counter").textContent = `${shown} of ${W.items.length}`;
    card.scrollIntoView({ behavior: "smooth", block: "center" });

    const r = card.getBoundingClientRect();
    heartBurst(r.left + r.width / 2, Math.min(window.innerHeight * 0.6, r.top + r.height / 2), 8);

    if (shown === W.items.length) {
      $("nextReason").hidden = true;
      $("toMemories").hidden = false;
      $("counter").textContent = "That's all of them… for now 😉";
      Confetti.burst({ x: window.innerWidth / 2, y: window.innerHeight * 0.75, angle: -90, spread: 100, speed: 15, count: 120 });
      setTimeout(() => $("toMemories").scrollIntoView({ behavior: "smooth", block: "center" }), 600);
    }
  }

  $("nextReason").addEventListener("click", showNext);
  initTransitions();
  startFloaters(["🌸", "✨", "💖", "🦋", "💕", "⭐"], 1600);
  initSparkleTrail();
})();
