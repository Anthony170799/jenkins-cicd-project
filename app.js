const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    message: 'Hello World! Automated deployment via Jenkins CI/CD',
    status: 'success',
    version: '1.0.0'
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'UP' });
});

app.listen(port, () => {
  console.log(`App running on port ${port}`);
});

module.exports = app;
