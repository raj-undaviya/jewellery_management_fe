import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { environment } from '../environment';

export default function OrderHistory() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const API_BASE_URL = environment.apiBaseUrl;



    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const { data } = await axios.get(`${API_BASE_URL}/order/`, {
                    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
                });
                setOrders(data);
            } catch (err) {
                console.error("Failed to fetch orders", err);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
        const intervalId = setInterval(fetchOrders, 10000);
        return () => clearInterval(intervalId);
    }, []);

    if (loading) {
        return <div className="text-center py-20 font-bold text-primary">Loading Orders...</div>;
    }

    return (
        <main className="max-w-6xl mx-auto px-6 py-12 min-h-[60vh]">
            <div className="mb-10">
                <nav className="flex items-center gap-2 text-xs uppercase tracking-widest text-slate-400 mb-4">
                    <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                    <span className="material-symbols-outlined text-xs">chevron_right</span>
                    <span className="text-primary font-bold">Order History</span>
                </nav>
                <h1 className="text-4xl font-display font-extrabold text-slate-900 dark:text-slate-100">Your Orders</h1>
            </div>

            {orders.length === 0 ? (
                <div className="text-center p-12 bg-primary/5 rounded-xl border border-primary/10">
                    <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 font-medium">You haven't placed any orders yet.</p>
                    <Link to="/collection/rings" className="bg-primary text-background-dark px-8 py-3 font-bold text-sm uppercase tracking-widest rounded-lg hover:shadow-lg transition-all">
                        Start Shopping
                    </Link>
                </div>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <div key={order._id} className="bg-white dark:bg-background-dark border border-primary/20 rounded-xl overflow-hidden shadow-sm">
                            <div className="bg-primary/5 px-6 py-4 flex flex-col md:flex-row justify-between items-start md:items-center border-b border-primary/10 gap-4">
                                <div className="flex flex-wrap gap-8 text-sm">
                                    <div>
                                        <p className="text-slate-500 uppercase text-[10px] font-bold tracking-widest mb-1">Order Placed</p>
                                        <p className="font-semibold text-slate-800 dark:text-slate-200">{new Date(order.createdAt).toLocaleDateString()}</p>
                                    </div>
                                    <div>
                                        <p className="text-slate-500 uppercase text-[10px] font-bold tracking-widest mb-1">Total Amount</p>
                                        <p className="font-semibold text-slate-800 dark:text-slate-200">${order.totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                                    </div>
                                    <div>
                                        <p className="text-slate-500 uppercase text-[10px] font-bold tracking-widest mb-1">Ship To</p>
                                        <p className="font-semibold text-slate-800 dark:text-slate-200">{order.shippingAddress?.name || 'User'}</p>
                                    </div>
                                </div>
                                <div className="text-right flex items-center md:flex-col gap-2">
                                    <p className="text-slate-400 text-xs font-mono">#{order._id}</p>
                                </div>
                            </div>
                            <div className="p-6 flex flex-col sm:flex-row justify-between items-center bg-white dark:bg-slate-900/50">
                                <div>
                                    <h3 className="text-lg font-bold mb-1">Order Status</h3>
                                    <div className="flex items-center gap-2">
                                        <span className={`w-3 h-3 rounded-full ${order.orderStatus === 'Delivered' ? 'bg-green-500' : order.orderStatus === 'Cancelled' ? 'bg-red-500' : 'bg-amber-500'}`}></span>
                                        <span className="font-medium text-slate-700 dark:text-slate-300">{order.orderStatus}</span>
                                    </div>
                                    {order.orderStatus === 'Pending' && <p className="text-xs text-slate-500 mt-2">Item is being prepared for dispatch.</p>}
                                </div>
                                <div className="mt-6 sm:mt-0 flex gap-4">
                                    <button className="px-6 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-bold shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
}
