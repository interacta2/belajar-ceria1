// ==================== DATA STORAGE & CORE SYSTEM ====================

// Data Alfabet A-Z
const alphabetData = [
  { upper: "A", lower: "a", image: "<img src='https://img.icons8.com/color/128/apple.png'>", name: "Apel" },
  { upper: "B", lower: "b", image: "<img src='https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/26bd.png'>", name: "Bola" },
  { upper: "C", lower: "c", image: "<img src='https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/1f98e.png'>", name: "Cicak" },
  { upper: "D", lower: "d", image: "<img src='https://img.icons8.com/color/128/sheep.png'>", name: "Domba" },
  { upper: "E", lower: "e", image: "<img src='https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/1f985.png'>", name: "Elang" },
  { upper: "F", lower: "f", image: "<img src='https://img.icons8.com/color/128/camera.png'>", name: "Foto" },
  { upper: "G", lower: "g", image: "<img src='https://img.icons8.com/color/128/elephant.png'>", name: "Gajah" },
  { upper: "H", lower: "h", image: "<img src='https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/1f42f.png'>", name: "Harimau" },
  { upper: "I", lower: "i", image: "<img src='https://img.icons8.com/color/128/fish.png'>", name: "Ikan" },
  { upper: "J", lower: "j", image: "<img src='https://img.icons8.com/color/128/giraffe.png'>", name: "Jerapah" },
  { upper: "K", lower: "k", image: "<img src='https://img.icons8.com/color/128/cat.png'>", name: "Kucing" },
  { upper: "L", lower: "l", image: "<img src='https://img.icons8.com/color/128/bee.png'>", name: "Lebah" },
  { upper: "M", lower: "m", image: "<img src='https://img.icons8.com/color/128/car.png'>", name: "Mobil" },
  { upper: "N", lower: "n", image: "<img src='https://img.icons8.com/color/128/pineapple.png'>", name: "Nanas" },
  { upper: "O", lower: "o", image: "<img src='https://img.icons8.com/color/128/pill.png'>", name: "Obat" },
  { upper: "P", lower: "p", image: "<img src='https://img.icons8.com/color/128/banana.png'>", name: "Pisang" },
  { upper: "Q", lower: "q", image: "<img src='https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/1f4d6.png'>", name: "Quran" },
  { upper: "R", lower: "r", image: "<img src='https://img.icons8.com/color/128/home.png'>", name: "Rumah" },
  { upper: "S", lower: "s", image: "<img src='https://img.icons8.com/color/128/cow.png'>", name: "Sapi" },
  { upper: "T", lower: "t", image: "<img src='https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/1f3a9.png'>", name: "Topi" },
  { upper: "U", lower: "u", image: "<img src='https://img.icons8.com/color/128/snake.png'>", name: "Ular" },
  { upper: "V", lower: "v", image: "<img src='https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/1f3fa.png'>", name: "Vas" },
  { upper: "W", lower: "w", image: "<img src='https://img.icons8.com/color/128/carrot.png'>", name: "Wortel" },
  { upper: "X", lower: "x", image: "<img src='https://img.icons8.com/color/128/xylophone.png'>", name: "Xilofon" },
  { upper: "Y", lower: "y", image: "<img src='https://fonts.gstatic.com/s/e/notoemoji/latest/1fa80/512.png'>", name: "Yoyo" },
  { upper: "Z", lower: "z", image: "<img src='https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f993.png'>", name: "Zebra" }
];

