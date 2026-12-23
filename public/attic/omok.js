(() => {
  const { lang, t } = window.reading;
  const { size, center, win, reply } = window.omok;
  const byId = id => document.getElementById(id);
  const grid = byId("goban");
  const board = new Uint8Array(size * size);
  const cells = [];
  const names = [t("빈 자리", "Empty"), t("흑", "Black"), t("백", "White")];
  const saved = "stay-tune:omok-game";
  const moves = [];
  let player = 1, pending, focus = center;
  const turn = () => moves.length % 2 + 1;
  const point = i => String.fromCharCode(65 + i % size) + (size - Math.floor(i / size));

  document.title = t("오목 대국실 · 조준형", "Gomoku Parlour · Junhyung Cho");
  byId("nickname").placeholder = t("손님", "Guest");
  function select(i) {
    cells[focus].tabIndex = -1;
    cells[i].tabIndex = 0;
    focus = i;
  }

  for (let i = 0; i < board.length; i++) {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.tabIndex = i === focus ? 0 : -1;
    cell.addEventListener("click", () => {
      if (cell.getAttribute("aria-disabled") === "true") return;
      select(i);
      place(i);
    });
    cell.addEventListener("keydown", e => {
      const deltas = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -size, ArrowDown: size };
      const delta = deltas[e.key];
      if (!delta) return;
      e.preventDefault();
      const next = i + delta;
      if (!cells[next] || Math.abs(next % size - i % size) > 1) return;
      select(next);
      cells[next].focus();
    });
    cells.push(cell);
    grid.append(cell);
  }

  function place(i) {
    board[i] = turn();
    moves.push(i);
    draw();
  }

  function draw() {
    clearTimeout(pending);
    pending = null;
    const last = moves.at(-1);
    const five = win(board, last);
    const over = five || moves.length === board.length;
    const won = five && board[last] === player;
    for (const [i, cell] of cells.entries()) {
      cell.className = ["", "black", "white"][board[i]];
      cell.classList.toggle("last", i === last);
      cell.classList.toggle("five", !!five && five.includes(i));
      cell.setAttribute("aria-label", point(i) + " " + names[board[i]]);
      cell.setAttribute("aria-disabled", String(!!board[i] || !!over || turn() !== player));
    }
    let message;
    if (five) message = won ? t("손님 승! 현수막을 걸어보세요.", "You win! Claim your banner.") : t("컴퓨터 승! 한 수 무르실래요?", "Computer wins. Take a move back?");
    else if (over) message = t("무승부", "Draw");
    else if (turn() === player) message = names[player] + t(" · 손님 차례", " · Your turn");
    else {
      message = t("컴퓨터 생각 중…", "Computer thinking…");
      pending = setTimeout(() => place(reply(board, turn())), 320);
    }
    byId("status").textContent = (moves.length ? moves.length + ". " + point(last) + "　" : "") + message;
    byId("claim").hidden = !won;
    byId("undo").disabled = moves.length < player;
    try { sessionStorage.setItem(saved, JSON.stringify({ player, moves })); } catch { /* Optional. */ }
  }

  function start(side, history = []) {
    player = side;
    moves.length = 0;
    board.fill(0);
    for (const i of history) {
      if (!Number.isInteger(i) || board[i] !== 0) break;
      board[i] = turn();
      moves.push(i);
      if (win(board, i)) break;
    }
    select(moves.at(-1) ?? center);
    draw();
  }

  byId("undo").onclick = () => {
    do {
      board[moves.pop()] = 0;
    } while (turn() !== player && moves.length);
    draw();
  };
  byId("black").onclick = () => start(1);
  byId("white").onclick = () => start(2);
  byId("claim").onsubmit = e => {
    e.preventDefault();
    const name = byId("nickname").value.trim() || byId("nickname").placeholder;
    try {
      sessionStorage.setItem("stay-tune:omok-winner", name);
      location.assign("../index.html?lang=" + lang);
    } catch {
      byId("status").textContent = t("축하합니다! 이 탭에는 이름을 저장할 수 없어요.", "You won! Storage is unavailable in this tab.");
    }
  };

  let state;
  try { state = JSON.parse(sessionStorage.getItem(saved)); } catch { /* Start fresh. */ }
  start(state?.player === 2 ? 2 : 1, Array.isArray(state?.moves) ? state.moves : []);
})();
