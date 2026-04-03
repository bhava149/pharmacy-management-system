import React from 'react';

// Bespoke SVG Line Chart component completely built from scratch without libraries
export const LineChart = ({ data, color = 'var(--teal-primary)', height = 150, width = 600 }) => {
  if (!data || data.length === 0) return <div style={{height}} className="empty-chart">No data available</div>;
  
  const values = data.map(d => d.value);
  const max = Math.max(...values, 1) * 1.1; // Add 10% padding top
  const min = 0; // Fixed baseline
  
  // Calculate SVG points string
  const points = data.map((d, i) => {
    const x = (i / Math.max(data.length - 1, 1)) * width;
    const y = height - ((d.value - min) / (max - min)) * height;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div style={{ position: 'relative', width: '100%', height }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        {/* Draw subtle grid lines (3 horizontal) */}
        {[0.25, 0.5, 0.75].map((pct, i) => (
          <line key={i} x1="0" y1={height * pct} x2={width} y2={height * pct} stroke="var(--border-light)" strokeWidth="1" strokeDasharray="4 4" />
        ))}
        {/* Bottom axis line */}
        <line x1="0" y1={height - 1} x2={width} y2={height - 1} stroke="var(--border-color)" strokeWidth="2" />
        
        {/* The data line path */}
        <polyline 
          fill="none" 
          stroke={color} 
          strokeWidth="3" 
          points={points} 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        
        {/* Data points (circles) */}
        {data.map((d, i) => {
          const x = (i / Math.max(data.length - 1, 1)) * width;
          const y = height - ((d.value - min) / (max - min)) * height;
          return (
            <circle key={i} cx={x} cy={y} r="4" fill="white" stroke={color} strokeWidth="2">
              <title>{`${d.label}: ${d.value}`}</title>
            </circle>
          );
        })}
      </svg>
    </div>
  );
};

// Bespoke SVG Bar Chart
export const BarChart = ({ data, color = 'var(--teal-light)', height = 150, width = 600 }) => {
  if (!data || data.length === 0) return <div style={{height}} className="empty-chart">No data available</div>;
  
  const max = Math.max(...data.map(d => d.value), 1) * 1.1;
  const barWidth = (width / data.length) * 0.6; // 60% of available slot
  const pxPerUnit = width / data.length;

  return (
    <div style={{ position: 'relative', width: '100%', height }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        {/* Bottom axis line */}
        <line x1="0" y1={height - 1} x2={width} y2={height - 1} stroke="var(--border-color)" strokeWidth="2" />
        
        {data.map((d, i) => {
          const barH = (d.value / max) * height;
          const x = i * pxPerUnit + (pxPerUnit - barWidth) / 2;
          const y = height - barH;
          return (
            <g key={i}>
              <rect x={x} y={y} width={barWidth} height={barH} fill={color} rx="4" ry="4">
                <title>{`${d.label}: ${d.value}`}</title>
              </rect>
              {/* Optional labels below if needed, but handled organically by title tooltip for simplicity here */}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
