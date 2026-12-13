(function () {
  "use strict";

  if (!/\/games\//.test(window.location.pathname)) return;

  var doc = document;
  var root = doc.documentElement;
  var FAUX = "arcade-faux-full";
  var shell = null;
  var requested = false;
  var userExited = false;

  function pickShell() {
    if (shell && doc.contains(shell)) return shell;
    shell = doc.querySelector(".shell") || doc.querySelector(".game") || doc.body;
    return shell;
  }

  function nativeOn() {
    return !!(doc.fullscreenElement || doc.webkitFullscreenElement);
  }

  function fallbackOn() {
    return root.classList.contains(FAUX);
  }

  function applyFallback() {
    if (nativeOn()) return;
    root.classList.add(FAUX);
  }

  function request() {
    if (nativeOn() || fallbackOn()) return;
    var el = pickShell();
    var fn = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
    if (!fn) {
      applyFallback();
      return;
    }
    requested = true;
    try {
      var out = fn.call(el, { navigationUI: "hide" });
      if (out && typeof out.then === "function") {
        out.then(function () {
          root.classList.remove(FAUX);
        }).catch(function () {
          applyFallback();
        });
      }
    } catch (err) {
      applyFallback();
    }
  }

  function exit() {
    if (nativeOn()) {
      var fn = doc.exitFullscreen || doc.webkitExitFullscreen || doc.msExitFullscreen;
      if (fn) {
        try { fn.call(doc); } catch (err) {  }
      }
    }
    root.classList.remove(FAUX);
  }

  function toggle() {
    if (nativeOn() || fallbackOn()) {
      userExited = true;
      exit();
    } else {
      request();
    }
  }

  function onFirstGesture(e) {
    if (requested || userExited) return;
    var t = e.target;
    if (t && t.closest && t.closest("#fullscreen-btn")) return;
    request();
  }

  doc.addEventListener("pointerdown", onFirstGesture, true);
  doc.addEventListener("touchstart", onFirstGesture, true);
  doc.addEventListener("keydown", function (e) {
    if (e.code === "KeyF" && !e.repeat) {
      var t = e.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      e.preventDefault();
      toggle();
      return;
    }
    onFirstGesture(e);
  }, true);

  doc.addEventListener("fullscreenchange", function () {
    if (nativeOn()) root.classList.remove(FAUX);
  });

  var style = doc.createElement("style");
  style.textContent =
    ":fullscreen .shell,:-webkit-full-screen .shell,:fullscreen .game,:-webkit-full-screen .game{max-width:100%!important;width:100%!important;min-height:100vh!important;height:100%!important;justify-content:center}" +
    ":fullscreen .cabinet,:-webkit-full-screen .cabinet{flex:1;display:flex;flex-direction:column}" +
    ":fullscreen canvas,:-webkit-full-screen canvas{max-height:calc(100vh - 190px);width:auto;max-width:100%;margin:auto}" +
    "html." + FAUX + ",html." + FAUX + " body{height:100%;overflow:hidden}" +
    "html." + FAUX + " .shell,html." + FAUX + " .game{height:100dvh;max-height:100dvh;overflow:auto;max-width:100%;width:100%;padding:1rem}" +
    "html." + FAUX + " .cabinet{flex:1;display:flex;flex-direction:column}" +
    "html." + FAUX + " canvas{max-height:calc(100dvh - 190px);width:auto;max-width:100%;margin:auto}";
  doc.head.appendChild(style);

  window.ArcadeFS = {
    request: request,
    exit: exit,
    toggle: toggle,
    isOn: function () { return nativeOn() || fallbackOn(); }
  };
})();
