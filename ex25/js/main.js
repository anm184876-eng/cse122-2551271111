const menuToggle = document.querySelector("#menu-toggle");
const drawer = document.querySelector("#mobile-drawer");
const backdrop = document.querySelector("#drawer-backdrop");
const closeButton = document.querySelector("#drawer-close");

function setDrawerOpen(isOpen) {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Đóng menu" : "Mở menu");
  drawer.hidden = !isOpen;
  backdrop.hidden = !isOpen;
  document.body.classList.toggle("drawer-open", isOpen);

  if (isOpen) {
    requestAnimationFrame(() => {
      drawer.classList.add("is-open");
      backdrop.classList.add("is-open");
    });
    closeButton.focus();
  } else {
    drawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    menuToggle.focus();
  }
}

menuToggle.addEventListener("click", () => {
  setDrawerOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

closeButton.addEventListener("click", () => setDrawerOpen(false));
backdrop.addEventListener("click", () => setDrawerOpen(false));

drawer.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setDrawerOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setDrawerOpen(false);
  }
});
