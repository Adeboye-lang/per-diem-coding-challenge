import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { requestLogger } from './middleware/logger';
import { errorHandler } from './middleware/errorHandler';
import { connectRedis } from './utils/redis';

// Load environment variables
dotenv.config();

import locationsRouter from './routes/locations';
import catalogRouter from './routes/catalog';
import webhooksRouter from './routes/webhooks';

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(requestLogger);

// Initialize Redis
connectRedis();

// Routes
app.use('/api/locations', locationsRouter);
app.use('/api/catalog', catalogRouter);
app.use('/api/webhooks', webhooksRouter);

// Root endpoint (Health check)
app.get('/', (req, res) => {
    res.json({ 
        status: 'ok', 
        version: '1.0.0',
        message: 'Restaurant Menu API is running'
    });
});

// Centralized error handler
app.use(errorHandler);

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});

export default app;
