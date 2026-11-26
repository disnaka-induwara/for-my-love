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
// 1. RUNAWAY "NO" BUTTON LOGIC (Desktop & Mobile)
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
let isRunawayActive = false;

function moveNoButton(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }

  // Switch to fixed/absolute position on first hover/touch
  if (!isRunawayActive) {
    isRunawayActive = true;
    btnNo.style.position = "fixed";
    btnNo.style.zIndex = "999";
  }

  // Calculate safe bounds
  const btnWidth = btnNo.offsetWidth || 100;
  const btnHeight = btnNo.offsetHeight || 50;
  const padding = 25;

  const maxX = window.innerWidth - btnWidth - padding;
  const maxY = window.innerHeight - btnHeight - padding;

  const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
  const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

  btnNo.style.left = `${randomX}px`;
  btnNo.style.top = `${randomY}px`;

  // Change text playfully
  btnNo.textContent = funnyResponses[responseIndex];
  responseIndex = (responseIndex + 1) % funnyResponses.length;
}

// Trigger runaway on mouse hover (Desktop)
btnNo.addEventListener("mouseenter", moveNoButton);
btnNo.addEventListener("mouseover", moveNoButton);

// Trigger runaway on touch/press (Mobile) so it's impossible to tap!
btnNo.addEventListener("touchstart", moveNoButton, { passive: false });
btnNo.addEventListener("pointerdown", moveNoButton);
btnNo.addEventListener("click", (e) => {
  e.preventDefault();
  moveNoButton();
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
  if (bgMusic && bgMusic.src && !bgMusic.src.endsWith("undefined")) {
    bgMusic.play().then(() => {
      musicIcon.textContent = "🔊";
    }).catch(err => {
      console.log("No custom MP3 found yet or autoplay restricted, falling back to romantic chime synthesizer:", err);
      // Soft synthetic music box chime fallback
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContext();
        startMelodyLoop();
        musicIcon.textContent = "🔊";
      } catch (e) {
        console.error(e);
      }
    });
  } else {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
      startMelodyLoop();
      musicIcon.textContent = "🔊";
    } catch (e) {}
  }
}

musicToggle.addEventListener("click", () => {
  if (bgMusic && !bgMusic.paused) {
    bgMusic.pause();
    musicIcon.textContent = "🔇";
  } else if (bgMusic && bgMusic.paused && bgMusic.currentTime > 0) {
    bgMusic.play();
    musicIcon.textContent = "🔊";
  } else if (isSynthesizing) {
    isSynthesizing = false;
    musicIcon.textContent = "🔇";
  } else if (audioCtx) {
    startMelodyLoop();
    musicIcon.textContent = "🔊";
  }
});

// ========================================================
// 4. CANDLE BLOWING INTERACTION
// ========================================================
function blowOutCandle() {
  if (!candleFlame.classList.contains("blown-out")) {
    candleFlame.classList.add("blown-out");
    candleInstruction.innerHTML = "🎉 <strong>YAY! Your wish is going to come true!</strong> 🌟🎂";
    blowBtn.style.display = "none";

    // Little confetti burst for candle
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  }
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
