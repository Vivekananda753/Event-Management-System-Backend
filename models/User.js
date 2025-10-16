// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, match: /^[a-zA-Z0-9._%+-]+@cutmap\.ac\.in$/ },
  password: { type: String, required: true }
});

module.exports = mongoose.model('User', userSchema);
