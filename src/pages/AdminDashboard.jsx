import { useState, useEffect, useContext } from 'react';
import { authAPI, userAPI, categoryAPI, subcategoryAPI, productAPI, orderAPI } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import AdminOrderManagement from './AdminOrderManagement';
import AdminCustomerManagement from './AdminCustomerManagement';
import AdminCollectionManagement from './AdminCollectionManagement';
import AdminPolicyManagement from './AdminPolicyManagement';
import AdminCouponManagement from './AdminCouponManagement';
import AdminSettings from './AdminSettings';
import AdminProfile from './AdminProfile';
import { useRef } from "react";
import AdminAppointmentManagement from './AdminAppointmentManagement';

export default function AdminDashboard() {
    const { user, loading: authLoading } = useContext(AuthContext);
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

    const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'orders', 'products', 'categories'

    // Data states
    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);

    // Modal states
    const [showProductModal, setShowProductModal] = useState(false);
    const [editProductId, setEditProductId] = useState(null);
    const [productForm, setProductForm] = useState({ name: '', categoryId: '', price: '', weight: '', metalType: '', purity: '', description: '', stock: '', imageUrl: '' });

    const [showCategoryModal, setShowCategoryModal] = useState(false);
    const [editCategoryId, setEditCategoryId] = useState(null);
    const [categoryForm, setCategoryForm] = useState({ name: '', description: '' });
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    // Inventory Pagination State (Moved from tab function to fix Hook violation)
    const [inventoryCurrentPage, setInventoryCurrentPage] = useState(1);
    const inventoryItemsPerPage = 10;

    const [payments, setPayments] = useState([]);
    const [appointments, setAppointments] = useState([]);
    const [salesReport, setSalesReport] = useState([]);
    const [stats, setStats] = useState({});

    const calculateDashboardStats = (orders, users, payments, appointments) => {
        // Total Revenue
        const totalRevenue = payments.reduce((sum, p) => sum + (p.amount || 0), 0);

        // Today Revenue
        const today = new Date().toDateString();
        const todayRevenue = payments
            .filter(p => new Date(p.createdAt).toDateString() === today)
            .reduce((sum, p) => sum + (p.amount || 0), 0);

        // Active Customers
        const activeCustomers = users.length;

        // Active Bookings
        const activeBookings = appointments.length;

        setStats({
            totalRevenue,
            todayRevenue,
            activeCustomers,
            activeBookings
        });
    };

    useEffect(() => {
        if (authLoading) return;
        if (!user || user.role !== 'Admin') {
            navigate('/');
            return;
        }

        fetchData(activeTab);
    }, [user, navigate, activeTab, authLoading]);

    // High Fidelity Dummy Data
    const dynamicStats = {
        totalRevenue: {
            value: `₹${stats.totalRevenue || 0}`,
            growth: '+12%',
            icon: 'payments'
        },
        todayRevenue: {
            value: `₹${stats.todayRevenue || 0}`,
            growth: '+8%',
            icon: 'savings'
        },
        activeCustomers: {
            value: stats.activeCustomers || 0,
            status: 'Live',
            icon: 'groups'
        },
        activeBookings: {
            value: stats.activeBookings || 0,
            status: 'Live',
            icon: 'event_available'
        }
    };

    const fetchData = async (tab) => {
        setLoading(true);
        try {
            if (tab === 'orders') {
                const res = await orderAPI.getAllOrders();

                const ordersData = res?.data?.data;

                setOrders(Array.isArray(ordersData) ? ordersData : []);
            } else if (tab === 'products' || tab === 'inventory') {
                try {
                    const [productsRes, categoriesRes] = await Promise.all([
                        productAPI.getAllProducts(),
                        categoryAPI.getAllCategories()
                    ]);
                    setProducts(Array.isArray(productsRes.data.data.data) ? productsRes.data.data.data : productsRes.data.data || []);
                    setCategories(Array.isArray(categoriesRes.data.data.data) ? categoriesRes.data.data.data : categoriesRes.data.data || []);
                } catch (err) {
                    console.warn("Using placeholder product data (API 404)");
                    if (products.length === 0) setProducts([]);
                }
            } else if (tab === 'categories' || tab === 'collections') {
                // AdminCollectionManagement fetches its own data
            } else if (tab === 'customers') {
                // AdminCustomerManagement fetches its own data
            } else if (tab === 'dashboard') {
                const [ordersRes, usersRes] = await Promise.allSettled([
                    orderAPI.getAllOrders(),
                    userAPI.getAllUsers()
                ]);

                // ✅ ORDERS FIX
                if (ordersRes.status === 'fulfilled') {
                    const ordersData = ordersRes.value?.data?.data;

                    setOrders(Array.isArray(ordersData) ? ordersData : []);
                }

                // ✅ USERS FIX
                if (usersRes.status === 'fulfilled') {
                    const usersData = usersRes.value?.data?.data;

                    setCustomers(Array.isArray(usersData) ? usersData : []);
                }
                else if (tab === 'dashboard') {
                    const [
                        ordersRes,
                        usersRes,
                        paymentsRes,
                        appointmentsRes,
                        salesRes
                    ] = await Promise.allSettled([
                        orderAPI.getAllOrders(),
                        userAPI.getAllUsers(),
                        paymentAPI.getHistory(),
                        appointmentAPI.getAllAppointments(),
                        reportAPI.getProductSales()
                    ]);

                    // ORDERS
                    let ordersData = [];
                    if (ordersRes.status === 'fulfilled') {
                        ordersData = ordersRes.value?.data?.data || [];
                        setOrders(ordersData);
                    }

                    // USERS
                    let usersData = [];
                    if (usersRes.status === 'fulfilled') {
                        usersData = usersRes.value?.data?.data || [];
                        setCustomers(usersData);
                    }

                    // PAYMENTS
                    let paymentsData = [];
                    if (paymentsRes.status === 'fulfilled') {
                        paymentsData = paymentsRes.value?.data?.data || [];
                        setPayments(paymentsData);
                    }

                    // APPOINTMENTS
                    let appointmentsData = [];
                    if (appointmentsRes.status === 'fulfilled') {
                        appointmentsData = appointmentsRes.value?.data?.data || [];
                        setAppointments(appointmentsData);
                    }

                    // SALES REPORT
                    if (salesRes.status === 'fulfilled') {
                        setSalesReport(salesRes.value?.data?.data || []);
                    }

                    // ✅ CALCULATIONS
                    calculateDashboardStats(ordersData, usersData, paymentsData, appointmentsData);
                }
            }

        } catch (error) {
            console.error(`Failed to fetch ${tab} data:`, error);
        } finally {
            setLoading(false);
        }
    };

    const updateOrderStatus = async (id, updatedData) => {
        try {
            await orderAPI.updateOrderStatus(id, updatedData);

            // ✅ UI instant update (no reload needed)
            setOrders((prev) =>
                prev.map((order) =>
                    order._id === id
                        ? { ...order, order_status: updatedData.order_status }
                        : order
                )
            );

        } catch (err) {
            console.error("Status update failed", err);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure to delete this product?")) return;

        try {
            await productAPI.deleteProduct(id);

            // refresh list
            fetchProducts();

        } catch (err) {
            console.error(err);
        }
    };

    const handleProductSubmit = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData();

            formData.append('name', productForm.name);
            formData.append('categoryId', productForm.categoryId);
            formData.append('price', productForm.price);
            formData.append('description', productForm.description);
            formData.append('stock', productForm.stock);

            formData.append('metalType', productForm.metalType || '');
            formData.append('purity', productForm.purity || '');
            formData.append('weight', productForm.weight || '');

            if (productForm.imageFile) {
                formData.append('images', productForm.imageFile);
            }

            // 👉 API CALL
            if (editProductId) {
                await productAPI.updateProduct(editProductId, formData);
            } else {
                await productAPI.addProduct(formData);
            }

            // ✅ 1. Close modal FIRST (instant UX)
            setShowProductModal(false);

            // ✅ 2. Reset form
            setProductForm({
                name: '',
                categoryId: '',
                price: '',
                description: '',
                stock: 0,
                metalType: '',
                purity: '',
                weight: '',
                imageUrl: '',
                imageFile: null
            });
            setEditProductId(null);

            // ✅ 3. Background refresh (smooth)
            fetchProducts();

        } catch (err) {
            console.error(err);
        }
    };

    const openEditProduct = (product) => {
        setEditProductId(product._id);

        setProductForm({
            name: product.name,
            categoryId: product.categoryId?._id || product.categoryId,
            price: product.price,
            description: product.description,
            stock: product.stock,
            metalType: product.metalType || '',
            purity: product.purity || '',
            weight: product.weight || '',
            imageUrl: product.images?.[0] || '',
            imageFile: null
        });

        setShowProductModal(true);
    };

    const handleCategorySubmit = async (e) => {
        e.preventDefault();
        try {
            if (editCategoryId) {
                await categoryAPI.updateCategory(editCategoryId, categoryForm);
            } else {
                await categoryAPI.addCategory(categoryForm);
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
            await categoryAPI.deleteCategory(categoryId);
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

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('role');

        navigate('/login'); // ya '/'
    };

    if (authLoading) return <div className="min-h-screen flex items-center justify-center text-primary font-bold bg-background-light dark:bg-background-dark">Verifying Access...</div>;
    if (!user || user.role !== 'Admin') return null;

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 selection:bg-primary/30 min-h-screen">
            <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
                <div className="layout-container flex h-full grow flex-col">
                    <header className="flex items-center justify-between border-b border-slate-100 dark:border-white/5 bg-white/90 dark:bg-obsidian/90 backdrop-blur-xl px-10 py-5 sticky top-0 z-50">
                        <div className="flex items-center gap-12 flex-1">
                            {/* Brand Logo moved to Header */}
                            <div className="flex items-center gap-3 px-2 group cursor-pointer mr-6" onClick={() => setActiveTab('dashboard')}>
                                <div className="size-11 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/20 group-hover:rotate-12 transition-transform">
                                    <span className="material-symbols-outlined text-white text-[24px]">diamond</span>
                                </div>
                                <div className="flex flex-col">
                                    <h2 className="text-slate-900 dark:text-white text-md font-black leading-tight tracking-tight uppercase">
                                        Radhe <span className="text-primary">Jewels</span>
                                    </h2>
                                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[2px]">LUXURY CURATOR</p>
                                </div>
                            </div>

                            <div className="relative w-full max-w-lg group">
                                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
                                    <span className="material-symbols-outlined text-[22px]">search</span>
                                </div>
                                <input
                                    className="w-full bg-slate-100/50 dark:bg-white/5 border border-transparent focus:bg-white dark:focus:bg-white/10 focus:border-primary/20 rounded-2xl h-12 pl-14 pr-5 text-sm font-medium outline-none shadow-sm focus:ring-4 focus:ring-primary/5 transition-all placeholder:text-slate-400 dark:text-white"
                                    placeholder="Search inventory or orders..."
                                    type="text"
                                />
                            </div>
                        </div>
                        <div className="flex items-center gap-8">
                            <div className="flex items-center gap-6">
                                <button className="text-slate-500 hover:text-primary text-[11px] font-black uppercase tracking-widest transition-all cursor-pointer">Export CSV</button>
                                <button onClick={() => { setProductForm({ name: '', categoryId: categories[0]?._id || '', price: '', weight: '', metalType: '', purity: '', description: '', stock: '', imageUrl: '' }); setEditProductId(null); setShowProductModal(true); }} className="bg-primary text-white px-8 py-3.5 rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-2xl shadow-primary/40 hover:brightness-110 active:scale-95 transition-all cursor-pointer transform hover:-translate-y-0.5">
                                    Add New Product
                                </button>
                            </div>
                            <div className="flex items-center gap-4 border-l border-slate-200 dark:border-white/10 pl-8">
                                <button className="relative flex items-center justify-center rounded-2xl h-11 w-11 bg-slate-100/50 dark:bg-white/5 text-slate-500 hover:bg-primary/10 hover:text-primary transition-all cursor-pointer group">
                                    <span className="material-symbols-outlined text-[24px]">notifications</span>
                                    <span className="absolute top-3 right-3 size-2.5 bg-red-500 rounded-full border-2 border-white dark:border-obsidian group-hover:scale-125 transition-transform"></span>
                                </button>
                                <button onClick={() => setActiveTab('settings')} className="flex items-center justify-center rounded-2xl h-11 w-11 bg-slate-100/50 dark:bg-white/5 text-slate-500 hover:bg-primary/10 hover:text-primary transition-all cursor-pointer">
                                    <span className="material-symbols-outlined text-[22px]">settings</span>
                                </button>
                                <div onClick={() => setActiveTab('profile')} className="h-11 w-11 rounded-2xl border-2 border-slate-200 dark:border-white/20 p-0.5 ml-2 cursor-pointer hover:border-primary hover:rotate-3 transition-all overflow-hidden shadow-inner">
                                    <img className="h-full w-full object-cover rounded-xl" alt="Admin profile" src="https://i.pravatar.cc/150?u=admin" />
                                </div>
                            </div>
                        </div>
                    </header>

                    <div className="flex flex-1 flex-col lg:flex-row">
                        <aside className="w-full lg:w-72 flex flex-col bg-white dark:bg-obsidian/50 border-r border-slate-100 dark:border-white/5 p-6 hidden lg:flex">
                            <nav className="flex flex-col gap-1.5 flex-1">
                                <button onClick={() => setActiveTab('dashboard')} className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all cursor-pointer group ${activeTab === 'dashboard' ? 'bg-primary/5 text-primary' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'}`}>
                                    <span className={`material-symbols-outlined text-[22px] transition-transform group-hover:scale-110 ${activeTab === 'dashboard' ? 'text-primary fill-1' : ''}`}>dashboard</span>
                                    <span className={`text-sm ${activeTab === 'dashboard' ? 'font-black' : 'font-bold'}`}>Dashboard</span>
                                    {activeTab === 'dashboard' && <div className="ml-auto size-1.5 rounded-full bg-primary shadow-sm"></div>}
                                </button>
                                <button onClick={() => setActiveTab('products')} className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all cursor-pointer group ${activeTab === 'products' ? 'bg-primary/5 text-primary' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'}`}>
                                    <span className={`material-symbols-outlined text-[22px] transition-transform group-hover:scale-110 ${activeTab === 'products' ? 'text-primary fill-1' : ''}`}>diamond</span>
                                    <span className={`text-sm ${activeTab === 'products' ? 'font-black' : 'font-bold'}`}>Inventory</span>
                                    {activeTab === 'products' && <div className="ml-auto size-1.5 rounded-full bg-primary shadow-sm"></div>}
                                </button>
                                <button onClick={() => setActiveTab('collections')} className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all cursor-pointer group ${activeTab === 'collections' ? 'bg-primary/5 text-primary' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'}`}>
                                    <span className={`material-symbols-outlined text-[22px] transition-transform group-hover:scale-110 ${activeTab === 'collections' ? 'text-primary fill-1' : ''}`}>category</span>
                                    <span className={`text-sm ${activeTab === 'collections' ? 'font-black' : 'font-bold'}`}>Collections</span>
                                    {activeTab === 'collections' && <div className="ml-auto size-1.5 rounded-full bg-primary shadow-sm"></div>}
                                </button>
                                <button onClick={() => setActiveTab('orders')} className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all cursor-pointer group ${activeTab === 'orders' ? 'bg-primary/5 text-primary' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'}`}>
                                    <span className={`material-symbols-outlined text-[22px] transition-transform group-hover:scale-110 ${activeTab === 'orders' ? 'text-primary fill-1' : ''}`}>shopping_bag</span>
                                    <span className={`text-sm ${activeTab === 'orders' ? 'font-black' : 'font-bold'}`}>Orders</span>
                                    {activeTab === 'orders' && <div className="ml-auto size-1.5 rounded-full bg-primary shadow-sm"></div>}
                                </button>
                                <button onClick={() => setActiveTab('customers')} className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all cursor-pointer group ${activeTab === 'customers' ? 'bg-primary/5 text-primary' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'}`}>
                                    <span className={`material-symbols-outlined text-[22px] transition-transform group-hover:scale-110 ${activeTab === 'customers' ? 'text-primary fill-1' : ''}`}>groups</span>
                                    <span className={`text-sm ${activeTab === 'customers' ? 'font-black' : 'font-bold'}`}>Customers</span>
                                    {activeTab === 'customers' && <div className="ml-auto size-1.5 rounded-full bg-primary shadow-sm"></div>}
                                </button>
                                <button onClick={() => setActiveTab('appointments')} className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all cursor-pointer group ${activeTab === '  appointments' ? 'bg-primary/5 text-primary' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'}`}>
                                    <span className={`material-symbols-outlined text-[22px] transition-transform group-hover:scale-110 ${activeTab === 'appointments' ? 'text-primary fill-1' : ''}`}>groups</span>
                                    <span className={`text-sm ${activeTab === 'appointments' ? 'font-black' : 'font-bold'}`}>Appointments</span>
                                    {activeTab === 'appointments' && <div className="ml-auto size-1.5 rounded-full bg-primary shadow-sm"></div>}
                                </button>
                                <button onClick={() => setActiveTab('policies')} className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all cursor-pointer group ${activeTab === 'policies' ? 'bg-primary/5 text-primary' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'}`}>
                                    <span className={`material-symbols-outlined text-[22px] transition-transform group-hover:scale-110 ${activeTab === 'policies' ? 'text-primary fill-1' : ''}`}>gavel</span>
                                    <span className={`text-sm ${activeTab === 'policies' ? 'font-black' : 'font-bold'}`}>Policies</span>
                                    {activeTab === 'policies' && <div className="ml-auto size-1.5 rounded-full bg-primary shadow-sm"></div>}
                                </button>
                                <button onClick={() => setActiveTab('coupons')} className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all cursor-pointer group ${activeTab === 'coupons' ? 'bg-primary/5 text-primary' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'}`}>
                                    <span className={`material-symbols-outlined text-[22px] transition-transform group-hover:scale-110 ${activeTab === 'coupons' ? 'text-primary fill-1' : ''}`}>confirmation_number</span>
                                    <span className={`text-sm ${activeTab === 'coupons' ? 'font-black' : 'font-bold'}`}>Coupons</span>
                                    {activeTab === 'coupons' && <div className="ml-auto size-1.5 rounded-full bg-primary shadow-sm"></div>}
                                </button>
                                <button onClick={() => setActiveTab('reports')} className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all cursor-pointer group ${activeTab === 'reports' ? 'bg-primary/5 text-primary' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'}`}>
                                    <span className={`material-symbols-outlined text-[22px] transition-transform group-hover:scale-110 ${activeTab === 'reports' ? 'text-primary fill-1' : ''}`}>analytics</span>
                                    <span className={`text-sm ${activeTab === 'reports' ? 'font-black' : 'font-bold'}`}>Reports</span>
                                    {activeTab === 'reports' && <div className="ml-auto size-1.5 rounded-full bg-primary shadow-sm"></div>}
                                </button>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all cursor-pointer group text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-600"
                                >
                                    <span className="material-symbols-outlined text-[22px] transition-transform group-hover:scale-110">
                                        logout
                                    </span>
                                    <span className="text-sm font-semibold">Logout</span>
                                </button>
                            </nav>

                            <div className="mt-auto pt-10 space-y-4">
                                <button className="w-full flex items-center gap-3 px-4 py-3.5 bg-slate-100/80 dark:bg-white/5 rounded-2xl text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/10 transition-all cursor-pointer">
                                    <span className="material-symbols-outlined text-[20px]">admin_panel_settings</span>
                                    <span className="text-xs font-black uppercase tracking-widest">Admin Settings</span>
                                </button>
                                <div className="flex items-center gap-3 px-4 py-4 bg-white dark:bg-white/5 rounded-3xl border border-slate-100 dark:border-white/5 shadow-sm">
                                    <div className="size-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-inner">
                                        <span className="material-symbols-outlined text-[22px]">face</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <p className="text-xs font-black text-slate-900 dark:text-white leading-none">Admin User</p>
                                        <p className="text-[10px] text-slate-400 mt-1.5 font-bold uppercase tracking-widest">Super Admin</p>
                                    </div>
                                </div>
                            </div>
                        </aside>

                        {/* Mobile Navigation Tabs */}
                        <div className="lg:hidden flex p-4 overflow-x-auto gap-2 border-b border-slate-100 dark:border-white/5 bg-white dark:bg-obsidian">
                            <button onClick={() => setActiveTab('dashboard')} className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${activeTab === 'dashboard' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-100 dark:bg-white/5 text-slate-500'}`}>Dashboard</button>
                            <button onClick={() => setActiveTab('collections')} className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${activeTab === 'collections' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-100 dark:bg-white/5 text-slate-500'}`}>Collections</button>
                            <button onClick={() => setActiveTab('products')} className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${activeTab === 'products' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-100 dark:bg-white/5 text-slate-500'}`}>Inventory</button>
                            <button onClick={() => setActiveTab('coupons')} className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${activeTab === 'coupons' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-100 dark:bg-white/5 text-slate-500'}`}>Coupons</button>
                            <button onClick={() => setActiveTab('policies')} className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${activeTab === 'policies' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-100 dark:bg-white/5 text-slate-500'}`}>Policies</button>
                            <button onClick={() => setActiveTab('orders')} className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${activeTab === 'orders' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-100 dark:bg-white/5 text-slate-500'}`}>Orders</button>
                            <button onClick={() => setActiveTab('customers')} className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${activeTab === 'customers' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-100 dark:bg-white/5 text-slate-500'}`}>Customers</button>
                        </div>

                        <main className="flex-1 overflow-y-auto p-6 lg:p-10 bg-slate-50/30 dark:bg-background-dark">

                            {/* DASHBOARD TAB (Refined Portfolio Overview) */}
                            {activeTab === 'dashboard' && (
                                <>
                                    <div className="mb-10 space-y-10">
                                        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                                            <div>
                                                <h1 className="text-4xl font-black text-slate-900 dark:text-white leading-tight tracking-tight">Portfolio Overview</h1>
                                                <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">Welcome back, Curator. Here's your gallery's performance today.</p>
                                            </div>
                                            <div className="flex items-center p-1 bg-slate-100 dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/10">
                                                <button className="px-6 py-2 bg-primary text-white rounded-xl text-xs font-bold shadow-lg shadow-primary/20 transition-all cursor-pointer uppercase tracking-widest">Today</button>
                                                <button className="px-6 py-2 text-slate-500 dark:text-slate-400 rounded-xl text-xs font-bold hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer uppercase tracking-widest">Weekly</button>
                                                <button className="px-6 py-2 text-slate-500 dark:text-slate-400 rounded-xl text-xs font-bold hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer uppercase tracking-widest">Monthly</button>
                                            </div>
                                        </div>

                                        {/* Refined Stats Grid (Image 2 Style) */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                            {Object.entries(dynamicStats).map(([key, stat]) => (
                                                <div key={key} className="p-8 rounded-[40px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm hover:shadow-2xl hover:shadow-primary/5 transition-all group cursor-pointer relative overflow-hidden">
                                                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-[80px] -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700"></div>
                                                    <div className="flex justify-between items-start mb-8 relative z-10">
                                                        <div className="p-4 rounded-[20px] bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-inner">
                                                            <span className="material-symbols-outlined text-[28px]">{stat.icon}</span>
                                                        </div>
                                                        <span className={`text-[10px] font-black px-3 py-1 rounded-full ${stat.growth ? 'text-green-600 bg-green-100 dark:bg-green-500/10 border border-green-200/50' : 'text-slate-400 bg-slate-100 dark:bg-white/10 border border-slate-200/50'}`}>
                                                            {stat.growth || stat.status}
                                                        </span>
                                                    </div>
                                                    <p className="text-slate-400 dark:text-slate-500 text-[10px] font-black uppercase tracking-[2px] mb-1 relative z-10">
                                                        {key.replace(/([A-Z])/g, ' $1').trim()}
                                                    </p>
                                                    <h3 className="text-3xl font-black text-slate-900 dark:text-white relative z-10 tracking-tight">{stat.value}</h3>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
                                        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                                            {/* Sales Performance Chart Placeholder */}
                                            <div className="xl:col-span-2 p-8 rounded-[40px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm">
                                                <div className="flex items-center justify-between mb-10">
                                                    <h4 className="text-xl font-black text-slate-900 dark:text-white">Sales Performance</h4>
                                                    <button className="text-slate-400 hover:text-primary transition-colors cursor-pointer">
                                                        <span className="material-symbols-outlined">more_horiz</span>
                                                    </button>
                                                </div>
                                                <div className="h-64 relative flex items-end justify-between px-4 pb-2">
                                                    {/* Simulated Chart Bars */}
                                                    {salesReport.map((item, i) => (
                                                        <div key={i} className="flex flex-col items-center gap-3 w-full">
                                                            <div className="w-8 rounded-t-xl bg-slate-100 dark:bg-white/5 relative group cursor-pointer overflow-hidden" style={{ height: '140px' }}>
                                                                <div className="absolute bottom-0 left-0 right-0 bg-primary/20 group-hover:bg-primary transition-all duration-500 rounded-t-xl" style={{ height: `${item.totalSales}%` }}></div>
                                                            </div>
                                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.month}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Appointments Section */}
                                            <div className="p-8 rounded-[40px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm">
                                                <div className="flex items-center justify-between mb-8">
                                                    <h4 className="text-xl font-black text-slate-900 dark:text-white">Appointments</h4>
                                                    <button onClick={() => setActiveTab('appointments')} className="text-primary text-[10px] font-black uppercase tracking-widest hover:underline cursor-pointer">View All</button>
                                                </div>
                                                <div className="space-y-6">
                                                    {appointments.slice(0, 5).map(item => (
                                                        <div key={item.id} className="flex items-center justify-between group cursor-pointer">
                                                            <div className="flex items-center gap-4">
                                                                <div className="size-12 rounded-full border-2 border-slate-100 dark:border-white/10 p-0.5 group-hover:border-primary transition-all">
                                                                    <img className="size-full rounded-full object-cover" src={item.image} alt={item.name} />
                                                                </div>
                                                                <div>
                                                                    <p className="text-sm font-black text-slate-900 dark:text-white">{item.user?.name}</p>
                                                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{item.service}</p>
                                                                </div>
                                                            </div>
                                                            <div className="text-right">
                                                                <p className="text-xs font-black text-slate-900 dark:text-white">{item.time}</p>
                                                                <p className={`text-[9px] font-black ${item.status === 'TODAY' ? 'text-primary' : 'text-slate-400'}`}>{item.status}</p>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-10">
                                            {/* Latest Orders Table */}
                                            <div className="p-8 rounded-[40px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm overflow-hidden flex flex-col">
                                                <div className="flex items-center justify-between mb-8">
                                                    <h4 className="text-xl font-black text-slate-900 dark:text-white">Latest Orders</h4>
                                                    <button onClick={() => setActiveTab('orders')} className="text-primary text-[10px] font-black uppercase tracking-widest hover:underline cursor-pointer">View All</button>
                                                </div>
                                                <div className="overflow-x-auto -mx-8 px-8">
                                                    <table className="w-full text-left">
                                                        <thead>
                                                            <tr className="text-[10px] font-black text-slate-400 uppercase tracking-[2px] border-b border-slate-100 dark:border-white/5">
                                                                <th className="pb-4 px-2">Order ID</th>
                                                                <th className="pb-4 px-2">Customer</th>
                                                                <th className="pb-4 px-2">Status</th>
                                                                <th className="pb-4 px-2 text-right">Value</th>
                                                            </tr>
                                                        </thead>
                                                        {/* <tbody className="divide-y divide-slate-50 dark:divide-white/5">
                                                            {orders.map(order => (
                                                                <tr key={order.id} className="group hover:bg-slate-50/50 dark:hover:bg-white/5 transition-colors">
                                                                    <td className="py-4 px-2 text-xs font-black text-slate-900 dark:text-white tracking-widest">{order.id}</td>
                                                                    <td className="py-4 px-2 text-sm font-bold text-slate-600 dark:text-slate-400">{order.customer}</td>
                                                                    <td className="py-4 px-2">
                                                                        <span className={`text-[9px] font-black px-2 py-1 rounded-full ${order.status === 'DELIVERED' ? 'text-emerald-600 bg-emerald-100 dark:bg-emerald-500/10' :
                                                                            order.status === 'PROCESSING' ? 'text-amber-600 bg-amber-100 dark:bg-amber-500/10' :
                                                                                'text-blue-600 bg-blue-100 dark:bg-blue-500/10'
                                                                            }`}>
                                                                            {order.status}
                                                                        </span>
                                                                    </td>
                                                                    <td className="py-4 px-2 text-right text-sm font-black text-slate-900 dark:text-white">{order.value}</td>
                                                                </tr>
                                                            ))}
                                                        </tbody> */}
                                                        <tbody className="divide-y divide-slate-50 dark:divide-white/5">

                                                            {loading ? (
                                                                <tr>
                                                                    <td colSpan="4" className="text-center py-6 text-sm text-slate-400">
                                                                        Loading orders...
                                                                    </td>
                                                                </tr>
                                                            ) : orders.length === 0 ? (
                                                                <tr>
                                                                    <td colSpan="4" className="text-center py-6 text-sm text-slate-400">
                                                                        No orders found
                                                                    </td>
                                                                </tr>
                                                            ) : (
                                                                orders.map((order) => {

                                                                    const customerName = order.userId?.username || "N/A";

                                                                    return (
                                                                        <tr key={order._id} className="group hover:bg-slate-50/50 dark:hover:bg-white/5 transition-colors">

                                                                            {/* Order ID */}
                                                                            <td className="py-4 px-2 text-xs font-black text-slate-900 dark:text-white tracking-widest">
                                                                                {order._id.slice(-6).toUpperCase()}
                                                                            </td>

                                                                            {/* Customer */}
                                                                            <td className="py-4 px-2 text-sm font-bold text-slate-600 dark:text-slate-400">
                                                                                {customerName}
                                                                            </td>

                                                                            {/* Status */}
                                                                            <td className="py-4 px-2">
                                                                                <span
                                                                                    className={`text-[9px] font-black px-2 py-1 rounded-full ${order.order_status === 'Delivered'
                                                                                        ? 'text-emerald-600 bg-emerald-100 dark:bg-emerald-500/10'
                                                                                        : order.order_status === 'Processing'
                                                                                            ? 'text-amber-600 bg-amber-100 dark:bg-amber-500/10'
                                                                                            : order.order_status === 'Pending'
                                                                                                ? 'text-blue-600 bg-blue-100 dark:bg-blue-500/10'
                                                                                                : 'text-rose-600 bg-rose-100 dark:bg-rose-500/10'
                                                                                        }`}
                                                                                >
                                                                                    {order.order_status}
                                                                                </span>
                                                                            </td>

                                                                            {/* Value */}
                                                                            <td className="py-4 px-2 text-right text-sm font-black text-slate-900 dark:text-white">
                                                                                ₹{order.total_amount?.toLocaleString()}
                                                                            </td>

                                                                        </tr>
                                                                    );
                                                                })
                                                            )}

                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>

                                            {/* Latest Payments Table */}
                                            <div className="p-8 rounded-[40px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm overflow-hidden flex flex-col">
                                                <div className="flex items-center justify-between mb-8">
                                                    <h4 className="text-xl font-black text-slate-900 dark:text-white">Latest Payments</h4>
                                                    <button className="text-primary text-[10px] font-black uppercase tracking-widest hover:underline cursor-pointer">View All</button>
                                                </div>
                                                <div className="overflow-x-auto -mx-8 px-8">
                                                    <table className="w-full text-left">
                                                        <thead>
                                                            <tr className="text-[10px] font-black text-slate-400 uppercase tracking-[2px] border-b border-slate-100 dark:border-white/5">
                                                                <th className="pb-4 px-2">Transaction ID</th>
                                                                <th className="pb-4 px-2">Method</th>
                                                                <th className="pb-4 px-2 text-right">Amount</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody className="divide-y divide-slate-50 dark:divide-white/5">
                                                            {payments.slice(0, 5).map(pay => (
                                                                <tr key={pay._id} className="group hover:bg-slate-50/50 dark:hover:bg-white/5 transition-colors">
                                                                    <td className="py-4 px-2 flex items-center gap-3">
                                                                        <div className={`size-1.5 rounded-full ${pay.status === 'success' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                                                                        <span className="text-xs font-black text-slate-900 dark:text-white tracking-widest">{pay.id}</span>
                                                                    </td>
                                                                    <td className="py-4 px-2 text-sm font-bold text-slate-600 dark:text-slate-400">{pay.method}</td>
                                                                    <td className={`py-4 px-2 text-right text-sm font-black ${pay.status === 'success' ? 'text-emerald-500' : 'text-slate-900 dark:text-white'}`}>{pay.amount}</td>
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* ORDERS TAB (Dynamic) */}
                            {activeTab === 'orders' && (
                                <AdminOrderManagement
                                    orders={orders}
                                    loading={loading}
                                    updateOrderStatus={updateOrderStatus}
                                />
                            )}

                            {activeTab === 'customers' && (
                                <AdminCustomerManagement />
                            )}

                            {activeTab === 'collections' && <AdminCollectionManagement />}

                            {activeTab === 'appointments' && <AdminAppointmentManagement />}

                            {activeTab === 'policies' && <AdminPolicyManagement />}

                            {activeTab === 'coupons' && <AdminCouponManagement />}

                            {activeTab === 'settings' && <AdminSettings />}

                            {activeTab === 'profile' && <AdminProfile />}

                            {activeTab === 'products' && (() => {
                                const totalPages = Math.ceil(products.length / inventoryItemsPerPage);
                                const indexOfLastItem = inventoryCurrentPage * inventoryItemsPerPage;
                                const indexOfFirstItem = indexOfLastItem - inventoryItemsPerPage;
                                const currentProducts = products.slice(indexOfFirstItem, indexOfLastItem);

                                return (
                                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
                                        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                                            <div>
                                                <h1 className="text-4xl font-black text-slate-900 dark:text-white leading-tight tracking-tight">Inventory Management</h1>
                                                <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">Tracking {products.length.toLocaleString()} luxury jewelry pieces across all collections.</p>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <button onClick={() => setActiveTab('categories')} className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 rounded-2xl text-[11px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10 transition-all cursor-pointer shadow-sm">
                                                    <span className="material-symbols-outlined text-[18px]">category</span>
                                                    Filter by Category
                                                </button>
                                                <button className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 rounded-2xl text-[11px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10 transition-all cursor-pointer shadow-sm">
                                                    <span className="material-symbols-outlined text-[18px]">sort</span>
                                                    Sort by Stock
                                                </button>
                                            </div>
                                        </div>

                                        {/* Image 2 Accurate Stats Cards */}
                                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                                            <div className="p-8 rounded-[40px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm relative overflow-hidden group">
                                                <div className="flex items-center gap-4 mb-4">
                                                    <div className="size-10 rounded-2xl bg-orange-100/50 dark:bg-orange-500/10 flex items-center justify-center text-orange-600">
                                                        <span className="material-symbols-outlined text-[20px]">inventory_2</span>
                                                    </div>
                                                    <span className="text-[10px] font-black text-green-500 bg-green-100 dark:bg-green-500/10 px-2 py-0.5 rounded-full">+2.4%</span>
                                                </div>
                                                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Total Stock Items</p>
                                                <h3 className="text-3xl font-black text-slate-900 dark:text-white">{products.length.toLocaleString()}</h3>
                                            </div>

                                            <div className="p-8 rounded-[40px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm relative overflow-hidden">
                                                <div className="flex items-center gap-4 mb-4">
                                                    <div className="size-10 rounded-2xl bg-amber-100/50 dark:bg-amber-500/10 flex items-center justify-center text-amber-600">
                                                        <span className="material-symbols-outlined text-[20px]">warning</span>
                                                    </div>
                                                </div>
                                                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Low Stock Alerts</p>
                                                <div className="flex items-baseline gap-3">
                                                    <h3 className="text-3xl font-black text-slate-900 dark:text-white">18</h3>
                                                    <span className="text-[9px] font-bold text-orange-600 uppercase tracking-widest">Under 5 units</span>
                                                </div>
                                            </div>

                                            <div className="p-8 rounded-[40px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm relative overflow-hidden">
                                                <div className="flex items-center gap-4 mb-4">
                                                    <div className="size-10 rounded-2xl bg-red-100/50 dark:bg-red-500/10 flex items-center justify-center text-red-600">
                                                        <span className="material-symbols-outlined text-[20px]">cancel</span>
                                                    </div>
                                                    <span className="text-[10px] font-black text-red-500 bg-red-100 dark:bg-red-500/10 px-2 py-0.5 rounded-full">-2 units</span>
                                                </div>
                                                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Out of Stock</p>
                                                <h3 className="text-3xl font-black text-slate-900 dark:text-white">5</h3>
                                            </div>

                                            <div className="p-8 rounded-[40px] bg-primary text-white shadow-2xl shadow-primary/30 relative overflow-hidden group">
                                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
                                                <div className="flex items-center gap-4 mb-4 relative z-10">
                                                    <div className="size-10 rounded-2xl bg-white/20 flex items-center justify-center text-white backdrop-blur-md">
                                                        <span className="material-symbols-outlined text-[20px]">payments</span>
                                                    </div>
                                                    <span className="text-[10px] font-black text-white/80 bg-white/10 px-2 py-0.5 rounded-full border border-white/20">+12%</span>
                                                </div>
                                                <p className="text-white/70 text-[10px] font-black uppercase tracking-widest mb-1 relative z-10">Total Inventory Value</p>
                                                <h3 className="text-3xl font-black relative z-10">₹45,200 <span className="text-sm font-bold opacity-60 ml-1">K</span></h3>
                                            </div>
                                        </div>

                                        {/* Redesigned Inventory Table */}
                                        <div className="bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 rounded-[48px] shadow-sm overflow-hidden flex flex-col">
                                            <div className="flex flex-col sm:flex-row justify-between items-center p-10 border-b border-slate-50 dark:border-white/5 gap-6">
                                                <div className="flex items-center gap-6">
                                                    <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-50 dark:bg-white/5 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-all">
                                                        <span className="material-symbols-outlined text-[18px]">filter_alt</span>
                                                        Filter by Category
                                                    </button>
                                                    <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-50 dark:bg-white/5 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-all">
                                                        <span className="material-symbols-outlined text-[18px]">sort_by_alpha</span>
                                                        Sort by Stock
                                                    </button>
                                                </div>
                                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Showing <span className="text-slate-900 dark:text-white">{indexOfFirstItem + 1} to {Math.min(indexOfLastItem, products.length)}</span> of {products.length} items</p>
                                            </div>

                                            <div className="overflow-x-auto">
                                                <table className="w-full text-left border-collapse">
                                                    <thead>
                                                        <tr className="text-[9px] font-black text-slate-400 uppercase tracking-[2px] border-b border-slate-50 dark:border-white/5">
                                                            <th className="px-10 py-6">Product</th>
                                                            {/* <th className="px-10 py-6">Metal Type</th> */}
                                                            <th className="px-10 py-6">Category</th>
                                                            <th className="px-10 py-6">Stock Level</th>
                                                            <th className="px-10 py-6">Unit Price</th>
                                                            <th className="px-10 py-6">Status</th>
                                                            <th className="px-10 py-6 text-center">Actions</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-slate-50 dark:divide-white/5">
                                                        {currentProducts.map(product => {
                                                            const stockPercentage = Math.min((product.stock / 20) * 100, 100);
                                                            const prodCategory = categories.find(c => c._id === (product.categoryId?._id || product.categoryId));

                                                            return (
                                                                <tr key={product._id} className="hover:bg-slate-50/50 dark:hover:bg-white/5 transition-all group">
                                                                    <td className="px-10 py-6">
                                                                        <div className="flex items-center gap-4">
                                                                            <div className="size-14 rounded-2xl bg-slate-100 dark:bg-white/5 overflow-hidden border border-slate-100 dark:border-white/10 group-hover:border-primary/30 transition-all flex items-center justify-center p-1">
                                                                                {product.images?.[0] ? <img src={product.images[0]} className="size-full object-cover rounded-xl" /> : <span className="material-symbols-outlined text-slate-400">diamond</span>}
                                                                            </div>
                                                                            <p className="text-sm font-black text-slate-900 dark:text-white group-hover:text-primary transition-colors">{product.name}</p>
                                                                        </div>
                                                                    </td>
                                                                    {/* <td className="px-10 py-6 text-[10px] font-bold text-slate-400 tracking-widest uppercase">
                                                                        {product.metalType}
                                                                        {product.metalType}
                                                                        </td> */}
                                                                    <td className="px-10 py-6">
                                                                        <span className="px-3 py-1 bg-slate-50 dark:bg-white/5 text-slate-500 text-[9px] font-black uppercase tracking-[1px] rounded-lg border border-slate-100 dark:border-white/10">{prodCategory?.name || 'GENERIC'}</span>
                                                                    </td>
                                                                    <td className="px-10 py-6">
                                                                        <div className="w-32 space-y-2">
                                                                            <div className="flex justify-between items-center text-[9px] font-black uppercase italic tracking-widest text-emerald-500">
                                                                                <span>{product.stock} units</span>
                                                                            </div>
                                                                            <div className="h-1.5 w-full bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                                                                                <div className={`h-full transition-all duration-1000 ${product.stock > 10 ? 'bg-emerald-500' : product.stock > 0 ? 'bg-orange-500' : 'bg-red-500'}`} style={{ width: `${stockPercentage}%` }}></div>
                                                                            </div>
                                                                        </div>
                                                                    </td>
                                                                    <td className="px-10 py-6 text-sm font-black text-slate-900 dark:text-white">₹{product.price?.toLocaleString()}</td>
                                                                    <td className="px-10 py-6">
                                                                        <div className="flex items-center gap-2">
                                                                            <div className={`size-1.5 rounded-full ${product.stock > 0 ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`}></div>
                                                                            <span className={`text-[9px] font-black uppercase tracking-widest ${product.stock > 0 ? 'text-emerald-500' : 'text-red-500'}`}>{product.stock > 0 ? 'Active' : 'Out of Stock'}</span>
                                                                        </div>
                                                                    </td>
                                                                    <td className="px-10 py-6 text- flex">
                                                                        <button onClick={() => openEditProduct(product)} className="p-2 text-slate-400 hover:text-primary transition-all">
                                                                            <span className="material-symbols-outlined text-[20px]">more_horiz</span>
                                                                        </button>
                                                                        <button
                                                                            onClick={() => handleDelete(product._id)}
                                                                            className="p-2 text-red-400 hover:text-red-600"
                                                                        >
                                                                            <span className="material-symbols-outlined">delete</span>
                                                                        </button>
                                                                    </td>
                                                                </tr>
                                                            );
                                                        })}
                                                    </tbody>
                                                </table>
                                            </div>

                                            {/* Pagination Implementation */}
                                            <div className="flex items-center justify-between p-10 bg-slate-50/30 dark:bg-white/[0.02]">
                                                <button onClick={() => setInventoryCurrentPage(p => Math.max(1, p - 1))} disabled={inventoryCurrentPage === 1} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary disabled:opacity-20 transition-all cursor-pointer">
                                                    <span className="material-symbols-outlined text-[18px]">west</span>
                                                    Previous
                                                </button>
                                                <div className="flex items-center gap-3">
                                                    {[...Array(totalPages)].map((_, i) => (
                                                        <button key={i} onClick={() => setInventoryCurrentPage(i + 1)} className={`size-10 rounded-2xl text-xs font-black transition-all ${inventoryCurrentPage === i + 1 ? 'bg-primary text-white shadow-xl shadow-primary/30' : 'bg-white dark:bg-white/5 text-slate-400 hover:bg-slate-50 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white'}`}>
                                                            {i + 1}
                                                        </button>
                                                    ))}
                                                </div>
                                                <button onClick={() => setInventoryCurrentPage(p => Math.min(totalPages, p + 1))} disabled={inventoryCurrentPage === totalPages} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary disabled:opacity-20 transition-all cursor-pointer">
                                                    Next
                                                    <span className="material-symbols-outlined text-[18px]">east</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })()}

                            {activeTab === 'reports' && (
                                <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
                                    {/* Reports Header */}
                                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
                                        <div>
                                            <h1 className="text-4xl font-black text-slate-900 dark:text-white leading-tight tracking-tight">Intelligence & Diagnostics</h1>
                                            <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">Real-time analytical breakdown of Radhe Jewels global performance.</p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="flex bg-slate-100 dark:bg-white/5 p-1 rounded-2xl border border-slate-200 dark:border-white/10">
                                                <button className="px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest bg-white dark:bg-obsidian text-primary shadow-lg shadow-primary/5 transition-all">24 Hours</button>
                                                <button className="px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-600 dark:hover:text-white transition-all">7 Days</button>
                                                <button className="px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-600 dark:hover:text-white transition-all">30 Days</button>
                                            </div>
                                            <button className="size-12 bg-primary text-white rounded-[20px] flex items-center justify-center shadow-2xl shadow-primary/30 hover:scale-110 active:scale-95 transition-all">
                                                <span className="material-symbols-outlined text-[24px]">download</span>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Top Analytics Cards */}
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                        {/* Market Dominance Chart Mockup */}
                                        <div className="p-10 rounded-[48px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm relative overflow-hidden group">
                                            <div className="flex justify-between items-start mb-10">
                                                <div>
                                                    <p className="text-[10px] font-black text-primary uppercase tracking-[3px] mb-2">Revenue Velocity</p>
                                                    <h3 className="text-3xl font-black text-slate-900 dark:text-white">Market Dominance</h3>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-2xl font-black text-emerald-500">+12.4%</p>
                                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">VS Last Period</p>
                                                </div>
                                            </div>

                                            {/* SVG Chart Visualization */}
                                            <div className="h-48 flex items-end gap-3 mb-6">
                                                {[45, 60, 40, 85, 55, 75, 90, 65, 80, 50, 70, 95].map((h, i) => (
                                                    <div key={i} className="flex-1 flex flex-col items-center group/bar">
                                                        <div
                                                            className={`w-full rounded-t-xl transition-all duration-1000 ${i === 6 ? 'bg-primary shadow-xl shadow-primary/30 h-[90%]' : 'bg-slate-100 dark:bg-white/5 h-[' + h + '%] group-hover/bar:bg-primary/20'}`}
                                                            style={{ height: `${h}%` }}
                                                        ></div>
                                                        <span className="text-[8px] font-black text-slate-400 mt-4 opacity-0 group-hover/bar:opacity-100 transition-opacity uppercase tracking-widest">H{i + 1}</span>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="flex justify-between items-center pt-8 border-t border-slate-50 dark:border-white/5">
                                                <div className="flex gap-8">
                                                    <div className="flex items-center gap-2">
                                                        <div className="size-2 rounded-full bg-primary"></div>
                                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Revenue</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <div className="size-2 rounded-full bg-slate-200 dark:bg-white/10"></div>
                                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Target</span>
                                                    </div>
                                                </div>
                                                <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline cursor-pointer">Deep Analysis</button>
                                            </div>
                                        </div>

                                        {/* Category Performance Grid */}
                                        <div className="p-10 rounded-[48px] bg-slate-900 border border-white/5 text-white relative overflow-hidden group">
                                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                                            <div className="mb-8">
                                                <p className="text-[10px] font-black text-primary uppercase tracking-[3px] mb-2">Inventory Intelligence</p>
                                                <h3 className="text-3xl font-black">Category Performance</h3>
                                            </div>

                                            <div className="space-y-6">
                                                {[
                                                    { name: 'Diamond Rings', share: 45, val: '₹12.4M', trend: 'up' },
                                                    { name: 'Gold Necklaces', share: 28, val: '₹8.2M', trend: 'up' },
                                                    { name: 'Bridal Sets', share: 15, val: '₹4.1M', trend: 'down' },
                                                    { name: 'Bangles & Bracelets', share: 12, val: '₹3.6M', trend: 'up' }
                                                ].map((cat, i) => (
                                                    <div key={i} className="group/row cursor-pointer">
                                                        <div className="flex justify-between items-center mb-2">
                                                            <div className="flex items-center gap-3">
                                                                <span className="text-xs font-black uppercase tracking-widest group-hover/row:text-primary transition-colors">{cat.name}</span>
                                                                <span className={`material-symbols-outlined text-sm ${cat.trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
                                                                    {cat.trend === 'up' ? 'trending_up' : 'trending_down'}
                                                                </span>
                                                            </div>
                                                            <span className="text-xs font-black font-mono">{cat.val}</span>
                                                        </div>
                                                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                                            <div
                                                                className="h-full bg-primary rounded-full group-hover/row:brightness-125 transition-all duration-1000"
                                                                style={{ width: `${cat.share}%` }}
                                                            ></div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Performance Metrics Grid */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                        {[
                                            { label: 'Conversion Rate', value: '4.82%', icon: 'bolt', trend: '+0.5%', color: 'primary' },
                                            { label: 'Avg. Order Value', value: '₹42,500', icon: 'payments', trend: '+12%', color: 'emerald' },
                                            { label: 'Client Retention', value: '78.4%', icon: 'verified_user', trend: '-2.1%', color: 'blue' },
                                            { label: 'Digital Traffic', value: '245k', icon: 'ads_click', trend: '+15%', color: 'rose' }
                                        ].map((metric, i) => (
                                            <div key={i} className="p-8 rounded-[40px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm hover:shadow-2xl hover:shadow-primary/5 transition-all group relative overflow-hidden">
                                                <div className={`size-12 rounded-[20px] bg-${metric.color === 'primary' ? 'primary' : metric.color}-500/10 flex items-center justify-center text-${metric.color === 'primary' ? 'primary' : metric.color}-500 mb-6 group-hover:bg-primary group-hover:text-white transition-all`}>
                                                    <span className="material-symbols-outlined text-2xl">{metric.icon}</span>
                                                </div>
                                                <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-1">{metric.value}</h3>
                                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">{metric.label}</p>
                                                <div className="flex items-center gap-2">
                                                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${metric.trend.startsWith('+') ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50'}`}>
                                                        {metric.trend}
                                                    </span>
                                                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Growth Index</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Actionable Intelligence Widgets */}
                                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                        <div className="lg:col-span-2 p-10 rounded-[48px] bg-gradient-to-br from-indigo-600 to-indigo-900 text-white relative overflow-hidden group shadow-2xl shadow-indigo-500/20">
                                            <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -mr-40 -mt-40 blur-3xl opacity-50"></div>
                                            <div className="relative z-10">
                                                <div className="flex items-center gap-3 mb-6">
                                                    <div className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[9px] font-black uppercase tracking-[2px]">AI Suggestion</div>
                                                    <div className="px-3 py-1 bg-emerald-500/40 backdrop-blur-md rounded-full text-[9px] font-black uppercase tracking-[2px]">Optimization Active</div>
                                                </div>
                                                <h3 className="text-3xl font-black mb-4">Re-Stock Intelligence: Bridal Gold Collection</h3>
                                                <p className="text-base font-medium opacity-80 max-w-xl leading-relaxed">Based on predictive analysis for the upcoming wedding season (Nov-Dec), increasing inventory of "Antique Jhumkas" and "Meenakari Sets" by 25% is recommended to meet projected demand velocity.</p>
                                                <button className="mt-8 px-8 py-4 bg-white text-indigo-900 rounded-[20px] text-[10px] font-black uppercase tracking-[3px] hover:scale-105 active:scale-95 transition-all shadow-xl">Execute Strategy</button>
                                            </div>
                                        </div>

                                        <div className="p-10 rounded-[48px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm flex flex-col justify-between">
                                            <div>
                                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[3px] mb-4">Risk Monitoring</p>
                                                <h3 className="text-2xl font-black text-slate-900 dark:text-white leading-tight">Elite Customer Churn Index</h3>
                                            </div>

                                            <div className="relative size-40 mx-auto my-6 flex items-center justify-center">
                                                <svg className="size-full transform -rotate-90">
                                                    <circle cx="80" cy="80" r="70" className="stroke-slate-100 dark:stroke-white/5 fill-none" strokeWidth="12" />
                                                    <circle cx="80" cy="80" r="70" className="stroke-primary fill-none transition-all duration-1000" strokeWidth="12" strokeDasharray="440" strokeDashoffset="400" strokeLinecap="round" />
                                                </svg>
                                                <div className="absolute text-center">
                                                    <p className="text-3xl font-black text-slate-900 dark:text-white">Low</p>
                                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Risk Level</p>
                                                </div>
                                            </div>

                                            <p className="text-xs font-bold text-center text-slate-400 italic">"Client engagement metrics are at their 12-month peak."</p>
                                        </div>
                                    </div>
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

            {/* Product Modal (Image 3 Side-by-Side) */}
            {showProductModal && (
                <div className="fixed inset-0 bg-slate-900/60 z-[100] flex items-center justify-center p-4 backdrop-blur-md overflow-y-auto">
                    <div className="bg-white dark:bg-obsidian border border-white/10 rounded-[48px] max-w-5xl w-full shadow-2xl overflow-hidden flex flex-col lg:flex-row animate-in zoom-in-95 duration-500 my-8">
                        {/* Left Side: Product Visuals */}
                        <div className="lg:w-2/5 bg-slate-50 dark:bg-white/[0.03] p-12 border-r border-slate-100 dark:border-white/5 flex flex-col gap-8">
                            <div className="flex justify-between items-center">
                                <h3 className="text-2xl font-black text-slate-900 dark:text-white">Product Gallery</h3>
                                <button onClick={() => setShowProductModal(false)} className="size-10 rounded-full border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-400 hover:text-red-500 transition-all cursor-pointer">
                                    <span className="material-symbols-outlined">close</span>
                                </button>
                            </div>

                            <div
                                onClick={() => fileInputRef.current.click()}
                                className="aspect-square rounded-[32px] bg-white dark:bg-obsidian border-2 border-dashed border-slate-200 dark:border-white/10 flex flex-col items-center justify-center p-4 group hover:border-primary transition-all cursor-pointer relative overflow-hidden"
                            >
                                <input
                                    type="file"
                                    accept="image/*"
                                    ref={fileInputRef}
                                    style={{ display: "none" }}
                                    onChange={(e) => {
                                        const file = e.target.files[0];

                                        if (file) {
                                            setProductForm({
                                                ...productForm,
                                                imageFile: file,
                                                imageUrl: URL.createObjectURL(file) // preview ke liye
                                            });
                                        }
                                    }}
                                />
                                {productForm.imageUrl || (productForm.images && productForm.images[0]) ? (
                                    <img src={productForm.imageUrl || productForm.images[0]} className="size-full object-contain p-4" />
                                ) : (
                                    <>
                                        <div className="size-16 rounded-3xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                            <span className="material-symbols-outlined text-[32px]">cloud_upload</span>
                                        </div>
                                        <p className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest">Upload Master Asset</p>
                                        <p className="text-[10px] text-slate-400 mt-2 font-bold">PNG or JPEG • Max 5MB</p>
                                    </>
                                )}
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="aspect-square rounded-2xl bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 flex items-center justify-center text-slate-300 hover:border-primary transition-all cursor-pointer">
                                        <span className="material-symbols-outlined">add</span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-auto p-6 bg-primary/5 rounded-3xl border border-primary/10">
                                <p className="text-[10px] font-black text-primary uppercase tracking-[2px] mb-2 text-center">AI Optimization</p>
                                <p className="text-[10px] text-slate-500 font-bold text-center leading-relaxed italic">Background removal and color correction will be applied automatically upon upload.</p>
                            </div>
                        </div>

                        {/* Right Side: Specifications */}
                        <div className="lg:w-3/5 p-12 overflow-y-auto max-h-[85vh]">
                            <div className="mb-10">
                                <p className="text-[11px] font-black text-primary uppercase tracking-[3px] mb-2">{editProductId ? 'Edition Mode' : 'Product Registry'}</p>
                                <h1 className="text-4xl font-black text-slate-900 dark:text-white">Design Details</h1>
                            </div>

                            <form onSubmit={handleProductSubmit} className="space-y-8">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="col-span-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Product Identity</label>
                                        <input required type="text" placeholder="e.g. Victorian Diamond Solitaire" value={productForm.name} onChange={e => setProductForm({ ...productForm, name: e.target.value })} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl px-5 py-4 text-sm font-bold outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all shadow-sm" />
                                    </div>

                                    <div>
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Collection</label>
                                        <select required value={productForm.categoryId} onChange={e => setProductForm({ ...productForm, categoryId: e.target.value })} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl px-5 py-4 text-sm font-bold outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all shadow-sm">
                                            <option value="">Select Category</option>
                                            {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Market Valuation (₹)</label>
                                        <input required type="number" step="0.01" placeholder="2,50,000" value={productForm.price} onChange={e => setProductForm({ ...productForm, price: e.target.value })} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl px-5 py-4 text-sm font-bold outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all shadow-sm" />
                                    </div>

                                    {/* <div className="col-span-2 grid grid-cols-3 gap-4">
                                        <div>
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block text-center">Metal</label>
                                            <input required type="text" placeholder="18K Gold" value={productForm.metalType} onChange={e => setProductForm({ ...productForm, metalType: e.target.value })} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl px-3 py-4 text-xs font-bold text-center outline-none focus:border-primary shadow-sm" />
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block text-center">Purity</label>
                                            <input required type="text" placeholder="VVS1" value={productForm.purity} onChange={e => setProductForm({ ...productForm, purity: e.target.value })} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl px-3 py-4 text-xs font-bold text-center outline-none focus:border-primary shadow-sm" />
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block text-center">Weight (g)</label>
                                            <input required type="number" step="0.1" placeholder="4.5" value={productForm.weight} onChange={e => setProductForm({ ...productForm, weight: e.target.value })} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl px-3 py-4 text-xs font-bold text-center outline-none focus:border-primary shadow-sm" />
                                        </div>
                                    </div> */}

                                    <div className="col-span-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Stock Allocation</label>
                                        <div className="flex items-center gap-6 p-6 bg-slate-50 dark:bg-white/5 rounded-[32px] border border-slate-100 dark:border-white/10 shadow-sm">
                                            <div className="flex-1">
                                                <input required type="range" min="0" max="100" value={productForm.stock} onChange={e => setProductForm({ ...productForm, stock: e.target.value })} className="w-full accent-primary h-1.5 bg-slate-200 rounded-full" />
                                            </div>
                                            <div className="px-6 py-2 bg-white dark:bg-obsidian border border-slate-100 dark:border-white/10 rounded-xl">
                                                <span className="text-lg font-black text-primary">{productForm.stock || 0}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-span-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Product Narrative</label>
                                        <textarea required rows="3" placeholder="Describe the artisan craft and story behind this piece..." value={productForm.description} onChange={e => setProductForm({ ...productForm, description: e.target.value })} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-3xl px-6 py-5 text-sm font-bold outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all resize-none shadow-sm"></textarea>
                                    </div>

                                    <div className="col-span-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Image URL (Primary)</label>
                                        <input type="text" placeholder="/images/ring.png" value={productForm.imageUrl} onChange={e => setProductForm({ ...productForm, imageUrl: e.target.value })} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl px-5 py-4 text-sm font-bold outline-none focus:border-primary transition-all shadow-sm" />
                                    </div>
                                </div>

                                <div className="flex gap-4 pt-10">
                                    <button type="button" onClick={() => setShowProductModal(false)} className="px-10 py-5 rounded-3xl text-sm font-black text-slate-400 uppercase tracking-widest hover:text-red-500 transition-all cursor-pointer">Discard</button>
                                    <button type="submit" className="flex-1 bg-primary text-white py-5 rounded-3xl text-sm font-black uppercase tracking-[3px] shadow-2xl shadow-primary/30 hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer">
                                        {editProductId ? 'Commit Design' : 'Authorize Publication'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
