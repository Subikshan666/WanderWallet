require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5001;

// --- 6. MongoDB Connection (Kubernetes Optimized) ---
// In K8s, we use the service name 'mongodb-service'
const mongoURI = process.env.MONGO_URI || 'mongodb://mongodb-service:27017/expenses';

mongoose.connect(mongoURI)
.then(() => console.log('Successfully Connected to Kubernetes MongoDB! ☸️'))
.catch((err) => {
    console.error('K8s MongoDB not found. Falling back to localhost...');
    mongoose.connect('mongodb://localhost:27017/expenses').catch(() => {});
});

// Middleware
app.use(express.json());
app.use(cors());

// Routes
const authRoutes = require('./routes/auth');
app.use('/api', authRoutes);

app.listen(PORT, () => {
    console.log(`User Service running on port ${PORT}`);
});
