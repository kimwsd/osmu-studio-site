(() => {
  const shelf = document.getElementById("project-sector-index");
  const index = document.getElementById("work-selection");
  if (!shelf || !index) return;

  function markSelection() {
    const current = shelf.querySelector("details[open]");
    for (const link of index.querySelectorAll("a")) {
      if (current && link.hash === "#" + current.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
  function showFragment() {
    const selected = document.getElementById(location.hash.slice(1));
    if (selected?.matches("details.work-case")) {
      selected.open = true;
      requestAnimationFrame(() => selected.scrollIntoView({block: "start"}));
    }
  }
  document.querySelector(".work-content").addEventListener("click", event => {
    const link = event.target.closest('#work-selection a, #work-services a');
    if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      const selected = document.getElementById(link.hash.slice(1));
      if (selected) selected.open = true;
    }
  });
  shelf.addEventListener("toggle", markSelection, true);
  window.addEventListener("hashchange", showFragment);
  showFragment();
  markSelection();
})();
