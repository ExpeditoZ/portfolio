/*
 * Sons retrô gerados pelo próprio navegador (Web Audio), sem arquivos.
 * Começam DESLIGADOS; o visitante liga pelo alto-falante na barra de tarefas.
 */
(function () {
  "use strict";
  var ctx = null;

  var SFX = {
    enabled: false,

    init: function () {
      try { this.enabled = localStorage.getItem("sound") === "on"; } catch (e) {}
    },

    set: function (on) {
      this.enabled = on;
      try { localStorage.setItem("sound", on ? "on" : "off"); } catch (e) {}
      if (on) this.play("on");
    },

    // cada som é uma lista de notas: [frequência inicial, frequência final, duração em s, onda, atraso]
    sounds: {
      click: [[880, 880, 0.025, "square", 0]],
      open: [[520, 780, 0.06, "square", 0], [780, 1040, 0.06, "square", 0.06]],
      close: [[700, 360, 0.09, "square", 0]],
      min: [[480, 260, 0.07, "triangle", 0]],
      on: [[660, 660, 0.05, "square", 0], [990, 990, 0.08, "square", 0.07]],
      sent: [[523, 523, 0.07, "triangle", 0], [659, 659, 0.07, "triangle", 0.08], [784, 784, 0.12, "triangle", 0.16]]
    },

    play: function (name) {
      if (!this.enabled) return;
      var notes = this.sounds[name];
      if (!notes) return;
      try {
        if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
        if (ctx.state === "suspended") ctx.resume();
        var now = ctx.currentTime;
        notes.forEach(function (n) {
          var osc = ctx.createOscillator();
          var gain = ctx.createGain();
          var t0 = now + n[4];
          osc.type = n[3];
          osc.frequency.setValueAtTime(n[0], t0);
          osc.frequency.exponentialRampToValueAtTime(n[1], t0 + n[2]);
          gain.gain.setValueAtTime(0.0001, t0);
          gain.gain.exponentialRampToValueAtTime(0.045, t0 + 0.005);
          gain.gain.exponentialRampToValueAtTime(0.0001, t0 + n[2]);
          osc.connect(gain).connect(ctx.destination);
          osc.start(t0);
          osc.stop(t0 + n[2] + 0.02);
        });
      } catch (e) { /* sem áudio: segue em silêncio */ }
    }
  };

  SFX.init();
  window.SFX = SFX;
})();
