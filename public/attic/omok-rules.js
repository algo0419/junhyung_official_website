// Freestyle Gomoku. A cell is empty (0), black (1) or white (2).
// A classic script lets the downloaded site play from file:// too.
globalThis.omok = (() => {
  const size = 15;
  const center = (size * size - 1) / 2;
  const lines = Array.from({ length: size * size }, () => []);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [-1, 1]]) {
        if (x + 4 * dx < 0 || x + 4 * dx >= size || y + 4 * dy >= size) continue;
        const five = Array.from({ length: 5 }, (_, i) => (y + i * dy) * size + x + i * dx);
        for (const pos of five) lines[pos].push(five);
      }
    }
  }

  function win(board, pos) {
    if (!board[pos]) return;
    return lines[pos].find(line => line.every(i => board[i] === board[pos]));
  }

  // Only score unblocked lines through the proposed move. Prefer a win
  // over a block, then favor intersections that extend several lines.
  const attack = [0, 2, 22, 320];
  const defend = [0, 1, 20, 290, 10000];
  function reply(board, color) {
    let high = -1, best = -1;
    for (let pos = 0; pos < board.length; pos++) {
      if (board[pos]) continue;
      let score = pos === center ? 1 : 0;
      for (const line of lines[pos]) {
        let mine = 0, theirs = 0;
        for (const i of line) {
          if (board[i] === color) mine++;
          else if (board[i]) theirs++;
        }
        if (mine === 4) return pos;
        if (!theirs) score += attack[mine];
        if (!mine) score += defend[theirs];
      }
      if (score > high) {
        high = score;
        best = pos;
      }
    }
    return best;
  }

  return { size, center, win, reply };
})();
