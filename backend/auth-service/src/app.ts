import express from 'express';

const app = express();

app.use(express.json());

app.get('/', (_req, res) => {
  res.send('Auth Service Running');
});

export default app;
