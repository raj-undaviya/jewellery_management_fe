import { Link, useNavigate } from 'react-router-dom';
import { useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';
import { AuthContext } from '../context/AuthContext';

export default function Header() {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');

    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;


    const handleSearch = (e) => {
        if (e.key === 'Enter' && searchTerm.trim()) {
            navigate(`/collection/all?keyword=${encodeURIComponent(searchTerm.trim())}`);
            setSearchTerm('');
        }
    };
    const { cart } = useContext(CartContext);
    const { wishlist } = useContext(WishlistContext);
    const { user, logout } = useContext(AuthContext);
    const cartCount = cart?.items?.reduce((total, item) => total + item.quantity, 0) || 0;
    const wishlistCount = wishlist?.items?.length || 0;

    const [notifications, setNotifications] = useState([]);
    const [showNotifications, setShowNotifications] = useState(false);

    useEffect(() => {
        if (!user || user.role === 'Admin') return;

        let lastStatuses = {};

        const fetchOrdersForNotifications = async () => {
            try {
                const { data } = await axios.get(`${API_BASE_URL}/orders/`, {
                    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
                });

                if (Object.keys(lastStatuses).length > 0) {
                    const newNotifications = [];
                    data.forEach(order => {
                        if (lastStatuses[order._id] && lastStatuses[order._id] !== order.orderStatus) {
                            newNotifications.push(`Order #${order._id.substring(order._id.length - 6)} is now ${order.orderStatus}`);
                        }
                    });

                    if (newNotifications.length > 0) {
                        setNotifications(prev => [...newNotifications, ...prev].slice(0, 5));
                    }
                }

                const currentStatuses = {};
                data.forEach(order => {
                    currentStatuses[order._id] = order.orderStatus;
                });
                lastStatuses = currentStatuses;
            } catch (err) { }
        };

        fetchOrdersForNotifications();
        const interval = setInterval(fetchOrdersForNotifications, 10000);
        return () => clearInterval(interval);
    }, [user]);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background-dark/80 backdrop-blur-md px-6 lg:px-20 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-12">
                    <Link to="/home" className="flex items-center gap-3">
                        <div className="text-primary">
                            <span className="material-symbols-outlined text-3xl">diamond</span>
                        </div>
                        <h1 className="font-serif text-2xl font-bold tracking-widest uppercase text-white">Tanishq</h1>
                    </Link>
                    <nav className="hidden md:flex items-center gap-8">
                        <Link to="/collection/all" className="text-xs font-semibold uppercase tracking-widest text-primary border-b border-primary pb-1">Collections</Link>
                        <Link to="/collection/rings" className="text-xs font-semibold uppercase tracking-widest text-slate-400 hover:text-white transition-colors">Rings</Link>
                        <Link to="/collection/necklaces" className="text-xs font-semibold uppercase tracking-widest text-slate-400 hover:text-white transition-colors">Necklaces</Link>
                        <Link to="/collection/earrings" className="text-xs font-semibold uppercase tracking-widest text-slate-400 hover:text-white transition-colors">Earrings</Link>
                    </nav>
                </div>
                <div className="flex items-center gap-5">
                    <div className="hidden sm:flex items-center bg-white/5 border border-white/10 rounded-full px-4 py-1.5">
                        <span className="material-symbols-outlined text-slate-400 text-xl">search</span>
                        <input
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onKeyDown={handleSearch}
                            className="bg-transparent border-none focus:ring-0 text-sm text-white placeholder-slate-500 w-40 outline-none"
                            placeholder="Search treasures..."
                            type="text"
                        />
                    </div>
                    <Link to="/wishlist" className="text-slate-400 hover:text-white transition-colors relative block cursor-pointer">
                        <span className="material-symbols-outlined">favorite</span>
                        {wishlistCount > 0 && <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-background-dark font-bold">{wishlistCount}</span>}
                    </Link>
                    <Link to="/cart" className="text-slate-400 hover:text-white transition-colors relative block cursor-pointer">
                        <span className="material-symbols-outlined">shopping_bag</span>
                        {cartCount > 0 && <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-background-dark font-bold">{cartCount}</span>}
                    </Link>

                    {user && user.role !== 'Admin' && (
                        <div className="relative">
                            <button onClick={() => { setShowNotifications(!showNotifications); setNotifications([]); }} className="text-slate-400 hover:text-white transition-colors block cursor-pointer">
                                <span className="material-symbols-outlined">notifications</span>
                                {notifications.length > 0 && <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-background-dark font-bold">{notifications.length}</span>}
                            </button>
                            {showNotifications && (
                                <div className="absolute right-0 top-full mt-2 w-64 bg-background-dark rounded-lg shadow-xl border border-white/10 overflow-hidden z-50">
                                    <div className="px-4 py-3 border-b border-white/10 font-bold text-sm text-white">Notifications</div>
                                    <div className="max-h-64 overflow-y-auto">
                                        {notifications.length === 0 ? (
                                            <div className="p-4 text-xs text-slate-500 text-center">No new notifications</div>
                                        ) : (
                                            notifications.map((notif, idx) => (
                                                <div key={idx} className="px-4 py-3 border-b border-white/5 text-sm hover:bg-white/5 text-slate-300 transition-colors">{notif}</div>
                                            ))
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {user ? (
                        <div className="group relative flex items-center">
                            <button className="text-slate-400 hover:text-white transition-colors block cursor-pointer">
                                <span className="material-symbols-outlined">account_circle</span>
                            </button>
                            <div className="absolute right-0 top-full mt-2 w-48 bg-background-dark rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all flex flex-col overflow-hidden border border-white/10">
                                <div className="px-4 py-3 border-b border-white/10">
                                    <p className="text-sm font-bold truncate text-white">{user.username}</p>
                                    <p className="text-xs text-slate-400 truncate">{user.email}</p>
                                </div>
                                {user.role === 'Admin' ? (
                                    <Link to="/admin" className="px-4 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-primary transition-colors flex items-center gap-2">
                                        <span className="material-symbols-outlined text-sm">dashboard_customize</span> Admin Panel
                                    </Link>
                                ) : (
                                    <Link to="/profile" className="px-4 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-primary transition-colors flex items-center gap-2">
                                        <span className="material-symbols-outlined text-sm">person</span> Profile
                                    </Link>
                                )}
                                <Link to="/orders/history" className="px-4 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-primary transition-colors flex items-center gap-2">
                                    <span className="material-symbols-outlined text-sm">receipt_long</span> Orders
                                </Link>
                                <button onClick={logout} className="px-4 py-2 text-sm text-left text-red-400 hover:bg-red-400/10 transition-colors border-t border-white/10 cursor-pointer flex items-center gap-2">
                                    <span className="material-symbols-outlined text-sm">logout</span> Logout
                                </button>
                            </div>
                        </div>
                    ) : (
                        <Link to="/login" className="text-slate-400 hover:text-white transition-colors block">
                            <span className="material-symbols-outlined">person</span>
                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
}
