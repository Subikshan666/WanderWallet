const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const jwt = require('jsonwebtoken');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5003;

// MongoDB Connection
const mongoURI = process.env.MONGO_URI || 'mongodb://mongodb-service:27017/expenses';
mongoose.connect(mongoURI).then(() => console.log('Expense Service connected to K8s MongoDB ☸️'));

app.use(helmet());
app.use(cors());
app.use(express.json());

// Auth Middleware
const auth = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Access denied' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'wanderwallet_secret');
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Expense Model (Inline for simplicity)
const Expense = mongoose.model('Expense', new mongoose.Schema({
  user_id: mongoose.Schema.Types.ObjectId,
  trip_id: mongoose.Schema.Types.ObjectId,
  title: String,
  amount: Number,
  category: String,
  date: String,
  created_at: { type: Date, default: Date.now }
}));

app.get('/api/expenses', auth, async (req, res) => {
  const { trip_id } = req.query;
  try {
    let query = { user_id: req.user.userId };
    if (trip_id) query.trip_id = trip_id;
    const expenses = await Expense.find(query).sort({ created_at: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.post('/api/expenses', auth, async (req, res) => {
  const { trip_id, title, amount, category, date } = req.body;
  try {
    const newExpense = new Expense({
      user_id: req.user.userId,
      trip_id,
      title,
      amount,
      category,
      date
    });
    await newExpense.save();
    res.status(201).json(newExpense);
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.listen(PORT, () => {
  console.log(`Expense Service running on port ${PORT}`);
});
