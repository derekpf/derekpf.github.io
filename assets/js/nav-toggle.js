// The phone menu is part of the header (see _navbar.scss), and so of the bar that is left when the about
// page's band is up: the band goes up before the menu comes down, and comes back after it.
let menuOpen = false;

// The about page's band goes up like a curtain as soon as the page scrolls, and comes down again at its top.
const aboutBand = document.getElementById("about-hero");
const drawBand = () => aboutBand?.classList.toggle("is-raised", menuOpen || window.scrollY > 0); // (negative while pulled past the top)
if (aboutBand) {
  window.addEventListener("scroll", drawBand, { passive: true });
  drawBand();
}

// When the element's transitions are over, which is at once if it has none.
const settled = (element) => Promise.allSettled(element.getAnimations().map((animation) => animation.finished));

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector("[data-nav-toggle]");
  const panel = toggle && document.getElementById(toggle.getAttribute("data-nav-toggle"));
  const header = toggle?.closest("header");

  const setMenu = (open) => {
    menuOpen = open;
    toggle.classList.toggle("collapsed", !open);
    toggle.setAttribute("aria-expanded", String(open));
  };

  const openNav = async () => {
    setMenu(true);
    drawBand();
    if (aboutBand) await settled(aboutBand);
    if (!menuOpen) return; // closed again in the meantime
    const links = panel.firstElementChild;
    header.style.setProperty("--menu-width", `${panel.offsetWidth}px`);
    header.style.setProperty("--menu-height", `${links.offsetTop + links.offsetHeight}px`);
    header.classList.add("menu-drawn", "menu-down");
    panel.classList.add("show");
  };

  const closeNav = async () => {
    if (!menuOpen) return;
    setMenu(false);
    header.classList.remove("menu-down");
    panel.classList.remove("show");
    await settled(header);
    if (menuOpen) return;
    header.classList.remove("menu-drawn");
    drawBand();
  };

  if (panel && header) {
    toggle.addEventListener("click", (event) => {
      event.preventDefault();
      if (menuOpen) closeNav();
      else openNav();
    });

    // A link in the menu leaves the page, which should not come back with the menu open.
    panel.addEventListener("click", (event) => {
      if (event.target.closest("a[href]:not([data-nav-dropdown-toggle])")) closeNav();
    });

    // Wider windows, such as a phone turned on its side, have the links in the bar instead.
    window.matchMedia("(min-width: 576px)").addEventListener("change", closeNav);
  }

  const navDropdownToggles = Array.from(document.querySelectorAll("[data-nav-dropdown-toggle]"));
  const closeAllNavDropdowns = (except) => {
    navDropdownToggles.forEach((toggle) => {
      if (except && toggle === except) {
        return;
      }
      const item = toggle.closest(".dropdown");
      const menu = item?.querySelector(".dropdown-menu");
      if (!menu) {
        return;
      }

      item.classList.remove("show");
      menu.classList.remove("show");
      toggle.setAttribute("aria-expanded", "false");
    });
  };

  navDropdownToggles.forEach((toggle) => {
    toggle.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();

      const item = toggle.closest(".dropdown");
      const menu = item?.querySelector(".dropdown-menu");
      if (!item || !menu) {
        return;
      }

      const isOpen = menu.classList.contains("show");
      closeAllNavDropdowns(toggle);

      item.classList.toggle("show", !isOpen);
      menu.classList.toggle("show", !isOpen);
      toggle.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  document.addEventListener("click", (event) => {
    if (!panel?.contains(event.target) && !toggle?.contains(event.target)) closeNav();
    closeAllNavDropdowns();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeNav();
      closeAllNavDropdowns();
    }
  });
});
