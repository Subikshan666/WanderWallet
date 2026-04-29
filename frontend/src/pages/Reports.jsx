import React from 'react';

const Reports = ({ showNotif, trips = [], expenses = [] }) => {
  const totalSpent = expenses.reduce((acc, curr) => acc + Number(curr.amount || 0), 0);
  const totalBudget = trips.reduce((acc, curr) => acc + Number(curr.budget || 0), 0);
  const savings = Math.max(0, totalBudget - totalSpent);
  const savingsPct = totalBudget > 0 ? ((savings / totalBudget) * 100).toFixed(1) : 0;
  const avgPerTrip = trips.length > 0 ? (totalSpent / trips.length).toFixed(0) : 0;
  const overallPct = totalBudget > 0 ? Math.min(100, Math.round((totalSpent / totalBudget) * 100)) : 0;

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

  return (
    <div className="screen active">
      <div className="grid3" style={{ marginBottom: 18 }}>
        <div className="stat-card">
          <div className="stat-label">TOTAL SPENT</div>
          <div className="stat-value">₹{totalSpent.toLocaleString('en-IN')}</div>
          <div className="stat-sub">Across all {trips.length} trips</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">SAVINGS</div>
          <div className="stat-value green">₹{savings.toLocaleString('en-IN')}</div>
          <div className="stat-sub">{savingsPct}% under budget</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">AVG PER TRIP</div>
          <div className="stat-value white">₹{Number(avgPerTrip).toLocaleString('en-IN')}</div>
          <div className="stat-sub">Based on {trips.length} trips</div>
        </div>
      </div>

      <div className="grid2">
        <div className="card">
          <div className="card-title">TRIP-WISE BREAKDOWN</div>
          {trips.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '20px 0', color: 'var(--faint)', fontSize: 10 }}>NO TRIPS TO REPORT.</div>
          ) : (
            trips.map((trip, idx) => {
              const tripExpenses = expenses.filter(e => e.tripName === trip.name).reduce((acc, curr) => acc + Number(curr.amount), 0);
              const pct = trip.budget > 0 ? Math.min(100, Math.round((tripExpenses / trip.budget) * 100)) : 0;
              return (
                <div className="trip-item" key={idx}>
                  <div className="trip-icon">✈️</div>
                  <div className="trip-info">
                    <div className="trip-name">{trip.name}</div>
                    <div className="progress-wrap">
                      <div className="progress-track"><div className={`progress-fill ${pct < 50 ? 'green' : ''}`} style={{ width: `${pct}%` }}></div></div>
                    </div>
                  </div>
                  <div className="trip-amount">₹{tripExpenses.toLocaleString('en-IN')}</div>
                </div>
              );
            })
          )}
        </div>

        <div className="card">
          <div className="card-title">CATEGORY-WISE SPENDING</div>
          {Object.keys(categoryTotals).length === 0 ? (
            <div style={{ textAlign: 'center', padding: '20px 0', color: 'var(--faint)', fontSize: 10 }}>NO EXPENSES YET.</div>
          ) : (
            Object.entries(categoryTotals)
              .sort((a, b) => b[1] - a[1])
              .map(([cat, amt], idx) => {
                const pct = totalSpent > 0 ? Math.round((amt / totalSpent) * 100) : 0;
                return (
                  <div className="mini-bar-row" key={idx}>
                    <div className="mini-bar-label">{cat}</div>
                    <div className="mini-bar-track"><div className="mini-bar-fill" style={{ width: `${pct}%`, background: catColors[cat] || catColors['OTHERS'] }}></div></div>
                    <div className="mini-bar-val">₹{amt.toLocaleString('en-IN')}</div>
                  </div>
                );
              })
          )}

          <div className="divider"></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ width: '100%' }}>
              <div style={{ fontSize: 8, letterSpacing: 2, color: 'var(--faint)' }}>OVERALL BUDGET USAGE</div>
              <div style={{ marginTop: 8 }}>
                <div className="progress-track" style={{ height: 5, borderRadius: 3 }}><div className="progress-fill" style={{ height: 5, borderRadius: 3, width: `${overallPct}%` }}></div></div>
              </div>
              <div style={{ fontSize: 9, color: 'var(--gold)', marginTop: 5, letterSpacing: 1 }}>{overallPct}% of ₹{totalBudget.toLocaleString('en-IN')}</div>
            </div>
          </div>

          <div style={{ marginTop: 20 }}>
            <button className="btn-gold btn-full" onClick={() => showNotif('Full report exported as PDF!')}>EXPORT FULL REPORT ↗</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
