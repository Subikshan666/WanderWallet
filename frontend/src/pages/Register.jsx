import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { api } from '../api';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', mobileNumber: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.register(formData.name, formData.mobileNumber, formData.password);
      // On success, redirect to login
      navigate('/login');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <motion.div 
      className="flex flex-col items-center justify-center min-h-[70vh]"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
    >
      <div className="luxury-card w-full max-w-md p-10 text-center">
        <div className="user-monogram mx-auto mb-6 w-16 h-16 text-xl">WW</div>
        <h2 className gold-text text-3xl mb-10>JOIN WANDERWALLET</h2>
        
        {error && <p className="text-red-500 mb-4 text-xs tracking-widest">{error.toUpperCase()}</p>}

        <form className="space-y-6 text-left" onSubmit={handleSubmit}>
          <input 
            type="text" 
            className="luxury-input" 
            placeholder="FULL NAME" 
            required
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
          <input 
            type="text" 
            className="luxury-input" 
            placeholder="MOBILE NUMBER" 
            required
            value={formData.mobileNumber}
            onChange={(e) => setFormData({...formData, mobileNumber: e.target.value})}
          />
          <input 
            type="password" 
            className="luxury-input" 
            placeholder="PASSWORD" 
            required
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
          <button type="submit" className="btn-luxury w-full mt-4">CREATE ACCOUNT</button>
        </form>
        <div className="mt-8 text-dim text-xs tracking-widest">
          ALREADY JOINED? <Link to="/login" className="gold-text ml-2">LOGIN</Link>
        </div>
      </div>
    </motion.div>
  );
};

export default Register;
