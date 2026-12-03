// 1. 8 Characters Data
const characters = [
  {
    name: "Ethan Winters",
    role: "SUBJECT 01 // PROTAGONIST",
    desc: "A relentless father driven into a snowbound nightmare to rescue his daughter Rose from ancient horrors lurking inside the valley.",
    threat: "SURVIVOR",
    zone: "THE VILLAGE",
    quote: "\"I don't care what it takes. I'm getting Rose back.\"",
    img: "./images/model-1.jpg"
  },
  {
    name: "Alcina Dimitrescu",
    role: "SUBJECT 02 // LORD OF THE CASTLE",
    desc: "Towering aristocratic mistress of Castle Dimitrescu, commanding her bloodthirsty daughters with ruthless elegance and razor claws.",
    threat: "EXTREME",
    zone: "CASTLE DIMITRESCU",
    quote: "\"So we finally meet, Ethan Winters...\"",
    img: "./images/model-2.jpg"
  },
  {
    name: "Karl Heisenberg",
    role: "SUBJECT 03 // ENGINEER OF WAR",
    desc: "A cynical, trench-coat-clad lord who manipulates magnetic fields and constructs mechanical horrors deep beneath the factory.",
    threat: "CRITICAL",
    zone: "HEISENBERG FACTORY",
    quote: "\"Let's see what you're really made of, Ethan.\"",
    img: "./images/model-3.jpg"
  },
  {
    name: "Chris Redfield",
    role: "SUBJECT 04 // HOUND WOLF LEADER",
    desc: "A hardened veteran operating in the shadows with his elite squad, carrying out a ruthless mission shrouded in secrecy.",
    threat: "CLASSIFIED",
    zone: "PERIMETER ZONE",
    quote: "\"Stay out of this, Ethan. You're out of your depth.\"",
    img: "./images/model-4.jpg"
  },
  {
    name: "Donna Beneviento",
    role: "SUBJECT 05 // MISTRESS OF ILLUSIONS",
    desc: "Shrouded in black mourning veils, she speaks through her eerie porcelain doll Angie while trapping victims in hallucinatory dread.",
    threat: "PSYCHOLOGICAL",
    zone: "HOUSE BENEVENTO",
    quote: "\"Don't leave... play with us forever.\"",
    img: "./images/model-5.jpg"
  },
  {
    name: "Mother Miranda",
    role: "SUBJECT 06 // SOVEREIGN PROPHET",
    desc: "The enigmatic deity worshiped by the villagers, orchestrating a dark ritual tied to the Megamycete and Ethan's bloodline.",
    threat: "OMEGA",
    zone: "CEREMONY SITE",
    quote: "\"Everything in this village belongs to me.\"",
    img: "./images/model-6.jpg"
  },
  {
    name: "Salvatore Moreau",
    role: "SUBJECT 07 // KEEPER OF THE RESERVOIR",
    desc: "A deformed outcast hiding within the flooded mines, desperate for Mother Miranda's approval at any monstrous cost.",
    threat: "HIGH",
    zone: "SUNKEN RESERVOIR",
    quote: "\"I'm the best! Look at me, Mother!\"",
    img: "./images/model-7.jpg"
  },
  {
    name: "Bela Dimitrescu",
    role: "SUBJECT 08 // ELDEST DAUGHTER",
    desc: "Sadistic and razor-sharp, dissolving into a swarm of flesh-eating insects to stalk prey through frozen castle corridors.",
    threat: "LETHAL",
    zone: "WINE CELLAR",
    quote: "\"Fresh man-blood... how delicious.\"",
    img: "./images/model-8.jpg"
  }
];

let currentIndex = 0;

const charName = document.getElementById("char-name");
const charRole = document.getElementById("char-role");
const charDesc = document.getElementById("char-desc");
const charThreat = document.getElementById("char-threat");
const charZone = document.getElementById("char-zone");
const charQuote = document.getElementById("char-quote");
const charMainImg = document.getElementById("char-main-img");
const modelFrame = document.getElementById("model-frame");
const charCounter = document.getElementById("char-counter");
const thumbsContainer = document.getElementById("char-thumbs");
const sceneStrip = document.getElementById("scene-strip");

function initSelectors() {
  characters.forEach((char, idx) => {
    const circle = document.createElement("div");
    circle.className = `thumb-circle ${idx === 0 ? "active" : ""}`;
    circle.innerHTML = `<img src="${char.img}" alt="${char.name}" />`;
    circle.addEventListener("click", () => selectCharacter(idx));
    thumbsContainer.appendChild(circle);

    if (idx < 5) {
      const stripItem = document.createElement("div");
      stripItem.className = `scene-thumb ${idx === 0 ? "active" : ""}`;
      stripItem.innerHTML = `<img src="${char.img}" alt="${char.name}" />`;
      stripItem.addEventListener("click", () => selectCharacter(idx));
      sceneStrip.appendChild(stripItem);
    }
  });
}

