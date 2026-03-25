import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

export default function Cart() {
    const { cart, removeFromCart, updateQuantity } = useContext(CartContext);

    const cartItems = cart?.items || [];
    const subtotal = cartItems.reduce((acc, item) => acc + ((item?.productId?.price || 0) * item.quantity), 0);
    const tax = Math.round(subtotal * 0.03); // 3% GST based on design
    const total = subtotal + tax;

    const defaultImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuD19Y3i7PmSUqz6x_OHh-qPoVmclEPtBu6AaPe6BjKfpPinxGkIRWOOeRgwUntQNQmneyEvJCKPYWM8vxOnl2S8jwAEuyI35thphr_Pfx4yhgikkVV1i5CXerfzVHj7JGLGgApgpjPcF7F5MVl_jL9sj0xU7XwtX2WYG08Z_NiJcW76E1NBJXQTscNIn4KXWnfOVjnM9m_67qP2PLEw65YDjSHJNWCNmazSLIQfi0truj9-VhDzENkrjm51xa3vRIcmZ2ugvtLF2dY";

    return (
        <main className="bg-[#120d0a] min-h-screen font-sans pb-32">
            <div className="max-w-[1280px] mx-auto w-full px-6 lg:px-10 py-16">
                
                {/* Header */}
                <div className="mb-10">
                    <h1 className="text-5xl font-extrabold text-[#f97316] mb-3 tracking-tight font-serif">Your Shopping Bag</h1>
                    <p className="text-[#e27329] font-medium">You have {cartItems.length} exquisite items in your cart.</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 items-start">
                    
                    {/* Left Column: Cart Items */}
                    <div className="w-full lg:flex-1">
                        <div className="bg-white rounded-xl overflow-hidden shadow-2xl">
                            {/* Table Header */}
                            <div className="grid grid-cols-12 border-b border-gray-100 py-4 px-6">
                                <div className="col-span-6 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Product</div>
                                <div className="col-span-2 text-[11px] font-bold text-gray-400 uppercase tracking-widest text-left">Price</div>
                                <div className="col-span-2 text-[11px] font-bold text-gray-400 uppercase tracking-widest text-center">Quantity</div>
                                <div className="col-span-2 text-[11px] font-bold text-gray-400 uppercase tracking-widest text-right">Total</div>
                            </div>
                            
                            {/* Table Body */}
                            <div className="flex flex-col">
                                {cartItems.length === 0 ? (
                                    <div className="py-16 text-center text-gray-500 font-medium">Your cart is completely empty.</div>
                                ) : (
                                    cartItems.map((item, index) => (
                                        <div key={index} className="grid grid-cols-12 items-center border-b border-gray-100 py-6 px-6 last:border-0 hover:bg-gray-50/50 transition-colors">
                                            {/* Product Info */}
                                            <div className="col-span-6 flex gap-4 items-center pr-4">
                                                <div className="w-20 h-20 bg-[#120d0a] rounded-lg overflow-hidden shrink-0 shadow-inner">
                                                    <img
                                                        className="w-full h-full object-cover mix-blend-lighten"
                                                        src={item?.productId?.images?.[0] || defaultImage}
                                                        alt={item?.productId?.name || "Product image"}
                                                    />
                                                </div>
                                                <div className="flex flex-col">
                                                    <h3 className="font-bold text-[#1a1512] text-[15px] mb-1 leading-tight">{item?.productId?.name}</h3>
                                                    <p className="text-[11px] text-gray-500 font-medium mb-2">{item?.productId?.purity || '22K Gold Plated'} • {item?.productId?.category?.name || 'Traditional'}</p>
                                                    <button 
                                                        onClick={() => removeFromCart(item.productId._id)} 
                                                        className="text-[#f97316] text-[11px] font-bold uppercase tracking-wider text-left hover:text-[#ea580c] transition-colors cursor-pointer"
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                            
                                            {/* Price */}
                                            <div className="col-span-2 text-left">
                                                <span className="font-bold text-[#1a1512] text-sm">₹{(item?.productId?.price || 0).toLocaleString('en-IN')}</span>
                                            </div>
                                            
                                            {/* Quantity */}
                                            <div className="col-span-2 flex justify-center">
                                                <div className="flex items-center gap-3">
                                                    <button 
                                                        onClick={() => updateQuantity(item.productId._id, Math.max(1, item.quantity - 1))} 
                                                        className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#f97316] hover:text-[#f97316] transition-colors cursor-pointer"
                                                    >
                                                        <span className="material-symbols-outlined text-[14px]">remove</span>
                                                    </button>
                                                    <span className="font-bold text-[#1a1512] text-sm w-3 text-center">{item.quantity}</span>
                                                    <button 
                                                        onClick={() => updateQuantity(item.productId._id, item.quantity + 1)} 
                                                        className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#f97316] hover:text-[#f97316] transition-colors cursor-pointer"
                                                    >
                                                        <span className="material-symbols-outlined text-[14px]">add</span>
                                                    </button>
                                                </div>
                                            </div>
                                            
                                            {/* Total */}
                                            <div className="col-span-2 text-right">
                                                <span className="font-bold text-[#f97316] text-sm tracking-wide">₹{((item?.productId?.price || 0) * item.quantity).toLocaleString('en-IN')}</span>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* Bottom Links */}
                        <div className="flex justify-between items-center mt-6 px-2">
                            <Link to="/collection/all" className="flex items-center gap-2 text-[#877a73] text-[13px] font-bold tracking-wide hover:text-white transition-colors cursor-pointer">
                                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                                Continue Shopping
                            </Link>
                            {cartItems.length > 0 && (
                                <button
                                    onClick={() => cartItems.forEach(item => removeFromCart(item.productId._id))}
                                    className="text-[#877a73] text-[13px] font-bold tracking-wide hover:text-white transition-colors cursor-pointer"
                                >
                                    Clear Cart
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Right Column: Order Summary */}
                    <div className="w-full lg:w-[380px] shrink-0">
                        <div className="bg-white rounded-xl p-8 shadow-2xl relative">
                            <h2 className="text-xl font-bold text-[#1a1512] mb-8 font-serif">Order Summary</h2>
                            
                            <div className="flex flex-col gap-5 mb-6">
                                <div className="flex justify-between items-center bg-transparent">
                                    <span className="text-[#877a73] font-medium text-[15px]">Subtotal</span>
                                    <span className="text-[#1a1512] font-bold text-[15px]">₹{subtotal.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="flex justify-between items-center bg-transparent">
                                    <span className="text-[#877a73] font-medium text-[15px]">Shipping Estimate</span>
                                    <span className="text-green-600 font-bold text-[13px] tracking-wider uppercase">FREE</span>
                                </div>
                                <div className="flex justify-between items-center bg-transparent">
                                    <span className="text-[#877a73] font-medium text-[15px]">Estimated Tax (GST 3%)</span>
                                    <span className="text-[#1a1512] font-bold text-[15px]">₹{tax.toLocaleString('en-IN')}</span>
                                </div>
                            </div>

                            <div className="border-t border-gray-100 py-6 mb-2">
                                <div className="flex justify-between items-end">
                                    <span className="text-[#1a1512] font-bold text-lg">Order Total</span>
                                    <span className="text-[#f97316] font-bold text-[28px] leading-none tracking-tight">₹{total.toLocaleString('en-IN')}</span>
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
                                    <button className="px-6 py-3 bg-[#161c2d] hover:bg-black text-white rounded-r-md text-[13px] font-bold transition-colors cursor-pointer">
                                        Apply
                                    </button>
                                </div>
                            </div>

                            <Link 
                                to={cartItems.length === 0 ? '#' : '/checkout'} 
                                className={`w-full bg-[#f97316] text-white font-bold py-4 rounded-md text-[15px] transition-all shadow-lg shadow-[#f97316]/20 flex items-center justify-center gap-2 group ${cartItems.length === 0 ? 'opacity-50 cursor-not-allowed pointer-events-none' : 'hover:bg-[#ea580c] cursor-pointer'}`}
                            >
                                Proceed to Checkout
                                <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
                            </Link>

                            <div className="mt-8 flex flex-col items-center justify-center pt-2">
                                <span className="text-[9px] uppercase font-bold text-gray-400 tracking-[0.2em] mb-4 text-center">SECURE CHECKOUT POWERED BY RADHEPAY</span>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-6 bg-gray-200 rounded flex items-center justify-center"><span className="material-symbols-outlined text-[14px] text-gray-400">lock</span></div>
                                    <div className="w-8 h-6 bg-[#f97316]/20 rounded flex items-center justify-center"><span className="material-symbols-outlined text-[14px] text-[#f97316]">credit_card</span></div>
                                    <div className="w-8 h-6 bg-blue-100 rounded flex items-center justify-center"><span className="material-symbols-outlined text-[14px] text-blue-400">account_balance_wallet</span></div>
                                </div>
                            </div>
                        </div>

                        {/* Help Box */}
                        <div className="mt-6 bg-[#18110d] border border-[#2a1d17] rounded-xl p-6 flex flex-col items-start relative overflow-hidden shadow-lg">
                            <span className="material-symbols-outlined text-[#f97316] text-2xl mb-3">support_agent</span>
                            <h3 className="text-[#2b5ba3] font-bold text-[14px] mb-2 cursor-pointer hover:underline z-10">Need help with your order?</h3>
                            <p className="text-[#877a73] text-[11px] mb-4 leading-relaxed max-w-[90%] z-10">Our experts are available Mon-Sat, 10AM - 7PM IST.</p>
                            <span className="text-[#f97316] font-bold text-[13px] z-10">Call +91-98765-43210</span>
                            
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#2a1d17]/50 to-transparent rounded-full -mr-16 -mt-16 pointer-events-none z-0"></div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
