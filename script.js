const letterButton = document.querySelector("#letter-button");
const letter = document.querySelector("#letter");
const celebrateButton = document.querySelector("#celebrate-button");
const celebrationMessage = document.querySelector("#celebration-message");
const confettiLayer = document.querySelector("#confetti-layer");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const confettiColors = ["#e88d8d", "#f2c56f", "#91c7a8", "#9cb9df", "#d8a4c4", "#e9ad83"];

letterButton.addEventListener("click", () => {
  const isOpening = letter.hidden;
  letter.hidden = !isOpening;
  letterButton.setAttribute("aria-expanded", String(isOpening));
  letterButton.innerHTML = isOpening
    ? '<span aria-hidden="true">💌</span> '
    : '<span aria-hidden="true">✉️</span> ';
});

celebrateButton.addEventListener("click", () => {
  celebrationMessage.textContent = "おばあちゃんに、たくさんの幸せが届きますように！";
  if (reducedMotion.matches) return;

  const fragment = document.createDocumentFragment();
  for (let index = 0; index < 70; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = confettiColors[index % confettiColors.length];
    piece.style.setProperty("--drift", `${Math.random() * 200 - 100}px`);
    piece.style.setProperty("--spin", `${Math.random() * 900 - 450}deg`);
    piece.style.setProperty("--fall-duration", `${2.2 + Math.random() * 1.8}s`);
    fragment.append(piece);
    window.setTimeout(() => piece.remove(), 4200);
  }
  confettiLayer.append(fragment);
});