function selectCharacter(index) {
  if (index === currentIndex) return;
  currentIndex = index;
  const data = characters[index];

  modelFrame.style.opacity = "0.15";
  modelFrame.style.transform = "scale(0.96)";

  setTimeout(() => {
    charName.textContent = data.name;
    charRole.textContent = data.role;
    charDesc.textContent = data.desc;
    charThreat.textContent = data.threat;
    charZone.textContent = data.zone;
    charQuote.textContent = data.quote;
    charMainImg.src = data.img;
    charCounter.textContent = `0${index + 1} / 0${characters.length}`;

    modelFrame.style.opacity = "1";
    modelFrame.style.transform = "scale(1)";
  }, 220);

  document.querySelectorAll(".thumb-circle").forEach((el, i) => {
    el.classList.toggle("active", i === index);
  });
  document.querySelectorAll(".scene-thumb").forEach((el, i) => {
    el.classList.toggle("active", i === index);
  });
}

document.getElementById("next-char-btn").addEventListener("click", () => {
  selectCharacter((currentIndex + 1) % characters.length);
});

initSelectors();

// 2. Background Horror Music Playlist (2 Tracks Auto-Cycle)
const playlist = [
  "./music/horror-1.mp3",
  "./music/horror-2.mp3"
];

let currentTrack = 0;
let isPlaying = false;

const bgMusic = document.getElementById("bg-music");
const introGate = document.getElementById("intro-gate");
const enterBtn = document.getElementById("enter-btn");
const musicToggle = document.getElementById("music-toggle");
const nextTrackBtn = document.getElementById("next-track-btn");
const eqBars = document.getElementById("eq-bars");
const musicLabel = document.getElementById("music-label");

function playTrack(index, targetVol = 0.65) {
  currentTrack = index % playlist.length;
  bgMusic.src = playlist[currentTrack];
  bgMusic.volume = targetVol;

  bgMusic.play().then(() => {
    isPlaying = true;
    eqBars.classList.add("playing");
    musicLabel.textContent = `TRACK ${currentTrack + 1}`;
  }).catch((err) => {
    console.log("Audio play error:", err);
    musicLabel.textContent = "CLICK PLAY";
  });
}

bgMusic.addEventListener("ended", () => {
  playTrack(currentTrack + 1);
});

enterBtn.addEventListener("click", () => {
  introGate.classList.add("hidden");
  playTrack(0);
});

musicToggle.addEventListener("click", () => {
  if (isPlaying) {
    bgMusic.pause();
    isPlaying = false;
    eqBars.classList.remove("playing");
    musicLabel.textContent = "MUTED";
  } else {
    playTrack(currentTrack);
  }
});

nextTrackBtn.addEventListener("click", () => {
  playTrack(currentTrack + 1);
});

// 3. Playable Locations Carousel
const locTrack = document.getElementById("loc-track");
let locOffset = 0;

document.getElementById("loc-next").addEventListener("click", () => {
  locOffset = locOffset >= 1 ? 0 : locOffset + 1;
  locTrack.style.transform = `translateX(-${locOffset * 280}px)`;
});

document.getElementById("loc-prev").addEventListener("click", () => {
  locOffset = locOffset <= 0 ? 1 : locOffset - 1;
  locTrack.style.transform = `translateX(-${locOffset * 280}px)`;
});

// 4. Editions Modal
const modal = document.getElementById("order-modal");
const modalTitle = document.getElementById("modal-title");

document.querySelectorAll(".buy-trigger").forEach(btn => {
  btn.addEventListener("click", () => {
    modalTitle.textContent = btn.dataset.edition;
    modal.classList.add("open");
  });
});

document.getElementById("close-modal").addEventListener("click", () => {
  modal.classList.remove("open");
});

// 5. Floating Ash / Fog Particles
const canvas = document.getElementById("dust-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

for (let i = 0; i < 45; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 0.5,
    dx: (Math.random() - 0.5) * 0.4,
    dy: -Math.random() * 0.5 - 0.15
  });
}


function animateDust() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(220, 210, 200, 0.5)";
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
    p.x += p.dx;
    p.y += p.dy;
    if (p.y < 0) p.y = canvas.height;
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
  });
  requestAnimationFrame(animateDust);
}
animateDust();