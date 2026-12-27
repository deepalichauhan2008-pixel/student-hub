import express from 'express';
import cors from 'cors';
import studentRoutes from './routes/studentRoutes.js';
import { dashboardSummary } from './controllers/studentController.js';
import { asyncHandler } from './utils/asyncHandler.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));
app.get('/api/health', (_req, res) => res.json({ success: true, message: 'StudentHub API is running' }));
app.get('/api/dashboard', asyncHandler(dashboardSummary));
app.use('/api/students', studentRoutes);
app.use(notFound);
app.use(errorHandler);
export default app;
