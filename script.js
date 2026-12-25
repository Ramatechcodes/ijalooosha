// ================================================================
// RAMATECHCODE BIRTHDAY TRIBUTE — MEDIA SETTINGS
// Put files in the matching assets subfolders, then list filenames.
// IMPORTANT: use relative website paths, NOT C:\Users\... paths.
// ================================================================

const CELEBRANT_NAME = "ABIODUN IJALO OOSHA";
const BIRTHDAY_DATE = ""; // Example: "2027-01-15" (YYYY-MM-DD)

// 1) ADD PHOTOS HERE.
// Put photos inside assets/photos/.
// Supported examples: .jpg, .jpeg, .png, .webp
// Change the filenames below to match your actual files exactly.
const PHOTO_SLIDES = [
  { src: "assets/boss.webp", caption: "THE CELEBRANT" },
  { src: "assets/photos/photo1.jpg", caption: "THE SUPERSTAR" },
  { src: "assets/photos/photo2.jpg", caption: "BEHIND THE SCENES" },
  { src: "assets/photos/photo3.jpg", caption: "A MOMENT TO REMEMBER" },
  { src: "assets/photos/photo4.jpg", caption: "THE LEGACY" }
];

// 2) ADD VIDEOS HERE.
// Put video files inside assets/videos/.
// MP4 is recommended. Keep each video reasonably compressed for mobile users.
const VIDEO_SLIDES = [
  { src: "assets/videos/movie1.mp4", title: "MOVIE MOMENT" },
  { src: "assets/videos/movie2.mp4", title: "BEHIND THE SCENES" },
  { src: "assets/videos/movie3.mp4", title: "BIRTHDAY TRIBUTE" }
];

// 3) ADD MUSIC HERE.
// Put a licensed/original MP3 inside assets/music/.
// ==================================================
// RAMATECHCODE — FOUR-SONG BIRTHDAY PLAYLIST
// ==================================================

const MUSIC_PLAYLIST = [
  {
    title: "YORUBA BIRTHDAY CELEBRATION",
    artist: "Birthday Special",
    src: "assets/music/song1.mp3"
  },
  {
    title: "AFROBEATS CELEBRATION",
    artist: "Birthday Special",
    src: "assets/music/song2.mp3"
  },
  {
    title: "SUPERSTAR ANTHEM",
    artist: "Birthday Special",
    src: "assets/music/song3.mp3"
  },
  {
    title: "LEGENDARY MOMENT",
    artist: "Birthday Special",
    src: "assets/music/song4.mp3"
  }
];

// ----- Main setup -----
document.title = `Happy Birthday ${CELEBRANT_NAME} | RAMATECHCODE`;
document.getElementById("heroName").textContent = CELEBRANT_NAME;
document.getElementById("portraitName").textContent = CELEBRANT_NAME;
document.getElementById("year").textContent = new Date().getFullYear();

// Intro screen
document.body.classList.add("locked");
document.getElementById("enterButton").addEventListener("click", () => {
  document.getElementById("introScreen").classList.add("dismissed");
  document.body.classList.remove("locked");
  setTimeout(() => document.getElementById("introScreen")?.remove(), 1100);
});

// Background music player
// ==================================================
// RAMATECHCODE FOUR-SONG MUSIC PLAYER
// ==================================================

const audio = document.getElementById("backgroundMusic");

const soundButton = document.getElementById("soundButton");
const musicNext = document.getElementById("musicNext");
const musicPrev = document.getElementById("musicPrev");
const musicTrackName = document.getElementById("musicTrackName");

let currentMusicIndex = 0;

// Load a selected song
function loadMusic(index, autoplay = false) {

  if (!MUSIC_PLAYLIST.length) return;

  currentMusicIndex =
    (index + MUSIC_PLAYLIST.length) % MUSIC_PLAYLIST.length;

  const song = MUSIC_PLAYLIST[currentMusicIndex];

  audio.src = song.src;
  audio.load();

  musicTrackName.textContent =
    `${currentMusicIndex + 1}/4 — ${song.title} | ${song.artist}`;

  if (autoplay) {
    playMusic();
  }
}

// Play music
async function playMusic() {

  try {

    await audio.play();

    soundButton.innerHTML =
      "♫ <span>SOUND ON</span>";

  } catch (error) {

    console.error("Music playback error:", error);

    alert(
      "Unable to play this song. Check the MP3 filename and folder."
    );

  }
}

// Pause music
function pauseMusic() {

  audio.pause();

  soundButton.innerHTML =
    "♫ <span>SOUND OFF</span>";

}

