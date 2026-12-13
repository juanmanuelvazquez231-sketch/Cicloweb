(function () {
  "use strict";

  var muteBtn = document.getElementById("mute");
  var fsBtn = document.getElementById("fullscreen-btn");
  var shell = document.querySelector(".shell");

  function syncMute() {
    if (!muteBtn) return;
    var on = !!(window.SFX && window.SFX.enabled);
    muteBtn.textContent = on ? "SON" : "OFF";
    muteBtn.setAttribute("aria-pressed", on ? "true" : "false");
    muteBtn.setAttribute("aria-label", on ? "Silenciar sonido" : "Activar sonido");
  }

  if (muteBtn) {
    syncMute();
    muteBtn.addEventListener("click", function () {
      if (!window.SFX) return;
      window.SFX.initAudio();
      window.SFX.toggle();
      syncMute();
      if (window.SFX.enabled) window.SFX.click();
      muteBtn.blur();
    });
  }

  function toggleFullscreen() {
    if (!shell) return;
    var d = document;
    var active = d.fullscreenElement || d.webkitFullscreenElement;
    if (!active) {
      var request = shell.requestFullscreen || shell.webkitRequestFullscreen;
      if (request) {
        try { request.call(shell); } catch (err) { /* ignore */ }
      }
    } else {
      var exit = d.exitFullscreen || d.webkitExitFullscreen;
      if (exit) {
        try { exit.call(d); } catch (err) { /* ignore */ }
      }
    }
    if (window.SFX) window.SFX.click();
  }

  if (fsBtn) fsBtn.addEventListener("click", toggleFullscreen);
  document.addEventListener("keydown", function (e) {
    if (e.code !== "KeyF" || e.repeat) return;
    var t = document.activeElement;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
    toggleFullscreen();
  });

  if (window.SFX) {
    var enableAudio = function () {
      if (window.SFX) window.SFX.initAudio();
      document.removeEventListener("pointerdown", enableAudio);
      document.removeEventListener("keydown", enableAudio);
    };
    document.addEventListener("pointerdown", enableAudio);
    document.addEventListener("keydown", enableAudio);
  }

  function bindHold(el, onDown, onUp) {
    if (!el) return;
    var active = false;
    function down(e) {
      e.preventDefault();
      active = true;
      el.classList.add("is-down");
      onDown();
    }
    function up() {
      if (!active) return;
      active = false;
      el.classList.remove("is-down");
      if (onUp) onUp();
    }
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("pointerleave", up);
    el.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  }

  function bump(el) {
    if (!el) return;
    el.classList.remove("is-bump");
    void el.offsetWidth;
    el.classList.add("is-bump");
  }

  window.Arcade = {
    syncMute: syncMute,
    toggleFullscreen: toggleFullscreen,
    bindHold: bindHold,
    bump: bump,
    coarse: window.matchMedia("(pointer: coarse)").matches
  };
})();
