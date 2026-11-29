const serviceWheel = document.querySelector("#services .so-wheel");
let selectionPinned = false;

serviceWheel?.addEventListener("click", (event) => {
  const label = event.target.closest("label.so-sector");
  if (label || event.target.matches("input.so-control")) selectionPinned = true;
});

serviceWheel?.addEventListener("change", (event) => {
  if (event.target.matches("input.so-control")) selectionPinned = true;
});

serviceWheel?.addEventListener("pointerover", (event) => {
  if (selectionPinned || event.pointerType !== "mouse") return;
  const label = event.target.closest("label.so-sector");
  if (label && !label.control.checked) {
    label.control.checked = true;
  }
});
