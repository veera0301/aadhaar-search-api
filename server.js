const express = require('express');
const cors = require('cors');
require('dotenv').config();

const aadhaarRoutes = require('./routes/aadhaar.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/aadhaar', aadhaarRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});