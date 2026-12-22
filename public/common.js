(() => {
  const $ = selector => document.querySelector(selector);
  const all = selector => document.querySelectorAll(selector);

  const tour = [
    "index", "about", "study", "research", "phoracle",
    "siv", "graffiti", "darkroom", "sun", "maple", "dawn", "collage", "writing", "archive", "books", "fourth-floor", "paper-boat",
    "sea", "helsinki", "music", "links", "mail",
    "fridge", "mirror", "guestbook", "secret", "coffee", "map"
  ];
  const file = location.pathname.split("/").pop() || "index.html";
  const choices = tour.map(name => name + ".html").filter(name => name !== file);
  function shuffle() {
    all("[data-random]").forEach(a => {
      a.href = choices[Math.floor(Math.random() * choices.length)];
      a.hidden = false;
    });
  }
  shuffle();
  window.addEventListener("pageshow", event => { if (event.persisted) shuffle(); });

  // Only our own page names, in this tab. The library stamp in Ficciones reads them.
  const key = "stay-tune:reading";
  const current = file.replace(/\.html$/, "");
  let history = [];
  try {
    const saved = JSON.parse(sessionStorage.getItem(key));
    if (Array.isArray(saved)) history = saved.filter(name => tour.includes(name)).slice(-6);
    if (tour.includes(current) && current !== "mirror" && current !== history.at(-1)) {
      sessionStorage.setItem(key, JSON.stringify([...history, current].slice(-6)));
    }
  } catch { /* The library also works without a borrowing record. */ }

  if ($("ol#reading-list")) {
    for (const name of history) {
      const row = document.createElement("li");
      const link = document.createElement("a");
      link.href = name + ".html";
      link.textContent = link.getAttribute("href");
      row.append(link);
      $("#reading-list").append(row);
    }
    $("#no-record").hidden = history.length > 0;
  }

  // A return trip to the front page changes the picture on the notice.
  const fridge = $(".cold");
  if (fridge) {
    fridge.addEventListener("toggle", () => {
      if (fridge.open) {
        try { sessionStorage.setItem("stay-tune:found", "yes"); } catch { /* Optional. */ }
      }
    });
  }

  const hint = $("#hint");
  const prompt = hint?.textContent;
  all(".spot").forEach(link => {
    function point() {
      hint.lang = link.dataset.lang || "en";
      hint.textContent = "» " + link.dataset.label + " «";
    }
    function clear() {
      hint.removeAttribute("lang");
      hint.textContent = prompt;
    }
    link.addEventListener("mouseenter", point);
    link.addEventListener("focus", point);
    link.addEventListener("mouseleave", clear);
    link.addEventListener("blur", clear);
  });

  if ($("#decline")) {
    $("#decline").hidden = false;
    $("#decline").addEventListener("click", () => { $(".invite").hidden = true; });
  }

  if ($("#copy-email")) {
    const email = $("#contact a");
    const copyButton = $("#copy-email");
    if (navigator.clipboard) {
      let cleanup;
      copyButton.hidden = false;
      copyButton.addEventListener("click", async () => {
        clearTimeout(cleanup);
        try {
          await navigator.clipboard.writeText(email.textContent);
          $("#copy-status").textContent = "Copied!";
        } catch {
          $("#copy-status").textContent = "Select the address to copy it.";
        }
        cleanup = setTimeout(() => { $("#copy-status").textContent = ""; }, 2200);
      });
    }
  }
})();
