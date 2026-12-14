"use strict";

/*
  Ridge Rock Safety Hub — shared footer (Version 1.3).
  Centralized links and content for all five pages.
  Relative URLs work from the GitHub Pages repository path.
*/
document.addEventListener("DOMContentLoaded", () => {
  const footer = document.querySelector("footer.site-footer");
  if (!footer) return;

  const year = new Date().getFullYear();
  const groups = [
    {
      heading: "Safety Libraries",
      label: "Safety library links",
      links: [
        ["Current Toolbox Talk", "index.html#toolbox"],
        ["Toolbox Talk Library", "toolbox-talks.html"],
        ["SDS Library", "sds.html"],
        ["Training Videos", "training-videos.html"]
      ]
    },
    {
      heading: "Quick Access",
      label: "Quick access links",
      links: [
        ["Home", "index.html"],
        ["Safety Reporting", "index.html#reporting"],
        ["Incident Guide", "incident-response.html"],
        ["Shop & Equipment", "shop.html"],
        ["Safety Contacts", "index.html#contacts"],
        ["Safety Feedback", "index.html#feedback"]
      ]
    }
  ];

  const escapeHTML = value => String(value)
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

  const linkMarkup = ([label, href]) =>
    '<li><a href="' + escapeHTML(href) + '">' + escapeHTML(label) + '</a></li>';

  const navMarkup = group =>
    '<nav class="footer-v13-nav" aria-label="' + escapeHTML(group.label) + '">' +
      '<h2 class="footer-v13-heading">' + escapeHTML(group.heading) + '</h2>' +
      '<ul>' + group.links.map(linkMarkup).join("") + '</ul>' +
    '</nav>';

  footer.classList.add("footer-v13");
  footer.innerHTML =
    '<div class="shell footer-v13-inner">' +
      '<div class="footer-v13-nav-grid">' +
        groups.map(navMarkup).join("") +
      '</div>' +
      '<div class="footer-v13-bottom">' +
        '<div class="footer-v13-brand">' +
          '<a class="footer-v13-logo" href="index.html" aria-label="Ridge Rock Safety Hub home">' +
            '<img src="assets/ridge-rock-logo.png" alt="Ridge Rock LLC" loading="lazy">' +
          '</a>' +
          '<p class="footer-v13-slogan">Work Safe. Go Home Safe.</p>' +
        '</div>' +
        '<div class="footer-v13-legal">' +
          '<p>© ' + year + ' Ridge Rock LLC</p>' +
          '<p>Safety Department</p>' +
        '</div>' +
      '</div>' +
    '</div>';

  // Opt-in developer preview. Not a security boundary; normal visitors see no link.
  if (new URLSearchParams(window.location.search).get("dev") === "1") {
    const preview = document.createElement("a");
    preview.href = "toolbox-preview.html?mode=pdf&id=030";
    preview.textContent = "⚙ Developer Preview";
    preview.style.cssText = "font-size:11px;color:#c5d5e4;text-decoration:underline;text-underline-offset:3px;";
    footer.querySelector(".footer-v13-legal").append(preview);
  }

  // The current page gets an accent; homepage section links are also
  // highlighted when their actual section is selected.
  const updateCurrentLink = () => {
    const page = window.location.pathname.split("/").pop() || "index.html";
    const current = page + (window.location.hash || "");
    footer.querySelectorAll(".footer-v13-nav a").forEach(link => {
      if (link.getAttribute("href") === current) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  updateCurrentLink();
  window.addEventListener("hashchange", updateCurrentLink);
});
