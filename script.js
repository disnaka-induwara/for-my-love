/* ========================================================
   ROMANTIC BIRTHDAY SURPRISE - SCRIPT
   ======================================================== */

// --- 🌟 EASY CUSTOMIZATION SETTINGS 🌟 ---
const CONFIG = {
  girlfriendName: "Piyuu", // මෙතනට ඔයාගෙ ගර්ල්ගෙ නම දාන්න (Ex: "Kavindi", "Nethmi", etc.)
  petName: "Sudu",           // එයාට කතා කරන ආදරේ නම
  // පසුබිමෙන් ප්ලේ වෙන සින්දුව (assets/music/ ෆෝල්ඩරේට ඔයාගෙ mp3 එක දාලා මෙතන නම දෙන්න)
  musicFile: "assets/music/romantic-song.mp3",
};

// Elements
const screenQuestion = document.getElementById("screen-question");
const screenCelebration = document.getElementById("screen-celebration");
const btnYes = document.getElementById("btnYes");
const btnNo = document.getElementById("btnNo");
const bgMusic = document.getElementById("bgMusic");
const musicPlayer = document.getElementById("musicPlayer");
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
const herNameEl = document.getElementById("herName");
const candleFlame = document.getElementById("candleFlame");
const blowBtn = document.getElementById("blowBtn");
const candleInstruction = document.getElementById("candleInstruction");
const sparkleWishBtn = document.getElementById("sparkleWishBtn");

// Set dynamic names
if (CONFIG.girlfriendName) {
  herNameEl.textContent = CONFIG.girlfriendName;
  document.querySelectorAll(".her-name-text").forEach(el => el.textContent = CONFIG.petName || CONFIG.girlfriendName);
}

// ========================================================
// 1. SMOOTH RUNAWAY "NO" BUTTON (Gradual Step-by-Step Repulsion)
// ========================================================
const funnyResponses = [
  "Really? 🥺",
  "Think again! 😜",
  "Nice try! 🏃‍♂️💨",
  "Catch me if you can! 😆",
  "No is not an option! ❤️",
  "Click YES already! 🥰",
  "You can't escape my love! 🙈",
  "Wrong button! ❌",
  "Aiyo click YES! 😂",
  "Still trying? Haha! 💖"
];

let responseIndex = 0;
let posX = 0;
let posY = 0;
let isMoving = false;
const STEP_DISTANCE = 130; // Smoothly slip further away each time
const COOLDOWN_MS = 220;   // Cooldown so it moves step-by-step, never vanishes!

function updateFunnyText() {
  btnNo.textContent = funnyResponses[responseIndex];
  responseIndex = (responseIndex + 1) % funnyResponses.length;
}

// Step-by-step gentle evasion
function handleNoEvade(cursorX, cursorY, force = false) {
  if (!screenQuestion.classList.contains("active")) return;
  if (isMoving && !force) return;

  const rect = btnNo.getBoundingClientRect();
  const btnCenterX = rect.left + rect.width / 2;
  const btnCenterY = rect.top + rect.height / 2;

  const dx = btnCenterX - cursorX;
  const dy = btnCenterY - cursorY;
  const distance = Math.hypot(dx, dy);

  // Trigger when cursor is within 95px proximity
  if (distance < 95 || force) {
    isMoving = true;

    // Angle away from cursor
    let angle = Math.atan2(dy, dx);
    if (distance === 0 || isNaN(angle)) {
      angle = (Math.random() - 0.5) * Math.PI;
    }

    // New translation relative to its original button spot
    let targetX = posX + Math.cos(angle) * STEP_DISTANCE;
    let targetY = posY + Math.sin(angle) * STEP_DISTANCE;

    // Stay safely within the visible viewport bounds while giving more room to slip
    const maxBoundX = Math.min(260, Math.floor(window.innerWidth * 0.4));
    const maxBoundY = Math.min(180, Math.floor(window.innerHeight * 0.3));

    if (Math.abs(targetX) > maxBoundX) {
      targetX = -Math.sign(targetX) * (maxBoundX * 0.65); // Gently flip back
    }
    if (Math.abs(targetY) > maxBoundY) {
      targetY = -Math.sign(targetY) * (maxBoundY * 0.6);
    }

    posX = targetX;
    posY = targetY;

    btnNo.style.transform = `translate(${posX}px, ${posY}px)`;
    updateFunnyText();

    setTimeout(() => {
      isMoving = false;
    }, COOLDOWN_MS);
  }
}

