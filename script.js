const board = document.getElementById("board");
const size = 8;
const mineCount = 10;

const mines = Array(size * size).fill(false);

// 隨機放地雷
let placed = 0;
while (placed < mineCount) {
  const index = Math.floor(Math.random() * size * size);
  if (!mines[index]) {
    mines[index] = true;
    placed++;
  }
}

// 建立棋盤
for (let i = 0; i < size * size; i++) {
  const cell = document.createElement("div");
  cell.classList.add("cell");

  cell.addEventListener("click", function () {
    cell.classList.add("open");

    if (mines[i]) {
      cell.textContent = "💣";
      alert("Game Over");
    }
  });

  board.appendChild(cell);
}