import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function AdminOrderManagement({ orders, loading, updateOrderStatus }) {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;
    const [editOrder, setEditOrder] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        subtotal: '',
        delivery_charge: '',
        total_amount: '',
        order_status: 'Pending'
    });
    const [errors, setErrors] = useState({});


    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center p-20 gap-4">
                <div className="size-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                <p className="text-primary font-black uppercase tracking-widest text-xs">Accessing Vault...</p>
            </div>
        );
    }

    const safeOrders = Array.isArray(orders) ? orders : []; const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentOrders = safeOrders.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(safeOrders.length / itemsPerPage);

    const stats = [
        { label: 'Revenue Generated', value: '₹42,85,900', icon: 'payments', progress: 78, color: 'primary' },
        { label: 'Active Acquisitions', value: safeOrders.length, icon: 'shopping_bag', progress: 45, color: 'blue' },
        { label: 'Fulfilled Orders', value: safeOrders.filter(o => o.order_status === 'Delivered').length, icon: 'verified', progress: 92, color: 'emerald' },
        { label: 'Refund Requests', value: '04', icon: 'keyboard_return', progress: 12, color: 'rose' },
    ];

    const handleStatusChange = (id, status) => {
        updateOrderStatus(id, { order_status: status });
    };

    const validate = () => {
        let newErrors = {};

        if (!formData.subtotal) newErrors.subtotal = "Subtotal required";
        if (!formData.total_amount) newErrors.total_amount = "Total required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleAddOrder = async () => {
        if (!validate()) return;

        try {
            await orderAPI.addOrder(formData);
            setShowModal(false);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this order?")) return;

        await orderAPI.deleteOrder(id);
    };


    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 dark:text-white leading-tight tracking-tight">Order Intelligence</h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">Real-time oversight of luxury global transactions.</p>
                </div>
                <div className="flex items-center gap-4">
                    <button className="flex items-center gap-3 px-8 py-4 bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 rounded-[24px] text-[10px] font-black uppercase tracking-[2px] text-slate-600 dark:text-slate-300 hover:shadow-xl transition-all cursor-pointer group">
                        <span className="material-symbols-outlined text-[20px] group-hover:-translate-y-1 transition-transform">analytics</span>
                        Full Report
                    </button>
                    <button className="flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-[24px] text-[10px] font-black uppercase tracking-[2px] shadow-2xl shadow-primary/30 hover:brightness-110 active:scale-95 transition-all cursor-pointer">
                        <span className="material-symbols-outlined text-[20px]">add</span>
                        Manual Entry
                    </button>
                </div>
            </div>

            {/* Premium Stats Grid (Image 4 Style) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="p-8 rounded-[40px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm hover:shadow-2xl hover:shadow-primary/5 transition-all group relative overflow-hidden">
                        <div className={`absolute top-0 right-0 w-24 h-24 bg-${stat.color === 'primary' ? 'primary' : stat.color}-500/5 rounded-bl-[80px] -mr-8 -mt-8`}></div>

                        <div className="flex justify-between items-start mb-6 relative z-10">
                            <div className={`size-12 rounded-[20px] bg-${stat.color === 'primary' ? 'primary' : stat.color}-500/10 flex items-center justify-center text-${stat.color === 'primary' ? 'primary' : stat.color}-500 group-hover:bg-primary group-hover:text-white transition-all`}>
                                <span className="material-symbols-outlined text-2xl">{stat.icon}</span>
                            </div>
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">MTD</span>
                        </div>

                        <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-1">{stat.value}</h3>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">{stat.label}</p>

                        <div className="space-y-2">
                            <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                <span>Target</span>
                                <span className={stat.progress > 70 ? 'text-emerald-500' : 'text-primary'}>{stat.progress}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                                <div
                                    className={`h-full bg-${stat.color === 'primary' ? 'primary' : stat.color}-500 rounded-full transition-all duration-1000`}
                                    style={{ width: `${stat.progress}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Transactions Table Section */}
            <div className="bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 rounded-[48px] shadow-sm overflow-hidden flex flex-col">
                <div className="p-10 border-b border-slate-50 dark:border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h2 className="text-2xl font-black text-slate-900 dark:text-white">Recent Transactions</h2>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Awaiting fulfillment & logistics</p>
                    </div>
                    <div className="flex gap-4 w-full md:w-auto">
                        <div className="relative flex-1 md:w-80">
                            <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                            <input type="text" placeholder="Search by Order ID or Client..." className="w-full pl-14 pr-6 py-4 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-[13px] font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white" />
                        </div>
                        <button className="size-14 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-slate-400 flex items-center justify-center hover:text-primary transition-all shadow-sm">
                            <span className="material-symbols-outlined">tune</span>
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="text-[10px] font-black text-slate-400 uppercase tracking-[3px] border-b border-slate-50 dark:border-white/5 bg-slate-50/30 dark:bg-white/[0.01]">
                                <th className="px-10 py-6">Timestamp</th>
                                <th className="px-10 py-6">Client Profile</th>
                                <th className="px-10 py-6">Address</th>
                                <th className="px-10 py-6">Collection Count</th>
                                <th className="px-10 py-6">Transaction Value</th>
                                <th className="px-10 py-6">Operation State</th>
                                <th className="px-10 py-6 text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 dark:divide-white/5">
                            {currentOrders.map(order => {
                                const addressData = order.Address_id;
                                const userName = order.userId?.username || 'Authorized Client';
                                const email = order.userId?.email || 'Authorized Client';
                                const phonenumber = order.userId?.phonenumber || 'Authorized Client';
                                const initials = userName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
                                const colorIndex = userName.length % 5;
                                const colors = [
                                    'bg-blue-500/10 text-blue-500',
                                    'bg-emerald-500/10 text-emerald-500',
                                    'bg-amber-500/10 text-amber-500',
                                    'bg-purple-500/10 text-purple-500',
                                    'bg-rose-500/10 text-rose-500'
                                ];
                                const statusColors = {
                                    'Delivered': 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
                                    'Shipped': 'text-purple-500 bg-purple-500/10 border-purple-500/20',
                                    'Processing': 'text-blue-500 bg-blue-500/10 border-blue-500/20',
                                    'Pending': 'text-orange-500 bg-orange-500/10 border-orange-500/20',
                                    'Cancelled': 'text-rose-500 bg-rose-500/10 border-rose-500/20'
                                };

                                return (
                                    <tr key={order._id} className="hover:bg-slate-50/50 dark:hover:bg-white/[0.02] transition-colors group">
                                        {/* <td className="px-10 py-7">
                                            <p className="text-[11px] font-black text-slate-900 dark:text-white tracking-[2px] group-hover:text-primary transition-colors">
                                                #LX-{order._id.substring(order._id.length - 6).toUpperCase()}
                                            </p>
                                        </td> */}
                                        <td className="px-10 py-7">
                                            <div className="flex flex-col gap-0.5">
                                                <p className="text-[13px] font-black text-slate-900 dark:text-white">{new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{new Date(order.createdAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</p>
                                            </div>
                                        </td>
                                        <td className="px-10 py-7">
                                            <div className="flex items-center gap-4">

                                                {/* LEFT SIDE → INITIALS */}
                                                <div
                                                    className={`size-10 rounded-full flex items-center justify-center text-[10px] font-black border-2 border-white dark:border-obsidian shadow-sm ${colors[colorIndex]}`}
                                                >
                                                    {initials}
                                                </div>

                                                {/* RIGHT SIDE → DETAILS */}
                                                <div className="flex flex-col">

                                                    {/* Username */}
                                                    <p className="text-[13px] font-black text-slate-900 dark:text-white">
                                                        {userName}
                                                    </p>

                                                    {/* Email */}
                                                    <a
                                                        href={`mailto:${email}`}
                                                        className="text-[12px] text-slate-500 dark:text-slate-400 hover:text-primary"
                                                    >
                                                        {email}
                                                    </a>

                                                    {/* Phone */}
                                                    <a
                                                        href={`tel:${phonenumber}`}
                                                        className="text-[12px] text-slate-500 dark:text-slate-400 hover:text-primary"
                                                    >
                                                        {phonenumber}
                                                    </a>

                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-7">
                                            <p className="text-[11px] text-slate-400 dark:text-slate-500 leading-tight">
                                                {addressData?.address}, {addressData?.city}
                                            </p>
                                            <p className="text-[11px] text-slate-400 dark:text-slate-500">
                                                {addressData?.state} - {addressData?.pincode}
                                            </p>
                                        </td>
                                        <td className="px-10 py-7">
                                            <div className="flex items-center gap-2">
                                                <span className="material-symbols-outlined text-slate-300 text-[18px]">inventory_2</span>
                                                <p className="text-[13px] font-bold text-slate-500 dark:text-slate-400">
                                                    {order.orderItems?.length || 1} Masterpieces
                                                </p>
                                            </div>
                                        </td>
                                        <td className="px-10 py-7">
                                            <div className="flex flex-col gap-0.5">
                                                <p className="text-[15px] font-black text-slate-900 dark:text-white">₹{order.total_amount?.toLocaleString()}</p>
                                                <div className="flex items-center gap-1.5">
                                                    <div className={`size-1.5 rounded-full ${order.isPaid ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{order.isPaid ? 'Settled' : 'Awaiting'}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-7">
                                            <div className="relative min-w-[140px]">
                                                <select
                                                    value={order.order_status}
                                                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                                    className={`w-full text-[10px] font-black uppercase tracking-widest pl-4 pr-10 py-2 rounded-xl border border-transparent outline-none cursor-pointer appearance-none transition-all ${statusColors[order.order_status]}`}
                                                >
                                                    <option value="Pending">Pending</option>
                                                    <option value="Processing">Processing</option>
                                                    <option value="Shipped">Shipped</option>
                                                    <option value="Delivered">Delivered</option>
                                                    <option value="Cancelled">Cancelled</option>
                                                </select>
                                                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-[18px] pointer-events-none opacity-40">unfold_more</span>
                                            </div>
                                        </td>
                                        <td className="px-10 py-7 text-center">
                                            <div className="flex items-center justify-center gap-3">

                                                {/* VIEW BUTTON */}
                                                <Link
                                                    to={`/admin/orders/${order._id}`}
                                                    className="size-10 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-white/5 text-slate-400 hover:bg-primary/10 hover:text-primary transition-all"
                                                >
                                                    <span className="material-symbols-outlined text-[20px]">
                                                        open_in_new
                                                    </span>
                                                </Link>

                                                {/* DELETE BUTTON */}
                                                <button
                                                    onClick={() => handleDelete(order._id)}
                                                    className="size-10 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-white/5 text-slate-400 hover:bg-rose-100 hover:text-rose-500 transition-all"
                                                >
                                                    <span className="material-symbols-outlined text-[20px]">
                                                        delete
                                                    </span>
                                                </button>

                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Refined Pagination Footer */}
                <div className="p-10 bg-slate-50/50 dark:bg-white/[0.01] flex flex-col sm:flex-row items-center justify-between gap-8 border-t border-slate-50 dark:border-white/5">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[2px]">
                        Global Dataset Summary: <span className="text-slate-900 dark:text-white">{safeOrders.length} Records</span> Total
                    </p>
                    <div className="flex items-center gap-3">
                        <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="size-12 rounded-[20px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/10 flex items-center justify-center text-slate-400 hover:text-primary disabled:opacity-30 transition-all cursor-pointer shadow-sm">
                            <span className="material-symbols-outlined">west</span>
                        </button>
                        <div className="flex items-center gap-2 px-3">
                            {[...Array(totalPages)].map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentPage(i + 1)}
                                    className={`size-12 rounded-[20px] text-xs font-black transition-all ${currentPage === i + 1 ? 'bg-primary text-white shadow-xl shadow-primary/30' : 'text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}
                                >
                                    {(i + 1).toString().padStart(2, '0')}
                                </button>
                            ))}
                        </div>
                        <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="size-12 rounded-[20px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/10 flex items-center justify-center text-slate-400 hover:text-primary disabled:opacity-30 transition-all cursor-pointer shadow-sm">
                            <span className="material-symbols-outlined">east</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Widget Area (Optional, as per Image 4) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="p-10 rounded-[48px] bg-gradient-to-br from-primary to-primary/80 text-white relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                    <div className="relative z-10 flex justify-between items-center">
                        <div className="space-y-4">
                            <p className="text-[10px] font-black uppercase tracking-[3px] opacity-80">Logistics Efficiency</p>
                            <h3 className="text-3xl font-black">98.4% On-Time Delivery</h3>
                            <p className="text-sm font-medium opacity-70 max-w-sm">Global shipping average for the current fiscal quarter remains above target performance metrics.</p>
                        </div>
                        <div className="size-24 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined text-[48px]">speed</span>
                        </div>
                    </div>
                </div>

                <div className="p-10 rounded-[48px] bg-slate-900 text-white relative overflow-hidden group border border-white/5">
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 rounded-full -ml-32 -mb-32 blur-3xl"></div>
                    <div className="relative z-10 flex justify-between items-center">
                        <div className="space-y-4">
                            <p className="text-[10px] font-black uppercase tracking-[3px] opacity-60">Revenue Strategy</p>
                            <h3 className="text-3xl font-black">+14.2% YoY Growth</h3>
                            <p className="text-sm font-medium opacity-50 max-w-sm">Luxury acquisition frequency of HNI clients has escalated significantly this month.</p>
                        </div>
                        <div className="size-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:rotate-12 transition-transform">
                            <span className="material-symbols-outlined text-[48px]">trending_up</span>
                        </div>
                    </div>
                </div>
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-xl w-[400px]">
                        <h2 className="text-xl font-bold mb-4">Add Order</h2>

                        <input
                            type="number"
                            placeholder="Subtotal"
                            value={formData.subtotal}
                            onChange={(e) => setFormData({ ...formData, subtotal: e.target.value })}
                            className="w-full border p-2 mb-2"
                        />
                        {errors.subtotal && <p className="text-red-500">{errors.subtotal}</p>}

                        <input
                            type="number"
                            placeholder="Total"
                            value={formData.total_amount}
                            onChange={(e) => setFormData({ ...formData, total_amount: e.target.value })}
                            className="w-full border p-2 mb-2"
                        />

                        <button
                            onClick={handleAddOrder}
                            className="bg-primary text-white px-4 py-2 rounded"
                        >
                            Save
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
