import express from 'express';
import cors from 'cors';
import routes from './routes';

const app = express();

// middleware
app.use(cors());
app.use(express.json());

app.use('/api/v1', routes);

// test route
app.get('/', (req, res) => {
  res.send('API is running 🚀');
});

export default app;