const achievements = [
  { id: "first_write", name: "Penulis Pemula", icon: "✍️", desc: "Menulis 1 huruf", type: "write", requirement: 1, kategori: "Menulis" },
  { id: "write_5", name: "Jago Menulis", icon: "📝", desc: "Menulis 5 huruf", type: "write", requirement: 5, kategori: "Menulis" },
  { id: "write_10", name: "Penulis Hebat", icon: "🖊️", desc: "Menulis 10 huruf", type: "write", requirement: 10, kategori: "Menulis" },
  { id: "write_25", name: "Penulis Berbakat", icon: "✒️", desc: "Menulis 25 huruf", type: "write", requirement: 25, kategori: "Menulis" },
  { id: "write_50", name: "Maestro Menulis", icon: "🏅", desc: "Menulis 50 huruf", type: "write", requirement: 50, kategori: "Menulis" },
  { id: "all_letters", name: "Pahlawan Alfabet", icon: "🔤", desc: "Menulis semua A-Z", type: "all_letters", requirement: 26, kategori: "Menulis" },
  { id: "first_read", name: "Pembaca Pemula", icon: "📖", desc: "Membaca 1 kata", type: "read", requirement: 1, kategori: "Membaca" },
  { id: "read_10", name: "Rajin Membaca", icon: "📚", desc: "Membaca 10 kata", type: "read", requirement: 10, kategori: "Membaca" },
  { id: "read_25", name: "Kutu Buku", icon: "🐛", desc: "Membaca 25 kata", type: "read", requirement: 25, kategori: "Membaca" },
  { id: "read_50", name: "Pustakawan Cilik", icon: "🏛️", desc: "Membaca 50 kata", type: "read", requirement: 50, kategori: "Membaca" },
  { id: "read_100", name: "Raja Membaca", icon: "👑", desc: "Membaca 100 kata", type: "read", requirement: 100, kategori: "Membaca" },
  { id: "first_math", name: "Ahli Hitung Pemula", icon: "🔢", desc: "Menjawab 1 soal", type: "math", requirement: 1, kategori: "Berhitung" },
  { id: "math_10", name: "Jago Hitung", icon: "🧮", desc: "Menjawab 10 soal", type: "math", requirement: 10, kategori: "Berhitung" },
  { id: "math_25", name: "Master Hitung", icon: "🎓", desc: "Menjawab 25 soal", type: "math", requirement: 25, kategori: "Berhitung" },
  { id: "math_50", name: "Jenius Matematika", icon: "🧠", desc: "Menjawab 50 soal", type: "math", requirement: 50, kategori: "Berhitung" },
  { id: "perfect_score", name: "Nilai Sempurna", icon: "💯", desc: "Dapat nilai 100 di kuis", type: "perfect_math", requirement: 1, kategori: "Berhitung" },
  { id: "streak_7", name: "Pekan Rajin", icon: "📅", desc: "Belajar 7 hari berturut-turut", type: "streak", requirement: 7, kategori: "Spesial" },
  { id: "streak_30", name: "Bulan Rajin", icon: "🗓️", desc: "Belajar 30 hari berturut-turut", type: "streak", requirement: 30, kategori: "Spesial" },
  { id: "all_categories", name: "Bintang Super", icon: "⭐", desc: "Mendapat semua lencana", type: "all_achievements", requirement: 1, kategori: "Spesial" },
  { id: "collector", name: "Kolektor Lencana", icon: "🎯", desc: "Mendapat 10 lencana", type: "collect", requirement: 10, kategori: "Spesial" }
];

let studentsList = [];
let studentProgress = {};

function loadData() {
  const storedList = localStorage.getItem("bc_students_list");
  if (storedList) studentsList = JSON.parse(storedList);
  
  const storedProgress = localStorage.getItem("bc_students_progress");
  if (storedProgress) {
    studentProgress = JSON.parse(storedProgress);
  } else {
    for (let s of studentsList) {
      studentProgress[s] = { umur: 5, writeCount: 0, writtenLetters: [], readCount: 0, mathCount: 0, perfectMathCount: 0, streakDays: 1, lastActive: new Date().toISOString().split('T')[0], achievements: [] };
    }
  }
  saveData();
}

function saveData() {
  localStorage.setItem("bc_students_list", JSON.stringify(studentsList));
  localStorage.setItem("bc_students_progress", JSON.stringify(studentProgress));
}

function addStudent(name, umur = 5) {
  if (studentsList.includes(name)) return false;
  studentsList.push(name);
  studentProgress[name] = {
    umur: parseInt(umur) || 5,
    writeCount: 0, writtenLetters: [],
    readCount: 0, mathCount: 0, perfectMathCount: 0,
    fillBlankCount: 0, spokCount: 0, cerpenCount: 0,
    streakDays: 1, lastActive: new Date().toISOString().split('T')[0],
    achievements: [], subModeStats: {}
  };
  saveData();
  return true;
}

