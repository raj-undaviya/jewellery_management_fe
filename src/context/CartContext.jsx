import { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from './AuthContext';
import { environment } from '../environment';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState({ items: [] });
    const { user } = useContext(AuthContext);

    const API_BASE_URL = environment.apiBaseUrl;

    const authHeader = {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    };


    useEffect(() => {
        if (user) {
            fetchCart();
        } else {
            setCart({ items: [] });
        }
    }, [user]);

    // ✅ GET CART
    const fetchCart = async () => {
        try {
            const res = await axios.get(`${API_BASE_URL}/cart`, authHeader);
            setCart(res.data);
        } catch (err) {
            console.error('Error fetching cart', err);
        }
    };

    // ✅ ADD TO CART
    const addToCart = async (productId, quantity = 1) => {
        if (!user) {
            alert("Please login to add to cart");
            return;
        }
        try {
            const res = await axios.post(
                `${API_BASE_URL}/cart/add-cart`,
                { productId, quantity },
                authHeader
            );
            setCart(res.data);
        } catch (err) {
            console.error('Error adding to cart', err);
        }
    };

    // ✅ REMOVE ITEM
    const removeFromCart = async (productId) => {
        if (!user) return;
        try {
            const res = await axios.delete(
                `${API_BASE_URL}/cart/remove/${productId}`,
                authHeader
            );
            setCart(res.data);
        } catch (err) {
            console.error('Error removing from cart', err);
        }
    };

    // ✅ UPDATE QUANTITY (IMPORTANT FIX)
    const updateQuantity = async (productId, quantity) => {
        if (!user) return;
        try {
            const res = await axios.put(
                `${API_BASE_URL}/cart/update/${productId}`, // ✅ FIXED :id
                { quantity },
                authHeader
            );
            setCart(res.data);
        } catch (err) {
            console.error('Error updating cart quantity', err);
        }
    };

    // ✅ CLEAR CART (optional if needed)
    const clearCart = async () => {
        if (!user) return;
        try {
            const res = await axios.delete(
                `${API_BASE_URL}/cart/delete`,
                authHeader
            );
            setCart(res.data);
        } catch (err) {
            console.error('Error clearing cart', err);
        }
    };

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, fetchCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};
