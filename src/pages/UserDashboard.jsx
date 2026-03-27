import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { orderAPI, addressAPI } from '../services/api';

export default function UserDashboard() {
    const { user, logout } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const storedUser = user || JSON.parse(localStorage.getItem('user'));
    const [addresses, setAddresses] = useState([]);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const { data } = await orderAPI.getAllOrders();

                const userId = storedUser?._id;

                const userOrders = data.filter(order =>
                    order.userId === userId ||
                    order.user?._id === userId
                );

                setOrders(userOrders.slice(0, 3));
            } catch (err) {
                console.error("Failed to fetch orders", err);
            } finally {
                setLoading(false);
            }
        };

        if (storedUser?._id) fetchOrders();
    }, [storedUser]);

    // ✅ ADDRESSES
    useEffect(() => {
        const fetchAddresses = async () => {
            try {
                const { data } = await addressAPI.getAllAddresses();

                const userId = storedUser?._id;

                const userAddresses = data.filter(addr =>
                    addr.userId === userId ||
                    addr.user?._id === userId
                );

                setAddresses(userAddresses);
            } catch (err) {
                console.error("Failed to fetch addresses", err);
            }
        };

        if (storedUser?._id) fetchAddresses();
    }, [storedUser]);

    // Helper to format date
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    };

    return (
        <main className="bg-[#1c1614] min-h-screen font-sans pb-20 pt-10">
            <div className="max-w-[1200px] mx-auto w-full px-4 lg:px-8">

                {/* Profile Header Card */}
                <div className="bg-[#2a211c] border border-[#362b25] rounded-2xl p-8 mb-8 flex flex-col md:flex-row items-center md:items-start gap-6 relative shadow-lg">
                    {/* Avatar */}
                    <div className="relative shrink-0">
                        <div className="w-32 h-32 rounded-full border-4 border-[#1c1614] overflow-hidden bg-[#e0ceb1]">
                            {/* Placeholder matching the image */}
                            <img
                                src={`https://ui-avatars.com/api/?name=${storedUser?.first_name}+${storedUser?.last_name}&background=e0ceb1&color=5c411c`}
                            />
                        </div>
                        <div className="absolute bottom-2 right-2 w-5 h-5 bg-[#10b981] border-2 border-[#1c1614] rounded-full"></div>
                    </div>

                    {/* Info */}
                    <div className="flex-1 text-center md:text-left pt-2">
                        <h1>
                            Welcome back, {storedUser?.first_name} {storedUser?.last_name}
                        </h1>
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                            <span className="bg-[#f97316]/10 text-[#ea580c] text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded text-opacity-90">Premium Gold Member</span>
                            <span className="flex items-center gap-1.5 text-[#a39a96] text-[13px] font-medium">
                                <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                                Member since Oct 2023
                            </span>
                        </div>
                    </div>

                    {/* Action */}
                    <button className="md:absolute md:top-8 md:right-8 bg-[#ea580c] hover:bg-[#d44400] text-white text-[13px] font-bold px-6 py-2.5 rounded-lg transition-colors shadow-md cursor-pointer">
                        Edit Profile
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left Column */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Recent Order History */}
                        <div className="space-y-4">
                            <div className="flex items-center justify-between px-2">
                                <h2 className="text-[20px] font-bold text-white flex items-center gap-2">
                                    <span className="material-symbols-outlined text-[#ea580c]">history</span>
                                    Recent Order History
                                </h2>
                                <a href="/orders/history" className="text-[#ea580c] text-[13px] font-bold hover:underline cursor-pointer">View All</a>
                            </div>

                            <div className="bg-[#2a211c] border border-[#362b25] rounded-xl overflow-hidden shadow-lg">
                                {/* Table Header */}
                                <div className="grid grid-cols-12 px-6 py-4 border-b border-[#362b25]/50 text-[13px] font-bold text-[#ea580c]">
                                    <div className="col-span-3">Order ID</div>
                                    <div className="col-span-5">Product</div>
                                    <div className="col-span-2 text-center">Status</div>
                                    <div className="col-span-2 text-right">Total</div>
                                </div>

                                {/* Table Body */}
                                {loading ? (
                                    <div className="px-6 py-10 text-center text-[#a39a96] text-sm">Loading orders...</div>
                                ) : orders.length === 0 ? (
                                    <div className="px-6 py-10 text-center text-[#a39a96] text-sm">No recent orders found.</div>
                                ) : (
                                    orders.map((order) => (
                                        <div key={order._id} className="grid grid-cols-12 px-6 py-5 border-b border-[#362b25]/50 last:border-0 items-center hover:bg-[#302620] transition-colors">
                                            <div className="col-span-3 text-[#c8c2bc] text-[13px] font-medium truncate pr-2">#{order._id.slice(-6).toUpperCase()}</div>
                                            <div className="col-span-5 flex flex-col justify-center pr-2">
                                                <span className="text-white text-[14px] font-bold truncate">{order.orderItems?.[0]?.productId?.name || 'Antique Kundan Set'}</span>
                                                <span className="text-[#a39a96] text-[11px] mt-0.5">{formatDate(order.createdAt)}</span>
                                            </div>
                                            <div className="col-span-2 flex justify-center">
                                                <span className={`text-[11px] font-bold px-3 py-1 rounded-full ${order.orderStatus === 'Delivered' ? 'bg-[#10b981]/10 text-[#10b981]' : order.orderStatus === 'Pending' || order.orderStatus === 'Processing' ? 'bg-[#3b82f6]/10 text-[#3b82f6]' : 'bg-[#fcd34d]/10 text-[#fcd34d]'}`}>
                                                    {order.orderStatus}
                                                </span>
                                            </div>
                                            <div className="col-span-2 text-right text-white font-bold text-[14px]">
                                                ₹{order.totalAmount.toLocaleString('en-IN')}
                                            </div>
                                        </div>
                                    ))
                                )}

                                {/* Fallback UI exactly like Image if no real orders have clear names */}
                                {!loading && orders.length > 0 && orders[0].orderItems?.length === 0 && (
                                    <>
                                        <div className="grid grid-cols-12 px-6 py-5 border-b border-[#362b25]/50 items-center">
                                            <div className="col-span-3 text-[#c8c2bc] text-[13px] font-medium">#RI-9021</div>
                                            <div className="col-span-5 flex flex-col justify-center">
                                                <span className="text-white text-[14px] font-bold">Antique Kundan Set</span>
                                                <span className="text-[#a39a96] text-[11px] mt-0.5">12 May 2024</span>
                                            </div>
                                            <div className="col-span-2 flex justify-center">
                                                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#10b981]/10 text-[#10b981]">Delivered</span>
                                            </div>
                                            <div className="col-span-2 text-right text-white font-bold text-[14px]">₹4,500</div>
                                        </div>
                                        <div className="grid grid-cols-12 px-6 py-5 items-center">
                                            <div className="col-span-3 text-[#c8c2bc] text-[13px] font-medium">#RI-8845</div>
                                            <div className="col-span-5 flex flex-col justify-center">
                                                <span className="text-white text-[14px] font-bold">Gold Plated Bangles</span>
                                                <span className="text-[#a39a96] text-[11px] mt-0.5">28 Apr 2024</span>
                                            </div>
                                            <div className="col-span-2 flex justify-center">
                                                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#3b82f6]/10 text-[#3b82f6]">Processing</span>
                                            </div>
                                            <div className="col-span-2 text-right text-white font-bold text-[14px]">₹2,200</div>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Saved Addresses */}
                        <div className="space-y-4 pt-2">
                            <div className="flex items-center justify-between px-2">
                                <h2 className="text-[20px] font-bold text-white flex items-center gap-2">
                                    <span className="material-symbols-outlined text-[#ea580c]">location_on</span>
                                    Saved Addresses
                                </h2>
                                <button className="text-[#ea580c] text-[13px] font-bold hover:underline flex items-center gap-1 cursor-pointer">
                                    + Add New
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/* Default Address */}
                                {/* <div className="bg-[#2a211c] border-2 border-[#ea580c] rounded-xl p-6 relative shadow-lg">
                                    <span className="absolute top-5 right-5 material-symbols-outlined text-[#ea580c]">check_circle</span>
                                    <div className="flex items-center gap-3 mb-3">
                                        <h3 className="text-white font-bold text-[16px]">Home</h3>
                                        <span className="bg-[#ea580c] text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">Default</span>
                                    </div>
                                    <p className="text-[#a39a96] text-[13px] leading-relaxed mb-6 w-5/6">
                                        402, Radiant Heights, Diamond Road, Surat, Gujarat - 395003
                                    </p>
                                    <div className="flex items-center gap-4">
                                        <button className="text-[#8b92c4] text-[12px] font-bold hover:text-white transition-colors cursor-pointer">Edit</button>
                                        <button className="text-[#8b92c4] text-[12px] font-bold hover:text-white transition-colors cursor-pointer">Delete</button>
                                    </div>
                                </div>
                                <div className="bg-[#2a211c] border border-[#362b25] rounded-xl p-6 shadow-md hover:border-[#362b25]/80 transition-colors">
                                    <div className="flex items-center gap-3 mb-3">
                                        <h3 className="text-white font-bold text-[16px]">Office</h3>
                                    </div>
                                    <p className="text-[#a39a96] text-[13px] leading-relaxed mb-6 w-5/6">
                                        Radhe Imitations HQ, Sector 4, Gandhinagar, Gujarat - 382010
                                    </p>
                                    <div className="flex items-center gap-4">
                                        <button className="text-[#8b92c4] text-[12px] font-bold hover:text-white transition-colors cursor-pointer">Edit</button>
                                        <button className="text-[#8b92c4] text-[12px] font-bold hover:text-white transition-colors cursor-pointer">Delete</button>
                                    </div>
                                </div> */}
                                {addresses.length === 0 ? (
                                    <p className="text-gray-400">No addresses found</p>
                                ) : (
                                    addresses.map((addr) => (
                                        <div key={addr._id} className="bg-[#2a211c] border rounded-xl p-6">
                                            <h3 className="text-white font-bold">{addr.type || 'Address'}</h3>

                                            <p className="text-[#a39a96] text-sm">
                                                {addr.addressLine1}, {addr.city}, {addr.state} - {addr.pincode}
                                            </p>

                                            <div className="flex gap-4 mt-3">
                                                <button>Edit</button>
                                                <button>Delete</button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-8">

                        {/* Payment Methods */}
                        <div className="space-y-4">
                            <div className="px-2">
                                <h2 className="text-[20px] font-bold text-white flex items-center gap-2">
                                    <span className="material-symbols-outlined text-[#ea580c]">payments</span>
                                    Payment Methods
                                </h2>
                            </div>

                            <div className="space-y-3">
                                <div className="bg-[#2a211c] border border-[#362b25] rounded-xl p-4 flex items-center justify-between shadow-md">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-10 bg-[#362b25] rounded-lg flex items-center justify-center">
                                            <span className="material-symbols-outlined text-white">credit_card</span>
                                        </div>
                                        <div>
                                            <h4 className="text-white text-[14px] font-bold">HDFC Visa Card</h4>
                                            <p className="text-[#a39a96] text-[11px] font-mono mt-0.5">**** **** 4290</p>
                                        </div>
                                    </div>
                                    <button className="text-[#a39a96] hover:text-white cursor-pointer"><span className="material-symbols-outlined text-[20px]">more_vert</span></button>
                                </div>

                                <div className="bg-[#2a211c] border border-[#362b25] rounded-xl p-4 flex items-center justify-between shadow-md">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-10 bg-[#362b25] rounded-lg flex items-center justify-center">
                                            <span className="material-symbols-outlined text-white">account_balance_wallet</span>
                                        </div>
                                        <div>
                                            <h4 className="text-white text-[14px] font-bold">UPI - GPay</h4>
                                            <p className="text-[#8b92c4] text-[11px] mt-0.5">priyasharma@okaxis</p>
                                        </div>
                                    </div>
                                    <button className="text-[#a39a96] hover:text-white cursor-pointer"><span className="material-symbols-outlined text-[20px]">more_vert</span></button>
                                </div>

                                <button className="w-full bg-transparent border border-dashed border-[#ea580c]/40 rounded-xl py-4 flex items-center justify-center gap-2 text-[#8b92c4] hover:text-white hover:border-[#ea580c]/70 hover:bg-[#2a211c]/50 transition-all text-[13px] font-bold cursor-pointer">
                                    <span className="material-symbols-outlined text-[18px]">add</span> Add New Method
                                </button>
                            </div>
                        </div>

                        {/* Quick Settings */}
                        <div className="space-y-4 pt-4">
                            <div className="px-2">
                                <h2 className="text-[20px] font-bold text-white flex items-center gap-2">
                                    <span className="material-symbols-outlined text-[#ea580c]">settings</span>
                                    Quick Settings
                                </h2>
                            </div>

                            <div className="bg-[#2a211c] border border-[#362b25] rounded-xl overflow-hidden shadow-md">
                                <button onClick={logout} className="w-full px-5 py-4 flex items-center gap-3 text-red-500 hover:bg-[#362b25]/50 transition-colors text-[14px] font-bold cursor-pointer">
                                    <span className="material-symbols-outlined text-[20px]">logout</span>
                                    Sign Out
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </main>
    );
}
