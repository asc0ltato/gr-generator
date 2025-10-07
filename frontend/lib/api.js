import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const qrAPI = {
    generate: async (data) => {
        const response = await api.post('/generate', data);
        return response.data;
    },

    getHistory: async (limit = 50, offset = 0) => {
        const response = await api.get('/history', {
            params: { limit, offset }
        });
        return response.data;
    }
};

export default api;