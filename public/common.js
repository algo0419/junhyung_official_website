(() => {
  const $ = selector => document.querySelector(selector);
  const all = selector => document.querySelectorAll(selector);

  const tour = [
    "index", "about", "research", "phoracle", "siv", "writing",
    "fourth-floor", "paper-boat", "helsinki", "music", "links", "guestbook", "secret", "map"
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
