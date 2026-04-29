import React, { useState } from 'react';
import { AddExpenseModal } from '../components/Modals';
import { api } from '../api';

const Expenses = ({ showNotif, expenses, setExpenses, trips }) => {
  const [isAddExpenseOpen, setAddExpenseOpen] = useState(false);

  const handleDelete = async (id) => {
    try {
      await api.deleteExpense(id);
      setExpenses(expenses.filter((exp) => exp.id !== id));
      showNotif('Expense deleted!');
    } catch (error) {
      showNotif(error.message);
    }
  };

  return (
    <div className="screen active">
      <div className="card-header" style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 9, letterSpacing: 3, color: 'var(--faint)' }}>ALL EXPENSES</div>
        <button className="btn-gold" onClick={() => setAddExpenseOpen(true)}>+ ADD EXPENSE</button>
      </div>

      <div className="filter-bar">
        <select className="filter-select">
          <option>ALL TRIPS</option>
          {trips.map((t, idx) => <option key={idx}>{t.name}</option>)}
        </select>
        <select className="filter-select">
          <option>ALL CATEGORIES</option>
          <option>Flights</option>
          <option>Hotels</option>
          <option>Food</option>
          <option>Transport</option>
          <option>Shopping</option>
        </select>
        <select className="filter-select">
          <option>ALL DATES</option>
          <option>This Month</option>
          <option>Last Month</option>
          <option>Last 3 Months</option>
        </select>
      </div>

      <div className="card">
        <div className="table-wrap">
          {expenses.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--faint)', fontSize: 12, letterSpacing: 1 }}>
              NO EXPENSES FOUND. ADD YOUR FIRST EXPENSE!
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>DATE</th>
                  <th>TITLE</th>
                  <th>CATEGORY</th>
                  <th>TRIP</th>
                  <th>AMOUNT</th>
                  <th>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map((exp, idx) => (
                  <tr key={idx}>
                    <td>{exp.date}</td>
                    <td className="white">{exp.title}</td>
                    <td><span className={`cat-pill pill-${exp.category.toLowerCase()}`}>{exp.category.toUpperCase()}</span></td>
                    <td>{exp.tripName}</td>
                    <td className="gold">₹{exp.amount}</td>
                    <td>
                      <button className="btn-outline" style={{ padding: '5px 12px', fontSize: 7 }} onClick={() => handleDelete(exp.id)}>DELETE</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <AddExpenseModal 
        isOpen={isAddExpenseOpen} 
        onClose={() => setAddExpenseOpen(false)} 
        showNotif={showNotif} 
        trips={trips}
        addExpense={(newExp) => setExpenses([...expenses, newExp])}
      />
    </div>
  );
};

export default Expenses;
