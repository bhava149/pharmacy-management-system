import React, { useMemo } from 'react';
import { usePharmacy } from '../context/PharmacyContext';
import KPICard from '../components/KPICard';
import { LineChart, BarChart } from '../components/MiniChart';
import './Dashboard.css';

const Dashboard = () => {
  const { medicines, salesHistory } = usePharmacy();
  
  // Calculate KPIs
  const totalMedicines = medicines.length;
  const lowStockThreshold = 20;
  const lowStockCount = medicines.filter(m => m.stockQty <= lowStockThreshold).length;

  const today = new Date().toISOString().split('T')[0];
  const todaysSales = salesHistory
    .filter(sale => sale.date === today)
    .reduce((sum, sale) => sum + sale.grandTotal, 0);

  // Group last 7 days sales for trend lines
  const salesTrendData = useMemo(() => {
    const data = [];
    const _today = new Date();
    // Go back 7 days
    for (let i = 6; i >= 0; i--) {
      const d = new Date(_today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const dailySum = salesHistory
        .filter(sale => sale.date === dateStr)
        .reduce((sum, sale) => sum + sale.grandTotal, 0);
      data.push({ label: dateStr, value: dailySum });
    }
    return data;
  }, [salesHistory]);

  // Find top selling medicines by quantity
  const topMedicinesData = useMemo(() => {
    const counts = {};
    salesHistory.forEach(sale => {
      sale.items.forEach(item => {
        counts[item.name] = (counts[item.name] || 0) + item.qty;
      });
    });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5) // top 5
      .map(([name, qty]) => ({ label: name, value: qty }));
  }, [salesHistory]);

  // Money formatter
  const formatMoney = (amount) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);

  // Icons
  const Icons = {
    meds: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-8 4h2v3h3v2h-3v3h-2v-3H8V9h3V7z" /></svg>,
    alert: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L1 21h22M12 6l7.53 13H4.47M11 10v4h2v-4m-2 6v2h2v-2" /></svg>,
    sales: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" /></svg>,
    revenue: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 9.2h3V19H5zm6-6h3v15h-3zm6 10.5h3V19h-3z" /></svg>
  };

  return (
    <div className="dashboard-page">
      <div className="kpi-grid">
        <KPICard title="Total Medicines" value={totalMedicines} icon={Icons.meds} colorClass="blue" />
        <KPICard title="Low Stock Alerts" value={lowStockCount} icon={Icons.alert} colorClass="rose" trend={lowStockCount > 5 ? -15 : 0} trendLabel="vs last week" />
        <KPICard title="Today's Sales" value={formatMoney(todaysSales)} icon={Icons.sales} colorClass="teal" trend={12} trendLabel="vs yesterday" />
        <KPICard title="Monthly Revenue" value={formatMoney(todaysSales * 30 + 15000)} icon={Icons.revenue} colorClass="amber" trend={8} trendLabel="vs last month" />
      </div>

      <div className="charts-grid animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <div className="chart-card">
          <div className="chart-header">
            <h3>Sales Trend (Last 7 Days)</h3>
          </div>
          <div className="chart-body">
            <LineChart data={salesTrendData} color="var(--teal-primary)" height={180} />
          </div>
        </div>
        <div className="chart-card">
          <div className="chart-header">
            <h3>Top Selling Medicines</h3>
          </div>
          <div className="chart-body">
            <BarChart data={topMedicinesData} color="#f59e0b" height={180} />
            <div className="bar-labels">
              {topMedicinesData.map((d, i) => (
                <span key={i} className="bar-label-text" title={d.label}>{d.label.substring(0,8)}...</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="recent-activity animate-slide-up" style={{ animationDelay: '0.2s' }}>
        <div className="card-header">
          <h3>Recent Transactions</h3>
          <button className="text-button">View All</button>
        </div>
        <div className="table-responsive">
          <table className="simple-table">
            <thead>
              <tr>
                <th>Invoice ID</th>
                <th>Date</th>
                <th>Items</th>
                <th className="right-align">Subtotal</th>
                <th className="right-align">Total</th>
              </tr>
            </thead>
            <tbody>
              {salesHistory.slice(0, 5).map(sale => (
                <tr key={sale.invoiceId}>
                  <td className="font-mono">{sale.invoiceId}</td>
                  <td>{sale.date}</td>
                  <td className="muted-text">{sale.items.length} items</td>
                  <td className="right-align font-mono muted-text">{formatMoney(sale.subTotal)}</td>
                  <td className="right-align font-mono font-medium">{formatMoney(sale.grandTotal)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
