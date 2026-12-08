// Animations: scroll reveal, click ripple, page-leave fade. Pages still work if this fails.
(function () {
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Fade content in as it scrolls into view.
  if ("IntersectionObserver" in window && !calm) {
    document.documentElement.classList.add("js");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll("main section > *, main .win, footer, aside .win").forEach(function (el) {
      if (el.closest(".feed") || el.closest(".hero")) return;
      el.classList.add("rv");
      var i = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.setProperty("--d", Math.min(i, 5) * 90 + "ms");
      io.observe(el);
    });
  }
  if (calm) return;

  // 2. Ripple where you click a button or link.
  document.addEventListener("pointerdown", function (ev) {
    var t = ev.target.closest("a, button");
    if (!t) return;
    var r = t.getBoundingClientRect(), size = Math.max(r.width, r.height) * 2.2;
    var cs = getComputedStyle(t);
    if (cs.position === "static") t.style.position = "relative";
    if (cs.overflow === "visible") t.style.overflow = "hidden";
    var s = document.createElement("span");
    s.className = "ripple";
    s.style.cssText = "width:" + size + "px;height:" + size + "px;left:" + (ev.clientX - r.left - size / 2) + "px;top:" + (ev.clientY - r.top - size / 2) + "px";
    t.appendChild(s);
    setTimeout(function () { s.remove(); }, 650);
  });

  // 3. Fade the page out before going to another page of this site.
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest("a[href]");
    if (!a || ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || a.target === "_blank") return;
    var url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname === location.pathname) return; // same page anchors / other sites
    ev.preventDefault();
    document.body.classList.add("leaving");
    setTimeout(function () { location.href = url.href; }, 260);
  });
  // Coming back with the Back button: show the page again.
  addEventListener("pageshow", function (e) { if (e.persisted) document.body.classList.remove("leaving"); });
})();