function getStudentProgress(name) {
  if (!studentProgress[name]) {
    studentProgress[name] = { umur: 5, writeCount: 0, writtenLetters: [], readCount: 0, mathCount: 0, perfectMathCount: 0, fillBlankCount: 0, spokCount: 0, cerpenCount: 0, streakDays: 1, lastActive: new Date().toISOString().split('T')[0], achievements: [], subModeStats: {} };
    saveData();
  }
  const p = studentProgress[name];
  if (p.fillBlankCount === undefined) p.fillBlankCount = 0;
  if (p.spokCount      === undefined) p.spokCount      = 0;
  if (p.cerpenCount    === undefined) p.cerpenCount    = 0;
  if (p.subModeStats   === undefined) p.subModeStats   = {};
  return p;
}

// Catat aktivitas per sub-mode spesifik (mis. "berhitung_balon", "membaca_mengeja")
// supaya dashboard guru bisa breakdown sampai level mode, bukan cuma kategori besar.
function catatSubMode(studentName, subModeKey) {
  if (!subModeKey) return;
  let progress = getStudentProgress(studentName);
  if (!progress.subModeStats) progress.subModeStats = {};
  progress.subModeStats[subModeKey] = (progress.subModeStats[subModeKey] || 0) + 1;
}

function updateStreak(studentName) {
  let progress = getStudentProgress(studentName);
  let today = new Date().toISOString().split('T')[0];
  let lastActive = progress.lastActive || today;
  if (lastActive !== today) {
    let yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
    let yesterdayStr = yesterday.toISOString().split('T')[0];
    if (lastActive === yesterdayStr) { progress.streakDays = (progress.streakDays || 0) + 1; } else { progress.streakDays = 1; }
    progress.lastActive = today; saveData();
  }
  return progress.streakDays;
}

function updateWritingProgress(studentName, letter) {
  let progress = getStudentProgress(studentName);
  progress.writeCount = (progress.writeCount || 0) + 1;
  if (!progress.writtenLetters) progress.writtenLetters = [];
  if (!progress.writtenLetters.includes(letter)) progress.writtenLetters.push(letter);
  updateStreak(studentName); checkAchievements(studentName); saveData();
  return progress;
}

function updateReadingProgress(studentName, subMode = null) {
  let progress = getStudentProgress(studentName); progress.readCount = (progress.readCount || 0) + 1;
  catatSubMode(studentName, subMode);
  updateStreak(studentName); checkAchievements(studentName); saveData();
}

function updateMathProgress(studentName, isPerfect = false, subMode = null) {
  let progress = getStudentProgress(studentName); progress.mathCount = (progress.mathCount || 0) + 1;
  if (isPerfect) progress.perfectMathCount = (progress.perfectMathCount || 0) + 1;
  catatSubMode(studentName, subMode);
  updateStreak(studentName); checkAchievements(studentName); saveData();
}

function checkAchievements(studentName) {
  let progress = getStudentProgress(studentName); let earnedIds = progress.achievements || []; let newAch = []; let totalEarned = earnedIds.length;
  for (let ach of achievements) {
    if (earnedIds.includes(ach.id)) continue;
    let earned = false;
    if (ach.type === "write" && (progress.writeCount || 0) >= ach.requirement) earned = true;
    else if (ach.type === "all_letters" && (progress.writtenLetters || []).length >= 26) earned = true;
    else if (ach.type === "read" && (progress.readCount || 0) >= ach.requirement) earned = true;
    else if (ach.type === "math" && (progress.mathCount || 0) >= ach.requirement) earned = true;
    else if (ach.type === "perfect_math" && (progress.perfectMathCount || 0) >= ach.requirement) earned = true;
    else if (ach.type === "streak" && (progress.streakDays || 0) >= ach.requirement) earned = true;
    else if (ach.type === "collect" && totalEarned >= ach.requirement) earned = true;
    else if (ach.type === "all_achievements" && earnedIds.length >= achievements.length - 2) earned = true;
    if (earned) { earnedIds.push(ach.id); newAch.push(ach); totalEarned++; }
  }
  if (newAch.length > 0) { progress.achievements = earnedIds; saveData(); sessionStorage.setItem("new_achievements_" + studentName, JSON.stringify(newAch)); }
  return newAch;
}

