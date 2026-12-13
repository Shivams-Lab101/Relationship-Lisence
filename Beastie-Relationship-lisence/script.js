 const bgm = new Audio('bgmusic.mp3');
bgm.loop = true;
bgm.volume = 0.3;

const btn = document.getElementById('musicBtn');
let started = false;

function updateBtn() {
    btn.textContent = (!bgm.paused) ? '🔊' : '🔇';
}

function startMusic() {
    if (started) return;
    bgm.play()
       .then(() => { started = true; updateBtn(); })
       .catch(() => { /* still blocked — we'll retry on next gesture */ });
}

// 1. Try autoplay right away
startMusic();

// 2. If blocked, start on the FIRST user gesture of any kind
['click', 'touchstart', 'keydown', 'scroll'].forEach(evt => {
    document.addEventListener(evt, startMusic, { once: true, passive: true });
});

// 3. Music toggle button
btn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!started) { startMusic(); return; }

    if (bgm.paused) bgm.play();
    else            bgm.pause();

    updateBtn();
});

// Keep the icon in sync if playback changes by itself
bgm.addEventListener('play',  updateBtn);
bgm.addEventListener('pause', updateBtn);
document.getElementById('whatBtn').addEventListener('click', function() {
            window.location.href = 'inside.html'; // Change this to your file name
        });
        setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.classList.add('fade-out');
    
    // START THE MUSIC HERE
    bgm.play().catch(e => console.log("Audio blocked:", e));

    setTimeout(() => {
        loader.style.display = 'none';
    }, 500);
    
}, 2000);