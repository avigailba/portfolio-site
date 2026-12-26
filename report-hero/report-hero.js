/* AI Review Reporting hero, still of the Report modal (draft, 2026-12-26), from her Figma file "Reviews Page - Developers Apps".
   On the App Reviews page, the developer opens a spam review's menu, picks Report review, chooses
   "Spam or Advertising" in the Report modal and sends it. The toast confirms, the row shows Reported,
   then the report comes back approved (the AI check and the account manager's decision happen behind
   the scenes, as in the Figma "Reported review accepted" frame): the row goes gray and can be deleted.
   The spam review is row 5 in Figma; here it sits second so it is in view. */
(function () {
  var BASE = (document.currentScript && document.currentScript.src.replace(/[^/]*$/, '')) || '../report-hero/';
  var W = 1587;
  function img(n, cls) { return '<img' + (cls ? ' class="' + cls + '"' : '') + ' src="' + BASE + n + '" alt="">'; }

  function row(r) {
    return '<div class="rr-row rr-tr"' + (r.key ? ' data-row="' + r.key + '"' : '') + '>' +
      '<div class="rr-c1 rr-app">' + img(r.icon) + '<span class="rr-ellip">' + r.app + '</span></div>' +
      '<div class="rr-c2 rr-rate">' + img('star.svg') + '<span>' + r.rate + '</span></div>' +
      '<div class="rr-c3"><b class="rr-ellip">' + r.title + '</b><div class="rr-ellip rr-muted">' + r.text + '</div></div>' +
      '<div class="rr-c4"><div class="rr-ellip">' + r.user + '</div><div class="rr-ellip rr-muted">' + r.id + '</div></div>' +
      '<div class="rr-c5">' + r.date + '</div>' +
      '<div class="rr-c6">2</div>' +
      '<div class="rr-c7" data-status>' + (r.status || '') + '</div>' +
      '<div class="rr-act"><div class="rr-ico" data-more>' + img('more.svg') + '</div>' +
        '<div class="rr-ico" data-trash>' + img('trash.svg') + '</div></div>' +
    '</div>';
  }
  var REPLIED = '<span class="rr-badge is-replied">Replied</span>';
  var REASONS = [
    ['Incoherent Content', 'Random or meaningless text.'],
    ['Irrelevant Reviews', 'Feedback unrelated to your app.'],
    ['Spam or Advertising', 'Promotions of external content.'],
    ['Offensive Language', 'Profanity, hate speech, or threats.'],
    ['Personal Information', 'Sensitive data like phone numbers or emails.'],
    ['Platform-Specific Issues', 'Problems with Wix, not your app.']
  ];

  function init(root) {
    var sort = img('sort.svg');
    var header =
      '<div class="rr-hd"><div class="rr-hd-l">' +
        '<div class="rr-logo">' + img('hd-logo-wix.svg', 'rr-logo-w') + img('hd-logo-studio.svg', 'rr-logo-s') + '</div><i class="rr-hd-div"></i>' +
        '<div class="rr-ws"><span>BS</span>' + img('hd-chevron.svg') + '</div><i class="rr-hd-div"></i>' +
        '<div class="rr-hd-site">All Sites' + img('hd-chevron.svg') + '</div><i class="rr-hd-div"></i>' +
        '<div class="rr-hd-nav"><span>Resources</span><span>Community</span><span>Help</span></div></div>' +
        '<div class="rr-hd-r">' + img('hd-chat.svg') + img('hd-bell.svg') + img('hd-promote.svg') + '<i class="rr-hd-div is-short"></i>' +
        '<div class="rr-acc">' + img('hd-avatar.png', 'rr-av') + img('hd-chevron.svg') + '</div></div></div>';
    function nav(icon, label, chev) { return '<div class="rr-nav">' + (icon ? img(icon) : '') + '<span>' + label + '</span>' + (chev ? img(chev) : '') + '</div>'; }
    function sub(label, cls, chev) { return '<div class="rr-sub-i' + (cls ? ' ' + cls : '') + '"><span>' + label + '</span>' + (chev ? img(chev) : '') + '</div>'; }
    var sidebar =
      '<div class="rr-sb">' +
        '<div class="rr-sb-h"><b>Monster</b><div>Role: owner</div><span class="rr-creator">' + img('sb-diamond.svg') + 'creator' + img('sb-diamond.svg') + '</span></div>' +
        '<div class="rr-sb-g">' + nav('', 'Discover') + '</div><i class="rr-sb-div"></i>' +
        '<div class="rr-sb-g">' + nav('sb-sites.svg', 'Sites') + nav('sb-apps.svg', 'Apps') + nav('sb-templates.svg', 'Custom templates') + nav('sb-mobile.svg', 'Branded mobile apps') + '</div><i class="rr-sb-div"></i>' +
        '<div class="rr-sb-g">' + nav('', 'Site client experience', 'sb-chevron-right.svg') + nav('', 'Site Billing &amp; subscriptions', 'sb-chevron-right.svg') + nav('', 'CRM tools', 'sb-chevron-right.svg') + '</div><i class="rr-sb-div"></i>' +
        '<div class="rr-sb-g">' + nav('', 'Markets management', 'sb-chevron-up.svg') + sub('Apps', '', 'sb-chevron-up-sm.svg') +
          sub('App reviews', 'is-l2 is-on') + sub('App statistics', 'is-l2') + sub('App users', 'is-l2') + sub('App sales &amp; coupons', 'is-l2') +
          sub('Templates', '', 'sb-chevron-right-sm.svg') + sub('Services', '', 'sb-chevron-right-sm.svg') + '</div>' +
      '</div>';
    var page = header + sidebar + '<div class="rr-main">' +
      '<div class="rr-head"><div class="rr-title">App Reviews</div>' +
        '<div class="rr-sub">Keep track of your app reviews and rating shown in the App Market. Reply quickly to build trust. <span>How to manage reviews</span></div></div>' +
      '<div class="rr-tabs"><div class="rr-tab">Overview</div><div class="rr-tab is-on">All Reviews (6)</div></div>' +
      '<div class="rr-card">' +
        '<div class="rr-tool"><div class="rr-pill">All apps' + img('chevron.svg') + '</div><div class="rr-pill">All reviews' + img('chevron.svg') + '</div>' +
          '<div class="rr-tool-r"><div class="rr-btn is-ghost">' + img('filter.svg') + 'Filter</div><div class="rr-ico">' + img('export.svg') + '</div>' +
          '<div class="rr-search">' + img('search.svg') + 'Search...</div></div></div>' +
        '<div class="rr-row rr-th"><div class="rr-c1">App' + sort + '</div><div class="rr-c2">Rating' + sort + '</div><div class="rr-c3">Review</div>' +
          '<div class="rr-c4">User &amp;<br>instance ID ' + img('info.svg') + '</div><div class="rr-c5">Date' + sort + '</div><div class="rr-c6">Helpful' + sort + '</div><div class="rr-c7">Status</div></div>' +
        row({ key: 'spam', icon: 'app-instagram.png', app: 'SnapPrint', rate: 5, title: 'Best deal ever!!!', text: 'Want more customers? Visit www.superdealz4u-shop.com', user: 'deals4unow', id: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6', date: 'Dec 15, 2023' }) +
        row({ icon: 'app-reviews-pro.png', app: 'Reviews Pro', rate: 4, title: 'Nice', text: 'I recommend it', user: 'TINA', id: 'q7r8s9t0-u1v2-w3x4-y5z6-a7b8c9d0e1f2', date: 'Dec 14, 2023', status: REPLIED }) +
        row({ icon: 'app-reviews-pro.png', app: 'Reviews Pro', rate: 3, title: 'It\u2019s ok...', text: 'Was able to print the export feature and then', user: 'JJOP', id: 'g3h4i5j6-k7l8-m9n0-o1p2-q3r4s5t6u7v8', date: 'Dec 13, 2023', status: REPLIED }) +
        row({ icon: 'app-instagram.png', app: 'SnapPrint', rate: 4, title: 'Just fine.', text: 'It\u2019s quite user-friendly. I like it', user: 'LIONKING', id: 'w9x0y1z2-a3b4-c5d6-e7f8-g9h0i1j2k3l4', date: 'Dec 12, 2023', status: REPLIED }) +
        row({ icon: 'app-instagram.png', app: 'SnapPrint', rate: 1, title: 'SFFSDSFFDSFSDFSFDSFDSFSDFDSFSDFDSFDFSDF', text: 'www.facebook.com/thisisaspamcomment', user: 'John Doe', id: 'm5n6o7p8-q9r0-s1t2-u3v4-w5x6y7z8a9b0', date: 'Dec 11, 2023', status: '<span class="rr-badge is-reported">Reported</span>' }) +
        row({ icon: 'app-calculator.png', app: 'Calculator Pro', rate: 4, title: 'JUST WOW!', text: '-', user: 'Bags4u', id: 'c1d2e3f4-g5h6-i7j8-k9l0-m1n2o3p4q5r6', date: 'Dec 10, 2023', status: '<span class="rr-badge is-pending">Pending Reply</span>' }) +
      '</div></div>' +
      '<div class="rr-pop" data-pop><div class="rr-pop-b">' +
        '<div class="rr-mi" data-report>' + img('flag.svg') + 'Report review</div>' +
        '<div class="rr-mi">' + img('external.svg') + 'View in App Market</div>' +
        '<div class="rr-mi">' + img('copy.svg') + 'Copy instance ID</div>' +
      '</div><div class="rr-pop-p">' + img('pointer.svg') + '</div></div>' +
      '<div class="rr-tip" data-tip>The reported review is removed from the App Market. You can delete it from the reviews table.<u>Delete review</u></div>' +
      '<div class="rr-ov"></div>' +
      '<div class="rr-modal">' +
        '<div class="rr-mh"><div class="rr-mh-t"><b>Report review of \u201cSnapPrint\u201d</b>' +
          '<div>Remove this review from your reviews section. Our team will review your report and respond. <span>Learn more</span></div></div>' +
          '<div class="rr-mh-x">' + img('close.svg') + '</div></div>' +
        '<div class="rr-mc">' +
          '<div class="rr-field"><div class="rr-label">Let us know why you\u2019re reporting this review.</div>' +
            '<div class="rr-in" data-in><span data-val data-ph="Choose a reason"></span>' + img('chevron.svg') + '</div>' +
            '<div class="rr-help">The person who wrote the review won\u2019t see this.</div>' +
            '<div class="rr-list" data-list>' + REASONS.map(function (r, i) { return '<div class="rr-li" data-li="' + i + '"><div>' + r[0] + '</div><span>' + r[1] + '</span></div>'; }).join('') + '</div>' +
          '</div>' +
          '<div class="rr-rev"><div class="rr-stars">' + img('star.svg') + img('star.svg') + img('star.svg') + img('star.svg') + img('star.svg') + '</div>' +
            '<div class="rr-rev-t">Best deal ever!!!</div>' +
            '<div class="rr-rev-by">By <u>deals4unow</u> on December 15, 2023</div>' +
            '<div class="rr-rev-b">Want more customers? Visit www.superdealz4u-shop.com for cheap followers and free gift cards. Limited time offer, click the link now and use code FREEDEAL at checkout!!!</div></div>' +
        '</div>' +
        '<div class="rr-mf"><div class="rr-btn is-ghost">Cancel</div><div class="rr-btn is-primary" data-send><span class="rr-btn-t">Send Report</span><i class="rr-spin"></i></div></div>' +
      '</div>' +
      '<div class="rr-toast" data-toast>' + img('toast-check.svg') + '<div>Review reported. Our team will let you know if we need any additional information.</div><i>' + img('toast-close.svg') + '</i></div>';
    root.innerHTML = '<div class="rr-stage"><div class="rr-page">' + page + '</div></div>';

    var stage = root.querySelector('.rr-stage');
    var $ = function (s) { return root.querySelector(s); };
    var pageEl = $('.rr-page'), spam = $('[data-row="spam"]'), more = spam.querySelector('[data-more]'), status = spam.querySelector('[data-status]');
    var appImg = spam.querySelector('.rr-app img');
    var pop = $('[data-pop]'), report = $('[data-report]'), tip = $('[data-tip]');
    var input = $('[data-in]'), val = $('[data-val]'), list = $('[data-list]'), pick = $('[data-li="2"]'), send = $('[data-send]'), toast = $('[data-toast]');

    var modal = $('.rr-modal');
    function scale() {
      var k = root.clientWidth / W;
      stage.style.setProperty('--rr-s', k);
      stage.style.setProperty('--rr-h', (root.clientHeight / k) + 'px');
    }
    scale();
    if (window.ResizeObserver) new ResizeObserver(scale).observe(root); else window.addEventListener('resize', scale);

    // Place the row menu left of the spam row's menu button, and the tooltip above its status badge
    function place() {
      var p = pageEl.getBoundingClientRect(), b = more.getBoundingClientRect(), k = p.width / pageEl.offsetWidth;
      pop.style.left = ((b.left - p.left) / k - 236 - 6) + 'px';
      pop.style.top = ((b.top - p.top) / k + 15 - pop.offsetHeight / 2) + 'px';
    }
    function placeTip() {
      var p = pageEl.getBoundingClientRect(), b = status.getBoundingClientRect(), k = p.width / pageEl.offsetWidth;
      tip.style.left = ((b.left - p.left) / k + 50 - 120) + 'px';
      tip.style.top = ((b.top - p.top) / k + 6 - tip.offsetHeight - 10) + 'px';
    }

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
    async function press(el) { el.classList.add('is-press'); await sleep(180); el.classList.remove('is-press'); }

    function reset() {
      pageEl.classList.remove('is-modal');
      spam.classList.remove('is-hover', 'is-approved');
      appImg.src = BASE + 'app-instagram.png';
      status.innerHTML = '';
      [pop, tip, list, toast].forEach(function (e) { e.classList.remove('is-on'); });
      [report, pick].forEach(function (e) { e.classList.remove('is-hover'); });
      input.classList.remove('is-focus'); val.textContent = '';
      send.classList.remove('is-busy');
    }
    reset();

    // Still: Figma frame "Report review modal - not replied" (node 1449:54584) with the reason chosen,
    // worded as in the "Report review modal loader" frame (node 1451:39400)
    // Center the modal in the area under the Wix Studio header, as in Figma
    function center() {
      // Visible part only: the frame runs off the bottom of the hero
      var free = stage.offsetHeight - pageEl.offsetTop - 48;
      modal.style.top = (48 + Math.max(12, (free - modal.offsetHeight) / 2)) + 'px';
    }
    function still() {
      pageEl.classList.add('is-modal');
      center();
      if (window.ResizeObserver) new ResizeObserver(center).observe(root);
      val.textContent = 'Spam or advertising';
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(still); else still();
  }

  function start() {
    var mq = window.matchMedia('(min-width: 769px)');
    function go() {
      if (!mq.matches) return;
      document.querySelectorAll('[data-report-hero]:not(.is-built)').forEach(function (el) {
        if (el.dataset.rrStarted) return;
        el.dataset.rrStarted = '1';
        try { init(el); el.classList.add('is-built'); } catch (e) { el.innerHTML = ''; }
      });
    }
    go();
    if (mq.addEventListener) mq.addEventListener('change', go);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
