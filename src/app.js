const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const itemRoutes = require('./routes/itemRoutes');
const profileRoutes = require('./routes/profileRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/items', itemRoutes);
app.use('/profile', profileRoutes);

// // routes
// const menuRoutes = require('./routes/menuRoutes');
// app.use('/api/menu', menuRoutes);

module.exports = app;
