const API_BASE_URL_USER = 'http://localhost:5001/api';
const API_BASE_URL_TRIP = 'http://localhost:5002/api/trips';
const API_BASE_URL_EXPENSE = 'http://localhost:5003/api/expenses';

const getAuthHeaders = () => {
  const auth = JSON.parse(sessionStorage.getItem('ww_auth') || '{}');
  return {
    'Content-Type': 'application/json',
    'Authorization': auth.token ? `Bearer ${auth.token}` : ''
  };
};

export const api = {
  // User Service (New Auth System)
  register: async (name, mobileNumber, password) => {
    const res = await fetch(`${API_BASE_URL_USER}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, mobileNumber, password })
    });
    if (!res.ok) throw new Error((await res.json()).error || 'Registration failed');
    return res.json();
  },

  login: async (mobileNumber, password) => {
    const res = await fetch(`${API_BASE_URL_USER}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mobileNumber, password })
    });
    if (!res.ok) throw new Error((await res.json()).error || 'Login failed');
    return res.json();
  },

  // Trip Service
  getTrips: async () => {
    const res = await fetch(API_BASE_URL_TRIP, {
      headers: getAuthHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch trips');
    const data = await res.json();
    return data.map(t => ({
      ...t,
      startDate: t.start_date,
      endDate: t.end_date
    }));
  },

  createTrip: async (tripData) => {
    const res = await fetch(API_BASE_URL_TRIP, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(tripData)
    });
    if (!res.ok) throw new Error('Failed to create trip');
    return res.json();
  },

  deleteTrip: async (id) => {
    const res = await fetch(`${API_BASE_URL_TRIP}/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    if (!res.ok) throw new Error('Failed to delete trip');
    return res.json();
  },

  // Expense Service
  getExpenses: async (tripId = null) => {
    const url = tripId ? `${API_BASE_URL_EXPENSE}?trip_id=${tripId}` : API_BASE_URL_EXPENSE;
    const res = await fetch(url, {
      headers: getAuthHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch expenses');
    return res.json();
  },

  createExpense: async (expenseData) => {
    const res = await fetch(API_BASE_URL_EXPENSE, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(expenseData)
    });
    if (!res.ok) throw new Error('Failed to create expense');
    return res.json();
  },

  deleteExpense: async (id) => {
    const res = await fetch(`${API_BASE_URL_EXPENSE}/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    if (!res.ok) throw new Error('Failed to delete expense');
    return res.json();
  }
};
