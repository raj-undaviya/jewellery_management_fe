import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

    useEffect(() => {
        // Check for token and load user
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');
        if (token && userData) {
            setUser(JSON.parse(userData));
        }
        setLoading(false);
    }, []);

    // const login = async (email, password) => {
    //     try {
    //         const res = await axios.post('https://undemanded-jabberingly-maye.ngrok-free.dev/api/users/auth', { email, password });
    //         setUser(res.data.user);
    //         localStorage.setItem('token', res.data.accessToken);
    //         localStorage.setItem('user', JSON.stringify(res.data.username));
    //         return { success: true };
    //     } catch (err) {
    //         // Fallback: If user login fails (e.g. 400 error), try admin login
    //         const adminResult = await adminLogin(email, password);
    //         if (adminResult.success) {
    //             return { success: true };
    //         }

    //         return { success: false, message: err.response?.data?.message || 'Login failed' };
    //     }
    // };

    const login = async (email, password) => {
        try {
            const res = await axios.post(
                `${API_BASE_URL}/users/auth`,
                { email, password }
            );

            const user = res?.data?.data?.logUser;
            const token = res?.data?.data?.accessToken;

            if (!user || !token) {
                throw new Error("Invalid response");
            }

            // ✅ save user
            setUser(user);

            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            localStorage.setItem('role', user.role);

            return { success: true };

        } catch (err) {
            return {
                success: false,
                message: err.response?.data?.message || 'Login failed'
            };
        }
    };

    // const adminLogin = async (email, password) => {
    //     try {
    //         const res = await axios.post(
    //             `${API_BASE_URL}/users/auth/`,
    //             { email, password }
    //         );

    //         const user = res.data.data.logUser;
    //         const token = res.data.data.accessToken;

    //         // ✅ force Admin role
    //         const userData = {
    //             ...user,
    //             role: 'Admin'
    //         };

    //         setUser(userData);

    //         localStorage.setItem('token', token);
    //         localStorage.setItem('user', JSON.stringify(userData));
    //         localStorage.setItem('role', 'Admin'); // ✅ important

    //         return { success: true };

    //     } catch (err) {
    //         return {
    //             success: false,
    //             message: err.response?.data?.message || 'Admin login failed'
    //         };
    //     }
    // };

    const register = async (name, email, username, phone, password) => {
        try {
            const res = await axios.post(`${API_BASE_URL}/users/auth`, { name, email, username, phone, password });
            setUser(res.data.user);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            localStorage.setItem('role', res.data.user.role);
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
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