// 1. Desktop cursor proximity (step-by-step)
window.addEventListener("mousemove", (e) => {
  handleNoEvade(e.clientX, e.clientY);
});

// 2. Direct hover catch (in case cursor moved fast)
btnNo.addEventListener("mouseenter", (e) => {
  const rect = btnNo.getBoundingClientRect();
  handleNoEvade(e.clientX || rect.left, e.clientY || rect.top, true);
});

btnNo.addEventListener("mouseover", (e) => {
  const rect = btnNo.getBoundingClientRect();
  handleNoEvade(e.clientX || rect.left, e.clientY || rect.top, true);
});

// 3. Mobile touch handler
btnNo.addEventListener("touchstart", (e) => {
  e.preventDefault();
  const touch = e.touches[0] || e.changedTouches[0];
  const tX = touch ? touch.clientX : 0;
  const tY = touch ? touch.clientY : 0;
  handleNoEvade(tX, tY, true);
}, { passive: false });

btnNo.addEventListener("click", (e) => {
  e.preventDefault();
  const rect = btnNo.getBoundingClientRect();
  handleNoEvade(rect.left, rect.top, true);
});

// ========================================================
// 2. "YES" BUTTON CLICKED - UNLOCK THE SURPRISE!
// ========================================================
btnYes.addEventListener("click", () => {
  // 1. Play Background Music (Satisfies browser autoplay policy)
  startMusic();

  // 2. Confetti Explosion
  triggerGrandConfetti();

  // 3. Smooth Transition between screens
  screenQuestion.style.opacity = "0";
  setTimeout(() => {
    screenQuestion.classList.remove("active");
    screenQuestion.classList.add("hidden");

    screenCelebration.classList.remove("hidden");
    screenCelebration.classList.add("active");

    // Show floating music controller
    musicPlayer.classList.add("show");

    // Scroll smoothly to top
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 500);
});

// ========================================================
// 3. BACKGROUND MUSIC CONTROLS (With Melodic Fallback)
// ========================================================
let audioCtx = null;
let isSynthesizing = false;

function playRomanticMusicBoxNote(freq, time, duration) {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, time);
  
  gain.gain.setValueAtTime(0.15, time);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc.start(time);
  osc.stop(time + duration);
}

function startMelodyLoop() {
  if (isSynthesizing) return;
  isSynthesizing = true;
  
  // Romantic lullaby notes (Frequencies in Hz)
  const melody = [
    { f: 523.25, d: 0.6 }, // C5
    { f: 659.25, d: 0.6 }, // E5
    { f: 783.99, d: 0.8 }, // G5
    { f: 880.00, d: 0.8 }, // A5
    { f: 783.99, d: 0.6 }, // G5
    { f: 659.25, d: 0.6 }, // E5
    { f: 587.33, d: 0.8 }, // D5
    { f: 523.25, d: 1.2 }, // C5
  ];

  let noteIndex = 0;
  function scheduleNextNote() {
    if (!isSynthesizing) return;
    const now = audioCtx.currentTime;
    const note = melody[noteIndex];
    playRomanticMusicBoxNote(note.f, now, note.d);
    noteIndex = (noteIndex + 1) % melody.length;
    setTimeout(scheduleNextNote, note.d * 900);
  }
  scheduleNextNote();
}

function startMusic() {
  bgMusic.loop = true;
  bgMusic.volume = 0;
  bgMusic.play().then(() => {
    musicIcon.textContent = "🔊";
    // Gentle fade-in
    let v = 0;
    const fade = setInterval(() => {
      v = Math.min(0.85, v + 0.05);
      bgMusic.volume = v;
      if (v >= 0.85) clearInterval(fade);
    }, 150);
  }).catch(err => {
    console.log("MP3 could not play, using chime fallback:", err);
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
      startMelodyLoop();
      musicIcon.textContent = "🔊";
    } catch (e) {
      console.error(e);
    }
  });
}

musicToggle.addEventListener("click", () => {
  if (isSynthesizing) {
    isSynthesizing = false;
    musicIcon.textContent = "🔇";
  } else if (!bgMusic.paused) {
    bgMusic.pause();
    musicIcon.textContent = "🔇";
  } else {
    bgMusic.volume = 0.85;
    bgMusic.play().then(() => (musicIcon.textContent = "🔊")).catch(() => {});
  }
});

// ========================================================
// 4. CANDLE BLOWING INTERACTION
// ========================================================
let candleBlowing = false;

