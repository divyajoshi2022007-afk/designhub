require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Health check: a tiny message that proves the server is alive
app.get('/api/v1/health', (req, res) => {
  res.json({
    success: true,
    data: { message: 'DesignHub API is running' },
    error: null,
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});