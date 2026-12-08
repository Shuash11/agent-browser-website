/* Agent Browser site — motion system. Zero dependencies.
   Motion tokens: micro 120ms · standard 220ms · entrance 600ms.
   Easing: enter cubic-bezier(0.22,1,0.36,1). All transforms/opacity (compositor-friendly).
   The hero recording (assets/agent-browser-demo.mp4) is driven by section 3 below. */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- 1. scroll reveals (staggered 80ms) ---- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var sibs = Array.prototype.filter.call(
          en.target.parentElement.children,
          function (c) { return c.classList && c.classList.contains("reveal"); }
        );
        en.target.style.transitionDelay = (Math.max(0, sibs.indexOf(en.target)) * 80) + "ms";
        en.target.classList.add("in");
        io.unobserve(en.target);
      });
    }, { threshold: 0.15 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---- 2. QR donation modal ---- */
  var qrModal = document.getElementById("qrModal");
  var qrImg = document.getElementById("qrModalImg");
  var qrApp = document.getElementById("qrModalApp");
  if (qrModal) {
    document.querySelectorAll(".qr-card").forEach(function (card) {
      card.addEventListener("click", function () {
        qrImg.src = card.getAttribute("data-qr");
        qrImg.style.display = "";
        qrApp.textContent = "SCAN WITH " + (card.getAttribute("data-app") || "").toUpperCase();
        qrModal.classList.add("show");
        var closeBtn = qrModal.querySelector(".qr-close");
        if (closeBtn) closeBtn.focus();
      });
    });
    qrModal.addEventListener("click", function (e) {
      if (e.target.hasAttribute("data-close")) qrModal.classList.remove("show");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && qrModal.classList.contains("show")) qrModal.classList.remove("show");
    });
    // missing QR image -> friendly empty state inside the modal
    qrImg.addEventListener("error", function () {
      qrImg.style.display = "none";
      qrApp.textContent = "QR COMING SOON — CHECK BACK SHORTLY";
    });
  }

  /* ---- 4. count-up counters on first view ---- */
  var counters = document.querySelectorAll(".counter b[data-count]");
  if ("IntersectionObserver" in window && !reduced && counters.length) {
    var cio2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        cio2.unobserve(el);
        var target = parseInt(el.getAttribute("data-count"), 10);
        var suffix = el.getAttribute("data-suffix") || "";
        var t0 = performance.now(), dur = 900;
        (function tick(now) {
          var p = Math.min(1, (now - t0) / dur);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        })(t0);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio2.observe(el); });
  }

  /* ---- 5. hero demo chapters: seek to the real click moment ---- */
  function initDemoChapters() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll(".stage-tab"));
    var video = document.getElementById("stageVideo");
    var panel = document.getElementById("stagePanel");
    var caption = document.getElementById("stageCaption");
    var flag = document.getElementById("stageClickFlag");
    var fill = document.getElementById("stageProgressFill");
    if (!tabs.length || !video || !panel) return;

    var copy = {
      search: "A real screen recording: OpenCode, the agent in the left panel, reads the YouTube results and finds the official Blender upload — no screenshots, no script.",
      click: "Watch the real mouse cursor: OpenCode clicks the official result at 00:07 and the page changes.",
      result: "The watch page opens. OpenCode did it on your desktop — no sign-in, likes, subscriptions or posts."
    };
    var clickFrom = 6.4, clickTo = 8;

    function select(tab, seek) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
      });
      panel.setAttribute("aria-labelledby", tab.id);
      if (caption) caption.textContent = copy[tab.dataset.step] || "";
      if (seek) {
        try { video.currentTime = parseFloat(tab.dataset.seek) || 0; } catch (err) {}
        if (video.paused && video.play) {
          var playing = video.play();
          if (playing && playing.catch) playing.catch(function () {});
        }
      }
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab, true); });
      tab.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = tabs[(i + 1) % tabs.length];
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === "Home") next = tabs[0];
        else if (e.key === "End") next = tabs[tabs.length - 1];
        if (!next) return;
        e.preventDefault();
        next.focus();
        select(next, true);
      });
    });

    function sync() {
      var now = video.currentTime || 0;
      if (fill && video.duration) {
        fill.style.width = Math.min(100, now / video.duration * 100) + "%";
      }
      if (flag) flag.classList.toggle("is-firing", now >= clickFrom && now <= clickTo);
    }

    video.addEventListener("timeupdate", sync);
    sync();
  }
  initDemoChapters();
})();