function spawnWindPuffs() {
  const cakeBox = document.querySelector(".cake");
  for (let i = 0; i < 9; i++) {
    const p = document.createElement("span");
    p.className = "wind-puff";
    p.textContent = i % 3 === 0 ? "💨" : "";
    p.style.top = (-30 + Math.random() * 40) + "px";
    p.style.animationDelay = (i * 0.08) + "s";
    p.style.setProperty("--s", (0.7 + Math.random() * 0.9).toFixed(2));
    cakeBox.appendChild(p);
    setTimeout(() => p.remove(), 1400);
  }
}

function spawnSmoke() {
  const candle = document.querySelector(".candle");
  for (let i = 0; i < 5; i++) {
    const s = document.createElement("span");
    s.className = "smoke";
    s.style.animationDelay = (i * 0.35) + "s";
    s.style.setProperty("--sx", (Math.random() * 30 - 15) + "px");
    candle.appendChild(s);
    setTimeout(() => s.remove(), 3500);
  }
}

function blowOutCandle() {
  if (candleBlowing || candleFlame.classList.contains("blown-out")) return;
  candleBlowing = true;
  blowBtn.style.display = "none";
  candleInstruction.innerHTML = "💨 Blowing... make a wish! 🤫";

  // Phase 1: wind rushes in, flame bends & struggles
  candleFlame.classList.add("blowing");
  spawnWindPuffs();

  // Phase 2: flame snuffs out, smoke curls up, glow fades
  setTimeout(() => {
    candleFlame.classList.remove("blowing");
    candleFlame.classList.add("blown-out");
    document.querySelector(".cake").classList.add("candle-out");
    spawnSmoke();
  }, 950);

  // Phase 3: celebrate
  setTimeout(() => {
    candleInstruction.innerHTML = "🎉 <strong>YAY! Your wish is going to come true!</strong> 🌟🎂";
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
  }, 1500);

function smoothScrollToElement(el, duration = 1500) {
  const startY = window.scrollY;
  const targetY = el.getBoundingClientRect().top + startY - 24;
  const diff = targetY - startY;
  let startTime = null;

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, startY + diff * easeInOutCubic(progress));
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }
  requestAnimationFrame(step);
}

  // Phase 4: reveal the photo slideshow, letter & the rest smoothly
  setTimeout(() => {
    const wrap = document.getElementById("celebrationWrapper");
    wrap.classList.remove("locked");
    wrap.classList.add("unlocked");
    if (typeof window.restartPhotoShow === "function") {
      window.restartPhotoShow();
    }
    const memoriesEl = document.querySelector(".memories-section");
    setTimeout(() => {
      smoothScrollToElement(memoriesEl, 1600);
    }, 250);
  }, 2600);
}

candleFlame.addEventListener("click", blowOutCandle);
blowBtn.addEventListener("click", blowOutCandle);

// ========================================================
// 5. VIRTUAL HUGS & KISSES BUTTON
// ========================================================
sparkleWishBtn.addEventListener("click", () => {
  triggerHeartConfetti();
  sparkleWishBtn.textContent = "Lots of Love Sent! 🥰❤️✨";
  setTimeout(() => {
    sparkleWishBtn.textContent = "Send More Hugs & Kisses! 💋✨";
  }, 2500);
});

