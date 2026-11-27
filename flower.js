const memoryData = [
  {
    id: "stargazing",
    title: " "Дружба, которая дороже слов ",
    message: ""Есть люди, с которыми даже обычные моменты становятся особенными. Спасибо за смех, поддержку, наши разговоры и воспоминания. Я рад, что в моей жизни есть такой человек, как ты. Пусть впереди будет ещё много счастливых дней, которые мы проведём вместе.",
    image: "./assets/memory-1-stargazing.jpeg",
    variant: "ring",
    top: "8%",
    left: "62%",
    size: "12vmin",
    rotate: "-6deg",
    delay: "0s"
  },
  {
    id: "festival-lights",
    title: "Огни праздника",
    message: "Вся улица сияла огнями, но ярче всего я видел твоё лицо.",
    image: "./assets/memory-2-festival.jpeg",
    variant: "ring",
    top: "12%",
    left: "18%",
    size: "18vmin",
    rotate: "18deg",
    delay: "0.35s"
  },
  {
    id: "first-note",
    title: "Слова, которые могла написать только ты",
    message: "Маленькое послание, сложенное с заботой, в котором будто билось целое сердце.",
    image: "./assets/memory-3-note.jpeg",
    variant: "solid",
    top: "14%",
    left: "52%",
    size: "5vmin",
    rotate: "-10deg",
    delay: "0.6s"
  },
  {
    id: "soft-hello",
    title: "Наше первое приветствие",
    message: "Твоя робкая улыбка и нежное приветствие до сих пор светятся в моей памяти.",
    image: "./assets/memory-4-hello.jpeg",
    variant: "subtle",
    top: "18%",
    left: "78%",
    size: "7vmin",
    rotate: "26deg",
    delay: "0.95s"
  },
  {
    id: "shared-song",
    title: "Вы у меня такие единственные",
    message: "В мире так много людей, но далеко не каждый становится по-настоящему близким. Вы — те самые люди, которых невозможно заменить. С вами связаны самые тёплые воспоминания, искренний смех и моменты, которые хочется хранить в сердце. Спасибо, что вы есть в моей жизни. Таких, как вы, больше нет и никогда не будет.",
    image: "./assets/memory-5-song.jpeg",
    variant: "solid",
    top: "20%",
    left: "30%",
    size: "9vmin",
    rotate: "-22deg",
    delay: "1.25s"
  }
];

const heartPath = '<path d="M23.6 2c-3.363 0-6.258 2.736-7.599 5.594-1.342-2.858-4.237-5.594-7.601-5.594-4.637 0-8.4 3.764-8.4 8.401 0 9.433 9.516 11.906 16.001 21.232 6.13-9.268 15.999-12.1 15.999-21.232 0-4.637-3.763-8.401-8.4-8.401z"></path>';

const bubbles = document.getElementById("memoryHearts");
const overlay = document.getElementById("memoryOverlay");
const card = document.getElementById("memoryCard");
const closeButton = document.getElementById("memoryClose");
const titleEl = document.getElementById("memoryTitle");
const messageEl = document.getElementById("memoryMessage");
const imageEl = document.getElementById("memoryImage");

// Love Letter elements
const loveLetterBtn = document.getElementById("loveLetterBtn");
const loveLetterOverlay = document.getElementById("loveLetterOverlay");
const envelopeContainer = document.getElementById("envelopeContainer");
const loveLetterClose = document.getElementById("loveLetterClose");
const letterLines = document.querySelectorAll(".letter-line");

let activeMemoryId = null;
let lastFocusedHeart = null;
let touched = false;
let isLetterOpen = false;
let particleInterval = null;
let letterTimeouts = [];

