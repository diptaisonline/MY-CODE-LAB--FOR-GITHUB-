// Add your own MP3 files to the music folder and edit this playlist.
const playlist = [
  { title: "Our Wedding Song", src: "music/song-01.mp3" },
  { title: "A Little Romance", src: "music/song-02.mp3" },
  { title: "Forever & Always", src: "music/song-03.mp3" }
];

const entryScreen = document.getElementById("entryScreen");
const enterButton = document.getElementById("enterButton");
const audio = document.getElementById("audio");
const player = document.getElementById("musicPlayer");
const trackTitle = document.getElementById("trackTitle");
const playPause = document.getElementById("playPause");
let currentTrack = 0;
let isMuted = false;

function loadTrack(index, shouldPlay = false) {
  currentTrack = (index + playlist.length) % playlist.length;
  audio.src = playlist[currentTrack].src;
  trackTitle.textContent = playlist[currentTrack].title;
  if (shouldPlay) {
    audio.play().then(() => playPause.textContent = "Ⅱ")
      .catch(() => {
        playPause.textContent = "▶";
        trackTitle.textContent = "Add MP3 files to /music";
      });
  }
}

enterButton.addEventListener("click", async () => {
  entryScreen.classList.add("is-hidden");
  document.body.classList.remove("locked");
  player.classList.add("visible");
  loadTrack(currentTrack, true); // Browser permits playback after this visitor click.
});

playPause.addEventListener("click", async () => {
  if (!audio.src) loadTrack(currentTrack);
  if (audio.paused) {
    try { await audio.play(); playPause.textContent = "Ⅱ"; }
    catch { trackTitle.textContent = "Please add your MP3 files"; }
  } else {
    audio.pause();
    playPause.textContent = "▶";
  }
});

document.getElementById("nextTrack").addEventListener("click", () => loadTrack(currentTrack + 1, true));
document.getElementById("prevTrack").addEventListener("click", () => loadTrack(currentTrack - 1, true));
document.getElementById("muteButton").addEventListener("click", () => {
  isMuted = !isMuted;
  audio.muted = isMuted;
  document.getElementById("muteButton").textContent = isMuted ? "×" : "♪";
});
audio.addEventListener("ended", () => loadTrack(currentTrack + 1, true));
audio.addEventListener("play", () => playPause.textContent = "Ⅱ");
audio.addEventListener("pause", () => playPause.textContent = "▶");

// Demo only: shows a local confirmation. It does not send or store guest information.
document.getElementById("rsvpForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const guest = document.getElementById("guestName").value.trim();
  const answer = document.querySelector('input[name="attendance"]:checked')?.value;
  const message = answer === "accepts"
    ? `Thank you, ${guest}. We can't wait to celebrate with you!`
    : `Thank you for letting us know, ${guest}.`;
  document.getElementById("formMessage").textContent = message;
  event.target.reset();
});

// Mobile navigation
document.getElementById("menuToggle").addEventListener("click", () => {
  document.querySelector(".site-header nav").classList.toggle("open");
});
document.querySelectorAll(".site-header nav a").forEach(link => {
  link.addEventListener("click", () => document.querySelector(".site-header nav").classList.remove("open"));
});

// Reveal sections as they enter the viewport.
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Keep the entry layer locked until the visitor explicitly enters.
document.body.classList.add("locked");
loadTrack(0);
