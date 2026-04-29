const mongoose = require('mongoose');

// User Schema Definition
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required']
    },
    mobileNumber: {
        type: String,
        required: [true, 'Mobile number is required'],
        unique: true, // Ensures mobileNumber is unique in the database
        trim: true
    },
    password: {
        type: String,
        required: [true, 'Password is required']
    }
}, {
    timestamps: true // Adds createdAt and updatedAt fields automatically
});

// Export the User model for use in other files
module.exports = mongoose.model('User', userSchema);
