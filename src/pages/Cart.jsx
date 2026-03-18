import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

export default function Cart() {
    const { cart, removeFromCart, updateQuantity } = useContext(CartContext);

    const cartItems = cart?.items || [];
    const subtotal = cartItems.reduce((acc, item) => acc + ((item?.productId?.price || 0) * item.quantity), 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    const defaultImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuD19Y3i7PmSUqz6x_OHh-qPoVmclEPtBu6AaPe6BjKfpPinxGkIRWOOeRgwUntQNQmneyEvJCKPYWM8vxOnl2S8jwAEuyI35thphr_Pfx4yhgikkVV1i5CXerfzVHj7JGLGgApgpjPcF7F5MVl_jL9sj0xU7XwtX2WYG08Z_NiJcW76E1NBJXQTscNIn4KXWnfOVjnM9m_67qP2PLEw65YDjSHJNWCNmazSLIQfi0truj9-VhDzENkrjm51xa3vRIcmZ2ugvtLF2dY";

    return (
        <main className="flex-1 flex flex-col max-w-[1280px] mx-auto w-full px-6 lg:px-10 py-12">
            {/* Breadcrumbs & Title */}
            <div className="mb-10">
                <nav className="flex items-center gap-2 text-xs uppercase tracking-widest text-slate-400 mb-4">
                    <Link to="/" className="hover:text-primary">Home</Link>
                    <span className="material-symbols-outlined text-xs">chevron_right</span>
                    <span className="text-primary font-bold">Shopping Bag</span>
                </nav>
                <h1 className="text-4xl lg:text-5xl font-display font-bold text-slate-900 dark:text-slate-100 mb-2">Your Shopping Bag</h1>
                <p className="text-slate-500 dark:text-slate-400 font-sans italic">Experience luxury in every detail. Review your curated selections.</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-12">
                {/* Cart Table Section */}
                <div className="flex-1 overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-primary/10">
                                <th className="py-6 text-xs uppercase tracking-[0.2em] font-medium text-slate-400">Product</th>
                                <th className="py-6 px-4 text-xs uppercase tracking-[0.2em] font-medium text-slate-400">Details</th>
                                <th className="py-6 px-4 text-xs uppercase tracking-[0.2em] font-medium text-slate-400 text-center">Quantity</th>
                                <th className="py-6 px-4 text-xs uppercase tracking-[0.2em] font-medium text-slate-400 text-right">Unit Price</th>
                                <th className="py-6 px-4 text-xs uppercase tracking-[0.2em] font-medium text-slate-400 text-right">Total</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-primary/5">
                            {cartItems.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="py-8 text-center text-slate-500">Your cart is empty.</td>
                                </tr>
                            ) : (
                                cartItems.map((item, index) => (
                                    <tr key={index} className="group">
                                        <td className="py-8">
                                            <div className="h-32 w-32 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden flex items-center justify-center">
                                                <img
                                                    className="w-full h-full object-cover mix-blend-multiply dark:mix-blend-normal hover:scale-105 transition-transform duration-500"
                                                    src={item?.productId?.images?.[0] || defaultImage}
                                                    alt={item?.productId?.name || "Product image"}
                                                />
                                            </div>
                                        </td>
                                        <td className="py-8 px-4">
                                            <div className="flex flex-col gap-1">
                                                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">{item?.productId?.name}</h3>
                                                <p className="text-xs text-slate-400 uppercase tracking-wider">SKU: {item?.productId?._id?.substring(0, 8)}</p>
                                                <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">{item?.productId?.category?.name || 'Jewellery'}</p>
                                            </div>
                                        </td>
                                        <td className="py-8 px-4">
                                            <div className="flex items-center justify-center">
                                                <div className="flex items-center border border-primary/20 rounded-lg bg-background-light dark:bg-background-dark">
                                                    <button onClick={() => updateQuantity(item.productId._id, Math.max(1, item.quantity - 1))} className="px-3 py-1 text-primary hover:bg-primary/5 transition-colors cursor-pointer">
                                                        <span className="material-symbols-outlined text-sm">remove</span>
                                                    </button>
                                                    <span className="px-4 py-1 text-sm font-bold border-x border-primary/20">{item.quantity}</span>
                                                    <button onClick={() => updateQuantity(item.productId._id, item.quantity + 1)} className="px-3 py-1 text-primary hover:bg-primary/5 transition-colors cursor-pointer">
                                                        <span className="material-symbols-outlined text-sm">add</span>
                                                    </button>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-8 px-4 text-right">
                                            <span className="text-slate-600 dark:text-slate-300 font-sans">${(item?.productId?.price || 0).toLocaleString()}</span>
                                        </td>
                                        <td className="py-8 px-4 text-right">
                                            <div className="flex flex-col items-end gap-2">
                                                <span className="text-slate-900 dark:text-slate-100 font-bold font-sans">${((item?.productId?.price || 0) * item.quantity).toLocaleString()}</span>
                                                <button onClick={() => removeFromCart(item.productId._id)} className="text-slate-400 hover:text-red-500 transition-colors cursor-pointer">
                                                    <span className="material-symbols-outlined text-sm">delete_outline</span>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>

                    <div className="mt-8 flex flex-wrap gap-4">
                        <button className="flex items-center gap-2 px-6 py-3 bg-primary/10 text-slate-900 dark:text-slate-100 rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-primary/20 transition-all border border-primary/30 cursor-pointer">
                            <span className="material-symbols-outlined text-sm">sync</span>
                            Update Cart
                        </button>
                        <Link to="/collection/all" className="flex items-center gap-2 px-6 py-3 bg-transparent text-slate-500 dark:text-slate-400 rounded-lg font-bold text-xs uppercase tracking-widest hover:text-primary transition-all underline decoration-primary/30 underline-offset-4 cursor-pointer">
                            <span className="material-symbols-outlined text-sm">arrow_back</span>
                            Continue Shopping
                        </Link>
                    </div>
                </div>

                {/* Summary Sidebar */}
                <div className="w-full lg:w-96">
                    <div className="bg-background-light dark:bg-slate-900/50 border border-primary/20 rounded-xl p-8 sticky top-8">
                        <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-slate-100 mb-8 border-b border-primary/10 pb-4">Order Summary</h2>
                        <div className="flex flex-col gap-5 mb-8">
                            <div className="flex justify-between items-center">
                                <span className="text-slate-500 dark:text-slate-400 text-sm uppercase tracking-wider">Subtotal</span>
                                <span className="text-slate-900 dark:text-slate-100 font-medium font-sans">${subtotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-slate-500 dark:text-slate-400 text-sm uppercase tracking-wider">Shipping</span>
                                <span className="text-primary text-xs font-bold uppercase tracking-widest italic">Complimentary</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-slate-500 dark:text-slate-400 text-sm uppercase tracking-wider">Estimated Tax</span>
                                <span className="text-slate-900 dark:text-slate-100 font-medium font-sans">${tax.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                            </div>
                        </div>

                        <div className="border-t border-primary/10 pt-6 mb-8">
                            <div className="flex justify-between items-end">
                                <span className="text-slate-900 dark:text-slate-100 font-display font-bold text-xl uppercase tracking-tighter">Total</span>
                                <div className="flex flex-col items-end">
                                    <span className="text-primary text-3xl font-display font-bold leading-none">${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <Link to={cartItems.length === 0 ? '#' : '/checkout'} className={`w-full bg-primary text-slate-900 font-bold py-5 rounded-lg text-sm uppercase tracking-[0.25em] transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-3 group ${cartItems.length === 0 ? 'opacity-50 cursor-not-allowed pointer-events-none' : 'hover:bg-primary/90 cursor-pointer'}`}>
                                Proceed to Checkout
                                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                            </Link>

                            <div className="flex flex-col gap-3 mt-8">
                                <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg border border-primary/10">
                                    <span className="material-symbols-outlined text-primary">verified_user</span>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] uppercase font-bold text-slate-600 dark:text-slate-300">Secure Checkout</span>
                                        <span className="text-[9px] text-slate-400">Encrypted 256-bit SSL transaction</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg border border-primary/10">
                                    <span className="material-symbols-outlined text-primary">local_shipping</span>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] uppercase font-bold text-slate-600 dark:text-slate-300">White Glove Delivery</span>
                                        <span className="text-[9px] text-slate-400">Insured express global shipping</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Promo Code Section */}
                    <div className="mt-6 p-4 border border-primary/5 rounded-lg">
                        <details className="group">
                            <summary className="flex items-center justify-between cursor-pointer list-none text-xs uppercase tracking-widest text-slate-500 hover:text-primary transition-colors">
                                <span>Apply Promo Code</span>
                                <span className="material-symbols-outlined text-sm group-open:rotate-180 transition-transform">expand_more</span>
                            </summary>
                            <div className="flex gap-2 mt-4">
                                <input className="flex-1 bg-primary/5 border border-primary/10 rounded-lg px-4 py-2 text-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none" placeholder="GIFT2024" type="text" />
                                <button className="px-4 py-2 bg-slate-900 dark:bg-primary/20 text-white dark:text-primary rounded-lg text-xs font-bold uppercase tracking-widest cursor-pointer">Apply</button>
                            </div>
                        </details>
                    </div>
                </div>
            </div>
        </main>
    );
}
