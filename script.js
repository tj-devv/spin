const prizes = [
  {
    name: "5GB Data Bundle",
    message:
      "🚀 Enjoy blazing fast internet with your 5GB data bundle! Perfect for streaming, gaming, and staying connected with friends and family. Valid for 30 days!",
  },
  {
    name: "₵50 Mobile Money",
    message:
      "💰 Amazing! ₵50 has been credited to your mobile money wallet! Use it for payments, transfers, or top up your account. Money matters made easy!",
  },
  {
    name: "₵20 Airtime",
    message: "📞 ₵20 airtime credit is yours! Make unlimited calls, send messages, and stay connected. Perfect for those important conversations!",
  },
  {
    name: "MTN Branded T-Shirt",
    message:
      "👕 Rock your brand new MTN Digital Week t-shirt with pride! Show off your MTN spirit and commemorate this amazing event. Style meets technology!",
  },
  {
    name: "10GB Data Bundle",
    message:
      "🔥 JACKPOT! 10GB of premium high-speed data is all yours! Stream 4K videos, download movies, play online games - the internet is your playground for the next month!",
  },
  {
    name: "₵100 Mobile Money",
    message:
      "💎 INCREDIBLE! ₵100 mobile money credit - that's some serious spending power! Perfect for shopping, bill payments, or treating yourself to something special!",
  },
  {
    name: "₵50 Airtime",
    message:
      "📱 Fantastic! ₵50 airtime credit means unlimited communication! Call your loved ones, stay connected with colleagues, and never miss an important conversation!",
  },
  {
    name: "MTN Power Bank",
    message:
      "🔋 Never run out of battery again! Your sleek new MTN power bank will keep all your devices charged and ready. Perfect for the digital lifestyle!",
  },
];

let isSpinning = false;
let currentRotation = 0;

// Create more floating particles
function createFloatingParticles() {
  for (let i = 0; i < 15; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.animationDelay = Math.random() * 6 + "s";
    particle.style.animationDuration = Math.random() * 4 + 4 + "s";
    document.body.appendChild(particle);
  }
}

function spinWheel() {
  if (isSpinning) return;

  isSpinning = true;
  const button = document.getElementById("spinButton");
  const wheel = document.getElementById("wheel");

  button.disabled = true;
  button.innerHTML = "⏰ SPINNING...";

  // Generate random spin (5-8 full rotations + random position)
  const minSpins = 5;
  const maxSpins = 8;
  const spins = minSpins + Math.random() * (maxSpins - minSpins);
  const finalAngle = Math.random() * 360;
  const totalRotation = spins * 360 + finalAngle;

  currentRotation += totalRotation;
  wheel.style.transform = `rotate(${currentRotation}deg)`;

  // Enhanced confetti effect
  setTimeout(() => createConfetti(), 2000);

  // Show result after spin completes
  setTimeout(() => {
    const segmentAngle = 45; // 8 segments = 360/8 = 45 degrees each
    const normalizedAngle = (360 - (currentRotation % 360) + 22.5) % 360;
    const winningIndex = Math.floor(normalizedAngle / segmentAngle) % 8;

    showResult(winningIndex);

    button.disabled = false;
    button.innerHTML = "🎯 SPIN THE WHEEL";
    isSpinning = false;
  }, 5000);
}

function showResult(prizeIndex) {
  const modal = document.getElementById("resultModal");
  const prizeElement = document.getElementById("resultPrize");
  const messageElement = document.getElementById("resultMessage");

  const prize = prizes[prizeIndex];
  prizeElement.textContent = prize.name;
  messageElement.textContent = prize.message;

  modal.style.display = "flex";

  // Add celebration sound effect simulation
  setTimeout(() => {
    document.body.style.animation = "none";
    document.body.offsetHeight; // Trigger reflow
    document.body.style.animation = "celebrate 0.5s ease-out";
  }, 100);
}

function closeResult() {
  const modal = document.getElementById("resultModal");
  modal.style.display = "none";
}

function createConfetti() {
  const colors = ["#FFD700", "#000000", "#FFA500", "#FF6B6B", "#4ECDC4"];
  const confettiCount = 80;

  for (let i = 0; i < confettiCount; i++) {
    setTimeout(() => {
      const confetti = document.createElement("div");
      confetti.className = "confetti";
      confetti.style.left = Math.random() * 100 + "vw";
      confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animationDelay = Math.random() * 2 + "s";
      confetti.style.animationDuration = Math.random() * 3 + 3 + "s";

      // Add random shapes
      if (Math.random() > 0.5) {
        confetti.style.borderRadius = "0";
        confetti.style.transform = "rotate(45deg)";
      }

      document.body.appendChild(confetti);

      setTimeout(() => {
        if (confetti.parentNode) {
          confetti.remove();
        }
      }, 8000);
    }, i * 20);
  }
}

// Enhanced particle system
function createDynamicParticles() {
  setInterval(() => {
    if (document.querySelectorAll(".particle").length < 20) {
      const particle = document.createElement("div");
      particle.className = "particle";
      particle.style.left = Math.random() * 100 + "%";
      particle.style.top = "100%";
      particle.style.animationDelay = "0s";
      particle.style.animationDuration = Math.random() * 4 + 4 + "s";
      document.body.appendChild(particle);

      setTimeout(() => {
        if (particle.parentNode) {
          particle.remove();
        }
      }, 8000);
    }
  }, 2000);
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  createFloatingParticles();
  createDynamicParticles();
});

// Close modal when clicking outside
document.getElementById("resultModal").addEventListener("click", function (e) {
  if (e.target === this) {
    closeResult();
  }
});

// Keyboard controls
document.addEventListener("keydown", function (e) {
  if (e.code === "Space" && !isSpinning) {
    e.preventDefault();
    spinWheel();
  }
  if (e.code === "Escape") {
    closeResult();
  }
});

// Touch support for mobile
let touchStartY = 0;
document.addEventListener("touchstart", function (e) {
  touchStartY = e.touches[0].clientY;
});

document.addEventListener("touchend", function (e) {
  const touchEndY = e.changedTouches[0].clientY;
  const swipeDistance = touchStartY - touchEndY;

  // Swipe up to spin
  if (swipeDistance > 50 && !isSpinning) {
    spinWheel();
  }
});

// Add celebration styles
const style = document.createElement("style");
style.textContent = `
            @keyframes celebrate {
                0%, 100% { transform: scale(1); }
                25% { transform: scale(1.02); }
                50% { transform: scale(1.01); }
                75% { transform: scale(1.02); }
            }
            
            .wheel:hover {
                filter: brightness(1.05);
                transform: scale(1.02);
            }
            
            .result-content {
                animation: modalSlideIn 0.8s ease-out, modalFloat 4s ease-in-out infinite 1s;
            }
            
            @keyframes modalFloat {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-5px); }
            }
        `;
document.head.appendChild(style);
