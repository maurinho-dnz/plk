import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import authRoutes from './routes/auth.routes';
import resultsRoutes from './routes/results.routes';

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/results', resultsRoutes);

// Health check route
app.get('/health', (req, res) => {
    res.status(200).json({ message: 'API is running' });
});

export default app;