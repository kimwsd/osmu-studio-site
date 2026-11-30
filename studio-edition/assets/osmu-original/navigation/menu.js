(() => {
  let menu = document.getElementById("osmu-navigation");
  if (!menu) return;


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
    hoverOnly = false;
    if (!opener) return;
    const trigger = opener;
    opener = null;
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
    const bar = opener.closest(".osmu-bar-row");
    const top = Math.max(8, Math.ceil((bar?.getBoundingClientRect().bottom ?? rect.bottom) + 3));
    const width = document.documentElement.clientWidth;
    const left = (width - menu.offsetWidth) / 2;
    menu.style.top = top + "px";
    menu.style.left = Math.max(10, left) + "px";
    menu.style.maxHeight = Math.max(40, innerHeight - top - 10) + "px";
  }

  function open(trigger, preview = false) {
    if (opener !== trigger) close();
    clearTimeout(leaveTimer);
    hoverOnly = preview;
    menu = document.getElementById("osmu-navigation");
    opener = trigger;
    const view = trigger.dataset.serviceMenuTrigger;
    menu.dataset.view = view;
    const paths = {about: "about/", services: "services/", solutions: "solutions/", work: "cases/", insights: "insights/", tools: "tools/", mobile: ""};
    menu.querySelector(".osmu-nav-address").textContent = "osmu-studio.com/" + paths[view];
    menu.querySelector(".osmu-nav-quick").hidden = view !== "mobile";
    for (const group of menu.querySelectorAll("[data-navigation-group]")) {
      const kind = group.dataset.navigationGroup;
      group.hidden = view !== "mobile" && view !== kind;
      group.open = view !== "mobile" && !group.hidden;
      group.querySelector("summary").hidden = view !== "mobile";
    }
    trigger.setAttribute("aria-expanded", "true");
    menu.hidden = false;
    menu.scrollTop = 0;
    position();
  }

  // Delegation keeps the controls usable when a hydrated utility page replaces its header nodes.
  const triggerFor = event => event.target.closest?.("[data-service-menu-trigger]");
  document.addEventListener("pointerover", event => {
    if (event.pointerType !== "mouse" || !matchMedia("(any-hover: hover)").matches) return;
    const trigger = triggerFor(event);
    if (trigger && trigger.dataset.serviceMenuTrigger !== "mobile") {
      clearTimeout(leaveTimer);
      if (trigger !== opener) open(trigger, true);
    } else if (menu.contains(event.target)) {
      clearTimeout(leaveTimer);
    }
  });
  document.addEventListener("pointerout", event => {
    if (event.pointerType !== "mouse" || !opener || !hoverOnly) return;
    if (!opener.contains(event.target) && !menu.contains(event.target)) return;
    const next = event.relatedTarget;
    if (next instanceof Node && (opener.contains(next) || menu.contains(next))) return;
    // The panel is positioned below the bar. Allow the pointer to cross that gap.
    clearTimeout(leaveTimer);
    leaveTimer = setTimeout(() => {
      if (hoverOnly && !menu.contains(document.activeElement)) close();
    }, 300);
  });
  document.addEventListener("click", event => {
      const trigger = triggerFor(event);
      if (!trigger) return;
      event.preventDefault();
      if (opener === trigger && !hoverOnly) close();
      else {
        open(trigger);
        if (event.detail === 0) focusable(menu)[0]?.focus();
      }
    });
  document.addEventListener("keydown", event => {
      const trigger = triggerFor(event);
      if (!trigger) return;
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
  document.addEventListener("click", event => {
    if (menu.contains(event.target) && event.target.closest("[data-nav-close]")) close(true);
    else if (menu.contains(event.target) && event.target.closest("a")) close();
  });
  document.addEventListener("keydown", event => {
    if (!menu.contains(event.target)) return;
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
  document.documentElement.dataset.osmuNavReady = "true";
  // A page restored by back navigation should not inherit an open overlay.
  window.addEventListener("pagehide", () => close());
  window.addEventListener("resize", position);
  window.addEventListener("scroll", position, {passive: true});
})();
