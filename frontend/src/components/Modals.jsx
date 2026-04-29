import React, { useState } from 'react';
import { api } from '../api';

export const AddTripModal = ({ isOpen, onClose, showNotif, addTrip }) => {
  const [name, setName] = useState('');
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [budget, setBudget] = useState('');
  const [type, setType] = useState('Business');

  if (!isOpen) return null;

  const handleSubmit = async () => {
    if (!name || !destination || !startDate || !endDate || !budget) {
      showNotif('Please fill all trip details!');
      return;
    }
    try {
      const result = await api.createTrip({ name, destination, startDate, endDate, budget: Number(budget), type });
      addTrip({ id: result.tripId, name, destination, startDate, endDate, budget: Number(budget), type });
      showNotif('Trip added successfully!');
      setName(''); setDestination(''); setStartDate(''); setEndDate(''); setBudget('');
      onClose();
    } catch (error) {
      showNotif(error.message);
    }
  };

  return (
    <div className="modal-backdrop open" onClick={(e) => e.target.className.includes('modal-backdrop') && onClose()}>
      <div className="modal">
        <div className="modal-title">New Trip</div>
        <div className="modal-sub">ADD JOURNEY DETAILS</div>
        <div className="form-row">
          <div>
            <label className="form-label">TRIP NAME</label>
            <input className="form-input" placeholder="e.g. Paris Summit" style={{ marginBottom: 0 }} value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div>
            <label className="form-label">DESTINATION</label>
            <input className="form-input" placeholder="e.g. Paris, France" style={{ marginBottom: 0 }} value={destination} onChange={e => setDestination(e.target.value)} />
          </div>
        </div>
        <div style={{ height: 12 }}></div>
        <div className="form-row">
          <div>
            <label className="form-label">START DATE</label>
            <input className="form-input" type="date" style={{ marginBottom: 0 }} value={startDate} onChange={e => setStartDate(e.target.value)} />
          </div>
          <div>
            <label className="form-label">END DATE</label>
            <input className="form-input" type="date" style={{ marginBottom: 0 }} value={endDate} onChange={e => setEndDate(e.target.value)} />
          </div>
        </div>
        <div style={{ height: 12 }}></div>
        <div className="form-row">
          <div>
            <label className="form-label">BUDGET (₹)</label>
            <input className="form-input" type="number" placeholder="e.g. 50000" style={{ marginBottom: 0 }} value={budget} onChange={e => setBudget(e.target.value)} />
          </div>
          <div>
            <label className="form-label">TRIP TYPE</label>
            <select className="form-input" style={{ marginBottom: 0 }} value={type} onChange={e => setType(e.target.value)}>
              <option>Business</option>
              <option>Leisure</option>
              <option>Adventure</option>
              <option>Conference</option>
            </select>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-gold" style={{ flex: 1, padding: 12 }} onClick={handleSubmit}>ADD TRIP ↗</button>
          <button className="btn-outline" onClick={onClose}>CANCEL</button>
        </div>
      </div>
    </div>
  );
};

