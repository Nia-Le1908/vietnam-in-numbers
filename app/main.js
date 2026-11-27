// Vietnam in Numbers — routing and controls.
// Hash routes: #/ (overview), #/economy, #/economy/2024 (year),
// #/people, #/provinces, #/provinces/ha-noi (detail), #/reports.
// The year switcher and the province table work by re-rendering only
// the part they own, so an open search box never loses focus.

(function () {
  'use strict';

  var ROUTES = [
    { pattern: /^#\/$/, view: 'overview', nav: 'overview' },
    { pattern: /^#\/economy(?:\/(\d{4}))?$/, view: 'economy', nav: 'economy' },
    { pattern: /^#\/people$/, view: 'people', nav: 'people' },
    { pattern: /^#\/provinces(?:\/([a-z0-9-]+))?$/, view: 'provinces', nav: 'provinces' },
    { pattern: /^#\/reports$/, view: 'reports', nav: 'reports' }
  ];

  var state = {
    year: 2025,
    provQuery: '',
    provSort: 'pop',
    provDir: -1,
    selectedSlug: null
  };

  var viewEl, navLinks;

  // Exposed for debugging and for the screenshot/verification tooling:
  // the live state the controls mutate.
  window.__vnState = state;

  function parseRoute() {
    var hash = window.location.hash || '#/';
    for (var i = 0; i < ROUTES.length; i++) {
      var m = hash.match(ROUTES[i].pattern);
      if (m) return { route: ROUTES[i], param: m[1] || null };
    }
    return { route: ROUTES[0], param: null };
  }

  function render() {
    var parsed = parseRoute();
    var route = parsed.route;
    if (route.view === 'economy' && parsed.param) {
      var y = parseInt(parsed.param, 10);
      if (window.VN.YEARS[y]) state.year = y;
    }
    if (route.view === 'provinces') {
      state.selectedSlug = parsed.param &&
        window.Views.provinceBySlug(parsed.param) ? parsed.param : null;
    } else {
      state.selectedSlug = null;
    }
    navLinks.forEach(function (a) {
      var on = a.getAttribute('data-nav') === route.nav;
      if (on) a.classList.add('active'); else a.classList.remove('active');
    });
    var html;
    if (route.view === 'overview') html = window.Views.renderOverview();
    else if (route.view === 'economy') html = window.Views.renderEconomy(state);
    else if (route.view === 'people') html = window.Views.renderPeople();
    else if (route.view === 'provinces') html = window.Views.renderProvinces(state);
    else html = window.Views.renderReports();
    viewEl.innerHTML = html;
    window.scrollTo(0, 0);
    document.title = 'Vietnam in Numbers — ' + route.nav.charAt(0).toUpperCase() + route.nav.slice(1);
    window.__shotReady = true;
  }

  function refreshProvinceTable() {
    var wrap = document.getElementById('prov-table-wrap');
    if (wrap) wrap.innerHTML = window.Views.provinceTableHtml(state);
  }

  function refreshProvinceDetail() {
    var wrap = document.getElementById('prov-detail-wrap');
    if (wrap) wrap.innerHTML = window.Views.provinceDetailHtml(state);
    var rows = viewEl.querySelectorAll('tr[data-slug]');
    rows.forEach(function (tr) {
      if (tr.getAttribute('data-slug') === state.selectedSlug) tr.classList.add('sel');
      else tr.classList.remove('sel');
    });
  }

  function onClick(ev) {
    var t = ev.target;
    var yearBtn = t.closest ? t.closest('[data-year]') : null;
    if (yearBtn) {
      var y = parseInt(yearBtn.getAttribute('data-year'), 10);
      if (window.VN.YEARS[y]) {
        state.year = y;
        viewEl.innerHTML = window.Views.renderEconomy(state);
        window.__shotReady = true;
      }
      return;
    }
    var sortBtn = t.closest ? t.closest('[data-sort]') : null;
    if (sortBtn) {
      var key = sortBtn.getAttribute('data-sort');
      if (state.provSort === key) state.provDir = -state.provDir;
      else { state.provSort = key; state.provDir = key === 'name' ? 1 : -1; }
      refreshProvinceTable();
      return;
    }
    var row = t.closest ? t.closest('tr[data-slug]') : null;
    if (row) {
      var slug = row.getAttribute('data-slug');
      state.selectedSlug = slug;
      refreshProvinceDetail();
      var detail = document.getElementById('prov-detail');
      if (detail) detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }
    var clear = t.closest ? t.closest('[data-action="clear-province"]') : null;
    if (clear) {
      state.selectedSlug = null;
      refreshProvinceDetail();
      return;
    }
  }

  function onInput(ev) {
    if (ev.target && ev.target.id === 'prov-search') {
      state.provQuery = ev.target.value;
      refreshProvinceTable();
    }
  }

  function boot() {
    viewEl = document.getElementById('view');
    navLinks = Array.prototype.slice.call(document.querySelectorAll('nav.main a'));
    document.addEventListener('click', onClick);
    document.addEventListener('input', onInput);
    window.addEventListener('hashchange', render);
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
