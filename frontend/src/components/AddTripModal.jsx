import React from 'react';
import { X } from 'lucide-react';

const AddTripModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="luxury-card modal-content fade-in">
        <button onClick={onClose} className="modal-close">
          <X size={18} />
        </button>
        
        <h2 className="gold-text text-2xl mb-8">ADD NEW TRIP</h2>
        
        <form className="space-y-6">
          <div className="form-grid">
            <div>
              <label className="label-caps mb-2 block">Trip Name</label>
              <input type="text" className="luxury-input" placeholder="e.g. Paris Summit" />
            </div>
            <div>
              <label className="label-caps mb-2 block">Destination</label>
              <input type="text" className="luxury-input" placeholder="City, Country" />
            </div>
          </div>
          
          <div className="form-grid">
            <div>
              <label className="label-caps mb-2 block">Start Date</label>
              <input type="date" className="luxury-input" />
            </div>
            <div>
              <label className="label-caps mb-2 block">End Date</label>
              <input type="date" className="luxury-input" />
            </div>
          </div>

          <div className="form-grid">
            <div>
              <label className="label-caps mb-2 block">Total Budget</label>
              <input type="number" className="luxury-input" placeholder="0.00" />
            </div>
            <div>
              <label className="label-caps mb-2 block">Currency</label>
              <select className="luxury-input custom-select">
                <option value="INR">INR (₹)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="AED">AED (د.إ)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="label-caps mb-2 block">Trip Type</label>
            <select className="luxury-input custom-select">
              <option value="Leisure">Leisure</option>
              <option value="Business">Business</option>
              <option value="Conference">Conference</option>
            </select>
          </div>

          <div className="pt-4">
            <button type="button" onClick={onClose} className="btn-luxury w-full">
              INITIALIZE TRIP
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTripModal;
