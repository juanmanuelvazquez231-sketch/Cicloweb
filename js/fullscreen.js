(function () {
  "use strict";
  if (!/\/games\//.test(window.location.pathname)) return;

  var doc = document;
  var root = doc.documentElement;
  var FAUX = "arcade-faux-full";
  var startSelector = "#btn, #btnOv, #start-btn, #btnInicio, [data-start]";

  function nativeOn() {
    return !!(doc.fullscreenElement || doc.webkitFullscreenElement);
  }

  function target() {
    return doc.querySelector(".shell") || doc.body;
  }

  function fauxOn() {
    return root.classList.contains(FAUX);
  }

  function applyFaux() {
    root.classList.add(FAUX);
  }

  function request() {
    if (nativeOn()) return;
    var el = target();
    var fn = el.requestFullscreen || el.webkitRequestFullscreen;
    if (!fn) {
      applyFaux();
      return;
    }
    try {
      var result = fn.call(el, { navigationUI: "hide" });
      if (result && typeof result.catch === "function") {
        result.catch(function () { applyFaux(); });
      }
    } catch (err) {
      applyFaux();
    }
  }

  function exit() {
    if (nativeOn()) {
      var fn = doc.exitFullscreen || doc.webkitExitFullscreen;
      if (fn) {
        try { fn.call(doc); } catch (err) {  }
      }
    }
    root.classList.remove(FAUX);
  }

  function toggle() {
    if (nativeOn() || fauxOn()) exit();
    else request();
  }

  doc.addEventListener("fullscreenchange", function () {
    if (nativeOn()) root.classList.remove(FAUX);
  });

  doc.addEventListener("click", function (e) {
    var el = e.target;
    if (!el || !el.closest) return;
    var btn = el.closest(startSelector);
    if (!btn || btn.disabled) return;
    request();
  }, true);

  var style = doc.createElement("style");
  style.textContent =
    "html." + FAUX + ",html." + FAUX + " body{height:100%;overflow:hidden}" +
    "html." + FAUX + " .shell,html." + FAUX + " .game{height:100dvh;max-height:100dvh;overflow:auto}";
  doc.head.appendChild(style);

  window.ArcadeFullscreen = {
    request: request,
    exit: exit,
    toggle: toggle,
    isOn: function () { return nativeOn() || fauxOn(); }
  };
})();
