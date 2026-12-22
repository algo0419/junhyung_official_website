(() => {
  const { t, lang } = window.reading;
  const all = window.stampBook.map((book, n) => ({
    ...book, n, name: book[lang], path: "books/" + book.slug + ".html?lang=" + lang
  }));
  const byId = new Map(all.map(book => [book.id, book]));

  function face(book) {
    const paper = document.createElement("span");
    paper.className = "post-stamp";
    paper.setAttribute("aria-hidden", "true");
    paper.dataset.number = String(book.n + 1).padStart(2, "0");
    paper.style.setProperty("--col", book.n % 9);
    paper.style.setProperty("--row", Math.floor(book.n / 9));
    return paper;
  }

  function link(book, target = book.path, line = book.line) {
    const a = document.createElement("a");
    a.className = "stamped";
    a.href = target + "#p" + line;
    a.title = book.name + " · ¶ " + line;
    a.setAttribute("aria-label", t(book.name + "의 " + line + "번째 문단", book.name + ", paragraph " + line));
    a.append(face(book));
    return a;
  }

  // The clock on the front page and the day's stamps both follow Daejeon.
  function today(shelf) {
    const day = Math.floor((Date.now() + 9 * 3600000) / 86400000);
    shelf ??= day % 10;
    return all[9 * shelf + (day + 4 * shelf) % 9];
  }

  window.postage = { byId, link, face, today };
})();
