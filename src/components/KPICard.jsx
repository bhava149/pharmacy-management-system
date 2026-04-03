import React from 'react';
import './KPICard.css';

const KPICard = ({ title, value, icon, trend, trendLabel, colorClass = 'teal' }) => {
  return (
    <div className={`kpi-card kpi-${colorClass} animate-slide-up`}>
      <div className="kpi-header">
        <h3 className="kpi-title">{title}</h3>
        <div className={`kpi-icon-wrapper bg-${colorClass}`}>
          {icon}
        </div>
      </div>
      <div className="kpi-body">
        <h2 className="kpi-value">{value}</h2>
        {trend !== undefined && (
          <div className={`kpi-trend trend-${trend >= 0 ? 'up' : 'down'}`}>
            <span className="trend-value">
              {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
            </span>
            <span className="trend-label">{trendLabel}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default KPICard;
