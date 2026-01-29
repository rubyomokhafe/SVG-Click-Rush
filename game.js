const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const targetsG = document.getElementById("targets");
const hintText = document.getElementById("hintText");

let score = 0;
let timeLeft = 30;
let running = false;
let tickInterval = null;

const W = 900, H = 520;
const MAX_TARGETS = 6;

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function setHUD() {
  scoreEl.textContent = String(score);
  timeEl.textContent = String(timeLeft);
}

function clearTargets() {
  while (targetsG.firstChild) targetsG.removeChild(targetsG.firstChild);
}

function createTarget() {
  const r = rand(14, 32);
  const cx = rand(r + 10, W - r - 10);
  const cy = rand(r + 10, H - r - 10);

  const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  circle.setAttribute("cx", cx);
  circle.setAttribute("cy", cy);
  circle.setAttribute("r", r);
  circle.setAttribute("class", "target");
  circle.setAttribute("fill", "rgba(59, 130, 246, 0.9)");

  // small pulse animation
  const anim = document.createElementNS("http://www.w3.org/2000/svg", "animate");
  anim.setAttribute("attributeName", "r");
  anim.setAttribute("values", `${r};${r + 6};${r}`);
  anim.setAttribute("dur", "0.8s");
  anim.setAttribute("repeatCount", "indefinite");
  circle.appendChild(anim);

  targetsG.appendChild(circle);
}

function refillTargets() {
  const count = targetsG.querySelectorAll("circle").length;
  for (let i = count; i < MAX_TARGETS; i++) createTarget();
}

function endGame() {
  running = false;
  clearInterval(tickInterval);
  tickInterval = null;
  hintText.textContent = `Time! Final score: ${score}. Press Start to play again.`;
  hintText.style.display = "block";
}

function startGame() {
  if (running) return;

  score = 0;
  timeLeft = 30;
  running = true;
  setHUD();

  hintText.style.display = "none";
  clearTargets();
  refillTargets();

  tickInterval = setInterval(() => {
    timeLeft--;
    setHUD();
    if (timeLeft <= 0) endGame();
  }, 1000);
}

// Optimized: ONE event listener (event delegation)
targetsG.addEventListener("click", (e) => {
  if (!running) return;
  const target = e.target;
  if (target.tagName !== "circle") return;

  // remove clicked target, increase score
  targetsG.removeChild(target);
  score += 1;
  setHUD();

  // keep target count steady
  refillTargets();
});

startBtn.addEventListener("click", startGame);

resetBtn.addEventListener("click", () => {
  running = false;
  clearInterval(tickInterval);
  tickInterval = null;
  score = 0;
  timeLeft = 30;
  setHUD();
  clearTargets();
  hintText.textContent = "Click Start — then click the targets!";
  hintText.style.display = "block";
});

setHUD();
