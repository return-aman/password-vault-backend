const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const connectToDb = require('./Config/db');
const authRoutes = require('./Routes/authRoutes');
const vaultRoutes = require('./Routes/vaultRoutes');
const app = express();

require('dotenv').config();
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api/vault', vaultRoutes);

connectToDb();

const Port = process.env.PORT || 5000;
app.listen(Port, () => {
  console.log(`Server started at http://localhost:${Port}`);
});
