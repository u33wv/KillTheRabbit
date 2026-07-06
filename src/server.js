const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

app.get('/health', (request, response) => {
  response.status(200).json({ ok: true });
});

app.get('/hello', (request, response) => {
  response.status(200).json({ message: 'Hello from Coznt Cat' });
});

app.listen(port, () => {
  console.log(`KillTheRabbit API listening on port ${port}`);
});