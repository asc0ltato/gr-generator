import initDatabase from './init.js';

let pool;

async function getPool() {
    if (!pool) {
        pool = await initDatabase();
    }
    return pool;
}

export const query = async (text, params) => {
    const currentPool = await getPool();
    return currentPool.query(text, params);
};

export default getPool;