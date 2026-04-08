import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import storeRoutes from './routes/storeRoutes.js';
import userRoutes from './routes/userRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Mounting the "Bosses"
// This says: Any URL starting with /api/stores, go look at storeRoutes
app.use('/api/stores', storeRoutes);
app.use('/api/users', userRoutes);

// Root Health Check
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'EatWhere Backend is Live' });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});