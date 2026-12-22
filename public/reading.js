(() => {
  const query = new URLSearchParams(location.search);
  let preferred;
  try { preferred = sessionStorage.getItem("stay-tune:lang"); } catch { /* file or private browsing */ }
  const choice = query.get("lang");
  const valid = value => value === "ko" || value === "en";
  const lang = valid(choice) ? choice : valid(preferred) ? preferred
    : navigator.language.startsWith("ko") ? "ko" : "en";
  if (valid(choice)) {
    try { sessionStorage.setItem("stay-tune:lang", lang); } catch { /* URL still keeps the language */ }
  }
  const t = (ko, en) => lang === "ko" ? ko : en;
  document.documentElement.lang = lang;
  document.documentElement.dataset.view = query.get("compare") === "1" ? "both" : lang;

  function keepPlace(nav) {
    nav.addEventListener("click", event => {
      const a = event.target.closest("a");
      if (!a) return;
      if (window.scrollY === 0 && !location.hash) {
        a.hash = "";
        return;
      }
      const top = nav.closest(".toolbar").getBoundingClientRect().bottom;
      const target = document.querySelector(".block:target");
      if (target && Math.abs(target.getBoundingClientRect().top - top) < 32) {
        a.hash = target.id;
        return;
      }
      const block = [...document.querySelectorAll(".block")].find(el => el.getBoundingClientRect().bottom > top);
      a.hash = block && block.getBoundingClientRect().top <= top + 60 ? block.id : "";
    });
  }
  window.reading = { query, lang, t, keepPlace };
})();
