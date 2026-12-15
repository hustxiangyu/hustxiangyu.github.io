const nav = document.querySelector("nav");
const links = [...nav.querySelectorAll("a")];
const sections = links.map(link => document.querySelector(link.hash));
const languageButtons = document.querySelectorAll("[data-lang]");
const translations = [...document.querySelectorAll("[data-en]")].map(node => ({
  node, zh: node.textContent, en: node.dataset.en
}));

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

function setLanguage(language) {
  const english = language === "en";
  const locale = english ? "en" : "zh-CN";
  document.documentElement.lang = locale;
  nav.setAttribute("aria-label", english ? "Page navigation" : "页面导航");
  const scholar = document.querySelector("#scholar");
  const url = new URL(scholar.href);
  url.searchParams.set("hl", locale);
  scholar.href = url;

  translations.forEach(entry => {
    entry.node.textContent = entry[language];
    if (entry.node.lang) entry.node.lang = locale;
  });
  languageButtons.forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === language));
  });
  highlightSection();
}

languageButtons.forEach(button => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
    try {
      localStorage.setItem("site-lang", button.dataset.lang);
    } catch {
      // The current page can still switch languages when storage is disabled.
    }
  });
});

try {
  if (localStorage.getItem("site-lang") === "en") setLanguage("en");
} catch {
  // Use the Chinese text provided by the HTML.
}

window.addEventListener("scroll", highlightSection, { passive: true });
window.addEventListener("resize", highlightSection);
window.addEventListener("hashchange", highlightSection);
document.addEventListener("toggle", highlightSection, true);
highlightSection();
