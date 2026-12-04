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
  }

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
