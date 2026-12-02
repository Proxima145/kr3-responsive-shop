const menuButton = document.querySelector(".site-header__menu");
const siteNav = document.querySelector("#site-nav");
const mobileMenu = matchMedia("(width < 48rem)");

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  siteNav.hidden = mobileMenu.matches && !open;
}

function syncMenu() {
  const restoreFocus = mobileMenu.matches && siteNav.contains(document.activeElement);
  menuButton.hidden = !mobileMenu.matches;
  setMenu(false);
  if (restoreFocus) menuButton.focus();
}

if (menuButton && siteNav) {
  syncMenu();
  mobileMenu.addEventListener("change", syncMenu);
  menuButton.addEventListener("click", () => {
    setMenu(menuButton.getAttribute("aria-expanded") !== "true");
  });
  document.querySelector(".site-header").addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menuButton.focus();
    }
  });
}

const deliveryDialog = document.querySelector("#delivery");
if (deliveryDialog) {
  let opener;
  document.querySelectorAll("[data-dialog-open]").forEach((button) => {
    button.addEventListener("click", () => {
      opener = button;
      deliveryDialog.showModal();
      deliveryDialog.querySelector(".icon-button").focus();
    });
  });
  deliveryDialog.addEventListener("close", () => opener?.focus());
}

document.querySelectorAll(".order-dialog").forEach((formPanel) => {
  formPanel.addEventListener("close", () => formPanel.nextElementSibling?.focus());
});
