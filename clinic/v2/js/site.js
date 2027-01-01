/* Edgbaston Wellness Clinic, redesigned draft. No dependencies. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };

  /* Colour preview (draft only): Navy or Teal, remembered */
  (function () {
    var buttons = document.querySelectorAll('[data-theme-set]');
    if (!buttons.length) return;
    function show(id) {
      document.documentElement.setAttribute('data-theme', id);
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-theme-set') === id)); });
    }
    show(document.documentElement.getAttribute('data-theme') || 'navy');
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-theme-set');
        show(id);
        try { localStorage.setItem('clinic-theme', id); } catch (e) {}
      });
    });
  })();

  /* Keyboard focus inside an embedded frame: Chrome never matches :focus on the frame, so mark its wrapper */
  (function () {
    var marked = null;
    function clear() { if (marked) { marked.classList.remove('has-frame-focus'); marked = null; } }
    window.addEventListener('blur', function () {
      setTimeout(function () {
        var a = document.activeElement;
        clear();
        if (a && a.tagName === 'IFRAME' && a.parentElement) { marked = a.parentElement; marked.classList.add('has-frame-focus'); }
      }, 0);
    });
    window.addEventListener('focus', clear);
    document.addEventListener('keydown', function (e) { if (e.key === 'Tab') clear(); }, true);
  })();

  /* Menu on small screens */
  (function () {
    var toggle = document.querySelector('.nav-toggle'), nav = $('site-nav');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
    });
  })();

  /* Treatments: area filter and search, together */
  (function () {
    var input = $('tr-search'), status = $('tr-status'), tabs = $('area-filter');
    if (!input) return;
    var groups = Array.prototype.slice.call(document.querySelectorAll('[data-group]'));
    var buttons = tabs ? Array.prototype.slice.call(tabs.querySelectorAll('button[data-area]')) : [];
    var area = 'all';
    function run() {
      var q = input.value.trim().toLowerCase(), shown = 0;
      groups.forEach(function (g) {
        var inArea = area === 'all' || g.getAttribute('data-area') === area, any = false;
        g.querySelectorAll('[data-name]').forEach(function (row) {
          var hit = inArea && (!q || row.getAttribute('data-name').indexOf(q) !== -1);
          row.hidden = !hit;
          if (hit) { any = true; shown++; }
        });
        g.classList.toggle('is-empty', !any);
      });
      if (!q) { status.textContent = ''; return; }
      status.textContent = shown
        ? shown + (shown === 1 ? ' treatment found' : ' treatments found') + (area === 'all' ? '' : ' in this area')
        : (area === 'all' ? 'Nothing found. Try a shorter word, or call the clinic.' : 'Nothing found in this area. Choose All to search every treatment, or call the clinic.');
    }
    function choose(id, hash) {
      area = buttons.some(function (b) { return b.getAttribute('data-area') === id; }) ? id : 'all';
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-area') === area)); });
      run();
      if (hash && window.history && history.replaceState) history.replaceState(null, '', area === 'all' ? location.pathname + location.search : '#' + area);
    }
    if (tabs) {
      tabs.addEventListener('click', function (e) { var b = e.target.closest('button[data-area]'); if (b) choose(b.getAttribute('data-area'), true); });
      window.addEventListener('hashchange', function () { choose(location.hash.slice(1), false); });
    }
    input.addEventListener('input', run);
    choose(location.hash.slice(1), false);
  })();

  /* WhatsApp menu */
  (function () {
    var fab = $('wa-fab'), panel = $('wa-panel'), close = $('wa-close');
    if (!fab || !panel) return;
    function set(open) {
      panel.hidden = !open;
      fab.setAttribute('aria-expanded', String(open));
      if (open) { var first = panel.querySelector('a'); if (first) first.focus(); } else { fab.focus(); }
    }
    fab.addEventListener('click', function () { set(panel.hidden); });
    close.addEventListener('click', function () { set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) set(false); });
    document.addEventListener('click', function (e) {
      if (!panel.hidden && !$('wa').contains(e.target)) { panel.hidden = true; fab.setAttribute('aria-expanded', 'false'); }
    });
  })();

  /* Forms that post nowhere yet (draft): say so, send nothing */
  [['callback', 'callback-status', 'Thanks, we have your details. A member of the team will call you back.'],
   ['signup-form', 'signup-status', 'Thanks, you are on the list.'],
   ['request-form', 'request-status', 'Thanks, your request has been received. The team will be in touch to confirm your appointment.']].forEach(function (f) {
    var form = $(f[0]);
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = $(f[1]);
      if (!form.checkValidity()) { form.reportValidity(); return; }
      form.reset();
      status.textContent = f[2];
      status.hidden = false;
    });
  });

  /* Cliniko tells the page how tall its booking content is */
  (function () {
    var frame = $('book-iframe');
    if (!frame) return;
    window.addEventListener('message', function (e) {
      if (e.origin !== 'https://ihealthcare-solutions.uk1.cliniko.com') return;
      var m = typeof e.data === 'string' && e.data.match(/^cliniko-bookings-resize:(\d+)/);
      if (m) frame.style.height = Math.max(520, parseInt(m[1], 10) + 24) + 'px';
    });
  })();
})();
