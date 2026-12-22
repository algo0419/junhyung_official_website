(() => {
  const book = document.getElementById("guestbook");
  const $ = selector => book.querySelector(selector);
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
  const stamps = new Map(Array.from(form.querySelectorAll(".stamps input"), radio => [radio.value, radio.nextElementSibling]));
  let pages = [];
  let more = false;
  let busy = false;

  function notice(text, error = false) {
    status.classList.toggle("error", error);
    status.textContent = text;
  }

  const { query, lang, t } = window.reading;
  form.elements.message.placeholder = t("여기 다녀갑니다…", "Leave a little note...");
  const postage = window.postage;
  if (postage) {
    const requested = postage.byId.get(query.get("stamp"));
    const radio = $("#illustration");
    function display(sample) {
      radio.value = "post-" + sample.id;
      $(".sample-stamp").replaceChildren(postage.face(sample));
      $(".stamp-name").textContent = sample.name;
    }
    display(requested || postage.today());
    radio.checked = !!requested;
    const picker = $("#choose-stamp");
    picker.href = "books.html?pick=1&lang=" + lang;
    picker.textContent = t("우표첩에서 고르기 (" + postage.byId.size + "장)", "Choose from " + postage.byId.size + " stamps");
    $(".stationery").hidden = false;

    // The album is a separate document. Never put the unfinished message
    // in a link or send it to the server while the visitor chooses.
    const draft = "stay-tune:stamp-draft";
    function keepDraft(event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const { author, message, stamp } = form.elements;
      if (!author.value && !message.value && !requested && stamp.value === "diamond") return;
      try {
        sessionStorage.setItem(draft, JSON.stringify({
          name: author.value, text: message.value, stamp: stamp.value, preview: radio.value.slice(5),
          toggling: event.currentTarget !== picker
        }));
      } catch {
        if (author.value || message.value) {
          event.preventDefault();
          notice(t("임시 저장을 사용할 수 없어 작성 중인 글을 여기에 남겨 뒀어요.",
            "Draft storage is unavailable. Your message is still here."), true);
        }
      }
    }
    picker.addEventListener("click", keepDraft);
    document.querySelector(".language").addEventListener("click", keepDraft);
    window.addEventListener("pageshow", () => {
      try {
        const saved = JSON.parse(sessionStorage.getItem(draft));
        if (!saved) return;
        sessionStorage.removeItem(draft);
        form.elements.author.value = saved.name;
        form.elements.message.value = saved.text;
        if (!requested || saved.toggling) {
          const previous = postage.byId.get(saved.preview);
          if (previous) display(previous);
          if (previous || stamps.has(saved.stamp)) form.elements.stamp.value = saved.stamp;
        }
        updateLength();
      } catch { /* Storage is optional. */ }
    });
  }

  function showEntry(entry) {
    const row = $("#book-entry").content.firstElementChild.cloneNode(true);
    row.dataset.id = entry.id;
    const stamp = stamps.get(entry.stamp);
    const image = row.querySelector("img");
    const picture = postage?.byId.get(entry.stamp?.replace(/^post-/, ""));
    if (picture) {
      row.classList.add("letter");
      image.replaceWith(postage.link(picture));
    } else {
      const icon = stamp || stamps.get("diamond");
      image.src = icon.src;
      image.alt = icon.alt;
    }
    row.querySelector(".byline span").textContent = "#" + String(entry.id).padStart(4, "0");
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
    notice(entry ? t("방명록에 쓰는 중…", "Saving your signature...") : t("방명록을 펼치는 중…", "Opening the book..."));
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
      $("#book-total").textContent = t("남긴 글 " + data.total + "개", data.total + (data.total === 1 ? " signature" : " signatures"));
      $(".book-pages").hidden = !more && !pages.length;
      $("#book-page").textContent = t((pages.length + 1) + "쪽", "Page " + (pages.length + 1));
      if (entry) {
        form.elements.message.value = "";
        updateLength();
        notice(t("고마워요! 맨 위에 글을 남겼어요.", "Thanks for signing! Your entry is at the top."));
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
      notice(t("이름과 남길 말을 적어 주세요.", "Please enter your name and a message."), true);
      return;
    }
    load([], entry);
  });
  form.elements.message.addEventListener("input", updateLength);
  refresh.addEventListener("click", () => load());
  newer.addEventListener("click", () => load(pages.slice(0, -1)));
  older.addEventListener("click", () => load([...pages, list.lastElementChild.dataset.id]));
  load();
  window.addEventListener("pageshow", event => { if (event.persisted) load(); });
})();
