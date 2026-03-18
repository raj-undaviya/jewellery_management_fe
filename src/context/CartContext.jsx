import { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from './AuthContext';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState({ items: [] });
    const { user } = useContext(AuthContext);

    useEffect(() => {
        if (user) {
            fetchCart();
        } else {
            setCart({ items: [] });
        }
    }, [user]);

    const fetchCart = async () => {
        try {
            const res = await axios.get('/api/cart', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setCart(res.data);
        } catch (err) {
            console.error('Error fetching cart', err);
        }
    };

    const addToCart = async (productId, quantity = 1) => {
        if (!user) {
            alert("Please login to add to cart");
            return;
        }
        try {
            const res = await axios.post('/api/cart/add', { productId, quantity }, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setCart(res.data);
        } catch (err) {
            console.error('Error adding to cart', err);
        }
    };

    const removeFromCart = async (productId) => {
        if (!user) return;
        try {
            const res = await axios.delete(`/api/cart/remove/${productId}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setCart(res.data);
        } catch (err) {
            console.error('Error removing from cart', err);
        }
    };

    const updateQuantity = async (productId, quantity) => {
        if (!user) return;
        try {
            const res = await axios.put('/api/cart/update', { productId, quantity }, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setCart(res.data);
        } catch (err) {
            console.error('Error updating cart quantity', err);
        }
    };

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, fetchCart }}>
            {children}
        </CartContext.Provider>
    );
};
