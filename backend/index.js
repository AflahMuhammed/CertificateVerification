const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/certificates', (req, res) => {
  // Placeholder route for certificates
  res.json({ message: 'Certificates endpoint' });
});

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
