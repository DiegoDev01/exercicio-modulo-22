import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const countdownEl = document.getElementById("countdown");
const heroTitle = document.querySelector('.hero h1');
const heroText = document.querySelector('.hero p');
const mainContent = document.querySelector('main');
const celebrateBtn = document.getElementById("celebrateBtn");
const footerContent = document.querySelector('footer');

const popupOverlay = document.getElementById("popup-overlay");
const closePopupBtn = document.getElementById("close-popup");

let countdownInterval;

function updateCountdown() {
  let timeLeft = 10;

  countdownInterval = setInterval(() => {
    countdownEl.innerHTML = `<div class="countdown-unit"><strong>${timeLeft}</strong> segundos</div>`;

    if (timeLeft <= 0) {
      clearInterval(countdownInterval);
      countdownEl.innerHTML = `<div class="countdown-unit"><strong>🎉 Parabéns para mim! 🎉</strong></div>`;
      celebrate();
      return;
    }
    timeLeft--;
  }, 1000);
}

function showPopup() {
  popupOverlay.classList.remove('hidden');
}

function hidePopup() {
  popupOverlay.classList.add('hidden');
}

function celebrate() {
  heroText.textContent = 'A festa começou! Confira os detalhes abaixo e junte-se a nós!';

  heroTitle.classList.remove('hidden');
  mainContent.classList.remove('hidden');
  celebrateBtn.classList.remove('hidden');
  footerContent.classList.remove('hidden')

  const masterTimeline = gsap.timeline({ defaults: { duration: 1, ease: "power2.out" } });

  masterTimeline
    .to(heroTitle, {
      opacity: 1,
      y: 0,
      display: 'block'
    })
    .fromTo(mainContent, {
      opacity: 0,
      y: 50,
      display: 'block'
    }, {
      opacity: 1,
      y: 0,
      duration: 1.2
    }, "-=0.5");

  const infoCards = gsap.utils.toArray('.info-card');
  infoCards.forEach(card => {
    gsap.from(card, {
      opacity: 0,
      y: 50,
      scale: 0.95,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: card,
        start: "top 85%",
        toggleActions: "play none none none"
      }
    });
  });
}

function createParticles() {
  const container = document.body;
  const particleCount = 25;
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.classList.add("particle");
    container.appendChild(particle);
    gsap.set(particle, {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      scale: gsap.utils.random(0.5, 1.5),
    });
    gsap.to(particle, {
      x: gsap.utils.random(0, window.innerWidth),
      y: gsap.utils.random(0, window.innerHeight),
      opacity: 0,
      duration: gsap.utils.random(1.5, 3),
      ease: "power1.out",
      onComplete: () => particle.remove(),
    });
  }
}

createParticles();
updateCountdown();
celebrateBtn.addEventListener("click", showPopup);
closePopupBtn.addEventListener("click", hidePopup);