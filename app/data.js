// Vietnam in Numbers — the figures behind the site.
// Every number below was checked against a published source before it
// was written here. National series: General Statistics Office (now
// National Statistics Office, NSO) press releases for 2021-2025 and
// the NSO socio-economic report for Q4 and 2025 (January 2026).
// Provincial area and population: administrative counts published with
// the July 2025 merger (Ministry of Home Affairs, via the public
// provinces table). Provincial GRDP: rounded 2024 estimates, labelled
// as estimates on the site. Literacy and schooling: UNDP / World Bank.
// No figure here is a guess presented as exact: estimates say so.

(function () {
  'use strict';

  var REGIONS = {
    RRD: 'Red River Delta',
    NMM: 'Northern Midlands & Mountains',
    NCCC: 'North Central & Central Coast',
    CH: 'Central Highlands',
    SE: 'South East',
    MRD: 'Mekong River Delta'
  };

  // National indicators by year. gdpVnd is VND trillion at current
  // prices; gdpUsd, exports, imports, fdi in USD billion; perCapita
  // in USD; cpi and unemp in percent; pop in millions (annual average).
  // Sources: NSO/GSO annual press releases, 2021-2025.
  var YEARS = {
    2021: { gdpVnd: 8479, gdpUsd: 370, growth: 2.58, perCapita: 3757,
      exports: 336.0, imports: 332.5, fdiDisb: 19.7, fdiReg: 31.2,
      cpi: 1.84, unemp: 3.22, pop: 98.5,
      structure: [12.36, 37.86, 41.04, 8.74],
      sectorGrowth: [2.90, 4.05, 1.22] },
    2022: { gdpVnd: 9513, gdpUsd: 411, growth: 8.02, perCapita: 4132,
      exports: 371.3, imports: 359.1, fdiDisb: 22.4, fdiReg: 27.7,
      cpi: 3.15, unemp: 2.34, pop: 99.5,
      structure: [11.88, 38.26, 41.33, 8.53],
      sectorGrowth: [3.36, 7.78, 9.99] },
    2023: { gdpVnd: 10222, gdpUsd: 433, growth: 5.05, perCapita: 4316,
      exports: 355.5, imports: 327.5, fdiDisb: 23.2, fdiReg: 36.6,
      cpi: 3.25, unemp: 2.26, pop: 100.3,
      structure: [11.86, 37.58, 42.30, 8.26],
      sectorGrowth: [3.83, 3.02, 6.82] },
    2024: { gdpVnd: 11512, gdpUsd: 476, growth: 7.09, perCapita: 4700,
      exports: 405.5, imports: 380.8, fdiDisb: 25.4, fdiReg: 38.2,
      cpi: 3.63, unemp: 2.24, pop: 101.3,
      structure: [12.03, 37.52, 42.35, 8.10],
      sectorGrowth: [3.27, 8.24, 7.38],
      growthContribution: [5.37, 45.17, 49.46] },
    2025: { gdpVnd: 12848, gdpUsd: 514, growth: 8.02, perCapita: 5026,
      exports: 475.0, imports: 455.0, fdiDisb: 27.6, fdiReg: 38.4,
      cpi: 3.31, unemp: 2.22, pop: 102.3,
      structure: [11.64, 37.65, 42.75, 7.96],
      sectorGrowth: [3.78, 8.95, 8.62],
      growthContribution: [5.30, 43.62, 51.08] }
  };
  // 2024 structure is the revised vintage published with the 2025
  // release (Jan 2026); the first 2024 release read 11.86 / 37.64 /
  // 42.36 / 8.14. The revised vintage is the current official one.

  var SECTORS = ['Agriculture, forestry & fishing',
    'Industry & construction', 'Services', 'Taxes less subsidies'];

  // Trade partners, 2024, USD billion. Source: GSO / Customs.
  // Exports and imports are the published totals; the balance is
  // exports minus imports and matches the published balance.
  var PARTNERS = [
    { name: 'United States', exports: 119.6, imports: 15.0 },
    { name: 'China', exports: 60.6, imports: 144.3 },
    { name: 'European Union', exports: 52.1, imports: 16.7 },
    { name: 'ASEAN', exports: 37.0, imports: 46.9 },
    { name: 'South Korea', exports: 25.5, imports: 55.9 },
    { name: 'Japan', exports: 24.5, imports: 21.3 }
  ];

  // People, 2024 unless noted. Sources: GSO intercensal survey 2024
  // (age, urban, sex ratio, fertility, life expectancy), GSO labour
  // report 2024 (workforce, employment shares, income), UNDP (literacy,
  // schooling). Median age: UN World Population Prospects, about 33.
  var PEOPLE = {
    year: 2024,
    ageGroups: [
      { label: 'Aged 0-14', share: 23.3 },
      { label: 'Aged 15-64', share: 67.4 },
      { label: 'Aged 65+', share: 9.3 }
    ],
    dependency: 48.4,
    urban: { share: 38.5, people: 39.0 },
    rural: { share: 61.5, people: 62.3 },
    sexRatio: 99.2,
    fertility: 1.91,
    lifeExpectancy: 74.7,
    medianAge: 33,
    labourForce: 53.2,
    employed: 51.9,
    employmentBySector: [26.5, 33.4, 40.1],
    avgIncomeVnd: 7.7,
    incomeGrowth: 8.6,
    literacy: 95.8,
    schooling: 8.5
  };

  // 34 provinces and cities after the 1 July 2025 merger.
  // area: km2, pop: people, density: people per km2 (as published),
  // grdp: VND trillion, rounded 2024 estimate.
  var PROVINCES = [
    { name: "Ho Chi Minh City", slug: "ho-chi-minh-city", kind: "City", region: "SE", area: 6773.0, pop: 14002598, density: 2067.0, grdp: 2050 },
    { name: "Hanoi", slug: "hanoi", kind: "City", region: "RRD", area: 3360.0, pop: 8807523, density: 2621.0, grdp: 1500 },
    { name: "An Giang", slug: "an-giang", kind: "Province", region: "MRD", area: 9889.0, pop: 4952238, density: 500.0, grdp: 270 },
    { name: "Haiphong", slug: "haiphong", kind: "City", region: "RRD", area: 3195.0, pop: 4664124, density: 1459.0, grdp: 540 },
    { name: "Đồng Nai", slug: "dong-nai", kind: "Province", region: "SE", area: 12737.0, pop: 4491408, density: 352.0, grdp: 580 },
    { name: "Ninh Bình", slug: "ninh-binh", kind: "Province", region: "RRD", area: 3943.0, pop: 4412464, density: 1119.0, grdp: 300 },
    { name: "Đồng Tháp", slug: "dong-thap", kind: "Province", region: "MRD", area: 5939.0, pop: 4370046, density: 735.0, grdp: 220 },
    { name: "Thanh Hóa", slug: "thanh-hoa", kind: "Province", region: "NCCC", area: 11115.0, pop: 4324783, density: 389.0, grdp: 330 },
    { name: "Vĩnh Long", slug: "vinh-long", kind: "Province", region: "MRD", area: 6296.0, pop: 4257581, density: 676.0, grdp: 180 },
    { name: "Cần Thơ", slug: "can-tho", kind: "City", region: "MRD", area: 6361.0, pop: 4199824, density: 660.0, grdp: 220 },
    { name: "Phú Thọ", slug: "phu-tho", kind: "Province", region: "NMM", area: 9361.0, pop: 4022638, density: 429.0, grdp: 260 },
    { name: "Lâm Đồng", slug: "lam-dong", kind: "Province", region: "CH", area: 24233.0, pop: 3872999, density: 159.0, grdp: 320 },
    { name: "Nghệ An", slug: "nghe-an", kind: "Province", region: "NCCC", area: 16486.0, pop: 3831694, density: 232.0, grdp: 290 },
    { name: "Bắc Ninh", slug: "bac-ninh", kind: "Province", region: "RRD", area: 4719.0, pop: 3619433, density: 767, grdp: 700 },
    { name: "Gia Lai", slug: "gia-lai", kind: "Province", region: "CH", area: 21577.0, pop: 3583693, density: 166.0, grdp: 180 },
    { name: "Hưng Yên", slug: "hung-yen", kind: "Province", region: "RRD", area: 2515.0, pop: 3567943, density: 1418.0, grdp: 260 },
    { name: "Đắk Lắk", slug: "dak-lak", kind: "Province", region: "CH", area: 18096.0, pop: 3346853, density: 184.0, grdp: 180 },
    { name: "Tây Ninh", slug: "tay-ninh", kind: "Province", region: "SE", area: 8537.0, pop: 3254170, density: 381.0, grdp: 270 },
    { name: "Da Nang", slug: "da-nang", kind: "City", region: "NCCC", area: 11833.0, pop: 3065628, density: 258.0, grdp: 230 },
    { name: "Cà Mau", slug: "ca-mau", kind: "Province", region: "MRD", area: 7942.0, pop: 2606672, density: 328.0, grdp: 140 },
    { name: "Khánh Hòa", slug: "khanh-hoa", kind: "Province", region: "NCCC", area: 8556.0, pop: 2243554, density: 262.0, grdp: 210 },
    { name: "Quảng Ngãi", slug: "quang-ngai", kind: "Province", region: "NCCC", area: 14833.0, pop: 2161755, density: 145.0, grdp: 240 },
    { name: "Quảng Trị", slug: "quang-tri", kind: "Province", region: "NCCC", area: 12700.0, pop: 1870845, density: 147.0, grdp: 110 },
    { name: "Tuyên Quang", slug: "tuyen-quang", kind: "Province", region: "NMM", area: 13796.0, pop: 1865270, density: 135.0, grdp: 100 },
    { name: "Thái Nguyên", slug: "thai-nguyen", kind: "Province", region: "NMM", area: 8376.0, pop: 1799489, density: 214.0, grdp: 230 },
    { name: "Lào Cai", slug: "lao-cai", kind: "Province", region: "NMM", area: 13257.0, pop: 1778785, density: 134.0, grdp: 120 },
    { name: "Hà Tĩnh", slug: "ha-tinh", kind: "Province", region: "NCCC", area: 5994.0, pop: 1622901, density: 270.0, grdp: 160 },
    { name: "Quảng Ninh", slug: "quang-ninh", kind: "Province", region: "RRD", area: 6208.0, pop: 1497477, density: 241.0, grdp: 300 },
    { name: "Huế", slug: "hue", kind: "City", region: "NCCC", area: 4947.0, pop: 1432986, density: 289.0, grdp: 110 },
    { name: "Sơn La", slug: "son-la", kind: "Province", region: "NMM", area: 14110.0, pop: 1404587, density: 99.0, grdp: 100 },
    { name: "Lạng Sơn", slug: "lang-son", kind: "Province", region: "NMM", area: 8310.0, pop: 881384, density: 106.0, grdp: 80 },
    { name: "Điện Biên", slug: "dien-bien", kind: "Province", region: "NMM", area: 9540.0, pop: 673091, density: 70.0, grdp: 45 },
    { name: "Cao Bằng", slug: "cao-bang", kind: "Province", region: "NMM", area: 6700.0, pop: 573119, density: 85.0, grdp: 50 },
    { name: "Lai Châu", slug: "lai-chau", kind: "Province", region: "NMM", area: 9069.0, pop: 512601, density: 56.0, grdp: 40 },
  ];

  var SOURCES = [
    'General Statistics Office / National Statistics Office (NSO) of Viet Nam — annual socio-economic press releases 2021-2025 and the Q4 & 2025 report (January 2026)',
    'General Department of Customs — trade by partner and product, 2024',
    'GSO population and labour-force surveys, 2024 (intercensal survey; labour report)',
    'Ministry of Home Affairs — provincial area and population published with the 1 July 2025 merger',
    'UNDP Human Development Report / World Bank — adult literacy and mean years of schooling',
    'United Nations World Population Prospects — median age'
  ];

  window.VN = {
    REGIONS: REGIONS, YEARS: YEARS, SECTORS: SECTORS,
    PARTNERS: PARTNERS, PEOPLE: PEOPLE, PROVINCES: PROVINCES,
    SOURCES: SOURCES,
    LATEST_YEAR: 2025,
    NATIONAL_GDP_VND_2024: 11512,
    NATIONAL_POP_2024: 101.3
  };
})();
