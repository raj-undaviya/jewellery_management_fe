import React, { useContext, useEffect, useRef, useState } from 'react';
import { userAPI } from '../services/api';

export default function AdminCustomerManagement() {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;
    const [showAddModal, setShowAddModal] = useState(false);
    const [newUser, setNewUser] = useState({ firstName: '', lastName: '', email: '', role: '' });
    const hasFetched = useRef(false);
    const [editUser, setEditUser] = useState(null);
    const [showEditModal, setShowEditModal] = useState(false);
    const [userToDelete, setUserToDelete] = useState(null);

    const openEditModal = (user) => {
        setEditUser(user);
        setShowEditModal(true);
    };

    const handleUpdateUser = async () => {
        try {
            await userAPI.updateUser(editUser._id, editUser);

            setUsers(prev =>
                prev.map(u => (u._id === editUser._id ? editUser : u))
            );

            setShowEditModal(false);

        } catch (err) {
            console.error("Update Error:", err);
        }
    };

    const [users, setUsers] = useState([]);
    const [isLoading, setLoading] = useState(true); // ✅ rename

    // ✅ FETCH USERS
    const getAllUsers = async () => {
        try {
            const res = await userAPI.getAllUsers();
            console.log("API RESPONSE 👉", res.data.data.data); // 👈 IMPORTANT

            setUsers(res?.data?.data?.data || []);

        } catch (err) {
            console.error("Fetch Users Error:", err);
        } finally {
            setLoading(false);
        }
    };

    // ✅ DELETE USER
    // const deleteUser = async (id) => {
    //     try {
    //         await userAPI.deleteUser(id);

    //         // remove from UI
    //         setUsers(prev => prev.filter(user => user._id !== id));

    //     } catch (err) {
    //         console.error("Delete Error:", err);
    //     }
    // };

    const handleAddUser = async () => {
        try {
            await userAPI.addUser({
                name: `${newUser.firstName} ${newUser.lastName}`.trim(),
                email: newUser.email,
                role: newUser.role,
                password: 'defaultPassword123'
            });
            setShowAddModal(false);
            setNewUser({ firstName: '', lastName: '', email: '', role: '' });
            getAllUsers();
        } catch (err) {
            console.error("Add User Error:", err);
            alert("Error creating user");
        }
    };

    // ✅ LOAD DATA
    useEffect(() => {
        if (hasFetched.current) return; // ✅ only one call
        hasFetched.current = true;
        getAllUsers();
    }, []);

    const toggleStatus = async (user) => {
        try {
            await userAPI.updateUser(user._id, {
                is_active: !user.is_active
            });

            setUsers(prev =>
                prev.map(u =>
                    u._id === user._id ? { ...u, is_active: !u.is_active } : u
                )
            );

        } catch (err) {
            console.error("Toggle Error:", err);
        }
    };

    const confirmDeleteUser = (user) => {
        setUserToDelete(user);
    };

    const handleDeleteUser = async () => {
        if (!userToDelete) return;
        try {
            await userAPI.deleteUser(userToDelete._id);
            setUsers(prev => prev.filter(user => user._id !== userToDelete._id));
            setUserToDelete(null);
        } catch (err) {
            console.error("Delete Error:", err);
        }
    };

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    // const currentCustomers = users.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(users.length / itemsPerPage);

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center p-20 gap-4">
                <div className="size-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                <p className="text-primary font-black uppercase tracking-widest text-xs">Syncing Client Vault...</p>
            </div>
        );
    }

    const safeUsers = Array.isArray(users) ? users : [];
    const currentCustomers = safeUsers.slice(indexOfFirstItem, indexOfLastItem);

    const stats = [
        { label: 'Verified Profiles', value: safeUsers.length, icon: 'shield_person', progress: 94, color: 'primary' },
        { label: 'Acquisition Rate', value: '+18.4%', icon: 'trending_up', progress: 62, color: 'emerald' },
        { label: 'Elite Members', value: '124', icon: 'diamond', progress: 15, color: 'blue' },
        { label: 'Churn Probability', value: '1.2%', icon: 'waves', progress: 8, color: 'rose' },
    ];

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 dark:text-white leading-tight tracking-tight">Client Intelligence</h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">Curation and behavioral analysis of the Radhe Jewels elite base.</p>
                </div>
                <div className="flex items-center gap-4">
                    <button className="flex items-center gap-3 px-8 py-4 bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 rounded-[24px] text-[10px] font-black uppercase tracking-[2px] text-slate-600 dark:text-slate-300 hover:shadow-xl transition-all cursor-pointer group">
                        <span className="material-symbols-outlined text-[20px] group-hover:rotate-12 transition-transform">database</span>
                        Export CRM
                    </button>
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-[24px] text-[10px] font-black uppercase tracking-[2px] shadow-2xl shadow-primary/30 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                    >
                        <span className="material-symbols-outlined text-[20px]">person_add</span>
                        Add New User
                    </button>
                </div>
            </div>

            {/* Premium Stats Grid (Image 5 Style) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="p-8 rounded-[40px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm hover:shadow-2xl hover:shadow-primary/5 transition-all group relative overflow-hidden">
                        <div className={`absolute top-0 right-0 w-24 h-24 bg-${stat.color === 'primary' ? 'primary' : stat.color}-500/5 rounded-bl-[80px] -mr-8 -mt-8`}></div>

                        <div className="flex justify-between items-start mb-6 relative z-10">
                            <div className={`size-12 rounded-[20px] bg-${stat.color === 'primary' ? 'primary' : stat.color}-500/10 flex items-center justify-center text-${stat.color === 'primary' ? 'primary' : stat.color}-500 group-hover:bg-primary group-hover:text-white transition-all`}>
                                <span className="material-symbols-outlined text-2xl">{stat.icon}</span>
                            </div>
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Status: OK</span>
                        </div>

                        <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-1">{stat.value}</h3>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">{stat.label}</p>

                        <div className="space-y-2">
                            <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                <span>Index</span>
                                <span className={stat.progress < 20 ? 'text-primary' : 'text-emerald-500'}>{stat.progress}%</span>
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

            {/* Portfolio Table Section */}
            <div className="bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 rounded-[48px] shadow-sm overflow-hidden flex flex-col">
                <div className="p-10 border-b border-slate-50 dark:border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h2 className="text-2xl font-black text-slate-900 dark:text-white">Client Portfolio</h2>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Verified Acquisition Records</p>
                    </div>
                    <div className="flex gap-4 w-full md:w-auto">
                        <div className="relative flex-1 md:w-80">
                            <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                            <input type="text" placeholder="Search by UID, Name or Email..." className="w-full pl-14 pr-6 py-4 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-[13px] font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white" />
                        </div>
                        <button className="size-14 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-slate-400 flex items-center justify-center hover:text-primary transition-all shadow-sm">
                            <span className="material-symbols-outlined">filter_alt</span>
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="text-[10px] font-black text-slate-400 uppercase tracking-[3px] border-b border-slate-50 dark:border-white/5 bg-slate-50/30 dark:bg-white/[0.01]">
                                <th className="px-10 py-6">Client Profile</th>
                                <th className="px-10 py-6">Intelligence Details</th>
                                <th className="px-10 py-6">Registry Date</th>
                                <th className="px-10 py-6 text-center">Membership Tier</th>
                                <th className="px-10 py-6 text-center">Reference</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 dark:divide-white/5">
                            {/* {currentCustomers.map(customer => {
                                const userName = customer.name || 'Anonymous Client';
                                const initials = userName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
                                const colorIndex = userName.length % 5;
                                const colors = [
                                    'bg-blue-500/10 text-blue-500',
                                    'bg-emerald-500/10 text-emerald-500',
                                    'bg-amber-500/10 text-amber-500',
                                    'bg-purple-500/10 text-purple-500',
                                    'bg-rose-500/10 text-rose-500'
                                ];

                                return (
                                    <tr key={customer._id} className="hover:bg-slate-50/50 dark:hover:bg-white/[0.02] transition-colors group">
                                        <td className="px-10 py-7">
                                            <div className="flex items-center gap-5">
                                                <div className={`size-12 rounded-[20px] flex items-center justify-center text-[11px] font-black border-2 border-white dark:border-obsidian shadow-sm group-hover:scale-110 transition-transform ${colors[colorIndex]}`}>
                                                    {initials}
                                                </div>
                                                <div className="flex flex-col gap-0.5">
                                                    <p className="text-[15px] font-black text-slate-900 dark:text-white group-hover:text-primary transition-colors">{userName}</p>
                                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">UID: {customer._id.substring(customer._id.length - 8).toUpperCase()}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-7">
                                            <div className="flex flex-col gap-1">
                                                <div className="flex items-center gap-2">
                                                    <span className="material-symbols-outlined text-[14px] text-slate-300">mail</span>
                                                    <p className="text-[13px] font-bold text-slate-600 dark:text-slate-300">{customer.email}</p>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className="material-symbols-outlined text-[14px] text-slate-300">call</span>
                                                    <p className="text-[11px] font-medium text-slate-400">{customer.phone || 'Private Record'}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-7">
                                            <p className="text-[12px] font-black text-slate-900 dark:text-white tracking-[1px]">
                                                {new Date(customer.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                            </p>
                                        </td>
                                        <td className="px-10 py-7 text-center">
                                            <span className={`text-[9px] font-black uppercase tracking-[2px] px-4 py-2 rounded-xl border ${customer.role === 'Admin' ? 'text-primary bg-primary/10 border-primary/20' : 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20'}`}>
                                                {customer.role === 'Admin' ? 'ELITE ADMIN' : 'VERIFIED CLIENT'}
                                            </span>
                                        </td>
                                        <div className="flex justify-center gap-2">
                                            <button
                                                onClick={() => deleteUser(customer._id)}
                                                className="size-10 flex items-center justify-center rounded-xl bg-red-50 text-red-500 hover:bg-red-100"
                                            >
                                                <span className="material-symbols-outlined text-[18px]">delete</span>
                                            </button>
                                        </div>
                                    </tr>
                                );
                            })} */}
                            {currentCustomers.map((customer) => {
                                const fullName = `${customer.first_name || ''} ${customer.last_name || ''}`.trim();

                                return (
                                    <tr key={customer._id} className="hover:bg-slate-50/50 transition">

                                        {/* ✅ Client Profile (First + Last Name) */}
                                        <td className="px-10 py-7">
                                            <p className="font-bold">{fullName || 'No Name'}</p>
                                        </td>

                                        {/* ✅ Intelligence Details (Email + Username) */}
                                        <td className="px-10 py-7">
                                            <p className="text-sm">{customer.email}</p>
                                            <p className="text-xs text-gray-400">{customer.username}</p>
                                        </td>

                                        {/* ✅ Registry Date → Phone Number */}
                                        <td className="px-10 py-7">
                                            <p>{customer.phonenumber}</p>
                                        </td>

                                        {/* ✅ Membership Tier → Active/Deactivate Switch */}
                                        <td className="px-10 py-7 text-center">
                                            <label className="flex items-center justify-center cursor-not-allowed opacity-50" title="Disabled for now">
                                                <input
                                                    type="checkbox"
                                                    checked={customer.is_active || false}
                                                    disabled
                                                    className="sr-only peer"
                                                />
                                                <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green-500 relative">
                                                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition peer-checked:translate-x-5"></div>
                                                </div>
                                            </label>
                                        </td>

                                        {/* ✅ Actions (Update + Delete) */}
                                        <td className="px-10 py-7 text-center">
                                            <div className="flex justify-center gap-3">

                                                {/* UPDATE */}
                                                <button
                                                    onClick={() => openEditModal(customer)}
                                                    className="size-10 flex items-center justify-center rounded-xl bg-blue-50 text-blue-500 hover:bg-blue-100 transition-colors cursor-pointer"
                                                    title="Update User"
                                                >
                                                    <span className="material-symbols-outlined text-[18px]">edit</span>
                                                </button>

                                                {/* DELETE */}
                                                <button
                                                    onClick={() => confirmDeleteUser(customer)}
                                                    className="size-10 flex items-center justify-center rounded-xl bg-red-50 text-red-500 hover:bg-red-100 transition-colors cursor-pointer"
                                                    title="Delete User"
                                                >
                                                    <span className="material-symbols-outlined text-[18px]">delete</span>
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
                        Client Vault Density:<span className="text-slate-900 dark:text-white"> Profiles</span> Active
                        {/* <span className="text-slate-900 dark:text-white">{safeUsers.length} Profiles</span> Active */}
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

            {/* Loyalty Analytics Widget Area */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="p-10 rounded-[48px] bg-gradient-to-br from-indigo-600 to-indigo-800 text-white relative overflow-hidden group shadow-2xl shadow-indigo-500/20">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                    <div className="relative z-10 flex justify-between items-center">
                        <div className="space-y-4">
                            <p className="text-[10px] font-black uppercase tracking-[3px] opacity-80">Retention Diagnostics</p>
                            <h3 className="text-3xl font-black">92% Satisfaction Index</h3>
                            <p className="text-sm font-medium opacity-70 max-w-sm">Elite client feedback across all digital and physical touchpoints remains extremely high this quarter.</p>
                        </div>
                        <div className="size-24 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined text-[48px]">sentiment_very_satisfied</span>
                        </div>
                    </div>
                </div>

                <div className="p-10 rounded-[48px] bg-slate-900 border border-white/5 text-white relative overflow-hidden group">
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 rounded-full -ml-32 -mb-32 blur-3xl"></div>
                    <div className="relative z-10 flex justify-between items-center">
                        <div className="space-y-4">
                            <p className="text-[10px] font-black uppercase tracking-[3px] opacity-60">Client Growth</p>
                            <h3 className="text-3xl font-black">New Tier Analysis</h3>
                            <p className="text-sm font-medium opacity-50 max-w-sm">Strategic onboarding of HNI profiles from emerging global markets is exceeding growth projections.</p>
                        </div>
                        <div className="size-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:rotate-12 transition-transform">
                            <span className="material-symbols-outlined text-[48px]">analytics</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Add New User Modal (Image 1 Style) */}
            {showAddModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white dark:bg-obsidian w-full max-w-xl rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-10 duration-500 border border-white/10">
                        <div className="p-10 relative">
                            <button
                                onClick={() => setShowAddModal(false)}
                                className="absolute top-8 right-8 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                            >
                                <span className="material-symbols-outlined">close</span>
                            </button>

                            <div className="flex flex-col items-center text-center mb-10">
                                <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6 shadow-inner border border-primary/20">
                                    <span className="material-symbols-outlined text-[32px]">person_add</span>
                                </div>
                                <h2 className="text-3xl font-black text-slate-900 dark:text-white leading-tight">Add New User</h2>
                                <p className="text-slate-500 dark:text-slate-400 font-medium mt-2">Create a new account and assign a specific role.</p>
                            </div>

                            <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">First Name</label>
                                        <input
                                            type="text"
                                            placeholder="e.g. Aurelia"
                                            className="w-full h-14 px-6 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-sm font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white placeholder:text-slate-300"
                                            value={newUser.firstName}
                                            onChange={(e) => setNewUser({ ...newUser, firstName: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Last Name</label>
                                        <input
                                            type="text"
                                            placeholder="e.g. Sterling"
                                            className="w-full h-14 px-6 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-sm font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white placeholder:text-slate-300"
                                            value={newUser.lastName}
                                            onChange={(e) => setNewUser({ ...newUser, lastName: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="email@theatelier.com"
                                        className="w-full h-14 px-6 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-sm font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white placeholder:text-slate-300"
                                        value={newUser.email}
                                        onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">User Role</label>
                                    <div className="relative">
                                        <select
                                            className="w-full h-14 px-6 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-sm font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white appearance-none"
                                            value={newUser.role}
                                            onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                                        >
                                            <option value="" disabled>Select a role...</option>
                                            <option value="admin">Admin</option>
                                            <option value="curator">Curator</option>
                                            <option value="client">Verified Client</option>
                                        </select>
                                        <span className="material-symbols-outlined absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">unfold_more</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-end gap-6 pt-6">
                                    <button
                                        onClick={() => setShowAddModal(false)}
                                        className="text-xs font-black text-slate-400 hover:text-slate-900 dark:hover:text-white uppercase tracking-widest transition-colors cursor-pointer"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleAddUser}
                                        className="px-10 py-4 bg-primary text-white rounded-full text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                                    >
                                        Create User
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Update User Modal matched with premium theme */}
            {showEditModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white dark:bg-obsidian w-full max-w-xl rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-10 duration-500 border border-white/10">
                        <div className="p-10 relative">
                            <button
                                onClick={() => setShowEditModal(false)}
                                className="absolute top-8 right-8 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                            >
                                <span className="material-symbols-outlined">close</span>
                            </button>

                            <div className="flex flex-col items-center text-center mb-10">
                                <div className="size-16 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 mb-6 shadow-inner border border-blue-500/20">
                                    <span className="material-symbols-outlined text-[32px]">edit</span>
                                </div>
                                <h2 className="text-3xl font-black text-slate-900 dark:text-white leading-tight">Update Profile</h2>
                                <p className="text-slate-500 dark:text-slate-400 font-medium mt-2">Modify the details for this client profile.</p>
                            </div>

                            <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">First Name</label>
                                        <input
                                            type="text"
                                            placeholder="e.g. Aurelia"
                                            className="w-full h-14 px-6 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-sm font-bold focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all dark:text-white placeholder:text-slate-300"
                                            value={editUser.first_name || ''}
                                            onChange={(e) => setEditUser({ ...editUser, first_name: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Last Name</label>
                                        <input
                                            type="text"
                                            placeholder="e.g. Sterling"
                                            className="w-full h-14 px-6 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-sm font-bold focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all dark:text-white placeholder:text-slate-300"
                                            value={editUser.last_name || ''}
                                            onChange={(e) => setEditUser({ ...editUser, last_name: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="email@theatelier.com"
                                        className="w-full h-14 px-6 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-sm font-bold focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all dark:text-white placeholder:text-slate-300"
                                        value={editUser.email || ''}
                                        onChange={(e) => setEditUser({ ...editUser, email: e.target.value })}
                                    />
                                </div>

                                {/* Form Switch (Enabled) */}
                                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-white/5 rounded-2xl border border-slate-100 dark:border-white/10">
                                    <div className="flex flex-col">
                                        <span className="text-[12px] font-black text-slate-900 dark:text-white">Active Status</span>
                                        <span className="text-[10px] font-bold text-slate-400">Toggle whether this user can login or not</span>
                                    </div>
                                    <label className="flex items-center justify-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={editUser.is_active || false}
                                            onChange={(e) => setEditUser({ ...editUser, is_active: e.target.checked })}
                                            className="sr-only peer"
                                        />
                                        <div className="w-11 h-6 bg-slate-200 dark:bg-slate-700 rounded-full peer peer-checked:bg-green-500 relative transition-colors">
                                            <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all peer-checked:translate-x-5 shadow-sm"></div>
                                        </div>
                                    </label>
                                </div>

                                <div className="flex items-center justify-end gap-6 pt-6">
                                    <button
                                        onClick={() => setShowEditModal(false)}
                                        className="text-xs font-black text-slate-400 hover:text-slate-900 dark:hover:text-white uppercase tracking-widest transition-colors cursor-pointer"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleUpdateUser}
                                        className="px-10 py-4 bg-blue-500 text-white rounded-full text-xs font-black uppercase tracking-widest shadow-xl shadow-blue-500/20 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                                    >
                                        Save Changes
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* DELETE CONFIRMATION MODAL */}
            {userToDelete && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white dark:bg-obsidian w-full max-w-md rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-10 duration-500 border border-white/10">
                        <div className="p-10 relative">
                            <button
                                onClick={() => setUserToDelete(null)}
                                className="absolute top-8 right-8 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                            >
                                <span className="material-symbols-outlined">close</span>
                            </button>

                            <div className="flex flex-col items-center text-center mb-8">
                                <div className="size-16 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 mb-6 shadow-inner border border-red-500/20">
                                    <span className="material-symbols-outlined text-[32px]">warning</span>
                                </div>
                                <h2 className="text-3xl font-black text-slate-900 dark:text-white leading-tight">Delete Profile?</h2>
                                <p className="text-slate-500 dark:text-slate-400 font-medium mt-3">
                                    Are you sure you want to permanently remove <strong className="text-slate-900 dark:text-white">{userToDelete.first_name || userToDelete.email}</strong>? This action cannot be undone.
                                </p>
                            </div>

                            <div className="flex items-center gap-4 pt-4">
                                <button
                                    onClick={() => setUserToDelete(null)}
                                    className="flex-1 py-4 bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-300 rounded-full text-xs font-black uppercase tracking-widest hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleDeleteUser}
                                    className="flex-1 py-4 bg-red-500 text-white rounded-full text-xs font-black uppercase tracking-widest shadow-xl shadow-red-500/20 hover:bg-red-600 active:scale-95 transition-all cursor-pointer"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
