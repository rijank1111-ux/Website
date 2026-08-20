const screens = {
  1: document.getElementById("screen1"),
  2: document.getElementById("screen2"),
  3: document.getElementById("screen3"),
  4: document.getElementById("screen4"),
  5: document.getElementById("screen5")
};

let current = 1;
let selectedDate = "";

function goTo(number) {
  screens[current].classList.remove("active");
  current = number;
  screens[current].classList.add("active");
  updateProgress();
  burst(["💗", "✨", "💕"]);
}

function updateProgress() {
  document.querySelectorAll(".dot").forEach((dot, i) => {
    dot.classList.toggle("active", i < Math.min(current, 4));
  });
}

function yesClicked() {
  burst(["💗", "🥟", "✨", "💕"]);
  setTimeout(() => goTo(3), 250);
}

let noClicks = 0;
function noClicked() {
  noClicks++;
  const btn = document.getElementById("noBtn");
  const hint = document.getElementById("hint");
  const messages = [
    "Are you sure? 🥺",
    "Think about the momo... 🥟😭",
    "Okay okay... one momo only? 😭",
    "You can't escape the momo! 😂🥟"
  ];
  hint.textContent = messages[Math.min(noClicks - 1, messages.length - 1)];
  btn.classList.remove("shake");
  void btn.offsetWidth;
  btn.classList.add("shake");

  if (noClicks >= 4) {
    btn.textContent = "Fine, YES 😋";
    btn.onclick = yesClicked;
  }
}

function confirmDate() {
  const input = document.getElementById("datePicker");
  if (!input.value) {
    input.classList.add("shake");
    setTimeout(() => input.classList.remove("shake"), 400);
    return;
  }

  selectedDate = new Date(input.value + "T00:00:00").toLocaleDateString(
    "en-US",
    { month: "long", day: "numeric", year: "numeric" }
  );

  document.getElementById("chosenDate").textContent = "📅 " + selectedDate;
  goTo(4);
}

function finish() {
  burst(["🎉", "💗", "✨", "🥟", "💕", "🎊"], 28);
  setTimeout(() => goTo(5), 300);
}

function restart() {
  noClicks = 0;
  document.getElementById("noBtn").textContent = "NO 😭";
  document.getElementById("noBtn").onclick = noClicked;
  document.getElementById("hint").textContent = "";
  goTo(1);
}

const floatingSymbols = ["💗", "💕", "💖", "✨", "🌸", "🥟", "⭐"];

function createFloat(symbol) {
  const el = document.createElement("span");
  el.className = "float";
  el.textContent = symbol || floatingSymbols[Math.floor(Math.random() * floatingSymbols.length)];
  el.style.left = Math.random() * 100 + "vw";
  el.style.fontSize = (14 + Math.random() * 22) + "px";
  el.style.animationDuration = (6 + Math.random() * 8) + "s";
  el.style.animationDelay = (Math.random() * 2) + "s";
  document.getElementById("floating-layer").appendChild(el);
  setTimeout(() => el.remove(), 16000);
}

function burst(symbols, count = 14) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => createFloat(symbols[Math.floor(Math.random() * symbols.length)]), i * 35);
  }
}

setInterval(() => createFloat(), 700);

const today = new Date();
today.setHours(0,0,0,0);
document.getElementById("datePicker").min = today.toISOString().split("T")[0];
