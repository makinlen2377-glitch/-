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

// 計算周圍地雷數
function countAdjacentMines(index) {
  let count = 0;
  const row = Math.floor(index / size);
  const col = index % size;

  for (let r = row - 1; r <= row + 1; r++) {
    for (let c = col - 1; c <= col + 1; c++) {
      if (r < 0 || r >= size || c < 0 || c >= size) continue;
      const i = r * size + c;
      if (mines[i]) count++;
    }
  }
  return count;
}

// 建立棋盤
for (let i = 0; i < size * size; i++) {
  const cell = document.createElement("div");
  cell.classList.add("cell");

  // 左鍵：翻開
  cell.addEventListener("click", function () {
    // 如果已插旗，不可翻開
    if (cell.classList.contains("flag")) return;

    cell.classList.add("open");

    if (mines[i]) {
      cell.textContent = "💣";
      alert("Game Over");
      return;
    }

    const number = countAdjacentMines(i);
    if (number > 0) {
      cell.textContent = number;
    }
  });

  // 右鍵：插旗 / 取消插旗
  cell.addEventListener("contextmenu", function (event) {
    event.preventDefault();

    // 已翻開的格子不能插旗
    if (cell.classList.contains("open")) return;

    if (cell.classList.contains("flag")) {
      cell.classList.remove("flag");
      cell.textContent = "";
    } else {
      cell.classList.add("flag");
      cell.textContent = "🚩";
    }
  });

  board.appendChild(cell);
}