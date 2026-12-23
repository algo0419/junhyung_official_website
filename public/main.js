(() => {
  const $ = selector => document.querySelector(selector);
  const all = selector => document.querySelectorAll(selector);

  const { t, query } = window.reading;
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

  // One rotating stamp per shelf, in the same order as the printed index.
  function post() {
    all(".shelf").forEach((shelf, i) => {
      const book = window.postage.today(i);
      const stamp = window.postage.link(book);
      const current = shelf.querySelector(".stamped");
      if (current) current.replaceWith(stamp);
      else shelf.querySelector("h2").after(stamp);
    });
    $(".post-script").hidden = false;
  }
  if (window.postage) {
    post();
    window.addEventListener("pageshow", event => { if (event.persisted) post(); });
  }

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

  window.addEventListener("pageshow", () => {
    try {
      const winner = sessionStorage.getItem("stay-tune:omok-winner");
      $("#victor").hidden = !winner;
      $("#victor bdi").textContent = winner;
      if (sessionStorage.getItem("stay-tune:found") === "yes") {
        $(".found").classList.add("opened");
        $(".found span").textContent = t("아직도 있네.", "Still here.");
      }
    } catch { /* Keep the original notice. */ }
  });

  // Preserve old links to sections which now live on their own pages.
  function oldLink() {
    if (location.hash === "#collage" || query.has("cut")) {
      const target = new URL("collage.html", location.href);
      target.search = location.search;
      location.replace(target.href);
      return;
    }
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
