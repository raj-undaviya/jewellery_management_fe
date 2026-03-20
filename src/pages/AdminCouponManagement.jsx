import React, { useState } from 'react';

export default function AdminCouponManagement() {
    const [showAddModal, setShowAddModal] = useState(false);

    const stats = [
        { label: 'TOTAL COUPONS', value: '24', hint: '+12% from last month', icon: 'confirmation_number' },
        { label: 'ACTIVE NOW', value: '12', hint: 'Currently live on storefront', icon: 'bolt', active: true },
        { label: 'TOTAL REDEEMED', value: '1,450', hint: 'Total value saved: $12,400', icon: 'payments' }
    ];

    const coupons = [
        { code: 'GOLD20', type: 'Percentage', value: '20%', usage: '80 / 100', expiry: 'Dec 31, 2024', status: 'ACTIVE' },
        { code: 'WELCOME50', type: 'Fixed', value: '$50.00', usage: '450 / 500', expiry: 'Jun 15, 2024', status: 'ACTIVE' },
        { code: 'SPRING10', type: 'Percentage', value: '10%', usage: '0 / 200', expiry: 'Mar 20, 2024', status: 'INACTIVE' },
        { code: 'DIAMOND5', type: 'Percentage', value: '5%', usage: '12 / 1000', expiry: 'No Expiry', status: 'ACTIVE' }
    ];

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 dark:text-white leading-tight tracking-tight">Coupon Codes</h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">Manage and track promotional discounts for Radhe Jewels.</p>
                </div>
                <button 
                    onClick={() => setShowAddModal(true)}
                    className="flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-[24px] text-[10px] font-black uppercase tracking-[2px] shadow-2xl shadow-primary/30 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                >
                    <span className="material-symbols-outlined text-[20px]">add_circle</span>
                    Create New Coupon
                </button>
            </div>

            {/* Stats (Image 3) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {stats.map((stat, i) => (
                    <div key={i} className={`p-10 rounded-[48px] border transition-all relative overflow-hidden group ${stat.active ? 'bg-[#914614] border-[#914614] text-white' : 'bg-white dark:bg-obsidian border-slate-100 dark:border-white/5 shadow-sm'}`}>
                        {stat.active && <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>}
                        <div className="flex justify-between items-start mb-10 relative z-10">
                            <p className={`text-[10px] font-black uppercase tracking-widest ${stat.active ? 'text-white/50' : 'text-slate-400'}`}>{stat.label}</p>
                            <span className="material-symbols-outlined text-2xl opacity-30">{stat.icon}</span>
                        </div>
                        <h3 className="text-5xl font-black mb-4 relative z-10 tracking-tight">{stat.value}</h3>
                        <p className={`text-[10px] font-black uppercase tracking-widest relative z-10 ${stat.active ? 'text-white/80' : stat.label === 'TOTAL COUPONS' ? 'text-emerald-500' : 'text-slate-400'}`}>
                            {stat.label === 'TOTAL COUPONS' && <span className="material-symbols-outlined text-[14px] align-middle mr-1">trending_up</span>}
                            {stat.hint}
                        </p>
                    </div>
                ))}
            </div>

            {/* Table (Image 3) */}
            <div className="bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 rounded-[48px] shadow-sm overflow-hidden">
                <div className="p-10 border-b border-slate-50 dark:border-white/5 flex justify-between items-center">
                    <h4 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-widest">Active Promotions</h4>
                    <div className="flex items-center gap-4">
                        <button className="text-slate-400 hover:text-primary"><span className="material-symbols-outlined">filter_list</span></button>
                        <button className="text-slate-400 hover:text-primary"><span className="material-symbols-outlined">download</span></button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-[9px] font-black text-slate-400 uppercase tracking-[3px] bg-slate-50/50 dark:bg-white/[0.01]">
                                <th className="px-10 py-6">Coupon Code</th>
                                <th className="px-10 py-6">Type</th>
                                <th className="px-10 py-6">Value</th>
                                <th className="px-10 py-6">Usage Limit</th>
                                <th className="px-10 py-6">Expiry Date</th>
                                <th className="px-10 py-6">Status</th>
                                <th className="px-10 py-6 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 dark:divide-white/5">
                            {coupons.map((coupon, i) => (
                                <tr key={i} className="hover:bg-slate-50/50 dark:hover:bg-white/[0.02] transition-colors">
                                    <td className="px-10 py-6">
                                        <span className="px-4 py-2 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl text-xs font-black tracking-widest text-slate-700 dark:text-slate-300">
                                            {coupon.code}
                                        </span>
                                    </td>
                                    <td className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">{coupon.type}</td>
                                    <td className="px-10 py-6 text-sm font-black text-slate-900 dark:text-white">{coupon.value}</td>
                                    <td className="px-10 py-6">
                                        <div className="w-32 flex flex-col gap-2">
                                            <div className="h-1.5 w-full bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                                                <div className="h-full bg-orange-500 rounded-full" style={{ width: (parseInt(coupon.usage) / parseInt(coupon.usage.split(' / ')[1])) * 100 + '%' }} />
                                            </div>
                                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">{coupon.usage}</span>
                                        </div>
                                    </td>
                                    <td className="px-10 py-6 text-xs font-bold text-slate-500">{coupon.expiry}</td>
                                    <td className="px-10 py-6">
                                        <span className={`text-[9px] font-black px-3 py-1 rounded-full border ${coupon.status === 'ACTIVE' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-slate-50 text-slate-300 border-slate-100'}`}>
                                            {coupon.status}
                                        </span>
                                    </td>
                                    <td className="px-10 py-6 text-right">
                                        <div className="flex items-center justify-end gap-3 opacity-30 hover:opacity-100 transition-opacity">
                                            <button className="p-2 hover:text-primary"><span className="material-symbols-outlined text-[18px]">edit</span></button>
                                            <button className="p-2 hover:text-red-500"><span className="material-symbols-outlined text-[18px]">history</span></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal (Screenshot Logic) */}
            {showAddModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white dark:bg-obsidian w-full max-w-3xl rounded-[48px] shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-10 duration-500 border border-white/10">
                        <div className="p-12 relative">
                            <button 
                                onClick={() => setShowAddModal(false)}
                                className="absolute top-10 right-10 text-slate-300 hover:text-slate-900 transition-colors"
                            >
                                <span className="material-symbols-outlined">close</span>
                            </button>

                            <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Create New Coupon</h2>
                            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-12">Define the parameters of your exclusive offer.</p>

                            <div className="space-y-8">
                                <div className="grid grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">COUPON CODE</label>
                                        <div className="relative">
                                            <span className="material-symbols-outlined absolute left-6 top-1/2 -translate-y-1/2 text-orange-400 text-[18px]">confirmation_number</span>
                                            <input type="text" placeholder="AURELIAN2024" className="w-full h-16 pl-14 pr-8 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-[28px] text-sm font-black uppercase tracking-widest focus:ring-4 focus:ring-primary/10 transition-all cursor-text" />
                                        </div>
                                        <p className="text-[9px] font-bold text-slate-300 italic ml-4">Must be unique and descriptive</p>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">DISCOUNT TYPE</label>
                                        <div className="relative">
                                            <select className="w-full h-16 px-8 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-[28px] text-sm font-bold appearance-none dark:text-white focus:ring-4 focus:ring-primary/10 transition-all">
                                                <option>Percentage (%)</option>
                                                <option>Fixed Amount ($)</option>
                                            </select>
                                            <span className="material-symbols-outlined absolute right-8 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">expand_more</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">VALUE</label>
                                        <input type="number" placeholder="20" className="w-full h-16 px-8 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-black focus:ring-4 focus:ring-primary/10 transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">USAGE LIMIT</label>
                                        <input type="number" placeholder="500" className="w-full h-16 px-8 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-black focus:ring-4 focus:ring-primary/10 transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">MIN. PURCHASE</label>
                                        <input type="text" placeholder="$0.00" className="w-full h-16 px-8 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-black focus:ring-4 focus:ring-primary/10 transition-all" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-8 items-center">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">EXPIRY DATE</label>
                                        <div className="relative">
                                            <input type="text" placeholder="mm/dd/yyyy" className="w-full h-16 px-8 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-black focus:ring-4 focus:ring-primary/10 transition-all" />
                                            <span className="material-symbols-outlined absolute right-8 top-1/2 -translate-y-1/2 text-slate-300">event</span>
                                        </div>
                                    </div>
                                    <div className="p-8 bg-slate-50 rounded-[32px] border border-slate-100 flex items-center justify-between">
                                        <div>
                                            <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-1">STATUS</p>
                                            <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Active Now</p>
                                        </div>
                                        <div className="w-12 h-6 bg-orange-500 rounded-full relative shadow-inner overflow-hidden flex items-center px-1">
                                            <div className="size-4 bg-white rounded-full shadow-lg ml-auto"></div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-center gap-10 pt-10">
                                    <button onClick={() => setShowAddModal(false)} className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-900 transition-colors cursor-pointer">CANCEL</button>
                                    <button onClick={() => setShowAddModal(false)} className="px-16 py-5 bg-[#914614] text-white rounded-full text-xs font-black uppercase tracking-[3px] shadow-2xl shadow-primary/30 hover:brightness-110 active:scale-95 transition-all">SAVE COUPON</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
