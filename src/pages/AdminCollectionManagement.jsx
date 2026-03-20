import React, { useState } from 'react';

export default function AdminCollectionManagement() {
    const [subTab, setSubTab] = useState('category'); // 'category' or 'subcategory'
    const [showAddCategoryModal, setShowAddCategoryModal] = useState(false);
    const [showAddSubcategoryModal, setShowAddSubcategoryModal] = useState(false);

    // Dummy Data for Categories
    const categories = [
        { id: 1, name: 'Bridal Necklaces', description: 'Traditional & heavy bridal sets', items: 24, status: 'ACTIVE', image: 'https://images.unsplash.com/photo-1599643477193-43db759ce537?w=100&h=100&fit=crop' },
        { id: 2, name: 'Signature Rings', description: 'Engagement & cocktail collections', items: 18, status: 'ACTIVE', image: 'https://images.unsplash.com/photo-1605100869061-c272202f396e?w=100&h=100&fit=crop' },
        { id: 3, name: 'Temple Collection', description: 'Antique heritage gold pieces', items: 0, status: 'INACTIVE', image: 'https://images.unsplash.com/photo-1617038222814-72614b9868ae?w=100&h=100&fit=crop' },
        { id: 4, name: 'Bangles & Kadas', description: 'Ornate 22k gold traditional wristwear', items: 32, status: 'ACTIVE', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=100&h=100&fit=crop' },
    ];

    // Dummy Data for Subcategories
    const subcategories = [
        { id: 'SC-8821', name: 'Diamond Rings', parent: 'Bridal & Engagement', items: 124, status: 'ACTIVE', image: 'https://images.unsplash.com/photo-1605100869061-c272202f396e?w=100&h=100&fit=crop' },
        { id: 'SC-8822', name: 'Pearl Necklaces', parent: 'High Jewelry', items: 48, status: 'ACTIVE', image: 'https://images.unsplash.com/photo-1599643477193-43db759ce537?w=100&h=100&fit=crop' },
        { id: 'SC-8823', name: 'Chronographs', parent: 'Timepieces', items: 92, status: 'ARCHIVED', image: 'https://images.unsplash.com/photo-1524592091214-8c97af9c47e8?w=100&h=100&fit=crop' },
        { id: 'SC-8824', name: 'Cufflinks', parent: "Men's Collections", items: 15, status: 'ACTIVE', image: 'https://images.unsplash.com/photo-1614741487271-700ba45d447a?w=100&h=100&fit=crop' },
    ];

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
                <div>
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[2px] mb-2">
                        <span>DASHBOARD</span>
                        <span className="material-symbols-outlined text-[12px]">chevron_right</span>
                        <span className="text-primary">COLLECTIONS</span>
                    </div>
                    <h1 className="text-4xl font-black text-slate-900 dark:text-white leading-tight tracking-tight">
                        {subTab === 'category' ? 'Categories Management' : 'Subcategories Management'}
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">
                        {subTab === 'category'
                            ? "Organize and curate your jewelry boutique's main collections."
                            : "Manage specialized subsets within your primary product categories."}
                    </p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center p-1 bg-white dark:bg-obsidian rounded-[24px] border border-slate-100 dark:border-white/5 shadow-sm">
                        <button
                            onClick={() => setSubTab('category')}
                            className={`px-8 py-3 rounded-[20px] text-[10px] font-black uppercase tracking-[2px] transition-all ${subTab === 'category' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            Categories
                        </button>
                        <button
                            onClick={() => setSubTab('subcategory')}
                            className={`px-8 py-3 rounded-[20px] text-[10px] font-black uppercase tracking-[2px] transition-all ${subTab === 'subcategory' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            Subcategories
                        </button>
                    </div>
                    <button
                        onClick={() => subTab === 'category' ? setShowAddCategoryModal(true) : setShowAddSubcategoryModal(true)}
                        className="flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-[24px] text-[10px] font-black uppercase tracking-[2px] shadow-2xl shadow-primary/30 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                    >
                        <span className="material-symbols-outlined text-[20px]">add_circle</span>
                        {subTab === 'category' ? 'Add New Category' : 'Add New Subcategory'}
                    </button>
                </div>
            </div>

            {subTab === 'category' ? (
                <>
                    {/* Category Stats Grid (Image 2) */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-8 rounded-[40px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm flex items-center gap-6">
                            <div className="size-16 rounded-[24px] bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                                <span className="material-symbols-outlined text-[32px]">category</span>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Categories</p>
                                <h3 className="text-3xl font-black text-slate-900 dark:text-white">12</h3>
                            </div>
                        </div>
                        <div className="p-8 rounded-[40px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm flex items-center gap-6">
                            <div className="size-16 rounded-[24px] bg-amber-500/10 flex items-center justify-center text-amber-500 shadow-inner">
                                <span className="material-symbols-outlined text-[32px]">inventory_2</span>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sub-items Listed</p>
                                <h3 className="text-3xl font-black text-slate-900 dark:text-white">1,284</h3>
                            </div>
                        </div>
                        <div className="p-8 rounded-[40px] bg-slate-900 border border-white/5 shadow-xl flex items-center gap-6 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform"></div>
                            <div className="size-16 rounded-[24px] bg-white/10 flex items-center justify-center text-white relative z-10 shadow-inner">
                                <span className="material-symbols-outlined text-[32px]">trending_up</span>
                            </div>
                            <div className="relative z-10">
                                <p className="text-[10px] font-black text-white/50 uppercase tracking-widest">Monthly Engagement</p>
                                <h3 className="text-3xl font-black text-white">+14.2%</h3>
                            </div>
                        </div>
                    </div>

                    {/* Category Table (Image 2) */}
                    <div className="bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 rounded-[48px] shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="text-[10px] font-black text-slate-400 uppercase tracking-[3px] border-b border-slate-50 dark:border-white/5 bg-slate-50/30 dark:bg-white/[0.01]">
                                        <th className="px-10 py-6">Category Details</th>
                                        <th className="px-10 py-6">Total Items</th>
                                        <th className="px-10 py-6">Status</th>
                                        <th className="px-10 py-6 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50 dark:divide-white/5">
                                    {categories.map((cat) => (
                                        <tr key={cat.id} className="hover:bg-slate-50/50 dark:hover:bg-white/[0.02] transition-colors group">
                                            <td className="px-10 py-8">
                                                <div className="flex items-center gap-6">
                                                    <div className="size-20 rounded-[28px] overflow-hidden border-4 border-white dark:border-obsidian shadow-lg group-hover:scale-105 transition-transform">
                                                        <img src={cat.image} alt={cat.name} className="size-full object-cover" />
                                                    </div>
                                                    <div>
                                                        <p className="text-[17px] font-black text-slate-900 dark:text-white group-hover:text-primary transition-colors">{cat.name}</p>
                                                        <p className="text-xs font-medium text-slate-500 mt-0.5">{cat.description}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-10 py-8">
                                                <span className="text-lg font-black text-slate-700 dark:text-slate-300 tracking-tight">{cat.items}</span>
                                            </td>
                                            <td className="px-10 py-8">
                                                <span className={`text-[9px] font-black px-4 py-1.5 rounded-full border ${cat.status === 'ACTIVE' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-slate-100 text-slate-400 border-slate-200'}`}>
                                                    {cat.status}
                                                </span>
                                            </td>
                                            <td className="px-10 py-8 text-right">
                                                <div className="flex items-center justify-end gap-3">
                                                    <button className="size-11 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-white/5 text-slate-400 hover:text-primary hover:bg-primary/10 transition-all">
                                                        <span className="material-symbols-outlined text-[20px]">edit</span>
                                                    </button>
                                                    <button className="size-11 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-white/5 text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-all">
                                                        <span className="material-symbols-outlined text-[20px]">delete</span>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="p-10 border-t border-slate-50 dark:border-white/5 flex items-center justify-between">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Showing 4 of 12 Categories</p>
                            <div className="flex items-center gap-2">
                                <button className="size-10 flex items-center justify-center rounded-2xl text-slate-400 hover:text-slate-900"><span className="material-symbols-outlined">chevron_left</span></button>
                                <button className="size-10 flex items-center justify-center rounded-2xl bg-primary text-white font-black text-xs shadow-lg shadow-primary/20">1</button>
                                <button className="size-10 flex items-center justify-center rounded-2xl text-slate-400 font-bold text-xs hover:text-slate-900 transition-colors">2</button>
                                <button className="size-10 flex items-center justify-center rounded-2xl text-slate-400 font-bold text-xs hover:text-slate-900 transition-colors">3</button>
                                <button className="size-10 flex items-center justify-center rounded-2xl text-slate-400 hover:text-slate-900"><span className="material-symbols-outlined">chevron_right</span></button>
                            </div>
                        </div>
                    </div>
                </>
            ) : (
                <>
                    {/* Subcategory View (Image 4) */}
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
                        <div className="bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 rounded-[48px] shadow-sm overflow-hidden">
                            <div className="p-10 border-b border-slate-50 dark:border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                                <div className="flex items-center gap-6">
                                    <div className="relative">
                                        <select className="pl-6 pr-12 py-4 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-[20px] text-xs font-black uppercase tracking-[1px] appearance-none focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all">
                                            <option>All Parent Categories</option>
                                            <option>Bridal & Engagement</option>
                                            <option>High Jewelry</option>
                                        </select>
                                        <span className="material-symbols-outlined absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">expand_more</span>
                                    </div>
                                    <div className="relative">
                                        <select className="pl-6 pr-12 py-4 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-[20px] text-xs font-black uppercase tracking-[1px] appearance-none focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all">
                                            <option>All Status</option>
                                            <option>Active</option>
                                            <option>Archived</option>
                                        </select>
                                        <span className="material-symbols-outlined absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">expand_more</span>
                                    </div>
                                    <button className="text-[10px] font-black text-primary uppercase tracking-[2px] ml-4 hover:underline">Clear Filters</button>
                                </div>
                                <div className="relative w-full md:w-80">
                                    <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                                    <input type="text" placeholder="Search subcategories..." className="w-full pl-14 pr-6 py-4 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-[20px] text-xs font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white" />
                                </div>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="text-[10px] font-black text-slate-400 uppercase tracking-[3px] border-b border-slate-50 dark:border-white/5 bg-slate-50/30 dark:bg-white/[0.01]">
                                            <th className="px-10 py-6">Subcategory</th>
                                            <th className="px-10 py-6">Parent Category</th>
                                            <th className="px-10 py-6">Items Count</th>
                                            <th className="px-10 py-6">Status</th>
                                            <th className="px-10 py-6 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50 dark:divide-white/5">
                                        {subcategories.map((sub) => (
                                            <tr key={sub.id} className="hover:bg-slate-50/50 dark:hover:bg-white/[0.02] transition-colors group">
                                                <td className="px-10 py-6">
                                                    <div className="flex items-center gap-5">
                                                        <div className="size-14 rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
                                                            <img src={sub.image} className="size-full object-cover" />
                                                        </div>
                                                        <div>
                                                            <p className="text-[15px] font-black text-slate-900 group-hover:text-primary transition-colors">{sub.name}</p>
                                                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-0.5">ID: {sub.id}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-10 py-6">
                                                    <span className="px-4 py-2 bg-slate-100 rounded-xl text-[10px] font-black text-slate-500 uppercase tracking-widest">{sub.parent}</span>
                                                </td>
                                                <td className="px-10 py-6 text-sm font-bold text-slate-600">{sub.items} Items</td>
                                                <td className="px-10 py-6">
                                                    <span className={`text-[9px] font-black px-4 py-1.5 rounded-full border flex items-center gap-2 w-fit ${sub.status === 'ACTIVE' ? 'text-emerald-500 border-emerald-500/10' : 'text-slate-400 border-slate-100'}`}>
                                                        <span className={`size-1.5 rounded-full ${sub.status === 'ACTIVE' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`}></span>
                                                        {sub.status}
                                                    </span>
                                                </td>
                                                <td className="px-10 py-6 text-right">
                                                    <div className="flex items-center justify-end gap-3">
                                                        <button className="size-10 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-white/5 text-slate-400 hover:text-primary transition-all">
                                                            <span className="material-symbols-outlined text-[18px]">edit</span>
                                                        </button>
                                                        <button className="size-10 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-white/5 text-slate-400 hover:text-red-500 transition-all">
                                                            <span className="material-symbols-outlined text-[18px]">delete</span>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="p-10 border-t border-slate-50 dark:border-white/5 flex items-center justify-between">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Showing 1 - 4 of 12 subcategories</p>
                                <div className="flex items-center gap-2">
                                    <button className="size-10 flex items-center justify-center rounded-2xl bg-primary text-white font-black text-xs shadow-lg shadow-primary/20">1</button>
                                    <button className="size-10 flex items-center justify-center rounded-2xl text-slate-400 font-bold text-xs hover:text-slate-900 transition-colors">2</button>
                                    <button className="size-10 flex items-center justify-center rounded-2xl text-slate-400 font-bold text-xs hover:text-slate-900 transition-colors">3</button>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Widgets (Image 4) */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="p-10 rounded-[48px] bg-white border border-slate-100 shadow-sm relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full -mr-16 -mt-16 group-hover:scale-125 transition-transform duration-700"></div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">TOP PERFORMING</p>
                                <h3 className="text-3xl font-black text-slate-900 mb-2">Engagement Rings</h3>
                                <p className="text-sm font-medium text-slate-500 max-w-[200px]">Accounted for 42% of total category sales this month.</p>
                                <button className="flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-[2px] mt-8 hover:gap-4 transition-all">
                                    VIEW ANALYTICS <span className="material-symbols-outlined text-[18px]">arrow_right_alt</span>
                                </button>
                            </div>
                            <div className="p-10 rounded-[48px] bg-[#914614] text-white shadow-2xl relative overflow-hidden">
                                <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-12 -mb-12"></div>
                                <p className="text-[10px] font-black text-white/50 uppercase tracking-widest mb-6">MANAGEMENT TIP</p>
                                <h3 className="text-3xl font-black mb-2">Curation Mode</h3>
                                <p className="text-sm font-medium text-white/70">Archived subcategories are hidden from the storefront but preserved in reports.</p>
                                <button className="px-8 py-3.5 bg-white/10 hover:bg-white/20 rounded-2xl text-[10px] font-black uppercase tracking-widest mt-8 transition-colors">LEARN MORE</button>
                            </div>
                            <div className="p-10 rounded-[48px] bg-white border border-slate-100 shadow-sm relative overflow-hidden">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8">QUICK STATS</p>
                                <div className="space-y-6">
                                    <div className="flex justify-between items-center">
                                        <p className="text-sm font-bold text-slate-600">Active Subcategories</p>
                                        <p className="text-lg font-black text-slate-900">12</p>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <p className="text-sm font-bold text-slate-600">Empty (No Items)</p>
                                        <p className="text-lg font-black text-red-500">2</p>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <p className="text-sm font-bold text-slate-600">Total Parent Ties</p>
                                        <p className="text-lg font-black text-slate-900">5</p>
                                    </div>
                                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-amber-500 w-[70%]" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {/* Modals */}
            {(showAddCategoryModal || showAddSubcategoryModal) && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white dark:bg-obsidian w-full max-w-3xl rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-10 duration-500 border border-white/10">
                        <div className="p-12 relative">
                            <button
                                onClick={() => { setShowAddCategoryModal(false); setShowAddSubcategoryModal(false); }}
                                className="absolute top-8 right-8 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                            >
                                <span className="material-symbols-outlined">close</span>
                            </button>

                            <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">
                                {showAddCategoryModal ? 'Add New Category' : 'Add New Subcategory'}
                            </h2>
                            <p className="text-slate-500 dark:text-slate-400 font-medium mb-12">
                                Create a new organizational tier for your curated inventory.
                            </p>

                            <div className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                                            {showAddCategoryModal ? 'CATEGORY NAME' : 'SUBCATEGORY NAME'}
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="e.g. Wedding Bands"
                                            className="w-full h-16 px-8 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-[28px] text-[15px] font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white placeholder:text-slate-300"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">PARENT CATEGORY (OPTIONAL)</label>
                                        <div className="relative">
                                            <select className="w-full h-16 px-8 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-[28px] text-[15px] font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white appearance-none">
                                                <option>None (Top Level)</option>
                                                <option>Bridal Jewelry</option>
                                                <option>Engagement</option>
                                            </select>
                                            <span className="material-symbols-outlined absolute right-8 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">unfold_more</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">DESCRIPTION</label>
                                    <textarea
                                        placeholder="Describe the essence of this collection..."
                                        className="w-full h-32 px-8 py-6 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-[28px] text-[15px] font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white resize-none"
                                    ></textarea>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">CATEGORY THUMBNAIL</label>
                                    <div className="w-full border-2 border-dashed border-slate-200 dark:border-white/10 rounded-[32px] p-12 flex flex-col items-center justify-center gap-4 bg-slate-50/50 dark:bg-white/5 hover:bg-slate-50 transition-colors cursor-pointer group">
                                        <div className="size-14 rounded-full bg-white dark:bg-obsidian flex items-center justify-center text-primary shadow-lg shadow-primary/10 group-hover:scale-110 transition-transform">
                                            <span className="material-symbols-outlined text-[28px]">cloud_upload</span>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-[14px] font-black text-slate-900 group-hover:text-primary transition-colors">Click to upload or drag and drop</p>
                                            <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">High-quality PNG, JPG, or WEBP (Max. 5MB)</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-center gap-6 pt-10 border-t border-slate-50 dark:border-white/5">
                                    <button
                                        onClick={() => { setShowAddCategoryModal(false); setShowAddSubcategoryModal(false); }}
                                        className="px-12 py-5 border border-slate-200 dark:border-white/10 rounded-full text-xs font-black text-slate-500 uppercase tracking-widest hover:bg-slate-50 transition-all cursor-pointer"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={() => { setShowAddCategoryModal(false); setShowAddSubcategoryModal(false); }}
                                        className="px-12 py-5 bg-primary text-white rounded-full text-xs font-black uppercase tracking-widest shadow-2xl shadow-primary/20 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                                    >
                                        {showAddCategoryModal ? 'Save Category' : 'Save Subcategory'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
