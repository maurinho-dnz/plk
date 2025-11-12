import axios from 'axios';

const API_BASE_URL = 'https://api.electrolux-lab.com'; // Replace with the actual API base URL

// Function to handle user login
export const loginUser = async (credentials) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/auth/login`, credentials);
        return response.data;
    } catch (error) {
        throw new Error(error.response.data.message || 'Login failed');
    }
};

// Function to handle user registration
export const registerUser = async (userData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/auth/register`, userData);
        return response.data;
    } catch (error) {
        throw new Error(error.response.data.message || 'Registration failed');
    }
};

// Function to fetch laboratory results
export const fetchResults = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/results`);
        return response.data;
    } catch (error) {
        throw new Error(error.response.data.message || 'Failed to fetch results');
    }
};