import { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from './AuthContext';

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
    const [wishlist, setWishlist] = useState({ items: [] });
    const { user } = useContext(AuthContext);
    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

    useEffect(() => {
        if (user) {
            fetchWishlist();
        } else {
            setWishlist({ items: [] });
        }
    }, [user]);

    const fetchWishlist = async () => {
        try {
            const res = await axios.get(`${API_BASE_URL}/wishlist`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            // According to standard models, it might be an array or an object with items.
            // Let's assume it returns { items: [...] } or just [...]
            if (Array.isArray(res.data)) {
                setWishlist({ items: res.data });
            } else if (res.data && res.data.items) {
                setWishlist(res.data);
            } else {
                setWishlist({ items: [] });
            }
        } catch (err) {
            console.error('Error fetching wishlist', err);
        }
    };

    const addToWishlist = async (productId) => {
        if (!user) {
            alert("Please login to add to wishlist");
            return;
        }
        try {
            const res = await axios.post(`${API_BASE_URL}/wishlist/add-wishlist`, { productId }, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            if (Array.isArray(res.data)) {
                setWishlist({ items: res.data });
            } else if (res.data && res.data.items) {
                setWishlist(res.data);
            } else {
                // Might return just success message, let's fetch again
                fetchWishlist();
            }
        } catch (err) {
            console.error('Error adding to wishlist', err);
        }
    };

    const removeFromWishlist = async (productId) => {
        if (!user) return;
        try {
            const res = await axios.delete(`${API_BASE_URL}/wishlist/delete/${productId}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            if (Array.isArray(res.data)) {
                setWishlist({ items: res.data });
            } else if (res.data && res.data.items) {
                setWishlist(res.data);
            } else {
                fetchWishlist();
            }
        } catch (err) {
            console.error('Error removing from wishlist', err);
        }
    };

    return (
        <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, fetchWishlist }}>
            {children}
        </WishlistContext.Provider>
    );
};
