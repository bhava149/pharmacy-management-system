import React, { useState } from 'react';
import { usePharmacy } from '../context/PharmacyContext';
import DataTable from '../components/DataTable';
import Badge from '../components/Badge';
import { Modal, ConfirmDialog } from '../components/Modal';

const Inventory = () => {
  const { medicines, suppliers, addMedicine, updateMedicine, deleteMedicine } = usePharmacy();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [currentMed, setCurrentMed] = useState(null);

  // Helper to determine status based on stock and expiry
  const getStatus = (med) => {
    const daysToExpiry = (new Date(med.expiryDate) - new Date()) / (1000 * 60 * 60 * 24);
    if (med.stockQty === 0) return { label: 'Out of Stock', variant: 'danger' };
    if (daysToExpiry < 30) return { label: 'Expiring Soon', variant: 'warning' };
    if (med.stockQty < 20) return { label: 'Low Stock', variant: 'warning' };
    return { label: 'In Stock', variant: 'success' };
  };

  const handleEdit = (med) => {
    setCurrentMed(med);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (med) => {
    setCurrentMed(med);
    setIsDeleteOpen(true);
  };

  const handleConfirmDelete = () => {
    if (currentMed) {
      deleteMedicine(currentMed.id);
      setCurrentMed(null);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const medData = {
      name: formData.get('name'),
      category: formData.get('category'),
      batchNo: formData.get('batchNo'),
      expiryDate: formData.get('expiryDate'),
      stockQty: parseInt(formData.get('stockQty')),
      unitPrice: parseFloat(formData.get('unitPrice')),
      supplierId: formData.get('supplierId'),
    };

    if (currentMed && currentMed.id) {
      updateMedicine(currentMed.id, medData);
    } else {
      addMedicine(medData);
    }
    setIsModalOpen(false);
    setCurrentMed(null);
  };

  const columns = [
    { key: 'name', label: 'Medicine Name' },
    { key: 'category', label: 'Category' },
    { key: 'batchNo', label: 'Batch No' },
    { 
      key: 'expiryDate', 
      label: 'Expiry Date',
      render: (row) => {
        const daysToExpiry = (new Date(row.expiryDate) - new Date()) / (1000 * 60 * 60 * 24);
        const isExpiring = daysToExpiry < 30;
        return <span style={{ color: isExpiring ? 'var(--danger)' : 'inherit', fontWeight: isExpiring ? 600 : 400 }}>{row.expiryDate}</span>;
      }
    },
    { 
      key: 'stockQty', 
      label: 'Stock',
      align: 'right',
      render: (row) => <span style={{fontFamily: 'var(--font-mono)'}}>{row.stockQty}</span>
    },
    { 
      key: 'unitPrice', 
      label: 'Price',
      align: 'right',
      render: (row) => <span style={{fontFamily: 'var(--font-mono)'}}>${row.unitPrice.toFixed(2)}</span>
    },
    {
      key: 'status',
      label: 'Status',
      sortable: false,
      render: (row) => {
        const status = getStatus(row);
        return <Badge variant={status.variant}>{status.label}</Badge>;
      }
    },
    {
      key: 'actions',
      label: 'Actions',
      sortable: false,
      align: 'right',
      render: (row) => (
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
          <button className="btn btn-outline" onClick={() => handleEdit(row)} style={{padding: '6px 10px'}}>Edit</button>
          <button className="btn btn-outline" onClick={() => handleDeleteClick(row)} style={{padding: '6px 10px', color: 'var(--danger)', borderColor: 'var(--danger-bg)'}}>Delete</button>
        </div>
      )
    }
  ];

  return (
    <div className="page-wrapper">
      <DataTable 
        columns={columns} 
        data={medicines} 
        searchPlaceholder="Search medicines by name, category, or batch..."
        actions={
          <button className="btn btn-primary" onClick={() => { setCurrentMed(null); setIsModalOpen(true); }}>
            + Add Medicine
          </button>
        }
      />

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={currentMed ? "Edit Medicine" : "Add New Medicine"}
      >
        <form id="medicineForm" onSubmit={handleFormSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>Medicine Name</label>
              <input type="text" name="name" className="form-control" defaultValue={currentMed?.name || ''} required />
            </div>
            <div className="form-group">
              <label>Category</label>
              <input type="text" name="category" className="form-control" defaultValue={currentMed?.category || ''} required />
            </div>
            <div className="form-group">
              <label>Batch No</label>
              <input type="text" name="batchNo" className="form-control" defaultValue={currentMed?.batchNo || ''} required />
            </div>
            <div className="form-group">
              <label>Expiry Date</label>
              <input type="date" name="expiryDate" className="form-control" defaultValue={currentMed?.expiryDate || ''} required />
            </div>
            <div className="form-group">
              <label>Stock Quantity</label>
              <input type="number" name="stockQty" min="0" className="form-control" defaultValue={currentMed?.stockQty || 0} required />
            </div>
            <div className="form-group">
              <label>Unit Price ($)</label>
              <input type="number" name="unitPrice" step="0.01" min="0" className="form-control" defaultValue={currentMed?.unitPrice || ''} required />
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label>Supplier</label>
              <select name="supplierId" className="form-control" defaultValue={currentMed?.supplierId || ''} required>
                <option value="" disabled>Select Supplier</option>
                {suppliers.map(sup => (
                  <option key={sup.id} value={sup.id}>{sup.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '24px' }}>
            <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">{currentMed ? 'Save Changes' : 'Add Medicine'}</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog 
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Medicine"
        message={`Are you sure you want to delete ${currentMed?.name}? This action cannot be undone.`}
        confirmText="Delete"
        type="danger"
      />
    </div>
  );
};

export default Inventory;
