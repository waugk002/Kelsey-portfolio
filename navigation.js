(function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".menu-toggle");
  var navigation = document.getElementById("site-navigation");

  if (!header || !toggle || !navigation) return;

  function closeMenu(returnFocus) {
    header.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation menu");
    if (returnFocus) toggle.focus();
  }

  toggle.addEventListener("click", function () {
    var isOpen = toggle.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeMenu(false);
      return;
    }
    header.classList.add("nav-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close navigation menu");
  });

  navigation.addEventListener("click", function (event) {
    if (event.target.closest("a")) closeMenu(true);
  });

  header.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      event.preventDefault();
      closeMenu(true);
    }
  });

  window.addEventListener("resize", function () {
    if (window.matchMedia("(min-width: 821px)").matches) closeMenu(false);
  });
}());
