const STORAGE_KEY = "omikujiDrawCount";

const fortuneList = [
  { label: "大吉 🎉", bgColor: "#fff3cd" },
  { label: "中吉 😊", bgColor: "#d1e7dd" },
  { label: "小吉 🙂", bgColor: "#cff4fc" },
  { label: "末吉 🌱", bgColor: "#e2e3e5" },
  { label: "凶 ⚡", bgColor: "#f8d7da" }
];

const savedCount = Number(localStorage.getItem(STORAGE_KEY));
let count = Number.isFinite(savedCount) && savedCount >= 0 ? savedCount : 0;

const drawBtn = document.getElementById("draw-btn");
const resetBtn = document.getElementById("reset-btn");
const resultText = document.getElementById("result");
const countText = document.getElementById("count");

function updateCountDisplay() {
  countText.textContent = `引いた回数：${count}回`;
  localStorage.setItem(STORAGE_KEY, String(count));
}

updateCountDisplay();

drawBtn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * fortuneList.length);
  const picked = fortuneList[randomIndex];

  count += 1;
  resultText.textContent = picked.label;
  document.body.style.backgroundColor = picked.bgColor;
  updateCountDisplay();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  resultText.textContent = "ボタンを押してね";
  document.body.style.backgroundColor = "#f5f7fb";
  updateCountDisplay();
});