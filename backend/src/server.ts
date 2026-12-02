import cors from 'cors';
import express, { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import logger from 'morgan';
import connectDB from './config/db';
import { env } from './config/env';
import authRoutes from './routes/authRoutes';
import bookmarkRoutes from './routes/bookmarkRoutes';
import placesRoutes from './routes/placesRoutes';
import userRoutes from './routes/userRoutes';

const app = express();

// Behind the nginx load balancer, trust its X-Forwarded-* headers
app.set('trust proxy', 1);

// Middleware
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));
app.use(logger(env.isProduction ? 'combined' : 'dev', {
    // Health checks run every few seconds; keep them out of the logs
    skip: (req) => req.path.startsWith('/health'),
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Routes
app.get('/', (_req: Request, res: Response) => {
    res.send('API is running...');
});

// Liveness: the process is up. Readiness: it can serve requests (database connected).
app.get('/health/live', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
});
app.get('/health/ready', (_req: Request, res: Response) => {
    const ready = mongoose.connection.readyState === 1;
    res.status(ready ? 200 : 503).json({ status: ready ? 'ok' : 'unavailable', database: ready });
});

app.use('/auth', authRoutes);
app.use('/bookmarks', bookmarkRoutes);
app.use('/places', placesRoutes);
app.use('/users', userRoutes);

// Error Handling Middleware
app.use((err: Error, req: Request, res: Response, _next: NextFunction) => {
    console.error(`${req.method} ${req.originalUrl}`, err);
    res.status(500).json({ message: 'Internal Server Error!' });
});

const start = async () => {
    await connectDB();

    const server = app.listen(env.PORT, () => {
        console.log(`🚀 Server running at ${env.PORT} (${env.NODE_ENV})`);
    });

    // Let in-flight requests finish when Docker stops or replaces a container
    const shutdown = (signal: string) => {
        console.log(`${signal} received, shutting down…`);
        server.close(async () => {
            await mongoose.connection.close();
            process.exit(0);
        });
        setTimeout(() => process.exit(1), 10000).unref();
    };
    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));
};

start();
