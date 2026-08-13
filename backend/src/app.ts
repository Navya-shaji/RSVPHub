import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes';
import eventRoutes from './routes/eventRoutes';
import errorHandler from './middleware/errorHandler';

const app = express();


app.use(cors());
app.use(express.json());


app.get('/health', (req: Request, res: Response) => {
  return res.status(200).json({ status: 'OK' });
});


app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);


app.use((req: Request, res: Response, next: NextFunction) => {
  return res.status(404).json({ message: 'Route not found' });
});


app.use(errorHandler);

export default app;
