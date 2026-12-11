// 0. BACKGROUND MUSIC PLAYLIST (music/track1.mp4, music/track2.mp4, music/track3.mp4)
const playlist = [
  { title: "Sumaiya Special", src: "music/track1.mp4" },
  { title: "Cake Special", src: "music/track2.mp4" },
  { title: "Carew Special", src: "music/track3.mp4" }
];

let currentTrackIdx = 0;
let isBassBoosted = true;
let failedAttempts = 0;

const bgMusic = document.getElementById("bgMusic");
const playPauseBtn = document.getElementById("playPauseBtn");
const trackNameEl = document.getElementById("trackName");
const eqBars = document.getElementById("eqBars");
const bassBtn = document.getElementById("bassBtn");

function loadTrack(idx) {
  currentTrackIdx = idx;
  bgMusic.src = playlist[currentTrackIdx].src;
  trackNameEl.textContent = playlist[currentTrackIdx].title;
}

function playCurrentTrack() {
  bgMusic.volume = isBassBoosted ? 1.0 : 0.65;
  bgMusic.play().then(() => {
    failedAttempts = 0;
    if (playPauseBtn) playPauseBtn.innerHTML = "&#10074;&#10074;";
    if (eqBars) eqBars.classList.add("playing");
  }).catch(() => {
    if (failedAttempts < playlist.length - 1) {
      failedAttempts++;
      const nextIdx = (currentTrackIdx + 1) % playlist.length;
      loadTrack(nextIdx);
      playCurrentTrack();
    } else {
      if (playPauseBtn) playPauseBtn.innerHTML = "&#9654;";
      if (eqBars) eqBars.classList.remove("playing");
    }
  });
}

function toggleBassBoost() {
  isBassBoosted = !isBassBoosted;
  if (bassBtn) {
    bassBtn.classList.toggle("active", isBassBoosted);
  }
  bgMusic.volume = isBassBoosted ? 1.0 : 0.65;
}

function enterArena() {
  if (window.location.hash) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;

  const arenaGate = document.getElementById("arenaGate");
  if (arenaGate) {
    arenaGate.classList.add("entered");
  }
  document.body.classList.remove("locked");

  failedAttempts = 0;
  if (!bgMusic.getAttribute("src")) {
    loadTrack(0);
  }
  playCurrentTrack();
}

function toggleMusic() {
  if (!bgMusic.getAttribute("src")) {
    loadTrack(currentTrackIdx);
  }

  if (bgMusic.paused) {
    playCurrentTrack();
  } else {
    bgMusic.pause();
    if (playPauseBtn) playPauseBtn.innerHTML = "&#9654;";
    if (eqBars) eqBars.classList.remove("playing");
  }
}

function nextTrack() {
  failedAttempts = 0;
  const nextIdx = (currentTrackIdx + 1) % playlist.length;
  loadTrack(nextIdx);
  playCurrentTrack();
}

bgMusic.addEventListener("error", () => {
  if (failedAttempts < playlist.length - 1) {
    failedAttempts++;
    const nextIdx = (currentTrackIdx + 1) % playlist.length;
    loadTrack(nextIdx);
    playCurrentTrack();
  }
});

bgMusic.addEventListener("ended", nextTrack);

// 1. DJ PORTAL DATA (images/dj1.jpeg to images/dj3.jpeg)
const djLineup = [
  {
    id: 1,
    name: "BOTANI ASIF",
    date: "DECEMBER 29",
    day: "Tuesday",
    genre: "EDM Drop's",
    setTime: "11:30 PM – 02:30 AM",
    img: "images/dj1.jpeg",
    desc: "ek plate bhat e hoy na 7 plate lage. polare whiskey khawaite parle dance floor e agun dhorai dey."
  },
  {
    id: 2,
    name: "CAKE SUMIT",
    date: "DECEMBER 30",
    day: "Wednesday",
    genre: "Bass & Electro",
    setTime: "12:00 AM – 03:00 AM",
    img: "images/dj2.jpeg",
    desc: "Cake dekhle matha nosto hoye jay. bhai brother chine na. ckae khawaile dloor e dj perfornmence purai top..."
  },
  {
    id: 3,
    name: "DJ COSTA",
    date: "DECEMBER 31",
    day: "Thusday",
    genre: "Afro & Techno",
    setTime: "11:00 PM – 03:00 AM",
    img: "images/dj3.jpeg",
    desc: "Ashol kobriraj. majhemjahe whiskey kahile jin e dhore tokhon kaoke chine na . tobe eta shotto gan bajanor pasha pashi nacheo fatafati."
  }
];

