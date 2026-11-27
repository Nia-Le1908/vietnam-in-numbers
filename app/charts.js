// Vietnam in Numbers — small hand-rolled SVG charts.
// No library: each function takes plain data and returns an SVG string.
// All charts are deterministic (same data, same markup) and labelled
// with the same figures the tables show, so chart and table always agree.

(function () {
  'use strict';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // 1,234,567 — plain comma grouping, no locale surprises.
  function commas(n) {
    var parts = String(n).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function niceMax(max) {
    // Round the axis ceiling up to a tidy step.
    if (max <= 0) return 1;
    var pow = Math.pow(10, Math.floor(Math.log10(max)));
    var norm = max / pow;
    var step = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10;
    return step * pow;
  }

  // Vertical bars. opts: labels[], values[], format(v), color, height,
  // valueOnTop (bool), yLabel (string shown at top-left).
  function barChart(opts) {
    var w = 640, h = opts.height || 260, padL = 44, padB = 30, padT = 26, padR = 10;
    var max = niceMax(Math.max.apply(null, opts.values) * 1.08);
    var innerW = w - padL - padR, innerH = h - padT - padB;
    var n = opts.values.length, slot = innerW / n, bw = Math.min(64, slot * 0.58);
    var out = [];
    out.push('<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(opts.aria || 'Bar chart') + '">');
    if (opts.yLabel) {
      out.push('<text x="' + padL + '" y="14" font-size="11" fill="#5d6577">' + esc(opts.yLabel) + '</text>');
    }
    var ticks = 4;
    for (var t = 0; t <= ticks; t++) {
      var y = padT + innerH - (innerH * t / ticks);
      var val = max * t / ticks;
      out.push('<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + y.toFixed(1) + '" stroke="#e7e1cd" stroke-width="1"/>');
      out.push('<text x="' + (padL - 6) + '" y="' + (y + 4).toFixed(1) + '" font-size="11" fill="#5d6577" text-anchor="end">' + esc(opts.format ? opts.format(val) : commas(Math.round(val))) + '</text>');
    }
    for (var i = 0; i < n; i++) {
      var bh = innerH * opts.values[i] / max;
      var x = padL + i * slot + (slot - bw) / 2;
      var y2 = padT + innerH - bh;
      out.push('<rect x="' + x.toFixed(1) + '" y="' + y2.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="3" fill="' + (opts.colors ? opts.colors[i % opts.colors.length] : opts.color || '#2b3a8f') + '"/>');
      if (opts.valueOnTop !== false) {
        out.push('<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (y2 - 6).toFixed(1) + '" font-size="12.5" font-weight="700" fill="#1d2433" text-anchor="middle">' + esc(opts.format ? opts.format(opts.values[i]) : commas(opts.values[i])) + '</text>');
      }
      out.push('<text x="' + (padL + i * slot + slot / 2).toFixed(1) + '" y="' + (h - 8) + '" font-size="12" fill="#5d6577" text-anchor="middle">' + esc(opts.labels[i]) + '</text>');
    }
    out.push('<line x1="' + padL + '" y1="' + (padT + innerH) + '" x2="' + (w - padR) + '" y2="' + (padT + innerH) + '" stroke="#c9c2a8" stroke-width="1.5"/>');
    out.push('</svg>');
    return out.join('');
  }

  // Lines over the same years. opts: labels[], series[{name, values, color}],
  // format(v), height, yLabel, aria.
  function lineChart(opts) {
    var w = 640, h = opts.height || 260, padL = 48, padB = 30, padT = 26, padR = 16;
    var all = [];
    opts.series.forEach(function (s) { all = all.concat(s.values); });
    var max = niceMax(Math.max.apply(null, all) * 1.06);
    var min = 0;
    var innerW = w - padL - padR, innerH = h - padT - padB;
    var n = opts.labels.length;
    function px(i) { return padL + innerW * i / (n - 1); }
    function py(v) { return padT + innerH - innerH * (v - min) / (max - min); }
    var out = [];
    out.push('<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(opts.aria || 'Line chart') + '">');
    if (opts.yLabel) {
      out.push('<text x="' + padL + '" y="14" font-size="11" fill="#5d6577">' + esc(opts.yLabel) + '</text>');
    }
    var ticks = 4;
    for (var t = 0; t <= ticks; t++) {
      var y = padT + innerH - (innerH * t / ticks);
      var val = max * t / ticks;
      out.push('<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + y.toFixed(1) + '" stroke="#e7e1cd" stroke-width="1"/>');
      out.push('<text x="' + (padL - 6) + '" y="' + (y + 4).toFixed(1) + '" font-size="11" fill="#5d6577" text-anchor="end">' + esc(opts.format ? opts.format(val) : commas(Math.round(val))) + '</text>');
    }
    opts.series.forEach(function (s) {
      var d = s.values.map(function (v, i) {
        return (i === 0 ? 'M' : 'L') + px(i).toFixed(1) + ' ' + py(v).toFixed(1);
      }).join(' ');
      out.push('<path d="' + d + '" fill="none" stroke="' + s.color + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>');
      s.values.forEach(function (v, i) {
        out.push('<circle cx="' + px(i).toFixed(1) + '" cy="' + py(v).toFixed(1) + '" r="4" fill="#fffdf7" stroke="' + s.color + '" stroke-width="2.5"/>');
      });
      var li = s.values.length - 1;
      out.push('<text x="' + (px(li) + 8).toFixed(1) + '" y="' + (py(s.values[li]) + 4).toFixed(1) + '" font-size="12" font-weight="700" fill="' + s.color + '">' + esc(opts.format ? opts.format(s.values[li]) : commas(s.values[li])) + '</text>');
    });
    for (var i = 0; i < n; i++) {
      out.push('<text x="' + px(i).toFixed(1) + '" y="' + (h - 8) + '" font-size="12" fill="#5d6577" text-anchor="middle">' + esc(opts.labels[i]) + '</text>');
    }
    out.push('<line x1="' + padL + '" y1="' + (padT + innerH) + '" x2="' + (w - padR) + '" y2="' + (padT + innerH) + '" stroke="#c9c2a8" stroke-width="1.5"/>');
    out.push('</svg>');
    return out.join('');
  }

  // Donut. parts: [{label, value, color}]. The centre shows the total.
  // Returns { svg, legend } so the caller can lay the legend out in HTML.
  function donutChart(parts, opts) {
    opts = opts || {};
    var size = opts.size || 220, r = size / 2, thick = opts.thick || 34;
    var total = parts.reduce(function (a, p) { return a + p.value; }, 0);
    var cx = r, cy = r, rad = r - thick / 2 - 2;
    var start = -Math.PI / 2;
    var segs = parts.map(function (p) {
      var frac = p.value / total;
      var end = start + frac * Math.PI * 2;
      var large = frac > 0.5 ? 1 : 0;
      var x1 = cx + rad * Math.cos(start), y1 = cy + rad * Math.sin(start);
      var x2 = cx + rad * Math.cos(end), y2 = cy + rad * Math.sin(end);
      var d = 'M ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
        ' A ' + rad + ' ' + rad + ' 0 ' + large + ' 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1);
      start = end;
      return '<path d="' + d + '" fill="none" stroke="' + p.color + '" stroke-width="' + thick + '"/>';
    }).join('');
    var svg = '<svg viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="' + esc(opts.aria || 'Donut chart') + '">' +
      segs +
      '<text x="' + cx + '" y="' + (cy - 2) + '" font-size="24" font-weight="700" fill="#20265e" text-anchor="middle" font-family="Georgia, serif">' + esc(opts.center || commas(Math.round(total))) + '</text>' +
      '<text x="' + cx + '" y="' + (cy + 18) + '" font-size="11.5" fill="#5d6577" text-anchor="middle">' + esc(opts.centerLabel || 'total') + '</text>' +
      '</svg>';
    var legend = parts.map(function (p) {
      return '<div><span class="sw" style="background:' + p.color + '"></span>' +
        esc(p.label) + ' — <b>' + (opts.format ? opts.format(p.value) : p.value) + '</b></div>';
    }).join('');
    return { svg: svg, legend: legend };
  }

  // Horizontal bars for shares. rows: [{label, value, color}].
  // value is a percent; the bar scale is 0-100.
  function hbarChart(rows, opts) {
    opts = opts || {};
    var w = 640, rowH = 34, padL = 132, padR = 56, padT = 6;
    var h = padT + rows.length * rowH + 8;
    var innerW = w - padL - padR;
    var out = [];
    out.push('<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(opts.aria || 'Horizontal bar chart') + '">');
    rows.forEach(function (row, i) {
      var y = padT + i * rowH;
      var bw = innerW * row.value / 100;
      out.push('<text x="' + (padL - 10) + '" y="' + (y + 19) + '" font-size="13" fill="#1d2433" text-anchor="end">' + esc(row.label) + '</text>');
      out.push('<rect x="' + padL + '" y="' + (y + 6) + '" width="' + Math.max(bw, 2).toFixed(1) + '" height="18" rx="3" fill="' + row.color + '"/>');
      var shown = row.display !== undefined ? row.display : (opts.format ? opts.format(row.value) : row.value + '%');
      out.push('<text x="' + (padL + bw + 8).toFixed(1) + '" y="' + (y + 20) + '" font-size="13" font-weight="700" fill="#1d2433">' + esc(shown) + '</text>');
    });
    out.push('</svg>');
    return out.join('');
  }

  window.Charts = {
    esc: esc, commas: commas,
    barChart: barChart, lineChart: lineChart,
    donutChart: donutChart, hbarChart: hbarChart
  };
})();
