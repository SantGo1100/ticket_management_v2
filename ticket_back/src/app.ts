import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

const app = express();

// Middleware
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

// Health Check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Root Route
app.get('/', (req, res) => {
    res.status(200).send('TicketV2 Backend is running. Check /health for status.');
});

export default app;

import authRoutes from './routes/auth.routes';
import ticketRoutes from './routes/ticket.routes';

app.use('/api/auth', authRoutes);
app.use('/api/tickets', ticketRoutes);
