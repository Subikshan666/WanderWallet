import React from 'react';

const Dashboard = ({ showNotif, trips, expenses }) => {

  const totalSpent = expenses.reduce((acc, curr) => acc + Number(curr.amount || 0), 0);
  const totalBudget = trips.reduce((acc, curr) => acc + Number(curr.budget || 0), 0);
  const budgetRemaining = Math.max(0, totalBudget - totalSpent);

  // Group categories
  const categoryTotals = expenses.reduce((acc, curr) => {
    const cat = curr.category.toUpperCase();
    acc[cat] = (acc[cat] || 0) + Number(curr.amount);
    return acc;
  }, {});

  const catColors = {
    FLIGHTS: '#c9a84c',
    HOTELS: '#6ab187',
    FOOD: '#85b7eb',
    TRANSPORT: '#c97b6a',
    SHOPPING: '#9b7ec8',
    OTHERS: '#a0a0a0'
  };

  // Build last 7 months of spending from real expense data
  const MONTH_LABELS = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  const now = new Date();
  const monthlyData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - 6 + i, 1);
    const label = MONTH_LABELS[d.getMonth()];
    const total = expenses
      .filter(e => {
        const ed = new Date(e.date);
        return ed.getFullYear() === d.getFullYear() && ed.getMonth() === d.getMonth();
      })
      .reduce((acc, e) => acc + Number(e.amount || 0), 0);
    return { label, total, isCurrent: i === 6 };
  });
  const maxMonthly = Math.max(...monthlyData.map(m => m.total), 1);
  const hasMonthlyData = monthlyData.some(m => m.total > 0);

  return (
    <div className="screen active">
      <div className="grid3">
        <div className="stat-card">
          <div className="stat-label">TOTAL SPENT</div>
          <div className="stat-value">₹{totalSpent.toLocaleString('en-IN')}</div>
          <div className="stat-sub"><span className="up">↑ 0%</span> &nbsp;vs last month</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">ACTIVE TRIPS</div>
          <div className="stat-value white">{trips.length}</div>
          <div className="stat-sub">0 upcoming &nbsp;·&nbsp; {trips.length} ongoing</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">BUDGET REMAINING</div>
          <div className="stat-value green">₹{budgetRemaining.toLocaleString('en-IN')}</div>
          <div className="stat-sub">of ₹{totalBudget.toLocaleString('en-IN')} total</div>
        </div>
      </div>

      <div className="grid21">
        {/* Recent Trips */}
        <div className="card">
          <div className="card-title" style={{ marginBottom: 16 }}>RECENT TRIPS</div>

          {trips.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '20px 0', color: 'var(--faint)', fontSize: 10 }}>NO TRIPS CREATED YET.</div>
          ) : (
            trips.slice(0, 4).map((trip, idx) => {
              const tripExpenses = expenses.filter(e => e.tripName === trip.name).reduce((acc, curr) => acc + Number(curr.amount), 0);
              const pct = trip.budget > 0 ? Math.min(100, Math.round((tripExpenses / trip.budget) * 100)) : 0;
              return (
                <div className="trip-item" key={idx}>
                  <div className="trip-icon">✈️</div>
                  <div className="trip-info">
                    <div className="trip-name">{trip.destination} · {trip.name}</div>
                    <div className="trip-date">{trip.startDate} – {trip.endDate}</div>
                    <div className="progress-wrap">
                      <div className="progress-row"><span>Budget used</span><span>{pct}%</span></div>
                      <div className="progress-track"><div className={`progress-fill ${pct < 50 ? 'green' : ''}`} style={{ width: `${pct}%` }}></div></div>
                    </div>
                  </div>
                  <div className="trip-amount">₹{tripExpenses.toLocaleString('en-IN')}</div>
                </div>
              );
            })
          )}
        </div>

        {/* Categories */}
        <div className="card">
          <div className="card-title">EXPENSE CATEGORIES</div>
          {Object.keys(categoryTotals).length === 0 ? (
            <div style={{ textAlign: 'center', padding: '20px 0', color: 'var(--faint)', fontSize: 10 }}>NO EXPENSES YET.</div>
          ) : (
            Object.entries(categoryTotals)
              .sort((a, b) => b[1] - a[1])
              .map(([cat, amt], idx) => {
                const pct = totalSpent > 0 ? Math.round((amt / totalSpent) * 100) : 0;
                return (
                  <div className="cat-item" key={idx}>
                    <div className="cat-dot" style={{ background: catColors[cat] || catColors['OTHERS'] }}></div>
                    <div className="cat-name">{cat}</div>
                    <div className="cat-amount">₹{amt.toLocaleString('en-IN')}</div>
                    <div className="cat-pct">{pct}%</div>
                  </div>
                )
              })
          )}
        </div>
      </div>

      {/* Monthly Chart */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">MONTHLY SPENDING TREND</div>
          {hasMonthlyData && (
            <button className="btn-outline" onClick={() => showNotif('Report exported successfully!')}>EXPORT PDF ↗</button>
          )}
        </div>
        {hasMonthlyData ? (
          <div className="bar-chart">
            {monthlyData.map((m, i) => {
              const barH = Math.max(4, Math.round((m.total / maxMonthly) * 90));
              return (
                <div className="bar-col" key={i}>
                  <div
                    className={`bar-fill${m.isCurrent ? ' active' : ''}`}
                    style={{ height: m.total > 0 ? barH : 4, opacity: m.total > 0 ? 1 : 0.15 }}
                    title={`₹${m.total.toLocaleString('en-IN')}`}
                  />
                  <div className={`bar-label${m.isCurrent ? ' active' : ''}`}>{m.label}</div>
                </div>
              );
            })}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--faint)', fontSize: 10, letterSpacing: 2 }}>
            NO SPENDING DATA YET.
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
