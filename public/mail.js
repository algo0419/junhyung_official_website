(() => {
  const links = [...document.querySelectorAll(".mailboxes nav a")];
  // An incoming link selects the initial letter without scrolling past the inbox.
  const initial = links.find(a => a.hash.slice(1) === window.reading.query.get("letter")) || links[0];
  document.getElementById(initial.hash.slice(1)).classList.add("initial");
  // Each letter quotes its own paragraph, which can differ from the
  // one illustrated on the book cover.
  for (const letter of document.querySelectorAll(".reading-pane article")) {
    const id = letter.querySelector("blockquote").cite.split("/").pop();
    const book = window.postage?.byId.get(id);
    if (!book) continue;
    const stamp = window.postage.link(book, book.path, letter.dataset.line);
    const mark = document.createElement("span");
    mark.className = "cancellation";
    mark.setAttribute("aria-hidden", "true");
    mark.textContent = letter.querySelector("time").textContent.toUpperCase();
    stamp.append(mark);
    letter.querySelector("header").prepend(stamp);
  }
  const historyKey = "stay-tune:mail";
  let seen = [];
  try {
    const saved = JSON.parse(sessionStorage.getItem(historyKey));
    if (Array.isArray(saved)) seen = saved;
  } catch { /* Keep read marks in memory. */ }

  function openLetter() {
    const current = links.find(link => link.hash === location.hash) || initial;
    if (!seen.includes(current.hash)) seen.push(current.hash);
    for (const link of links) {
      link.classList.toggle("read", seen.includes(link.hash));
      if (link === current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    try { sessionStorage.setItem(historyKey, JSON.stringify(seen)); } catch { /* Optional. */ }
  }
  openLetter();
  window.addEventListener("hashchange", openLetter);
})();