// Sound ON / OFF
soundButton.addEventListener("click", () => {

  if (audio.paused) {

    playMusic();

  } else {

    pauseMusic();

  }

});

// NEXT SONG
musicNext.addEventListener("click", () => {

  loadMusic(currentMusicIndex + 1, true);

});

// PREVIOUS SONG
musicPrev.addEventListener("click", () => {

  loadMusic(currentMusicIndex - 1, true);

});

// Automatically play next song when current song ends
audio.addEventListener("ended", () => {

  loadMusic(currentMusicIndex + 1, true);

});

// Update player status
audio.addEventListener("play", () => {

  soundButton.innerHTML =
    "♫ <span>SOUND ON</span>";

});

audio.addEventListener("pause", () => {

  soundButton.innerHTML =
    "♫ <span>SOUND OFF</span>";

});

// Load first song when website opens
loadMusic(0, false);

// Birthday countdown
function updateCountdown() {
  const note = document.getElementById("countdownNote");
  if (!BIRTHDAY_DATE) {
    note.textContent = "Add the birthday date in script.js to activate the countdown.";
    return;
  }
  const now = new Date();
  const target = new Date(`${BIRTHDAY_DATE}T00:00:00`);
  if (Number.isNaN(target.getTime())) { note.textContent = "Check the birthday date format in script.js."; return; }
  if (now.toDateString() === target.toDateString()) {
    note.textContent = "IT'S THE CELEBRATION DAY. HAPPY BIRTHDAY!";
  } else {
    if (target < now) target.setFullYear(now.getFullYear() + 1);
    note.textContent = "Counting down to a wonderful celebration.";
  }
  const diff = Math.max(0, target - now);
  const vals = {
    days: Math.floor(diff / 86400000),
    hours: Math.floor(diff % 86400000 / 3600000),
    minutes: Math.floor(diff % 3600000 / 60000),
    seconds: Math.floor(diff % 60000 / 1000)
  };
  Object.entries(vals).forEach(([id, value]) => document.getElementById(id).textContent = String(value).padStart(2, "0"));
}
updateCountdown(); setInterval(updateCountdown, 1000);

// Scroll reveal
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
} else document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));

// Mobile navigation
const nav = document.getElementById("mainNav");
document.getElementById("menuButton").addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

// ----- PERMANENT PHOTO SLIDESHOW -----
const photoImage = document.getElementById("photoSlideImage");
const photoCaption = document.getElementById("photoSlideCaption");
const photoCount = document.getElementById("photoSlideCount");
const photoDots = document.getElementById("photoDots");
const photoPlay = document.getElementById("photoPlay");
let photoIndex = 0;
let photoTimer = null;
let photoPlaying = true;
const validPhotos = PHOTO_SLIDES; // Edit PHOTO_SLIDES above to add/remove images.

function showPhoto(index) {
  if (!validPhotos.length) return;
  photoIndex = (index + validPhotos.length) % validPhotos.length;
  const item = validPhotos[photoIndex];
  photoImage.classList.add("changing");
  const nextImage = new Image();
  nextImage.onload = () => {
    photoImage.src = item.src;
    photoImage.alt = item.caption || "Birthday celebrant photo";
    photoCaption.textContent = item.caption || "THE CELEBRANT";
    photoCount.textContent = `${String(photoIndex + 1).padStart(2, "0")} / ${String(validPhotos.length).padStart(2, "0")}`;
    photoDots.querySelectorAll("button").forEach((dot, i) => dot.classList.toggle("active", i === photoIndex));
    requestAnimationFrame(() => photoImage.classList.remove("changing"));
  };
  nextImage.onerror = () => {
    console.error("Photo not found:", item.src, "Check filename and assets/photos folder.");
    photoCaption.textContent = `FILE NOT FOUND: ${item.src}`;
    photoImage.classList.remove("changing");
  };
  nextImage.src = item.src;
}
function startPhotoShow() {
  stopPhotoShow();
  if (validPhotos.length > 1) photoTimer = setInterval(() => showPhoto(photoIndex + 1), 4500);
  photoPlaying = true; photoPlay.textContent = "Ⅱ PAUSE SLIDESHOW";
}
function stopPhotoShow() {
  if (photoTimer) clearInterval(photoTimer);
  photoTimer = null; photoPlaying = false; photoPlay.textContent = "▶ PLAY SLIDESHOW";
}
validPhotos.forEach((photo, i) => {
  const dot = document.createElement("button");
  dot.className = "dot";
  dot.type = "button";
  dot.setAttribute("aria-label", `Show photo ${i + 1}`);
  dot.addEventListener("click", () => { showPhoto(i); if (photoPlaying) startPhotoShow(); });
  photoDots.append(dot);
});
document.getElementById("photoPrev").addEventListener("click", () => showPhoto(photoIndex - 1));
document.getElementById("photoNext").addEventListener("click", () => showPhoto(photoIndex + 1));
photoPlay.addEventListener("click", () => photoPlaying ? stopPhotoShow() : startPhotoShow());
if (validPhotos.length) { showPhoto(0); startPhotoShow(); }

