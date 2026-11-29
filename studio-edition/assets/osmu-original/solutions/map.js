(() => {
  const points = [...document.querySelectorAll(".sm-pin")];
  const panels = [...document.querySelectorAll(".sm-card")];
  function select() {
    const active = points.find(point => point.hash === location.hash) || points[0];
    for (const point of points) {
      if (point === active) point.setAttribute("aria-current", "true");
      else point.removeAttribute("aria-current");
    }
    for (const panel of panels) panel.hidden = "#" + panel.id !== active.hash;
  }
  for (const point of points) {
    point.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== point.hash) history.pushState(null, "", point.hash);
      select();
      if (matchMedia("(max-width:800px)").matches) {
        document.getElementById("solution-detail").scrollIntoView({block:"nearest"});
      }
    });
  }
  window.addEventListener("popstate", select);
  window.addEventListener("hashchange", select);
  select();
})();
