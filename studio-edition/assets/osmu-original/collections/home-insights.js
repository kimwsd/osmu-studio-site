(() => {
  const rail = document.getElementById("home-insight-cards");
  if (!rail) return;
  const track = rail.querySelector("#home-insight-track");
  const cards = [...track.querySelectorAll(".home-insight-card")];
  const buttons = rail.querySelectorAll("button[data-step]");
  if (!buttons.length) return;

  function showControls() {
    for (const button of buttons) button.hidden = track.scrollWidth <= track.clientWidth + 1;
  }
  function advance(step) {
    const start = track.getBoundingClientRect().left;
    const lefts = cards.map(card => card.getBoundingClientRect().left - start + track.scrollLeft);
    const limit = track.scrollWidth - track.clientWidth;
    const position = track.scrollLeft;
    const target = step > 0
      ? (position >= limit - 2 ? 0 : lefts.find(x => x > position + 2) ?? limit)
      : (position <= 2 ? limit : lefts.reverse().find(x => x < position - 2) ?? 0);
    track.scrollTo({left:target, behavior:matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
  }
  for (const button of buttons) button.addEventListener("click", () => advance(Number(button.dataset.step)));
  new ResizeObserver(showControls).observe(track);
  showControls();
})();
