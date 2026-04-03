import React, { useState } from 'react';
import { usePharmacy } from '../context/PharmacyContext';
import DataTable from '../components/DataTable';
import { Modal, ConfirmDialog } from '../components/Modal';

const Patients = () => {
  const { patients, setPatients, addToast } = usePharmacy();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [currentPat, setCurrentPat] = useState(null);

  const mny = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  const handleEdit = (pat) => {
    setCurrentPat(pat);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (pat) => {
    setCurrentPat(pat);
    setIsDeleteOpen(true);
  };

  const handleConfirmDelete = () => {
    if (currentPat) {
      setPatients(patients.filter(p => p.id !== currentPat.id));
      addToast('Patient record deleted successfully.', 'error');
      setCurrentPat(null);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const patData = {
      name: formData.get('name'),
      age: parseInt(formData.get('age')),
      contact: formData.get('contact'),
      totalPurchases: currentPat?.totalPurchases || 0,
      lastVisit: currentPat?.lastVisit || new Date().toISOString().split('T')[0]
    };

    if (currentPat && currentPat.id) {
      setPatients(patients.map(p => p.id === currentPat.id ? { ...p, ...patData } : p));
      addToast('Patient updated successfully!');
    } else {
      const newPat = { ...patData, id: `P${String(patients.length + 1).padStart(3, '0')}` };
      setPatients([...patients, newPat]);
      addToast('Patient registered successfully!');
    }
    
    // Mock handling of file upload
    const file = formData.get('prescription');
    if (file && file.size > 0) {
      addToast(`Prescription ${file.name} uploaded to records.`);
    }

    setIsModalOpen(false);
    setCurrentPat(null);
  };

  const columns = [
    { key: 'name', label: 'Patient Name' },
    { key: 'age', label: 'Age', align: 'right', render: row => <span className="font-mono">{row.age}</span> },
    { key: 'contact', label: 'Contact No.', render: row => <span className="font-mono">{row.contact}</span> },
    { key: 'lastVisit', label: 'Last Visit' },
    { key: 'totalPurchases', label: 'Total Purchases', align: 'right', render: row => <span className="font-mono font-medium">{mny(row.totalPurchases)}</span> },
    {
      key: 'actions',
      label: 'Actions',
      sortable: false,
      align: 'right',
      render: (row) => (
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
          <button className="btn btn-outline" onClick={() => handleEdit(row)} style={{padding: '6px 10px'}}>Profile</button>
          <button className="btn btn-outline" onClick={() => handleDeleteClick(row)} style={{padding: '6px 10px', color: 'var(--danger)', borderColor: 'var(--danger-bg)'}}>Delete</button>
        </div>
      )
    }
  ];

  return (
    <div className="page-wrapper">
      <DataTable 
        columns={columns} 
        data={patients} 
        searchPlaceholder="Search patients by name or contact..."
        actions={
          <button className="btn btn-primary" onClick={() => { setCurrentPat(null); setIsModalOpen(true); }}>
            + Register Patient
          </button>
        }
      />

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={currentPat ? "Patient Profile" : "Register New Patient"}
      >
        <form onSubmit={handleFormSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>Patient Name</label>
              <input type="text" name="name" className="form-control" defaultValue={currentPat?.name || ''} required />
            </div>
            <div className="form-group">
              <label>Age</label>
              <input type="number" name="age" className="form-control" defaultValue={currentPat?.age || ''} required />
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label>Contact Number</label>
              <input type="text" name="contact" className="form-control" defaultValue={currentPat?.contact || ''} required />
            </div>

            <div className="form-group" style={{ gridColumn: '1 / -1', marginTop: '12px', padding: '16px', background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', border: '1px dashed var(--border-color)' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
                Upload Prescription (Optional)
              </label>
              <input type="file" name="prescription" accept="image/*,.pdf" className="form-control" style={{ border: 'none', background: 'transparent', padding: 0 }} />
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>PNG, JPG or PDF up to 5MB</div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '24px' }}>
            <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">{currentPat ? 'Save Changes' : 'Register Patient'}</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog 
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Patient Record"
        message={`Are you sure you want to delete records for ${currentPat?.name}? This action cannot be undone.`}
        confirmText="Delete"
        type="danger"
      />
    </div>
  );
};

export default Patients;
