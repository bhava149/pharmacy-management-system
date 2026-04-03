import React, { useState } from 'react';
import { usePharmacy } from '../context/PharmacyContext';
import KPICard from '../components/KPICard';

const Reports = () => {
  const { salesHistory, medicines, addToast } = usePharmacy();
  
  // Date range filters (mock defaults to current month)
  const today = new Date();
  const firstDay = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split('T')[0];
  const currentDay = today.toISOString().split('T')[0];
  
  const [fromDate, setFromDate] = useState(firstDay);
  const [toDate, setToDate] = useState(currentDay);

  const handleExport = () => {
    addToast('Report data successfully exported to CSV!', 'success');
  };

  // Calculations
  const filteredSales = salesHistory.filter(sale => sale.date >= fromDate && sale.date <= toDate);
  const totalRevenue = filteredSales.reduce((acc, sale) => acc + sale.grandTotal, 0);
  const totalUnitsSold = filteredSales.reduce((acc, sale) => acc + sale.items.reduce((sum, item) => sum + item.qty, 0), 0);
  
  const currentStockValue = medicines.reduce((acc, med) => acc + (med.stockQty * med.unitPrice), 0);
  const lowStockCount = medicines.filter(m => m.stockQty <= 20).length;

  const mny = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  return (
    <div className="page-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      <div style={{ background: 'var(--bg-surface)', padding: '24px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
        <h3 style={{ margin: 0, marginRight: 'auto' }}>Filter Reports</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <label style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>From:</label>
          <input type="date" className="form-control" style={{ width: '160px' }} value={fromDate} onChange={e => setFromDate(e.target.value)} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <label style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>To:</label>
          <input type="date" className="form-control" style={{ width: '160px' }} value={toDate} onChange={e => setToDate(e.target.value)} />
        </div>
        <button className="btn btn-outline" onClick={handleExport}>
          <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
          Export CSV
        </button>
      </div>

      <div>
        <h2 style={{ fontSize: '20px', marginBottom: '16px', color: 'var(--teal-primary)' }}>Sales Summary</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
          <KPICard title="Revenue Generated" value={mny(totalRevenue)} colorClass="teal" />
          <KPICard title="Units Sold" value={totalUnitsSold.toLocaleString()} colorClass="blue" />
          <KPICard title="Total Transactions" value={filteredSales.length} colorClass="amber" />
        </div>
      </div>

      <div>
        <h2 style={{ fontSize: '20px', marginBottom: '16px', color: 'var(--teal-primary)' }}>Inventory Summary</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
          <KPICard title="Total Stock Value" value={mny(currentStockValue)} colorClass="blue" />
          <KPICard title="Items Low in Stock" value={lowStockCount} colorClass="rose" />
        </div>
      </div>

    </div>
  );
};

export default Reports;