// ========================================================
// 6. CONFETTI ANIMATIONS
// ========================================================
function triggerGrandConfetti() {
  const duration = 3.5 * 1000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ['#ff4b72', '#ff758c', '#ffd1dc', '#ffb703']
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ['#ff4b72', '#ff758c', '#ffd1dc', '#ffb703']
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

function triggerHeartConfetti() {
  confetti({
    particleCount: 60,
    spread: 100,
    origin: { y: 0.7 },
    colors: ['#ff4b72', '#ff1493', '#ff69b4', '#ffa07a']
  });
}

// ========================================================
// 7. FLOATING HEARTS BACKGROUND GENERATOR
// ========================================================
const heartsContainer = document.getElementById("hearts-container");
const heartIcons = ["❤️", "💖", "💕", "🌸", "✨", "💗"];

function createFloatingHeart() {
  const heart = document.createElement("div");
  heart.className = "floating-heart";
  heart.textContent = heartIcons[Math.floor(Math.random() * heartIcons.length)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";
  heart.style.fontSize = Math.random() * 14 + 14 + "px";
  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}

setInterval(createFloatingHeart, 500);


// ========================================================
// 8. EXTRA ANIMATIONS: sparkle trail, balloons, dodge wiggle
// ========================================================
let lastSparkle = 0;
function spawnSparkle(x, y) {
  const s = document.createElement("div");
  s.className = "sparkle";
  s.textContent = ["✨", "💖", "⭐", "💫"][Math.floor(Math.random() * 4)];
  s.style.left = x + "px";
  s.style.top = y + "px";
  s.style.setProperty("--dx", (Math.random() * 40 - 20) + "px");
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 900);
}
window.addEventListener("mousemove", (e) => {
  const now = Date.now();
  if (now - lastSparkle > 60) {
    lastSparkle = now;
    spawnSparkle(e.clientX, e.clientY);
  }
});
window.addEventListener("touchmove", (e) => {
  const t = e.touches[0];
  const now = Date.now();
  if (t && now - lastSparkle > 80) {
    lastSparkle = now;
    spawnSparkle(t.clientX, t.clientY);
  }
}, { passive: true });

function launchBalloons(count = 18) {
  const colors = ["#ff4b72", "#ff9a9e", "#ffb703", "#c77dff", "#4cc9f0", "#ff6fb5"];
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const b = document.createElement("div");
      b.className = "balloon";
      b.style.left = Math.random() * 92 + "vw";
      b.style.background = colors[Math.floor(Math.random() * colors.length)];
      b.style.animationDuration = (7 + Math.random() * 5) + "s";
      document.body.appendChild(b);
      setTimeout(() => b.remove(), 13000);
    }, i * 250);
  }
}

btnYes.addEventListener("click", () => {
  setTimeout(() => launchBalloons(), 500);
});

// Wiggle the NO button whenever it dodges
new MutationObserver(() => {
  btnNo.classList.remove("dodge");
  void btnNo.offsetWidth;
  btnNo.classList.add("dodge");
}).observe(btnNo, { attributes: true, attributeFilter: ["style"] });

// Blowing the candle launches more balloons
blowBtn.addEventListener("click", () => launchBalloons(10));
candleFlame.addEventListener("click", () => launchBalloons(10));


// ========================================================
// 9. FLYING KISS EMOJIS ON "HUGS & KISSES" CLICK
// ========================================================
function launchKisses(count = 28) {
  const emojis = ["💋", "😘", "😚", "😗", "💋", "😍", "💞"];
  const rect = sparkleWishBtn.getBoundingClientRect();
  const startX = rect.left + rect.width / 2;
  const startY = rect.top + rect.height / 2;

  for (let i = 0; i < count; i++) {
    const k = document.createElement("div");
    k.className = "kiss-emoji";
    k.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    k.style.left = startX + "px";
    k.style.top = startY + "px";
    k.style.fontSize = (24 + Math.random() * 28) + "px";
    k.style.setProperty("--kx", (Math.random() * 520 - 260) + "px");
    k.style.setProperty("--ky", -(180 + Math.random() * 420) + "px");
    k.style.setProperty("--kr", (Math.random() * 90 - 45) + "deg");
    k.style.animationDuration = (1.6 + Math.random() * 1.2) + "s";
    k.style.animationDelay = (Math.random() * 0.35) + "s";
    document.body.appendChild(k);
    setTimeout(() => k.remove(), 3500);
  }
}

sparkleWishBtn.addEventListener("click", () => launchKisses());

