import express from 'express';
import type { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import dns from 'node:dns';
import connectDB from './config/db.ts';
import categoryRoutes from './routes/categoryRoutes.ts';


dns.setServers(['8.8.8.8', '1.1.1.1']);

// .env কনফিগারেশন লোড করা
dotenv.config();

connectDB();

const app: Application = express();

app.use(express.json()); // JSON ডেটা রিসিভ করার জন্য
app.use(cors()); // ফ্রন্টএন্ড থেকে রিকোয়েস্ট অ্যালাউ করার জন্য
app.use(helmet()); // সিকিউরিটি বাড়ানোর জন্য
app.use(morgan('dev')); // টার্মিনালে API রিকোয়েস্ট দেখার জন্য

app.use('/api/categories', categoryRoutes);

app.get('/', (req: Request, res: Response) => {
    res.json({ message: 'Welcome to News Portal API 🚀' });
});

// সার্ভার রান করা
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Backend Server is running on http://localhost:${PORT}`);
});