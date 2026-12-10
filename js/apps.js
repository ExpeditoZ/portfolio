/*
 * Os "programas" do desktop: cada um desenha o conteúdo da sua janela.
 * IDs viram links: #sobre, #experiencia, #habilidades, #projetos/busca-pdf, #curriculo, #contato
 */
(function () {
  "use strict";
  var OS = window.OS;
  var D = window.PORTFOLIO;
  var CFG = window.SITE_CONFIG;
  var esc = function (s) { return OS.escape(s); };
  var tr = function (v) { return OS.tr(v); };
  var t = function (k) { return OS.t(k); };

  function tagList(items, cls) {
    return '<div class="tags">' + items.map(function (x) {
      return '<span class="tag' + (cls ? " " + cls : "") + '">' + esc(tr(x)) + "</span>";
    }).join("") + "</div>";
  }
  function extLink(url, label) {
    return '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + " ↗</a>";
  }

  /* ---------------- Sobre mim ---------------- */
  OS.register("sobre", {
    title: function () { return t("apps.about"); },
    icon: "assets/icons/about.svg",
    width: 450,
    position: function () { return { left: 110, top: 14 }; },
    render: function (body) {
      var p = D.profile;
      body.innerHTML =
        '<div class="about-head">' +
          '<img class="avatar" src="assets/avatar.jpg" alt="' + esc(p.name) + '" width="80" height="80">' +
          "<div><h3>" + esc(p.shortName) + '</h3><div class="role">' + esc(tr(p.role)) + '</div><div class="muted small">' + esc(tr(p.location)) + "</div></div>" +
        "</div>" +
        '<p class="about-text">' + tr(p.summary) + "</p>" +
        tagList(tr(p.tags)) +
        '<div class="btn-row">' +
          '<button type="button" class="btn btn-primary" data-go="projetos">🗂 ' + esc(t("about.seeProjects")) + "</button>" +
          '<button type="button" class="btn" data-go="curriculo">📄 ' + esc(t("about.downloadCv")) + "</button>" +
          '<button type="button" class="btn" data-go="contato">✉ ' + esc(t("about.contact")) + "</button>" +
        "</div>" +
        '<details class="acc" open><summary>' + esc(t("about.personal")) + "</summary>" +
          '<dl class="kv">' +
            "<dt>" + esc(t("about.location")) + "</dt><dd>" + esc(tr(p.location)) + "</dd>" +
            "<dt>" + esc(t("about.workMode")) + "</dt><dd>" + esc(tr(p.workMode)) + "</dd>" +
            "<dt>" + esc(t("about.email")) + '</dt><dd><a href="mailto:' + esc(p.email) + '">' + esc(p.email) + "</a></dd>" +
            "<dt>LinkedIn</dt><dd>" + extLink(p.linkedin, p.linkedinLabel) + "</dd>" +
            "<dt>GitHub</dt><dd>" + extLink(p.github, p.githubLabel) + "</dd>" +
          "</dl>" +
        "</details>" +
        '<details class="acc" open><summary>' + esc(t("about.education")) + "</summary>" +
          '<dl class="kv">' +
            "<dt>" + esc(t("about.education1")) + "</dt><dd><ul>" +
              p.education.map(function (e) {
                return "<li><b>" + esc(tr(e.course)) + "</b><br>" + esc(e.school) + ' <span class="muted">· ' + esc(tr(e.period)) + "</span></li>";
              }).join("") +
            "</ul></dd>" +
            "<dt>" + esc(t("about.courses")) + "</dt><dd><ul>" +
              p.courses.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") +
            "</ul></dd>" +
            "<dt>" + esc(t("about.languages")) + "</dt><dd>" + esc(tr(p.languages)) + "</dd>" +
          "</dl>" +
        "</details>";
      body.querySelectorAll("[data-go]").forEach(function (b) {
        b.addEventListener("click", function () { OS.open(b.dataset.go); });
      });
    }
  });

  /* ---------------- Experiência ---------------- */
  OS.register("experiencia", {
    title: function () { return t("apps.experience"); },
    icon: "assets/icons/experience.svg",
    width: 490,
    position: function (w, h) { return { left: 150, top: 46 }; },
    render: function (body) {
      body.innerHTML =
        '<p class="muted small" style="margin-top:0">' + esc(t("experience.intro")) + "</p>" +
        '<div class="timeline">' +
          D.experience.map(function (j) {
            return '<article class="job' + (j.current ? " current" : "") + '">' +
              "<h4>" + esc(tr(j.role)) + "</h4>" +
              '<div class="company">' + esc(j.company) + "</div>" +
              '<div class="when">' + esc(tr(j.period)) + " · " + esc(tr(j.place)) +
                (j.current ? ' · <span class="badge ok">' + esc(t("experience.current")) + "</span>" : "") + "</div>" +
              '<ul class="bullets">' + tr(j.bullets).map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>" +
              tagList(j.tech) +
            "</article>";
          }).join("") +
        "</div>";
    }
  });

  /* ---------------- Habilidades ---------------- */
  OS.register("habilidades", {
    title: function () { return t("apps.skills"); },
    icon: "assets/icons/skills.svg",
    width: 460,
    position: function (w) { return { left: w - 460 - 28, top: 20 }; },
    render: function (body) {
      body.innerHTML =
        '<p class="muted small" style="margin-top:0">' + esc(t("skills.intro")) + "</p>" +
        D.skills.map(function (g) {
          return '<div class="skill-group"><h4>' + esc(tr(g.group)) + "</h4>" + tagList(g.items, g.muted ? "muted-tag" : "") + "</div>";
        }).join("");
    }
  });

  /* ---------------- Projetos ---------------- */
  function projectTitle(p) { return tr(p.title); }

  OS.register("projetos", {
    title: function () { return t("apps.projects"); },
    icon: "assets/icons/projects.svg",
    width: 480,
    position: function (w) { return { left: Math.min(590, w - 480 - 20), top: 26 }; },
    subHash: function (win) { return win.state ? "/" + win.state : ""; },
    render: function (body, win) {
      var proj = win.state && D.projects.filter(function (p) { return p.id === win.state; })[0];
      if (win.state && !proj) win.state = null;
      body.scrollTop = 0;
      if (!proj) {
        body.innerHTML =
          '<p class="muted small" style="margin-top:0">' + esc(t("projects.intro")) + "</p>" +
          D.projectFolders.map(function (f) {
            var items = D.projects.filter(function (p) { return p.folder === f.id; });
            return '<div class="folder-title"><img src="assets/icons/folder.svg" alt="">' + esc(tr(f.label)) + "</div>" +
              items.map(function (p) {
                return '<button type="button" class="project-card" data-id="' + esc(p.id) + '">' +
                  "<strong>" + esc(projectTitle(p)) + "</strong>" +
                  '<span class="desc">' + esc(tr(p.summary)) + "</span>" +
                  '<span class="meta"><span>' + esc(tr(p.period)) + "</span>" +
                    (p.badge ? '<span class="badge ' + esc(p.badgeKind || "") + '">' + esc(tr(p.badge)) + "</span>" : "") +
                  "</span>" +
                "</button>";
              }).join("");
          }).join("");
        body.querySelectorAll(".project-card").forEach(function (b) {
          b.addEventListener("click", function () { win.state = b.dataset.id; OS.render("projetos"); OS.updateHash(); });
        });
        return;
      }
      var folder = D.projectFolders.filter(function (f) { return f.id === proj.folder; })[0];
      var links = (proj.links || []).map(function (l) { return "<li>" + extLink(l.url, tr(l.label)) + "</li>"; }).join("");
      body.innerHTML =
        '<div class="crumbs">' +
          '<button type="button" class="btn" data-back>← ' + esc(t("projects.back")) + "</button>" +
          '<span class="path">' + esc(t("projects.root")) + " › " + esc(tr(folder.label)) + " › " + esc(projectTitle(proj)) + "</span>" +
        "</div>" +
        '<div class="detail-title"><h3>' + esc(projectTitle(proj)) + "</h3>" +
          (proj.badge ? '<span class="badge ' + esc(proj.badgeKind || "") + '">' + esc(tr(proj.badge)) + "</span>" : "") + "</div>" +
        '<div class="muted small">' + esc(tr(proj.period)) + "</div>" +
        '<p class="lead">' + esc(tr(proj.summary)) + "</p>" +
        "<h3>" + esc(t("projects.highlights")) + "</h3>" +
        '<ul class="bullets">' + tr(proj.highlights).map(function (h) { return "<li>" + h + "</li>"; }).join("") + "</ul>" +
        "<h3>" + esc(t("projects.tech")) + "</h3>" + tagList(proj.tech) +
        (proj.aiNote ? '<div class="note">' + esc(t("projects.aiNote")) + "</div>" : "") +
        "<h3>" + esc(t("projects.links")) + "</h3>" +
        (links ? '<ul class="bullets">' + links + "</ul>" : "") +
        (proj.linkNote ? '<p class="muted small">' + esc(tr(proj.linkNote)) + "</p>" : (links ? "" : '<p class="muted small">' + esc(t("projects.noLinks")) + "</p>"));
      body.querySelector("[data-back]").addEventListener("click", function () {
        win.state = null; OS.render("projetos"); OS.updateHash();
      });
    }
  });

  /* ---------------- Currículo.pdf ---------------- */
  OS.register("curriculo", {
    title: function () { return t("apps.resume"); },
    icon: "assets/icons/resume.svg",
    width: 400,
    position: function (w, h) { return { left: Math.max(120, w - 400 - 60), top: Math.max(20, h - 300) }; },
    render: function (body) {
      var r = D.resume;
      body.innerHTML =
        '<div class="file-card"><img src="assets/icons/resume.svg" alt="">' +
          "<div>" +
            '<p class="file-name">' + esc(r.fileName) + "</p>" +
            '<p class="small" style="margin:4px 0">' + esc(t("resume.desc")) + "</p>" +
            '<p class="muted small" style="margin:0">PDF · ' + esc(r.size) + " · " + r.pages + " " + esc(t("resume.pages")) + "</p>" +
          "</div>" +
        "</div>" +
        '<dl class="kv" style="padding-left:0"><dt>' + esc(t("resume.fileLang")) + "</dt><dd>" + esc(tr(r.language)) + "</dd></dl>" +
        '<div class="btn-row">' +
          '<a class="btn btn-primary" href="' + esc(r.file) + '" download="' + esc(r.fileName) + '">⬇ ' + esc(t("resume.download")) + "</a>" +
          '<a class="btn" href="' + esc(r.file) + '" target="_blank" rel="noopener">' + esc(t("resume.open")) + "</a>" +
        "</div>";
    }
  });

  /* ---------------- Contato ---------------- */
  function cooldownLeft() {
    var last = 0;
    try { last = Number(localStorage.getItem("contactSentAt")) || 0; } catch (e) {}
    var left = Math.ceil((last + CFG.COOLDOWN_SECONDS * 1000 - Date.now()) / 1000);
    return left > 0 ? left : 0;
  }

  OS.register("contato", {
    title: function () { return t("apps.contact"); },
    icon: "assets/icons/contact.svg",
    width: 440,
    position: function (w, h) { return { left: Math.round(w / 2 - 220), top: 30 }; },
    onClose: function (win) { clearInterval(win.timer); },
    render: function (body, win) {
      var p = D.profile;
      var useScript = !!CFG.CONTACT_ENDPOINT;
      // preserva o que já foi digitado ao trocar o idioma
      var old = body.querySelector("form");
      if (old) { var oe = old.elements; win.draft = { name: oe.name.value, email: oe.email.value, subject: oe.subject.value, message: oe.message.value }; }
      var d = win.draft || { name: "", email: "", subject: "", message: "" };

      body.innerHTML =
        '<p class="muted small" style="margin-top:0">' + esc(t("contact.intro")) + "</p>" +
        "<h3>" + esc(t("contact.direct")) + "</h3>" +
        '<dl class="channel">' +
          "<dt>" + esc(t("contact.email")) + '</dt><dd><a href="mailto:' + esc(p.email) + '">' + esc(p.email) + '</a><button type="button" class="btn" data-copy>' + esc(t("contact.copy")) + "</button></dd>" +
          "<dt>LinkedIn</dt><dd>" + extLink(p.linkedin, p.linkedinLabel) + "</dd>" +
          "<dt>GitHub</dt><dd>" + extLink(p.github, p.githubLabel) + "</dd>" +
        "</dl>" +
        '<p class="copy-msg" aria-live="polite"></p>' +
        "<h3>" + esc(t("contact.send")) + "</h3>" +
        '<p class="muted small" style="margin:0">' + esc(t("contact.required")) + "</p>" +
        '<form class="contact-form" novalidate>' +
          '<div class="field"><label for="cf-name">' + esc(t("contact.name")) + '</label><input id="cf-name" name="name" autocomplete="name" maxlength="120" required></div>' +
          '<div class="field"><label for="cf-email">' + esc(t("contact.email")) + '</label><input id="cf-email" name="email" type="email" autocomplete="email" maxlength="160" required></div>' +
          '<div class="field"><label for="cf-subject">' + esc(t("contact.subject")) + '</label><input id="cf-subject" name="subject" maxlength="160"></div>' +
          '<div class="field"><label for="cf-message">' + esc(t("contact.message")) + '</label><textarea id="cf-message" name="message" maxlength="' + CFG.MAX_MESSAGE + '" required></textarea>' +
            '<div class="counter"><span data-count>0</span> ' + esc(t("contact.of")) + " " + CFG.MAX_MESSAGE + " " + esc(t("contact.chars")) + "</div></div>" +
          '<div class="hp" aria-hidden="true"><label for="cf-site">Site</label><input id="cf-site" name="website" tabindex="-1" autocomplete="off"></div>' +
          '<div class="note">' + esc(t(useScript ? "contact.privacy" : "contact.privacyMailto")) + "</div>" +
          '<div><button type="submit" class="btn btn-primary">✉ ' + esc(t("contact.submit")) + "</button></div>" +
          '<div class="form-status" data-status hidden></div>' +
        "</form>";

      var form = body.querySelector("form");
      var f = form.elements;
      var status = body.querySelector("[data-status]");
      var count = body.querySelector("[data-count]");
      var submit = form.querySelector('button[type="submit"]');
      f.name.value = d.name; f.email.value = d.email; f.subject.value = d.subject; f.message.value = d.message;
      count.textContent = f.message.value.length;
      f.message.addEventListener("input", function () { count.textContent = f.message.value.length; });

      function show(kind, msg) {
        status.hidden = false;
        status.className = "form-status " + kind;
        status.textContent = msg;
        if (status.scrollIntoView) status.scrollIntoView({ block: "nearest" });
      }
      if (win.lastStatus) show(win.lastStatus.kind, t(win.lastStatus.key));

      function lockCountdown() {
        clearInterval(win.timer);
        var tickFn = function () {
          var left = cooldownLeft();
          submit.disabled = left > 0;
          if (left <= 0) clearInterval(win.timer);
        };
        tickFn();
        win.timer = setInterval(tickFn, 1000);
      }
      lockCountdown();

      body.querySelector("[data-copy]").addEventListener("click", function () {
        var msg = body.querySelector(".copy-msg");
        var done = function () { msg.textContent = t("contact.copied"); OS.toast(t("contact.copied")); };
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(p.email).then(done, function () { msg.textContent = t("contact.copyFail"); });
        } else {
          var ta = document.createElement("textarea");
          ta.value = p.email; document.body.appendChild(ta); ta.select();
          try { document.execCommand("copy"); done(); } catch (e) { msg.textContent = t("contact.copyFail"); }
          ta.remove();
        }
      });

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var data = {
          name: f.name.value.trim(),
          email: f.email.value.trim(),
          subject: f.subject.value.trim(),
          message: f.message.value.trim(),
          website: f.website.value,
          lang: OS.lang
        };
        var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email);
        if (!data.name || !emailOk || !data.message) { show("err", t("contact.invalid")); return; }
        var left = cooldownLeft();
        if (left > 0) { show("info", t("contact.wait").replace("{s}", left)); return; }
        if (data.website) { form.reset(); win.lastStatus = { kind: "ok", key: "contact.sent" }; show("ok", t("contact.sent")); return; }

        if (!useScript) {
          var subj = data.subject || (OS.lang === "pt" ? "Contato pelo portfólio" : "Portfolio contact");
          var bodyTxt = data.message + "\n\n— " + data.name + " <" + data.email + ">";
          window.location.href = "mailto:" + p.email + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(bodyTxt);
          win.lastStatus = { kind: "ok", key: "contact.opened" };
          show("ok", t("contact.opened"));
          return;
        }

        submit.disabled = true;
        show("info", t("contact.sending"));
        // text/plain evita a verificação de CORS (preflight) do Google Apps Script
        fetch(CFG.CONTACT_ENDPOINT, { method: "POST", body: JSON.stringify(data) })
          .then(function (res) { return res.json(); })
          .then(function (json) {
            if (!json || !json.ok) throw new Error(json && json.error);
            try { localStorage.setItem("contactSentAt", String(Date.now())); } catch (err) {}
            form.reset();
            count.textContent = "0";
            win.draft = null;
            win.lastStatus = { kind: "ok", key: "contact.sent" };
            show("ok", t("contact.sent"));
            window.SFX.play("sent");
            lockCountdown();
          })
          .catch(function () {
            submit.disabled = false;
            win.lastStatus = { kind: "err", key: "contact.error" };
            show("err", t("contact.error"));
          });
      });
    }
  });
})();
