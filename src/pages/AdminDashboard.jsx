import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function AdminDashboard() {
    const { user, loading: authLoading } = useContext(AuthContext);
    const navigate = useNavigate();

    const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'orders', 'products', 'categories'

    // Data states
    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    // Modal states
    const [showProductModal, setShowProductModal] = useState(false);
    const [editProductId, setEditProductId] = useState(null);
    const [productForm, setProductForm] = useState({ name: '', categoryId: '', price: '', weight: '', metalType: '', purity: '', description: '', stock: '', imageUrl: '' });

    const [showCategoryModal, setShowCategoryModal] = useState(false);
    const [editCategoryId, setEditCategoryId] = useState(null);
    const [categoryForm, setCategoryForm] = useState({ name: '', description: '' });

    useEffect(() => {
        if (authLoading) return;
        if (!user || user.role !== 'admin') {
            navigate('/');
            return;
        }

        fetchData(activeTab);
    }, [user, navigate, activeTab, authLoading]);

    const fetchData = async (tab) => {
        setLoading(true);
        try {
            const config = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };

            if (tab === 'orders') {
                const { data } = await axios.get('/api/orders', config);
                setOrders(data);
            } else if (tab === 'products') {
                const [productsRes, categoriesRes] = await Promise.all([
                    axios.get('/api/products'),
                    axios.get('/api/categories')
                ]);
                setProducts(productsRes.data);
                setCategories(categoriesRes.data);
            } else if (tab === 'categories') {
                const { data } = await axios.get('/api/categories');
                setCategories(data);
            }
        } catch (error) {
            console.error(`Failed to fetch ${tab} data:`, error);
        } finally {
            setLoading(false);
        }
    };

    const updateOrderStatus = async (orderId, newStatus) => {
        try {
            const config = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };
            await axios.put(`/api/orders/${orderId}/status`, { orderStatus: newStatus }, config);
            // Refresh orders
            fetchData('orders');
        } catch (error) {
            console.error('Failed to update order status:', error);
            alert('Error updating order status: ' + (error.response?.data?.message || error.message));
        }
    };

    const deleteProduct = async (productId) => {
        if (!window.confirm('Are you sure you want to delete this product?')) return;
        try {
            const config = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };
            await axios.delete(`/api/products/${productId}`, config);
            fetchData('products');
        } catch (error) {
            console.error('Failed to delete product:', error);
            alert('Error deleting product');
        }
    };

    const handleProductSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };
            const payload = { ...productForm, images: productForm.imageUrl ? [productForm.imageUrl] : [] };

            if (editProductId) {
                await axios.put(`/api/products/${editProductId}`, payload, config);
            } else {
                await axios.post('/api/products', payload, config);
            }
            setShowProductModal(false);
            setEditProductId(null);
            fetchData('products');
        } catch (error) {
            console.error('Failed to save product:', error);
            alert('Error saving product');
        }
    };

    const openEditProduct = (product) => {
        setProductForm({
            name: product.name,
            categoryId: product.categoryId?._id || product.categoryId,
            price: product.price,
            weight: product.weight,
            metalType: product.metalType,
            purity: product.purity,
            description: product.description || '',
            stock: product.stock,
            imageUrl: product.images?.[0] || ''
        });
        setEditProductId(product._id);
        setShowProductModal(true);
    };

    const handleCategorySubmit = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };
            if (editCategoryId) {
                await axios.put(`/api/categories/${editCategoryId}`, categoryForm, config);
            } else {
                await axios.post('/api/categories', categoryForm, config);
            }
            setShowCategoryModal(false);
            setEditCategoryId(null);
            fetchData('categories');
        } catch (error) {
            console.error('Failed to save category:', error);
            alert('Error saving category');
        }
    };

    const deleteCategory = async (categoryId) => {
        if (!window.confirm('Are you sure you want to delete this category?')) return;
        try {
            const config = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };
            await axios.delete(`/api/categories/${categoryId}`, config);
            fetchData('categories');
        } catch (error) {
            console.error('Failed to delete category:', error);
            alert('Error deleting category');
        }
    };

    const openEditCategory = (category) => {
        setCategoryForm({ name: category.name, description: category.description || '' });
        setEditCategoryId(category._id);
        setShowCategoryModal(true);
    };

    if (authLoading) return <div className="min-h-screen flex items-center justify-center text-primary font-bold bg-background-light dark:bg-background-dark">Verifying Access...</div>;
    if (!user || user.role !== 'admin') return null;

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 selection:bg-primary/30 min-h-screen">
            <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
                <div className="layout-container flex h-full grow flex-col">
                    <header className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 bg-white/50 dark:bg-obsidian/50 backdrop-blur-md px-6 py-3 sticky top-0 z-50">
                        <div className="flex items-center gap-8">
                            <div className="flex items-center gap-3 text-primary">
                                <Link to="/" className="size-8 flex items-center justify-center bg-primary rounded-lg text-white">
                                    <span className="material-symbols-outlined">diamond</span>
                                </Link>
                                <h2 className="text-slate-900 dark:text-white text-xl font-bold leading-tight tracking-tight">
                                    Tanishq <span className="text-primary">Admin</span>
                                </h2>
                            </div>
                            <label className="hidden md:flex flex-col min-w-72 h-10">
                                <div className="flex w-full flex-1 items-stretch rounded-xl h-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                                    <div className="text-slate-500 dark:text-slate-400 flex items-center justify-center pl-4">
                                        <span className="material-symbols-outlined">search</span>
                                    </div>
                                    <input className="form-input flex w-full border-none bg-transparent focus:ring-0 h-full placeholder:text-slate-500 dark:placeholder:text-slate-400 px-4 text-sm outline-none w-full" placeholder="Search transactions, clients..." type="text" />
                                </div>
                            </label>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex gap-2">
                                <button className="flex items-center justify-center rounded-xl h-10 w-10 bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:bg-primary/10 transition-colors cursor-pointer">
                                    <span className="material-symbols-outlined">notifications</span>
                                </button>
                                <button className="flex items-center justify-center rounded-xl h-10 w-10 bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:bg-primary/10 transition-colors cursor-pointer">
                                    <span className="material-symbols-outlined">settings</span>
                                </button>
                            </div>
                            <div className="h-10 w-10 rounded-full border-2 border-primary/50 p-0.5 overflow-hidden">
                                <img className="h-full w-full object-cover rounded-full" alt="Admin profile portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAysBC8a8RA1JBwCz5k0BcCRBSBQiqTHPzutqnQPsLMzlH6MMA1yTdrCJ2bOdcchVOQHvjmrpBb0ld52DPgy41ESBIV9y3Hem4sHzuhbTEzxtaxSHaypIh0dudTon0EQePVlQMlIXmnkGDhFedUay-mRfPPYVgBgWeQUDy9L6DaDo3iNSW4M8n9QtaM1cD_yLRdymAX7PqQvlyjoJboy56hxDJ9rv-TbELd8Kj5h7Wyrwx56O8tgaQd_vV5PwFeIepfuQAfCzHd-Aeb" />
                            </div>
                        </div>
                    </header>

                    <div className="flex flex-1 flex-col lg:flex-row">
                        <aside className="w-full xl:w-64 flex-col bg-white dark:bg-obsidian border-r border-slate-200 dark:border-white/5 p-4 hidden lg:flex">
                            <nav className="flex flex-col gap-1">
                                <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest px-3 mb-2">Main Menu</div>
                                <button onClick={() => setActiveTab('dashboard')} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer ${activeTab === 'dashboard' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5'}`}>
                                    <span className="material-symbols-outlined text-[20px]">dashboard</span>
                                    <span className="text-sm font-semibold">Dashboard</span>
                                </button>
                                <button onClick={() => setActiveTab('orders')} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer ${activeTab === 'orders' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5'}`}>
                                    <span className="material-symbols-outlined text-[20px]">payments</span>
                                    <span className="text-sm font-semibold">Sales & Orders</span>
                                </button>
                                <button onClick={() => setActiveTab('products')} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer ${activeTab === 'products' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5'}`}>
                                    <span className="material-symbols-outlined text-[20px]">inventory</span>
                                    <span className="text-sm font-semibold">Inventory</span>
                                </button>
                                <button onClick={() => setActiveTab('categories')} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer ${activeTab === 'categories' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5'}`}>
                                    <span className="material-symbols-outlined text-[20px]">category</span>
                                    <span className="text-sm font-semibold">Categories</span>
                                </button>
                            </nav>
                            <div className="mt-auto p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-transparent border border-primary/10">
                                <p className="text-xs font-bold text-primary uppercase">Pro Insight</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">Gold prices are trending upwards. Consider luxury stock replenishment.</p>
                            </div>
                        </aside>

                        {/* Mobile Navigation Tabs */}
                        <div className="lg:hidden flex p-4 overflow-x-auto gap-2 border-b border-white/5">
                            <button onClick={() => setActiveTab('dashboard')} className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap cursor-pointer ${activeTab === 'dashboard' ? 'bg-primary text-white' : 'bg-white/5 text-slate-400'}`}>Dashboard</button>
                            <button onClick={() => setActiveTab('orders')} className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap cursor-pointer ${activeTab === 'orders' ? 'bg-primary text-white' : 'bg-white/5 text-slate-400'}`}>Orders</button>
                            <button onClick={() => setActiveTab('products')} className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap cursor-pointer ${activeTab === 'products' ? 'bg-primary text-white' : 'bg-white/5 text-slate-400'}`}>Inventory</button>
                            <button onClick={() => setActiveTab('categories')} className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap cursor-pointer ${activeTab === 'categories' ? 'bg-primary text-white' : 'bg-white/5 text-slate-400'}`}>Categories</button>
                        </div>

                        <main className="flex-1 overflow-y-auto p-6 lg:p-10">

                            {/* DASHBOARD TAB (Static HTML Layout) */}
                            {activeTab === 'dashboard' && (
                                <>
                                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-10">
                                        <div>
                                            <h1 className="text-3xl font-black text-slate-900 dark:text-white leading-tight">Elite Performance Overview</h1>
                                            <p className="text-slate-500 dark:text-slate-400 font-medium">Monitoring Tanishq's premium market activity for Oct 2023.</p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300">
                                                <span className="material-symbols-outlined text-lg">calendar_today</span>
                                                Last 30 Days
                                            </button>
                                            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-primary/30">
                                                <span className="material-symbols-outlined text-lg">download</span>
                                                Export Report
                                            </button>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                                        <div className="p-6 rounded-2xl bg-white dark:bg-obsidian border border-slate-200 dark:border-white/5 shadow-sm">
                                            <div className="flex justify-between items-start mb-4">
                                                <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                                                    <span className="material-symbols-outlined">trending_up</span>
                                                </div>
                                                <span className="text-xs font-bold text-emerald-500">+18.2%</span>
                                            </div>
                                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Revenue</p>
                                            <h3 className="text-2xl font-bold dark:text-white">₹142.8 Cr</h3>
                                        </div>
                                        <div className="p-6 rounded-2xl bg-white dark:bg-obsidian border border-slate-200 dark:border-white/5 shadow-sm">
                                            <div className="flex justify-between items-start mb-4">
                                                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                                    <span className="material-symbols-outlined">loyalty</span>
                                                </div>
                                                <span className="text-xs font-bold text-emerald-500">+5.4%</span>
                                            </div>
                                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">High-Value Segment</p>
                                            <h3 className="text-2xl font-bold dark:text-white">₹4.2L <span className="text-sm font-normal text-slate-400">avg</span></h3>
                                        </div>
                                        <div className="p-6 rounded-2xl bg-white dark:bg-obsidian border border-slate-200 dark:border-white/5 shadow-sm">
                                            <div className="flex justify-between items-start mb-4">
                                                <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400">
                                                    <span className="material-symbols-outlined">schedule</span>
                                                </div>
                                                <span className="text-xs font-bold text-slate-400">Stable</span>
                                            </div>
                                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Active Bookings</p>
                                            <h3 className="text-2xl font-bold dark:text-white">1,842</h3>
                                        </div>
                                        <div className="p-6 rounded-2xl bg-white dark:bg-obsidian border border-slate-200 dark:border-white/5 shadow-sm">
                                            <div className="flex justify-between items-start mb-4">
                                                <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400">
                                                    <span className="material-symbols-outlined">inventory_2</span>
                                                </div>
                                                <span className="text-xs font-bold text-red-500">-2.1%</span>
                                            </div>
                                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Gold Inventory</p>
                                            <h3 className="text-2xl font-bold dark:text-white">418.5 kg</h3>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-10">
                                        <div className="xl:col-span-2 p-6 rounded-2xl bg-white dark:bg-obsidian border border-slate-200 dark:border-white/5 shadow-sm">
                                            <div className="flex items-center justify-between mb-8">
                                                <h4 className="text-lg font-bold text-slate-900 dark:text-white">Revenue Dynamics: Diamond vs Gold</h4>
                                                <div className="flex gap-4">
                                                    <div className="flex items-center gap-2">
                                                        <span className="size-2 rounded-full bg-primary"></span>
                                                        <span className="text-xs font-medium text-slate-500">Diamond</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="size-2 rounded-full bg-slate-300 dark:bg-white/20"></span>
                                                        <span className="text-xs font-medium text-slate-500">Gold</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="h-64 relative">
                                                <svg className="w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 500 150" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 120 C 50 110, 80 40, 120 50 S 180 130, 250 80 S 350 20, 420 40 S 500 10, 500 10 L 500 150 L 0 150 Z" fill="url(#grad-primary)"></path>
                                                    <path d="M0 120 C 50 110, 80 40, 120 50 S 180 130, 250 80 S 350 20, 420 40 S 500 10, 500 10" stroke="#ec5b13" strokeLinecap="round" strokeWidth="4"></path>
                                                    <path d="M0 140 C 60 130, 120 140, 200 100 S 300 120, 400 90 S 500 110, 500 110" opacity="0.4" stroke="#94a3b8" strokeDasharray="8 4" strokeLinecap="round" strokeWidth="2"></path>
                                                    <defs>
                                                        <linearGradient id="grad-primary" x1="0" x2="0" y1="0" y2="1">
                                                            <stop offset="0%" stopColor="#ec5b13" stopOpacity="0.2"></stop>
                                                            <stop offset="100%" stopColor="#ec5b13" stopOpacity="0"></stop>
                                                        </linearGradient>
                                                    </defs>
                                                </svg>
                                                <div className="flex justify-between mt-4 px-2">
                                                    <span className="text-xs font-bold text-slate-400">Week 1</span>
                                                    <span className="text-xs font-bold text-slate-400">Week 2</span>
                                                    <span className="text-xs font-bold text-slate-400">Week 3</span>
                                                    <span className="text-xs font-bold text-slate-400">Week 4</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="p-6 rounded-2xl bg-white dark:bg-obsidian border border-slate-200 dark:border-white/5 shadow-sm">
                                            <h4 className="text-lg font-bold mb-6 text-slate-900 dark:text-white">High-Value Segments</h4>
                                            <div className="space-y-6">
                                                <div>
                                                    <div className="flex items-center justify-between mb-2">
                                                        <div className="flex items-center gap-3">
                                                            <div className="size-10 rounded-full bg-amber-100 dark:bg-amber-500/10 flex items-center justify-center text-amber-600 dark:text-amber-400">
                                                                <span className="material-symbols-outlined">stars</span>
                                                            </div>
                                                            <div>
                                                                <p className="text-sm font-bold text-slate-900 dark:text-white">Zoya Collection</p>
                                                                <p className="text-xs text-slate-500">Elite Luxury Clients</p>
                                                            </div>
                                                        </div>
                                                        <p className="text-sm font-black text-slate-900 dark:text-white">42%</p>
                                                    </div>
                                                    <div className="w-full h-1.5 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                                                        <div className="h-full bg-primary rounded-full" style={{ width: '42%' }}></div>
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="flex items-center justify-between mb-2">
                                                        <div className="flex items-center gap-3">
                                                            <div className="size-10 rounded-full bg-blue-100 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                                                <span className="material-symbols-outlined">favorite</span>
                                                            </div>
                                                            <div>
                                                                <p className="text-sm font-bold text-slate-900 dark:text-white">Wedding Rivaah</p>
                                                                <p className="text-xs text-slate-500">High Volume Bridal</p>
                                                            </div>
                                                        </div>
                                                        <p className="text-sm font-black text-slate-900 dark:text-white">35%</p>
                                                    </div>
                                                    <div className="w-full h-1.5 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                                                        <div className="h-full bg-blue-500 rounded-full" style={{ width: '35%' }}></div>
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="flex items-center justify-between mb-2">
                                                        <div className="flex items-center gap-3">
                                                            <div className="size-10 rounded-full bg-slate-100 dark:bg-slate-500/10 flex items-center justify-center text-slate-600 dark:text-slate-400">
                                                                <span className="material-symbols-outlined">diamond</span>
                                                            </div>
                                                            <div>
                                                                <p className="text-sm font-bold text-slate-900 dark:text-white">Investments</p>
                                                                <p className="text-xs text-slate-500">Bullion & Gold Coins</p>
                                                            </div>
                                                        </div>
                                                        <p className="text-sm font-black text-slate-900 dark:text-white">23%</p>
                                                    </div>
                                                    <div className="w-full h-1.5 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                                                        <div className="h-full bg-slate-400 rounded-full" style={{ width: '23%' }}></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                        <div className="lg:col-span-2 p-6 rounded-2xl bg-white dark:bg-obsidian border border-slate-200 dark:border-white/5 shadow-sm">
                                            <div className="flex items-center justify-between mb-6">
                                                <h4 className="text-lg font-bold text-slate-900 dark:text-white">Real-time Appointment Queue</h4>
                                                <button className="text-primary text-sm font-bold hover:underline cursor-pointer">View Calendar</button>
                                            </div>
                                            <div className="overflow-x-auto">
                                                <table className="w-full text-left">
                                                    <thead>
                                                        <tr className="text-slate-400 text-xs font-bold uppercase tracking-wider border-b border-slate-100 dark:border-white/5">
                                                            <th className="pb-3 px-4">Client</th>
                                                            <th className="pb-3 px-4">Service</th>
                                                            <th className="pb-3 px-4">Time</th>
                                                            <th className="pb-3 px-4">Consultant</th>
                                                            <th className="pb-3 px-4 text-right">Action</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                                                        <tr>
                                                            <td className="py-4 px-4">
                                                                <div className="flex items-center gap-3">
                                                                    <div className="size-8 rounded-full bg-slate-200 dark:bg-white/10 flex items-center justify-center font-bold text-xs">AV</div>
                                                                    <span className="text-sm font-bold">Ananya Verma</span>
                                                                </div>
                                                            </td>
                                                            <td className="py-4 px-4 text-sm font-medium">Bridal Consultation</td>
                                                            <td className="py-4 px-4">
                                                                <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold">NOW</span>
                                                            </td>
                                                            <td className="py-4 px-4 text-sm">Meena Iyer</td>
                                                            <td className="py-4 px-4 text-right">
                                                                <button className="material-symbols-outlined text-slate-400 hover:text-primary cursor-pointer">more_vert</button>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className="py-4 px-4">
                                                                <div className="flex items-center gap-3">
                                                                    <div className="size-8 rounded-full bg-slate-200 dark:bg-white/10 flex items-center justify-center font-bold text-xs">RK</div>
                                                                    <span className="text-sm font-bold">Rajesh Khanna</span>
                                                                </div>
                                                            </td>
                                                            <td className="py-4 px-4 text-sm font-medium">Jewellery Appraisal</td>
                                                            <td className="py-4 px-4">
                                                                <span className="text-xs font-medium text-slate-500">14:30 PM</span>
                                                            </td>
                                                            <td className="py-4 px-4 text-sm">Sanjay Gupta</td>
                                                            <td className="py-4 px-4 text-right">
                                                                <button className="material-symbols-outlined text-slate-400 hover:text-primary cursor-pointer">more_vert</button>
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>

                                        <div className="p-6 rounded-2xl bg-gradient-to-br from-background-dark to-obsidian border border-white/5 shadow-xl text-white relative overflow-hidden">
                                            <div className="relative z-10">
                                                <h4 className="text-lg font-bold mb-2">Regional Sales Map</h4>
                                                <p className="text-xs text-slate-400 mb-6">Top performing luxury showrooms</p>
                                                <div className="space-y-4">
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center gap-3">
                                                            <div className="size-2 rounded-full bg-primary animate-pulse"></div>
                                                            <span className="text-sm font-medium">Mumbai, Flagship</span>
                                                        </div>
                                                        <span className="text-sm font-bold">₹12.4 Cr</span>
                                                    </div>
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center gap-3">
                                                            <div className="size-2 rounded-full bg-primary/60"></div>
                                                            <span className="text-sm font-medium">Bangalore, Indiranagar</span>
                                                        </div>
                                                        <span className="text-sm font-bold">₹8.9 Cr</span>
                                                    </div>
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center gap-3">
                                                            <div className="size-2 rounded-full bg-primary/40"></div>
                                                            <span className="text-sm font-medium">Delhi, South Extension</span>
                                                        </div>
                                                        <span className="text-sm font-bold">₹7.2 Cr</span>
                                                    </div>
                                                </div>
                                                <div className="mt-8 pt-8 border-t border-white/10">
                                                    <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/5">
                                                        <div>
                                                            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Global Rank</p>
                                                            <p className="text-lg font-bold">#1 Premium Retailer</p>
                                                        </div>
                                                        <span className="material-symbols-outlined text-primary text-3xl">emoji_events</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="absolute -bottom-10 -right-10 opacity-10">
                                                <span className="material-symbols-outlined text-[200px]">public</span>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}


                            {/* ORDERS TAB (Dynamic) */}
                            {activeTab === 'orders' && (
                                <div className="space-y-6">
                                    <h2 className="text-2xl font-bold border-b border-white/10 pb-4 text-slate-900 dark:text-white">All Orders</h2>
                                    {loading ? (
                                        <div className="flex items-center justify-center p-20 text-primary font-bold">Loading Data...</div>
                                    ) : (
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left text-sm">
                                                <thead className="bg-white/5 text-slate-500 uppercase text-xs tracking-widest border-b border-white/10">
                                                    <tr>
                                                        <th className="px-4 py-3 font-bold">Order ID</th>
                                                        <th className="px-4 py-3 font-bold">User</th>
                                                        <th className="px-4 py-3 font-bold">Date</th>
                                                        <th className="px-4 py-3 font-bold">Total</th>
                                                        <th className="px-4 py-3 font-bold">Status</th>
                                                        <th className="px-4 py-3 font-bold">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-white/5">
                                                    {orders.map(order => (
                                                        <tr key={order._id} className="hover:bg-white/5 transition-colors">
                                                            <td className="px-4 py-4 font-mono text-xs text-slate-600 dark:text-slate-300">{order._id.substring(order._id.length - 6)}</td>
                                                            <td className="px-4 py-4 font-medium text-slate-900 dark:text-white">{order.userId?.name || 'Unknown'}</td>
                                                            <td className="px-4 py-4 text-slate-600 dark:text-slate-300">{new Date(order.createdAt).toLocaleDateString()}</td>
                                                            <td className="px-4 py-4 font-bold text-slate-900 dark:text-white">${order.totalAmount.toLocaleString()}</td>
                                                            <td className="px-4 py-4">
                                                                <select
                                                                    value={order.orderStatus}
                                                                    onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                                                                    className={`text-xs font-bold uppercase tracking-widest p-1 rounded border-none outline-none cursor-pointer focus:ring-1 focus:ring-primary ${order.orderStatus === 'Delivered' ? 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-500/10' :
                                                                        order.orderStatus === 'Cancelled' ? 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-500/10' : 'text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-500/10'
                                                                        }`}
                                                                >
                                                                    <option value="Pending">Pending</option>
                                                                    <option value="Processing">Processing</option>
                                                                    <option value="Shipped">Shipped</option>
                                                                    <option value="Delivered">Delivered</option>
                                                                    <option value="Cancelled">Cancelled</option>
                                                                </select>
                                                            </td>
                                                            <td className="px-4 py-4">
                                                                <button className="text-primary hover:underline text-xs font-bold uppercase tracking-widest cursor-pointer">View</button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                    {orders.length === 0 && (
                                                        <tr><td colSpan="6" className="text-center py-8 text-slate-500">No orders found.</td></tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* PRODUCTS TAB (Dynamic) */}
                            {activeTab === 'products' && (
                                <div className="space-y-6">
                                    <div className="flex justify-between items-center border-b border-white/10 pb-4">
                                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Products Inventory</h2>
                                        <button onClick={() => { setProductForm({ name: '', categoryId: categories[0]?._id || '', price: '', weight: '', metalType: '', purity: '', description: '', stock: '', imageUrl: '' }); setEditProductId(null); setShowProductModal(true); }} className="bg-primary text-white shadow-lg shadow-primary/30 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-primary/90 transition-colors cursor-pointer">
                                            <span className="material-symbols-outlined text-sm">add</span> New Product
                                        </button>
                                    </div>
                                    {loading ? (
                                        <div className="flex items-center justify-center p-20 text-primary font-bold">Loading Data...</div>
                                    ) : (
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                            {products.map(product => (
                                                <div key={product._id} className="bg-white dark:bg-obsidian border border-slate-200 dark:border-white/10 rounded-2xl p-4 flex flex-col gap-3 shadow-sm">
                                                    <div className="aspect-square bg-slate-100 dark:bg-slate-800 rounded-xl mb-2 overflow-hidden flex items-center justify-center">
                                                        {product.images && product.images.length > 0 ? (
                                                            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                                                        ) : (
                                                            <span className="material-symbols-outlined text-4xl text-slate-400 dark:text-slate-600">image</span>
                                                        )}
                                                    </div>
                                                    <h3 className="font-bold text-sm line-clamp-1 text-slate-900 dark:text-white">{product.name}</h3>
                                                    <div className="flex justify-between items-center">
                                                        <span className="text-primary font-bold">${product.price.toLocaleString()}</span>
                                                        <span className="text-xs px-2 py-1 bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 font-bold rounded">Stock: {product.stock}</span>
                                                    </div>
                                                    <div className="flex gap-2 mt-2 pt-2 border-t border-slate-200 dark:border-white/10">
                                                        <button onClick={() => openEditProduct(product)} className="flex-1 text-xs font-bold uppercase tracking-widest border border-slate-300 dark:border-white/20 hover:bg-slate-50 dark:hover:bg-white/5 py-1.5 rounded-lg transition-colors cursor-pointer text-slate-600 dark:text-slate-300">Edit</button>
                                                        <button onClick={() => deleteProduct(product._id)} className="flex-1 text-xs font-bold uppercase tracking-widest border border-red-200 dark:border-red-500/30 text-red-600 dark:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 py-1.5 rounded-lg transition-colors cursor-pointer">Delete</button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* CATEGORIES TAB (Dynamic) */}
                            {activeTab === 'categories' && (
                                <div className="space-y-6">
                                    <div className="flex justify-between items-center border-b border-white/10 pb-4">
                                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Categories</h2>
                                        <button onClick={() => { setCategoryForm({ name: '', description: '' }); setEditCategoryId(null); setShowCategoryModal(true); }} className="bg-primary text-white shadow-lg shadow-primary/30 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-primary/90 transition-colors cursor-pointer">
                                            <span className="material-symbols-outlined text-sm">add</span> New Category
                                        </button>
                                    </div>
                                    {loading ? (
                                        <div className="flex items-center justify-center p-20 text-primary font-bold">Loading Data...</div>
                                    ) : (
                                        <div className="space-y-3">
                                            {categories.map(category => (
                                                <div key={category._id} className="flex justify-between items-center p-4 bg-white dark:bg-obsidian border border-slate-200 dark:border-white/10 rounded-2xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors shadow-sm">
                                                    <div>
                                                        <p className="font-bold text-slate-900 dark:text-white">{category.name}</p>
                                                        <p className="text-xs text-slate-500 font-mono mt-1">ID: {category._id}</p>
                                                    </div>
                                                    <div className="flex gap-3">
                                                        <button onClick={() => openEditCategory(category)} className="text-primary hover:text-primary/70 cursor-pointer">
                                                            <span className="material-symbols-outlined">edit</span>
                                                        </button>
                                                        <button onClick={() => deleteCategory(category._id)} className="text-red-500 hover:text-red-400 cursor-pointer">
                                                            <span className="material-symbols-outlined">delete</span>
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                        </main>
                    </div>
                </div>
            </div>

            {/* Category Modal */}
            {showCategoryModal && (
                <div className="fixed inset-0 bg-background-dark/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white dark:bg-obsidian border border-slate-200 dark:border-white/10 rounded-2xl max-w-md w-full p-6 shadow-2xl">
                        <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">{editCategoryId ? 'Edit Category' : 'New Category'}</h3>
                        <form onSubmit={handleCategorySubmit} className="space-y-4">
                            <div>
                                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1 block">Name</label>
                                <input required type="text" value={categoryForm.name} onChange={e => setCategoryForm({ ...categoryForm, name: e.target.value })} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary text-slate-900 dark:text-white" />
                            </div>
                            <div>
                                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1 block">Description</label>
                                <textarea justify="true" required value={categoryForm.description} onChange={e => setCategoryForm({ ...categoryForm, description: e.target.value })} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary text-slate-900 dark:text-white" rows="3"></textarea>
                            </div>
                            <div className="flex gap-3 justify-end mt-6">
                                <button type="button" onClick={() => setShowCategoryModal(false)} className="px-4 py-2 text-sm font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer">Cancel</button>
                                <button type="submit" className="px-4 py-2 text-sm font-bold bg-primary text-white rounded-xl shadow-lg shadow-primary/30 hover:bg-primary/90 transition-colors cursor-pointer">{editCategoryId ? 'Update' : 'Create'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Product Modal */}
            {showProductModal && (
                <div className="fixed inset-0 bg-background-dark/80 z-50 flex items-center justify-center p-4 overflow-y-auto backdrop-blur-sm">
                    <div className="bg-white dark:bg-obsidian border border-slate-200 dark:border-white/10 rounded-2xl max-w-2xl w-full p-6 shadow-2xl my-8">
                        <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">{editProductId ? 'Edit Product' : 'New Product'}</h3>
                        <form onSubmit={handleProductSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1 block">Name</label>
                                    <input required type="text" value={productForm.name} onChange={e => setProductForm({ ...productForm, name: e.target.value })} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary text-slate-900 dark:text-white" />
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1 block">Category</label>
                                    <select required value={productForm.categoryId} onChange={e => setProductForm({ ...productForm, categoryId: e.target.value })} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary text-slate-900 dark:text-white">
                                        <option value="">Select a category</option>
                                        {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1 block">Price</label>
                                    <input required type="number" step="0.01" value={productForm.price} onChange={e => setProductForm({ ...productForm, price: e.target.value })} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-primary text-slate-900 dark:text-white" />
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1 block">Stock</label>
                                    <input required type="number" value={productForm.stock} onChange={e => setProductForm({ ...productForm, stock: e.target.value })} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-primary text-slate-900 dark:text-white" />
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1 block">Weight (g)</label>
                                    <input required type="number" step="0.1" value={productForm.weight} onChange={e => setProductForm({ ...productForm, weight: e.target.value })} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-primary text-slate-900 dark:text-white" />
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1 block">Metal Type</label>
                                    <input required type="text" value={productForm.metalType} onChange={e => setProductForm({ ...productForm, metalType: e.target.value })} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-primary text-slate-900 dark:text-white" placeholder="e.g. 18kt Rose Gold" />
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1 block">Purity</label>
                                    <input required type="text" value={productForm.purity} onChange={e => setProductForm({ ...productForm, purity: e.target.value })} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-primary text-slate-900 dark:text-white" placeholder="e.g. VVS1" />
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1 block">Image URL</label>
                                    <input type="text" value={productForm.imageUrl} onChange={e => setProductForm({ ...productForm, imageUrl: e.target.value })} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-primary text-slate-900 dark:text-white" placeholder="/images/ring.png" />
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1 block">Description</label>
                                <textarea required value={productForm.description} onChange={e => setProductForm({ ...productForm, description: e.target.value })} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary text-slate-900 dark:text-white" rows="2"></textarea>
                            </div>
                            <div className="flex gap-3 justify-end mt-6">
                                <button type="button" onClick={() => setShowProductModal(false)} className="px-4 py-2 text-sm font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer">Cancel</button>
                                <button type="submit" className="px-4 py-2 text-sm font-bold bg-primary text-white shadow-lg shadow-primary/30 rounded-xl hover:bg-primary/90 transition-colors cursor-pointer">{editProductId ? 'Update' : 'Create'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
