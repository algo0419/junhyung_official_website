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
  const motion = $("#motion");
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const animations = Array.from(all("[data-gif]"), img => ({ img, still: img.getAttribute("src") }));
  function setPaused(paused) {
    document.body.classList.toggle("paused", paused);
    animations.forEach(({img, still}) => { img.src = paused ? still : img.dataset.gif; });
    motion.textContent = paused ? "▶" : "Ⅱ";
    motion.title = paused ? "Play animations" : "Pause animations";
    motion.setAttribute("aria-label", motion.title);
  }
  setPaused(preference.matches || read("junhyung:paused") === "yes");
  motion.hidden = false;
  motion.addEventListener("click", () => {
    const paused = !document.body.classList.contains("paused");
    setPaused(paused);
    save("junhyung:paused", paused ? "yes" : "no");
  });
  preference.addEventListener("change", () => setPaused(preference.matches));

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

  const gallery = ["Interference", "Harmonics", "Trefoil"];
  let index = 0;
  function showArt(step) {
    index = (index + step + gallery.length) % gallery.length;
    $("#artwork").src = "assets/" + gallery[index].toLowerCase() + ".webp";
    $("#artwork").alt = gallery[index] + " – a study in light";
    $("#caption").textContent = (index + 1) + " / " + gallery.length + " • " + gallery[index];
  }
  $("#prev-art").addEventListener("click", () => showArt(-1));
  $("#next-art").addEventListener("click", () => showArt(1));
  $("#screensaver").addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") showArt(-1);
    if (event.key === "ArrowRight") showArt(1);
  });

  all("[data-open]").forEach(button => {
    button.hidden = false;
    button.addEventListener("click", () => {
      const dialog = document.getElementById(button.dataset.open);
      if (dialog.id === "screensaver") showArt(0);
      dialog.showModal();
    });
  });
  all(".close").forEach(button => {
    button.addEventListener("click", () => button.closest("dialog").close());
  });
  const originalWarning = $("#oops .warning").cloneNode(true);
  $("#oops").addEventListener("close", () => $("#oops .warning").replaceWith(originalWarning.cloneNode(true)));

  const email = $("#contact a");
  $("#guestbook form").addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const note = data.get("message").trim() + "\r\n\r\n— " + data.get("author").trim();
    location.href = email.href + "?subject=" + encodeURIComponent("junhyu.ng guestbook") + "&body=" + encodeURIComponent(note);
  });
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
})();
