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

  /* ---- 3. documentation search ----
     The sidebar has always had a filter box; this is the behaviour behind it.
     It searches every section by heading and body text, keeps the sidebar in
     sync, highlights the terms it matched, and reports what it found.
     No dependencies, no index file, no network. */
  (function initDocSearch() {
    var input = document.getElementById("docFilter");
    var counter = document.getElementById("docCount");
    var empty = document.getElementById("docEmpty");
    var nav = document.getElementById("docNav");
    var main = document.getElementById("content");
    if (!input || !nav || !main) return;

    var articles = Array.prototype.slice.call(main.querySelectorAll("article.doc"));
    if (!articles.length) return;

    /* The "On this page" list mirrors the sections, so it follows the same
       filtering when a search narrows the page down. */
    var tocLinks = Array.prototype.slice.call(
      document.querySelectorAll(".doc-toc a[data-doc]")
    );

    /* Snapshot each section's markup once. Highlighting rewrites the body,
       so the original is kept to restore it between searches. */
    var sections = articles.map(function (article) {
      var heading = article.querySelector("h2");
      return {
        article: article,
        id: article.id,
        title: heading ? heading.textContent.trim() : "",
        html: article.innerHTML,
        text: ((heading ? heading.textContent : "") + " " + article.textContent)
          .replace(/\s+/g, " ").toLowerCase(),
        dirty: false
      };
    });

    /* Sidebar groups are an h4 followed by its links, up to the next h4. */
    var groups = [];
    var open = null;
    Array.prototype.forEach.call(nav.children, function (child) {
      if (child.tagName === "H4") {
        open = { head: child, links: [] };
        groups.push(open);
      } else if (child.tagName === "A" && open) {
        open.links.push(child);
      }
    });

    function termsOf(query) {
      return query.toLowerCase().split(/\s+/).filter(function (t) { return t.length > 0; });
    }

    function highlight(root, terms) {
      terms.forEach(function (term) {
        var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
          acceptNode: function (node) {
            if (!node.nodeValue) return NodeFilter.FILTER_REJECT;
            if (node.parentNode && node.parentNode.nodeName === "MARK") return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_ACCEPT;
          }
        });
        var nodes = [];
        var node;
        while ((node = walker.nextNode())) nodes.push(node);
        nodes.forEach(function (textNode) {
          var text = textNode.nodeValue;
          var low = text.toLowerCase();
          var at = low.indexOf(term);
          if (at === -1) return;
          var frag = document.createDocumentFragment();
          var cursor = 0;
          while (at !== -1) {
            frag.appendChild(document.createTextNode(text.slice(cursor, at)));
            var mark = document.createElement("mark");
            mark.textContent = text.slice(at, at + term.length);
            frag.appendChild(mark);
            cursor = at + term.length;
            at = low.indexOf(term, cursor);
          }
          frag.appendChild(document.createTextNode(text.slice(cursor)));
          textNode.parentNode.replaceChild(frag, textNode);
        });
      });
    }

    function setActive(id) {
      groups.forEach(function (group) {
        group.links.forEach(function (link) {
          var on = link.getAttribute("href") === "#" + id;
          link.classList.toggle("active", on);
          if (on) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    }

    /* Highlighting rewrites a section's body, so the original markup is kept
       and restored when the search changes. Each section tracks its own state:
       a shared flag would leave the other sections highlighted. */
    function restore(section) {
      if (!section.dirty) return;
      section.article.innerHTML = section.html;
      section.dirty = false;
    }

    function apply(query) {
      var terms = termsOf(query);
      var shown = 0;
      var visible = {};

      sections.forEach(function (section) {
        var hit = !terms.length || terms.every(function (term) {
          return section.text.indexOf(term) !== -1;
        });
        section.article.hidden = !hit;
        restore(section);
        if (hit) {
          visible[section.id] = true;
          shown++;
          if (terms.length) {
            highlight(section.article, terms);
            section.dirty = true;
          }
        }
      });

      groups.forEach(function (group) {
        var any = group.links.some(function (link) {
          return visible[link.getAttribute("href").slice(1)];
        });
        group.head.classList.toggle("hidden", !any);
        group.links.forEach(function (link) {
          link.classList.toggle("hidden", !visible[link.getAttribute("href").slice(1)]);
        });
      });

      tocLinks.forEach(function (link) {
        var id = link.getAttribute("data-doc");
        var item = link.parentElement;
        if (item) item.classList.toggle("hidden", !!id && !visible[id]);
      });

      if (counter) {
        counter.textContent = terms.length
          ? shown + " of " + sections.length + " sections"
          : "";
      }
      if (empty) empty.hidden = shown !== 0;

      /* Keep the highlighted section in view when the search narrows things. */
      if (terms.length && shown) {
        var first = sections.filter(function (s) { return visible[s.id]; })[0];
        if (first) setActive(first.id);
      }
    }

    input.addEventListener("input", function () { apply(input.value); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        input.value = "";
        apply("");
        input.blur();
      } else if (e.key === "Enter") {
        var first = sections.filter(function (s) { return !s.article.hidden; })[0];
        if (first) {
          first.article.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
          setActive(first.id);
        }
      }
    });

    /* "/" and Ctrl/Cmd+K jump to the search box from anywhere on the page. */
    document.addEventListener("keydown", function (e) {
      var typing = document.activeElement &&
        (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA");
      if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        input.focus();
        input.select();
      }
    });

    /* Highlight the section the reader is actually looking at. */
    if ("IntersectionObserver" in window) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      }, { rootMargin: "-90px 0px -60% 0px", threshold: 0 });
      sections.forEach(function (section) { spy.observe(section.article); });
    }

    apply("");
  })();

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

    // The user explicitly requested this short hero demo to autoplay and loop,
    // including in Agent Browser where reduced-motion is reported as enabled.
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.autoplay = true;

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
