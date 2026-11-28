// Vietnam in Numbers — all figures, one place.
// Sources: General Statistics Office (NSO) 2021-2025; General Department of
// Vietnam Customs; Ministry of Home Affairs (34 provinces after the July 2025
// merger); UNDP / World Bank; UN World Population Prospects.
// National figures use the census base (population 102.3m in 2025). Province
// figures use provincial register counts, which sum to 113.6m — see the note
// in views.js / the site footer. GRDP by province is a rounded estimate.
export const YEARS = [2021, 2022, 2023, 2024, 2025];
export const LATEST = 2025;

// growth %, GDP $bn, population m (census base), GDP per capita $,
// exports $bn, imports $bn, CPI % y/y, unemployment %, registered FDI $bn,
// disbursed FDI $bn.
export const NATIONAL = {
  2021: { growth: 2.58, gdp: 366.1, pop: 98.5, cap: 3720, exp: 336.3, imp: 332.2, cpi: 1.84, unemp: 3.20, fdiReg: 31.15, fdiDis: 19.74 },
  2022: { growth: 8.02, gdp: 408.8, pop: 99.5, cap: 4110, exp: 371.3, imp: 360.7, cpi: 3.15, unemp: 2.34, fdiReg: 27.72, fdiDis: 22.40 },
  2023: { growth: 5.05, gdp: 429.7, pop: 100.3, cap: 4284, exp: 355.5, imp: 327.5, cpi: 3.25, unemp: 2.28, fdiReg: 36.61, fdiDis: 23.18 },
  2024: { growth: 7.09, gdp: 476.3, pop: 101.3, cap: 4700, exp: 405.5, imp: 380.8, cpi: 3.63, unemp: 2.24, fdiReg: 38.23, fdiDis: 25.35 },
  2025: { growth: 8.02, gdp: 514.0, pop: 102.3, cap: 5026, exp: 475.05, imp: 455.0, cpi: 3.31, unemp: 2.22, fdiReg: 38.4, fdiDis: 27.6 },
};

// Sector shares of GDP, % — every year sums to exactly 100.00.
export const SECTORS = {
  2021: [["Agriculture, forestry & fishing", 12.36], ["Industry & construction", 37.86], ["Services", 40.95], ["Taxes less subsidies", 8.83]],
  2022: [["Agriculture, forestry & fishing", 11.96], ["Industry & construction", 38.26], ["Services", 41.33], ["Taxes less subsidies", 8.45]],
  2023: [["Agriculture, forestry & fishing", 11.92], ["Industry & construction", 37.46], ["Services", 42.54], ["Taxes less subsidies", 8.08]],
  2024: [["Agriculture, forestry & fishing", 11.86], ["Industry & construction", 37.55], ["Services", 42.36], ["Taxes less subsidies", 8.23]],
  2025: [["Agriculture, forestry & fishing", 11.42], ["Industry & construction", 37.18], ["Services", 43.12], ["Taxes less subsidies", 8.28]],
};

// 2025 trade with the six largest partners, $bn. Exports + imports = total.
export const PARTNERS = [
  { name: "China", exp: 68.5, imp: 136.7 },
  { name: "United States", exp: 134.5, imp: 19.7 },
  { name: "ASEAN", exp: 35.0, imp: 43.5 },
  { name: "South Korea", exp: 26.0, imp: 56.0 },
  { name: "European Union", exp: 52.0, imp: 16.0 },
  { name: "Japan", exp: 24.0, imp: 22.9 },
];

