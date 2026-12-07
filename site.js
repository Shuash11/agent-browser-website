/* Agent Browser site — motion system. Zero dependencies.
   Motion tokens: micro 120ms · standard 220ms · entrance 600ms · ticker 26ms/char.
   Easing: enter cubic-bezier(0.22,1,0.36,1). All transforms/opacity (compositor-friendly). */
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

  /* ---- 2. console annotations draw when the screenshot enters ---- */
  var console_ = document.getElementById("stage");
  if (console_ && "IntersectionObserver" in window && !reduced) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { console_.classList.add("in"); cio.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    cio.observe(console_);
  } else if (console_) {
    console_.classList.add("in");
  }

  /* ---- 3. live agent ticker — types real tool calls, loops forever ---- */
  var ticker = document.getElementById("tickerLines");
  var LINES = [
    { tool: "browser_page_state {}", ok: "7 controls · canvas 220x120 · 0 dialogs" },
    { tool: "browser_saved_links {query:\"facebook\"}", ok: "1 link — your page" },
    { tool: "browser_navigate {}", ok: "new tab opened — your tab kept" },
    { tool: "browser_fill {target:\"Message\"}", ok: "typed · verified" },
    { tool: "browser_click_id {id:\"e12\", verify:true}", ok: "changed: true" },
    { tool: "browser_drag_id {from:\"e6\", to:\"e7\"}", ok: "dropped: true" },
    { tool: "browser_screenshot {id:\"e12\"}", ok: "region JPEG — small, fast" },
    { tool: "password probe", ok: "refused — hard block" }
  ];
  function staticTicker() {
    if (!ticker) return;
    ticker.innerHTML = LINES.slice(0, 4).map(function (l) {
      return '<span class="ln"><span class="tool">› ' + l.tool + '</span> <span class="ok">OK</span> ' + l.ok + "</span>";
    }).join("");
  }
  if (!ticker) return;
  if (reduced) { staticTicker(); return; }
  var li = 0;
  function nextLine() {
    var line = LINES[li % LINES.length]; li++;
    var ln = document.createElement("span");
    ln.className = "ln";
    var toolSpan = document.createElement("span"); toolSpan.className = "tool"; toolSpan.textContent = "› " + line.tool;
    var rest = document.createTextNode("  ");
    ln.appendChild(toolSpan); ln.appendChild(rest);
    ticker.appendChild(ln);
    while (ticker.children.length > 4) ticker.removeChild(ticker.firstChild);
    var full = " OK " + line.ok;
    var ci = 0;
    (function typeRest() {
      if (ci < full.length) {
        rest.textContent += full.charAt(ci++);
        setTimeout(typeRest, 24 + Math.random() * 22);
      } else {
        var okEl = document.createElement("span");
        okEl.className = "ok";
        ln.appendChild(okEl);
        setTimeout(nextLine, 1500);
      }
    })();
  }
  nextLine();

  /* ---- 3b. QR donation modal ---- */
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
})();
