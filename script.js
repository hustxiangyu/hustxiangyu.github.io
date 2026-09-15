(() => {
  const sections = Array.from(document.querySelectorAll("main .section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".top-nav a"));
  const langButtons = Array.from(document.querySelectorAll(".lang-btn"));
  const i18nNodes = Array.from(document.querySelectorAll("[data-zh][data-en]"));

  const setActive = () => {
    const y = window.scrollY + 96;
    let current = sections[0]?.id;

    for (const section of sections) {
      if (section.offsetTop <= y) current = section.id;
    }

    navLinks.forEach((link) => {
      const href = link.getAttribute("href") || "";
      link.classList.toggle("is-active", href === `#${current}`);
    });
  };

  const applyLang = (lang) => {
    const next = lang === "en" ? "en" : "zh";
    document.documentElement.lang = next === "en" ? "en" : "zh-CN";

    i18nNodes.forEach((node) => {
      const value = node.getAttribute(next === "en" ? "data-en" : "data-zh");
      if (value != null) node.textContent = value;
    });

    langButtons.forEach((btn) => {
      const active = btn.dataset.lang === next;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    try {
      localStorage.setItem("site-lang", next);
    } catch (_) {
      /* ignore */
    }
  };

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang || "zh"));
  });

  let initial = "zh";
  try {
    const saved = localStorage.getItem("site-lang");
    if (saved === "en" || saved === "zh") initial = saved;
  } catch (_) {
    /* ignore */
  }
  applyLang(initial);

  const revealTargets = document.querySelectorAll(
    ".section, .project-card, .edu-card, .award-group, .service-item, .skill-block, .hero-card"
  );

  revealTargets.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -6% 0px" }
    );

    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  setActive();
  window.addEventListener("scroll", setActive, { passive: true });
})();
