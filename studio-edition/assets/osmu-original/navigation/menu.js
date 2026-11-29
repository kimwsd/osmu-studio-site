(() => {
  const menu = document.getElementById("osmu-navigation");
  if (!menu) return;
  const triggers = document.querySelectorAll("[data-service-menu-trigger]");
  const groups = menu.querySelectorAll("[data-navigation-group]");
  const quick = menu.querySelector(".osmu-nav-quick");
  const focusSelector = 'a[href],button:not(:disabled),summary,input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex="0"]';
  let opener = null;
  let hoverOnly = false;
  let leaveTimer;

  function focusable(scope) {
    return Array.from(scope.querySelectorAll(focusSelector))
      .filter(el => el.tabIndex !== -1 && el.getBoundingClientRect().width > 0);
  }

  function close(restoreFocus = false) {
    clearTimeout(leaveTimer);
    if (!opener) return;
    const trigger = opener;
    opener = null;
    hoverOnly = false;
    trigger.setAttribute("aria-expanded", "false");
    menu.hidden = true;
    if (restoreFocus) trigger.focus({preventScroll: true});
  }

  function position() {
    if (!opener) return;
    const rect = opener.getBoundingClientRect();
    if (!rect.width || rect.bottom <= 0 || rect.top >= innerHeight) {
      close();
      return;
    }
    const top = Math.max(8, Math.ceil(rect.bottom + 3));
    const width = document.documentElement.clientWidth;
    const left = Math.min(width - menu.offsetWidth - 10,
      menu.dataset.view === "mobile" ? width : rect.left - 10);
    menu.style.top = top + "px";
    menu.style.left = Math.max(10, left) + "px";
    menu.style.maxHeight = Math.max(40, innerHeight - top - 10) + "px";
  }

  function open(trigger, viaHover = false) {
    clearTimeout(leaveTimer);
    if (opener !== trigger) close();
    opener = trigger;
    hoverOnly = viaHover;
    const view = trigger.dataset.serviceMenuTrigger;
    menu.dataset.view = view;
    quick.hidden = view !== "mobile";
    for (const group of groups) {
      const kind = group.dataset.navigationGroup;
      group.hidden = view !== "mobile" && view !== kind;
      group.open = view === "mobile" ? kind === "services" : !group.hidden;
      group.querySelector("summary").hidden = view !== "mobile";
    }
    trigger.setAttribute("aria-expanded", "true");
    menu.hidden = false;
    menu.scrollTop = 0;
    position();
  }

  function deferClose() {
    if (hoverOnly) leaveTimer = setTimeout(() => {
      if (!menu.contains(document.activeElement)) close();
    }, 200);
  }

  for (const trigger of triggers) {
    trigger.addEventListener("click", event => {
      event.preventDefault();
      if (opener === trigger && !hoverOnly) close();
      else {
        open(trigger);
        if (event.detail === 0) focusable(menu)[0]?.focus();
      }
    });
    trigger.addEventListener("keydown", event => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        open(trigger);
        const links = focusable(menu);
        (event.key === "ArrowUp" ? links.at(-1) : links[0])?.focus();
      } else if (trigger.tagName !== "BUTTON" &&
                 (event.key === " " || (event.key === "Enter" && trigger.tagName !== "A"))) {
        event.preventDefault();
        trigger.click();
      } else if (event.key === "Tab" && !event.shiftKey && opener === trigger) {
        const first = focusable(menu)[0];
        if (first) {
          event.preventDefault();
          first.focus();
        }
      }
    });
    if (trigger.dataset.serviceMenuTrigger !== "mobile") {
      trigger.addEventListener("pointerenter", event => {
        if (event.pointerType === "mouse" && opener !== trigger) open(trigger, true);
        else clearTimeout(leaveTimer);
      });
      trigger.addEventListener("pointerleave", deferClose);
    }
  }

  menu.addEventListener("pointerenter", () => clearTimeout(leaveTimer));
  menu.addEventListener("pointerleave", deferClose);
  menu.addEventListener("click", event => {
    if (event.target.closest("a")) close();
  });
  menu.addEventListener("keydown", event => {
    const items = focusable(menu);
    const current = items.indexOf(document.activeElement);
    if (current < 0) return;
    if (event.key === "Tab") {
      if (event.shiftKey && current === 0) {
        event.preventDefault();
        close(true);
      } else if (!event.shiftKey && current === items.length - 1) {
        const rest = focusable(document).filter(el => !menu.contains(el));
        const next = rest[rest.indexOf(opener) + 1];
        if (next) {
          event.preventDefault();
          close();
          next.focus();
        } else close(true);
      }
      return;
    }
    const index = {ArrowDown: current + 1, ArrowUp: current - 1, Home: 0, End: items.length - 1}[event.key];
    if (index === undefined) return;
    event.preventDefault();
    items[(index + items.length) % items.length].focus();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && opener) {
      event.preventDefault();
      close(true);
    }
  });
  function dismissOutside(event) {
    if (opener && !menu.contains(event.target) && !opener.contains(event.target)) close();
  }
  document.addEventListener("pointerdown", dismissOutside);
  document.addEventListener("focusin", dismissOutside);
  window.addEventListener("resize", position);
  window.addEventListener("scroll", position, {passive: true});
})();
