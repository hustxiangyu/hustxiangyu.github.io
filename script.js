const nav = document.querySelector("nav");
const links = [...nav.querySelectorAll("a")];
const sections = links.map(link => document.querySelector(link.hash));

function highlightSection() {
  const threshold = nav.getBoundingClientRect().bottom + 60;
  const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
  let active = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= threshold) active = index;
  });
  // Several anchor links can lead to the same scroll position on tall screens.
  if (bottom && window.scrollY > 0) {
    const target = links.findIndex(link => link.hash === location.hash);
    active = target >= 0 && sections[target].getBoundingClientRect().top >= nav.getBoundingClientRect().bottom
      ? target : links.length - 1;
  }
  links.forEach((link, index) => {
    if (index === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", highlightSection, { passive: true });
window.addEventListener("resize", highlightSection);
window.addEventListener("hashchange", highlightSection);
document.addEventListener("toggle", highlightSection, true);
highlightSection();
