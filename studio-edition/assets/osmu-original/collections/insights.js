(() => {
  const library = document.querySelector(".insight-library");
  if (!library) return;
  const controls = library.querySelector(".insight-controls");
  const buttons = [...controls.querySelectorAll("[data-topic]")];
  const input = controls.querySelector("input");
  const results = [...library.querySelectorAll(".insight-entry")];
  const empty = library.querySelector(".insight-empty");
  const status = library.querySelector(".insight-status");
  if (!results.length) return;
  controls.hidden = false;
  const normalize = (value) => value.normalize("NFKC").toLocaleLowerCase().replace(/\s+/g, "");
  const searchable = results.map(entry => normalize([entry.pathname.split("/").filter(Boolean).pop(), entry.dataset.category,
    entry.querySelector("h2").textContent, entry.querySelector("p").textContent].join(" ")));
  let topic = "전체";
  function update() {
    const query = normalize(input.value);
    const filtered = topic !== "전체" || Boolean(query);
    library.classList.toggle("is-filtered", filtered);
    let count = 0;
    results.forEach((entry, i) => {
      const match = (topic === "전체" || entry.dataset.category === topic) && searchable[i].includes(query);
      entry.hidden = !match;
      if (match) count++;
    });
    buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.topic === topic)));
    status.textContent = filtered ? `검색 결과 ${count}편` : "";
    empty.hidden = count !== 0;
  }
  controls.addEventListener("click", event => {
    const button = event.target.closest("[data-topic]");
    if (button) { topic = button.dataset.topic; update(); }
  });
  input.addEventListener("input", update);
  empty.querySelector("button").addEventListener("click", () => {
    topic = "전체";
    input.value = "";
    update();
    input.focus();
  });
  update();
})();