function renderHearts() {
  bubbles.innerHTML = memoryData
    .map((memory) => `
      <button
        class="bubble bubble--${memory.variant}"
        type="button"
        data-memory-id="${memory.id}"
        aria-label="Открыть воспоминание: ${memory.title}"
        style="--top:${memory.top}; --left:${memory.left}; --size:${memory.size}; --rotate:${memory.rotate}; --delay:${memory.delay};"
      >
        <svg class="heart" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
          ${heartPath}
        </svg>
      </button>
    `)
    .join("");

  // Bind event listeners directly to each bubble button for bulletproof mobile compatibility
  const bubbleBtns = bubbles.querySelectorAll(".bubble");
  bubbleBtns.forEach((btn) => {
    btn.addEventListener("touchstart", (event) => {
      touched = true;
      handleHeartTap(event, btn);
    }, { passive: false });

    btn.addEventListener("click", (event) => {
      if (touched) {
        touched = false;
        return;
      }
      handleHeartTap(event, btn);
    });
  });
}

function openMemory(memoryId, trigger) {
  const memory = memoryData.find((item) => item.id === memoryId);
  if (!memory) return;

  activeMemoryId = memoryId;
  lastFocusedHeart = trigger;
  titleEl.textContent = memory.title;
  messageEl.textContent = memory.message;
  
  if (memory.image) {
    imageEl.hidden = false;
    imageEl.src = memory.image;
    imageEl.alt = memory.title;
  } else {
    imageEl.hidden = true;
    imageEl.src = "";
    imageEl.alt = "";
  }

  overlay.hidden = false;
  overlay.classList.remove("is-closing");
  overlay.classList.add("is-open");

  // Wait for layout so card sizing is exact
  requestAnimationFrame(() => {
    const triggerRect = trigger.getBoundingClientRect();
    const heartX = triggerRect.left + triggerRect.width / 2;
    const heartY = triggerRect.top + triggerRect.height / 2;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const gap = 20;

    const cw = card.offsetWidth || 300;
    const ch = card.offsetHeight || 280;

    const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

    const fitsBelow = heartY + gap + ch + 8 <= vh;
    const placement = fitsBelow ? "bottom" : "top";

    const y = placement === "bottom" ? heartY + gap : heartY - gap;
    const translateY = placement === "bottom" ? "0%" : "-100%";

    const x = clamp(heartX, cw / 2 + 8, vw - cw / 2 - 8);
    const yClamped =
      placement === "bottom"
        ? clamp(y, 8, vh - ch - 8)
        : clamp(y, ch + 8, vh - 8);

    card.style.left = `${x}px`;
    card.style.top = `${yClamped}px`;
    card.dataset.placement = placement;
    card.style.transform = `translate3d(-50%, ${translateY}, 0) scale(1)`;
    card.style.transformOrigin = placement === "bottom" ? "50% 0%" : "50% 100%";

    // Polish: Point arrow exactly at the heart
    const arrowLeft = clamp(((heartX - (x - cw / 2)) / cw) * 100, 10, 90);
    card.style.setProperty("--arrow-left", `${arrowLeft}%`);
  });
}

function closeMemory() {
  if (overlay.hidden) return;

  overlay.classList.remove("is-open");
  overlay.classList.add("is-closing");

  window.setTimeout(() => {
    overlay.hidden = true;
    overlay.classList.remove("is-closing");
    activeMemoryId = null;
    if (lastFocusedHeart) {
      lastFocusedHeart.focus();
    }
  }, 220);
}

// Love Letter particles logic - Optimized spawning interval (650ms) to prevent mobile lag
function startLetterParticles() {
  const container = document.getElementById("letterParticles");
  if (!container) return;
  container.innerHTML = "";

  particleInterval = setInterval(() => {
    const particle = document.createElement("div");
    particle.className = Math.random() > 0.4 ? "letter-particle heart-p" : "letter-particle sparkle-p";
    
    const size = Math.random() * 12 + 10; // 10px to 22px
    particle.style.left = Math.random() * 100 + "%";
    particle.style.width = size + "px";
    particle.style.height = size + "px";
    particle.style.bottom = "-20px";

    const duration = Math.random() * 3 + 3.5; // 3.5s to 6.5s
    particle.style.animation = `float-up ${duration}s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards`;

    if (particle.classList.contains("heart-p")) {
      particle.innerHTML = `<svg viewBox="0 0 32 32">${heartPath}</svg>`;
    } else {
      particle.innerHTML = `✦`;
    }

    container.appendChild(particle);

    setTimeout(() => {
      particle.remove();
    }, duration * 1000);
  }, 650);
}

