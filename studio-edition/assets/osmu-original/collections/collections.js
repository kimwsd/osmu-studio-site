(() => {
  const journal = document.querySelector('[data-osmu-collection="2"]');
  if (!journal) return;
  const filters = [...journal.querySelectorAll('[data-oc-filter]')];
  const articles = [...journal.querySelectorAll('[data-oc-category]')];
  const slides = [...journal.querySelectorAll('[data-osmu-slide]')];
  const markers = [...journal.querySelectorAll('[data-oc-pick]')];
  let index = 0;

  function showSlide(requested) {
    index = (requested + slides.length) % slides.length;
    slides.forEach((slide, n) => { slide.hidden = n !== index; });
    markers.forEach((marker, n) => marker.setAttribute('aria-pressed', String(n === index)));
  }

  for (const marker of markers) {
    marker.addEventListener('click', () => showSlide(Number(marker.dataset.ocPick)));
  }
  for (const step of journal.querySelectorAll('[data-oc-step]')) {
    step.addEventListener('click', () => showSlide(index + Number(step.dataset.ocStep)));
  }
  for (const filter of filters) {
    filter.addEventListener('click', () => {
      const topic = filter.dataset.ocFilter;
      for (const other of filters) other.setAttribute('aria-pressed', String(other === filter));
      for (const article of articles) article.hidden = topic !== '전체' && article.dataset.ocCategory !== topic;
    });
  }
})();
