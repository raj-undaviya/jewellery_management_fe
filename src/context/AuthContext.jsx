import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for token and load user
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');
        if (token && userData) {
            setUser(JSON.parse(userData));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const res = await axios.post('/api/auth/login', { email, password });
            setUser(res.data.user);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            return { success: true };
        } catch (err) {
            // Fallback: If user login fails (e.g. 400 error), try admin login
            const adminResult = await adminLogin(email, password);
            if (adminResult.success) {
                return { success: true };
            }

            return { success: false, message: err.response?.data?.message || 'Login failed' };
        }
    };

    const adminLogin = async (email, password) => {
        try {
            const res = await axios.post('/api/auth/admin/login', { email, password });
            const userData = { ...res.data.admin, role: 'admin' };
            setUser(userData);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(userData));
            return { success: true };
        } catch (err) {
            return { success: false, message: err.response?.data?.message || 'Admin login failed' };
        }
    };

    const register = async (name, email, phone, password) => {
        try {
            const res = await axios.post('/api/auth/register', { name, email, phone, password });
            setUser(res.data.user);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            return { success: true };
        } catch (err) {
            return { success: false, message: err.response?.data?.message || 'Registration failed' };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, adminLogin, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
