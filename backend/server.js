import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import qrRoutes from './routes/qrRoutes.js';
import initDatabase from './database/init.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        await initDatabase();

        app.use(cors());
        app.use(express.json({ limit: '10mb' }));
        app.use(express.urlencoded({ extended: true }));

        app.use('/api', qrRoutes);

        app.get('/health', (req, res) => {
            res.json({
                status: 'OK',
                timestamp: new Date().toISOString(),
                database: 'connected'
            });
        });

        app.listen(PORT, () => {
            console.log(`Server fully initialized on port ${PORT}`);
        });

    } catch (error) {
        console.error('Failed to start server:', error.message);
        process.exit(1);
    }
}

startServer();