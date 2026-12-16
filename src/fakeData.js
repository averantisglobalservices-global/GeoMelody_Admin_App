// Centralized dummy data for the admin dashboard.
// Import from here in every chart/table instead of generating random
// data separately in each component, so numbers stay consistent
// across the whole dashboard (e.g. total users on the KPI card
// matches the last point on the user growth chart).

// ------------------------------------------------------------------
// 1. Plays over time
// ------------------------------------------------------------------
export const playsOverTime = {
  daily: [
    { label: "Aug 8", plays: 8200 },
    { label: "Aug 9", plays: 8950 },
    { label: "Aug 10", plays: 9100 },
    { label: "Aug 11", plays: 8700 },
    { label: "Aug 12", plays: 9800 },
    { label: "Aug 13", plays: 11200 },
    { label: "Aug 14", plays: 12400 },
    { label: "Aug 15", plays: 11800 },
    { label: "Aug 16", plays: 10600 },
    { label: "Aug 17", plays: 12100 },
    { label: "Aug 18", plays: 13500 },
    { label: "Aug 19", plays: 14200 },
    { label: "Aug 20", plays: 13800 },
    { label: "Aug 21", plays: 15100 },
  ],
  weekly: [
    { label: "Week 1", plays: 52000 },
    { label: "Week 2", plays: 58400 },
    { label: "Week 3", plays: 61200 },
    { label: "Week 4", plays: 59800 },
    { label: "Week 5", plays: 64500 },
    { label: "Week 6", plays: 68900 },
    { label: "Week 7", plays: 71200 },
    { label: "Week 8", plays: 74800 },
    { label: "Week 9", plays: 73100 },
    { label: "Week 10", plays: 79600 },
    { label: "Week 11", plays: 82300 },
    { label: "Week 12", plays: 86700 },
  ],
  monthly: [
    { label: "Jan", plays: 210000 },
    { label: "Feb", plays: 198000 },
    { label: "Mar", plays: 234000 },
    { label: "Apr", plays: 251000 },
    { label: "May", plays: 268000 },
    { label: "Jun", plays: 289000 },
    { label: "Jul", plays: 302000 },
    { label: "Aug", plays: 318000 },
  ],
};

// ------------------------------------------------------------------
// 2. User growth (signups + cumulative)
// ------------------------------------------------------------------
function withCumulative(points, startingBase) {
  let running = startingBase;
  return points.map((p) => {
    running += p.signups;
    return { ...p, cumulative: running };
  });
}

export const userGrowth = {
  daily: withCumulative(
    [
      { label: "Aug 8", signups: 62 },
      { label: "Aug 9", signups: 71 },
      { label: "Aug 10", signups: 58 },
      { label: "Aug 11", signups: 84 },
      { label: "Aug 12", signups: 96 },
      { label: "Aug 13", signups: 103 },
      { label: "Aug 14", signups: 112 },
      { label: "Aug 15", signups: 98 },
      { label: "Aug 16", signups: 89 },
      { label: "Aug 17", signups: 121 },
      { label: "Aug 18", signups: 134 },
      { label: "Aug 19", signups: 142 },
      { label: "Aug 20", signups: 138 },
      { label: "Aug 21", signups: 156 },
    ],
    48200
  ),
  weekly: withCumulative(
    [
      { label: "Week 1", signups: 420 },
      { label: "Week 2", signups: 468 },
      { label: "Week 3", signups: 512 },
      { label: "Week 4", signups: 489 },
      { label: "Week 5", signups: 556 },
      { label: "Week 6", signups: 601 },
      { label: "Week 7", signups: 634 },
      { label: "Week 8", signups: 678 },
      { label: "Week 9", signups: 655 },
      { label: "Week 10", signups: 712 },
      { label: "Week 11", signups: 748 },
      { label: "Week 12", signups: 796 },
    ],
    44100
  ),
  monthly: withCumulative(
    [
      { label: "Jan", signups: 1820 },
      { label: "Feb", signups: 1710 },
      { label: "Mar", signups: 2140 },
      { label: "Apr", signups: 2380 },
      { label: "May", signups: 2560 },
      { label: "Jun", signups: 2790 },
      { label: "Jul", signups: 2950 },
      { label: "Aug", signups: 3120 },
    ],
    26400
  ),
};

