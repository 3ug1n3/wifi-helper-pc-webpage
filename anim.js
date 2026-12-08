// Fade content in as it scrolls into view. Pages still work if this fails.
(function () {
  var root = document.documentElement;
  if (!("IntersectionObserver" in window)) return;
  root.classList.add("js");
  var picks = document.querySelectorAll(
    ".hero > *, .hero > div > *, main section > *, main .win:not(.feed .win), .card, footer, aside .win"
  );
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  picks.forEach(function (el) {
    if (el.closest(".feed")) return;
    el.classList.add("rv");
    // Small stagger for items that sit side by side.
    var sibs = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.style.setProperty("--d", Math.min(sibs, 5) * 70 + "ms");
    io.observe(el);
  });
})();
