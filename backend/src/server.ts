// Mount order in server.ts: express.json(), then the routes, then notFoundHandler, then errorHandler

import express from 'express';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';
import { config } from './config';


const app = express();

app.use(express.json());

app.use(notFoundHandler);
app.use(errorHandler);