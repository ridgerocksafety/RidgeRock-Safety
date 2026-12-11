"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const dropdowns = [...document.querySelectorAll(".nav-dropdown")];
  const menuButton = document.querySelector("#menuButton");
  const mainNav = document.querySelector("#mainNav");
  const closeDropdowns = except => dropdowns.forEach(d => { if (d !== except) d.open = false; });
  dropdowns.forEach(dropdown => dropdown.addEventListener("toggle", () => {
    if (dropdown.open) closeDropdowns(dropdown);
  }));
  document.addEventListener("click", event => {
    if (!event.target.closest(".nav-dropdown")) closeDropdowns();
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    const openDropdown = dropdowns.find(d => d.open);
    if (openDropdown) {
      openDropdown.open = false;
      openDropdown.querySelector("summary")?.focus();
    } else if (mainNav?.classList.contains("open")) {
      mainNav.classList.remove("open");
      menuButton?.setAttribute("aria-expanded", "false");
      menuButton?.focus();
    }
  });
  // Homepage and incident pages already provide their own mobile menu.
  // Version 1.3 library pages use this shared navigation script instead.
  if (document.body.classList.contains("v13-page") && menuButton && mainNav) {
    menuButton.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      closeDropdowns();
    });
    mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      if (window.matchMedia("(max-width: 1120px)").matches) {
        mainNav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    }));
  } else {
    menuButton?.addEventListener("click", closeDropdowns);
  }
});
