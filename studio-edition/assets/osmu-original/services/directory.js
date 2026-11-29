const serviceWheel = document.querySelector("#services .so-wheel");

serviceWheel?.addEventListener("pointerover", (event) => {
  if (event.pointerType !== "mouse") return;
  const label = event.target.closest("label.so-sector");
  if (label && !label.control.checked) {
    label.control.checked = true;
  }
});
