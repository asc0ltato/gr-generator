import pkg from 'pg';
const { Pool } = pkg;
import dotenv from 'dotenv';

dotenv.config();

async function initDatabase() {
    let adminPool;
    let appPool;

    try {
        console.log('Starting database initialization...');

        adminPool = new Pool({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT,
            database: 'postgres',
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
        });

        console.log('Checking if database exists...');
        const dbCheck = await adminPool.query(`
            SELECT 1 FROM pg_database WHERE datname = $1
        `, [process.env.DB_NAME]);

        if (dbCheck.rows.length === 0) {
            console.log('Creating database...');
            await adminPool.query(`CREATE DATABASE ${process.env.DB_NAME}`);
            console.log('Database created successfully');
        } else {
            console.log('Database already exists');
        }

        await adminPool.end();

        console.log('Connecting to application database...');
        appPool = new Pool({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT,
            database: process.env.DB_NAME,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
        });

        await appPool.query('SELECT NOW()');
        console.log('Database connection successful');

        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS qr_history (
                id SERIAL PRIMARY KEY,
                text TEXT NOT NULL,
                date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                params JSONB,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `;

        await appPool.query(createTableQuery);
        console.log('QR history table ready');

        const countResult = await appPool.query('SELECT COUNT(*) FROM qr_history');
        console.log(`Current records in history: ${countResult.rows[0].count}`);

        return appPool;

    } catch (error) {
        console.error('Database initialization failed:', error.message);

        if (adminPool) await adminPool.end();
        if (appPool) await appPool.end();

        throw error;
    }
}

export default initDatabase;