// 2. PARTY PICTURES DATA (images/1.jpeg to images/10.jpeg)
const partyPhotos = [
  { id: 1, title: "Main Floor Sparklers", img: "images/1.jpeg" },
  { id: 2, title: "VIP Booth Toast", img: "images/2.jpeg" },
  { id: 3, title: "Midnight Crowd Energy", img: "images/3.jpeg" },
  { id: 4, title: "Crimson Lantern Lounge", img: "images/4.jpeg" },
  { id: 5, title: "DJ Console Spotlight", img: "images/5.jpeg" },
  { id: 6, title: "Champagne Parade", img: "images/6.jpeg" },
  { id: 7, title: "Signature Cocktails", img: "images/7.jpeg" },
  { id: 8, title: "Late Night Techno Set", img: "images/8.jpeg" },
  { id: 9, title: "Afterhours Finale", img: "images/9.jpeg" },
  { id: 10, title: "VIP Lounge Encore", img: "images/10.jpeg" }
];

let currentLightboxIdx = 0;

function renderDjPortal() {
  const grid = document.getElementById("djGrid");
  if (!grid) return;
  grid.innerHTML = djLineup.map((dj) => `
    <article class="dj-card reveal" onclick="openDjModal(${dj.id})">
      <div class="dj-poster">
        <img src="${dj.img}" alt="${dj.name}" />
        <div class="dj-poster-overlay"></div>
        <span class="dj-club-tag">Nocturne</span>
        <div class="dj-poster-caption">
          <h3>${dj.name}</h3>
          <p>${dj.day} &bull; ${dj.date}</p>
        </div>
      </div>
      <div class="dj-pill-bar">
        <div class="dj-pill-name">${dj.name}</div>
        <div class="dj-pill-date">
          <strong>${dj.date}</strong>
          <span>${dj.day}</span>
        </div>
      </div>
    </article>
  `).join("");
}

function renderPartyGallery() {
  const grid = document.getElementById("partyGalleryGrid");
  if (!grid) return;
  grid.innerHTML = partyPhotos.map((p, idx) => {
    const numLabel = p.id < 10 ? `0${p.id}` : `${p.id}`;
    return `
      <article class="party-card reveal" onclick="openLightbox(${idx})">
        <div class="party-img-wrap">
          <img src="${p.img}" alt="${p.title}" />
        </div>
        <div class="party-card-footer">
          <h3>${p.title}</h3>
          <span class="photo-num">${numLabel}</span>
        </div>
      </article>
    `;
  }).join("");
}

const hamburgerBtn = document.getElementById("hamburgerBtn");
const mobileDrawer = document.getElementById("mobileDrawer");

if (hamburgerBtn && mobileDrawer) {
  hamburgerBtn.addEventListener("click", () => {
    mobileDrawer.classList.toggle("open");
  });
}

function closeMobileMenu() {
  if (mobileDrawer) {
    mobileDrawer.classList.remove("open");
  }
}

window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if (navbar) {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  }
});

function openDjModal(id) {
  const dj = djLineup.find((item) => item.id === id);
  if (!dj) return;
  document.getElementById("djModalImg").src = dj.img;
  document.getElementById("djModalGenre").textContent = dj.genre;
  document.getElementById("djModalDate").textContent = `${dj.day}, ${dj.date}`;
  document.getElementById("djModalName").textContent = dj.name;
  document.getElementById("djModalDesc").textContent = dj.desc;
  document.getElementById("djModalTime").textContent = `Set Time: ${dj.setTime}`;
  document.getElementById("djModal").classList.add("active");
}

function closeDjModal() {
  document.getElementById("djModal").classList.remove("active");
}

function openLightbox(idx) {
  currentLightboxIdx = idx;
  updateLightbox();
  document.getElementById("lightboxModal").classList.add("active");
}

function closeLightbox() {
  document.getElementById("lightboxModal").classList.remove("active");
}

function stepLightbox(dir) {
  currentLightboxIdx = (currentLightboxIdx + dir + partyPhotos.length) % partyPhotos.length;
  updateLightbox();
}

function updateLightbox() {
  const item = partyPhotos[currentLightboxIdx];
  document.getElementById("lightboxImg").src = item.img;
  document.getElementById("lightboxCaption").textContent = `${item.title} (${currentLightboxIdx + 1} / ${partyPhotos.length})`;
}

function openActionModal(title) {
  document.getElementById("actionModalTitle").textContent = title;
  document.getElementById("bookingForm").classList.remove("hidden");
  document.getElementById("bookingSuccess").classList.add("hidden");
  document.getElementById("actionModal").classList.add("active");
}

function closeActionModal() {
  document.getElementById("actionModal").classList.remove("active");
}

function submitBooking(e) {
  e.preventDefault();
  document.getElementById("bookingForm").classList.add("hidden");
  document.getElementById("bookingSuccess").classList.remove("hidden");
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeDjModal();
    closeLightbox();
    closeActionModal();
  }
  if (document.getElementById("lightboxModal").classList.contains("active")) {
    if (e.key === "ArrowRight") stepLightbox(1);
    if (e.key === "ArrowLeft") stepLightbox(-1);
  }
});

function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }
  document.body.classList.add("locked");
  loadTrack(0);
  renderDjPortal();
  renderPartyGallery();
  initScrollReveal();
});