function getCurrentUser() { return sessionStorage.getItem("bc_current_user"); }
function setCurrentUser(name) { sessionStorage.setItem("bc_current_user", name); }
function clearCurrentUser() { sessionStorage.removeItem("bc_current_user"); }

loadData();


// ==================== SYSTEM AUDIO (BGM, SFX & TTS) CONTROLLER GLOBAL ====================
let bgm = null;

// Mengatur nilai default volume awal jika belum ada di memori browser
if (!localStorage.getItem("bgm_saved_volume")) localStorage.setItem("bgm_saved_volume", "0.2");
if (!localStorage.getItem("sfx_saved_volume")) localStorage.setItem("sfx_saved_volume", "0.6");

// 🔥 FUNGSI GLOBAL MAININ SUARA EFEK (Salah/Benar/Klik Tombol)
function playSfx(audioPath) {
  const sfx = new Audio(audioPath);
  sfx.volume = parseFloat(localStorage.getItem("sfx_saved_volume") || "0.6");
  sfx.play().catch(err => console.log("Gagal memutar SFX:", err));
}

// FUNGSI SUARA BAWAAN WEB (TTS - Text to Speech)
function speak(text) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  
  if (bgm && !bgm.paused) { bgm.volume = 0.02; }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'id-ID';
  utterance.rate = 0.8;
  utterance.pitch = 1.2;
  
  // Ikat volume TTS dengan slider SFX agar sinkron semalam suntuk!
  let savedSfxVol = localStorage.getItem("sfx_saved_volume");
  utterance.volume = savedSfxVol ? parseFloat(savedSfxVol) : 0.6;
  
  utterance.onend = function() {
    if (bgm) { bgm.volume = parseFloat(localStorage.getItem("bgm_saved_volume") || "0.2"); }
  };
  utterance.onerror = function() {
    if (bgm) { bgm.volume = parseFloat(localStorage.getItem("bgm_saved_volume") || "0.2"); }
  };
  
  let voices = window.speechSynthesis.getVoices();
  let indoVoice = voices.find(voice => voice.lang === 'id-ID');
  if (indoVoice) utterance.voice = indoVoice;
  
  window.speechSynthesis.speak(utterance);
}

function jalankanBgm() {
  if (bgm) return; 
  bgm = new Audio();
  
  let currentFile = window.location.pathname.split('/').pop();
  if (currentFile === 'index.html' || currentFile === '') {
    bgm.src = './assets/backsong.mp3';
  } else {
    bgm.src = '../assets/backsong.mp3';
  }
  
  bgm.loop = true;
  bgm.volume = parseFloat(localStorage.getItem("bgm_saved_volume") || "0.2"); 
  
  let savedTime = localStorage.getItem("bgm_current_time");
  if (savedTime) { bgm.currentTime = parseFloat(savedTime); }
  
  bgm.play()
    .then(() => { localStorage.setItem("bgm_status_aktif", "true"); })
    .catch(err => { console.log("Autoplay Musik ditahan browser..."); });
  
  bgm.addEventListener('timeupdate', () => {
    localStorage.setItem("bgm_current_time", bgm.currentTime);
  });
}

function aturVolumeBgm(nilaiVolume) {
  if (bgm) {
    bgm.volume = parseFloat(nilaiVolume);
  }
  localStorage.setItem("bgm_saved_volume", nilaiVolume);
}

function aturVolumeSfx(nilaiVolume) {
  localStorage.setItem("sfx_saved_volume", nilaiVolume);
}