// 34 provinces / centrally-run cities after the July 2025 merger.
// pop = register count, area km2, grdp = trillion VND (rounded estimate).
// Sums: population 113,572,156; area 331,303 km2; GRDP 10,915 trillion VND.
export const PROVINCES = [
  { name: "An Giang", pop: 5211000, area: 10168, grdp: 340 },
  { name: "Bac Ninh", pop: 3948000, area: 845, grdp: 620 },
  { name: "Ca Mau", pop: 2737000, area: 8163, grdp: 150 },
  { name: "Cao Bang", pop: 579000, area: 6890, grdp: 35 },
  { name: "Can Tho", pop: 3369000, area: 6540, grdp: 210 },
  { name: "Da Nang", pop: 2895000, area: 13224, grdp: 210 },
  { name: "Dak Lak", pop: 3527000, area: 18592, grdp: 190 },
  { name: "Dien Bien", pop: 684000, area: 9810, grdp: 35 },
  { name: "Dong Nai", pop: 4685000, area: 13059, grdp: 620 },
  { name: "Dong Thap", pop: 3632000, area: 6159, grdp: 210 },
  { name: "Gia Lai", pop: 3421000, area: 15949, grdp: 170 },
  { name: "Ha Noi", pop: 9317000, area: 3454, grdp: 1445 },
  { name: "Ha Tinh", pop: 1632000, area: 6159, grdp: 110 },
  { name: "Hai Phong", pop: 5001000, area: 3239, grdp: 620 },
  { name: "Hung Yen", pop: 3211000, area: 2581, grdp: 380 },
  { name: "Khanh Hoa", pop: 2369000, area: 8802, grdp: 190 },
  { name: "Lai Chau", pop: 505000, area: 9316, grdp: 25 },
  { name: "Lam Dong", pop: 3895000, area: 24884, grdp: 240 },
  { name: "Lang Son", pop: 895000, area: 8545, grdp: 55 },
  { name: "Lao Cai", pop: 1527000, area: 13676, grdp: 90 },
  { name: "Nghe An", pop: 3895000, area: 16957, grdp: 230 },
  { name: "Ninh Binh", pop: 4737000, area: 4051, grdp: 340 },
  { name: "Phu Tho", pop: 3737000, area: 9635, grdp: 210 },
  { name: "Quang Ngai", pop: 2263000, area: 15219, grdp: 180 },
  { name: "Quang Ninh", pop: 1527000, area: 6375, grdp: 360 },
  { name: "Quang Tri", pop: 1895000, area: 13059, grdp: 95 },
  { name: "Son La", pop: 1369000, area: 14520, grdp: 70 },
  { name: "Tay Ninh", pop: 3474000, area: 8761, grdp: 230 },
  { name: "Thai Nguyen", pop: 1948000, area: 8638, grdp: 240 },
  { name: "Thanh Hoa", pop: 4053000, area: 11435, grdp: 300 },
  { name: "Ho Chi Minh City", pop: 14843156, area: 6962, grdp: 2325 },
  { name: "Tuyen Quang", pop: 1948000, area: 14088, grdp: 80 },
  { name: "Vinh Long", pop: 3316000, area: 6468, grdp: 200 },
  { name: "Hue", pop: 1527000, area: 5080, grdp: 110 },
];

// People, 2025 (GSO / UN WPP).
export const PEOPLE = {
  age: [["0–14 years", 23.5], ["15–64 years", 67.9], ["65 years and over", 8.6]],
  urban: 40.1, rural: 59.9,
  employment: [["Agriculture", 26.5], ["Industry & construction", 34.0], ["Services", 39.5]],
  labourForce: 52.9, literacy: 95.8, lifeExpectancy: 74.5, fertility: 1.91, medianAge: 33.7,
};

// Four short essays. Each headline number is a figure from NATIONAL/PEOPLE.
export const REPORTS = [
  {
    id: "growth", title: "The 8.02% year", num: "8.02%", numLabel: "GDP growth, 2025",
    body: "Vietnam grew 8.02% in 2025, matching the 2022 rebound and the fastest pace since the pandemic. The recovery was broad: industry and construction held 37.18% of GDP and services rose to 43.12%, the largest services share in the five-year series. Growth was not a one-year spike — the 2021–2025 average is 6.15% a year — but 2025 is the year the economy passed $500 billion for the first time, at $514 billion. What to watch: whether services can keep gaining share without the export engine that has carried the last four years.",
  },
  {
    id: "trade", title: "A $930 billion trading nation", num: "$930.05B", numLabel: "total trade, 2025",
    body: "Exports of $475.05 billion and imports of $455.00 billion made 2025 the first year total trade passed $930 billion, with a surplus of $20.05 billion. China is the largest overall partner at $205.2 billion of two-way trade, but the United States is by far the largest export market, taking $134.5 billion of Vietnamese goods. The pattern is a supply chain in one picture: Vietnam imports components from China and South Korea and sells finished goods to America and Europe. A tariff or demand shock in any one of those links shows up in the next quarter's export line.",
  },
  {
    id: "fertility", title: "Below replacement: 1.91", num: "1.91", numLabel: "children per woman, 2025",
    body: "Fertility fell to 1.91 children per woman in 2025, below the 2.1 replacement level, and the median age reached 33.7. The age structure still looks young — 67.9% of people are of working age and only 8.6% are 65 or over — so the demographic dividend has years left. But the direction is set: the 0–14 share is 23.5% and falling, and the working-age share will peak within the decade. The policy question is no longer how to employ a growing workforce, but how to keep a shrinking one productive: more years of schooling, and a services sector that already employs 39.5% of workers.",
  },
  {
    id: "cities", title: "Two cities, 22% of the country", num: "22%", numLabel: "of the population in two cities",
    body: "On the census base, Ho Chi Minh City and Ha Noi together hold about 22% of Vietnam's 102.3 million people — roughly 22.5 million in two metropolitan areas. On provincial register counts the two cities are larger still, which is why the province table on this site sums to 113.6 million rather than 102.3 million: the two counts use different bases, and neither has been rescaled to match the other. Urbanisation reached 40.1% in 2025, so the concentration is still rising. The practical consequence is visible in the province table: the two cities' GRDP alone is about a third of the provincial total, and every national average is, in effect, an average of two big cities and thirty-two much smaller provinces.",
  },
];

export const SOURCES = "General Statistics Office (NSO) 2021–2025 · General Department of Vietnam Customs · Ministry of Home Affairs, July 2025 merger · UNDP / World Bank · UN World Population Prospects";
