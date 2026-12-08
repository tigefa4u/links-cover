/* links-cover theme: Vanta NET background.
   Params come from site config:
     [params.vanta]
       enabled = true
       color = "#0d6efd"            # points/lines color (default: params.accent or themeColor)
       backgroundColor = ""         # optional; defaults to the theme background
       points = 12                  # number of points per axis
       maxDistance = 22             # line draw distance
       spacing = 15                 # point grid spacing
       showLines = true
       mouseControls = true
       touchControls = true
       gyroControls = false
   Reads the theme from <html data-bs-theme> (set by theme.js). */
(function () {
  var cfg = window.linksCoverVanta || {};
  if (cfg.enabled === false) return;
  var el = document.getElementById("vanta-bg");
  if (!el || typeof VANTA === "undefined" || !VANTA.NET) return;
  var hex = function (v) {
    var n = parseInt(String(v).replace("#", ""), 16);
    return isNaN(n) ? 0x0d1117 : n;
  };
  var html = document.documentElement;
  var light = html.getAttribute("data-bs-theme") === "light";
  var bgColor = hex(cfg.backgroundColor || (light ? "#f8f9fa" : "#0d1117"));
  var accent = cfg.color || (document.documentElement.style.getPropertyValue("--lc-accent") || "#0d6efd");
  window.__linksCoverVanta = VANTA.NET({
    el: el,
    THREE: window.THREE,
    color: hex(accent),
    backgroundColor: bgColor,
    points: cfg.points || 12,
    maxDistance: cfg.maxDistance || 22,
    spacing: cfg.spacing || 15,
    showLines: cfg.showLines !== false,
    mouseControls: cfg.mouseControls !== false,
    touchControls: cfg.touchControls !== false,
    gyroControls: !!cfg.gyroControls
  });
  // keep background in sync when the theme toggles
  var observer = new MutationObserver(function () {
    var l = html.getAttribute("data-bs-theme") === "light";
    if (window.__linksCoverVanta) {
      window.__linksCoverVanta.setOptions({
        backgroundColor: hex(cfg.backgroundColor || (l ? "#f8f9fa" : "#0d1117"))
      });
    }
  });
  observer.observe(html, { attributes: true, attributeFilter: ["data-bs-theme"] });
})();
