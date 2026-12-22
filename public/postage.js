(() => {
  const { lang } = window.reading;
  let number = 0;
  const shelves = window.stampBook.map(shelf => shelf.map(book => ({
    ...book, n: number++, name: book[lang], path: book.path + "?lang=" + lang
  })));
  const byId = new Map(shelves.flat().map(book => [book.id, book]));

  function face(book) {
    const paper = document.createElement("span");
    paper.className = "post-stamp";
    paper.setAttribute("aria-hidden", "true");
    paper.dataset.number = String(book.n + 1).padStart(2, "0");
    paper.style.setProperty("--col", book.n % 9);
    paper.style.setProperty("--row", Math.floor(book.n / 9));
    return paper;
  }

  // A stamp opens the whole piece. Only the plate inside it links to the scene.
  function link(book, target = book.path) {
    const a = document.createElement("a");
    a.className = "stamped";
    a.href = target;
    a.title = book.name;
    a.setAttribute("aria-label", book.name);
    a.append(face(book));
    return a;
  }

  // The clock on the front page and the day's stamps both follow Daejeon.
  function today(shelf) {
    const day = Math.floor((Date.now() + 9 * 3600000) / 86400000);
    shelf ??= day % shelves.length;
    const books = shelves[shelf];
    return books[(day + 4 * shelf) % books.length];
  }

  window.postage = { byId, link, face, today };
})();
