// Lumière Laser Skin Clinic — demo site helpers.
// The Menu dropdown itself is pure HTML/CSS (<details>); this only closes it
// after a link is tapped or when the visitor clicks elsewhere on the page.
document.addEventListener("click", function (event) {
  document.querySelectorAll("details.menu[open]").forEach(function (menu) {
    if (!menu.contains(event.target) || event.target.closest(".menu-list a")) {
      menu.removeAttribute("open");
    }
  });
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    document.querySelectorAll("details.menu[open]").forEach(function (menu) {
      menu.removeAttribute("open");
    });
  }
});
var yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
