document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeButton = document.querySelector("#theme-toggle");
  const menuButton = document.querySelector("#menu-toggle");
  const navigation = document.querySelector("#site-navigation");

  const savedTheme = localStorage.getItem("sfax-theme");
  const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  const setTheme = (theme) => {
    root.dataset.theme = theme;
    if (themeButton) {
      themeButton.setAttribute("aria-pressed", String(theme === "dark"));
      themeButton.setAttribute("aria-label", theme === "dark" ? "Activer le mode clair" : "Activer le mode sombre");
      themeButton.textContent = theme === "dark" ? "Mode clair" : "Mode sombre";
    }
  };

  setTheme(savedTheme || preferredTheme);
  themeButton?.addEventListener("click", () => {
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    setTheme(theme);
    localStorage.setItem("sfax-theme", theme);
  });

  if (menuButton && navigation) {
    document.body.classList.add("has-js");
    navigation.hidden = true;
    menuButton.hidden = false;
    menuButton.addEventListener("click", () => {
      const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isExpanded));
      navigation.hidden = isExpanded;
    });
    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        navigation.hidden = true;
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
    navigation.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || menuButton.getAttribute("aria-expanded") !== "true") return;
      event.preventDefault();
      navigation.hidden = true;
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.focus();
    });

    window.matchMedia("(min-width: 42rem)").addEventListener("change", (event) => {
      if (event.matches) {
        navigation.hidden = false;
      } else {
        navigation.hidden = true;
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  const enableArrowNavigation = (container, selector) => {
    const items = Array.from(container.querySelectorAll(selector));
    items.forEach((item) => item.setAttribute("aria-keyshortcuts", "ArrowLeft ArrowRight"));
    container.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      if (!(event.target instanceof Element)) return;

      const currentItem = event.target.closest(selector);
      const currentIndex = items.indexOf(currentItem);
      if (currentIndex === -1) return;

      const direction = event.key === "ArrowRight" ? 1 : -1;
      const nextItem = items[currentIndex + direction];
      if (!nextItem) return;

      event.preventDefault();
      nextItem.focus();
    });
  };

  document.querySelectorAll(".site-nav").forEach((navigationGroup) => {
    enableArrowNavigation(navigationGroup, ".site-nav__link");
  });

  document.querySelectorAll(".card-grid").forEach((grid) => {
    enableArrowNavigation(grid, ".experience-card .text-link");
  });

  const form = document.querySelector("#contact-form");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const status = document.querySelector("#form-status");
    status.hidden = false;
    status.textContent = "Merci pour votre message ! Ceci est une confirmation de démonstration : aucun message n’a été envoyé.";
    form.reset();
  });
});
