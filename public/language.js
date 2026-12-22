(() => {
  const { lang, t } = window.reading;
  const other = t("en", "ko");
  const url = new URL(location.href);
  url.searchParams.set("lang", other);
  for (const a of document.querySelectorAll("a.language")) {
    a.textContent = t("English", "한국어");
    a.href = url.href;
    a.hreflang = a.lang = other;
    a.hidden = false;
  }
  if (lang === "ko") {
    for (const image of document.querySelectorAll("img[data-alt-ko]")) image.alt = image.dataset.altKo;
    for (const el of document.querySelectorAll("[data-ko]")) el.textContent = el.dataset.ko;
    for (const el of document.querySelectorAll("[data-hint]")) {
      el.dataset.label = el.dataset.hint;
      el.dataset.lang = "ko";
      el.setAttribute("aria-label", el.dataset.hint);
    }
    const labels = ["« 이전", "홈", "전체 지도", "아무 곳이나", "다음 »"];
    document.querySelectorAll(".ring a").forEach((a, i) => { a.textContent = labels[i]; });
    const house = document.querySelector(".room-map img");
    if (house) house.alt = "1층 카페, 2층 음악실, 3층 서재, 4층 광학 실험실이 있는 건물";
    const birds = document.querySelector(".birds");
    if (birds) {
      birds.title = "전깃줄 위에 새 세 마리";
      birds.setAttribute("aria-label", birds.title);
    }
  }
  for (const a of document.querySelectorAll('a[href^="archive.html"], a[href^="books"], a[href^="collage.html"], a[href^="attic/"], a[data-keep-lang]')) {
    if (a.classList.contains("language")) continue;
    const target = new URL(a.href);
    if (target.searchParams.has("lang")) continue;
    target.searchParams.set("lang", lang);
    a.href = target.href;
  }
})();
