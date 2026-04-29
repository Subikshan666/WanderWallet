import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Trips from './pages/Trips';
import Expenses from './pages/Expenses';
import Reports from './pages/Reports';
import Login from './pages/Login';
import { api } from './api';
import './App.css';

const ProtectedRoute = ({ isAuth, children }) => {
  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const Navbar = ({ isAuth, setIsAuth }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <>
      <header className="header">
        <div className="logo-wrap" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <img
            src="/logo.png"
            alt="WanderWallet Logo"
            style={{ height: 48, width: 48, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--gold)' }}
          />
          <div>
            <div className="logo">WANDER<span>WALLET</span></div>
            <div className="tagline">EVERY JOURNEY. EVERY RUPEE. ACCOUNTED.</div>
          </div>
        </div>
        {isAuth && (
          <div className="header-right" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <div
              onClick={() => setShowDropdown(!showDropdown)}
              style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', padding: '6px 12px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface2)' }}
            >
              <div>
                <div style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: 1 }}>{isAuth.name.toUpperCase()}</div>
                <div style={{ fontSize: 9, color: 'var(--muted)', letterSpacing: 0.5, marginTop: 2 }}>{isAuth.mobile}</div>
              </div>
              <span style={{ color: 'var(--gold)', fontSize: 10 }}>▾</span>
            </div>

            {showDropdown && (
              <div className="user-dropdown" style={{
                position: 'absolute', top: 50, right: 0, background: '#1e1f26', border: '1px solid #333',
                borderRadius: 8, padding: 16, minWidth: 200, zIndex: 100, boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
              }}>
                <div style={{ fontSize: 12, color: 'var(--gold)', marginBottom: 4, letterSpacing: 1 }}>{isAuth.name.toUpperCase()}</div>
                <div style={{ fontSize: 10, color: 'var(--faint)', marginBottom: 16 }}>{isAuth.mobile}</div>
                <button className="btn-outline" style={{ width: '100%', padding: '6px 12px', fontSize: 10 }} onClick={() => { setIsAuth(false); setShowDropdown(false); sessionStorage.removeItem('ww_auth'); }}>LOGOUT</button>
              </div>
            )}
          </div>
        )}
      </header>

      {isAuth && (
        <nav className="nav">
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-tab active' : 'nav-tab'}>OVERVIEW</NavLink>
          <NavLink to="/trips" className={({ isActive }) => isActive ? 'nav-tab active' : 'nav-tab'}>TRIPS</NavLink>
          <NavLink to="/expenses" className={({ isActive }) => isActive ? 'nav-tab active' : 'nav-tab'}>EXPENSES</NavLink>
          <NavLink to="/reports" className={({ isActive }) => isActive ? 'nav-tab active' : 'nav-tab'}>REPORTS</NavLink>
        </nav>
      )}
    </>
  );
};

function App() {
  const [notif, setNotif] = useState({ show: false, message: '' });
  const [isAuth, setIsAuth] = useState(() => {
    // Restore session from sessionStorage on page load/refresh
    const saved = sessionStorage.getItem('ww_auth');
    return saved ? JSON.parse(saved) : false;
  });
  const [trips, setTrips] = useState([]);
  const [expenses, setExpenses] = useState([]);

  // Keep sessionStorage in sync whenever isAuth changes
  useEffect(() => {
    if (isAuth) {
      sessionStorage.setItem('ww_auth', JSON.stringify(isAuth));
      // Fetch data when authenticated
      fetchData();
    } else {
      sessionStorage.removeItem('ww_auth');
    }
  }, [isAuth]);

  const fetchData = async () => {
    try {
      const [tripsData, expensesData] = await Promise.all([
        api.getTrips(),
        api.getExpenses()
      ]);
      setTrips(tripsData);
      setExpenses(expensesData);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const showNotif = (message) => {
    setNotif({ show: true, message });
    setTimeout(() => setNotif({ show: false, message: '' }), 3000);
  };

  return (
    <Router>
      <div className="app">
        <Navbar isAuth={isAuth} setIsAuth={setIsAuth} />
        <div className="body">
          <Routes>
            <Route path="/" element={
              <ProtectedRoute isAuth={isAuth}>
                <Dashboard showNotif={showNotif} trips={trips} expenses={expenses} />
              </ProtectedRoute>
            } />
            <Route path="/trips" element={
              <ProtectedRoute isAuth={isAuth}>
                <Trips showNotif={showNotif} trips={trips} setTrips={setTrips} />
              </ProtectedRoute>
            } />
            <Route path="/expenses" element={
              <ProtectedRoute isAuth={isAuth}>
                <Expenses showNotif={showNotif} expenses={expenses} setExpenses={setExpenses} trips={trips} />
              </ProtectedRoute>
            } />
            <Route path="/reports" element={
              <ProtectedRoute isAuth={isAuth}>
                <Reports showNotif={showNotif} trips={trips} expenses={expenses} />
              </ProtectedRoute>
            } />
            <Route path="/login" element={<Login showNotif={showNotif} setIsAuth={setIsAuth} />} />
          </Routes>
        </div>

        {/* Notification */}
        <div className={`notif ${notif.show ? 'show' : ''}`}>
          ✓ &nbsp;<span>{notif.message}</span>
        </div>
      </div>
    </Router>
  );
}

export default App;
