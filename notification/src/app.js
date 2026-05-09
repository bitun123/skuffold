import express from 'express';

const app = express();

app.get('/api/notification', (req, res) => {
  res.send('Hello, notification!');
});

export default app;
