(() => {
  const $ = selector => document.querySelector(selector);
  const all = selector => document.querySelectorAll(selector);

  // Private browsing and local previews may not allow persistence.
  function read(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, value); } catch { /* Keep the session running. */ }
  }

  const clockFormat = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Seoul", hour: "2-digit", minute: "2-digit", second: "2-digit"
  });
  function tick() {
    const now = new Date();
    $("#clock").dateTime = now.toISOString();
    $("#clock").textContent = clockFormat.format(now) + " KST";
  }
  tick();
  setInterval(tick, 1000);
  $("#year").textContent = new Date().getFullYear();

  $("#counter").hidden = false;
  let total = Number(read("junhyung:photons")) || 0;
  const count = $("#count");
  function displayCount() {
    count.textContent = String(total).padStart(7, "0");
    count.setAttribute("aria-label", total + " photons detected on this browser");
  }
  displayCount();
  window.addEventListener("storage", event => {
    if (event.key === "junhyung:photons") {
      total = Number(event.newValue) || 0;
      displayCount();
    }
  });

  $("[data-fire]").addEventListener("click", () => {
    total++;
    save("junhyung:photons", total);
    displayCount();
  });

  all("[data-open]").forEach(button => {
    button.hidden = false;
    button.addEventListener("click", () => {
      const dialog = document.getElementById(button.dataset.open);
      dialog.showModal();
    });
  });
  all(".close").forEach(button => {
    button.addEventListener("click", () => button.closest("dialog").close());
  });

  const hint = $("#hint");
  const prompt = hint.textContent;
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

  // Preserve old links to sections which now live on their own pages.
  function oldLink() {
    const pages = {
      "#guestbook": "guestbook.html", "#projects": "research.html",
      "#writing": "writing.html", "#about": "about.html", "#contact": "about.html#contact",
      "#jukebox": "music.html"
    };
    if (pages[location.hash]) location.replace(pages[location.hash]);
  }
  window.addEventListener("hashchange", oldLink);
  oldLink();
})();
