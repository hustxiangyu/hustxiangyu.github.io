(() => {
  const sections = Array.from(document.querySelectorAll("main .section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".side-nav a"));

  const setActive = () => {
    const y = window.scrollY + 120;
    let current = sections[0]?.id;

    for (const section of sections) {
      if (section.offsetTop <= y) current = section.id;
    }

    navLinks.forEach((link) => {
      const href = link.getAttribute("href") || "";
      link.classList.toggle("is-active", href === `#${current}`);
    });
  };

  const revealTargets = document.querySelectorAll(
    ".section, .project-card, .edu-card, .award-group, .service-item, .skill-block"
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
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" }
    );

    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  setActive();
  window.addEventListener("scroll", setActive, { passive: true });
})();
