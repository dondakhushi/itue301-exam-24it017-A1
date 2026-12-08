import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import hubRoutes from './routes/hubRoutes.js';
import parcelRoutes from './routes/parcelRoutes.js';
import requestLogger from './middleware/requestLogger.js';
import errorHandler from './middleware/errorHandler.js';
import './listeners/notificationListener.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 5001;

app.use(requestLogger);
app.use(express.json());
app.use(cors());

app.get('/api/v1/health', (_req, res) => {
  res.status(200).json({ success: true, data: { status: 'ok' } });
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/hubs', hubRoutes);
app.use('/api/v1/parcels', parcelRoutes);

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    error: { message: 'Route not found.' },
  });
});

app.use(errorHandler);

export async function startServer() {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not configured.');
  }

  await connectDB();

  return app.listen(port, () => {
    console.info(`SwiftParcel API listening on port ${port}`);
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  startServer().catch((error) => {
    console.error(`SwiftParcel API failed to start: ${error.message}`);
    process.exitCode = 1;
  });
}

export default app;