function stopLetterParticles() {
  if (particleInterval) {
    clearInterval(particleInterval);
    particleInterval = null;
  }
  const container = document.getElementById("letterParticles");
  if (container) container.innerHTML = "";
}

function openLoveLetter() {
  if (isLetterOpen) return;
  isLetterOpen = true;

  // Reset any previous animations
  letterTimeouts.forEach(clearTimeout);
  letterTimeouts = [];
  letterLines.forEach(line => line.classList.remove("is-visible"));

  loveLetterOverlay.hidden = false;
  
  // Stagger envelope state animation
  requestAnimationFrame(() => {
    loveLetterOverlay.classList.add("is-open");
    envelopeContainer.classList.add("is-open"); // rotates flap

    // Slide paper up out of pocket
    let t1 = setTimeout(() => {
      envelopeContainer.classList.add("is-reading"); // expands paper, pocket fades
      startLetterParticles();
    }, 600);
    letterTimeouts.push(t1);

    // Fade lines in sequentially
    let delay = 1400;
    letterLines.forEach((line) => {
      let t2 = setTimeout(() => {
        line.classList.add("is-visible");
      }, delay);
      letterTimeouts.push(t2);
      delay += 600;
    });
  });
}

function closeLoveLetter() {
  if (!isLetterOpen) return;
  isLetterOpen = false;

  stopLetterParticles();
  letterTimeouts.forEach(clearTimeout);
  letterTimeouts = [];

  letterLines.forEach(line => line.classList.remove("is-visible"));
  envelopeContainer.classList.remove("is-reading");

  // Fold flap down after letter moves back
  let t1 = setTimeout(() => {
    envelopeContainer.classList.remove("is-open");
  }, 400);
  letterTimeouts.push(t1);

  // Fade overlay out
  let t2 = setTimeout(() => {
    loveLetterOverlay.classList.remove("is-open");
    loveLetterOverlay.hidden = true;
  }, 800);
  letterTimeouts.push(t2);
}

// Global Event Init
window.addEventListener("load", () => {
  document.body.classList.remove("container");
  renderHearts();
});

// Touch and click delegation for hearts
function handleHeartTap(event, trigger) {
  event.preventDefault();
  event.stopPropagation();
  const memoryId = trigger.dataset.memoryId;
  if (activeMemoryId === memoryId) {
    closeMemory();
  } else {
    openMemory(memoryId, trigger);
  }
}

// Close memory card on close button
closeButton.addEventListener("click", (e) => {
  e.stopPropagation();
  closeMemory();
});

// Click outside detection for memory card closing
function handleOutsideClick(e) {
  if (activeMemoryId && !card.contains(e.target) && !e.target.closest(".bubble")) {
    closeMemory();
  }
}
document.addEventListener("touchstart", handleOutsideClick);
document.addEventListener("click", handleOutsideClick);

// Love letter triggers
loveLetterBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  e.stopPropagation();
  touched = true;
  openLoveLetter();
}, { passive: false });

loveLetterBtn.addEventListener("click", (e) => {
  if (touched) {
    touched = false;
    return;
  }
  e.stopPropagation();
  openLoveLetter();
});

loveLetterClose.addEventListener("click", (e) => {
  e.stopPropagation();
  closeLoveLetter();
});

loveLetterOverlay.addEventListener("click", (e) => {
  if (e.target === loveLetterOverlay) {
    closeLoveLetter();
  }
});

// ESC closes everything
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (activeMemoryId) closeMemory();
    if (isLetterOpen) closeLoveLetter();
  }
});
