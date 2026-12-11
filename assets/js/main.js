document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeButton = document.querySelector("#theme-toggle");
  const menuButton = document.querySelector("#menu-toggle");
  const navigation = document.querySelector("#site-navigation");

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("sfax-theme");
  } catch {
    // Le thème reste utilisable même si le navigateur bloque le stockage local.
  }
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
    try {
      localStorage.setItem("sfax-theme", theme);
    } catch {
      // La préférence ne sera pas mémorisée dans les contextes qui bloquent le stockage.
    }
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

  const initializeCardCarousel = (carousel) => {
    const panel = carousel.querySelector(".card-grid");
    const controls = carousel.querySelector("[data-card-controls]");
    const previousButton = carousel.querySelector("[data-card-previous]");
    const nextButton = carousel.querySelector("[data-card-next]");
    if (!panel || !controls || !previousButton || !nextButton) return null;

    panel.classList.add("is-carousel");
    controls.hidden = false;
    const updateControls = () => {
      const maxScroll = panel.scrollWidth - panel.clientWidth;
      previousButton.disabled = panel.scrollLeft <= 1;
      nextButton.disabled = panel.scrollLeft >= maxScroll - 1;
    };
    const scrollByCard = (direction) => {
      const card = panel.querySelector(".experience-card:not([hidden])");
      if (!card) return;
      const gap = Number.parseFloat(getComputedStyle(panel).columnGap) || 0;
      panel.scrollBy({
        left: direction * (card.getBoundingClientRect().width + gap),
        behavior: "smooth"
      });
    };

    previousButton.addEventListener("click", () => scrollByCard(-1));
    nextButton.addEventListener("click", () => scrollByCard(1));
    panel.addEventListener("scroll", updateControls, { passive: true });
    window.addEventListener("resize", updateControls);
    updateControls();

    return updateControls;
  };

  const cardCarouselUpdates = [...document.querySelectorAll("[data-card-carousel]")]
    .map(initializeCardCarousel)
    .filter(Boolean);

  const categoryTabs = document.querySelector("[data-category-tabs]");
  const categoryPanel = document.querySelector("[data-category-panel]");
  if (categoryTabs && categoryPanel) {
    const tabs = [...categoryTabs.querySelectorAll('[role="tab"]')];
    const cards = [...categoryPanel.querySelectorAll("[data-category]")];
    const activateTab = (selectedTab) => {
      for (const tab of tabs) {
        const isSelected = tab === selectedTab;
        tab.setAttribute("aria-selected", String(isSelected));
        tab.tabIndex = isSelected ? 0 : -1;
      }

      categoryPanel.setAttribute("aria-labelledby", selectedTab.id);
      for (const card of cards) {
        card.hidden = selectedTab.dataset.category !== "all" && card.dataset.category !== selectedTab.dataset.category;
      }
      categoryPanel.scrollLeft = 0;
      for (const updateControls of cardCarouselUpdates) updateControls();
    };

    categoryPanel.setAttribute("role", "tabpanel");
    categoryTabs.hidden = false;
    categoryTabs.addEventListener("click", (event) => {
      const selectedTab = event.target.closest('[role="tab"]');
      if (selectedTab && tabs.includes(selectedTab)) activateTab(selectedTab);
    });
    categoryTabs.addEventListener("keydown", (event) => {
      const currentTab = event.target.closest('[role="tab"]');
      const currentIndex = tabs.indexOf(currentTab);
      if (currentIndex === -1) return;

      let nextIndex;
      if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
      if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;
      if (nextIndex === undefined) return;

      event.preventDefault();
      tabs[nextIndex].focus();
      activateTab(tabs[nextIndex]);
    });
    const initialTab = tabs.find((tab) => tab.getAttribute("aria-selected") === "true") || tabs[0];
    if (initialTab) activateTab(initialTab);
  }

  const experiences = {
    medina: {
      title: "Flânerie dans la médina",
      category: "Balade · Culture et patrimoine",
      badge: "Balade",
      summary: "Une promenade à votre rythme pour apprécier l’atmosphère de la vieille ville et ses détails architecturaux.",
      image: "assets/media/grande-mosquee-sfax.jpg",
      imageAlt: "Vue de la Grande Mosquée et des toits de la médina de Sfax",
      description: "Cette proposition de balade invite à prendre le temps : observer les portes, les façades, les passages et les petites scènes de la vie quotidienne. Le parcours est libre et peut être adapté selon vos envies.",
      tips: ["Privilégiez des chaussures confortables.", "Respectez les lieux et les habitants.", "Prévoyez de l’eau, surtout en période chaude."],
      duration: "1 h 30 à 2 h",
      audience: "Tout public",
      format: "Parcours à pied",
      budget: "Gratuit (proposition)"
    },
    kerkennah: {
      title: "Parenthèse aux Kerkennah",
      category: "Nature · Littoral",
      badge: "Nature",
      summary: "Une journée imaginaire entre mer, paysages insulaires et découverte du littoral.",
      image: "assets/media/kerkennah.jpg",
      imageAlt: "Pêche traditionnelle dans les eaux peu profondes des Kerkennah",
      description: "Cette idée de journée propose de ralentir et de profiter des paysages marins. Le programme est volontairement libre : choisissez un rythme tranquille et adaptez les étapes à vos envies.",
      tips: ["Vérifiez les horaires de transport avant votre départ.", "Emportez de l’eau et une protection solaire.", "Respectez les espaces naturels et le littoral."],
      duration: "Une journée",
      audience: "Tout public",
      format: "Balade et découverte du littoral",
      budget: "À prévoir selon le transport (indicatif)"
    },
    poterie: {
      title: "Atelier de poterie",
      category: "Création · Artisanat",
      badge: "Atelier",
      summary: "Un moment créatif pour découvrir les gestes et les formes de l’artisanat.",
      image: "assets/media/poterie-sejnane.jpg",
      imageAlt: "Potières tunisiennes et leurs créations en terre cuite",
      description: "Cette proposition d’atelier invite à découvrir le travail de la terre et à expérimenter des formes simples. Le contenu, le lieu et l’encadrement restent à définir dans cette maquette.",
      tips: ["Portez des vêtements faciles à nettoyer.", "Prévoyez un temps de séchage pour votre création.", "Renseignez-vous sur les modalités auprès de l’organisateur."],
      duration: "Environ 2 h",
      audience: "Tout public (à confirmer selon l’atelier)",
      format: "Activité créative",
      budget: "À confirmer (proposition fictive)"
    },
    patrimoine: {
      title: "Sur les traces du patrimoine",
      category: "Culture · Patrimoine",
      badge: "Culture",
      summary: "Une visite culturelle pour mieux comprendre les histoires et les objets du territoire.",
      image: "assets/media/medina-sfax.jpg",
      imageAlt: "Détail d’une façade ancienne dans la médina de Sfax",
      description: "Cette proposition de visite suggère un parcours autour des traces et des récits du territoire. Les lieux et les contenus précis sont fictifs pour cette maquette et peuvent être adaptés à un itinéraire réel.",
      tips: ["Vérifiez les horaires d’ouverture des lieux visités.", "Prévoyez du temps pour lire les informations sur place.", "Demandez l’autorisation avant de photographier les œuvres."],
      duration: "Environ 1 h 30",
      audience: "Tout public",
      format: "Parcours culturel",
      budget: "Selon les lieux visités (indicatif)"
    },
    port: {
      title: "Le port au fil de l’eau",
      category: "Découverte · Maritime",
      badge: "Découverte",
      summary: "Une balade contemplative autour des activités maritimes et de l’ambiance du port.",
      image: "assets/media/pecheurs-kerkennah.jpg",
      imageAlt: "Pêcheurs sur une barque aux Kerkennah",
      description: "Cette balade imaginaire propose d’observer le paysage portuaire et ses mouvements depuis les espaces accessibles au public. Elle ne prévoit aucune visite de zone réservée.",
      tips: ["Restez sur les cheminements autorisés.", "Respectez les consignes de sécurité affichées.", "Choisissez un moment où la météo permet une promenade agréable."],
      duration: "Environ 1 h",
      audience: "Tout public",
      format: "Promenade d’observation",
      budget: "Gratuit (proposition)"
    },
    jardin: {
      title: "Pause au jardin",
      category: "Détente · Nature",
      badge: "Détente",
      summary: "Un temps calme au vert, idéal pour ralentir et profiter de l’extérieur.",
      image: "assets/media/jardin-public-sfax.jpg",
      imageAlt: "Visiteurs dans un jardin public de Sfax en 1972",
      description: "Cette idée de pause met l’accent sur un moment calme en plein air : une promenade douce, un temps de lecture ou simplement une parenthèse au vert. Le jardin précis reste à choisir.",
      tips: ["Respectez les espaces plantés et les règles du jardin.", "Prévoyez de quoi vous protéger du soleil.", "Laissez l’endroit propre après votre passage."],
      duration: "Selon vos envies",
      audience: "Tout public",
      format: "Promenade ou pause détente",
      budget: "À confirmer selon le lieu"
    }
  };

  const detailPage = document.querySelector("[data-experience-detail]");
  if (detailPage) {
    const requestedSlug = new URLSearchParams(window.location.search).get("sortie");
    const experienceSlugs = Object.keys(experiences);
    const currentIndex = experienceSlugs.indexOf(requestedSlug);
    const activeSlug = currentIndex === -1 ? experienceSlugs[0] : requestedSlug;
    const experience = experiences[activeSlug];
    const setText = (selector, value) => {
      const element = document.querySelector(selector);
      if (element) element.textContent = value;
    };

    setText("[data-detail-category]", `Fiche découverte · ${experience.category}`);
    setText("[data-detail-title]", experience.title);
    setText("[data-detail-summary]", experience.summary);
    setText("[data-detail-description]", experience.description);
    setText("[data-detail-badge]", experience.badge);
    setText("[data-detail-duration]", experience.duration);
    setText("[data-detail-audience]", experience.audience);
    setText("[data-detail-format]", experience.format);
    setText("[data-detail-budget]", experience.budget);

    const image = document.querySelector("[data-detail-image]");
    if (image) {
      image.src = experience.image;
      image.alt = experience.imageAlt;
    }

    const tips = document.querySelector("[data-detail-tips]");
    if (tips) {
      tips.replaceChildren(...experience.tips.map((tip) => {
        const item = document.createElement("li");
        item.textContent = tip;
        return item;
      }));
    }

    document.title = `${experience.title} — Sfax en escale`;
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute("content", experience.summary);

    const navigation = document.querySelector("[data-detail-navigation]");
    const previousLink = document.querySelector("[data-detail-previous]");
    const nextLink = document.querySelector("[data-detail-next]");
    if (navigation && previousLink && nextLink) {
      const activeIndex = experienceSlugs.indexOf(activeSlug);
      const previousSlug = experienceSlugs[(activeIndex - 1 + experienceSlugs.length) % experienceSlugs.length];
      const nextSlug = experienceSlugs[(activeIndex + 1) % experienceSlugs.length];

      previousLink.href = `detail.html?sortie=${previousSlug}`;
      previousLink.setAttribute("aria-label", `Sortie précédente : ${experiences[previousSlug].title}`);
      nextLink.href = `detail.html?sortie=${nextSlug}`;
      nextLink.setAttribute("aria-label", `Sortie suivante : ${experiences[nextSlug].title}`);
      navigation.hidden = false;
    }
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
