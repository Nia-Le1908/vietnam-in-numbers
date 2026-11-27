// Vietnam in Numbers — one render function per route.
// Each function takes the shared state and returns an HTML string for
// #view. Nothing here fetches anything: every figure comes from VN
// (app/data.js), so the page works with no network at all.

(function () {
  'use strict';

  var C = window.Charts;
  var INDIGO = '#2b3a8f', RED = '#c8102e', TEAL = '#0e7c66',
      AMBER = '#b97e0e', SLATE = '#64748b';
  var SECTOR_COLORS = [TEAL, INDIGO, RED, AMBER];

  function esc(s) { return C.esc(s); }

  function usdB(v) { return '$' + v.toFixed(1) + 'B'; }
  function usd(v) { return '$' + C.commas(v); }
  function pct(v, dp) { return v.toFixed(dp === undefined ? 2 : dp) + '%'; }
  function vndT(v) { return 'VND ' + C.commas(v) + ' trillion'; }
  function popM(v) { return v.toFixed(1) + ' million'; }

  function yearData(year) { return window.VN.YEARS[year]; }
  function tradeBalance(year) {
    var y = yearData(year);
    return +(y.exports - y.imports).toFixed(1);
  }

  function statCard(label, valueHtml, desc, source) {
    return '<div class="card"><div class="k">' + esc(label) + '</div>' +
      '<div class="v">' + valueHtml + '</div>' +
      '<div class="d">' + desc + '</div>' +
      '<div class="s">' + esc(source) + '</div></div>';
  }

  function sectionHead(kicker, title, note) {
    return '<p class="kicker">' + esc(kicker) + '</p>' +
      '<h2 class="sec">' + title + '</h2>' +
      (note ? '<p class="sec-note">' + note + '</p>' : '');
  }

  function yearList() { return [2021, 2022, 2023, 2024, 2025]; }

  function growthChartHtml() {
    var years = yearList();
    var values = years.map(function (y) { return yearData(y).growth; });
    var colors = years.map(function (y) { return y === 2025 ? RED : INDIGO; });
    return C.barChart({
      labels: years.map(String), values: values, colors: colors,
      format: function (v) { return v.toFixed(2) + '%'; },
      yLabel: 'GDP growth, % year on year',
      aria: 'GDP growth by year, 2021 to 2025'
    });
  }

  function tradeChartHtml() {
    var years = yearList();
    return C.lineChart({
      labels: years.map(String),
      series: [
        { name: 'Exports', values: years.map(function (y) { return yearData(y).exports; }), color: INDIGO },
        { name: 'Imports', values: years.map(function (y) { return yearData(y).imports; }), color: RED }
      ],
      format: function (v) { return '$' + Math.round(v) + 'B'; },
      yLabel: 'Goods trade, USD billion',
      aria: 'Exports and imports of goods, 2021 to 2025'
    });
  }

  function sectorDonutHtml(year) {
    var y = yearData(year);
    var parts = window.VN.SECTORS.map(function (name, i) {
      return { label: name, value: y.structure[i], color: SECTOR_COLORS[i] };
    });
    var d = C.donutChart(parts, {
      center: '100', centerLabel: '% of GDP',
      format: function (v) { return v.toFixed(2) + '%'; },
      aria: 'GDP by sector in ' + year
    });
    return '<div class="chart-box"><p class="cap">What the economy is made of — ' + year + '</p>' +
      '<p class="cap-sub">Share of GDP at current prices. Source: NSO, ' + year + ' release.</p>' +
      '<div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">' +
      '<div style="flex:0 0 210px">' + d.svg + '</div>' +
      '<div class="legend" style="flex:1 1 220px;flex-direction:column;gap:6px;display:flex">' + d.legend + '</div>' +
      '</div></div>';
  }

  function sectorTableHtml(year) {
    var y = yearData(year);
    var rows = window.VN.SECTORS.map(function (name, i) {
      // Taxes less subsidies has a share of GDP but no separate real
      // growth rate published, so its growth cell is a dash, not a zero.
      var growth = y.sectorGrowth[i] === undefined ? '—'
        : (y.sectorGrowth[i] >= 0 ? '+' : '') + pct(y.sectorGrowth[i]);
      return '<tr><td>' + esc(name) + '</td><td class="num">' + pct(y.structure[i]) + '</td>' +
        '<td class="num">' + growth + '</td></tr>';
    }).join('');
    var contrib = y.growthContribution
      ? '<p class="footnote">In ' + year + ', services drove just over half of all growth (' +
        pct(y.growthContribution[2], 2) + ' of it), industry and construction ' +
        pct(y.growthContribution[1], 2) + ', agriculture ' +
        pct(y.growthContribution[0], 2) + '. Source: NSO.</p>'
      : '';
    return '<div class="chart-box"><p class="cap">Sectors in ' + year + '</p>' +
      '<p class="cap-sub">Share of GDP and real growth of each sector.</p>' +
      '<div class="table-wrap" style="border:0"><table>' +
      '<thead><tr><th>Sector</th><th class="num">Share of GDP</th><th class="num">Growth</th></tr></thead>' +
      '<tbody>' + rows + '</tbody></table></div>' + contrib + '</div>';
  }

  function yearSwitcherHtml(state, base) {
    var btns = yearList().map(function (y) {
      return '<button type="button" data-year="' + y + '"' + (y === state.year ? ' class="on"' : '') + '>' + y + '</button>';
    }).join('');
    return '<div class="switcher"><span class="lbl">Year</span>' + btns +
      '<span class="count">Every figure on this page is for the year shown.</span></div>';
  }

  // ---------------- Overview ----------------

  function renderOverview() {
    var y = yearData(2025);
    var top5 = window.VN.PROVINCES.slice(0, 5);
    var maxPop = top5[0].pop;
    var provBars = C.hbarChart(top5.map(function (p) {
      return {
        label: p.name, value: p.pop / maxPop * 100, color: INDIGO,
        display: (p.pop / 1e6).toFixed(1) + 'M'
      };
    }), { aria: 'Five largest provinces by population' });

    var cards = [
      statCard('Population', '102.3<small>M</small>', 'Average population, 2025', 'NSO, Q4 & 2025 report'),
      statCard('GDP', '$514<small>B</small>', 'VND 12,848 trillion at current prices', 'NSO, 2025'),
      statCard('GDP growth', '8.02<small>%</small>', 'Second-fastest year since 2011', 'NSO, 2025'),
      statCard('GDP per capita', '$5,026', 'Up $326 on 2024', 'NSO, 2025'),
      statCard('Exports of goods', '$475.0<small>B</small>', 'Up 17.0% on 2024', 'GSO / Customs, 2025'),
      statCard('Imports of goods', '$455.0<small>B</small>', 'Trade surplus: about $20.0B', 'GSO / Customs, 2025'),
      statCard('Consumer prices', '+3.31<small>%</small>', 'Average CPI, 2025', 'NSO, 2025'),
      statCard('Unemployment', '2.22<small>%</small>', 'Annual average, 2025', 'NSO, 2025')
    ].join('');

    return '<div class="hero"><p class="kicker">Socialist Republic of Viet Nam</p>' +
      '<h1>Viet Nam, <span class="accent">in numbers.</span></h1>' +
      '<p class="lede">One hundred and two million people, a $514 billion economy, and $930 billion ' +
      'of goods trade in a year — every figure here carries its year and its ' +
      'source, so you can check it.</p>' +
      '<p class="meta">Latest full year: 2025 · Sources: National Statistics Office (NSO), ' +
      'General Department of Customs, UNDP · Updated January 2026</p></div>' +

      '<section class="block"><h2 class="sec"><span class="rule">■</span> 2025 at a glance</h2>' +
      '<p class="sec-note">The latest year the NSO has published in full. Pick a year on the ' +
      'Economy page to see 2021–2024 the same way.</p>' +
      '<div class="grid">' + cards + '</div></section>' +

      '<section class="block"><h2 class="sec"><span class="rule">■</span> Growth, year by year</h2>' +
      '<p class="sec-note">Real GDP growth. The 2021–2022 rebound, the 2023 slowdown, and the ' +
      'return to 8% in 2025 — the second-highest rate of 2011–2025.</p>' +
      '<div class="chart-box">' + growthChartHtml() + '</div></section>' +

      '<section class="block"><div class="two-col">' +
      '<div><h2 class="sec"><span class="rule">■</span> Where people live</h2>' +
      '<p class="sec-note">The five largest provinces and cities hold 36.9 million people — ' +
      'more than a third of the country. Full table: Provinces.</p>' +
      '<div class="chart-box">' + provBars +
      '<p class="footnote">Population: administrative counts published with the 1 July 2025 ' +
      'merger (Ministry of Home Affairs). They count residents differently from the ' +
      'census-based national total of 101.3 million (2024) — see Provinces.</p></div></div>' +
      '<div><h2 class="sec"><span class="rule">■</span> Inside this site</h2>' +
      '<p class="sec-note">Four ways in, each one built from the same checked figures.</p>' +
      '<div class="card" style="margin-bottom:12px"><div class="k">Economy</div>' +
      '<div class="d">GDP, trade, investment and prices for 2021–2025, with a year switcher, ' +
      'sector shares and the six biggest trading partners.</div></div>' +
      '<div class="card" style="margin-bottom:12px"><div class="k">People</div>' +
      '<div class="d">Age, city and countryside, work and schooling — the 2024 picture, ' +
      'including the demographic dividend and the 1.91 fertility rate.</div></div>' +
      '<div class="card" style="margin-bottom:12px"><div class="k">Provinces</div>' +
      '<div class="d">All 34 provinces and cities after the 2025 merger: population, area, ' +
      'density and GRDP, searchable and sortable, with a detail card per place.</div></div>' +
      '<div class="card"><div class="k">Reports</div>' +
      '<div class="d">Four short reads drawn from the numbers — growth, trade, people and ' +
      'the map — plus a 2021–2025 summary table.</div></div>' +
      '</div></div></section>';
  }

  // ---------------- Economy ----------------

  function renderEconomy(state) {
    var year = state.year;
    var y = yearData(year);
    var bal = tradeBalance(year);
    var balHtml = (bal >= 0 ? '+' : '−') + usdB(Math.abs(bal));
    var balCls = bal >= 0 ? 'pos' : 'neg';

    var cards = [
      statCard('GDP', usdB(y.gdpUsd), vndT(y.gdpVnd) + ' at current prices', 'NSO, ' + year),
      statCard('GDP growth', pct(y.growth), 'Real growth, year on year', 'NSO, ' + year),
      statCard('GDP per capita', usd(y.perCapita), 'Up on the year before', 'NSO, ' + year),
      statCard('Exports', usdB(y.exports), 'Goods, FOB', 'GSO / Customs, ' + year),
      statCard('Imports', usdB(y.imports), 'Goods, CIF', 'GSO / Customs, ' + year),
      statCard('Trade balance', '<span class="' + balCls + '">' + balHtml + '</span>',
        bal >= 0 ? 'Surplus — exports minus imports' : 'Deficit — exports minus imports', 'Computed from the figures above'),
      statCard('FDI disbursed', usdB(y.fdiDisb), 'Foreign investment actually spent', 'NSO, ' + year),
      statCard('Consumer prices', '+' + pct(y.cpi), 'Average CPI, year on year', 'NSO, ' + year)
    ].join('');

    var partnerRows = window.VN.PARTNERS.map(function (p) {
      var b = +(p.exports - p.imports).toFixed(1);
      return '<tr><td>' + esc(p.name) + '</td><td class="num">' + usdB(p.exports) + '</td>' +
        '<td class="num">' + usdB(p.imports) + '</td>' +
        '<td class="num"><span class="' + (b >= 0 ? 'pos' : 'neg') + '">' +
        (b >= 0 ? '+' : '−') + usdB(Math.abs(b)) + '</span></td></tr>';
    }).join('');

    return '<div class="hero"><p class="kicker">Economy</p>' +
      '<h1>The economy in <span class="accent">' + year + '</span>.</h1>' +
      '<p class="lede">GDP, trade, investment and prices — switch the year and every figure ' +
      'on the page follows. All of it from the NSO annual releases.</p></div>' +

      yearSwitcherHtml(state, 'economy') +
      '<section class="block"><div class="grid">' + cards + '</div>' +
      '<p class="footnote">Also in ' + year + ': population ' + popM(y.pop) + ' · unemployment ' +
      pct(y.unemp) + ' (annual average) · FDI registered ' + usdB(y.fdiReg) + ' · ' +
      'GDP at current prices ' + vndT(y.gdpVnd) + '. Sources: NSO ' + year + ' release.</p></section>' +

      '<section class="block"><div class="two-col wide-left">' +
      sectorDonutHtml(year) + sectorTableHtml(year) +
      '</div></section>' +

      '<section class="block"><h2 class="sec"><span class="rule">■</span> Trade, 2021–2025</h2>' +
      '<p class="sec-note">Goods exports passed $400B for the first time in 2024 and reached ' +
      '$475.0B in 2025. The surplus has now run nine years in a row.</p>' +
      '<div class="chart-box"><div class="legend"><span><span class="sw" style="background:' + INDIGO + '"></span>Exports</span>' +
      '<span><span class="sw" style="background:' + RED + '"></span>Imports</span></div>' +
      tradeChartHtml() + '</div></section>' +

      '<section class="block"><h2 class="sec"><span class="rule">■</span> Who Viet Nam trades with — 2024</h2>' +
      '<p class="sec-note">The United States is the biggest export market; China is the biggest ' +
      'source of imports. The two balances almost mirror each other.</p>' +
      '<div class="table-wrap"><table>' +
      '<thead><tr><th>Partner</th><th class="num">Exports to</th><th class="num">Imports from</th><th class="num">Balance</th></tr></thead>' +
      '<tbody>' + partnerRows + '</tbody></table></div>' +
      '<p class="footnote">Source: GSO / General Department of Customs, 2024. Balances are ' +
      'computed from the rounded figures shown; the NSO published balances differ by at ' +
      'most $0.3B (United States +$104.6B, China −$83.7B, EU +$35.4B, Japan +$3.2B, ' +
      'South Korea −$30.7B, ASEAN −$9.9B). Phones and components were the largest export ' +
      'product at about $51.6B; 37 products each passed $1B and together made up 94.3% of exports.</p></section>' +

      '<section class="block"><h2 class="sec"><span class="rule">■</span> Investment</h2>' +
      '<p class="sec-note">Registered FDI has held near $38B for three years; what was actually ' +
      'spent rose every year of the series, to a record $27.6B in 2025.</p>' +
      '<div class="chart-box">' +
      C.barChart({
        labels: yearList().map(String),
        values: yearList().map(function (yy) { return yearData(yy).fdiDisb; }),
        colors: yearList().map(function (yy) { return yy === 2025 ? RED : TEAL; }),
        format: function (v) { return '$' + v.toFixed(1) + 'B'; },
        yLabel: 'FDI disbursed, USD billion',
        aria: 'FDI disbursed by year, 2021 to 2025'
      }) + '</div>' +
      '<p class="footnote">Source: NSO annual releases. Registered FDI 2021–2025: $31.2B, $27.7B, ' +
      '$36.6B, $38.2B, $38.4B.</p></section>';
  }

  // ---------------- People ----------------

  function renderPeople() {
    var p = window.VN.PEOPLE;
    var ageBars = C.hbarChart(p.ageGroups.map(function (g, i) {
      return { label: g.label, value: g.share, color: [TEAL, INDIGO, AMBER][i], display: g.share.toFixed(1) + '%' };
    }), { aria: 'Population by age group, 2024' });
    var placeBars = C.hbarChart([
      { label: 'Urban', value: p.urban.share, color: INDIGO, display: p.urban.share.toFixed(1) + '% · ' + p.urban.people.toFixed(1) + 'M people' },
      { label: 'Rural', value: p.rural.share, color: TEAL, display: p.rural.share.toFixed(1) + '% · ' + p.rural.people.toFixed(1) + 'M people' }
    ], { aria: 'Urban and rural population, 2024' });
    var empDonut = C.donutChart(
      window.VN.SECTORS.slice(0, 3).map(function (name, i) {
        return { label: name, value: p.employmentBySector[i], color: SECTOR_COLORS[i] };
      }),
      { center: '51.9', centerLabel: 'million employed', format: function (v) { return v.toFixed(1) + '%'; }, aria: 'Employment by sector, 2024' }
    );

    var cards = [
      statCard('Working age', '67.4<small>%</small>', 'Aged 15–64 — the demographic dividend', 'GSO intercensal survey, 2024'),
      statCard('Dependency ratio', '48.4', 'Dependants per 100 working-age people', 'Computed from the age shares'),
      statCard('Fertility rate', '1.91', 'Children per woman — below replacement (2.1)', 'GSO, 2024'),
      statCard('Life expectancy', '74.7<small> yrs</small>', 'At birth, 2024', 'GSO, 2024'),
      statCard('Sex ratio', '99.2', 'Males per 100 females', 'GSO, 2024'),
      statCard('Median age', '~33<small> yrs</small>', 'Half the country is younger, half older', 'UN World Population Prospects'),
      statCard('Labour force', '53.2<small>M</small>', 'People aged 15+ in work or looking', 'GSO labour report, 2024'),
      statCard('Avg. monthly income', '7.7<small>M VND</small>', 'Per employed worker, up 8.6% on 2023', 'GSO, 2024')
    ].join('');

    return '<div class="hero"><p class="kicker">People</p>' +
      '<h1>A young country, <span class="accent">getting older.</span></h1>' +
      '<p class="lede">Two in three Vietnamese are of working age, but fertility has fallen ' +
      'below replacement and the cities are still catching up with the countryside.</p>' +
      '<p class="meta">All figures 2024 unless noted · Sources: GSO, UNDP, UN</p></div>' +

      '<section class="block"><div class="grid">' + cards + '</div></section>' +

      '<section class="block"><div class="two-col">' +
      '<div class="chart-box"><p class="cap">Age structure — 2024</p>' +
      '<p class="cap-sub">Share of the population in each age band. Source: GSO intercensal survey.</p>' +
      ageBars +
      '<p class="footnote">Children and older people together are 32.6% of the population; ' +
      'for every 100 people of working age there are 48.4 dependants.</p></div>' +
      '<div class="chart-box"><p class="cap">City and countryside — 2024</p>' +
      '<p class="cap-sub">Share of the population. Source: GSO.</p>' +
      placeBars +
      '<p class="footnote">Viet Nam is still mostly rural: 62.3 million people live outside ' +
      'the cities, against 39.0 million in them.</p></div>' +
      '</div></section>' +

      '<section class="block"><div class="two-col wide-right">' +
      '<div class="chart-box"><p class="cap">Where people work — 2024</p>' +
      '<p class="cap-sub">Employment by sector, % of 51.9 million employed. Source: GSO.</p>' +
      '<div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">' +
      '<div style="flex:0 0 190px">' + empDonut.svg + '</div>' +
      '<div class="legend" style="flex:1 1 180px;flex-direction:column;gap:6px;display:flex">' + empDonut.legend + '</div>' +
      '</div>' +
      '<p class="footnote">Services now employ the most people (40.1%), ahead of industry and ' +
      'construction (33.4%) and agriculture (26.5%).</p></div>' +
      '<div><h2 class="sec"><span class="rule">■</span> Schooling</h2>' +
      '<p class="sec-note">The workforce is far more schooled than a generation ago — and ' +
      'still catching up with the region.</p>' +
      '<div class="grid two">' +
      statCard('Adult literacy', '95.8<small>%</small>', 'Aged 15 and over', 'UNDP / World Bank') +
      statCard('Mean schooling', '8.5<small> yrs</small>', 'Years of schooling, adults 25+', 'UNDP') +
      '</div>' +
      '<p class="footnote">Literacy among 15–60 year-olds reaches 99.1% at the basic level ' +
      '(Ministry of Education and Training, 2024).</p></div>' +
      '</div></section>';
  }

  // ---------------- Provinces ----------------

  function provinceBySlug(slug) {
    var found = null;
    window.VN.PROVINCES.forEach(function (p) { if (p.slug === slug) found = p; });
    return found;
  }

  function grdpPerCapita(p) {
    // VND trillion -> VND, divided by people, shown in million VND.
    return p.grdp * 1e12 / p.pop / 1e6;
  }

  function provinceDetailHtml(state) {
    var p = provinceBySlug(state.selectedSlug);
    if (!p) return '';
    var gdpShare = (p.grdp / 10915 * 100).toFixed(1);
    var nationalPop = window.VN.NATIONAL_POP_2024;
    var popShareNat = (p.pop / (nationalPop * 1e6) * 100).toFixed(1);
    return '<div class="detail" id="prov-detail"><button type="button" class="close" data-action="clear-province">Close ×</button>' +
      '<h3>' + esc(p.name) + '</h3>' +
      '<p class="tag">' + esc(p.kind) + ' · ' + esc(window.VN.REGIONS[p.region]) + ' · after the 1 July 2025 merger</p>' +
      '<div class="stats">' +
      '<div><div class="k">Population</div><div class="v">' + C.commas(p.pop) + '</div><div class="s">' + popShareNat + '% of the 2024 national total</div></div>' +
      '<div><div class="k">Area</div><div class="v">' + C.commas(p.area) + ' <small>km²</small></div><div class="s">' + (p.area / 331303 * 100).toFixed(1) + '% of the country</div></div>' +
      '<div><div class="k">Density</div><div class="v">' + C.commas(p.density) + '<small>/km²</small></div><div class="s">People per square kilometre</div></div>' +
      '<div><div class="k">GRDP (est.)</div><div class="v">' + C.commas(p.grdp) + ' <small>T VND</small></div><div class="s">' + gdpShare + '% of the 34 provinces’ estimated total</div></div>' +
      '</div>' +
      '<p style="margin:12px 0 0;font-size:13px;color:#dfe3f5">GRDP per person: about <b>' +
      grdpPerCapita(p).toFixed(0) + ' million VND</b> a year (rounded estimate). ' +
      'Population counts are administrative figures published with the merger; ' +
      'GRDP is a rounded 2024 estimate, not a published total.</p></div>';
  }

  function filteredProvinces(state) {
    var q = (state.provQuery || '').toLowerCase();
    var list = window.VN.PROVINCES.filter(function (p) {
      if (!q) return true;
      return p.name.toLowerCase().indexOf(q) !== -1 ||
        window.VN.REGIONS[p.region].toLowerCase().indexOf(q) !== -1 ||
        p.kind.toLowerCase().indexOf(q) !== -1;
    });
    var key = state.provSort || 'pop';
    var dir = state.provDir || -1;
    function val(p) {
      if (key === 'name') return p.name;
      if (key === 'grdpPc') return grdpPerCapita(p);
      return p[key];
    }
    list.sort(function (a, b) {
      var va = val(a), vb = val(b);
      if (typeof va === 'string') return va.localeCompare(vb) * dir;
      return (va - vb) * dir;
    });
    return list;
  }

  function provinceTableHtml(state) {
    var list = filteredProvinces(state);
    var sortBtn = function (key, label) {
      var arrow = state.provSort === key ? (state.provDir === 1 ? ' ▲' : ' ▼') : '';
      return '<button type="button" class="sort" data-sort="' + key + '">' + label + arrow + '</button>';
    };
    var rows = list.map(function (p, i) {
      return '<tr class="clickable' + (state.selectedSlug === p.slug ? ' sel' : '') + '" data-slug="' + p.slug + '">' +
        '<td>' + (i + 1) + '</td>' +
        '<td><b>' + esc(p.name) + '</b><br><span style="color:#5d6577;font-size:12px">' + esc(p.kind) + ' · ' + esc(window.VN.REGIONS[p.region]) + '</span></td>' +
        '<td class="num">' + C.commas(p.pop) + '</td>' +
        '<td class="num">' + C.commas(p.area) + '</td>' +
        '<td class="num">' + C.commas(p.density) + '</td>' +
        '<td class="num">' + C.commas(p.grdp) + '</td>' +
        '<td class="num">' + grdpPerCapita(p).toFixed(0) + '</td></tr>';
    }).join('');
    return '<div class="table-wrap"><table>' +
      '<thead><tr><th>#</th><th>' + sortBtn('name', 'Province / city') + '</th>' +
      '<th class="num">' + sortBtn('pop', 'Population') + '</th>' +
      '<th class="num">' + sortBtn('area', 'Area km²') + '</th>' +
      '<th class="num">' + sortBtn('density', 'Density /km²') + '</th>' +
      '<th class="num">' + sortBtn('grdp', 'GRDP T VND*') + '</th>' +
      '<th class="num">' + sortBtn('grdpPc', 'GRDP/person M VND*') + '</th></tr></thead>' +
      '<tbody>' + (rows || '<tr><td colspan="7">No province matches that search.</td></tr>') + '</tbody></table></div>' +
      '<p class="footnote">* GRDP is a rounded 2024 estimate (VND trillion; per person in million VND). ' +
      'Showing ' + list.length + ' of 34 provinces and cities. Click a row for its detail card.</p>';
  }

  function renderProvinces(state) {
    var top = window.VN.PROVINCES[0];
    return '<div class="hero"><p class="kicker">Provinces</p>' +
      '<h1>Thirty-four places, <span class="accent">one country.</span></h1>' +
      '<p class="lede">After the 1 July 2025 merger Viet Nam has 34 provinces and cities: ' +
      '6 centrally-governed cities and 28 provinces. Search, sort, and click any row.</p>' +
      '<p class="meta">Area and population: Ministry of Home Affairs, end-2024 administrative ' +
      'counts · GRDP: rounded 2024 estimates</p></div>' +

      '<section class="block"><div id="prov-detail-wrap">' + provinceDetailHtml(state) + '</div>' +
      '<div class="controls">' +
      '<input type="search" id="prov-search" placeholder="Search a province, a region, a city…" value="' + esc(state.provQuery || '') + '" aria-label="Search provinces">' +
      '</div>' +
      '<div id="prov-table-wrap">' + provinceTableHtml(state) + '</div>' +
      '<p class="footnote"><b>Read the population figures with care.</b> The 34 provinces add up to ' +
      '113.6 million people, while the census-based national total is 101.3 million (2024). ' +
      'The two series count residents differently — the provincial figures are administrative ' +
      'counts that include temporary residents — so they are shown as published and never ' +
      'quietly rescaled to match. Provincial GRDP figures are rounded estimates; together ' +
      'they come to VND 10,915 trillion, about 95% of national GDP (VND 11,512 trillion) — ' +
      'the rest is product taxes and statistical discrepancy.</p>' +
      '<p class="footnote">Largest: ' + esc(top.name) + ' (' + (top.pop / 1e6).toFixed(1) +
      ' million people). Densest: Hanoi (2,621/km²). Largest by area: Lam Dong (24,233 km²). ' +
      'Smallest: Hung Yen (2,515 km²).</p></section>';
  }

  // ---------------- Reports ----------------

  function renderReports() {
    var years = yearList();
    var sumRows = years.map(function (y) {
      var d = yearData(y);
      var bal = tradeBalance(y);
      return '<tr><td><b>' + y + '</b></td><td class="num">' + pct(d.growth) + '</td>' +
        '<td class="num">' + usdB(d.gdpUsd) + '</td><td class="num">' + usd(d.perCapita) + '</td>' +
        '<td class="num">' + usdB(d.exports) + '</td><td class="num">' + usdB(d.imports) + '</td>' +
        '<td class="num"><span class="' + (bal >= 0 ? 'pos' : 'neg') + '">' + (bal >= 0 ? '+' : '−') + usdB(Math.abs(bal)) + '</span></td>' +
        '<td class="num">' + usdB(d.fdiDisb) + '</td><td class="num">' + pct(d.cpi) + '</td>' +
        '<td class="num">' + pct(d.unemp) + '</td></tr>';
    }).join('');

    return '<div class="hero"><p class="kicker">Reports</p>' +
      '<h1>What the numbers <span class="accent">say.</span></h1>' +
      '<p class="lede">Four short reads drawn from the figures on this site — each one ' +
      'states its numbers, its source, and what follows from them.</p></div>' +

      '<section class="block">' +
      '<div class="report"><h3><span class="n">01 ·</span> The 8% economy is back — and it is broader than 2022</h3>' +
      '<p>GDP grew 8.02% in 2025, matching 2022 as the fastest year since 2011. But the two 8% ' +
      'years are not twins. In 2022 the rebound came from reopening — services surging 9.99% after ' +
      'the pandemic. In 2025 the growth was spread: industry grew 8.95% (manufacturing 9.97%, its ' +
      'best since 2019), services 8.62%, and agriculture 3.78% despite storms and floods. Services ' +
      'drove 51.08% of all growth, industry 43.62%.</p>' +
      '<p>The economy also crossed $500B for the first time — $514B, up $38B on 2024 — and GDP per ' +
      'person reached $5,026. The 2023 dip to 5.05% now reads as the exception, not the trend: ' +
      'three of the last four years grew above 7%.</p>' +
      '<p class="takeaway"><b>Takeaway:</b> the 2025 result rests on factories and services together, ' +
      'not on one sector or one reopening. That is a sturdier 8% than 2022’s.</p></div>' +

      '<div class="report"><h3><span class="n">02 ·</span> Trade: the surplus is structural, the partners are lopsided</h3>' +
      '<p>Total goods trade reached $930.05B in 2025 — exports $475.0B, imports $455.0B — and the ' +
      'surplus ran for a ninth straight year at about $20.0B. The shape of it is striking: Viet Nam ' +
      'sells $119.6B to the United States and buys $15.0B back, a $104.6B surplus; it buys $144.3B ' +
      'from China and sells $60.6B, an $83.7B deficit. The two balances nearly cancel.</p>' +
      '<p>That pattern is the supply chain in one picture: components and materials arrive from ' +
      'China and South Korea (deficits of $83.7B and $30.7B), are assembled in Viet Nam, and leave ' +
      'as finished goods for the United States and the EU (surpluses of $104.6B and $35.4B). ' +
      'Phones and components alone were about $51.6B of exports in 2024.</p>' +
      '<p class="takeaway"><b>Takeaway:</b> the surplus is not a policy choice to defend — it is the ' +
      'shape of an assembly economy. Any shock to either end of the chain shows up here first.</p></div>' +

      '<div class="report"><h3><span class="n">03 ·</span> The dividend is still open — but the window is visible</h3>' +
      '<p>Two in three Vietnamese (67.4%) are of working age, and only 48.4 dependants sit on every ' +
      '100 workers. That is the demographic dividend at full strength. But the fertility rate is ' +
      '1.91 children per woman — below the 2.1 replacement level — and the 65+ share is already ' +
      '9.3%. The median age is about 33.</p>' +
      '<p>Meanwhile the workforce is shifting faster than the population: services now employ 40.1% ' +
      'of workers, industry and construction 33.4%, agriculture 26.5%. Average monthly income ' +
      'reached 7.7 million VND in 2024, up 8.6%. Adult literacy is 95.8%, and mean schooling ' +
      'is 8.5 years.</p>' +
      '<p class="takeaway"><b>Takeaway:</b> Viet Nam has perhaps two decades of dividend left. What ' +
      'decides whether it pays off is schooling and productivity, not headcount.</p></div>' +

      '<div class="report"><h3><span class="n">04 ·</span> Two cities hold 22% of the country on 3% of its land</h3>' +
      '<p>Ho Chi Minh City (14.0 million) and Hanoi (8.8 million) together hold about 22% of the ' +
      'population on 3.1% of the land. Hanoi packs 2,621 people into each square kilometre; Lam Dong, ' +
      'the largest province, manages 159. The merger of July 2025 made the map simpler — 34 units ' +
      'instead of 63 — but it also made the big places bigger: the new Ho Chi Minh City absorbed ' +
      'Binh Duong and Ba Ria–Vung Tau, Hung Yen absorbed Thai Binh, and Ninh Binh absorbed ' +
      'Nam Dinh and Ha Nam.</p>' +
      '<p>The economic map is just as concentrated. The two big cities and the industrial belt around ' +
      'them — Bac Ninh, Dong Nai, Hai Phong, Quang Ninh — dominate the estimated GRDP table, while ' +
      'the mountain provinces of the north (Lai Chau, Dien Bien, Cao Bang) each hold under a million ' +
      'people and VND 50 trillion or less of output.</p>' +
      '<p class="takeaway"><b>Takeaway:</b> the 2025 merger redrew the map, but the underlying fact ' +
      'did not change: Viet Nam’s people and output are concentrated in a handful of places.</p></div>' +
      '</section>' +

      '<section class="block"><h2 class="sec"><span class="rule">■</span> The five years, side by side</h2>' +
      '<p class="sec-note">Every headline indicator, 2021–2025. Trade balances are exports minus ' +
      'imports from the rounded figures shown; the NSO published balances differ by at most $0.4B.</p>' +
      '<div class="table-wrap"><table>' +
      '<thead><tr><th>Year</th><th class="num">GDP growth</th><th class="num">GDP</th><th class="num">Per capita</th>' +
      '<th class="num">Exports</th><th class="num">Imports</th><th class="num">Balance</th>' +
      '<th class="num">FDI spent</th><th class="num">CPI</th><th class="num">Unemployment</th></tr></thead>' +
      '<tbody>' + sumRows + '</tbody></table></div>' +
      '<p class="footnote">Sources: NSO/GSO annual press releases 2021–2025; trade from GSO / ' +
      'General Department of Customs. GDP in USD billion, per capita in USD, trade and FDI in ' +
      'USD billion.</p></section>';
  }

  window.Views = {
    renderOverview: renderOverview,
    renderEconomy: renderEconomy,
    renderPeople: renderPeople,
    renderProvinces: renderProvinces,
    renderReports: renderReports,
    provinceBySlug: provinceBySlug,
    provinceTableHtml: provinceTableHtml,
    provinceDetailHtml: provinceDetailHtml,
    tradeBalance: tradeBalance,
    yearData: yearData
  };
})();
