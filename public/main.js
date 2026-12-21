const header = document.querySelector(".site-header");
const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");
const links = Array.from(nav.querySelectorAll("a"));
const sections = links.map(link => document.querySelector(link.hash));

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}

menu.hidden = false;
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) setMenu(false);
});
header.addEventListener("focusout", event => {
  if (!header.contains(event.relatedTarget)) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
matchMedia("(max-width: 800px)").addEventListener("change", () => setMenu(false));

let currentSection;
function updateNavigation() {
  header.classList.toggle("solid", window.scrollY > 12);
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const index = atEnd ? sections.length - 1 : sections.findLastIndex(
    section => section.getBoundingClientRect().top <= window.innerHeight * .35
  );
  if (index === currentSection) return;
  currentSection = index;
  links.forEach((link, i) => {
    if (index === i) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

updateNavigation();
window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", updateNavigation);

const clock = document.querySelector("#clock");
const localTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Seoul", hour: "2-digit", minute: "2-digit", second: "2-digit"
});
function updateClock() {
  const now = new Date();
  clock.dateTime = now.toISOString();
  clock.textContent = localTime.format(now) + " KST";
}
updateClock();
clock.hidden = false;
setInterval(updateClock, 1000);
document.querySelector("#year").textContent = new Date().getFullYear();

const gallery = document.querySelector(".art");
const titles = ["Interference", "Harmonics", "Trefoil"];
const number = document.querySelector("#figure-number");
const caption = document.querySelector("#figure-name");
let active = 0;

async function changeArt(direction) {
  active = (active + direction + titles.length) % titles.length;
  const index = active;
  const next = new Image();
  next.alt = "";
  next.src = "assets/" + titles[index].toLowerCase() + ".webp";
  try {
    await next.decode();
  } catch {
    if (index === active) active = titles.indexOf(caption.textContent);
    return;
  }
  if (index !== active) return;
  const current = gallery.lastElementChild;
  next.className = "entering";
  gallery.append(next);
  number.textContent = String(index + 1).padStart(2, "0");
  caption.textContent = titles[index];
  current.className = "leaving";
  requestAnimationFrame(() => requestAnimationFrame(() => next.classList.remove("entering")));
  setTimeout(() => current.remove(), 650);
}

const controls = document.querySelector(".controls");
controls.hidden = false;
document.querySelector("#previous").addEventListener("click", () => changeArt(-1));
document.querySelector("#next").addEventListener("click", () => changeArt(1));
controls.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") changeArt(-1);
  if (event.key === "ArrowRight") changeArt(1);
});

const copyButton = document.querySelector("#copy-email");
const copyStatus = document.querySelector("#copy-status");
const email = document.querySelector(".email-row a").textContent.trim();
let clearFeedback;
if (navigator.clipboard) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    clearTimeout(clearFeedback);
    const icon = copyButton.querySelector("use");
    try {
      await navigator.clipboard.writeText(email);
      icon.setAttribute("href", "#check");
      copyStatus.textContent = "Email copied";
    } catch {
      copyStatus.textContent = "Select the address to copy it manually.";
    }
    clearFeedback = setTimeout(() => {
      icon.setAttribute("href", "#copy");
      copyStatus.textContent = "";
    }, 2400);
  });
}
