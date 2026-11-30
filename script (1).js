/* Page logic. Content लेना है तो data.js देखो, इस file में ज़्यादातर बदलाव की ज़रूरत नहीं. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var el = function (tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  var chips = function (arr) {
    var ul = el("ul", "chips");
    arr.forEach(function (s) { ul.appendChild(el("li", null, s)); });
    return ul;
  };

  /* ---------- basic text ---------- */
  document.title = D.name + " | Portfolio";
  $("status").textContent = D.status;
  $("name").textContent = D.name;
  $("tag").textContent = D.tagline;
  $("about-t").textContent = D.about;
  $("mail").textContent = D.email;
  $("addr").textContent = D.location + "  ·  " + D.phone;
  $("ft").textContent = "© " + new Date().getFullYear() + " " + D.name;

  /* facts */
  D.facts.forEach(function (f) {
    var d = el("div");
    d.appendChild(el("dt", null, f[0]));
    d.appendChild(el("dd", null, f[1]));
    $("facts").appendChild(d);
  });

  /* ---------- nav ---------- */
  var sections = [["about", "About"], ["projects", "Projects"], ["toolkit", "Toolkit"], ["certs", "Certs"], ["education", "Education"], ["contact", "Contact"]];
  sections.forEach(function (s) {
    var a = el("a", null, s[1]);
    a.href = "#" + s[0];
    $("nav").appendChild(a);
  });
  if ("IntersectionObserver" in window) {
    var links = $("nav").querySelectorAll("a");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (l) { l.classList.toggle("on", l.getAttribute("href") === "#" + e.target.id); });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (s) { io.observe($(s[0])); });
  }

  /* ---------- projects ---------- */
  var cats = ["All"];
  D.projects.forEach(function (p) { if (cats.indexOf(p.c) < 0) cats.push(p.c); });
  var current = "All";

  function renderFilters() {
    var box = $("filters");
    box.textContent = "";
    cats.forEach(function (c) {
      var b = el("button", "fb", c);
      b.type = "button";
      b.setAttribute("aria-pressed", String(c === current));
      b.addEventListener("click", function () { current = c; renderFilters(); renderProjects(); });
      box.appendChild(b);
    });
  }

  function renderProjects() {
    var list = $("plist");
    list.textContent = "";
    D.projects.filter(function (p) { return current === "All" || p.c === current; }).forEach(function (p, i) {
      var wrap = el("div", "proj");
      var head = el("button", "ph");
      head.type = "button";
      head.setAttribute("aria-expanded", "false");
      var left = el("span");
      left.appendChild(el("h3", null, p.t));
      left.appendChild(el("span", "kind", p.kind));
      head.appendChild(left);
      head.appendChild(el("span", "cat", p.c));
      head.appendChild(el("span", "pm"));

      var panel = el("div", "pp");
      var inner = el("div");
      var pin = el("div", "pin");
      pin.appendChild(el("p", null, p.d));
      var dl = el("dl", "stack");
      p.g.forEach(function (row) {
        dl.appendChild(el("dt", null, row[0]));
        var dd = el("dd");
        dd.appendChild(chips(row[1]));
        dl.appendChild(dd);
      });
      pin.appendChild(dl);
      if (p.url) {
        var a = el("a", "ext", p.lb + " →");
        a.href = p.url; a.target = "_blank"; a.rel = "noopener";
        pin.appendChild(a);
      }
      inner.appendChild(pin);
      panel.appendChild(inner);

      head.addEventListener("click", function () {
        var open = wrap.classList.toggle("open");
        head.setAttribute("aria-expanded", String(open));
      });
      wrap.appendChild(head);
      wrap.appendChild(panel);
      list.appendChild(wrap);
      if (i === 0 && current === "All") { wrap.classList.add("open"); head.setAttribute("aria-expanded", "true"); }
    });
  }
  renderFilters();
  renderProjects();

  /* ---------- toolkit ---------- */
  D.skills.forEach(function (s) {
    var r = el("div", "sk");
    r.appendChild(el("h3", null, s[0]));
    r.appendChild(chips(s[1]));
    $("sk").appendChild(r);
  });

  /* ---------- certifications + education ---------- */
  function rows(target, arr, withExtra) {
    arr.forEach(function (x) {
      var r = el("div", "row2");
      r.appendChild(el("div", "when", x.when));
      var c = el("div");
      c.appendChild(el("h3", null, x.t));
      if (x.org) c.appendChild(el("p", null, x.org));
      if (withExtra && x.extra) c.appendChild(el("p", null, x.extra));
      r.appendChild(c);
      target.appendChild(r);
    });
  }
  rows($("certs-list"), D.certs, false);
  rows($("ed"), D.edu, true);

  /* ---------- contact ---------- */
  var box = $("links");
  var mk = function (label, href, ext) {
    var a = el("a", "btn", label);
    a.href = href;
    if (ext) { a.target = "_blank"; a.rel = "noopener"; }
    box.appendChild(a);
  };
  mk("Email", "mailto:" + D.email, false);
  mk("Call", "tel:" + D.phone.replace(/\s/g, ""), false);
  D.links.forEach(function (l) { if (l[1]) mk(l[0], l[1], true); });

  $("copy").addEventListener("click", function () {
    var done = function (m) { $("note").textContent = m; setTimeout(function () { $("note").textContent = ""; }, 2500); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(D.email).then(function () { done("Email address copied."); }, function () { done("Copy failed. Please copy it manually."); });
    } else { done("Copy is not supported here. Please copy it manually."); }
  });

  /* resume button only appears if the PDF really exists */
  if (D.resume) {
    fetch(D.resume, { method: "HEAD" }).then(function (r) {
      if (r.ok) { var b = $("cv"); b.href = D.resume; b.hidden = false; }
    }).catch(function () {});
  }

  /* ---------- theme toggle ---------- */
  var root = document.documentElement;
  var tt = $("tt");
  function isDark() {
    var t = root.getAttribute("data-theme");
    return t ? t === "dark" : true;   /* dark is the default theme */
  }
  function label() { tt.textContent = isDark() ? "Light mode" : "Dark mode"; }
  try { var saved = localStorage.getItem("theme"); if (saved) root.setAttribute("data-theme", saved); } catch (e) {}
  label();
  tt.addEventListener("click", function () {
    var next = isDark() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    label();
    if (!running) draw();
  });

  /* ---------- hero: anti-collision rail simulation ---------- */
  var cv = $("rail"), ctx = cv.getContext("2d");
  var W = 0, H = 0, dpr = 1;
  var A, B, phase, holdT, running = false, last = 0;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function css(n) { return getComputedStyle(root).getPropertyValue(n).trim(); }
  function trainLen() { return Math.max(120, Math.min(220, W * 0.2)); }

  function reset() {
    var L = trainLen();
    A = { x: -L, v: 0 };
    B = { x: W + 20, v: 0 };
    phase = "run"; holdT = 0;
  }
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    var r = cv.getBoundingClientRect();
    W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    reset();
    if (reduce) { /* show the stopped frame once */
      var L = trainLen();
      A.x = W / 2 - L - 26; B.x = W / 2 + 26; phase = "hold";
    }
    draw();
  }

  function gap() { return B.x - (A.x + trainLen()); }

  function step(dt) {
    var L = trainLen(), vmax = W * 0.2, brakeGap = W * 0.3, stopGap = 46;
    if (phase === "run") {
      var g = gap();
      var f = Math.max(0, Math.min(1, (g - stopGap) / (brakeGap - stopGap)));
      var target = vmax * f;
      A.v += (target - A.v) * Math.min(1, dt * 4);
      B.v += (target - B.v) * Math.min(1, dt * 4);
      A.x += A.v * dt; B.x -= B.v * dt;
      if (gap() <= stopGap + 3) { phase = "hold"; holdT = 0; }
    } else if (phase === "hold") {
      holdT += dt;
      if (holdT > 2.4) { phase = "clear"; A.v = 0; B.v = 0; }
    } else {
      A.v += (vmax * 1.1 - A.v) * Math.min(1, dt * 2);
      A.x -= A.v * dt; B.x += A.v * dt;
      if (A.x < -L - 10 && B.x > W + 10) reset();
    }
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function train(x, dir, color) {
    var L = trainLen(), h = Math.min(54, H * 0.26), y = H * 0.66 - h - 6;
    ctx.fillStyle = color;
    roundRect(x, y, L, h, 10); ctx.fill();
    ctx.fillStyle = css("--bg");
    var wn = 4, ww = (L - 28 - 12 * (wn - 1)) / wn;
    for (var i = 0; i < wn; i++) { roundRect(x + 14 + i * (ww + 12), y + 10, ww, h * 0.34, 3); ctx.fill(); }
    ctx.fillStyle = "#ffd24a";               /* headlight on the front end */
    ctx.beginPath(); ctx.arc(dir > 0 ? x + L - 7 : x + 7, y + h - 12, 4, 0, 6.283); ctx.fill();
    ctx.fillStyle = css("--ink");            /* wheels */
    [0.18, 0.34, 0.66, 0.82].forEach(function (p) { ctx.beginPath(); ctx.arc(x + L * p, y + h + 2, 5, 0, 6.283); ctx.fill(); });
  }

  function draw() {
    if (!W) return;
    var ink = css("--ink"), mute = css("--mute"), acc = css("--acc"), ok = css("--ok"), line = css("--line");
    ctx.clearRect(0, 0, W, H);
    var ty = H * 0.66 + 8;
    /* sleepers */
    ctx.strokeStyle = line; ctx.lineWidth = 3;
    for (var x = 0; x < W; x += 18) { ctx.beginPath(); ctx.moveTo(x, ty + 2); ctx.lineTo(x + 8, ty + 14); ctx.stroke(); }
    /* rails */
    ctx.strokeStyle = mute; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(0, ty); ctx.lineTo(W, ty); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, ty + 7); ctx.lineTo(W, ty + 7); ctx.stroke();

    var L = trainLen(), g = gap(), warning = g < W * 0.3 && phase !== "clear";
    var stopped = phase === "hold";
    train(A.x, 1, stopped ? acc : ink);
    train(B.x, -1, stopped ? acc : ink);

    /* signal post in the middle */
    var sx = W / 2, sy = H * 0.12;
    ctx.fillStyle = mute; ctx.fillRect(sx - 1.5, sy + 24, 3, ty - sy - 24);
    ctx.fillStyle = ink; roundRect(sx - 11, sy - 6, 22, 34, 6); ctx.fill();
    ctx.fillStyle = warning ? acc : ok;
    ctx.beginPath(); ctx.arc(sx, sy + 11, 7, 0, 6.283); ctx.fill();

    /* gap readout */
    if (g > 0 && g < W && A.x > -L && B.x < W) {
      var gx1 = A.x + L, gx2 = B.x, gy = H * 0.66 - Math.min(54, H * 0.26) - 22;
      ctx.strokeStyle = warning ? acc : mute; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(gx1, gy); ctx.lineTo(gx2, gy); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(gx1, gy - 6); ctx.lineTo(gx1, gy + 6); ctx.moveTo(gx2, gy - 6); ctx.lineTo(gx2, gy + 6); ctx.stroke();
      ctx.font = "500 12px " + css("--f-data");
      ctx.fillStyle = warning ? acc : mute; ctx.textAlign = "center";
      var meters = Math.max(0, Math.round(g / 3));
      ctx.fillText(stopped ? "STOPPED · safe gap " + meters + " m" : (warning ? "BRAKING · gap " + meters + " m" : "gap " + meters + " m"), (gx1 + gx2) / 2, gy - 10);
    }
  }

  function loop(t) {
    var dt = Math.min(0.05, (t - last) / 1000 || 0.016);
    last = t;
    step(dt); draw();
    requestAnimationFrame(loop);
  }

  window.addEventListener("resize", resize);
  resize();
  if (!reduce) { running = true; requestAnimationFrame(loop); }
})();
