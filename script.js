// Elements
const startBtn = document.getElementById("startBtn");
const intro = document.getElementById("intro");
const question = document.getElementById("question");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const seriousYes = document.getElementById("seriousYes");
const confirmYes = document.getElementById("confirmYes");
const resultPage = document.getElementById("resultPage");
const heartsContainer = document.getElementById("hearts");

// Fade transition helper
function fadeSwitch(hideEl, showEl) {
  hideEl.classList.add("fade");
  hideEl.classList.remove("show");
  setTimeout(() => {
    hideEl.style.display = "none";
    showEl.style.display = "block";
    showEl.classList.add("fade", "show");
  }, 600);
}

// Step 1 → Step 2
startBtn.addEventListener("click", () => {
  fadeSwitch(intro, question);
});

// Step 2 → Step 3 (Yes)
yesBtn.addEventListener("click", () => {
  fadeSwitch(question, seriousYes);
});

// Step 3 → Step 4 (Confirm YES)
confirmYes.addEventListener("click", () => {
  fadeSwitch(seriousYes, resultPage);

  // spawn hearts
  for (let i = 0; i < 20; i++) {
    setTimeout(createHeart, i * 100);
  }
});

// No button dodge logic
noBtn.addEventListener("mouseenter", () => {
  const container = document.querySelector(".container");
  const maxTop = container.offsetHeight - noBtn.offsetHeight;
  const maxLeft = container.offsetWidth - noBtn.offsetWidth;

  noBtn.style.position = "absolute";
  noBtn.style.top = Math.random() * maxTop + "px";
  noBtn.style.left = Math.random() * maxLeft + "px";
});

noBtn.addEventListener("click", () => {
  alert("hmm… i don’t think that’s going to work 🤭");
});

// Hearts creation
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = "💖";
  heart.style.left = Math.random() * (heartsContainer.offsetWidth - 20) + "px";
  heart.style.fontSize = 14 + Math.random() * 16 + "px";
  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 2000);
}