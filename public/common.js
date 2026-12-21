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

  const tour = [
    "index", "about", "research", "phoracle", "siv", "writing", "music", "gallery",
    "interference", "harmonics", "trefoil", "links", "guestbook", "secret", "map"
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

  if ($(".viewer")) {
    document.addEventListener("keydown", event => {
      if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
      if (event.key === "ArrowLeft") $(".viewer [rel=prev]").click();
      if (event.key === "ArrowRight") $(".viewer [rel=next]").click();
    });
  }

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

  if (!$("#motion")) return;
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
})();
