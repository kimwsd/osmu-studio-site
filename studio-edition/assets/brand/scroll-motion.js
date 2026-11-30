(() => {
  "use strict";
  if (new URLSearchParams(location.search).has("edit")) return;
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const selectors = [
    "#main-top > section:not([data-framer-name='hero']) :is(h2,h3,[data-heading-motion])",
    "#studio-method .mw-steps > li, #home-insight-track .insight-cover",
    "body:not(:has(.service-stage)) #service-figure", "#service-data > h2", "#report-examples h3", "#report-examples figure",
    "[data-framer-name='Body'] > div > [data-framer-name] :is(h2,h3,[data-heading-motion])",
    ".stage-copy", ".stage-art", "#service-brief > h2", "#service-brief > h3", ".sd-intro", ".sd-scope h2", ".sd-scope dl > div", ".sd-related h2",
    ".oc-title", ".oc-intro", ".oc-card", ".oc-project", ".oc-tools > a", ".oc-industry", ".oc-feature",
    ".sm-head", "#solution-catalog > a", ".sm-map-heading", ".sm-spread", ".sm-audiences h2",
    ".sp-intro", ".sp-use h2", ".sp-results h2", ".sp-results figure",
    ".rs-art", ".rs-report header", ".rs-board", ".rs-report aside", ".rs-process li", ".rs-case-head", ".rs-case dl > div",
    "main#main > .page-hero h1", "main#main > .section :is(h1,h2)", ".article-header h1", ".article-body h2", ".cta-section h2"
  ].join(",");
  const stage = document.querySelector(".service-stage");
  const serviceSelectors = [
    "#service-brief > p", "#service-data > p", "#service-data > dl > div",
    "#service-figure > figure > :not(style,script)", "#report-examples > p",
    ".sd-related a", "[data-framer-name='Body'] > div > [data-framer-name] > div"
  ].join(",");
  const artSelector = "[data-framer-name='main_img'] img[data-osmu-original$='-phone'],.sd-hero .sd-art,.stage-art";
  const heroArt = [...document.querySelectorAll(artSelector)].map(image => ({
    image, hero: image.closest(".service-stage,.sd-hero,[data-framer-name='main_img']")
  }));
  let frame = 0;
  function paintHero() {
    frame = 0;
    for (const {image, hero} of heroArt) {
      const box = hero.getBoundingClientRect();
      if (!box.height) continue;
      // Advance while this banner is passing the fixed navigation.
      const travel = Math.min(1, Math.max(0, (60 - box.top) / box.height));
      if (hero === stage) {
        const opening = Math.min(1, travel * box.height / Math.max(1, Math.min(box.height * .52, innerHeight * .48)));
        hero.style.setProperty("--stage-open", opening.toFixed(4));
      }
      const distance = Math.min(30, box.height * .055);
      image.style.translate = "0 " + (-travel * distance).toFixed(2) + "px";
      image.style.scale = (1 + travel * .045).toFixed(4);
    }
  }
  function scheduleHero() {
    if (!frame && !preference.matches) frame = requestAnimationFrame(paintHero);
  }

  const running = new Set();
  let observer;
  function applyPreference() {
    observer?.disconnect();
    for (const motion of running) motion.cancel();
    running.clear();
    cancelAnimationFrame(frame);
    frame = 0;
    window.removeEventListener("scroll", scheduleHero);
    window.removeEventListener("resize", scheduleHero);
    window.removeEventListener("pageshow", scheduleHero);
    if (preference.matches) {
      stage?.style.removeProperty("--stage-open");
      for (const {image} of heroArt) {
        image.style.removeProperty("translate");
        image.style.removeProperty("scale");
      }
      return;
    }
    if (heroArt.length) {
      scheduleHero();
      window.addEventListener("scroll", scheduleHero, {passive:true});
      window.addEventListener("resize", scheduleHero);
      window.addEventListener("pageshow", scheduleHero);
    }
    if (!window.IntersectionObserver || !Element.prototype.animate) return;
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target;
        observer.unobserve(element);
        element.dataset.osmuEntered = "";
        if (element.contains(document.activeElement) || element.matches(":target")) continue;
        const artwork = element.matches(".stage-art");
        const frames = artwork ? [
          {opacity:.24, transform:"translateY(22px) scale(.94)"},
          {opacity:1, transform:"translateY(0) scale(1)"}
        ] : [
          {opacity:stage ? .12 : .38, translate:stage ? "0 32px" : "0 14px"},
          {opacity:1, translate:"0 0"}
        ];
        const card = element.closest(".home-insight-card") || element;
        const sequence = element.matches("#studio-method .mw-steps > li,.home-insight-card .insight-cover") ||
          (stage && element.matches("#service-data dl > div,.sd-scope dl > div,.sd-related a"));
        const stagger = sequence
          ? Math.min(3, Array.prototype.indexOf.call(card.parentElement.children, card)) * 55 : 0;
        const motion = element.animate(frames, {duration:artwork ? 760 : stage ? 600 : 480, delay:stagger, fill:"backwards", easing:"cubic-bezier(.2,.7,.25,1)"});
        running.add(motion);
        motion.onfinish = motion.oncancel = () => running.delete(motion);
      }
    }, {rootMargin:"0px 0px -12px 0px"});
    const roots = new Set();
    for (const element of document.querySelectorAll(stage ? selectors + "," + serviceSelectors : selectors)) {
      // The original Framer animations own their nodes. Avoid stacking reveals.
      if (element.closest("[data-reveal]") || element.querySelector("[data-reveal]")) continue;
      let parent = element.parentElement;
      while (parent && !roots.has(parent)) parent = parent.parentElement;
      if (parent) continue;
      roots.add(element);
      if (!element.hasAttribute("data-osmu-entered")) observer.observe(element);
    }
  }
  preference.addEventListener("change", applyPreference);
  applyPreference();
})();
