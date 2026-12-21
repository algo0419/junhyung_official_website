(() => {
  const dialog = document.getElementById("guestbook");
  const $ = selector => dialog.querySelector(selector);
  const opener = document.querySelector('[data-open="guestbook"]');
  const form = $("#guest-form");
  const list = $("#book-entries");
  const paper = $(".book-paper");
  const status = $("#book-status");
  const refresh = $("#book-refresh");
  const newer = $("#book-newer");
  const older = $("#book-older");
  const date = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit"
  });
  const stamps = new Map(Array.from(form.elements.stamp, radio => [radio.value, radio.nextElementSibling]));
  let pages = [];
  let more = false;
  let busy = false;

  function notice(text, error = false) {
    status.classList.toggle("error", error);
    status.textContent = text;
  }

  function showEntry(entry) {
    const row = $("#book-entry").content.firstElementChild.cloneNode(true);
    row.dataset.id = entry.id;
    const stamp = stamps.get(entry.stamp);
    row.querySelector("img").src = stamp.src;
    row.querySelector("img").alt = stamp.alt;
    row.querySelector("span").textContent = "#" + String(entry.id).padStart(4, "0");
    row.querySelector("strong").textContent = entry.author;
    const time = row.querySelector("time");
    time.dateTime = entry.createdAt;
    time.textContent = date.format(new Date(entry.createdAt)) + " KST";
    row.querySelector("p").textContent = entry.message;
    return row;
  }

  function updateLength() {
    $("#book-length").textContent = form.elements.message.value.length + " / 480";
  }

  async function load(cursors = [], entry = null) {
    if (busy) return;
    busy = true;
    paper.setAttribute("aria-busy", "true");
    refresh.disabled = older.disabled = newer.disabled = true;
    form.querySelector("button").disabled = true;
    if (entry) for (const input of form.elements) input.disabled = true;
    notice(entry ? "Saving your signature..." : "Opening the book...");
    try {
      const options = entry ? {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(entry)
      } : {};
      const query = cursors.length ? "?before=" + cursors.at(-1) : "";
      const response = await fetch("/api/guestbook" + query, {
        ...options, cache: "no-store", signal: AbortSignal.timeout(15000)
      });
      const data = await response.json();
      if (!response.ok) {
        notice(data.error || "The guestbook is offline. Try again soon.", true);
        return;
      }
      list.replaceChildren(...data.entries.map(showEntry));
      paper.scrollTop = 0;
      pages = cursors;
      more = data.more;
      $("#book-empty").hidden = data.total > 0;
      $("#book-total").textContent = data.total + (data.total === 1 ? " signature" : " signatures");
      $(".book-pages").hidden = !more && !pages.length;
      $("#book-page").textContent = "Page " + (pages.length + 1);
      if (entry) {
        form.elements.message.value = "";
        updateLength();
        notice("Thanks for signing! Your entry is at the top.");
      } else {
        notice("");
      }
    } catch {
      notice(entry ? "Couldn’t confirm the save. Refresh before trying again." :
        "Can’t open the book right now. Please try Refresh.", true);
    } finally {
      busy = false;
      paper.setAttribute("aria-busy", "false");
      refresh.disabled = false;
      newer.disabled = !pages.length;
      older.disabled = !more;
      for (const input of form.elements) input.disabled = false;
    }
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    const entry = Object.fromEntries(new FormData(form));
    if (!entry.author?.trim() || !entry.message?.trim()) {
      notice("Please enter your name and a message.", true);
      return;
    }
    load([], entry);
  });
  form.elements.message.addEventListener("input", updateLength);
  refresh.addEventListener("click", () => load());
  newer.addEventListener("click", () => load(pages.slice(0, -1)));
  older.addEventListener("click", () => load([...pages, list.lastElementChild.dataset.id]));
  opener.addEventListener("click", () => load());

  function openFromLink() {
    if (location.hash === "#guestbook" && !dialog.open) opener.click();
  }
  window.addEventListener("hashchange", openFromLink);
  dialog.addEventListener("close", () => {
    if (location.hash === "#guestbook") window.history.replaceState(null, "", location.pathname + location.search);
  });
  openFromLink();
})();