export const AddExpenseModal = ({ isOpen, onClose, showNotif, trips = [], addExpense }) => {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Flights');
  const [tripName, setTripName] = useState('');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async () => {
    if (!title || !amount || !date || !tripName) {
      showNotif('Please fill required expense details!');
      return;
    }
    
    const trip = trips.find(t => t.name === tripName);
    if (!trip) {
      showNotif('Invalid trip selected!');
      return;
    }

    try {
      const result = await api.createExpense({ 
        trip_id: trip.id, 
        title, 
        amount: Number(amount), 
        category, 
        date 
      });
      addExpense({ 
        id: result.id, 
        title, 
        amount: Number(amount), 
        category, 
        tripName, 
        date, 
        notes 
      });
      showNotif('Expense added successfully!');
      setTitle(''); setAmount(''); setDate(''); setNotes('');
      onClose();
    } catch (error) {
      showNotif(error.message);
    }
  };

  return (
    <div className="modal-backdrop open" onClick={(e) => e.target.className.includes('modal-backdrop') && onClose()}>
      <div className="modal">
        <div className="modal-title">Add Expense</div>
        <div className="modal-sub">RECORD YOUR SPENDING</div>

        <label className="form-label">TITLE</label>
        <input className="form-input" placeholder="e.g. Air France Ticket" value={title} onChange={e => setTitle(e.target.value)} />

        <div className="form-row">
          <div>
            <label className="form-label">AMOUNT (₹)</label>
            <input className="form-input" type="number" placeholder="e.g. 18200" style={{ marginBottom: 0 }} value={amount} onChange={e => setAmount(e.target.value)} />
          </div>
          <div>
            <label className="form-label">CATEGORY</label>
            <select className="form-input" style={{ marginBottom: 0 }} value={category} onChange={e => setCategory(e.target.value)}>
              <option>Flights</option>
              <option>Hotels</option>
              <option>Food</option>
              <option>Transport</option>
              <option>Shopping</option>
              <option>Others</option>
            </select>
          </div>
        </div>
        <div style={{ height: 12 }}></div>
        <div className="form-row">
          <div>
            <label className="form-label">TRIP</label>
            <select className="form-input" style={{ marginBottom: 0 }} value={tripName} onChange={e => setTripName(e.target.value)}>
              <option value="" disabled>Select Trip...</option>
              {trips.map((t, idx) => <option key={idx} value={t.name}>{t.name}</option>)}
            </select>
          </div>
          <div>
            <label className="form-label">DATE</label>
            <input className="form-input" type="date" style={{ marginBottom: 0 }} value={date} onChange={e => setDate(e.target.value)} />
          </div>
        </div>
        <div style={{ height: 12 }}></div>
        <label className="form-label">NOTES (OPTIONAL)</label>
        <input className="form-input" placeholder="Any additional notes..." style={{ marginBottom: 0 }} value={notes} onChange={e => setNotes(e.target.value)} />

        <div className="modal-footer">
          <button className="btn-gold" style={{ flex: 1, padding: 12 }} onClick={handleSubmit}>ADD EXPENSE ↗</button>
          <button className="btn-outline" onClick={onClose}>CANCEL</button>
        </div>
      </div>
    </div>
  );
};

export const RegisterModal = ({ isOpen, onClose, showNotif }) => {
  const [name, setName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');

  if (!isOpen) return null;

  const handleRegister = async () => {
    if (!name || !mobileNumber || !password) {
      showNotif('Please fill all fields');
      return;
    }
    try {
      await api.register(name, mobileNumber, password);
      showNotif('Account created! You can now log in 🎉');
      onClose();
      setName(''); setMobileNumber(''); setPassword('');
    } catch (err) {
      showNotif(err.message || 'Error during registration');
    }
  };

  return (
    <div className="modal-backdrop open" onClick={(e) => e.target.className.includes('modal-backdrop') && onClose()}>
      <div className="modal">
        <div className="modal-title">Create Account</div>
        <div className="modal-sub">JOIN WANDERWALLET</div>
        
        <label className="form-label">FULL NAME</label>
        <input className="form-input" placeholder="Arjun Ramesh" value={name} onChange={e => setName(e.target.value)} />
        
        <label className="form-label">MOBILE NUMBER</label>
        <input className="form-input" type="tel" placeholder="e.g. +91 9876543210" value={mobileNumber} onChange={e => setMobileNumber(e.target.value)} />
        
        <label className="form-label">PASSWORD</label>
        <input className="form-input" type="password" placeholder="Min. 8 characters" value={password} onChange={e => setPassword(e.target.value)} />
        
        <div className="modal-footer">
          <button className="btn-gold" style={{ flex: 1, padding: 12 }} onClick={handleRegister}>CREATE ACCOUNT ↗</button>
          <button className="btn-outline" onClick={onClose}>CANCEL</button>
        </div>
      </div>
    </div>
  );
};
