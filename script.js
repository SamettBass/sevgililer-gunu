// --- AYARLAR ---
const PASSCODE = "sedef"; 
const TYPEWRITER_TEXT = "Seni Çok Seviyorum..."; 
const TOTAL_PHOTOS = 21; 
const startDate = new Date("2024-05-16T00:00:00"); // 16 MAYIS 2024

// --- SEBEPLER ---
const reasons = [
    "Gülüşünle dünyamı aydınlattığın için.",
    "Bana baktığında zaman durduğu için.",
    "Varlığın bana sonsuz bir huzur verdiği için.",
    "Sabahları günaydın mesajınla güne başlamayı sevdiğim için.",
    "Benimle saçma sapan şeylere bile güldüğün için.",
    "Sadece sen olduğun için.",
    "Varlığınla hayatımdaki tüm 'bug'ları temizlediğin için.",
    "Gözlerinin derinliğinde kaybolduğum için.",
    "Çok güzel bir geleceğimiz olduğu için."
    
];

const loginScreen = document.getElementById('login-screen');
const mainContent = document.getElementById('main-content');
const music = document.getElementById('bg-music');
const errorMsg = document.getElementById('error-msg');

// --- GİRİŞ KONTROL ---
function checkPassword() {
    const input = document.getElementById('password-input').value;
    
    if (input === PASSCODE) {
        loginScreen.style.opacity = '0';
        setTimeout(() => {
            loginScreen.style.display = 'none';
            mainContent.classList.remove('hidden');
            music.play().catch(e => console.log("Otomatik oynatma engellendi"));
            startTypewriter();
            createGallery(); 
            initCanvas();   // Arka plan efekti
            initStarMap();  // YILDIZ HARİTASI BAŞLAT
        }, 1000);
    } else {
        errorMsg.innerText = "Şifre yanlış prenses...";
    }
}

// --- CANLI SAYAÇ ---
function updateTimer() {
    const now = new Date();
    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const timerDiv = document.getElementById('timer');
    if (timerDiv) {
        timerDiv.innerText = `${days} Gün ${hours} Saat ${minutes} Dakika ${seconds} Saniye`;
    }
}
setInterval(updateTimer, 1000);
updateTimer(); 

// --- AKILLI GALERİ (Responsive) ---
function createGallery() {
    const spinner = document.getElementById('spinner');
    spinner.innerHTML = ""; 
    const angle = 360 / TOTAL_PHOTOS; 
    let zDistance;
    
    if(window.innerWidth < 768) { zDistance = 550; } else { zDistance = 1000; }

    for (let i = 1; i <= TOTAL_PHOTOS; i++) {
        const img = document.createElement('img');
        img.src = `${i}.jpg`; 
        img.onerror = function() { this.style.display = 'none'; }; 
        img.style.transform = `rotateY(${ (i - 1) * angle }deg) translateZ(${zDistance}px)`;
        spinner.appendChild(img);
    }
}

// --- YENİ: YILDIZ HARİTASI FONKSİYONU ---
function initStarMap() {
    const canvas = document.getElementById('constellation-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Boyutları ayarla
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    const stars = [];
    const heartStars = [];
    const width = canvas.width;
    const height = canvas.height;

    // A) Rastgele Arka Plan Yıldızları
    for (let i = 0; i < 80; i++) {
        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 1.5,
            opacity: Math.random()
        });
    }

    // B) Kalp Takımyıldızı Noktalarını Hesapla
    const centerX = width / 2;
    const centerY = height / 2;
    const scale = Math.min(width, height) / 30; // Ölçekleme

    for (let t = 0; t < Math.PI * 2; t += 0.2) {
        let x = 16 * Math.pow(Math.sin(t), 3);
        let y = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
        
        x = centerX + x * scale;
        y = centerY - y * scale; // Y eksenini düzelt
        heartStars.push({ x, y });
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);

        // Yıldızları Çiz
        ctx.fillStyle = "white";
        stars.forEach(star => {
            ctx.globalAlpha = star.opacity;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fill();
            star.opacity += (Math.random() - 0.5) * 0.05; // Twinkle efekti
            if (star.opacity < 0) star.opacity = 0;
            if (star.opacity > 1) star.opacity = 1;
        });

        // Kalp Çizgilerini Çiz
        ctx.globalAlpha = 0.5;
        ctx.strokeStyle = "rgba(255, 77, 109, 0.6)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i < heartStars.length; i++) {
            const s = heartStars[i];
            if (i === 0) ctx.moveTo(s.x, s.y); else ctx.lineTo(s.x, s.y);
        }
        ctx.closePath();
        ctx.stroke();

        // Kalp Noktalarını (Yıldızlarını) Çiz
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#ffb3c1";
        heartStars.forEach(s => {
            ctx.beginPath();
            ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
            ctx.fill();
        });

        requestAnimationFrame(draw);
    }
    draw();
}

window.addEventListener('resize', () => {
    if(!mainContent.classList.contains('hidden')) {
        createGallery();
        initStarMap(); // Boyut değişince haritayı yenile
    }
    const canvas = document.getElementById('heart-canvas');
    if(canvas) { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
});

// --- TIKLAMA PATLAMASI ---
document.addEventListener('click', function(e) {
    if(!e.target.closest('button') && !e.target.closest('.modal-content') && !e.target.closest('input')) {
        createBurst(e.clientX, e.clientY);
    }
});

function createBurst(x, y) {
    const particleCount = 8;
    for (let i = 0; i < particleCount; i++) {
        const heart = document.createElement('div');
        heart.classList.add('burst-heart');
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        
        const tx = (Math.random() - 0.5) * 150; 
        const ty = (Math.random() - 0.5) * 150;
        heart.style.setProperty('--tx', `${tx}px`);
        heart.style.setProperty('--ty', `${ty}px`);
        
        const colors = ['#ff4d6d', '#ff8fa3', '#fff'];
        heart.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1000);
    }
}

// --- DİĞERLERİ ---
function openLetter() { document.getElementById('letter-modal').style.display = 'flex'; }
function closeLetter() { document.getElementById('letter-modal').style.display = 'none'; }
window.onclick = function(event) {
    const modal = document.getElementById('letter-modal');
    if (event.target == modal) modal.style.display = 'none';
}

function startTypewriter() {
    let i = 0;
    const h1 = document.getElementById('typewriter');
    h1.innerHTML = "";
    function type() {
        if (i < TYPEWRITER_TEXT.length) {
            h1.innerHTML += TYPEWRITER_TEXT.charAt(i);
            i++;
            setTimeout(type, 100);
        }
    }
    type();
}

function generateReason() {
    const display = document.getElementById('reason-display');
    const randomIndex = Math.floor(Math.random() * reasons.length);
    display.style.opacity = 0;
    setTimeout(() => {
        display.innerText = reasons[randomIndex];
        display.style.opacity = 1;
    }, 300);
}

function initCanvas() {
    const canvas = document.getElementById('heart-canvas');
    if(!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const particles = [];
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 2 - 1;
            this.speedY = Math.random() * 2 - 1;
            this.color = `rgba(255, ${Math.random()*150}, 150, ${Math.random()*0.5})`;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
            if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
        }
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    for (let i = 0; i < 60; i++) particles.push(new Particle());
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animate);
    }
    animate();
}