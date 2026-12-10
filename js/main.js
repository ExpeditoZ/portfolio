/* Inicialização: tela de boot, janela inicial e versão simples. */
(function () {
  "use strict";
  var OS = window.OS;
  var D = window.PORTFOLIO;
  var CFG = window.SITE_CONFIG;
  var esc = OS.escape;
  var tr = function (v) { return OS.tr(v); };
  var t = function (k) { return OS.t(k); };

  /* ---------- versão simples: todo o conteúdo numa página corrida ---------- */
  function renderSimple() {
    var p = D.profile;
    var html =
      "<h1>" + esc(p.name) + "</h1>" +
      "<p><b>" + esc(tr(p.role)) + "</b> · " + esc(tr(p.location)) + " · " + esc(tr(p.workMode)) + "</p>" +
      "<p>" + tr(p.summary) + "</p>" +
      '<p><a href="mailto:' + esc(p.email) + '">' + esc(p.email) + '</a> · <a href="' + esc(p.linkedin) + '">LinkedIn</a> · <a href="' + esc(p.github) + '">GitHub</a> · <a href="' + esc(D.resume.file) + '">' + esc(t("apps.resume")) + "</a></p>" +
      "<h2>" + esc(t("apps.experience")) + "</h2>" +
      D.experience.map(function (j) {
        return "<h3>" + esc(tr(j.role)) + " — " + esc(j.company) + "</h3><p class=\"muted\">" + esc(tr(j.period)) + " · " + esc(tr(j.place)) + "</p><ul>" +
          tr(j.bullets).map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>";
      }).join("") +
      "<h2>" + esc(t("apps.projects")) + "</h2>" +
      D.projects.map(function (pr) {
        var links = (pr.links || []).map(function (l) { return '<a href="' + esc(l.url) + '">' + esc(tr(l.label)) + "</a>"; }).join(" · ");
        return "<h3>" + esc(tr(pr.title)) + (pr.badge ? " (" + esc(tr(pr.badge)) + ")" : "") + "</h3><p>" + esc(tr(pr.summary)) + "</p><ul>" +
          tr(pr.highlights).map(function (h) { return "<li>" + h + "</li>"; }).join("") + "</ul>" +
          "<p class=\"muted\">" + esc(pr.tech.map(tr).join(" · ")) + "</p>" + (links ? "<p>" + links + "</p>" : "");
      }).join("") +
      "<h2>" + esc(t("apps.skills")) + "</h2>" +
      "<ul>" + D.skills.map(function (g) { return "<li><b>" + esc(tr(g.group)) + ":</b> " + esc(g.items.map(tr).join(", ")) + "</li>"; }).join("") + "</ul>" +
      "<h2>" + esc(t("about.education")) + "</h2><ul>" +
      p.education.map(function (e) { return "<li><b>" + esc(tr(e.course)) + "</b> — " + esc(e.school) + " · " + esc(tr(e.period)) + "</li>"; }).join("") +
      p.courses.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") +
      "<li>" + esc(tr(p.languages)) + "</li></ul>";
    document.getElementById("simple-content").innerHTML = html;
    document.title = t("simple.title") + " — " + p.name;
  }

  function openSimple() {
    OS.toggleStart(false);
    renderSimple();
    document.getElementById("simple-view").hidden = false;
    document.body.classList.add("simple-open");
    document.getElementById("close-simple").focus();
  }
  function closeSimple() {
    document.getElementById("simple-view").hidden = true;
    document.body.classList.remove("simple-open");
    setTitle();
  }
  function setTitle() {
    document.title = D.profile.name + " — " + tr(D.profile.role);
  }

  OS.onLangChange = function () {
    setTitle();
    if (!document.getElementById("simple-view").hidden) renderSimple();
  };

  document.getElementById("open-simple").addEventListener("click", openSimple);
  document.getElementById("close-simple").addEventListener("click", closeSimple);

  /* ---------- tela de boot (uma vez por sessão) ---------- */
  function boot(done) {
    var seen = false;
    try { seen = sessionStorage.getItem("booted") === "1"; } catch (e) {}
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!CFG.SHOW_BOOT || seen || reduce || location.hash) { done(); return; }
    var el = document.getElementById("boot");
    document.getElementById("boot-text").textContent = t("booting");
    document.getElementById("boot-skip").textContent = t("bootSkip");
    el.hidden = false;
    var finished = false;
    var finish = function () {
      if (finished) return;
      finished = true;
      try { sessionStorage.setItem("booted", "1"); } catch (e) {}
      el.classList.add("fade");
      setTimeout(function () { el.hidden = true; }, 350);
      done();
    };
    el.addEventListener("click", finish);
    document.addEventListener("keydown", finish, { once: true });
    setTimeout(finish, 1500);
  }

  OS.start();
  setTitle();
  var initialHash = location.hash;
  boot(function () {
    // abre "Sobre mim" e, se o link tiver #algo, a janela pedida por cima
    if (!OS.isMobile() || !initialHash) OS.open("sobre");
    if (initialHash) {
      history.replaceState(null, "", initialHash);
      OS.fromHash();
    }
  });
})();
