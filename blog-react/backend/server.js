const express = require('express');
const cors = require('cors');
const postRoutes = require('./routes/posts');

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'test' });
});

app.use('/api/posts', postRoutes);

app.listen(3000, () => {
  console.log('Serveur sur port 3000');
});