import React from 'react';

const StatCard = ({ title, value, subtext, color = 'var(--gold-primary)' }) => {
  return (
    <div className="luxury-card stat-card">
      <label className="muted-text">{title}</label>
      <div className="value luxury-number" style={{ color }}>{value}</div>
      {subtext && <p className="subtext muted-text">{subtext}</p>}
    </div>
  );
};

export default StatCard;
