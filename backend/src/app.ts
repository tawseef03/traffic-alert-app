import express from 'express';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';

const app = express();
app.use(express.json());
app.get('/api/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
});
app.use(notFoundHandler);
app.use(errorHandler);

export default app;