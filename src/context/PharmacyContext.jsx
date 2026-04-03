import React, { createContext, useContext, useState } from 'react';
import { mockMedicines, mockSuppliers, mockPatients, mockSalesHistory } from '../data/mockData.js';

const PharmacyContext = createContext();

export const usePharmacy = () => useContext(PharmacyContext);

export const PharmacyProvider = ({ children }) => {
  const [medicines, setMedicines] = useState(mockMedicines);
  const [suppliers, setSuppliers] = useState(mockSuppliers);
  const [patients, setPatients] = useState(mockPatients);
  const [salesHistory, setSalesHistory] = useState(mockSalesHistory);
  const [toasts, setToasts] = useState([]);

  // Toast Functionality
  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 3000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Medicine CRUD
  const addMedicine = (med) => {
    const newMed = { ...med, id: `M${String(medicines.length + 1).padStart(3, '0')}` };
    setMedicines([...medicines, newMed]);
    addToast('Medicine added successfully!');
  };

  const updateMedicine = (id, updatedMed) => {
    setMedicines(medicines.map(m => m.id === id ? { ...m, ...updatedMed } : m));
    addToast('Medicine updated successfully!');
  };

  const deleteMedicine = (id) => {
    setMedicines(medicines.filter(m => m.id !== id));
    addToast('Medicine deleted successfully!', 'error');
  };

  // Supplier CRUD
  const addSupplier = (sup) => {
    const newSup = { ...sup, id: `S${String(suppliers.length + 1).padStart(3, '0')}` };
    setSuppliers([...suppliers, newSup]);
    addToast('Supplier added successfully!');
  };

  const updateSupplier = (id, updatedSup) => {
    setSuppliers(suppliers.map(s => s.id === id ? { ...s, ...updatedSup } : s));
    addToast('Supplier updated successfully!');
  };

  const deleteSupplier = (id) => {
    setSuppliers(suppliers.filter(s => s.id !== id));
    addToast('Supplier deleted successfully!', 'error');
  };

  // POS - Add Sale
  const addSale = (saleData) => {
    // Generate Invoice ID
    const today = new Date().toISOString().split('T')[0].replace(/-/g, '');
    const newSale = {
      ...saleData,
      invoiceId: `INV-${today}-${salesHistory.length + 100}`,
      date: new Date().toISOString().split('T')[0]
    };
    
    // Deduct stock
    const updatedMeds = [...medicines];
    saleData.items.forEach(item => {
      const idx = updatedMeds.findIndex(m => m.id === item.medicineId);
      if (idx !== -1) {
        updatedMeds[idx] = { ...updatedMeds[idx], stockQty: Math.max(0, updatedMeds[idx].stockQty - item.qty) };
      }
    });

    setMedicines(updatedMeds);
    setSalesHistory([newSale, ...salesHistory]);
    addToast(`Sale ${newSale.invoiceId} completed successfully!`);
  };

  const value = {
    medicines, addMedicine, updateMedicine, deleteMedicine,
    suppliers, addSupplier, updateSupplier, deleteSupplier,
    patients, setPatients,
    salesHistory, addSale,
    toasts, addToast, removeToast
  };

  return (
    <PharmacyContext.Provider value={value}>
      {children}
    </PharmacyContext.Provider>
  );
};
