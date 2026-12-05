# 🎂 Happy Birthday Shria

A little interactive birthday website, made with plain HTML, CSS and JavaScript.

👉 **Live site:** https://bhuvesh75.github.io/HappyBirthdayShria/

## What's inside

1. **The cake** (`index.html`): a real chocolate cake photo with Shria's name piped on it and five
   flickering candles. Tap a flame or press **Blow the candles**: the flames go out with a wisp of
   smoke, the lights come on, and you get confetti, balloons, a "HAPPY BIRTHDAY" banner and the
   Happy Birthday song with karaoke lyrics.
2. **Reasons** (`wishes.html`): why she's a fantastic person, opened one by one.
3. **Vietnam Diaries** (`memories.html`): a polaroid photo gallery (tap to open full screen and
   swipe through), then a sealed letter to open.
4. **Wassup my gang** (`gang.html`): one last photo. "Tap to drop the beat" reveals it and starts
   the music, which loops in the background (the round button bottom-right pauses it).

The Happy Birthday song on the cake page is synthesised in the browser with the Web Audio API.
The music on the last page is `audio/yeda-yung.mp3` (a short clip of "Yeda Yung" by Yung DSA).

## Changing text and photos

Everything you'd want to edit is in **`js/config.js`**: names, every message, the reasons, the photo
captions, the letter and the last page's song. Photos live in `images/` (`photo-NN.jpg` full size,
`photo-NN-thumb.jpg` for the grid, `gang.jpg` for the last page).

## Run it locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

---
Cake photo: [rawpixel](https://www.rawpixel.com/image/6068184/free-public-domain-cc0-photo) (CC0, public domain), with the flames edited.
Inspired by [nikitayadav19/HappyBirthdayGF](https://github.com/nikitayadav19/HappyBirthdayGF).
