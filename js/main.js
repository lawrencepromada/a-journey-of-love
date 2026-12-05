const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#site-nav");

if (menuButton && nav) {
  const menuLabel = menuButton.querySelector(".sr-only");
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("is-open");
    if (menuLabel) menuLabel.textContent = "Open navigation";
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeMenu();
    } else {
      menuButton.setAttribute("aria-expanded", "true");
      menuButton.setAttribute("aria-label", "Close navigation");
      nav.classList.add("is-open");
      if (menuLabel) menuLabel.textContent = "Close navigation";
    }
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menuButton.focus();
    }
  });
}

const siteHeader = document.querySelector(".site-header");
const navLinks = nav ? Array.from(nav.querySelectorAll('a[href^="#"]')) : [];
const updateCurrentNav = () => {
  let currentLink = null;
  navLinks.forEach((link) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target && target.getBoundingClientRect().top <= (siteHeader ? siteHeader.offsetHeight : 0) + 1) {
      currentLink = link;
    }
  });

  navLinks.forEach((link) => {
    if (link === currentLink) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
};

if (navLinks.length) {
  window.addEventListener("scroll", updateCurrentNav, { passive: true });
  window.addEventListener("resize", updateCurrentNav);
  updateCurrentNav();
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
