import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

export default function Checkout() {
    const { cart, fetchCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: user?.name || '',
        phone: '',
        address: '',
        city: '',
        state: '',
        pincode: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const cartItems = cart?.items || [];
    const subtotal = cartItems.reduce((acc, item) => acc + ((item?.productId?.price || 0) * item.quantity), 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    if (cartItems.length === 0) {
        return (
            <main className="max-w-3xl mx-auto px-6 py-20 text-center">
                <h2 className="text-3xl font-display font-bold mb-4 text-slate-900 border-none">Your Cart is Empty</h2>
                <Link to="/collection/rings" className="text-primary hover:underline font-bold uppercase tracking-widest text-sm">Return to Shop</Link>
            </main>
        );
    }

    const handleInputChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const { data } = await axios.post('/api/orders', {
                shippingAddress: form
            }, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            await fetchCart(); // Refresh cart to clear it locally
            navigate('/order-confirmation', { state: { orderId: data._id } });
        } catch (err) {
            console.error('Checkout error:', err);
            setError(err.response?.data?.message || 'Failed to place order. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="max-w-[1280px] mx-auto w-full px-6 lg:px-10 py-12">
            <div className="mb-10">
                <nav className="flex items-center gap-2 text-xs uppercase tracking-widest text-slate-400 mb-4">
                    <Link to="/cart" className="hover:text-primary transition-colors">Cart</Link>
                    <span className="material-symbols-outlined text-xs">chevron_right</span>
                    <span className="text-primary font-bold">Checkout</span>
                </nav>
                <h1 className="text-4xl font-display font-extrabold text-slate-900 dark:text-slate-100 mb-2">Secure Checkout</h1>
            </div>

            <div className="flex flex-col lg:flex-row gap-12">
                <div className="flex-1">
                    <form onSubmit={handlePlaceOrder} className="space-y-8 bg-white dark:bg-background-dark border border-primary/10 p-8 rounded-xl shadow-sm">
                        <h2 className="text-2xl font-display font-bold mb-6 border-b border-primary/10 pb-4">Shipping Address</h2>

                        {error && <div className="p-4 bg-red-50 text-red-600 text-sm font-medium rounded">{error}</div>}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs uppercase font-bold tracking-widest text-slate-500">Full Name</label>
                                <input required type="text" name="name" value={form.name} onChange={handleInputChange} className="w-full bg-primary/5 border border-primary/10 rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none" placeholder="John Doe" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs uppercase font-bold tracking-widest text-slate-500">Phone</label>
                                <input required type="tel" name="phone" value={form.phone} onChange={handleInputChange} className="w-full bg-primary/5 border border-primary/10 rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none" placeholder="+1 (555) 000-0000" />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-xs uppercase font-bold tracking-widest text-slate-500">Street Address</label>
                                <input required type="text" name="address" value={form.address} onChange={handleInputChange} className="w-full bg-primary/5 border border-primary/10 rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none" placeholder="123 Luxury Ave, Apt 4B" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs uppercase font-bold tracking-widest text-slate-500">City</label>
                                <input required type="text" name="city" value={form.city} onChange={handleInputChange} className="w-full bg-primary/5 border border-primary/10 rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none" placeholder="New York" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs uppercase font-bold tracking-widest text-slate-500">State / Province</label>
                                <input required type="text" name="state" value={form.state} onChange={handleInputChange} className="w-full bg-primary/5 border border-primary/10 rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none" placeholder="NY" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs uppercase font-bold tracking-widest text-slate-500">ZIP / Postal Code</label>
                                <input required type="text" name="pincode" value={form.pincode} onChange={handleInputChange} className="w-full bg-primary/5 border border-primary/10 rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none" placeholder="10001" />
                            </div>
                        </div>

                        <div className="mt-8 border-t border-primary/10 pt-8">
                            <h2 className="text-xl font-display font-bold mb-6">Payment Method</h2>
                            <div className="p-4 border border-primary/20 rounded-lg bg-primary/5 flex items-center gap-4">
                                <input type="radio" checked readOnly className="w-4 h-4 text-primary focus:ring-primary" />
                                <div>
                                    <p className="font-bold text-sm">Cash on Delivery (COD)</p>
                                    <p className="text-xs text-slate-500 mt-1">Pay when your order arrives. (MVP specific feature)</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8">
                            <button disabled={loading} type="submit" className="w-full bg-primary hover:bg-primary/90 text-slate-900 font-bold py-5 rounded-lg text-sm uppercase tracking-[0.25em] transition-all shadow-lg flex items-center justify-center disabled:opacity-50 cursor-pointer">
                                {loading ? 'Processing...' : 'Complete Purchase'}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Order Summary Sidebar */}
                <div className="w-full lg:w-96">
                    <div className="bg-background-light dark:bg-slate-900/50 border border-primary/20 rounded-xl p-8 sticky top-8">
                        <h2 className="text-xl font-display font-bold mb-6 pb-4 border-b border-primary/10">Order Summary</h2>
                        <div className="space-y-4 mb-6 max-h-64 overflow-y-auto no-scrollbar">
                            {cartItems.map(item => (
                                <div key={item._id} className="flex gap-4 items-center">
                                    <img src={item.productId?.images?.[0] || 'https://via.placeholder.com/150'} alt="product" className="w-16 h-16 object-cover rounded bg-white" />
                                    <div className="flex-1">
                                        <p className="text-sm font-bold truncate pr-4">{item.productId?.name}</p>
                                        <p className="text-xs text-slate-500">Qty: {item.quantity}</p>
                                    </div>
                                    <p className="font-bold text-sm text-right">${((item.productId?.price || 0) * item.quantity).toLocaleString()}</p>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-primary/10 pt-4 space-y-3">
                            <div className="flex justify-between text-sm text-slate-500"><p>Subtotal</p><p>${subtotal.toLocaleString()}</p></div>
                            <div className="flex justify-between text-sm text-slate-500"><p>Taxes (8%)</p><p>${tax.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p></div>
                            <div className="flex justify-between text-sm text-slate-500"><p>Shipping</p><p>Free</p></div>
                            <div className="flex justify-between text-lg font-bold border-t border-primary/10 pt-4 mt-2">
                                <p>Total</p><p className="text-primary">${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
