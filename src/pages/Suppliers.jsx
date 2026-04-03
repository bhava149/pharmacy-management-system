import React, { useState } from 'react';
import { usePharmacy } from '../context/PharmacyContext';
import DataTable from '../components/DataTable';
import { Modal, ConfirmDialog } from '../components/Modal';

const Suppliers = () => {
  const { suppliers, addSupplier, updateSupplier, deleteSupplier } = usePharmacy();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [currentSup, setCurrentSup] = useState(null);

  const handleEdit = (sup) => {
    setCurrentSup(sup);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (sup) => {
    setCurrentSup(sup);
    setIsDeleteOpen(true);
  };

  const handleConfirmDelete = () => {
    if (currentSup) {
      deleteSupplier(currentSup.id);
      setCurrentSup(null);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const supData = {
      name: formData.get('name'),
      contact: formData.get('contact'),
      email: formData.get('email'),
      address: formData.get('address'),
      lastOrderDate: currentSup?.lastOrderDate || 'Never'
    };

    if (currentSup && currentSup.id) {
      updateSupplier(currentSup.id, supData);
    } else {
      addSupplier(supData);
    }
    setIsModalOpen(false);
    setCurrentSup(null);
  };

  const columns = [
    { key: 'name', label: 'Supplier Name' },
    { key: 'contact', label: 'Contact No.', render: row => <span className="font-mono">{row.contact}</span> },
    { key: 'email', label: 'Email' },
    { key: 'address', label: 'Address' },
    { key: 'lastOrderDate', label: 'Last Order' },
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
        data={suppliers} 
        searchPlaceholder="Search suppliers by name or email..."
        actions={
          <button className="btn btn-primary" onClick={() => { setCurrentSup(null); setIsModalOpen(true); }}>
            + Add Supplier
          </button>
        }
      />

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={currentSup ? "Edit Supplier" : "Add New Supplier"}
      >
        <form onSubmit={handleFormSubmit}>
          <div className="form-group">
            <label>Supplier Name</label>
            <input type="text" name="name" className="form-control" defaultValue={currentSup?.name || ''} required />
          </div>
          <div className="form-group">
            <label>Contact Number</label>
            <input type="text" name="contact" className="form-control" defaultValue={currentSup?.contact || ''} required />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" name="email" className="form-control" defaultValue={currentSup?.email || ''} required />
          </div>
          <div className="form-group">
            <label>Physical Address</label>
            <textarea name="address" className="form-control" defaultValue={currentSup?.address || ''} rows="3" required></textarea>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '24px' }}>
            <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">{currentSup ? 'Save Changes' : 'Add Supplier'}</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog 
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Supplier"
        message={`Are you sure you want to delete ${currentSup?.name}?`}
        confirmText="Delete"
        type="danger"
      />
    </div>
  );
};

export default Suppliers;
