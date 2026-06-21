// ==================== FUNGSI KHUSUS MURID ====================

// Cek login murid
function checkMuridLogin() {
    let currentUser = getCurrentUser();
    if (!currentUser) {
        showStudentSelector();
        return false;
    }
    const userNameSpan = document.getElementById("userName");
    if (userNameSpan) userNameSpan.innerHTML = `🧒 ${currentUser}`;
    return true;
}

// Form login/daftar super mandiri (Anti-Macet / Anti-Mental)
function showStudentSelector() {
    let html = `
        <div style="max-width: 400px; margin: 40px auto; padding: 30px; background: #fff5e6; border-radius: 30px; border: 2px solid #ffd966; box-shadow: 0 10px 0 #b97f2e; text-align: center;">
            <h2 style="color: #5a3a1a; margin-bottom: 20px;">👋 Selamat Datang!</h2>
            <p style="color: #8B5E3C; margin-bottom: 25px; font-size: 0.95rem;">Silakan masukkan nama dan umurmu untuk mulai belajar ya!</p>
            
            <div id="studentSelectorMessage" class="message" style="display: none; margin-bottom: 15px; padding: 10px; border-radius: 10px; font-size: 0.9rem;"></div>
            
            <div style="margin-bottom: 20px; text-align: left;">
                <label style="display: block; color: #5a3a1a; font-weight: bold; margin-bottom: 8px; margin-left: 10px;">Nama:</label>
                <input type="text" id="studentNameInput" placeholder="Ketik namamu di sini..." style="width: 100%; padding: 12px 20px; border-radius: 20px; border: 2px solid #ffd966; font-size: 1rem; color: #5a3a1a; box-sizing: border-box; outline: none;">
            </div>
            
            <div style="margin-bottom: 30px; text-align: left;">
                <label style="display: block; color: #5a3a1a; font-weight: bold; margin-bottom: 8px; margin-left: 10px;">Umur:</label>
                <input type="number" id="studentAgeInput" min="5" max="15" placeholder="Masukkan umurmu..." style="width: 100%; padding: 12px 20px; border-radius: 20px; border: 2px solid #ffd966; font-size: 1rem; color: #5a3a1a; box-sizing: border-box; outline: none;">
            </div>
            
            <button id="btnMasukMandiri" style="width: 100%; padding: 15px; background: #ff8c42; color: white; border: none; border-radius: 25px; font-size: 1.1rem; font-weight: bold; cursor: pointer; box-shadow: 0 5px 0 #b97f2e; transition: all 0.2s;">
                🚀 Mulai Belajar!
            </button>
        </div>
    `;
    
    document.getElementById("mainContent").innerHTML = html;

    const btnMasuk = document.getElementById("btnMasukMandiri");
    const msgDiv = document.getElementById("studentSelectorMessage");

    btnMasuk.onclick = function() {
        let rawName = document.getElementById("studentNameInput").value.trim();
        let age = document.getElementById("studentAgeInput").value.trim();
        
        if (!rawName) {
            msgDiv.style.display = "block";
            msgDiv.style.background = "#ffebee";
            msgDiv.style.color = "#c62828";
            msgDiv.innerHTML = "Nama panggilannya belum diisi nih, isi dulu ya!";
            return;
        }

        let umurAngka = parseInt(age);
        if (!age || isNaN(umurAngka) || umurAngka < 5 || umurAngka > 15) {
            msgDiv.style.display = "block";
            msgDiv.style.background = "#ffebee";
            msgDiv.style.color = "#c62828";
            msgDiv.innerHTML = "Isi kolom umur dengan angka antara 5 sampai 15 tahun ya!";
            return;
        }

        let baseName = rawName.charAt(0).toUpperCase() + rawName.slice(1).toLowerCase();
        let name = baseName + " (" + age + ")"; 
        
        // PERBAIKAN UTAMA: Simpan umur ke SEMUA kemungkinan kunci data yang dicari sistem Guru
        localStorage.setItem('umur_' + name, age);                  // Contoh: "umur_Akbar (9)"
        localStorage.setItem('umur_' + name.toLowerCase(), age);    // Contoh: "umur_akbar (9)"
        localStorage.setItem('umur_' + baseName, age);              // Contoh: "umur_Akbar"
        localStorage.setItem('umur_' + baseName.toLowerCase(), age);// Contoh: "umur_akbar"
        
        // Tambahan pencegahan: Masukkan umur langsung ke dalam objek progress bawaan data.js
        try {
            if (typeof getStudentProgress === 'function') {
                let progress = getStudentProgress(name);
                if (progress) {
                    progress.age = umurAngka;
                    progress.umur = umurAngka;
                }
                let progressBase = getStudentProgress(baseName);
                if (progressBase) {
                    progressBase.age = umurAngka;
                    progressBase.umur = umurAngka;
                }
            }
        } catch (e) {
            console.log("Sinkronisasi objek progress dilewati.");
        }
        
        try {
            if (typeof studentsList !== 'undefined' && !studentsList.includes(name)) {
                studentsList.push(name);
            }
            if (typeof addStudent === 'function') addStudent(name, age);
            if (typeof saveData === 'function') saveData();
        } catch (e) {
            console.log("Sinkronisasi database utama dilewati.");
        }
        
        if (typeof setCurrentUser === 'function') {
            setCurrentUser(name);
        } else {
            localStorage.setItem('currentUser', name);
        }
        
        window.location.reload();
    };
}

