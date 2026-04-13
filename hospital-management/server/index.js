import express from 'express';
import cors from 'cors';
import { getAll, getById, create, update, remove, getStats } from './store.js';
import patientsRoutes from './routes/patients.js';
import doctorsRoutes from './routes/doctors.js';
import appointmentsRoutes from './routes/appointments.js';
import paymentsRoutes from './routes/payments.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/patients', patientsRoutes);
app.use('/api/doctors', doctorsRoutes);
app.use('/api/appointments', appointmentsRoutes);
app.use('/api/payments', paymentsRoutes);

app.get('/api/stats', (req, res) => {
  res.json(getStats());
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
