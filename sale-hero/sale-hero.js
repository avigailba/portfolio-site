/* Developer Sale hero, "Create a sale, then the pricing page" (2026-12-25), from Figma.
   Sales page, Create a Sale is pressed, the Create a Sale page opens and its details fill in,
   Save goes back to the Sales page with the saved notification and the new sale in the table,
   then the app's pricing page shows the sale on the Premium plan (tag, new price, old price crossed out).
   No Join Wix Sale banner: the Figma "Sale created success" frame has none, and it keeps the table in view.
   Upgrades column left out (no exact counts). */
(function () {
  var BASE = (document.currentScript && document.currentScript.src.replace(/[^/]*$/, '')) || '../sale-hero/';
  var W = 988;
  var NAME = 'Weekend sale';

  function cells(c) {
    return '<div class="sb-c1"><div class="sb-name">' + c.name + '</div></div>' +
      '<div class="sb-c2">' + c.off + '</div>' +
      '<div class="sb-c3"><div class="sb-ellip">Premium, Silver, Advanced</div><div class="sb-muted">' + c.cycles + '</div></div>' +
      '<div class="sb-c4"><div>' + c.from + '</div><div>' + c.to + '</div></div>' +
      '<div class="sb-c5"><span class="sb-badge ' + c.cls + '">' + c.status + '</span></div>' +
      '<div class="sb-cx">' + (c.more ? '<div class="sb-more"><img src="' + BASE + 'more.svg" alt=""></div>' : '') + '</div>';
  }
  function img(n, cls) { return '<img' + (cls ? ' class="' + cls + '"' : '') + ' src="' + BASE + n + '" alt="">'; }
  // A form field. f: label, w (width), req, counter, prefix, ph (placeholder), key, kind ('text' | 'num' | 'drop' | 'date'), help
  function field(f) {
    var end = f.kind === 'drop' ? img('chevron-down.svg') : f.kind === 'num' ? '<span class="sb-tick">' + img('ticker-up.svg') + img('ticker-down.svg') + '</span>' : '';
    return '<div class="sb-f" style="' + (f.w ? 'width:' + f.w + 'px' : 'flex:1') + '">' +
      '<div class="sb-f-l">' + f.label + (f.req ? img('asterisk.svg') : '') + (f.counter ? '<em data-counter>0/20</em>' : '') + '</div>' +
      '<div class="sb-in" data-in="' + f.key + '">' + (f.kind === 'date' ? img('calendar.svg', 'sb-cal') : '') +
        (f.prefix ? '<span class="sb-pre">' + f.prefix + '</span>' : '') +
        '<span class="sb-v" data-v="' + f.key + '" data-ph="' + (f.ph || '') + '"></span>' + end + '</div>' +
      (f.help ? '<div class="sb-help">' + f.help + '</div>' : '') + '</div>';
  }

  function plan(name, whole, cents) {
    return '<div class="sa-plan"><div class="sa-pname">' + name + '</div>' +
      '<div class="sa-amt"><span class="sa-cur">\u20ac</span><span class="sa-num">' + whole + '</span><span class="sa-dec"><span>' + cents + '</span><span>/mo</span></span></div>' +
      '<div class="sa-was"></div><div class="sa-vat">Price includes VAT</div><div class="sa-btn is-ghost">Select</div></div>';
  }

  function init(root) {
    var sort = img('sort-up.svg');
    var list =
      '<div class="sb-scr" data-s="list">' +
        '<div class="sb-toast" data-toast><i></i>\u201c' + NAME + '\u201d saved.</div>' +
        '<div class="sb-head"><div class="sb-head-t"><div class="sb-title">Sales</div>' +
          '<div class="sb-sub">Attract new users with limited-time deals applied automatically at checkout. <span>How does it work?</span></div></div>' +
          '<div class="sb-acts"><div class="sb-btn">Join Wix Sale</div>' +
          '<div class="sb-btn is-primary is-ico" data-create>' + img('plus.svg') + 'Create a Sale</div></div></div>' +
        '<div class="sb-table">' +
          '<div class="sb-tool"><div class="sb-tool-t">All sales<span class="sb-count" data-count>1</span></div>' +
            '<div class="sb-tool-r"><div class="sb-btn is-sm">' + img('filter.svg') + 'Filter</div>' +
            '<div class="sb-search">' + img('search.svg') + 'Search...</div></div></div>' +
          '<div class="sb-row sb-th"><div class="sb-c1">Name' + sort + '</div><div class="sb-c2">Discount' + sort + '</div>' +
            '<div class="sb-c3">Applied to' + sort + '</div><div class="sb-c4">Duration' + sort + '</div><div class="sb-c5">Status' + sort + '</div><div class="sb-cx"></div></div>' +
          '<div class="sb-tr-wrap is-new" data-new><div class="sb-row sb-tr">' +
            cells({ name: NAME, off: '20%', cycles: 'Yearly and First month', from: 'Oct 1, 2024', to: 'Oct 3, 2024', cls: 'is-active', status: 'Active', more: true }) + '</div></div>' +
          '<div class="sb-tr-wrap"><div class="sb-row sb-tr">' +
            cells({ name: 'Christmas sale', off: '30%', cycles: 'Yearly and 12 months', from: 'Dec 24, 2021', to: 'Dec 30, 2021', cls: 'is-ended', status: 'Sale ended' }) + '</div></div>' +
        '</div>' +
      '</div>';
    var create =
      '<div class="sb-scr" data-s="create"><div class="sb-cscroll">' +
        '<div class="sb-crumbs"><div>Sales</div>' + img('crumb.svg') + '<div><b>Create a Sale</b></div></div>' +
        '<div class="sb-ctitle"><div class="sb-back">' + img('back.svg') + '</div>' +
          '<div class="sb-head-t"><div class="sb-title">Create a Sale</div>' +
            '<div class="sb-sub">Offer limited-time discounts on specific plans without a promo code.<br>Once the sale is saved, you will be able to edit it or end it at any time. <span>Learn More</span></div></div>' +
          '<div class="sb-acts"><div class="sb-btn">Cancel</div><div class="sb-btn is-primary" data-save>Save</div></div></div>' +
        '<div class="sb-card"><div class="sb-card-h"><div class="sb-card-t">Basic info</div></div><div class="sb-card-b">' +
          field({ label: 'Sale name', w: 310, req: true, counter: true, ph: 'e.g., Summer Sale 2023', key: 'name', help: 'Only you see this name.' }) +
          field({ label: 'Discount amount', w: 105, req: true, prefix: '%', key: 'off', kind: 'num' }) +
        '</div></div>' +
        '<div class="sb-card"><div class="sb-card-h"><div class="sb-card-t">Sale conditions</div>' +
          '<div class="sb-card-s">Select the plans, billing cycles and dates that are included in this sale.</div></div><div class="sb-card-b">' +
          field({ label: 'Plans', w: 441, req: true, ph: 'Select plans', key: 'plans', kind: 'drop', help: 'Sales can be applied to recurring and usage-based plans.' }) +
          field({ label: 'Billing cycle (recurring plans only)', ph: 'Select', key: 'cycle', kind: 'drop' }) +
          field({ label: 'Monthly discount applies to', ph: 'Select', key: 'month', kind: 'drop' }) +
          '<div style="display:flex;gap:12px;width:100%">' +
            field({ label: 'Start date', w: 216, ph: 'Select date', key: 'start', kind: 'date' }) +
            field({ label: 'End date', w: 216, ph: 'Select date', key: 'end', kind: 'date' }) +
          '</div>' +
        '</div></div>' +
      '</div></div>';
    var pricing =
      '<div class="sa-pick" data-pick>' +
        '<div class="sa-steps"><b>1. Select a Plan</b><span>2. Select a Billing Cycle</span><span>3. Complete Your Purchase</span></div>' +
        '<div class="sa-pick-t">Upgrade Your App Today</div>' +
        '<div class="sa-plans">' +
          plan('Pro', '11', '19') +
          '<div class="sa-plan is-pop"><div class="sa-pop">Popular</div><div class="sa-tag" data-tag>-20%</div><div class="sa-pname">Premium</div>' +
            '<div class="sa-amt" data-amt><span class="sa-cur">\u20ac</span><span class="sa-num" data-num>10</span><span class="sa-dec"><span>00</span><span>/mo</span></span></div>' +
            '<div class="sa-was" data-was>\u20ac10.00</div><div class="sa-vat">Price includes VAT</div><div class="sa-btn">Select</div></div>' +
          plan('Basic', '4', '00') +
        '</div>' +
      '</div>';
    root.innerHTML = '<div class="sb-stage"><div class="sb-page">' + list + create + '</div>' + pricing + '</div>';

    var stage = root.querySelector('.sb-stage');
    var $ = function (s) { return root.querySelector(s); };
    var page = $('.sb-page'), scroller = $('.sb-cscroll'), createBtn = $('[data-create]'), saveBtn = $('[data-save]');
    var toast = $('[data-toast]'), newRow = $('[data-new]'), count = $('[data-count]'), counter = $('[data-counter]');
    var pickCard = $('[data-pick]'), tag = $('[data-tag]'), amt = $('[data-amt]'), num = $('[data-num]'), was = $('[data-was]');
    function restart(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
    function input(k) { return root.querySelector('[data-in="' + k + '"]'); }
    function val(k) { return root.querySelector('[data-v="' + k + '"]'); }

    function scale() {
      var k = root.clientWidth * 0.86 / W;
      stage.style.setProperty('--sb-s', k);
      stage.style.setProperty('--sb-h', (root.clientHeight / k) + 'px');
    }
    scale();
    if (window.ResizeObserver) new ResizeObserver(scale).observe(root); else window.addEventListener('resize', scale);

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
    async function press(btn) { btn.classList.add('is-press'); await sleep(180); btn.classList.remove('is-press'); }
    async function type(k, text, ms) {
      var v = val(k), box = input(k);
      box.classList.add('is-focus'); v.classList.add('is-caret');
      for (var i = 1; i <= text.length; i++) {
        v.textContent = text.slice(0, i);
        if (k === 'name') counter.textContent = i + '/20';
        await sleep(ms);
      }
      await sleep(120);
      box.classList.remove('is-focus'); v.classList.remove('is-caret');
    }
    async function pick(k, text) {
      var box = input(k);
      box.classList.add('is-focus');
      await sleep(160);
      val(k).textContent = text;
      await sleep(200);
      box.classList.remove('is-focus');
    }

    function reset() {
      page.classList.remove('is-create', 'is-dim');
      pickCard.classList.remove('is-on');
      [tag, was].forEach(function (e) { e.classList.remove('is-on'); });
      amt.classList.remove('is-swap'); num.textContent = '10';
      scroller.style.transform = '';
      toast.classList.remove('is-on');
      newRow.classList.remove('is-settled'); newRow.style.height = '';
      count.textContent = '1'; counter.textContent = '0/20';
      root.querySelectorAll('.sb-v').forEach(function (v) { v.textContent = ''; v.classList.remove('is-caret'); });
      root.querySelectorAll('.sb-in').forEach(function (b) { b.classList.remove('is-focus'); });
    }
    reset();

    async function loop() {
      for (;;) {
        await sleep(900);
        // 1. Create a Sale opens the Create a Sale page
        await press(createBtn);
        page.classList.add('is-create');
        await sleep(550);
        // 2. Basic info: the name and the discount
        await type('name', NAME, 55);
        await type('off', '20', 120);
        // 3. Sale conditions: plans, billing cycles and dates
        // Scroll just enough to bring the last card's bottom into view
        var card = input('start').closest('.sb-card');
        scroller.style.transform = 'translateY(-' + Math.max(0, card.offsetTop + card.offsetHeight + 24 - page.clientHeight + 40) + 'px)';
        await sleep(650);
        await pick('plans', 'Premium, Silver, Advanced');
        await pick('cycle', 'Yearly and monthly');
        await pick('month', 'First month');
        await pick('start', 'Oct 1, 2024');
        await pick('end', 'Oct 3, 2024');
        await sleep(250);
        scroller.style.transform = '';
        await sleep(600);
        // 4. Save: back to the Sales page with the saved notification and the new sale
        await press(saveBtn);
        page.classList.remove('is-create');
        toast.classList.add('is-on');
        await sleep(250);
        newRow.style.height = newRow.firstChild.offsetHeight + 'px';
        count.textContent = '2';
        count.classList.add('is-tick'); setTimeout(function () { count.classList.remove('is-tick'); }, 140);
        await sleep(500);
        newRow.classList.add('is-settled');
        await sleep(1400);
        // 5. The app's pricing page: the Premium plan shows the sale price, the old price crossed out
        page.classList.add('is-dim');
        pickCard.classList.add('is-on');
        await sleep(650);
        tag.classList.add('is-on');
        num.textContent = '8';
        restart(amt, 'is-swap');
        was.classList.add('is-on');
        await sleep(2600);
        // 6. Start over
        stage.classList.add('is-fade');
        await sleep(350);
        var anim = root.querySelectorAll('.sb-scr, .sb-cscroll, .sb-toast, .sb-tr-wrap, .sa-pick, .sa-was');
        anim.forEach(function (e) { e.style.transition = 'none'; });
        reset();
        void root.offsetHeight;
        anim.forEach(function (e) { e.style.transition = ''; });
        await sleep(120);
        stage.classList.remove('is-fade');
      }
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(loop); else loop();
  }

  function start() {
    var mq = window.matchMedia('(min-width: 769px)');
    function go() {
      if (!mq.matches) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      document.querySelectorAll('[data-sale-hero]:not(.is-built)').forEach(function (el) {
        if (el.dataset.scStarted) return;
        el.dataset.scStarted = '1';
        try { init(el); el.classList.add('is-built'); } catch (e) { el.innerHTML = ''; }
      });
    }
    go();
    if (mq.addEventListener) mq.addEventListener('change', go);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