// 🛠️ INJEKSI OTOMATIS POP-UP SETTING GEAR (⚙️) DI SEMUA HALAMAN
function suntikTombolSettingGlobal() {
  if (document.getElementById("uiGlobalSettingBox")) return;

  const bVol = localStorage.getItem("bgm_saved_volume") || "0.2";
  const sVol = localStorage.getItem("sfx_saved_volume") || "0.6";

  const box = document.createElement("div");
  box.id = "uiGlobalSettingBox";
  box.style.position = "fixed";
  box.style.top = "15px";
  box.style.right = "15px";
  box.style.zIndex = "99999";

  box.innerHTML = `
    <button id="btnGearGlobal" style="background: #ffffff; border: 3px solid #ffb347; width: 42px; height: 42px; border-radius: 50%; font-size: 1.3rem; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 10px rgba(0,0,0,0.15); transition: 0.2s;">⚙️</button>
    <div id="popoverGearGlobal" style="display: none; position: absolute; top: 50px; right: 0; background: white; padding: 15px; border-radius: 20px; box-shadow: 0 10px 25px rgba(0,0,0,0.2); width: 220px; flex-direction: column; gap: 12px; border: 2px solid #ffcd94; font-family: 'Poppins', sans-serif;">
      <div style="display: flex; flex-direction: column; gap: 4px;">
        <span style="color: #c25d00; font-size: 0.8rem; font-weight: bold;">🎵 Musik Latar (BGM)</span>
        <input type="range" id="slideBgmGlobal" min="0" max="0.5" step="0.05" value="${bVol}" style="width:100%; cursor:pointer;">
      </div>
      <div style="display: flex; flex-direction: column; gap: 4px;">
        <span style="color: #c25d00; font-size: 0.8rem; font-weight: bold;">🔊 Efek Suara (SFX) & TTS</span>
        <input type="range" id="slideSfxGlobal" min="0" max="1" step="0.1" value="${sVol}" style="width:100%; cursor:pointer;">
      </div>
    </div>
  `;

  document.body.appendChild(box);

  const btnGear = document.getElementById("btnGearGlobal");
  const popover = document.getElementById("popoverGearGlobal");
  const slideBgm = document.getElementById("slideBgmGlobal");
  const slideSfx = document.getElementById("slideSfxGlobal");

  // Fix Anti-Bubbling: Menggunakan stopPropagation agar popover bekerja mutlak saat diklik
  btnGear.addEventListener("click", (e) => {
    e.stopPropagation();
    if (popover.style.display === "none" || popover.style.display === "") {
      popover.style.display = "flex";
      btnGear.style.transform = "rotate(45deg)";
    } else {
      popover.style.display = "none";
      btnGear.style.transform = "rotate(0deg)";
    }
  });

  popover.addEventListener("click", (e) => { e.stopPropagation(); });

  document.addEventListener("click", () => {
    popover.style.display = "none";
    btnGear.style.transform = "rotate(0deg)";
  });

  slideBgm.addEventListener("input", (e) => { aturVolumeBgm(e.target.value); });
  slideSfx.addEventListener("input", (e) => { aturVolumeSfx(e.target.value); });
}

function inisialisasiOtomatisBgm() {
  jalankanBgm();
  suntikTombolSettingGlobal(); // Auto-render tombol setting di halaman manapun!

  document.addEventListener('click', () => {
    if (bgm && bgm.paused) {
      bgm.play().catch(e => console.log(e));
      localStorage.setItem("bgm_status_aktif", "true");
    }
  }, { once: true });
}

window.addEventListener('DOMContentLoaded', inisialisasiOtomatisBgm);
// ==================== PROGRESS SPESIFIK PER AKTIVITAS ====================
function updateFillBlankProgress(studentName) {
  let progress = getStudentProgress(studentName);
  progress.fillBlankCount = (progress.fillBlankCount || 0) + 1;
  progress.readCount      = (progress.readCount      || 0) + 1;
  updateStreak(studentName); checkAchievements(studentName); saveData();
}

function updateSpokProgress(studentName) {
  let progress = getStudentProgress(studentName);
  progress.spokCount = (progress.spokCount || 0) + 1;
  progress.readCount = (progress.readCount || 0) + 1;
  updateStreak(studentName); checkAchievements(studentName); saveData();
}

function updateCerpenProgress(studentName) {
  let progress = getStudentProgress(studentName);
  progress.cerpenCount = (progress.cerpenCount || 0) + 1;
  progress.readCount   = (progress.readCount   || 0) + 1;
  updateStreak(studentName); checkAchievements(studentName); saveData();
}
