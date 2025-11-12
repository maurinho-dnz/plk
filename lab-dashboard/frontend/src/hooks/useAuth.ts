import { useState, useEffect } from 'react';
import { api } from '../services/api';

const useAuth = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const login = async (credentials: any) => {
        try {
            const response = await api.post('/auth/login', credentials);
            // demo: response may be { token }
            const token = response?.data?.token ?? (response as any).token ?? '';
            if (token) localStorage.setItem('token', token);
            setUser(response.data?.user || { username: credentials.username });
        } catch (err: any) {
            setError(err?.response?.data?.message || err?.message || 'Login error');
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('token');
    };

    const checkAuth = async () => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const response = await api.get('/auth/me', {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setUser(response.data);
            } catch (err) {
                setError((err as any)?.response?.data?.message || (err as any)?.message);
            }
        }
        setLoading(false);
    };

    useEffect(() => {
        checkAuth();
    }, []);

    return { user, loading, error, login, logout };
};

export default useAuth;