// ------------------------------------------------------------------
// 3. Top tracks / top artists
// ------------------------------------------------------------------
export const topCharts = {
  tracks: {
    week: [
      { id: "t1", name: "Midnight Static", subtitle: "Kavi Rowe", plays: 41200, trend: "up", trendDelta: 2 },
      { id: "t2", name: "Glass Horizon", subtitle: "Nova Teller", plays: 38700, trend: "same" },
      { id: "t3", name: "Slow Burn", subtitle: "The Amber Room", plays: 35100, trend: "up", trendDelta: 4 },
      { id: "t4", name: "Paper Moons", subtitle: "Delphine", plays: 29800, trend: "down", trendDelta: 1 },
      { id: "t5", name: "Static & Gold", subtitle: "Kavi Rowe", plays: 26400, trend: "new" },
      { id: "t6", name: "Halflight", subtitle: "Otis Vane", plays: 22100, trend: "up", trendDelta: 1 },
      { id: "t7", name: "Coastline", subtitle: "Nova Teller", plays: 19600, trend: "down", trendDelta: 3 },
      { id: "t8", name: "Echo Chamber", subtitle: "Pale Season", plays: 17200, trend: "same" },
    ],
    month: [
      { id: "t1", name: "Midnight Static", subtitle: "Kavi Rowe", plays: 162000, trend: "up", trendDelta: 1 },
      { id: "t2", name: "Glass Horizon", subtitle: "Nova Teller", plays: 154000, trend: "up", trendDelta: 3 },
      { id: "t3", name: "Slow Burn", subtitle: "The Amber Room", plays: 141000, trend: "same" },
      { id: "t4", name: "Paper Moons", subtitle: "Delphine", plays: 118000, trend: "down", trendDelta: 2 },
      { id: "t5", name: "Static & Gold", subtitle: "Kavi Rowe", plays: 103000, trend: "new" },
      { id: "t6", name: "Halflight", subtitle: "Otis Vane", plays: 89000, trend: "down", trendDelta: 1 },
      { id: "t7", name: "Coastline", subtitle: "Nova Teller", plays: 76000, trend: "up", trendDelta: 2 },
      { id: "t8", name: "Echo Chamber", subtitle: "Pale Season", plays: 64000, trend: "same" },
    ],
    all: [
      { id: "t1", name: "Midnight Static", subtitle: "Kavi Rowe", plays: 2140000, trend: "same" },
      { id: "t2", name: "Glass Horizon", subtitle: "Nova Teller", plays: 1980000, trend: "up", trendDelta: 1 },
      { id: "t3", name: "Slow Burn", subtitle: "The Amber Room", plays: 1820000, trend: "down", trendDelta: 1 },
      { id: "t4", name: "Paper Moons", subtitle: "Delphine", plays: 1540000, trend: "same" },
      { id: "t5", name: "Halflight", subtitle: "Otis Vane", plays: 1290000, trend: "up", trendDelta: 2 },
      { id: "t6", name: "Coastline", subtitle: "Nova Teller", plays: 1110000, trend: "down", trendDelta: 1 },
      { id: "t7", name: "Static & Gold", subtitle: "Kavi Rowe", plays: 980000, trend: "new" },
      { id: "t8", name: "Echo Chamber", subtitle: "Pale Season", plays: 845000, trend: "same" },
    ],
  },
  artists: {
    week: [
      { id: "a1", name: "Kavi Rowe", subtitle: "2.4M followers", plays: 98000, trend: "up", trendDelta: 1 },
      { id: "a2", name: "Nova Teller", subtitle: "1.9M followers", plays: 87000, trend: "same" },
      { id: "a3", name: "The Amber Room", subtitle: "1.1M followers", plays: 71000, trend: "up", trendDelta: 2 },
      { id: "a4", name: "Delphine", subtitle: "980K followers", plays: 58000, trend: "down", trendDelta: 1 },
      { id: "a5", name: "Otis Vane", subtitle: "760K followers", plays: 44000, trend: "new" },
      { id: "a6", name: "Pale Season", subtitle: "610K followers", plays: 33000, trend: "down", trendDelta: 2 },
    ],
    month: [
      { id: "a1", name: "Kavi Rowe", subtitle: "2.4M followers", plays: 410000, trend: "same" },
      { id: "a2", name: "Nova Teller", subtitle: "1.9M followers", plays: 372000, trend: "up", trendDelta: 1 },
      { id: "a3", name: "The Amber Room", subtitle: "1.1M followers", plays: 298000, trend: "down", trendDelta: 1 },
      { id: "a4", name: "Delphine", subtitle: "980K followers", plays: 241000, trend: "same" },
      { id: "a5", name: "Otis Vane", subtitle: "760K followers", plays: 186000, trend: "up", trendDelta: 2 },
      { id: "a6", name: "Pale Season", subtitle: "610K followers", plays: 142000, trend: "new" },
    ],
    all: [
      { id: "a1", name: "Kavi Rowe", subtitle: "2.4M followers", plays: 5200000, trend: "same" },
      { id: "a2", name: "Nova Teller", subtitle: "1.9M followers", plays: 4680000, trend: "same" },
      { id: "a3", name: "The Amber Room", subtitle: "1.1M followers", plays: 3410000, trend: "up", trendDelta: 1 },
      { id: "a4", name: "Delphine", subtitle: "980K followers", plays: 2890000, trend: "down", trendDelta: 1 },
      { id: "a5", name: "Otis Vane", subtitle: "760K followers", plays: 2140000, trend: "same" },
      { id: "a6", name: "Pale Season", subtitle: "610K followers", plays: 1670000, trend: "same" },
    ],
  },
};

