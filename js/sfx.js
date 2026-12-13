/* SFX - sintetizador WebAudio pequeño (sin archivos externos) */
(function () {
  'use strict';
  var Ctx = window.AudioContext || window.webkitAudioContext;
  var ctx = null;
  var master = null;
  var enabled = false;
  var KEY = 'sala:sound';

  function loadPref() {
    try {
      var v = localStorage.getItem(KEY);
      if (v === 'on') enabled = true;
      if (v === 'off') enabled = false;
    } catch (e) {}
  }
  loadPref();

  function ensure() {
    if (!Ctx) return null;
    if (!ctx) {
      ctx = new Ctx();
      master = ctx.createGain();
      master.gain.value = 0.55;
      master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  function now() { return ctx ? ctx.currentTime : 0; }

  function beep(opts) {
    if (!enabled) return;
    if (!ensure()) return;
    var o = opts || {};
    var t0 = now() + (o.delay || 0);
    var dur = o.dur || 0.12;
    var freq = o.freq || 440;
    var type = o.type || 'square';
    var vol = (o.vol != null ? o.vol : 0.12);
    var sweep = o.sweep || 0;
    var attack = o.attack || 0.005;
    var release = o.release || 0.06;

    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (sweep) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq + sweep), t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(master);
    osc.start(t0);
    osc.stop(t0 + dur + release);
  }

  function noise(opts) {
    if (!enabled) return;
    if (!ensure()) return;
    var o = opts || {};
    var t0 = now() + (o.delay || 0);
    var dur = o.dur || 0.15;
    var vol = (o.vol != null ? o.vol : 0.12);
    var bufferSize = Math.floor(ctx.sampleRate * dur);
    var buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    var src = ctx.createBufferSource();
    src.buffer = buffer;
    var gain = ctx.createGain();
    var filter = ctx.createBiquadFilter();
    filter.type = o.filter || 'highpass';
    filter.frequency.value = o.filterFreq || 1200;
    gain.gain.setValueAtTime(vol, t0);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    src.start(t0);
    src.stop(t0 + dur + 0.02);
  }

  var api = {
    get enabled() { return enabled; },
    setEnabled: function (v) {
      enabled = !!v;
      try { localStorage.setItem(KEY, enabled ? 'on' : 'off'); } catch (e) {}
      if (enabled) ensure();
      return enabled;
    },
    toggle: function () { return api.setEnabled(!enabled); },
    initAudio: function () { ensure(); },
    // UI
    hover: function () { beep({ freq: 520, dur: 0.045, type: 'square', vol: 0.035, sweep: 60 }); },
    click: function () { beep({ freq: 320, dur: 0.07, type: 'square', vol: 0.06, sweep: -80 }); },
    select: function () { beep({ freq: 660, dur: 0.07, type: 'square', vol: 0.05 }); beep({ freq: 990, dur: 0.09, type: 'square', vol: 0.045, delay: 0.05 }); },
    confirm: function () { beep({ freq: 440, dur: 0.08, type: 'square', vol: 0.06 }); beep({ freq: 660, dur: 0.08, type: 'square', vol: 0.06, delay: 0.07 }); beep({ freq: 880, dur: 0.14, type: 'square', vol: 0.06, delay: 0.14 }); },
    back: function () { beep({ freq: 280, dur: 0.09, type: 'square', vol: 0.05, sweep: -100 }); },
    // gameplay
    shoot: function () { beep({ freq: 880, dur: 0.08, type: 'square', vol: 0.05, sweep: -500 }); noise({ dur: 0.04, vol: 0.04, filterFreq: 2000 }); },
    explosion: function () { noise({ dur: 0.28, vol: 0.18, filter: 'lowpass', filterFreq: 900 }); beep({ freq: 120, dur: 0.2, type: 'sawtooth', vol: 0.08, sweep: -70 }); },
    hit: function () { noise({ dur: 0.12, vol: 0.12, filter: 'lowpass', filterFreq: 700 }); beep({ freq: 160, dur: 0.1, type: 'square', vol: 0.06, sweep: -80 }); },
    pickup: function () { beep({ freq: 660, dur: 0.07, type: 'square', vol: 0.05 }); beep({ freq: 990, dur: 0.1, type: 'square', vol: 0.05, delay: 0.06 }); },
    jump: function () { beep({ freq: 280, dur: 0.12, type: 'square', vol: 0.055, sweep: 420 }); },
    power: function () { beep({ freq: 330, dur: 0.08, type: 'square', vol: 0.05 }); beep({ freq: 440, dur: 0.08, type: 'square', vol: 0.05, delay: 0.06 }); beep({ freq: 660, dur: 0.08, type: 'square', vol: 0.05, delay: 0.12 }); beep({ freq: 880, dur: 0.16, type: 'square', vol: 0.05, delay: 0.18 }); },
    lose: function () { beep({ freq: 280, dur: 0.16, type: 'sawtooth', vol: 0.06, sweep: -60 }); beep({ freq: 180, dur: 0.2, type: 'sawtooth', vol: 0.06, delay: 0.12, sweep: -60 }); beep({ freq: 100, dur: 0.35, type: 'sawtooth', vol: 0.07, delay: 0.26, sweep: -40 }); },
    point: function () { beep({ freq: 760, dur: 0.06, type: 'square', vol: 0.04, sweep: 220 }); },
    blip: function () { beep({ freq: 520, dur: 0.05, type: 'square', vol: 0.04 }); },
    start: function () { beep({ freq: 440, dur: 0.07, type: 'square', vol: 0.05 }); beep({ freq: 660, dur: 0.07, type: 'square', vol: 0.05, delay: 0.07 }); beep({ freq: 880, dur: 0.12, type: 'square', vol: 0.06, delay: 0.14 }); }
  };

  window.SFX = api;
})();

