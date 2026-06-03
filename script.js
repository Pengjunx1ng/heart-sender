const hearts = ["❤️", "💗", "💜", "💖", "🌈💖"];
const heartButtons = document.querySelectorAll(".heart-button");

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function createHeart(heart, x, y) {
  const floatingHeart = document.createElement("span");
  const size = randomBetween(28, 54);
  const drift = randomBetween(-80, 80);
  const rise = randomBetween(120, 220);
  const rotation = randomBetween(-45, 45);
  const scale = randomBetween(1.15, 1.85);
  const duration = randomBetween(1400, 2400);

  floatingHeart.className = "floating-heart";
  floatingHeart.textContent = heart;
  floatingHeart.style.fontSize = `${size}px`;
  floatingHeart.style.setProperty("--start-x", `${x - size / 2}px`);
  floatingHeart.style.setProperty("--start-y", `${y - size / 2}px`);
  floatingHeart.style.setProperty("--drift", `${drift}px`);
  floatingHeart.style.setProperty("--rise", `${rise}px`);
  floatingHeart.style.setProperty("--rotation", `${rotation}deg`);
  floatingHeart.style.setProperty("--scale", scale);
  floatingHeart.style.setProperty("--duration", `${duration}ms`);

  document.body.append(floatingHeart);

  // Keep the DOM tidy after each one-shot animation completes.
  floatingHeart.addEventListener("animationend", () => floatingHeart.remove(), {
    once: true,
  });
}

function createButtonHeart(button) {
  const rect = button.getBoundingClientRect();
  const x = rect.left + rect.width / 2 + randomBetween(-18, 18);
  const y = rect.top + rect.height / 2 + randomBetween(-12, 12);

  createHeart(button.dataset.heart, x, y);
}

heartButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    createButtonHeart(button);
  });
});

document.addEventListener("click", (event) => {
  const randomHeart = hearts[Math.floor(Math.random() * hearts.length)];

  createHeart(randomHeart, event.clientX, event.clientY);
});