// ------------------------------------------------------------------
// 4. Genre distribution
// ------------------------------------------------------------------
export const genreDistribution = [
  { genre: "Pop", plays: 428000 },
  { genre: "Hip-Hop", plays: 356000 },
  { genre: "Electronic", plays: 291000 },
  { genre: "R&B", plays: 214000 },
  { genre: "Indie", plays: 168000 },
  { genre: "Rock", plays: 142000 },
  { genre: "Lo-fi", plays: 97000 },
  { genre: "Jazz", plays: 54000 },
];

// ------------------------------------------------------------------
// 5. Revenue trend (subscriptions + ads)
// ------------------------------------------------------------------
function buildRevenuePoint(label, subscriptions, ads) {
  return { label, subscriptions, ads, total: subscriptions + ads };
}

export const revenueTrend = {
  monthly: [
    buildRevenuePoint("Jan", 82400, 21200),
    buildRevenuePoint("Feb", 86100, 22800),
    buildRevenuePoint("Mar", 91300, 23100),
    buildRevenuePoint("Apr", 95800, 24600),
    buildRevenuePoint("May", 101200, 25900),
    buildRevenuePoint("Jun", 106700, 26800),
    buildRevenuePoint("Jul", 112400, 27500),
    buildRevenuePoint("Aug", 118900, 28700),
  ],
  quarterly: [
    buildRevenuePoint("Q1", 259800, 67100),
    buildRevenuePoint("Q2", 303700, 77300),
    buildRevenuePoint("Q3", 331300, 84200),
    buildRevenuePoint("Q4", 356900, 91800),
  ],
  yearly: [
    buildRevenuePoint("2022", 720000, 180000),
    buildRevenuePoint("2023", 912000, 231000),
    buildRevenuePoint("2024", 1148000, 289000),
    buildRevenuePoint("2025", 1402000, 348000),
    buildRevenuePoint("2026", 1251700, 313800), // year-to-date
  ],
};

// ------------------------------------------------------------------
// 6. KPI summary cards
// ------------------------------------------------------------------
export const kpiSummary = {
  totalUsers: 51520,
  activeUsersToday: 8340,
  totalStreamsToday: 15100,
  totalTracks: 284000,
  totalArtists: 19400,
  premiumSubscribers: 14280,
  freeUsers: 37240,
  newSignupsToday: 156,
  mrr: 118900,
  churnRatePercent: 3.2,
};

// ------------------------------------------------------------------
// 7. Users table (for a user management page)
// ------------------------------------------------------------------
export const usersTable = [
  { id: "u1", name: "Priya Sharma", email: "priya.sharma@example.com", plan: "Premium", status: "active", joinedAt: "2025-11-02", lastLogin: "2026-08-20" },
  { id: "u2", name: "Daniel Cho", email: "daniel.cho@example.com", plan: "Free", status: "active", joinedAt: "2026-01-14", lastLogin: "2026-08-21" },
  { id: "u3", name: "Amara Obi", email: "amara.obi@example.com", plan: "Premium", status: "suspended", joinedAt: "2025-06-30", lastLogin: "2026-07-02" },
  { id: "u4", name: "Lucas Ferreira", email: "lucas.ferreira@example.com", plan: "Family", status: "active", joinedAt: "2025-09-18", lastLogin: "2026-08-19" },
  { id: "u5", name: "Mei Lin", email: "mei.lin@example.com", plan: "Free", status: "banned", joinedAt: "2025-12-05", lastLogin: "2026-05-11" },
  { id: "u6", name: "Youssef Adam", email: "youssef.adam@example.com", plan: "Premium", status: "active", joinedAt: "2026-03-22", lastLogin: "2026-08-21" },
  { id: "u7", name: "Sofia Ricci", email: "sofia.ricci@example.com", plan: "Free", status: "active", joinedAt: "2026-04-09", lastLogin: "2026-08-18" },
  { id: "u8", name: "Arjun Mehta", email: "arjun.mehta@example.com", plan: "Premium", status: "active", joinedAt: "2025-08-27", lastLogin: "2026-08-20" },
];

// ------------------------------------------------------------------
// 8. Tracks table (for a content management page)
// ------------------------------------------------------------------
export const tracksTable = [
  { id: "tr1", title: "Midnight Static", artist: "Kavi Rowe", album: "Static & Gold", uploadedAt: "2026-05-12", plays: 2140000, status: "active" },
  { id: "tr2", title: "Glass Horizon", artist: "Nova Teller", album: "Coastline EP", uploadedAt: "2026-04-03", plays: 1980000, status: "active" },
  { id: "tr3", title: "Slow Burn", artist: "The Amber Room", album: "Amber Room", uploadedAt: "2026-06-21", plays: 1820000, status: "flagged" },
  { id: "tr4", title: "Paper Moons", artist: "Delphine", album: "Paper Moons", uploadedAt: "2026-02-14", plays: 1540000, status: "active" },
  { id: "tr5", title: "Halflight", artist: "Otis Vane", album: "Vane", uploadedAt: "2026-07-08", plays: 1290000, status: "pending" },
  { id: "tr6", title: "Echo Chamber", artist: "Pale Season", album: "Season", uploadedAt: "2026-01-29", plays: 845000, status: "removed" },
];