// Render dashboard murid
function renderMuridDashboard() {
    let currentUser = getCurrentUser();
    if (!currentUser) {
        showStudentSelector();
        return;
    }

    let umurSiswa = parseInt(localStorage.getItem('umur_' + currentUser)) || 
                    parseInt(localStorage.getItem('umur_' + currentUser.toLowerCase())) || 5;

    if (umurSiswa < 5) umurSiswa = 5;
    if (umurSiswa > 15) umurSiswa = 15;

    let warnaTema = "#c25d00";       
    let warnaBorder = "#ffd966";     
    let shadowCard = "#b97f2e";      
    let bgCard = "linear-gradient(145deg, #ffffff, #fff5e6)"; 

    let teksSambutan = `Halo, ${currentUser.split(" ")[0]}!`;
    let deskripsiMenulis = "";
    let deskripsiMembaca = "";
    let deskripsiBerhitung = "";

    if (umurSiswa >= 5 && umurSiswa <= 7) {
        deskripsiMenulis = "Latihan Huruf & Angka Lucu 🎈";
        deskripsiMembaca = "Belajar Mengeja Suku Kata 🍎";
        deskripsiBerhitung = "Tambah & Kurang Sederhana 🧸";
    } else if (umurSiswa >= 8 && umurSiswa <= 11) {
        deskripsiMenulis = "Menulis Kata & Kalimat Pendek ✍️";
        deskripsiMembaca = "Membaca Dongeng & Cerita Seru 📖";
        deskripsiBerhitung = "Perkalian & Pembagian Asyik ✖️";
    } else {
        deskripsiMenulis = "Menulis Cerita & Artikel Kreatif 📝";
        deskripsiMembaca = "Membaca Pemahaman & Analisis Teks 📚";
        deskripsiBerhitung = "Tantangan Matematika Campuran 🎲";
    }

    let progress = { writeCount: 0, readCount: 0, mathCount: 0 };
    try {
        if (typeof getStudentProgress === 'function') {
            progress = getStudentProgress(currentUser) || progress;
        }
    } catch(e) {}
    
    let totalAktivitas = (progress.writeCount || 0) + (progress.readCount || 0) + (progress.mathCount || 0);

    let html = `
        <div style="min-height: 100%; display: flex; flex-direction: column; font-family: inherit;">
            <div style="text-align: center; margin-bottom: 25px;">
                <h2 style="color: #5a3a1a; font-size: clamp(1.3rem, 5vw, 1.8rem); margin-bottom: 5px;">${teksSambutan}</h2>
                <p style="color: #8B5E3C; font-size: clamp(0.8rem, 3.5vw, 0.95rem);">Umurmu ${umurSiswa} Tahun. Yuk, pilih materi tantanganmu hari ini!</p>
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(12px, 3vw, 20px); margin-bottom: 30px;">
                <div class="card" onclick="window.location.href='menulis.html'" style="cursor: pointer; background: ${bgCard}; border-radius: clamp(35px, 6vw, 50px); padding: clamp(20px, 5vw, 30px) clamp(10px, 3vw, 15px); text-align: center; box-shadow: 0 clamp(8px, 2vw, 12px) 0 ${shadowCard}; border: 2px solid ${warnaBorder};">
                    <div style="font-size: clamp(2.5rem, 8vw, 3.5rem);">✍️</div>
                    <div style="font-size: clamp(1rem, 4vw, 1.3rem); font-weight: bold; color: ${warnaTema}; margin-top: 10px;">Menulis</div>
                    <div style="font-size: clamp(0.7rem, 3vw, 0.85rem); color: #8B5E3C; margin-top: 5px; font-weight: 500;">${deskripsiMenulis}</div>
                </div>

                <div class="card" onclick="window.location.href='membaca.html'" style="cursor: pointer; background: ${bgCard}; border-radius: clamp(35px, 6vw, 50px); padding: clamp(20px, 5vw, 30px) clamp(10px, 3vw, 15px); text-align: center; box-shadow: 0 clamp(8px, 2vw, 12px) 0 ${shadowCard}; border: 2px solid ${warnaBorder};">
                    <div style="font-size: clamp(2.5rem, 8vw, 3.5rem);">📖</div>
                    <div style="font-size: clamp(1rem, 4vw, 1.3rem); font-weight: bold; color: ${warnaTema}; margin-top: 10px;">Membaca</div>
                    <div style="font-size: clamp(0.7rem, 3vw, 0.85rem); color: #8B5E3C; margin-top: 5px; font-weight: 500;">${deskripsiMembaca}</div>
                </div>

                <div class="card" onclick="window.location.href='berhitung.html'" style="cursor: pointer; background: ${bgCard}; border-radius: clamp(35px, 6vw, 50px); padding: clamp(20px, 5vw, 30px) clamp(10px, 3vw, 15px); text-align: center; box-shadow: 0 clamp(8px, 2vw, 12px) 0 ${shadowCard}; border: 2px solid ${warnaBorder};">
                    <div style="font-size: clamp(2.5rem, 8vw, 3.5rem);">🔢</div>
                    <div style="font-size: clamp(1rem, 4vw, 1.3rem); font-weight: bold; color: ${warnaTema}; margin-top: 10px;">Berhitung</div>
                    <div style="font-size: clamp(0.7rem, 3vw, 0.85rem); color: #8B5E3C; margin-top: 5px; font-weight: 500;">${deskripsiBerhitung}</div>
                </div>
            </div>
            
            <div style="background: #fff3e0; border-radius: clamp(35px, 6vw, 50px); padding: clamp(15px, 4vw, 25px); margin-bottom: 20px;">
                <h3 style="color: #c25d00; text-align: center; margin-bottom: 20px; font-size: clamp(1.1rem, 4.5vw, 1.4rem);">📊 Statistik Belajarmu</h3>
                <div style="display: flex; justify-content: space-around; flex-wrap: wrap; gap: 15px;">
                    <div style="flex: 1; min-width: 100px; text-align: center; background: white; border-radius: 30px; padding: clamp(12px, 3vw, 18px); box-shadow: 0 4px 8px rgba(0,0,0,0.05);">
                        <div style="font-size: clamp(1.8rem, 6vw, 2.5rem); font-weight: bold; color: #ff8c42;">${progress.writeCount || 0}</div>
                        <div style="font-size: clamp(0.75rem, 3vw, 0.9rem); color: #8B5E3C;">✍️ Menulis</div>
                    </div>
                    <div style="flex: 1; min-width: 100px; text-align: center; background: white; border-radius: 30px; padding: clamp(12px, 3vw, 18px); box-shadow: 0 4px 8px rgba(0,0,0,0.05);">
                        <div style="font-size: clamp(1.8rem, 6vw, 2.5rem); font-weight: bold; color: #ff8c42;">${progress.readCount || 0}</div>
                        <div style="font-size: clamp(0.75rem, 3vw, 0.9rem); color: #8B5E3C;">📖 Membaca</div>
                    </div>
                    <div style="flex: 1; min-width: 100px; text-align: center; background: white; border-radius: 30px; padding: clamp(12px, 3vw, 18px); box-shadow: 0 4px 8px rgba(0,0,0,0.05);">
                        <div style="font-size: clamp(1.8rem, 6vw, 2.5rem); font-weight: bold; color: #ff8c42;">${progress.mathCount || 0}</div>
                        <div style="font-size: clamp(0.75rem, 3vw, 0.9rem); color: #8B5E3C;">🔢 Berhitung</div>
                    </div>
                </div>
                <div style="text-align: center; margin-top: 18px; font-size: clamp(0.9rem, 4vw, 1.1rem); color: #5a3a1a;">
                    ✨ Total aktivitas: <strong style="font-size: clamp(1.1rem, 5vw, 1.4rem); color: #ff8c42;">${totalAktivitas}</strong> kali ✨
                </div>
            </div>
        </div>
    `;
    
    document.getElementById("mainContent").innerHTML = html;
}

// ========== FUNGSI PROGRESS & LOGOUT ==========
function updateReadingProgressMurid(studentName) {
    let progress = getStudentProgress(studentName);
    progress.readCount = (progress.readCount || 0) + 1;
    saveData();
    checkAchievements(studentName);
}

function updateMathProgressMurid(studentName, isPerfect = false) {
    let progress = getStudentProgress(studentName);
    progress.mathCount = (progress.mathCount || 0) + 1;
    if (isPerfect) progress.perfectMathCount = (progress.perfectMathCount || 0) + 1;
    saveData();
    checkAchievements(studentName);
}

function logoutMurid() {
    clearCurrentUser();
    window.location.href = "../index.html";
}