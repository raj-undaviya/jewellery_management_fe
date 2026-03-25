import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

export default function Checkout() {
    const { cart, fetchCart, removeFromCart, updateQuantity } = useContext(CartContext);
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
    const tax = Math.round(subtotal * 0.03); // 3% GST based on design
    const total = subtotal + tax;
    const defaultImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuD19Y3i7PmSUqz6x_OHh-qPoVmclEPtBu6AaPe6BjKfpPinxGkIRWOOeRgwUntQNQmneyEvJCKPYWM8vxOnl2S8jwAEuyI35thphr_Pfx4yhgikkVV1i5CXerfzVHj7JGLGgApgpjPcF7F5MVl_jL9sj0xU7XwtX2WYG08Z_NiJcW76E1NBJXQTscNIn4KXWnfOVjnM9m_67qP2PLEw65YDjSHJNWCNmazSLIQfi0truj9-VhDzENkrjm51xa3vRIcmZ2ugvtLF2dY";

    if (cartItems.length === 0) {
        return (
            <main className="bg-[#f9f9fc] min-h-screen font-sans pb-32 pt-16">
                <div className="max-w-3xl mx-auto px-6 py-20 text-center bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
                    <h2 className="text-3xl font-extrabold mb-4 text-[#1a1512]">Your Cart is Empty</h2>
                    <Link to="/collection/all" className="text-[#f97316] hover:underline font-bold uppercase tracking-widest text-sm">Return to Shop</Link>
                </div>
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
        <main className="bg-[#f9f9fc] min-h-screen font-sans pb-32">
            <div className="max-w-[1280px] mx-auto w-full px-6 lg:px-10 py-12">
                
                {/* Header */}
                <div className="mb-6">
                    <div className="text-[13px] text-gray-500 mb-4 flex items-center gap-2 font-medium">
                        <Link to="/" className="hover:text-[#f97316] transition-colors">Home</Link>
                        <span className="text-[10px] material-symbols-outlined">chevron_right</span>
                        <span className="text-[#1a1512] font-bold">Checkout</span>
                    </div>
                    <h1 className="text-[40px] font-extrabold text-[#1a1512] tracking-tight leading-none mb-10">Checkout</h1>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 items-start">
                    
                    {/* Left Column */}
                    <div className="w-full lg:flex-1">
                        <form id="checkout-form" onSubmit={handlePlaceOrder}>
                            
                            {/* Profile Detail */}
                            <div className="mb-10">
                                <h2 className="text-[22px] font-extrabold text-[#1a1512] mb-5 tracking-tight">Profile Detail</h2>
                                <div className="bg-white rounded-xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8">
                                    {error && <div className="mb-6 p-4 bg-red-50 text-red-600 text-[13px] font-bold rounded-lg border border-red-100">{error}</div>}
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Full Name</label>
                                            <input required type="text" name="name" value={form.name} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-[14px] text-gray-900 focus:ring-1 focus:ring-[#ea580c] focus:border-[#ea580c] outline-none transition-colors" placeholder="Enter your full name" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Phone Number</label>
                                            <input required type="tel" name="phone" value={form.phone} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-[14px] text-gray-900 focus:ring-1 focus:ring-[#ea580c] focus:border-[#ea580c] outline-none transition-colors" placeholder="Enter your mobile number" />
                                        </div>
                                        <div className="space-y-2 md:col-span-2">
                                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Street Address</label>
                                            <input required type="text" name="address" value={form.address} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-[14px] text-gray-900 focus:ring-1 focus:ring-[#ea580c] focus:border-[#ea580c] outline-none transition-colors" placeholder="Enter full street address, apartment, or suite" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">City</label>
                                            <input required type="text" name="city" value={form.city} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-[14px] text-gray-900 focus:ring-1 focus:ring-[#ea580c] focus:border-[#ea580c] outline-none transition-colors" placeholder="Enter your city name" />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">State</label>
                                                <input required type="text" name="state" value={form.state} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-[14px] text-gray-900 focus:ring-1 focus:ring-[#ea580c] focus:border-[#ea580c] outline-none transition-colors" placeholder="State/Province" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">PIN Code</label>
                                                <input required type="text" name="pincode" value={form.pincode} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-[14px] text-gray-900 focus:ring-1 focus:ring-[#ea580c] focus:border-[#ea580c] outline-none transition-colors" placeholder="6-digit PIN" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-8 pt-6 border-t border-gray-100">
                                        <label className="flex items-center gap-3 cursor-pointer">
                                            <div className="relative flex items-center justify-center">
                                                <input type="radio" checked readOnly className="appearance-none w-5 h-5 border-2 border-[#ea580c] rounded-full focus:outline-none" />
                                                <div className="absolute w-2.5 h-2.5 bg-[#ea580c] rounded-full"></div>
                                            </div>
                                            <span className="text-[14px] font-bold text-[#1a1512]">Cash on Delivery (COD)</span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </form>

                        {/* Shipping Address (Cart Items exactly as per design) */}
                        <div>
                            <h2 className="text-[22px] font-extrabold text-[#1a1512] mb-5 tracking-tight">Shipping Address</h2>
                            <div className="bg-white rounded-xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                                {/* Table Header */}
                                <div className="grid grid-cols-12 border-b border-gray-100 py-5 px-6">
                                    <div className="col-span-6 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Product</div>
                                    <div className="col-span-2 text-[11px] font-bold text-gray-400 uppercase tracking-widest text-left">Price</div>
                                    <div className="col-span-2 text-[11px] font-bold text-gray-400 uppercase tracking-widest text-center">Quantity</div>
                                    <div className="col-span-2 text-[11px] font-bold text-gray-400 uppercase tracking-widest text-right">Total</div>
                                </div>
                                
                                {/* Table Body */}
                                <div className="flex flex-col">
                                    {cartItems.map((item, index) => (
                                        <div key={index} className="grid grid-cols-12 items-center border-b border-gray-100 py-6 px-6 last:border-0 hover:bg-gray-50/50 transition-colors">
                                            {/* Product Info */}
                                            <div className="col-span-6 flex gap-4 items-center pr-4">
                                                <div className="w-20 h-20 bg-[#f9f9fc] rounded-lg overflow-hidden shrink-0 shadow-inner">
                                                    <img
                                                        className="w-full h-full object-cover mix-blend-multiply"
                                                        src={item?.productId?.images?.[0] || defaultImage}
                                                        alt={item?.productId?.name || "Product image"}
                                                    />
                                                </div>
                                                <div className="flex flex-col">
                                                    <h3 className="font-bold text-[#1a1512] text-[15px] mb-1 leading-tight">{item?.productId?.name}</h3>
                                                    <p className="text-[11px] text-gray-500 font-medium mb-2">{item?.productId?.purity || '22K Gold Plated'} • {item?.productId?.category?.name || 'Traditional'}</p>
                                                    <button 
                                                        onClick={() => removeFromCart(item.productId._id)} 
                                                        className="text-[#ea580c] text-[11px] font-bold uppercase tracking-wider text-left hover:text-[#c2410c] transition-colors cursor-pointer"
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                            
                                            {/* Price */}
                                            <div className="col-span-2 text-left">
                                                <span className="font-bold text-[#1a1512] text-[14px]">₹{(item?.productId?.price || 0).toLocaleString('en-IN')}</span>
                                            </div>
                                            
                                            {/* Quantity */}
                                            <div className="col-span-2 flex justify-center">
                                                <div className="flex items-center gap-3">
                                                    <button 
                                                        type="button"
                                                        onClick={() => updateQuantity(item.productId._id, Math.max(1, item.quantity - 1))} 
                                                        className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#ea580c] hover:text-[#ea580c] transition-colors cursor-pointer"
                                                    >
                                                        <span className="material-symbols-outlined text-[14px]">remove</span>
                                                    </button>
                                                    <span className="font-bold text-[#1a1512] text-[14px] w-3 text-center">{item.quantity}</span>
                                                    <button 
                                                        type="button"
                                                        onClick={() => updateQuantity(item.productId._id, item.quantity + 1)} 
                                                        className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#ea580c] hover:text-[#ea580c] transition-colors cursor-pointer"
                                                    >
                                                        <span className="material-symbols-outlined text-[14px]">add</span>
                                                    </button>
                                                </div>
                                            </div>
                                            
                                            {/* Total */}
                                            <div className="col-span-2 text-right">
                                                <span className="font-bold text-[#ea580c] text-[14px] tracking-wide">₹{((item?.productId?.price || 0) * item.quantity).toLocaleString('en-IN')}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Bottom Links */}
                        <div className="flex justify-between items-center mt-8 px-2">
                            <Link to="/collection/all" className="flex items-center gap-2 text-[#877a73] text-[13px] font-bold tracking-wide hover:text-[#1a1512] transition-colors cursor-pointer">
                                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                                Continue Shopping
                            </Link>
                            <button
                                type="button"
                                onClick={() => cartItems.forEach(item => removeFromCart(item.productId._id))}
                                className="text-[#877a73] text-[13px] font-bold tracking-wide hover:text-[#1a1512] transition-colors cursor-pointer"
                            >
                                Clear Cart
                            </button>
                        </div>
                    </div>

                    {/* Right Column: Order Summary */}
                    <div className="w-full lg:w-[380px] shrink-0 mt-8 lg:mt-0">
                        <div className="bg-white rounded-xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative border border-gray-100/50">
                            <h2 className="text-[18px] font-extrabold text-[#1a1512] mb-8">Order Summary</h2>
                            
                            <div className="flex flex-col gap-5 mb-6">
                                <div className="flex justify-between items-center">
                                    <span className="text-[#877a73] font-medium text-[15px]">Subtotal</span>
                                    <span className="text-[#1a1512] font-bold text-[15px]">₹{subtotal.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-[#877a73] font-medium text-[15px]">Shipping Estimate</span>
                                    <span className="text-[#15803d] font-extrabold text-[12px] tracking-wider uppercase">FREE</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-[#877a73] font-medium text-[15px]">Estimated Tax (GST 3%)</span>
                                    <span className="text-[#1a1512] font-bold text-[15px]">₹{tax.toLocaleString('en-IN')}</span>
                                </div>
                            </div>

                            <div className="border-t border-gray-100 py-6 mb-2">
                                <div className="flex justify-between items-end">
                                    <span className="text-[#1a1512] font-extrabold text-[16px]">Order Total</span>
                                    <span className="text-[#ea580c] font-extrabold text-[28px] leading-none tracking-tight">₹{total.toLocaleString('en-IN')}</span>
                                </div>
                            </div>
                            
                            <div className="mb-6">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 block">PROMOTIONAL CODE</label>
                                <div className="flex gap-0">
                                    <input 
                                        className="flex-1 bg-gray-50 border border-gray-200 border-r-0 rounded-l-md px-4 py-3 text-[13px] focus:outline-none focus:border-gray-300 transition-colors" 
                                        placeholder="Enter code" 
                                        type="text" 
                                    />
                                    <button className="px-6 py-3 bg-[#111827] hover:bg-black text-white rounded-r-md text-[13px] flex items-center justify-center font-bold transition-colors cursor-pointer">
                                        Apply
                                    </button>
                                </div>
                            </div>

                            <button 
                                form="checkout-form"
                                type="submit"
                                disabled={loading}
                                className={`w-full bg-[#ea580c] text-white font-bold py-4 rounded-md text-[15px] transition-all shadow-[0_8px_15px_-3px_rgba(234,88,12,0.4)] flex items-center justify-center gap-2 group ${loading ? 'opacity-75 cursor-wait' : 'hover:-translate-y-0.5 hover:shadow-[0_12px_20px_-3px_rgba(234,88,12,0.4)] cursor-pointer'}`}
                            >
                                {loading ? 'Processing...' : 'Proceed to Checkout'}
                                {!loading && <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">arrow_forward</span>}
                            </button>

                            <div className="mt-8 flex flex-col items-center justify-center pt-2">
                                <span className="text-[9px] uppercase font-bold text-gray-400 tracking-[0.2em] mb-4 text-center">SECURE CHECKOUT POWERED BY RADHEPAY</span>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-6 bg-[#9ca3af]/20 rounded flex items-center justify-center"><span className="material-symbols-outlined text-[14px] text-gray-500">lock</span></div>
                                    <div className="w-8 h-6 bg-[#fcd34d]/30 rounded flex items-center justify-center"><span className="material-symbols-outlined text-[14px] text-orange-700">credit_card</span></div>
                                    <div className="w-8 h-6 bg-[#60a5fa]/20 rounded flex items-center justify-center"><span className="material-symbols-outlined text-[14px] text-blue-500">account_balance_wallet</span></div>
                                </div>
                            </div>
                        </div>

                        {/* Help Box */}
                        <div className="mt-6 bg-[#fff6f2] border border-[#ffedd5] rounded-xl p-6 flex flex-col items-start shadow-sm relative overflow-hidden">
                            <span className="material-symbols-outlined text-[#ea580c] text-[24px] mb-3 relative z-10">support_agent</span>
                            <h3 className="text-[#1e3a8a] font-extrabold text-[14px] mb-2 relative z-10">Need help with your order?</h3>
                            <p className="text-[#52525b] text-[12px] mb-4 font-medium relative z-10">Our experts are available Mon-Sat, 10AM - 7PM IST.</p>
                            <span className="text-[#ea580c] font-bold text-[13px] relative z-10">Call +91-98765-43210</span>
                            
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#ffedd5]/50 to-transparent rounded-full -mr-16 -mt-16 pointer-events-none z-0"></div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
