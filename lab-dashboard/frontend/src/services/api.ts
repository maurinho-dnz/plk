import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api'; // Adjust the base URL as needed

// axios instance (named export for reuse)
export const api = axios.create({ baseURL: API_BASE_URL });

// Function to handle user login
export const loginUser = async (credentials: any) => {
    try {
        const response = await api.post('/auth/login', credentials);
        return response.data;
    } catch (error: any) {
        throw error.response ? error.response.data : error.message;
    }
};

// Function to fetch laboratory results
export const fetchResults = async () => {
    try {
        const response = await api.get('/results');
        return response.data;
    } catch (error: any) {
        throw error.response ? error.response.data : error.message;
    }
};

// Function to fetch a specific result by ID
export const fetchResultById = async (id: any) => {
    try {
        const response = await api.get(`/results/${id}`);
        return response.data;
    } catch (error: any) {
        throw error.response ? error.response.data : error.message;
    }
};