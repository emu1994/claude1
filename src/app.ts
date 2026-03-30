import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { config } from './config';
import { errorHandler } from './middlewares/error.middleware';
import authRoutes from './routes/auth.routes';
import workoutRoutes from './routes/workout.routes';
import exerciseRoutes from './routes/exercise.routes';
import cardioRoutes from './routes/cardio.routes';
import runningRoutes from './routes/running.routes';
import statsRoutes from './routes/stats.routes';
import bodyMetricsRoutes from './routes/body-metrics.routes';

const app = express();

// Security headers
app.use(helmet());

// CORS
app.use(cors({ origin: config.corsOrigin, credentials: true }));

// Body parsing (max 1MB)
app.use(express.json({ limit: '1mb' }));

// Rate limiting
app.use(
  rateLimit({
    windowMs: config.rateLimit.windowMs,
    max: config.rateLimit.max,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/workouts', workoutRoutes);
app.use('/api/exercises', exerciseRoutes);
app.use('/api/cardio', cardioRoutes);
app.use('/api/running', runningRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/body-metrics', bodyMetricsRoutes);

// Error handler (must be last)
app.use(errorHandler);

if (require.main === module) {
  app.listen(config.port, () => {
    console.log(`Server running on port ${config.port} [${config.nodeEnv}]`);
  });
}

export default app;
