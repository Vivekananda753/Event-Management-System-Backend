// app.js
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const cors = require('cors');
const bodyParser = require('body-parser');


const app = express();
app.use(cors());
app.use(bodyParser.json());

mongoose.connect('mongodb://localhost:27017/');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, match: /^[a-zA-Z0-9._%+-]+@cutmap\.ac\.in$/ },
  password: { type: String, required: true }
});

const User = mongoose.model('User', userSchema);

app.post('/signup', async (req, res) => {
  const { email, password } = req.body;
  if (!/^[a-zA-Z0-9._%+-]+@cutmap\.ac\.in$/.test(email)) {
    return res.status(400).json({ message: 'Only cutmap.ac.in email IDs are allowed.' });
  }
  const hash = await bcrypt.hash(password, 10);
  try {
    await new User({ email, password: hash }).save();
    res.status(201).json({ message: 'Signup successful!' });
  } catch (err) {
    res.status(400).json({ message: 'Email already exists.' });
  }
});

app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!/^[a-zA-Z0-9._%+-]+@cutmap\.ac\.in$/.test(email)) {
    return res.status(400).json({ message: 'Only cutmap.ac.in email IDs are allowed.' });
  }
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: 'Invalid credentials.' });
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ message: 'Invalid credentials.' });
  res.json({ message: 'Login successful!' });
});

app.listen(3000, () => console.log('Server running on port 3000'));