// ----- PERMANENT VIDEO PLAYLIST -----
const video = document.getElementById("tributeVideo");
const videoEmpty = document.getElementById("videoEmpty");
const videoName = document.getElementById("videoTrackName");
const playlist = document.getElementById("videoPlaylist");
let videoIndex = -1;

function loadVideo(index, autoplay = false) {
  if (!VIDEO_SLIDES.length) {
    videoName.textContent = "ADD VIDEO FILES IN script.js";
    videoEmpty.hidden = false;
    return;
  }
  videoIndex = (index + VIDEO_SLIDES.length) % VIDEO_SLIDES.length;
  const item = VIDEO_SLIDES[videoIndex];
  video.src = item.src;
  video.load();
  videoName.textContent = item.title || `VIDEO ${videoIndex + 1}`;
  videoEmpty.hidden = true;
  playlist.querySelectorAll("button").forEach((button, i) => button.classList.toggle("active", i === videoIndex));
  if (autoplay) video.play().catch(() => {});
}
VIDEO_SLIDES.forEach((item, i) => {
  const button = document.createElement("button");
  button.className = "playlist-item";
  button.type = "button";
  button.innerHTML = `<span class="playlist-index">${String(i + 1).padStart(2, "0")}</span><span class="playlist-title"></span><span class="playlist-play">▶</span>`;
  button.querySelector(".playlist-title").textContent = item.title || `VIDEO ${i + 1}`;
  button.addEventListener("click", () => loadVideo(i, true));
  playlist.append(button);
});
document.getElementById("videoPrev").addEventListener("click", () => loadVideo(videoIndex - 1, true));
document.getElementById("videoNext").addEventListener("click", () => loadVideo(videoIndex + 1, true));
video.addEventListener("ended", () => { if (VIDEO_SLIDES.length > 1) loadVideo(videoIndex + 1, true); });
video.addEventListener("error", () => {
  if (video.src) videoName.textContent = "VIDEO FILE NOT FOUND — CHECK assets/videos/";
});
if (VIDEO_SLIDES.length) loadVideo(0, false);

// Guestbook demo: local browser storage only
const wishForm = document.getElementById("wishForm");
const wishList = document.getElementById("wishList");
const STORAGE_KEY = "ramatechcode-birthday-wishes-v2";
function renderWishes() {
  let wishes = [];
  try { wishes = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); } catch {}
  wishList.replaceChildren();
  wishes.slice().reverse().forEach(w => {
    const card = document.createElement("article"); card.className = "wish-card";
    const name = document.createElement("strong"); name.textContent = w.name;
    const msg = document.createElement("p"); msg.textContent = w.message;
    const date = document.createElement("small"); date.textContent = w.date;
    card.append(name, msg, date); wishList.append(card);
  });
}
wishForm.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("wishName").value.trim();
  const message = document.getElementById("wishMessage").value.trim();
  if (!name || !message) return;
  let wishes = [];
  try { wishes = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); } catch {}
  wishes.push({ name, message, date: new Date().toLocaleDateString() });
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes.slice(-80))); }
  catch { alert("Browser storage is full."); return; }
  wishForm.reset(); renderWishes();
});
renderWishes();

// Golden fireworks
document.getElementById("celebrateButton").addEventListener("click", () => {
  const stage = document.getElementById("fireworkStage");
  for (let burst = 0; burst < 7; burst++) {
    const cx = 10 + Math.random() * 80, cy = 12 + Math.random() * 70;
    for (let i = 0; i < 18; i++) {
      const spark = document.createElement("i"); spark.className = "spark";
      const angle = Math.PI * 2 * i / 18, distance = 35 + Math.random() * 100;
      spark.style.left = `${cx}%`; spark.style.top = `${cy}%`;
      spark.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
      spark.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
      stage.append(spark); setTimeout(() => spark.remove(), 1300);
    }
  }
});