// ========================================================
// 10. PHOTO SLIDESHOW + MARQUEE
// ========================================================
// 📸 ඔයාගේ photos මෙතනට දාන්න: ෆොටෝ ටික assets/images/ ෆෝල්ඩරේට දාලා නම් මෙතන ලියන්න.
// (කීයක් වුණත් දාන්න පුළුවන්!)  caption එක optional.
const PHOTOS = [
  { src: "assets/images/17591270-a614-4d6d-b943-153a0a78738d.JPG", caption: "The smile that stole my heart ❤️" },
  { src: "assets/images/182a3f26-5102-439f-8e74-4722a5e5cf81.jpg", caption: "Every moment with you is pure magic ✨" },
  { src: "assets/images/24fde855-b028-4970-a256-665ac7b6f2f4.jpg", caption: "Forever grateful to have you 🌹" },
  { src: "assets/images/3cbaf6e8-e395-47f5-86fa-605e68a2b781.JPG", caption: "My favourite place is next to you 💕" },
  { src: "assets/images/454aca93-2b70-48c5-aa59-75e00e21e02d.JPG", caption: "You + Me = Always 💞" },
  { src: "assets/images/5a0c725d-93ac-459c-ba77-8228fe656516.jpg", caption: "Together is my favourite place to be 🥰" },
  { src: "assets/images/6681b805-de04-4e26-9e05-a6adbec16535.jpg", caption: "Your happiness means the world to me 🌟" },
  { src: "assets/images/IMG_3670.JPG", caption: "Unforgettable memories with you 📸" },
  { src: "assets/images/IMG_9030.JPG", caption: "Pure love & pure joy 🌹" },
  { src: "assets/images/a0c78039-c1ad-42a6-96ae-a205a8ea1217.jpg", caption: "You are my greatest blessing 🙏💖" },
  { src: "assets/images/a47dd96f-31da-4184-9ee0-57db6f50fed0.jpg", caption: "Falling in love with you all over again 💘" },
  { src: "assets/images/b98926af-895e-42cd-9288-d62da090a275.jpg", caption: "Best memories together 🥰" },
  { src: "assets/images/f3cc9457-0405-40c0-90c6-47db57aaac85.jpg", caption: "My beautiful girl ✨❤️" },
  { src: "assets/images/f893034a-2123-4281-9110-9cd0a4384fd9.jpg", caption: "Always & Forever Yours 💞" },
  { src: "assets/images/ffcd60d6-2c3b-4d9b-8e68-ce101925c8f0.JPG", caption: "Happy Birthday My Love! 🎂💖" },
];

// Placeholder photos shown until you add your own
const PLACEHOLDER_PHOTOS = [
  { src: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=700&q=70", caption: "The smile that stole my heart ❤️" },
  { src: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=700&q=70", caption: "Every day with you is pure magic ✨" },
  { src: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=700&q=70", caption: "Forever grateful to have you 🌹" },
  { src: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?w=700&q=70", caption: "My favourite place is next to you 💕" },
  { src: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=700&q=70", caption: "You + Me = Always 💞" },
  { src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=700&q=70", caption: "Together is my favourite 🥰" },
];

(function initPhotoShow() {
  const photos = PHOTOS.length ? PHOTOS : PLACEHOLDER_PHOTOS;
  const stage = document.getElementById("slideStage");
  const captionEl = document.getElementById("slideCaption");
  const dotsEl = document.getElementById("slideDots");
  const top = document.getElementById("marqueeTop");
  const bottom = document.getElementById("marqueeBottom");

  // Slideshow slides + dots
  photos.forEach((p, i) => {
    const item = document.createElement("div");
    item.className = "slide-item";

    const bg = document.createElement("img");
    bg.src = p.src;
    bg.alt = "";
    bg.className = "slide-bg";

    const fg = document.createElement("img");
    fg.src = p.src;
    fg.alt = "Memory " + (i + 1);
    fg.className = "slide-fg";

    item.appendChild(bg);
    item.appendChild(fg);
    stage.appendChild(item);

    const dot = document.createElement("span");
    dotsEl.appendChild(dot);
  });
  const slides = stage.querySelectorAll(".slide-item");
  const dots = dotsEl.querySelectorAll("span");
  let current = -1;

  function showSlide(n) {
    if (current >= 0) {
      slides[current].classList.remove("active");
      dots[current].classList.remove("on");
    }
    current = n;
    // restart Ken Burns animation
    slides[current].classList.remove("active");
    void slides[current].offsetWidth;
    slides[current].classList.add("active");
    dots[current].classList.add("on");
    captionEl.classList.add("fade");
    setTimeout(() => {
      captionEl.textContent = photos[current].caption || "";
      captionEl.classList.remove("fade");
    }, 400);
  }
  showSlide(0);
  window.restartPhotoShow = () => showSlide(0);
  setInterval(() => showSlide((current + 1) % slides.length), 4500);

  // Marquee rows: duplicate the list so the loop is seamless
  function fillRow(row, list) {
    const items = list.concat(list); // 2x for -50% loop
    // repeat more if few photos, so the row is always wide enough
    const reps = Math.max(1, Math.ceil(10 / list.length));
    const base = [];
    for (let r = 0; r < reps; r++) base.push(...list);
    base.concat(base).forEach((p) => {
      const img = document.createElement("img");
      img.src = p.src;
      img.alt = "";
      row.appendChild(img);
    });
  }
  fillRow(top, photos);
  fillRow(bottom, photos.slice().reverse());
})();
