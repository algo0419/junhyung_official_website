(() => {
  const links = [...document.querySelectorAll(".mailboxes nav a")];
  const historyKey = "stay-tune:mail";
  let seen = [];
  try {
    const saved = JSON.parse(sessionStorage.getItem(historyKey));
    if (Array.isArray(saved)) seen = saved;
  } catch { /* Keep read marks in memory. */ }

  function openLetter() {
    const current = links.find(link => link.hash === location.hash) || links[0];
    if (!seen.includes(current.hash)) seen.push(current.hash);
    for (const link of links) {
      link.classList.toggle("read", seen.includes(link.hash));
      if (link === current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    try { sessionStorage.setItem(historyKey, JSON.stringify(seen)); } catch { /* Optional. */ }
  }
  openLetter();
  window.addEventListener("hashchange", openLetter);
})();
