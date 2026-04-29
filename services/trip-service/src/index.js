const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const auth = require('./middleware/auth');
const Trip = require('./models/Trip');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002;

// MongoDB Connection
const mongoURI = process.env.MONGO_URI || 'mongodb://mongodb-service:27017/expenses';
mongoose.connect(mongoURI).then(() => console.log('Trip Service connected to K8s MongoDB ☸️'));

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/api/trips', auth, async (req, res) => {
  try {
    const trips = await Trip.find({ user_id: req.user.userId }).sort({ created_at: -1 });
    res.json(trips);
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.post('/api/trips', auth, async (req, res) => {
  const { name, destination, startDate, endDate, budget, type } = req.body;
  try {
    const newTrip = new Trip({
      user_id: req.user.userId,
      name,
      destination,
      start_date: startDate,
      end_date: endDate,
      budget: budget || 0,
      type: type || 'Adventure'
    });
    await newTrip.save();
    res.status(201).json({ message: 'Trip created', tripId: newTrip._id });
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.listen(PORT, () => {
  console.log(`Trip Service running on port ${PORT}`);
});
