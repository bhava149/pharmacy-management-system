import React, { useState } from 'react';
import { usePharmacy } from '../context/PharmacyContext';
import './Settings.css';

const Settings = () => {
  const { addToast } = usePharmacy();
  const [activeSegment, setActiveSegment] = useState('profile');

  const handleSave = (e) => {
    e.preventDefault();
    addToast('Settings have been saved securely.', 'success');
  };

  return (
    <div className="settings-page">
      <div className="settings-sidebar">
        <button className={`settings-tab ${activeSegment === 'profile' ? 'active' : ''}`} onClick={() => setActiveSegment('profile')}>
          Pharmacy Profile
        </button>
        <button className={`settings-tab ${activeSegment === 'users' ? 'active' : ''}`} onClick={() => setActiveSegment('users')}>
          User Management
        </button>
        <button className={`settings-tab ${activeSegment === 'tax' ? 'active' : ''}`} onClick={() => setActiveSegment('tax')}>
          Tax & Currency
        </button>
      </div>

      <div className="settings-content animate-fade-in">
        {activeSegment === 'profile' && (
          <div className="settings-card">
            <h2>Pharmacy Profile</h2>
            <p className="text-muted" style={{marginBottom: '24px'}}>Update your pharmacy details for generating bills and reports.</p>
            <form onSubmit={handleSave} className="settings-form">
              <div className="form-group">
                <label>Pharmacy Name</label>
                <input type="text" className="form-control" defaultValue="PharmaCare Rx" />
              </div>
              <div className="form-group">
                <label>License Number</label>
                <input type="text" className="form-control" defaultValue="PH-2023-88910" />
              </div>
              <div className="form-group">
                <label>Contact Phone</label>
                <input type="text" className="form-control" defaultValue="+1 (800) 123-4567" />
              </div>
              <div className="form-group">
                <label>Official Email</label>
                <input type="email" className="form-control" defaultValue="admin@pharmacare.org" />
              </div>
              <div className="form-group full-width">
                <label>Address</label>
                <textarea className="form-control" rows="3" defaultValue="123 Health Ave, Wellness City, NY 10001"></textarea>
              </div>
              <div className="form-actions full-width">
                <button type="submit" className="btn btn-primary">Save Profile Info</button>
              </div>
            </form>
          </div>
        )}

        {activeSegment === 'users' && (
          <div className="settings-card">
            <h2>User Management</h2>
            <p className="text-muted" style={{marginBottom: '24px'}}>Manage staff access and roles (Mock feature).</p>
            
            <table className="simple-settings-table">
              <thead>
                <tr>
                  <th>User Name</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Alice Doe</td>
                  <td>Admin Pharmacist</td>
                  <td><span style={{color: 'var(--success)', fontWeight: 600}}>Active</span></td>
                  <td><button className="btn btn-outline" style={{padding: '4px 8px'}}>Edit</button></td>
                </tr>
                <tr>
                  <td>Robert Smith</td>
                  <td>Cashier</td>
                  <td><span style={{color: 'var(--success)', fontWeight: 600}}>Active</span></td>
                  <td><button className="btn btn-outline" style={{padding: '4px 8px'}}>Edit</button></td>
                </tr>
              </tbody>
            </table>
            <button className="btn btn-primary" style={{marginTop: '20px'}} onClick={() => addToast('Add user functionality is mocked.')}>+ Invite New User</button>
          </div>
        )}

        {activeSegment === 'tax' && (
          <div className="settings-card">
            <h2>Tax & Regional Settings</h2>
            <form onSubmit={handleSave} className="settings-form">
              <div className="form-group">
                <label>Default Currency</label>
                <select className="form-control" defaultValue="USD">
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="INR">INR (₹)</option>
                </select>
              </div>
              <div className="form-group">
                <label>Tax Standard (%)</label>
                <input type="number" step="0.1" className="form-control" defaultValue="18.0" />
              </div>
              <div className="form-group">
                <label>Tax Label</label>
                <input type="text" className="form-control" defaultValue="GST" />
              </div>
              <div className="form-actions full-width">
                <button type="submit" className="btn btn-primary">Save Preferences</button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;
