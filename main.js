document.addEventListener("DOMContentLoaded", () => {
  const fadeEls = document.querySelectorAll(".fade-in");
  if (fadeEls.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    fadeEls.forEach((el) => observer.observe(el));
  } else {
    fadeEls.forEach((el) => el.classList.add("visible"));
  }

  // Scroll themes: the section crossing the middle of the viewport decides the
  // colour scheme of the whole page (see "Scroll themes" in style.css).
  const themed = document.querySelectorAll("[data-theme]");
  if (themed.length && "IntersectionObserver" in window) {
    const blocks = document.querySelectorAll(
      ".hero, .section, .app, .cta-section"
    );
    const navLinks = document.querySelectorAll('.nav ul a[href^="#"]');
    const themeColor = document.querySelector('meta[name="theme-color"]');
    let themeColorTimer;

    const applyTheme = (section) => {
      const theme = section.dataset.theme || "";
      if (theme) document.body.dataset.theme = theme;
      else delete document.body.dataset.theme;

      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${section.id}`
        );
      });

      // The browser chrome on phones follows once the fade has finished.
      if (themeColor) {
        clearTimeout(themeColorTimer);
        themeColorTimer = setTimeout(() => {
          themeColor.content = getComputedStyle(document.body)
            .getPropertyValue("--bg")
            .trim();
        }, 850);
      }
    };

    const themeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) applyTheme(entry.target);
        });
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 }
    );
    blocks.forEach((el) => themeObserver.observe(el));
  }

  const tocLinks = document.querySelectorAll(".toc-sidebar a, .toc-mobile a");
  const sections = document.querySelectorAll(".legal-content section[id]");

  if (tocLinks.length && sections.length) {
    const onScroll = () => {
      let current = "";
      sections.forEach((section) => {
        const top = section.offsetTop - 120;
        if (window.scrollY >= top) current = section.id;
      });
      tocLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${current}`
        );
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
});
