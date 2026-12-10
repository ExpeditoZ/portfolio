/*
 * ExpeditOS — gerenciador de janelas, barra de tarefas, menu Iniciar,
 * idioma e links por #hash. Sem dependências.
 */
(function () {
  "use strict";

  var mobileQuery = window.matchMedia("(max-width: 767px)");

  var OS = {
    apps: {},
    order: [],          // ids dos apps na ordem dos ícones
    windows: {},        // id -> { el, body, state, minimized }
    stack: [],          // ordem de foco (último = ativo)
    z: 10,
    lang: "pt",
    opened: 0,

    /* ---------- utilidades ---------- */
    t: function (path) {
      var parts = path.split(".");
      var v = window.I18N[this.lang];
      for (var i = 0; i < parts.length; i++) { v = v ? v[parts[i]] : undefined; }
      return v === undefined ? path : v;
    },
    tr: function (value) {
      // valor bilíngue {pt, en} ou texto simples
      if (value && typeof value === "object" && !Array.isArray(value)) return value[this.lang] || value.pt;
      return value;
    },
    isMobile: function () { return mobileQuery.matches; },
    escape: function (s) {
      return String(s).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    },
    toast: function (msg) {
      var el = document.getElementById("toast");
      el.textContent = msg;
      el.classList.add("show");
      clearTimeout(this._toastTimer);
      this._toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2200);
    },

    /* ---------- registro ---------- */
    register: function (id, app) {
      this.apps[id] = app;
      this.order.push(id);
    },

    /* ---------- janelas ---------- */
    open: function (id, state) {
      var app = this.apps[id];
      if (!app) return;
      var w = this.windows[id];
      if (w) {
        if (state !== undefined) { w.state = state; this.render(id); }
        if (w.minimized) this.restore(id);
        this.focus(id);
        return;
      }
      var el = document.createElement("section");
      el.className = "window";
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-labelledby", "wt-" + id);
      el.dataset.app = id;
      el.innerHTML =
        '<header class="titlebar">' +
          '<h2 id="wt-' + id + '"></h2>' +
          '<button type="button" class="title-btn min" data-act="min">_</button>' +
          '<button type="button" class="title-btn close" data-act="close">X</button>' +
        '</header>' +
        '<div class="win-body"></div>';
      document.getElementById("windows").appendChild(el);

      w = this.windows[id] = { el: el, body: el.querySelector(".win-body"), state: state || null, minimized: false };
      window.SFX.play("open");
      this.place(id);
      this.render(id);
      this.bindWindow(id);
      this.focus(id);
      this.opened++;
    },

    place: function (id) {
      var w = this.windows[id];
      var app = this.apps[id];
      var width = Math.min(app.width || 440, window.innerWidth - 16);
      w.el.style.width = width + "px";
      if (this.isMobile()) return;
      var deskW = window.innerWidth;
      var deskH = window.innerHeight - 44;
      var pos = app.position ? app.position(deskW, deskH, width) : null;
      var n = Object.keys(this.windows).length - 1;
      var left = pos ? pos.left : 110 + n * 34;
      var top = pos ? pos.top : 14 + n * 26;
      // cascata se outra janela já ocupa o mesmo lugar
      var self = this;
      Object.keys(this.windows).forEach(function (other) {
        if (other === id) return;
        var o = self.windows[other].el;
        if (Math.abs(o.offsetLeft - left) < 12 && Math.abs(o.offsetTop - top) < 12) { left += 34; top += 26; }
      });
      left = Math.max(96, Math.min(left, deskW - width - 8));
      top = Math.max(8, Math.min(top, deskH - 120));
      w.el.style.left = left + "px";
      w.el.style.top = top + "px";
      w.el.style.maxHeight = (deskH - top - 10) + "px";
    },

    render: function (id) {
      var w = this.windows[id];
      var app = this.apps[id];
      w.el.querySelector("h2").textContent = this.tr(app.title());
      w.el.querySelector('[data-act="min"]').setAttribute("aria-label", this.t("minimize"));
      w.el.querySelector('[data-act="min"]').title = this.t("minimize");
      w.el.querySelector('[data-act="close"]').setAttribute("aria-label", this.t("close"));
      w.el.querySelector('[data-act="close"]').title = this.t("close");
      var scroll = w.body.scrollTop;
      app.render(w.body, w, this);
      if (w.keepScroll) { w.body.scrollTop = scroll; w.keepScroll = false; }
      this.updateTaskbar();
    },

    bindWindow: function (id) {
      var self = this;
      var w = this.windows[id];
      w.el.addEventListener("pointerdown", function () { self.focus(id); });
      w.el.querySelector('[data-act="min"]').addEventListener("click", function (e) { e.stopPropagation(); self.minimize(id); });
      w.el.querySelector('[data-act="close"]').addEventListener("click", function (e) { e.stopPropagation(); self.close(id); });

      // arrastar pela barra de título (mouse e toque)
      var bar = w.el.querySelector(".titlebar");
      var drag = null;
      bar.addEventListener("pointerdown", function (e) {
        if (self.isMobile() || e.target.closest("button") || e.button !== 0) return;
        drag = { x: e.clientX, y: e.clientY, left: w.el.offsetLeft, top: w.el.offsetTop };
        bar.setPointerCapture(e.pointerId);
        w.el.classList.add("dragging");
      });
      bar.addEventListener("pointermove", function (e) {
        if (!drag) return;
        var maxLeft = window.innerWidth - 80;
        var maxTop = window.innerHeight - 44 - 32;
        var left = Math.min(Math.max(drag.left + e.clientX - drag.x, 80 - w.el.offsetWidth), maxLeft);
        var top = Math.min(Math.max(drag.top + e.clientY - drag.y, 0), maxTop);
        w.el.style.left = left + "px";
        w.el.style.top = top + "px";
      });
      var end = function () { drag = null; w.el.classList.remove("dragging"); };
      bar.addEventListener("pointerup", end);
      bar.addEventListener("pointercancel", end);
    },

    focus: function (id) {
      var w = this.windows[id];
      if (!w) return;
      this.stack = this.stack.filter(function (x) { return x !== id; });
      this.stack.push(id);
      w.el.style.zIndex = ++this.z;
      var self = this;
      Object.keys(this.windows).forEach(function (k) {
        self.windows[k].el.classList.toggle("active", k === id);
      });
      this.updateTaskbar();
      this.updateHash();
    },

    minimize: function (id) {
      var w = this.windows[id];
      if (!w) return;
      w.minimized = true;
      w.el.classList.add("minimized");
      window.SFX.play("min");
      this.stack = this.stack.filter(function (x) { return x !== id; });
      this.focusTop();
    },

    restore: function (id) {
      var w = this.windows[id];
      w.minimized = false;
      w.el.classList.remove("minimized");
      window.SFX.play("open");
    },

    close: function (id) {
      var w = this.windows[id];
      if (!w) return;
      if (this.apps[id].onClose) this.apps[id].onClose(w);
      window.SFX.play("close");
      w.el.remove();
      delete this.windows[id];
      this.stack = this.stack.filter(function (x) { return x !== id; });
      this.focusTop();
    },

    focusTop: function () {
      var top = this.stack[this.stack.length - 1];
      if (top) this.focus(top);
      else { this.updateTaskbar(); this.updateHash(); }
    },

    activeId: function () {
      var top = this.stack[this.stack.length - 1];
      return top && this.windows[top] && !this.windows[top].minimized ? top : null;
    },

    /* ---------- links por #hash ---------- */
    updateHash: function () {
      var id = this.activeId();
      var hash = "";
      if (id) {
        var app = this.apps[id];
        hash = "#" + id + (app.subHash ? app.subHash(this.windows[id]) : "");
      }
      // replaceState não dispara "hashchange" e não enche o histórico
      if (location.hash !== hash) history.replaceState(null, "", hash || location.pathname + location.search);
    },

    fromHash: function () {
      var raw = decodeURIComponent(location.hash.replace(/^#/, ""));
      if (!raw) return false;
      var parts = raw.split("/");
      var id = parts[0];
      if (!this.apps[id]) return false;
      this.open(id, parts[1] || null);
      return true;
    },

    /* ---------- barra de tarefas ---------- */
    updateTaskbar: function () {
      var box = document.getElementById("task-buttons");
      var self = this;
      var active = this.activeId();
      box.innerHTML = "";
      this.order.forEach(function (id) {
        var w = self.windows[id];
        if (!w) return;
        var b = document.createElement("button");
        b.type = "button";
        b.className = "task-btn" + (id === active ? " active" : "") + (w.minimized ? " minimized" : "");
        b.innerHTML = '<img src="' + self.apps[id].icon + '" alt=""><span></span>';
        b.querySelector("span").textContent = self.tr(self.apps[id].title());
        b.addEventListener("click", function () {
          if (w.minimized) { self.restore(id); self.focus(id); }
          else if (id === self.activeId()) self.minimize(id);
          else self.focus(id);
        });
        box.appendChild(b);
      });
    },

    /* ---------- idioma ---------- */
    setLang: function (lang) {
      if (!window.I18N[lang]) lang = "pt";
      this.lang = lang;
      try { localStorage.setItem("lang", lang); } catch (e) {}
      document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
      var self = this;
      document.querySelectorAll("[data-i18n]").forEach(function (el) {
        el.textContent = self.t(el.dataset.i18n);
      });
      document.querySelectorAll(".lang-switch button").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
      });
      document.getElementById("tray-lang").textContent = lang.toUpperCase();
      this.renderSoundButton();
      this.renderIcons();
      this.renderStartMenu();
      Object.keys(this.windows).forEach(function (id) {
        self.windows[id].keepScroll = true;
        self.render(id);
      });
      if (this.onLangChange) this.onLangChange(lang);
    },

    /* ---------- som ---------- */
    renderSoundButton: function () {
      var b = document.getElementById("sound-toggle");
      var on = window.SFX.enabled;
      b.setAttribute("aria-pressed", String(on));
      b.setAttribute("aria-label", this.t(on ? "soundOn" : "soundOff"));
      b.title = this.t(on ? "soundOn" : "soundOff");
      b.innerHTML = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">' +
        '<path d="M2 6h3l4-3v10L5 10H2z"/>' +
        (on ? '<path d="M11 5.5c1 1.4 1 3.6 0 5" stroke="currentColor" stroke-width="1.4" fill="none"/><path d="M12.8 3.8c1.9 2.4 1.9 6 0 8.4" stroke="currentColor" stroke-width="1.4" fill="none"/>'
            : '<path d="M11 6l4 4M15 6l-4 4" stroke="currentColor" stroke-width="1.5"/>') +
        "</svg>";
    },

    /* ---------- ícones e menu ---------- */
    renderIcons: function () {
      var nav = document.getElementById("desktop-icons");
      var self = this;
      nav.innerHTML = "";
      this.order.forEach(function (id) {
        var app = self.apps[id];
        if (app.hideIcon) return;
        var b = document.createElement("button");
        b.type = "button";
        b.className = "desk-icon";
        b.innerHTML = '<img src="' + app.icon + '" alt=""><span></span>';
        b.querySelector("span").textContent = self.tr(app.title());
        var lastPointer = "mouse";
        b.addEventListener("pointerdown", function (e) { lastPointer = e.pointerType; });
        b.addEventListener("click", function (e) {
          // toque ou teclado: abre com um toque; mouse: seleciona e abre com duplo clique
          if (lastPointer !== "mouse" || e.detail === 0 || self.isMobile()) { self.open(id); return; }
          nav.querySelectorAll(".desk-icon").forEach(function (x) { x.classList.remove("selected"); });
          b.classList.add("selected");
        });
        b.addEventListener("dblclick", function () { self.open(id); });
        nav.appendChild(b);
      });
    },

    renderStartMenu: function () {
      var list = document.getElementById("start-programs");
      var self = this;
      list.innerHTML = "";
      this.order.forEach(function (id) {
        var li = document.createElement("li");
        var b = document.createElement("button");
        b.type = "button";
        b.innerHTML = '<img src="' + self.apps[id].icon + '" alt=""><span></span>';
        b.querySelector("span").textContent = self.tr(self.apps[id].title());
        b.addEventListener("click", function () { self.toggleStart(false); self.open(id); });
        li.appendChild(b);
        list.appendChild(li);
      });
    },

    toggleStart: function (force) {
      var menu = document.getElementById("start-menu");
      var btn = document.getElementById("start-button");
      var show = force === undefined ? menu.hidden : force;
      menu.hidden = !show;
      if (show) window.SFX.play("click");
      btn.setAttribute("aria-expanded", String(show));
      if (show) {
        var first = menu.querySelector("button");
        if (first) first.focus();
      }
    },

    /* ---------- inicialização ---------- */
    start: function () {
      var self = this;
      var saved = null;
      try { saved = localStorage.getItem("lang"); } catch (e) {}
      var browser = (navigator.language || "").toLowerCase().indexOf("pt") === 0 ? "pt" : "en";
      this.lang = saved || (window.SITE_CONFIG.DEFAULT_LANG === "pt" && browser === "pt" ? "pt" : browser);

      document.getElementById("start-button").addEventListener("click", function (e) {
        e.stopPropagation();
        self.toggleStart();
      });
      document.addEventListener("click", function (e) {
        var menu = document.getElementById("start-menu");
        if (!menu.hidden && !menu.contains(e.target)) self.toggleStart(false);
        if (!e.target.closest(".desk-icon")) {
          document.querySelectorAll(".desk-icon.selected").forEach(function (x) { x.classList.remove("selected"); });
        }
      });
      document.querySelectorAll(".lang-switch button").forEach(function (b) {
        b.addEventListener("click", function () { self.setLang(b.dataset.lang); });
      });
      document.getElementById("sound-toggle").addEventListener("click", function () {
        window.SFX.set(!window.SFX.enabled);
        self.renderSoundButton();
        self.toast(self.t(window.SFX.enabled ? "soundOn" : "soundOff"));
      });
      // clique curto em botões comuns (os de janela têm som próprio)
      document.addEventListener("click", function (e) {
        var b = e.target.closest("button, a.btn");
        if (!b || b.closest(".title-btn, #start-button, .task-btn, #sound-toggle")) return;
        window.SFX.play("click");
      });
      document.getElementById("tray-lang").addEventListener("click", function () {
        self.setLang(self.lang === "pt" ? "en" : "pt");
      });
      document.addEventListener("keydown", function (e) {
        if (e.key !== "Escape") return;
        var menu = document.getElementById("start-menu");
        if (!menu.hidden) { self.toggleStart(false); document.getElementById("start-button").focus(); return; }
        var tag = (e.target.tagName || "").toLowerCase();
        if (tag === "input" || tag === "textarea") return;
        var id = self.activeId();
        if (id) self.close(id);
      });
      window.addEventListener("hashchange", function () { self.fromHash(); });
      window.addEventListener("resize", function () {
        if (self.isMobile()) return;
        Object.keys(self.windows).forEach(function (id) {
          var el = self.windows[id].el;
          var maxLeft = window.innerWidth - 80;
          var maxTop = window.innerHeight - 44 - 32;
          if (el.offsetLeft > maxLeft) el.style.left = Math.max(0, maxLeft) + "px";
          if (el.offsetTop > maxTop) el.style.top = Math.max(0, maxTop) + "px";
        });
      });

      // relógio
      var clock = document.getElementById("clock");
      var tick = function () {
        var d = new Date();
        clock.textContent = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
        clock.setAttribute("datetime", d.toISOString());
      };
      tick();
      setInterval(tick, 15000);

      this.setLang(this.lang);
    }
  };

  window.OS = OS;
})();
