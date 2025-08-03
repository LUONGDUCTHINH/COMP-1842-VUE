const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const port = process.env.PORT || 3000;

// MongoDB connection
mongoose.set('strictQuery', true);
mongoose.Promise = global.Promise;
mongoose.connect(
  'mongodb+srv://thinh020905:thinh020905@tonyluong.ypzwf8c.mongodb.net/?retryWrites=true&w=majority&appName=tonyluong',
  { useNewUrlParser: true, useUnifiedTopology: true }
);

// Middleware
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Models
global.Vocab = require('./api/models/vocabModels');
global.User = require('./api/models/userModel'); 

// Routes
const vocabRoutes = require('./api/routes/vocabRoutes');
const authRoutes = require('./api/routes/authRoutes'); 

vocabRoutes(app);
authRoutes(app); 

// Server start
app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});

// 404 fallback
app.use((req, res) => {
  res.status(404).send({ url: `${req.originalUrl} not found` });
});
