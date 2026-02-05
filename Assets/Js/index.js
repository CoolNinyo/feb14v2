const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const message = document.getElementById("message");

let noCount = 0;
let heartInterval;
let wordInterval;

// NO button trolling 😈
noBtn.addEventListener("mouseenter", () => {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
  alert(getNoMessage());
});

function getNoMessage() {
  const messages = [
    "Are you sure? 😭",
    "Think again 💔",
    "Pleaseeee 🥺",
    "That button is broken 😌",
    "Only YES works 💖"
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}

// YES = infinite love 💕
yesBtn.addEventListener("click", () => {
  message.style.display = "block";
  noBtn.style.display = "none";
  yesBtn.disabled = true;

  heartInterval = setInterval(createHeart, 300);
  wordInterval = setInterval(createLoveWord, 700);
});

// ❤️ Infinite hearts
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.bottom = "-20px";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";

  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 4000);
}

// 💬 Infinite love words
const loveWords = [
  "I love you 💖",
  "You're my Valentine 💘",
  "Always you ❤️",
  "My favorite person 🥰",
  "Forever & always 💞",
  "You make me smile 😊",
  "My heart chose you 💓"
];

function createLoveWord() {
  const word = document.createElement("div");
  word.className = "love-word";
  word.innerText = loveWords[Math.floor(Math.random() * loveWords.length)];
  word.style.left = Math.random() * 100 + "vw";
  word.style.bottom = "-20px";

  document.body.appendChild(word);
  setTimeout(() => word.remove(), 5000);
}