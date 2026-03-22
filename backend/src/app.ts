import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { corsConfig } from './config/security';
import { requestLogger } from './middleware/requestLogger';
import { errorHandler } from './middleware/errorHandler';

import authRoutes from './modules/auth/auth.routes';
import subjectRoutes from './modules/subjects/subject.routes';
import videoRoutes from './modules/videos/video.routes';
import progressRoutes from './modules/progress/progress.routes';
import healthRoutes from './modules/health/health.routes';

const app = express();

// Middleware
app.use(cors(corsConfig));
app.use(cookieParser());
app.use(express.json());
app.use(requestLogger);

// Routes
app.use('/api/health', healthRoutes);
app.use('/auth', authRoutes);
app.use('/subjects', subjectRoutes);
app.use('/videos', videoRoutes);
app.use('/progress', progressRoutes);

// Error handler (must be last)
app.use(errorHandler);

export default app;
