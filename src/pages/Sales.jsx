import React, { useState, useMemo } from 'react';
import { usePharmacy } from '../context/PharmacyContext';
import './Sales.css';

const Sales = () => {
  const { medicines, addSale, addToast } = usePharmacy();
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [discountPct, setDiscountPct] = useState(0);

  const availableMedicines = useMemo(() => {
    if (!searchTerm) return [];
    const lower = searchTerm.toLowerCase();
    return medicines.filter(m => 
      m.stockQty > 0 && 
      (m.name.toLowerCase().includes(lower) || m.batchNo.toLowerCase().includes(lower))
    ).slice(0, 10);
  }, [medicines, searchTerm]);

  const addToCart = (med) => {
    const existing = cart.find(item => item.medicineId === med.id);
    if (existing) {
      if (existing.qty >= med.stockQty) {
        addToast(`Cannot add more than available stock (${med.stockQty})`, 'error');
        return;
      }
      setCart(cart.map(item => item.medicineId === med.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { medicineId: med.id, name: med.name, unitPrice: med.unitPrice, qty: 1, maxQty: med.stockQty }]);
    }
    setSearchTerm('');
  };

  const updateCartQty = (id, newQty) => {
    const item = cart.find(i => i.medicineId === id);
    if (!item) return;
    if (newQty > item.maxQty) {
      addToast(`Only ${item.maxQty} in stock`, 'error');
      newQty = item.maxQty;
    }
    if (newQty <= 0) {
      setCart(cart.filter(i => i.medicineId !== id));
    } else {
      setCart(cart.map(i => i.medicineId === id ? { ...i, qty: newQty } : i));
    }
  };

  const subTotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);
  const discountAmount = subTotal * (discountPct / 100);
  const taxableAmount = subTotal - discountAmount;
  const tax = taxableAmount * 0.18; // 18% GST
  const grandTotal = taxableAmount + tax;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    
    const saleData = {
      items: cart.map(i => ({ medicineId: i.medicineId, name: i.name, qty: i.qty, unitPrice: i.unitPrice, total: i.qty * i.unitPrice })),
      subTotal,
      discount: discountAmount,
      tax,
      grandTotal
    };

    addSale(saleData);
    setCart([]);
    setDiscountPct(0);
    // In a real app we would open the print modal here or directly invoke window.print()
    window.print();
  };

  // Format currency
  const mny = (val) => `$${val.toFixed(2)}`;

  return (
    <div className="sales-page">
      <div className="pos-layout hide-on-print">
        {/* Left column: Search & Inventory */}
        <div className="pos-left">
          <h2>Point of Sale</h2>
          <div className="search-box" style={{ width: '100%', marginBottom: '20px' }}>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Scan barcode or search medicine by name..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              autoFocus
            />
          </div>
          
          {searchTerm && (
            <div className="search-results animate-fade-in">
              {availableMedicines.length > 0 ? availableMedicines.map(med => (
                <div key={med.id} className="search-result-item" onClick={() => addToCart(med)}>
                  <div className="item-info">
                    <strong>{med.name}</strong>
                    <span className="text-muted">Batch: {med.batchNo} | Stock: {med.stockQty}</span>
                  </div>
                  <div className="item-price">{mny(med.unitPrice)}</div>
                </div>
              )) : (
                <div className="empty-results">No medicines found or out of stock.</div>
              )}
            </div>
          )}

          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.5 }}>
             <p>Use search above to add items to cart.</p>
          </div>
        </div>

        {/* Right column: Cart & Checkout */}
        <div className="pos-right animate-slide-up">
          <div className="cart-header">
            <h3>Current Bill</h3>
            <span className="badge">{cart.length} Items</span>
          </div>

          <div className="cart-items">
            {cart.length > 0 ? cart.map(item => (
              <div key={item.medicineId} className="cart-item">
                <div className="cart-item-details">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">{mny(item.unitPrice)}/unit</div>
                </div>
                <div className="cart-item-actions">
                  <button className="qty-btn" onClick={() => updateCartQty(item.medicineId, item.qty - 1)}>-</button>
                  <span className="qty-display">{item.qty}</span>
                  <button className="qty-btn" onClick={() => updateCartQty(item.medicineId, item.qty + 1)}>+</button>
                </div>
                <div className="cart-item-total">
                  {mny(item.unitPrice * item.qty)}
                </div>
              </div>
            )) : (
              <div className="empty-cart">
                <svg viewBox="0 0 24 24" fill="currentColor" width="48" height="48" style={{color: 'var(--border-light)', marginBottom: '12px'}}>
                  <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
                </svg>
                <p>Cart is empty</p>
              </div>
            )}
          </div>

          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{mny(subTotal)}</span>
            </div>
            <div className="summary-row">
              <span>Discount (%)</span>
              <input 
                type="number" 
                className="discount-input" 
                max="100" min="0" 
                value={discountPct} 
                onChange={e => setDiscountPct(Number(e.target.value))}
              />
            </div>
            <div className="summary-row">
              <span>Tax (GST 18%)</span>
              <span>{mny(tax)}</span>
            </div>
            <div className="summary-row grand-total">
              <span>Grand Total</span>
              <span>{mny(grandTotal)}</span>
            </div>
            
            <button 
              className="btn btn-primary checkout-btn" 
              onClick={handleCheckout} 
              disabled={cart.length === 0}
            >
              Generate Bill & Print
            </button>
          </div>
        </div>
      </div>

      {/* Print-only Invoice Area */}
      <div className="print-only invoice-print animate-fade-in">
        <div className="invoice-header">
          <h1>PharmaCare Rx</h1>
          <p>123 Health Ave, Wellness City</p>
          <p>GSTIN: 29AABBCCDD1234</p>
        </div>
        
        <div className="invoice-meta">
          <div><label>Date:</label> {new Date().toLocaleDateString()}</div>
          <div><label>Time:</label> {new Date().toLocaleTimeString()}</div>
        </div>

        <table className="invoice-table">
          <thead>
            <tr>
              <th>Item</th>
              <th className="right-align">Qty</th>
              <th className="right-align">Rate</th>
              <th className="right-align">Amount</th>
            </tr>
          </thead>
          <tbody>
            {cart.map(item => (
              <tr key={item.medicineId}>
                <td>{item.name}</td>
                <td className="right-align">{item.qty}</td>
                <td className="right-align">{mny(item.unitPrice)}</td>
                <td className="right-align">{mny(item.unitPrice * item.qty)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="invoice-totals">
          <div className="total-row">
            <span>Subtotal:</span>
            <span>{mny(subTotal)}</span>
          </div>
          {discountAmount > 0 && (
            <div className="total-row">
              <span>Discount ({discountPct}%):</span>
              <span>-{mny(discountAmount)}</span>
            </div>
          )}
          <div className="total-row">
            <span>GST (18%):</span>
            <span>{mny(tax)}</span>
          </div>
          <div className="total-row grand">
            <span>Total Payable:</span>
            <span>{mny(grandTotal)}</span>
          </div>
        </div>

        <div className="invoice-footer">
          <p>Thank you for your visit!</p>
          <p>Wishing you a quick recovery.</p>
        </div>
      </div>
    </div>
  );
};

export default Sales;
