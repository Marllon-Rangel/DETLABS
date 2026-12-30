(() => {
  "use strict";

  // ------------------------------------------------------------- menu mobile
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");

  if (navToggle && nav) {
    const setMenu = (open) => {
      nav.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", String(open));
    };

    navToggle.addEventListener("click", () => {
      setMenu(navToggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("click", (event) => {
      if (
        nav.classList.contains("open") &&
        !nav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setMenu(false);
      }
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        setMenu(false);
        navToggle.focus();
      }
    });
  }

  // --------------------------------------------------------------- lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = lightbox ? lightbox.querySelector("img") : null;
  const lightboxClose = lightbox ? lightbox.querySelector(".lightbox-close") : null;
  let lastFocused = null;

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
    if (lightboxImage) lightboxImage.src = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    lastFocused = null;
  };

  if (lightbox && lightboxImage && lightboxClose) {
    document.querySelectorAll("[data-lightbox]").forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const image = link.querySelector("img");
        lightboxImage.src = link.getAttribute("href") || "";
        lightboxImage.alt = image ? image.alt : "Imagem ampliada";
        lastFocused = link;
        lightbox.classList.add("open");
        document.body.style.overflow = "hidden";
        lightboxClose.focus();
      });
    });

    lightboxClose.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
      }
    });
  }

  // ------------------------------------------------------------------ abas
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  const tabPanels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

  if (tabs.length && tabPanels.length) {
    const activateTab = (tab) => {
      tabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
        item.tabIndex = active ? 0 : -1;
      });

      tabPanels.forEach((panel) => {
        panel.hidden = panel.id !== tab.getAttribute("aria-controls");
      });
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(tab));

      tab.addEventListener("keydown", (event) => {
        if (
          event.key !== "ArrowRight" &&
          event.key !== "ArrowLeft" &&
          event.key !== "Home" &&
          event.key !== "End"
        ) {
          return;
        }

        event.preventDefault();
        let nextIndex = index;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = tabs.length - 1;

        const next = tabs[nextIndex];
        next.focus();
        activateTab(next);
      });
    });
  }

  // ------------------------------------------------------- filtros roadmap
  const filterButtons = Array.from(document.querySelectorAll("[data-rm-filter]"));
  const filterItems = Array.from(document.querySelectorAll("[data-rm-status]"));

  if (filterButtons.length && filterItems.length) {
    const applyFilter = (selected) => {
      filterButtons.forEach((btn) => {
        const active = btn.dataset.rmFilter === selected;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      filterItems.forEach((item) => {
        item.hidden = selected !== "all" && item.dataset.rmStatus !== selected;
      });
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyFilter(btn.dataset.rmFilter || "all");
      });
    });

    // Ao clicar em uma âncora da matriz, garante que o bloco de destino esteja visível
    document.querySelectorAll('.rm-card[href^="#"]').forEach((card) => {
      card.addEventListener("click", () => {
        const targetId = card.getAttribute("href").slice(1);
        const targetEl = document.getElementById(targetId);
        if (targetEl && targetEl.hidden) {
          applyFilter("all");
        }
      });
    });
  }
})();
