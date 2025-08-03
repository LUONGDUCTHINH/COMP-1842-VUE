const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

module.exports = function (app) {
  // Đăng ký
  app.post('/auth/signup', async (req, res) => {
    const { username, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    try {
      const user = new User({ username, password: hashed });
      await user.save();
      res.json({ message: 'User registered successfully' });
    } catch {
      res.status(400).json({ error: 'Username already exists' });
    }
  });

  // Đăng nhập
  app.post('/auth/login', async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id }, 'secretKey', { expiresIn: '1d' });
    res.json({ token });
  });
};

