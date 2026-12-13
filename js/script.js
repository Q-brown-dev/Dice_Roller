
const die1 = document.getElementById("die1");
const die2 = document.getElementById("die2");
const totalDisplay = document.getElementById("total");
const rollBtn = document.getElementById("rollBtn");
const historyList = document.getElementById("history");

const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
let history = [];

function rollDice() {
  const firstRoll = Math.floor(Math.random() * 6) + 1;
  const secondRoll = Math.floor(Math.random() * 6) + 1;
  const total = firstRoll + secondRoll;

  die1.textContent = diceFaces[firstRoll - 1];
  die2.textContent = diceFaces[secondRoll - 1];
  totalDisplay.textContent = total;

  history.unshift(`${firstRoll} + ${secondRoll} = ${total}`);

  if (history.length > 5) {
    history.pop();
  }

  historyList.innerHTML = "";

  history.forEach(function (roll) {
    const item = document.createElement("li");
    item.textContent = roll;
    historyList.appendChild(item);
  });
}

rollBtn.addEventListener("click", rollDice);
