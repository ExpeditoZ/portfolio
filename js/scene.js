/*
 * Céu do sertão: gera as estrelas e os vaga-lumes uma vez, ao carregar.
 * Usa um gerador pseudoaleatório com semente fixa, então o céu é sempre o mesmo.
 */
(function () {
  "use strict";
  var seed = 1987;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  // Estrelas: sombras de um ponto de 1px, posicionadas em vw/vh (só na parte do céu)
  function starField(count, size, colors, maxY) {
    var out = [];
    for (var i = 0; i < count; i++) {
      var x = (rand() * 100).toFixed(2);
      var y = (Math.pow(rand(), 1.4) * maxY).toFixed(2); // mais estrelas no alto
      var c = colors[Math.floor(rand() * colors.length)];
      out.push(x + "vw " + y + "vh 0 " + size + " " + c);
    }
    return out.join(",");
  }

  function paint() {
    var far = document.getElementById("stars-far");
    var near = document.getElementById("stars-near");
    var tw = document.getElementById("stars-twinkle");
    if (!far) return;
    var small = window.innerWidth < 768;
    far.style.boxShadow = starField(small ? 120 : 260, "0px", ["#ffffff", "#cfd9ff", "#fff3d6"], 60);
    near.style.boxShadow = starField(small ? 30 : 60, "0.6px", ["#ffffff", "#ffe9b0"], 55);
    tw.style.boxShadow = starField(small ? 14 : 26, "1px", ["#ffffff", "#dfe6ff"], 50);

    var ff = document.getElementById("fireflies");
    var html = "";
    for (var i = 0; i < (small ? 6 : 12); i++) {
      html += '<span style="left:' + (rand() * 96 + 2).toFixed(1) + "%;bottom:" + (rand() * 70 + 6).toFixed(1) +
        "%;--d:" + (7 + rand() * 7).toFixed(1) + "s;--delay:" + (rand() * 8).toFixed(1) +
        "s;--dx:" + Math.round(rand() * 80 - 40) + "px;--dy:" + Math.round(-20 - rand() * 50) + 'px"></span>';
    }
    ff.innerHTML = html;
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", paint);
  else paint();
})();
