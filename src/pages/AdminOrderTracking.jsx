import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { environment } from '../environment';

export default function AdminOrderTracking() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const API_BASE_URL = environment.apiBaseUrl;



    useEffect(() => {
        fetchOrderDetails();
        // eslint-disable-next-line
    }, [id]);

    const fetchOrderDetails = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            // Fetch all orders and find the specific one by ID since there is no single-order API route
            const { data } = await axios.get(`${API_BASE_URL}/order/`, config);
            const foundOrder = data.find(o => o._id === id);

            if (foundOrder) {
                setOrder(foundOrder);
            } else {
                console.error('Order not found in the orders list');
            }
        } catch (err) {
            console.error('Error fetching order details:', err);
            // Handle error, maybe redirect back if order not found
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex-1 flex items-center justify-center min-h-screen bg-background-light dark:bg-background-dark">
                <div className="text-primary font-bold text-xl animate-pulse">Loading Order Details...</div>
            </div>
        );
    }

    if (!order) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center min-h-screen bg-background-light dark:bg-background-dark">
                <div className="text-slate-500 font-bold text-xl mb-4">Order Not Found</div>
                <button onClick={() => navigate('/admin')} className="text-primary hover:underline font-bold">Return to Dashboard</button>
            </div>
        );
    }

    const { shippingAddress, user, items = [], totalAmount = 0, paymentStatus = 'Pending', orderStatus = 'Pending', createdAt = new Date() } = order;

    // Helper functions for UI mapping
    const getStatusColor = (status) => {
        switch (status) {
            case 'Delivered': return 'text-green-500 bg-green-500/10 border-green-500/20';
            case 'Cancelled': return 'text-red-500 bg-red-500/10 border-red-500/20';
            case 'Shipped': return 'text-primary bg-primary/10 border-primary/20';
            default: return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
        }
    };

    const getProgressStatus = (status) => {
        const statuses = ['Pending', 'Processing', 'Shipped', 'Delivered'];
        const currentIndex = statuses.indexOf(status);
        if (status === 'Cancelled') return { width: '0%', current: 'Cancelled' };

        let width = '0%';
        if (currentIndex === 0) width = '15%';
        if (currentIndex === 1) width = '48%';
        if (currentIndex === 2) width = '82%';
        if (currentIndex === 3) width = '100%';

        return { width, current: status, index: currentIndex };
    };

    const progress = getProgressStatus(orderStatus);

    return (
        <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100">
            {/* Top Navigation Bar - Similar to Dashboard but modified for standalone page */}
            <header className="flex items-center justify-between whitespace-nowrap border-b border-primary/20 bg-background-light dark:bg-background-dark px-6 md:px-10 py-3 sticky top-0 z-50">
                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-3 text-primary">
                        <div className="size-8 flex items-center justify-center bg-primary/10 rounded-lg">
                            <span className="material-symbols-outlined text-primary">diamond</span>
                        </div>
                        <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight">Tanishq Admin</h2>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate('/admin')} className="flex items-center justify-center gap-2 rounded-xl px-4 py-2 bg-slate-200/50 dark:bg-white/5 text-primary text-sm font-bold hover:bg-primary/10 transition-colors">
                        <span className="material-symbols-outlined text-sm">arrow_back</span>
                        Back to Orders
                    </button>
                    <div className="h-10 w-10 rounded-full border-2 border-primary/30 overflow-hidden hidden sm:block">
                        <img className="h-full w-full object-cover" data-alt="Admin user profile avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBR3-PCQ8vfsIJLekTHEQFdRvP3R1zjtGPU5-Impzp5Xr-mcUBK-v5kdciEudfV_JarG-bcsLdjzs2yjMn2v5HlgWCrplTAhD7ByHj4LBR7eQs8yRrivmWNqHNkUaZXH3ZV5Hye67mEMatXEOFAZl2iPFhi4CFKa8FJkQGSLHC6jpUN-KUzsMfDZp1MqDvLbvoiIS9FNyc8jG7bvP4TkAZA-o9_e8U6GTK2ORpHUdcRd3snJ-k0PVSOGLmnpbe9IYa2sIUj-LvSxgoL" />
                    </div>
                </div>
            </header>

            <div className="flex flex-1">
                {/* Main Content Area */}
                <main className="flex-1 overflow-y-auto px-6 py-6 md:px-10 max-w-7xl mx-auto w-full">
                    {/* Breadcrumbs */}
                    <nav className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-6">
                        <Link to="/admin" className="hover:text-primary">Dashboard</Link>
                        <span className="material-symbols-outlined text-xs">chevron_right</span>
                        <Link to="/admin" className="hover:text-primary">Orders</Link>
                        <span className="material-symbols-outlined text-xs">chevron_right</span>
                        <span className="text-primary font-medium">#{id.substring(id.length - 6)}</span>
                    </nav>

                    {/* Page Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-3">
                                <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tight">Order #{id.substring(id.length - 6)}</h1>
                                <span className={`px-3 py-1 text-xs font-bold rounded-full border uppercase ${getStatusColor(orderStatus)}`}>
                                    {orderStatus}
                                </span>
                            </div>
                            <p className="text-slate-500 dark:text-slate-400">
                                Customer: <span className="text-slate-900 dark:text-slate-100 font-semibold">{user?.name || 'Guest User'}</span> | Placed on {new Date(createdAt).toLocaleDateString()}
                            </p>
                        </div>
                        <div className="flex gap-3">
                            <button className="flex items-center justify-center gap-2 rounded-xl px-4 py-2 bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-slate-200 text-sm font-bold hover:bg-primary/20 transition-all cursor-pointer">
                                <span className="material-symbols-outlined text-sm">print</span>
                                Print Invoice
                            </button>
                            <button className="flex items-center justify-center gap-2 rounded-xl px-4 py-2 bg-primary text-white text-sm font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all cursor-pointer">
                                <span className="material-symbols-outlined text-sm">local_shipping</span>
                                Track Package
                            </button>
                        </div>
                    </div>

                    {/* Tab Navigation */}
                    <div className="border-b border-primary/10 mb-8 overflow-x-auto">
                        <div className="flex gap-8 min-w-max">
                            <button className="pb-4 text-sm font-bold text-primary border-b-2 border-primary cursor-pointer">Shipment Tracking</button>
                            <button className="pb-4 text-sm font-bold text-slate-500 border-b-2 border-transparent hover:text-primary transition-colors cursor-pointer">Order Details</button>
                            <button className="pb-4 text-sm font-bold text-slate-500 border-b-2 border-transparent hover:text-primary transition-colors cursor-pointer">Transaction History</button>
                            <button className="pb-4 text-sm font-bold text-slate-500 border-b-2 border-transparent hover:text-primary transition-colors cursor-pointer">Customer Support</button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                        {/* Left Column: Shipment Status & Map */}
                        <div className="xl:col-span-2 space-y-8">

                            {/* Progress Tracker */}
                            <div className="bg-white dark:bg-white/5 rounded-2xl p-6 border border-primary/10 shadow-sm">
                                <h3 className="text-lg font-bold mb-8 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary">route</span>
                                    Live Progress
                                </h3>

                                {orderStatus === 'Cancelled' ? (
                                    <div className="p-4 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/30 rounded-xl flex items-center gap-3">
                                        <div className="size-10 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 flex items-center justify-center">
                                            <span className="material-symbols-outlined">cancel</span>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-red-600 dark:text-red-400">Order Cancelled</h4>
                                            <p className="text-sm text-red-500/80">This order and its shipment have been cancelled.</p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="relative flex justify-between items-start px-2">
                                        {/* Track Line */}
                                        <div className="absolute top-5 left-10 right-10 h-1 bg-slate-200 dark:bg-white/10 -z-0 rounded-full">
                                            <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: progress.width }}></div>
                                        </div>

                                        {/* Steps */}
                                        <div className="flex flex-col items-center gap-3 relative z-10 w-24">
                                            <div className={`size-10 rounded-full flex items-center justify-center ring-4 ring-white dark:ring-slate-900 transition-colors ${progress.index >= 0 ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-400'}`}>
                                                <span className="material-symbols-outlined text-sm">receipt_long</span>
                                            </div>
                                            <div className="text-center">
                                                <p className={`text-xs font-bold ${progress.index === 0 ? 'text-primary' : ''}`}>Confirmed</p>
                                                <p className="text-[10px] text-slate-500">{new Date(createdAt).toLocaleDateString()}</p>
                                            </div>
                                        </div>

                                        <div className="flex flex-col items-center gap-3 relative z-10 w-24">
                                            <div className={`size-10 rounded-full flex items-center justify-center ring-4 ring-white dark:ring-slate-900 transition-colors ${progress.index >= 1 ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-400'}`}>
                                                <span className="material-symbols-outlined text-sm">inventory_2</span>
                                            </div>
                                            <div className="text-center">
                                                <p className={`text-xs font-bold ${progress.index === 1 ? 'text-primary' : ''}`}>Processing</p>
                                                {progress.index >= 1 && <p className="text-[10px] text-slate-500">In Progress</p>}
                                            </div>
                                        </div>

                                        <div className="flex flex-col items-center gap-3 relative z-10 w-24">
                                            <div className={`size-10 rounded-full flex items-center justify-center ring-4 ring-white dark:ring-slate-900 transition-colors ${progress.index >= 2 ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-400'}`}>
                                                <span className="material-symbols-outlined text-sm">local_shipping</span>
                                            </div>
                                            <div className="text-center">
                                                <p className={`text-xs font-bold ${progress.index === 2 ? 'text-primary' : ''}`}>Shipped</p>
                                                {progress.index >= 2 && <p className="text-[10px] text-slate-500">In Transit</p>}
                                            </div>
                                        </div>

                                        <div className="flex flex-col items-center gap-3 relative z-10 w-24">
                                            <div className={`size-10 rounded-full flex items-center justify-center ring-4 ring-white dark:ring-slate-900 transition-colors ${progress.index >= 3 ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-400'}`}>
                                                <span className="material-symbols-outlined text-sm">home</span>
                                            </div>
                                            <div className="text-center">
                                                <p className={`text-xs font-bold ${progress.index === 3 ? 'text-primary' : ''}`}>Delivered</p>
                                                {progress.index >= 3 ? <p className="text-[10px] text-slate-500">Completed</p> : <p className="text-[10px] text-slate-400 italic">Pending</p>}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Map/Location View */}
                            <div className="bg-slate-100 dark:bg-white/5 rounded-2xl overflow-hidden border border-primary/10 h-80 relative shadow-sm">
                                <div className="absolute inset-0 bg-slate-300 dark:bg-slate-800">
                                    <img className="w-full h-full object-cover mix-blend-overlay opacity-50 grayscale" data-alt="Satellite map view" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWoSOcOu8yTKDhqjKFde1k4fah1FUsnUbBNxgMZ5n78-wr9k1r6EJpAXO3q8phL1vDV24b8bAh2Tu1qHJunxMpPGUdo3G7KsdO_Xoy7TmsLH5nhmCzPdLnhkfYB74kbux4uIF7U1gMvgAF8jpuGjB2moRSkUE8iQaIlynDMkCnlh1K-_bpUfcf_UfPxvHiN_60TqU5tTnkDCzTNtYTPD3xsdZdk6_ePDzV9TJYi99615VSRE9jeIgeRQmdBX2702w5AVOl1hWbPc2e" />
                                </div>

                                {orderStatus !== 'Cancelled' && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-2xl border border-primary/20 max-w-xs transform hover:scale-105 transition-transform cursor-pointer">
                                            <div className="flex items-start gap-3">
                                                <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                                                    <span className="material-symbols-outlined text-primary">location_on</span>
                                                </div>
                                                <div>
                                                    <p className="text-xs font-bold text-primary uppercase">Current Location</p>
                                                    <p className="text-sm font-semibold">{progress.index >= 3 ? 'Destination Reached' : progress.index >= 2 ? 'In Transit - Local Hub' : 'Processing Facility'}</p>
                                                    <p className="text-xs text-slate-500 mt-1">{progress.index >= 3 ? 'Package Delivered Successfully' : progress.index >= 2 ? 'Departed from Sorting Facility' : 'Preparing for Dispatch'}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Transaction Summary */}
                            <div className="bg-white dark:bg-white/5 rounded-2xl p-6 border border-primary/10 shadow-sm">
                                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary">payments</span>
                                    Payment Details
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="flex flex-col gap-4">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-slate-500">Subtotal</span>
                                            <span className="font-semibold">₹{totalAmount.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-slate-500">Shipping (Insured)</span>
                                            <span className="font-semibold">₹0.00</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-slate-500">Taxes included</span>
                                            <span className="font-semibold text-slate-400">₹0.00</span>
                                        </div>
                                        <div className="border-t border-slate-200 dark:border-white/10 pt-4 flex justify-between">
                                            <span className="font-bold">Total Payout</span>
                                            <span className="font-black text-xl text-primary">₹{totalAmount.toLocaleString()}</span>
                                        </div>
                                    </div>
                                    <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-5 border border-slate-200 dark:border-white/5 flex flex-col justify-center">
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Payment Status</span>
                                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${paymentStatus === 'Completed' ? 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400'}`}>
                                                {paymentStatus}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="px-2 py-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded shadow-sm text-[10px] font-bold">CARD</div>
                                            <span className="text-sm tracking-widest font-mono text-slate-600 dark:text-slate-300">**** **** **** 4242</span>
                                        </div>
                                        <div className="mt-2 flex items-center gap-2">
                                            <div className={`size-2 rounded-full ${paymentStatus === 'Completed' ? 'bg-green-500' : 'bg-amber-500'}`}></div>
                                            <span className={`text-xs font-medium ${paymentStatus === 'Completed' ? 'text-green-600 dark:text-green-400' : 'text-amber-600 dark:text-amber-400'}`}>
                                                {paymentStatus === 'Completed' ? 'Authorization Successful' : 'Awaiting Settlement'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Shipping Info & Order Items */}
                        <div className="space-y-8">

                            {/* Shipping Info Card */}
                            <div className="bg-white dark:bg-white/5 rounded-2xl p-6 border border-primary/10 shadow-sm">
                                <h3 className="text-lg font-bold mb-6">Shipping Information</h3>
                                <div className="space-y-5">
                                    <div>
                                        <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">Carrier</p>
                                        <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                                            <span className="material-symbols-outlined text-slate-400">delivery_dining</span>
                                            <span className="text-sm font-semibold">Premium Secure Logistics</span>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">Tracking Number</p>
                                        <div className="flex items-center justify-between bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/5 px-3 py-2.5 rounded-lg">
                                            <span className="text-sm font-mono tracking-widest font-semibold text-slate-700 dark:text-slate-300">TRK-{id.substring(0, 8).toUpperCase()}</span>
                                            <button className="text-primary hover:scale-110 transition-transform cursor-pointer" title="Copy tracking number">
                                                <span className="material-symbols-outlined text-sm">content_copy</span>
                                            </button>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">Delivery Address</p>
                                        <div className="p-3 bg-slate-50 dark:bg-slate-800/30 rounded-lg border border-slate-200 dark:border-white/5 disabled">
                                            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                                                <span className="block font-semibold mb-1">{user?.name}</span>
                                                {shippingAddress ? (
                                                    <>
                                                        {shippingAddress.street}<br />
                                                        {shippingAddress.city}, {shippingAddress.state} {shippingAddress.zipCode}<br />
                                                        {shippingAddress.country}
                                                    </>
                                                ) : (
                                                    <span className="text-slate-400 italic">No address provided</span>
                                                )}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Order Items */}
                            <div className="bg-white dark:bg-white/5 rounded-2xl p-6 border border-primary/10 shadow-sm flex flex-col max-h-[500px]">
                                <h3 className="text-lg font-bold mb-4 flex-shrink-0">Order Items ({items.length})</h3>
                                <div className="space-y-4 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
                                    {items.map((item, index) => (
                                        <div key={index} className={`flex gap-4 ${index > 0 ? 'border-t border-slate-100 dark:border-white/5 pt-4' : ''}`}>
                                            <div className="size-20 rounded-xl bg-slate-50 dark:bg-slate-800 p-2 overflow-hidden flex-shrink-0 border border-slate-200 dark:border-white/5">
                                                {item.product?.images && item.product.images.length > 0 ? (
                                                    <img className="w-full h-full object-cover rounded-md" src={item.product.images[0]} alt={item.product.name} />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-slate-400">
                                                        <span className="material-symbols-outlined">image</span>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex-1 min-w-0 flex flex-col justify-center">
                                                <p className="text-sm font-bold truncate text-slate-900 dark:text-slate-100">{item.product?.name || 'Unknown Product'}</p>
                                                <p className="text-xs text-slate-500 mt-1 truncate">ID: {item.product?._id ? item.product._id.substring(item.product._id.length - 8) : 'N/A'}</p>
                                                <div className="flex justify-between items-center mt-2">
                                                    <span className="text-xs font-semibold px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded">Qty: {item.quantity}</span>
                                                    <span className="text-sm font-bold text-primary">₹{item.price.toLocaleString()}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Security Badge */}
                            <div className="bg-gradient-to-br from-primary/10 to-transparent p-6 rounded-2xl border border-primary/20 flex flex-col items-center text-center">
                                <div className="size-12 rounded-full bg-primary/20 flex items-center justify-center mb-3 shadow-inner">
                                    <span className="material-symbols-outlined text-primary text-3xl">verified_user</span>
                                </div>
                                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Secure Delivery Guaranteed</p>
                                <p className="text-xs text-slate-500 mt-2 leading-relaxed">This high-value shipment is fully insured and requires an OTP & ID verification at the time of delivery.</p>
                            </div>

                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
