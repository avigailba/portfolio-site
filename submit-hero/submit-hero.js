/* Submit & Publish widget hero: builds the widget and its checklist panel and loops through their states
   (Figma "Submissions Summary panel"). Closed widget, then it opens with the panel beside it: 3 blockers,
   the blocker cards clear one by one while the count drops, the panel shows its empty state, Submit turns on, then the panel switches to the Recommendations tab. */
(function () {
  var BASE = (document.currentScript && document.currentScript.src.replace(/[^/]*$/, '')) || '../submit-hero/';

  // Titles are from the Figma file. Descriptions: Figma has one placeholder line on every card, so these were
  // written for the portfolio (2026-12-24, at her request), except the video one, which is the Figma line.
  var BLOCKERS = [
    ['Missing logo', 'Add a logo so users can recognize your app in the App Market.'],
    ['Set up OAuth', 'Add an app URL and a redirect URL so users can install your app.'],
    ['Overlapping permissions', 'Some permissions cover the same data. Remove the ones you don\u2019t need.']
  ];
  // Three blockers, her choice (Figma shows five; the other two were Invalid dashboard page URL and Missing search keywords)
  var N = BLOCKERS.length;

  function init(root) {
    var cards = BLOCKERS.map(function (t) {
      return '<div class="sh-card"><div class="sh-card-t">' + t[0] + '</div><div class="sh-card-d">' + t[1] + '</div>' +
        '<div class="sh-card-a"><div class="sh-btn">Fix</div><div class="sh-link">Learn more<img src="' + BASE + 'external-link.svg" alt=""></div></div></div>';
    }).join('');
    var RECS = [
      ['Upload a video to your Market Listing', 'Go to Media Tab', 'A video is a great way to convince your users to download your app.'],
      ['Make your app accessible', '', 'Check contrast, labels and keyboard use so more people can use your app.']
    ];
    var recs = RECS.map(function (r) {
      return '<div class="sh-card sh-rec"><img class="sh-x" src="' + BASE + 'dismiss.svg" alt=""><div class="sh-card-t">' + r[0] + '</div><div class="sh-card-d">' + r[2] + '</div>' +
        '<div class="sh-card-a"><div class="sh-btn sh-btn-ico">Learn more<img src="' + BASE + 'external-link-white.svg" alt=""></div>' +
        (r[1] ? '<div class="sh-link sh-link-plain">' + r[1] + '</div>' : '') + '</div></div>';
    }).join('');
    root.innerHTML =
      '<div class="sh-stage">' +
        '<div class="sh-w"><div class="sh-in">' +
          '<div class="sh-head"><div class="sh-title">Submit Your App</div><img src="' + BASE + 'chevron.svg" alt=""></div>' +
          '<div class="sh-pane" data-p="check" hidden>' +
            '<div class="sh-row"><span>Blockers</span><b class="sh-badge" data-b="block">' + N + '</b></div>' +
            '<div class="sh-row"><span>Recommendations</span><b class="sh-badge is-info">2</b></div>' +
            '<div class="sh-foot"><div class="sh-btn" data-btn="submit">Submit App</div>' +
              '<div class="sh-note"><u>Fix blockers</u> to submit your app.</div></div>' +
          '</div>' +
        '</div></div>' +
        '<div class="sh-p">' +
          '<div class="sh-p-head"><div><div class="sh-p-title">Submission Summary</div>' +
            '<div class="sh-p-sub">Here\u2019s what you need to submit your app.</div></div><img src="' + BASE + 'close.svg" alt=""></div>' +
          '<div class="sh-tabs"><div class="sh-tab is-sel" data-tab="block">Blockers (' + N + ')</div><div class="sh-tab" data-tab="rec">Recommendations (2)</div></div>' +
          '<div class="sh-items" data-l="rec" hidden>' + recs + '</div>' +
          '<div class="sh-items" data-l="block">' + cards +
            '<div class="sh-empty"><div class="sh-empty-img"><img src="' + BASE + 'success.svg" alt=""></div>' +
              '<div class="sh-empty-t">You don\u2019t have any blockers!</div><div class="sh-empty-d">Nice, you can submit your app now.</div><div class="sh-btn is-on sh-btn-m">Submit App</div></div>' +
          '</div>' +
        '</div>' +
      '</div>';

    var stage = root.querySelector('.sh-stage'), w = root.querySelector('.sh-w'), inner = root.querySelector('.sh-in');
    var $ = function (s) { return root.querySelector(s); };
    var badge = $('[data-b="block"]'), btn = $('[data-btn="submit"]'), note = $('.sh-note');
    var panel = $('.sh-p'), tab = $('[data-tab="block"]'), empty = $('.sh-empty');
    var cardEls = [].slice.call(root.querySelectorAll('[data-l="block"] .sh-card'));
    var tabRec = $('[data-tab="rec"]');
    function list(name) {
      root.querySelectorAll('.sh-items').forEach(function (l) { l.hidden = l.dataset.l !== name; });
      tab.classList.toggle('is-sel', name === 'block');
      tabRec.classList.toggle('is-sel', name === 'rec');
    }

    // Widget plus panel (708px in Figma pixels) take 58% of the hero width; the stage is as tall as the hero
    function scale() {
      var k = root.clientWidth * 0.58 / 708;
      stage.style.setProperty('--sh-s', k);
      stage.style.setProperty('--sh-h', (root.clientHeight / k) + 'px');
    }
    scale();
    if (window.ResizeObserver) new ResizeObserver(scale).observe(root); else window.addEventListener('resize', scale);

    function fit() { w.style.height = inner.offsetHeight + 'px'; }
    // Re-measure when the content changes size (fonts loading, the note folding away)
    if (window.ResizeObserver) new ResizeObserver(fit).observe(inner);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    function pane(name) {
      root.querySelectorAll('.sh-pane').forEach(function (p) { p.hidden = p.dataset.p !== name; });
      w.classList.toggle('is-open', !!name);
      fit();
    }

    // Pause while off screen or in a background tab
    var visible = !window.IntersectionObserver, waiters = [];
    function setVisible(v) { visible = v; if (v) waiters.splice(0).forEach(function (f) { f(); }); }
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { setVisible(e[0].isIntersecting && !document.hidden); }, { threshold: 0.15 }).observe(root);
    document.addEventListener('visibilitychange', function () { setVisible(!document.hidden); });
    function sleep(ms) {
      return new Promise(function (res) {
        var left = ms, last = Date.now();
        (function tick() {
          if (!visible) { waiters.push(function () { last = Date.now(); tick(); }); return; }
          var now = Date.now(); left -= now - last; last = now;
          if (left <= 0) res(); else setTimeout(tick, Math.min(left, 100));
        })();
      });
    }

    function reset() {
      badge.textContent = String(N); badge.classList.remove('is-ok');
      btn.classList.remove('is-on'); note.classList.remove('is-gone');
      pane(null);
      panel.classList.remove('is-on'); empty.classList.remove('is-on');
      tab.textContent = 'Blockers (' + N + ')';
      list('block');
      cardEls.forEach(function (c) { c.classList.remove('is-fixed'); c.style.height = ''; });
    }

    reset();
    requestAnimationFrame(function () { root.classList.add('is-in'); });

    // Everything changes on its own, no cursor
    async function loop() {
      for (;;) {
        await sleep(700);
        // 1. The widget opens with its blockers and the checklist panel slides in
        pane('check');
        panel.classList.add('is-on');
        await sleep(1000);
        // 2. Blockers get fixed, one by one: the card leaves the list and both counts drop
        for (var n = N - 1; n >= 0; n--) {
          var card = cardEls[N - 1 - n];
          card.style.height = card.offsetHeight + 'px';
          void card.offsetHeight;
          card.classList.add('is-fixed');
          tab.textContent = 'Blockers (' + n + ')';
          if (n === 0) empty.classList.add('is-on');
          badge.textContent = String(n);
          badge.classList.add('is-tick');
          if (n === 0) badge.classList.add('is-ok');
          await sleep(120);
          badge.classList.remove('is-tick');
          await sleep(n === 0 ? 300 : 420);
        }
        // 3. Submit becomes available
        note.classList.add('is-gone');
        btn.classList.add('is-on');
        await sleep(1300);
        // 4. The panel switches to the Recommendations tab
        list('rec');
        await sleep(1900);
        // 5. Start over from the closed widget
        stage.classList.add('is-fade');
        await sleep(350);
        reset();
        await sleep(120);
        stage.classList.remove('is-fade');
      }
    }
    loop();
  }

  // Desktop only, with motion allowed. Otherwise (phones, reduced motion, or a script error) the still hero image shows
  function start() {
    var mq = window.matchMedia('(min-width: 769px)');
    function go() {
      if (!mq.matches) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      document.querySelectorAll('[data-submit-hero]:not(.is-built)').forEach(function (el) {
        if (el.dataset.shStarted) return;
        el.dataset.shStarted = '1';
        try { init(el); el.classList.add('is-built'); } catch (e) { el.innerHTML = ''; }
      });
    }
    go();
    if (mq.addEventListener) mq.addEventListener('change', go);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
