/* ------------------------------------------------------------------
   EVERYTHING YOU MAY WANT TO CHANGE LIVES IN THIS ONE FILE.
   Text, names, photos and captions — edit here, the pages update.
   ------------------------------------------------------------------ */
window.BIRTHDAY = {
  name: "Shria",
  from: "Bhuvesh",

  /* The name as it is sung in "Happy birthday dear ___" (split into syllables) */
  songSyllables: ["Shri", "a"],

  /* ---------- Page 1: the cake ---------- */
  cake: {
    titleBefore: "Make a wish, Shria ✨",
    hintBefore: "Close your eyes, make a wish… then blow out the candles 🎂",
    blowButton: "💨 Blow the candles",
    titleAfter: "Happy Birthday, Shria! 🎉",
    greetingAfter: "Hey, you know what? You're the most adorable human I've met in a very long time 💛",
    nextButton: "There's more… open me",
  },

  /* ---------- Page 2: reasons ---------- */
  wishes: {
    title: "Why you're a fantastic person 💖",
    intro: "Tap the button and open them one by one…",
    nextButton: "Open the next one 💕",
    doneButton: "Walk down memory lane 📸",
    items: [
      { emoji: "🌸", photo: "images/photo-09-thumb.jpg",
        text: "Your smile. Honestly, that alone could light up an entire city — I watched it happen in Hanoi." },
      { emoji: "🗺️", photo: "images/photo-05-thumb.jpg",
        text: "You turn every random street into an adventure, and every adventure into a memory I never want to forget." },
      { emoji: "🦋", photo: "images/photo-07-thumb.jpg",
        text: "You're brave enough to walk into a cave and silly enough to throw peace signs inside it. Iconic." },
      { emoji: "🌼", photo: "images/photo-04-thumb.jpg",
        text: "You make flowers look a little less pretty. Sorry flowers, it's not your fault." },
      { emoji: "💫", photo: "images/photo-08-thumb.jpg",
        text: "With you, even long days, wrong turns and tired feet feel like the best part of the story." },
      { emoji: "💖", photo: "images/photo-02-thumb.jpg",
        text: "And because you're you — kind, wild, funny and beautiful — that makes you a rare gem in this world." },
    ],
  },

  /* ---------- Page 3: photos + letter ---------- */
  memories: {
    title: "Vietnam Diaries 📸",
    intro: "",
    photos: [
      { src: "images/photo-01.jpg", thumb: "images/photo-01-thumb.jpg",
        title: "Main character energy ✨", caption: "Arms wide open, owning the stage like the whole festival was thrown just for you." },
      { src: "images/photo-02.jpg", thumb: "images/photo-02-thumb.jpg",
        title: "Cathedral vibes ⛪", caption: "A grand old cathedral, a blue floral dress and that big smile — picture perfect." },
      { src: "images/photo-03.jpg", thumb: "images/photo-03-thumb.jpg",
        title: "Sunshine girl ☀️", caption: "Hanoi sun, blue florals and that smile — the perfect afternoon." },
      { src: "images/photo-04.jpg", thumb: "images/photo-04-thumb.jpg",
        title: "Prettier than the flowers 🌼", caption: "The flowers tried their best. You still won." },
      { src: "images/photo-05.jpg", thumb: "images/photo-05-thumb.jpg",
        title: "Old Quarter wanderer 🏮", caption: "Red flags, cobbled lanes and your 'let's go everywhere' energy." },
      { src: "images/photo-06.jpg", thumb: "images/photo-06-thumb.jpg",
        title: "In full bloom 🌸", caption: "A whole garden of flowers, and you're still the best thing in the frame." },
      { src: "images/photo-07.jpg", thumb: "images/photo-07-thumb.jpg",
        title: "Cave explorer 🦇", caption: "Neon jacket, peace signs, zero fear. Adventure buddy for life." },
      { src: "images/photo-08.jpg", thumb: "images/photo-08-thumb.jpg",
        title: "Bay days 🌊", caption: "Salty hair, Saigon cap and limestone cliffs — beach mode: ON." },
      { src: "images/photo-09.jpg", thumb: "images/photo-09-thumb.jpg",
        title: "That smile 💛", caption: "Sunshine, greenery and that million-watt smile." },
    ],

    letterTitle: "A little letter for you 💌",
    letterButton: "Open your letter",
    /* Each entry is one paragraph. **text** = bold, *text* = italic.
       { poem: [...] } is a shayari / poem block, one line per entry. */
    letter: [
      "**Shria,**",
      "Happy birthday to the girl who turns ordinary days into adventures and is an absolute powerhouse of energy!",
      "Thank you for your laughter, your crazy energy, your patience with me, and simply for being the person you are.",
      "It was genuinely lovely getting to know you, and I hope we get to meet again soon.",
      "**Waise, maine tujhe pehle bataya nahi tha, but I do a little bit of shayari too!**",
      "Toh aaj apni dosti ke naam, kuch arz kiya hai...",
      { poem: [
        "Khubsurat sa ek pal, kissa ban jaata hai,",
        "Jaane kab kaun zindagi ka koi hissa ban jaata hai.",
        "Kuch log zindagi mein milte hain aise,",
        "Jinse na tootne wala rishta ban jaata hai.",
      ] },
      "**Happy Birthday once again! Keep shining, keep smiling, and keep spreading that crazy energy wherever you go.**",
    ],
    signature: "— Bhuvesh",
    finalLine: "Keep shining, Shria ✨",
    hugButton: "Send a hug 🤗",
    nextButton: "One last surprise 😎",
  },

  /* ---------- Page 4: the gang photo + song ---------- */
  gang: {
    title: "Wassup my gang 😎",
    subtitle: "Same hats, same shades, same attitude.",
    photo: "images/gang.jpg",
    tapPrompt: "Tap to drop the beat 🎵",
    /* background music for this page (loops); start = second to start from */
    song: { src: "audio/yeda-yung.mp3", start: 0 },
    closing: "Happy Birthday once again, Shria! 🎉",
    againButton: "Start again from the cake 🎂",
  },
};
