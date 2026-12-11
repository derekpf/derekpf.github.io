// Whole-box links.
//
// - An element with `data-card-link="URL"` (a CV experience entry, or a project that has its
//   own page) opens that URL.
// - Each publication's main box opens its first listed link (DOI, arXiv, PDF, ...) exactly as
//   that link does: the same URL and the same target. A publication with no links stays plain.
//
// Clicks on links, buttons, form controls and the expandable panels (abstract, BibTeX, award)
// keep their own behaviour, and so does selecting text. Ctrl/Cmd/Shift-click and middle-click
// open a new tab, as they would on a link.
(() => {
  const SKIP = "a, button, input, select, textarea, label, summary, [role='button'], div.abstract, div.bibtex, div.award";

  // the first real link in a publication's button row, ignoring toggles such as "Abs" and "Bib"
  const firstLink = (box) =>
    [...box.querySelectorAll(".links a[href]")].find((a) => {
      const href = a.getAttribute("href");
      return href && href !== "#" && !href.startsWith("javascript:");
    });

  const follow = (box, event) => {
    const link = box._cardLink;
    const newTab = event.ctrlKey || event.metaKey || event.shiftKey || event.button === 1;
    if (newTab) {
      window.open(link.href, "_blank", "noopener");
    } else if (link.anchor) {
      link.anchor.click(); // the real link, so its own target and rel apply
    } else if (window.leavePage) {
      window.leavePage(link.href); // fades the page out first (see head.liquid)
    } else {
      window.location.assign(link.href);
    }
  };

  const ignore = (box, event) => {
    if (event.defaultPrevented) return true;
    const inner = event.target.closest(SKIP);
    if (inner && box.contains(inner) && inner !== box) return true;
    return Boolean(window.getSelection && String(window.getSelection()).trim());
  };

  const attach = (box, link) => {
    box._cardLink = link;
    box.classList.add("card-link");
    box.addEventListener("click", (event) => {
      if (!ignore(box, event)) follow(box, event);
    });
    box.addEventListener("auxclick", (event) => {
      if (event.button === 1 && !ignore(box, event)) follow(box, event);
    });
    box.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && event.target === box) follow(box, event);
    });
  };

  const init = () => {
    document.querySelectorAll("[data-card-link]").forEach((box) => {
      attach(box, { href: new URL(box.dataset.cardLink, window.location.href).href });
    });
    document.querySelectorAll(".publications .bibliography > li .description-border").forEach((box) => {
      const anchor = firstLink(box);
      if (anchor) attach(box, { href: anchor.href, anchor });
    });
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
