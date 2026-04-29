const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, required: true },
  name: { type: String, required: true },
  destination: { type: String, required: true },
  start_date: { type: String },
  end_date: { type: String },
  budget: { type: Number, default: 0 },
  type: { type: String },
  status: { type: String, enum: ['UPCOMING', 'ONGOING', 'COMPLETED'], default: 'ONGOING' },
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Trip', tripSchema);
