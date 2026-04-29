import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RegisterModal } from '../components/Modals';
import { api } from '../api';

const Login = ({ showNotif, setIsAuth }) => {
  const [isRegisterOpen, setRegisterOpen] = useState(false);
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!mobileNumber || !password) {
      showNotif('Please enter mobile number and password.');
      return;
    }

    try {
      const data = await api.login(mobileNumber, password);
      const authData = { ...data.user, token: data.token };
      
      // Save to state and session storage for persistence
      setIsAuth(authData);
      sessionStorage.setItem('ww_auth', JSON.stringify(authData));
      
      showNotif(`Welcome back, ${data.user.name}! 🌍`);
      setTimeout(() => navigate('/'), 800);
    } catch (error) {
      showNotif(error.message);
    }
  };

  return (
    <div className="screen active">
      <div className="login-wrap">
        <div className="login-logo">
          <div className="logo">WANDER<span>WALLET</span></div>
        </div>
        <div className="login-tagline">EVERY JOURNEY. EVERY RUPEE. ACCOUNTED.</div>

        <label className="form-label">MOBILE NUMBER</label>
        <input
          className="form-input"
          type="tel"
          placeholder="e.g. +91 9876543210"
          value={mobileNumber}
          onChange={(e) => setMobileNumber(e.target.value)}
        />

        <label className="form-label">PASSWORD</label>
        <input
          className="form-input"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn-gold btn-full" onClick={handleLogin}>SIGN IN ↗</button>

        <div className="divider"></div>
        <div className="form-footer">
          NEW HERE? <span className="form-link" onClick={() => setRegisterOpen(true)}>CREATE ACCOUNT</span>
        </div>
      </div>

      <RegisterModal isOpen={isRegisterOpen} onClose={() => setRegisterOpen(false)} showNotif={showNotif} />
    </div>
  );
};

export default Login;
