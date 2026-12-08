// 1. Music Player System
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicLabel = document.getElementById('musicLabel');
const discIcon = document.getElementById('discIcon');
let isPlaying = false;

musicToggle.addEventListener('click', () => {
  if (!isPlaying) {
    bgMusic.play().catch(() => {
      alert("GitHub folder mein 'song.mp3' naam ki audio file upload karein ya HTML mein song ka link paste karein!");
    });
    musicLabel.textContent = "Playing Song";
    discIcon.classList.add('playing');
    isPlaying = true;
  } else {
    bgMusic.pause();
    musicLabel.textContent = "Play Music";
    discIcon.classList.remove('playing');
    isPlaying = false;
  }
});

// 2. Keypad Passcode Logic (Passcode: 0220)
const CORRECT_PIN = "0220";
let currentPin = "";

function openPasscode() {
  clearPin();
  document.getElementById('passcodeModal').style.display = 'flex';
}

function updateDots() {
  const dots = document.querySelectorAll('#pinDots .dot');
  dots.forEach((dot, idx) => {
    dot.classList.toggle('filled', idx < currentPin.length);
  });
}

function pressKey(num) {
  if (currentPin.length < 4) {
    currentPin += num;
    updateDots();
    if (currentPin.length === 4) {
      setTimeout(checkPin, 220);
    }
  }
}

function clearPin() {
  currentPin = "";
  updateDots();
}

function checkPin() {
  const box = document.getElementById('passcodeBox');
  if (currentPin === CORRECT_PIN) {
    document.getElementById('passcodeModal').style.display = 'none';
    document.getElementById('letterModal').style.display = 'flex';
    if (!isPlaying) {
      musicToggle.click(); // Unlock hote hi gaana automatically start ho jayega
    }
  } else {
    box.classList.add('shake');
    setTimeout(() => {
      box.classList.remove('shake');
      clearPin();
    }, 400);
  }
}

function closeLetter() {
  document.getElementById('letterModal').style.display = 'none';
}

// 3. Floating Butterflies & Sparkles Canvas Animation
const canvas = document.getElementById('magicCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = Array.from({ length: 48 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  size: Math.random() * 3 + 1.5,
  speedY: Math.random() * 0.6 + 0.2,
  speedX: (Math.random() - 0.5) * 0.5,
  isButterfly: Math.random() > 0.82
}));

function animateMagic() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.y -= p.speedY;
    p.x += Math.sin(p.y * 0.02) * 0.6 + p.speedX;

    if (p.y < -20) {
      p.y = canvas.height + 20;
      p.x = Math.random() * canvas.width;
    }

    if (p.isButterfly) {
      ctx.font = "16px serif";
      ctx.fillText("🦋", p.x, p.y);
    } else {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 195, 228, 0.78)";
      ctx.shadowBlur = 10;
      ctx.shadowColor = "#ff85b3";
      ctx.fill();
    }
  });
  requestAnimationFrame(animateMagic);
}
animateMagic();

// Screen resize hone par canvas adjust karein
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
