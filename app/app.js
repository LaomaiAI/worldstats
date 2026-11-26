// WorldStats shared logic: formatting, SVG charts, tables, navigation.
// No network requests: everything renders from data.js in this folder.
(function () {
  "use strict";

  var DATA = window.COUNTRY_DATA || [];
  var WORLD = window.WORLD_DATA || {};
  var INDICATORS = window.INDICATORS || [];

  function byCode(code) {
    code = String(code || "").toUpperCase();
    for (var i = 0; i < DATA.length; i++) {
      if (DATA[i].code === code) return DATA[i];
    }
    return null;
  }

  function indicator(key) {
    for (var i = 0; i < INDICATORS.length; i++) {
      if (INDICATORS[i].key === key) return INDICATORS[i];
    }
    return null;
  }

  // Format a number with thousands separators and fixed decimals.
  function fmt(n, decimals) {
    if (n === null || n === undefined || isNaN(n)) return "-";
    return Number(n).toLocaleString("en-US", {
      minimumFractionDigits: decimals || 0,
      maximumFractionDigits: decimals || 0
    });
  }

  // Format a raw indicator value for display.
  function fmtValue(key, value) {
    var ind = indicator(key);
    var d = ind ? ind.decimals : 0;
    if (key === "population" || key === "gdp") return fmt(value, d);
    return fmt(value, d);
  }

  // Escape text for safe insertion into HTML.
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // Read a query parameter (?c=USA).
  function query(name) {
    var m = new RegExp("[?&]" + name + "=([^&#]*)").exec(window.location.search);
    return m ? decodeURIComponent(m[1]) : null;
  }

  // Build a horizontal bar chart as inline SVG.
  // rows: [{label, value, display, tone}]  tone: "accent" | "alt" | "dim"
  // Returns an SVG string. Width is fluid (viewBox 640 wide).
  function barChart(rows, opts) {
    opts = opts || {};
    var W = 640;
    var labelW = opts.labelW || 92;
    var rowH = opts.rowH || 30;
    var gap = opts.gap || 6;
    var max = 0;
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].value > max) max = rows[i].value;
    }
    if (max <= 0) max = 1;
    var plotW = W - labelW - 78;
    var H = rows.length * (rowH + gap) + 8;
    var out = [];
    out.push('<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Bar chart">');
    for (var r = 0; r < rows.length; r++) {
      var y = 8 + r * (rowH + gap);
      var w = Math.max(2, Math.round(rows[r].value / max * plotW));
      var tone = rows[r].tone === "alt" ? "bar-fill alt" : (rows[r].tone === "dim" ? "bar-fill dim" : "bar-fill");
      out.push('<text class="bar-label" x="0" y="' + (y + rowH / 2 + 4) + '">' + esc(rows[r].label) + '</text>');
      out.push('<rect class="bar-track" x="' + labelW + '" y="' + y + '" width="' + plotW + '" height="' + rowH + '" rx="4"></rect>');
      out.push('<rect class="' + tone + '" x="' + labelW + '" y="' + y + '" width="' + w + '" height="' + rowH + '" rx="4"></rect>');
      out.push('<text class="bar-value" x="' + (labelW + plotW + 8) + '" y="' + (y + rowH / 2 + 4) + '">' + esc(rows[r].display) + '</text>');
    }
    out.push('</svg>');
    return out.join("");
  }

  // Render a country link cell (code chip + name).
  function countryLink(c) {
    return '<a href="country.html?c=' + c.code + '"><span class="code-chip">' + c.code +
      '</span><span class="country-cell">' + esc(c.name) + '</span></a>';
  }

  // Render a sortable rankings table into an element.
  // columns: [{key, label}] where key is an indicator key or "density".
  function renderTable(el, rows, columns, opts) {
    opts = opts || {};
    var sortKey = opts.sortKey || "population";
    var sortDir = opts.sortDir || -1;
    var sorted = rows.slice().sort(function (a, b) {
      var av = valueOf(a, sortKey), bv = valueOf(b, sortKey);
      if (av === bv) return a.name < b.name ? -1 : 1;
      return (av - bv) * sortDir;
    });
    var html = ['<div class="scroll-x"><table class="data"><thead><tr><th>#</th><th>Country</th>'];
    for (var i = 0; i < columns.length; i++) {
      var col = columns[i];
      var cls = 'sortable num' + (col.key === sortKey ? ' sorted' : '');
      var arrow = col.key === sortKey ? (sortDir === -1 ? ' &#9660;' : ' &#9650;') : '';
      html.push('<th class="' + cls + '" data-key="' + col.key + '">' + esc(col.label) + arrow + '</th>');
    }
    html.push('</tr></thead><tbody>');
    for (var r = 0; r < sorted.length; r++) {
      var c = sorted[r];
      html.push('<tr><td><span class="rank-num">' + (r + 1) + '</span></td><td>' + countryLink(c) + '</td>');
      for (var j = 0; j < columns.length; j++) {
        var v = valueOf(c, columns[j].key);
        html.push('<td class="num">' + fmt(v, decimalsFor(columns[j].key)) + '</td>');
      }
      html.push('</tr>');
    }
    html.push('</tbody></table></div>');
    el.innerHTML = html.join("");
    var heads = el.querySelectorAll('th.sortable');
    for (var h = 0; h < heads.length; h++) {
      heads[h].addEventListener('click', function () {
        var k = this.getAttribute('data-key');
        var dir = (k === sortKey) ? -sortDir : -1;
        renderTable(el, rows, columns, { sortKey: k, sortDir: dir });
      });
    }
  }

  function valueOf(c, key) {
    if (key === "density") return window.DENSITY(c);
    return c[key];
  }

  function decimalsFor(key) {
    if (key === "density") return 0;
    var ind = indicator(key);
    return ind ? ind.decimals : 0;
  }

  // Mark the current page in the top nav.
  function markNav(page) {
    var links = document.querySelectorAll('nav.main a');
    for (var i = 0; i < links.length; i++) {
      if (links[i].getAttribute('data-page') === page) links[i].classList.add('on');
    }
  }

  // Shared header and footer HTML, so every page carries the same chrome.
  function headerHTML() {
    return '<header class="site"><div class="wrap"><div class="bar">' +
      '<a class="logo" href="index.html">World<span>Stats</span></a>' +
      '<nav class="main">' +
      '<a data-page="home" href="index.html">Home</a>' +
      '<a data-page="rankings" href="rankings.html">Rankings</a>' +
      '<a data-page="compare" href="compare.html">Compare</a>' +
      '<a data-page="indicators" href="indicators.html">Indicators</a>' +
      '<a data-page="methodology" href="methodology.html">Sources &amp; method</a>' +
      '</nav></div></div></header>';
  }

  function footerHTML() {
    return '<footer class="site"><div class="wrap"><div class="cols">' +
      '<div><b>WorldStats</b> - National statistics, clearly presented.<br>' +
      'Figures: World Bank World Development Indicators and UN World Population Prospects, 2023 (rounded). CO2: 2022.</div>' +
      '<div>12 countries &middot; 10 indicators<br>Built as static files - works offline in any browser.</div>' +
      '</div></footer>';
  }

  function mountChrome(page) {
    var h = document.getElementById('site-header');
    if (h) h.outerHTML = headerHTML();
    var f = document.getElementById('site-footer');
    if (f) f.outerHTML = footerHTML();
    markNav(page);
  }

  window.WS = {
    data: DATA, world: WORLD, indicators: INDICATORS,
    DENSITY: window.DENSITY,
    byCode: byCode, indicator: indicator, fmt: fmt, fmtValue: fmtValue,
    esc: esc, query: query, barChart: barChart, countryLink: countryLink,
    renderTable: renderTable, valueOf: valueOf, mountChrome: mountChrome
  };
})();
