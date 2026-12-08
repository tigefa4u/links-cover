/* links-cover theme: default dark, toggle persists to localStorage. */
(function () {
  var stored = null;
  try { stored = localStorage.getItem("theme"); } catch (e) {}
  var theme = stored === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-bs-theme", theme);
  var toggle = document.getElementById("themeToggle");
  if (toggle) {
    var btnIcon = document.getElementById("themeToggleIcon");
    var updateIcon = function () {
      if (btnIcon) {
        btnIcon.className = "bi " + (theme === "dark" ? "bi-moon-stars" : "bi-sun");
      }
    };
    toggle.addEventListener("click", function () {
      theme = theme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-bs-theme", theme);
      try { localStorage.setItem("theme", theme); } catch (e) {}
      updateIcon();
    });
    updateIcon();
  }
})();
