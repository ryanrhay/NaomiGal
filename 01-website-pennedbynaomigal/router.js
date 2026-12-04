/* Real, pasteable URLs for every section.
   Two modes, chosen automatically:
   • PATH mode  — the page is served as a directory root (Vercel, or any host
                  that rewrites unknown paths to index.html). URLs look like
                  /hostages and /rehenes.
   • HASH mode  — the page is opened as a file (…/index.html, local preview,
                  file://). URLs look like …/index.html#hostages.
   Both modes accept the English and the Spanish slug, so a link that was
   mailed in one language keeps working in the other. */
(function () {
  "use strict";

  // route key, English slug, Spanish slug
  var ROUTES = [
    ['home',       '',            ''],
    ['hostages',   'hostages',    'rehenes'],
    ['about',      'about',       'sobre-mi'],
    ['foundation', 'foundation',  'fundacion'],
    ['speaking',   'appearances', 'agenda'],
    ['news',       'press',       'prensa'],
    ['story',      'story',       'historia']
  ];

  var TITLES = {
    home:       ['Naomi Gal · heARTist', 'Naomi Gal · heARTist'],
    hostages:   ['Every name, every status · Naomi Gal', 'Cada nombre, cada situación · Naomi Gal'],
    about:      ['About Naomi Gal', 'Sobre Naomi Gal'],
    foundation: ['heARTwork Foundation · Naomi Gal', 'Fundación heARTwork · Naomi Gal'],
    speaking:   ['Appearances · Naomi Gal', 'Agenda · Naomi Gal'],
    news:       ['Press · Naomi Gal', 'Prensa · Naomi Gal'],
    story:      ['A story · Naomi Gal', 'Una historia · Naomi Gal']
  };

  var SITE = 'https://pennedbynaomigal.com';

  var keys = ROUTES.map(function (r) { return r[0]; });
  var lookup = {};
  ROUTES.forEach(function (r) {
    lookup[r[1]] = r[0];
    lookup[r[2]] = r[0];
    lookup[r[0]] = r[0];
  });

  var path = window.location.pathname;
  var FILE_MODE = /\.html?$/i.test(path) || window.location.protocol === 'file:';
  var BASE = path.replace(/[^/]*$/, '');           // directory the page lives in
  var FILE = FILE_MODE ? path.slice(BASE.length) : '';

  function lang() { return window.NG_LANG === 'es' ? 'es' : 'en'; }

  function slug(route) {
    var row = ROUTES.filter(function (r) { return r[0] === route; })[0];
    if (!row) return '';
    return lang() === 'es' ? row[2] : row[1];
  }

  /* A real href for a route — what the nav links carry, what a reader copies. */
  function href(route) {
    if (FILE_MODE) return BASE + FILE + '#' + (slug(route) || 'home');
    var s = slug(route);
    return BASE + s;
  }

  /* Absolute URL — for canonical / og:url / share buttons. */
  function absolute(route) {
    var s = slug(route);
    return SITE + '/' + s;
  }

  function current() {
    var raw;
    if (FILE_MODE) {
      raw = (window.location.hash || '').replace(/^#/, '');
    } else {
      raw = path.slice(BASE.length);
    }
    raw = decodeURIComponent(raw.replace(/^\/+|\/+$/g, '')).toLowerCase();
    if (!raw) return 'home';
    return lookup[raw] || 'home';
  }

  function push(route) {
    var url = href(route);
    if (FILE_MODE) { window.location.hash = slug(route) || 'home'; return; }
    if (window.location.pathname !== url) window.history.pushState({ route: route }, '', url);
  }

  /* Keep the head honest as the reader moves — matters for shared links and crawlers. */
  function syncHead(route) {
    var l = lang();
    var t = (TITLES[route] || TITLES.home)[l === 'es' ? 1 : 0];
    document.title = t;
    var set = function (sel, attr, val) {
      var el = document.querySelector(sel);
      if (el) el.setAttribute(attr, val);
    };
    set('link[rel="canonical"]', 'href', absolute(route));
    set('meta[property="og:url"]', 'content', absolute(route));
    set('meta[property="og:title"]', 'content', t);
    set('meta[name="twitter:title"]', 'content', t);
    document.documentElement.setAttribute('lang', l);
  }

  window.NG_Router = {
    routes: keys, href: href, absolute: absolute, current: current,
    push: push, syncHead: syncHead, slug: slug, fileMode: FILE_MODE
  };
})();
