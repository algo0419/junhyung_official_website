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

  // The duplicate keeps the ticker continuous, but is silent to screen readers.
  const ticker = $(".ticker-text");
  [...ticker.children].forEach(word => {
    const copy = word.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    ticker.append(copy);
  });
  ticker.classList.add("scrolling");
  all(".collapse").forEach(button => {
    const section = document.getElementById(button.getAttribute("aria-controls"));
    const name = button.getAttribute("aria-label").replace("Minimize ", "");
    button.hidden = false;
    button.addEventListener("click", () => {
      section.hidden = !section.hidden;
      button.setAttribute("aria-expanded", String(!section.hidden));
      button.textContent = section.hidden ? "+" : "−";
      button.setAttribute("aria-label", (section.hidden ? "Restore " : "Minimize ") + name);
    });
  });

  let total = Number(read("junhyung:photons")) || 0;
  const count = $("#count");
  function displayCount() {
    const label = String(total).padStart(7, "0");
    count.replaceChildren(...[...label].map(digit => {
      const tile = document.createElement("span");
      tile.textContent = digit;
      tile.setAttribute("aria-hidden", "true");
      return tile;
    }));
    count.setAttribute("aria-label", total + " photons detected on this browser");
  }
  displayCount();
  window.addEventListener("storage", event => {
    if (event.key === "junhyung:photons") {
      total = Number(event.newValue) || 0;
      displayCount();
    }
  });

  const message = document.createElement("span");
  message.className = "flash-note";
  message.hidden = true;
  document.querySelector("header").append(message);
  let hideMessage;
  function fire(event) {
    total++;
    save("junhyung:photons", total);
    displayCount();
    const shot = document.createElement("i");
    $(".beam").append(shot);
    setTimeout(() => shot.remove(), 450);
    if (event.currentTarget.classList.contains("jewel")) {
      message.textContent = "Photon #" + total + " detected!";
      message.hidden = false;
      clearTimeout(hideMessage);
      hideMessage = setTimeout(() => { message.hidden = true; }, 1450);
    }
    if (event.currentTarget.id === "again") {
      $("#oops .warning").textContent = "Photon #" + total + " is now observing you.";
    }
  }
  all("[data-fire]").forEach(button => button.addEventListener("click", fire));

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
  const originalWarning = $("#oops .warning").cloneNode(true);
  $("#oops").addEventListener("close", () => $("#oops .warning").replaceWith(originalWarning.cloneNode(true)));

  const hint = $("#hint");
  const prompt = hint.textContent;
  all(".spot").forEach(link => {
    function point() { hint.textContent = "» " + link.dataset.label + " «"; }
    function clear() { hint.textContent = prompt; }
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
      "#jukebox": "music.html", "#screensaver": "gallery.html"
    };
    if (pages[location.hash]) location.replace(pages[location.hash]);
  }
  window.addEventListener("hashchange", oldLink);
  oldLink();
})();
