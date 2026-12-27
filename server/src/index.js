import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({status: 'ok', service: 'tracking-api'});
});

app.get('/api/tracking', (req, res) => {
  const number = String(req.query.number || '').trim();
  if (!number) {
    return res.status(400).json({message: 'A consignment number is required.'});
  }

  // Adapter boundary: replace this mock with the approved external integration.
  res.json({
    message: `Tracking request accepted for ${number}.`,
    number,
    status: 'mock',
    events: []
  });
});

app.listen(3001, () => {
  console.log('Tracking API listening on http://localhost:3001');
});
