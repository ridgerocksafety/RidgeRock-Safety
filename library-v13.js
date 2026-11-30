"use strict";

/*
 * Ridge Rock Safety Hub — Version 1.3 shared library controller.
 * Keeps the existing category/search logic and cards intact while
 * arranging them in the same sidebar/results layout for both libraries.
 */
document.addEventListener("DOMContentLoaded", () => {
  const isTalks = Boolean(document.getElementById("libraryTalkGrid"));
  const isSDS = Boolean(document.getElementById("sdsGrid"));
  if (!isTalks && !isSDS) return;

  const prefix = isTalks ? "library" : "sds";
  const base = document.querySelector(isTalks ? ".library-section > .shell" : ".sds-library-section > .shell");
  if (!base) return;
  document.body.classList.add("v13-page");

  const el = id => document.getElementById(id);
  const search = el(isTalks ? "librarySearchArea" : "sdsSearchArea");
  const input = el(isTalks ? "librarySearch" : "sdsSearch");
  const categories = el(isTalks ? "categorySection" : "sdsCategorySection");
  const categoryGrid = el(isTalks ? "categoryGrid" : "sdsCategoryGrid");
  const heading = el(isTalks ? "libraryResults" : "sdsResults");
  const grid = el(isTalks ? "libraryTalkGrid" : "sdsGrid");
  const empty = el(isTalks ? "libraryEmptyState" : "sdsEmptyState");
  if (![search, input, categories, categoryGrid, heading, grid, empty].every(Boolean)) return;

  const layout = document.createElement("div");
  layout.className = "v13-layout";
  const sidebar = document.createElement("aside");
  sidebar.className = "v13-sidebar";
  sidebar.setAttribute("aria-label", "Search and filter library");
  const sidebarHeading = document.createElement("h2");
  sidebarHeading.className = "v13-sidebar-heading";
  sidebarHeading.textContent = "Browse Topics";
  sidebar.append(sidebarHeading, search);

  const filterButton = document.createElement("button");
  filterButton.type = "button";
  filterButton.className = "v13-filter-toggle";
  filterButton.setAttribute("aria-expanded", "false");
  filterButton.setAttribute("aria-controls", categories.id);
  filterButton.innerHTML = '<span>Categories &amp; Filters</span><span aria-hidden="true">▾</span>';
  filterButton.addEventListener("click", () => {
    const open = sidebar.classList.toggle("categories-open");
    filterButton.setAttribute("aria-expanded", String(open));
  });
  sidebar.append(filterButton, categories);

  const results = document.createElement("section");
  results.className = "v13-results";
  results.setAttribute("aria-label", isTalks ? "Toolbox Talk results" : "Safety Data Sheet results");
  results.append(heading);

  const switcher = document.createElement("div");
  switcher.className = "v13-view-switch";
  switcher.setAttribute("role", "group");
  switcher.setAttribute("aria-label", "Choose library view");
  const cards = document.createElement("button");
  const compact = document.createElement("button");
  cards.type = compact.type = "button";
  cards.textContent = "▦ Cards";
  compact.textContent = "☷ Compact";
  cards.setAttribute("aria-label", "Show document cards");
  compact.setAttribute("aria-label", "Show compact document rows");
  switcher.append(cards, compact);
  heading.append(switcher);

  const storageKey = "ridgeRock-v13-view-" + prefix;
  let view = "cards";
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "cards" || saved === "compact") view = saved;
  } catch (_) { /* Private browsing can disable storage. */ }
  const updateView = value => {
    view = value;
    layout.classList.toggle("is-compact", view === "compact");
    cards.setAttribute("aria-pressed", String(view === "cards"));
    compact.setAttribute("aria-pressed", String(view === "compact"));
    try { localStorage.setItem(storageKey, value); } catch (_) {}
  };
  cards.addEventListener("click", () => updateView("cards"));
  compact.addEventListener("click", () => updateView("compact"));
  updateView(view);

  let packageCard = null;
  if (isSDS) {
    packageCard = document.querySelector(".complete-package-card");
    if (packageCard) {
      packageCard.classList.add("v13-featured-package");
      results.append(packageCard);
    }
    // The complete package now belongs within the filtered results,
    // instead of its own standalone section.
    const oldPackageSection = document.querySelector(".sds-package-section");
    if (oldPackageSection) oldPackageSection.remove();
  }
  results.append(grid, empty);
  layout.append(sidebar, results);
  base.append(layout);

  // Match normal category filtering: featured SDS package appears
  // only when browsing all sheets, with no active search term.
  const refreshPackage = () => {
    if (!packageCard) return;
    const selected = categoryGrid.querySelector('[aria-pressed="true"]');
    const all = !selected || selected.dataset.category === "all";
    packageCard.hidden = !all || Boolean(input.value.trim());
  };
  refreshPackage();

  categoryGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    sidebar.classList.remove("categories-open");
    filterButton.setAttribute("aria-expanded", "false");
    refreshPackage();
  });
  input.addEventListener("input", refreshPackage);
  const clear = el(isTalks ? "libraryClearSearch" : "sdsClearSearch");
  if (clear) clear.addEventListener("click", () => queueMicrotask(refreshPackage));
  const reset = el(isTalks ? "categoryReset" : "sdsCategoryReset");
  if (reset) reset.addEventListener("click", () => queueMicrotask(refreshPackage));

  // Original libraries replace category buttons when a filter changes.
  // Read the current selected state after each re-render.
  const observer = new MutationObserver(refreshPackage);
  observer.observe(categoryGrid, {childList:true});

  // Allow a reload to preserve the chosen view without losing
  // the existing library search, autocomplete, or click behavior.
});
