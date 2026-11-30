"use strict";

/*
  Ridge Rock Safety Hub — Shared footer (Version 1.3)
  Maintain footer navigation and copy here for every page.
  Relative links work when the site is hosted under a GitHub Pages repo.
*/
document.addEventListener("DOMContentLoaded", () => {
  const footer = document.querySelector("footer.site-footer");
  if (!footer) return;

  const updated = "November 30, 2026"; // Update when publishing the next Safety Hub revision.
  const year = new Date().getFullYear();
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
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
        ["Safety Contacts", "index.html#contacts"],
        ["Safety Feedback", "index.html#feedback"]
      ]
    }
  ];

  const escapeHTML = value => String(value)
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

  const linkMarkup = ([label, href]) => {
    const page = href.split("#")[0];
    const active = page === currentPage && !href.includes("#");
    return '<li><a href="' + escapeHTML(href) + '"' +
      (active ? ' aria-current="page"' : '') + '>' +
      escapeHTML(label) + '</a></li>';
  };
  const navMarkup = group =>
    '<nav class="footer-v13-nav" aria-label="' + escapeHTML(group.label) + '">' +
    '<h2 class="footer-v13-heading">' + escapeHTML(group.heading) + '</h2>' +
    '<ul>' + group.links.map(linkMarkup).join("") + '</ul></nav>';

  footer.classList.add("footer-v13");
  footer.innerHTML =
    '<div class="shell footer-v13-inner">' +
      '<div class="footer-v13-grid">' +
        '<div class="footer-v13-brand">' +
          '<a href="index.html" class="footer-v13-logo" aria-label="Ridge Rock Safety Hub home">' +
            '<img src="assets/ridge-rock-logo.png" alt="Ridge Rock LLC" loading="lazy">' +
          '</a>' +
          '<p class="footer-v13-identity">Safety Hub</p>' +
          '<p class="footer-v13-slogan">Work Safe. Go Home Safe.</p>' +
          '<p class="footer-v13-motto">Safety is everyone&#39;s responsibility.</p>' +
        '</div>' + groups.map(navMarkup).join("") +
      '</div>' +
      '<div class="footer-v13-bottom">' +
        '<p>© ' + year + ' Ridge Rock LLC <span aria-hidden="true">·</span> Safety Department</p>' +
        '<p class="footer-v13-updated">Last updated: ' + updated + '</p>' +
      '</div>' +
    '</div>';
});
