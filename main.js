// Progressive enhancement: page is fully readable with JS off.
// JS only adds the scroll-driven reveal + the live semver readout.
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = Array.prototype.slice.call(document.querySelectorAll(".tl-item"));
  if (!items.length || !("IntersectionObserver" in window)) return;

  // opt in to the animated start-state (CSS hides items only when this is set)
  document.documentElement.setAttribute("data-anim", "on");

  // 1) reveal each entry as it scrolls in
  var reveal = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        reveal.unobserve(e.target);
      }
    });
  }, { threshold: 0.25, rootMargin: "0px 0px -10% 0px" });
  items.forEach(function (el) { reveal.observe(el); });

  // 2) live version readout — reflects whichever entry owns the viewport centre
  var readout = document.getElementById("readout");
  var tagEl = document.getElementById("readout-tag");
  var noteEl = document.getElementById("readout-note");

  function setReadout(el) {
    var ver = el.getAttribute("data-version");
    if (tagEl.textContent === ver) return;
    tagEl.textContent = ver;
    noteEl.textContent = el.getAttribute("data-note") || "";
    readout.classList.toggle("is-pre", el.classList.contains("tl-item--pre"));
  }

  // a thin band across the viewport middle; the entry crossing it is "active"
  var active = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) setReadout(e.target); });
  }, { rootMargin: "-48% 0px -48% 0px", threshold: 0 });
  items.forEach(function (el) { active.observe(el); });

  // show the readout only while the timeline is on screen
  var changelog = document.getElementById("changelog");
  if (changelog) {
    new IntersectionObserver(function (entries) {
      readout.classList.toggle("is-visible", entries[0].isIntersecting);
    }, { rootMargin: "-15% 0px -15% 0px" }).observe(changelog);
  }

  // reduced motion: reveal everything immediately, keep only the readout
  if (reduce) items.forEach(function (el) { el.classList.add("in"); });
})();
