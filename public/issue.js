// Old bookmarks addressed an article (or its heading) inside a long issue.
// Only follow slugs that are actually on this cover. New links go straight to HTML.
(() => {
  function openBookmark() {
    const hash = location.hash.slice(1);
    if (!hash) return;
    const slug = hash.replace(/-(title|ko|passage)$/, "");
    const entry = Array.from(document.querySelectorAll("a[data-passage]"))
      .find(a => a.dataset.passage === slug);
    if (!entry) return;
    const target = new URL(entry.href);
    target.search = location.search;
    if (hash === "seeing-ko") target.searchParams.set("lang", "ko");
    location.replace(target.href);
  }
  openBookmark();
  window.addEventListener("hashchange", openBookmark);
})();
