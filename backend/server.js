import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import birthdayRoutes from './routes/birthday.js';

const app = express();
const port = Number(process.env.PORT) || 3001;
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error('Origin is not allowed by CORS'));
  },
}));
app.use(express.json());
app.use('/api', birthdayRoutes);

app.use((error, _request, response, _next) => {
  const status = error.status || 500;
  if (status >= 500) console.error(error);
  response.status(status).json({ error: status === 500 ? 'Internal server error' : error.message });
});

app.listen(port, () => {
  console.log(`Birthday API listening on http://localhost:${port}`);
});
