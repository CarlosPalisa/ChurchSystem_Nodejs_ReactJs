/*File: src\app.js */

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import churchRoutes from './routes/church.js';
import miembrosRoutes from './routes/members.js';
import activityRoutes from './routes/activity.js';
import departmentRoutes from './routes/department.js';
import eventsRoutes from './routes/events.js';
import servicesRoutes from './routes/serviceChurch.js';
import familyGroupRoutes from './routes/familyGroup.js';
import rolesRoutes from './routes/roles.js';
import userRoutes from './routes/user.js'
import authRoutes from './routes/auth.routes.js';
import { authMiddleware } from './middlewares/auth.middleware.js';
// import healthRoutes from './routes/health.js';

const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// --- ENDPOINT RAÍZ PARA PROBAR ---
app.get('/', (req, res) => {
  res.send('Backend Iglesia funcionando ✅');
});
// -----------------------------------

// Rutas públicas
app.use('/api/auth', authRoutes); // ✅ ACA VAN REGISTER Y LOGIN

// Rutas del sistema
app.use('/api/church', churchRoutes);
app.use('/api/members', miembrosRoutes);
app.use('/api/activities', activityRoutes);
app.use('/api/department', departmentRoutes);
app.use('/api/services', servicesRoutes);
app.use('/api/event', eventsRoutes);
app.use('/api/family', familyGroupRoutes);
app.use('/api/roles', rolesRoutes);
app.use('/api/user', userRoutes); // 🔹 SOLO UNA VEZ

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Server error' });
});

export default app;



