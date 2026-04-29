import React, { useState } from 'react';
import { AddTripModal } from '../components/Modals';
import { api } from '../api';

const Trips = ({ showNotif, trips, setTrips }) => {
  const [isAddTripOpen, setAddTripOpen] = useState(false);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this trip and all its expenses?')) return;
    try {
      await api.deleteTrip(id);
      setTrips(trips.filter(t => t.id !== id));
      showNotif('Trip deleted successfully!');
    } catch (error) {
      showNotif(error.message);
    }
  };

  return (
    <div className="screen active">
      <div className="card-header" style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 9, letterSpacing: 3, color: 'var(--faint)' }}>ALL TRIPS ({trips.length})</div>
        <button className="btn-gold" onClick={() => setAddTripOpen(true)}>+ ADD TRIP</button>
      </div>

      {trips.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: 40, color: 'var(--faint)', fontSize: 12, letterSpacing: 1 }}>
          NO TRIPS FOUND. START YOUR FIRST JOURNEY!
        </div>
      ) : (
        trips.map((trip, idx) => (
          <div className="trip-card" key={idx}>
            <div className="trip-card-head">
              <div>
                <div className="trip-card-name">✈️ &nbsp;{trip.name}</div>
                <div className="trip-card-dest">{trip.destination.toUpperCase()}</div>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span className="badge ongoing">{trip.status || 'ONGOING'}</span>
                <button 
                  className="btn-outline" 
                  style={{ padding: '4px 8px', fontSize: 8, borderColor: '#ff4d4d', color: '#ff4d4d' }}
                  onClick={() => handleDelete(trip.id)}
                >
                  DELETE
                </button>
              </div>
            </div>
            <div className="progress-wrap">
              <div className="progress-row">
                <span style={{ fontSize: 8, letterSpacing: 1, color: 'var(--faint)' }}>BUDGET USED</span>
                <span style={{ fontSize: 8, color: 'var(--gold)' }}>0% of ₹{trip.budget}</span>
              </div>
              <div className="progress-track"><div className="progress-fill" style={{ width: '0%' }}></div></div>
            </div>
            <div className="trip-card-meta">
              <div className="meta-item"><div className="meta-label">DATES</div><div className="meta-val">{trip.startDate} – {trip.endDate}</div></div>
              <div className="meta-item"><div className="meta-label">TYPE</div><div className="meta-val">{trip.type}</div></div>
              <div className="meta-item"><div className="meta-label">EXPENSES</div><div className="meta-val">0 items</div></div>
              <div className="meta-item"><div className="meta-label">CURRENCY</div><div className="meta-val">INR</div></div>
            </div>
          </div>
        ))
      )}

      <AddTripModal 
        isOpen={isAddTripOpen} 
        onClose={() => setAddTripOpen(false)} 
        showNotif={showNotif} 
        addTrip={(newTrip) => setTrips([...trips, newTrip])}
      />
    </div>
  );
};

export default Trips;
