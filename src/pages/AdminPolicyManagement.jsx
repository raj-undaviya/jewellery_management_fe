import React, { useState } from 'react';

export default function AdminPolicyManagement() {
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedPolicy, setSelectedPolicy] = useState(null);

    const policies = [
        { 
            id: 1, 
            title: 'Terms & Conditions', 
            icon: 'gavel', 
            tag: 'ESSENTIAL', 
            subTag: 'SINGLE INSTANCE ONLY',
            description: 'Our core governing document defining the legal relationship between Radhe Jewels and its clients. Covers intellectual property, user conduct, and jurisdictional boundaries for bespoke transactions.',
            updatedAt: 'Oct 24, 2023'
        },
        { 
            id: 2, 
            title: 'Shipping Policy', 
            icon: 'local_shipping', 
            description: 'Outlining the white-glove delivery experience, secure courier handling, and international delivery for our high-end pieces.',
            updatedAt: '12 DAYS AGO',
            isCompact: true
        },
        { 
            id: 3, 
            title: 'Refund & Return Policy', 
            icon: 'input_circle', 
            description: 'Guidelines for returns, stone inspection protocols, and non-refundable customized atelier pieces.',
            updatedAt: 'AUG 15, 2023',
            isCompact: true
        },
        { 
            id: 4, 
            title: 'Privacy Policy', 
            icon: 'verified_user', 
            description: 'Detailing our commitment to client confidentiality and data security for exclusive diamond selections.',
            updatedAt: 'SEP 02, 2023',
            isCompact: true
        }
    ];

    const openEdit = (policy) => {
        setSelectedPolicy(policy);
        setShowEditModal(true);
    };

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 dark:text-white leading-tight tracking-tight">Site Policies</h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">Manage your store's legal framework and customer guidelines.</p>
                </div>
                <button 
                    onClick={() => openEdit({ title: '', description: '' })}
                    className="flex items-center gap-3 px-8 py-4 bg-primary/10 text-primary border border-primary/20 rounded-[24px] text-[10px] font-black uppercase tracking-[2px] hover:bg-primary hover:text-white transition-all cursor-pointer shadow-xl shadow-primary/5"
                >
                    <span className="material-symbols-outlined text-[20px]">add</span>
                    Add New Policy
                </button>
            </div>

            {/* Policies Grid (Image 1) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Large Featured Policy */}
                <div className="lg:col-span-2 p-10 rounded-[48px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm hover:shadow-2xl hover:shadow-primary/5 transition-all group relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-bl-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-700"></div>
                    
                    <div className="flex justify-between items-start mb-10 relative z-10">
                        <div className="size-16 rounded-[24px] bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                            <span className="material-symbols-outlined text-[32px]">{policies[0].icon}</span>
                        </div>
                        <div className="flex gap-3">
                            <span className="px-4 py-1.5 bg-primary/10 text-primary rounded-full text-[9px] font-black uppercase tracking-widest border border-primary/20">
                                {policies[0].tag}
                            </span>
                            <span className="px-4 py-1.5 bg-slate-100 dark:bg-white/5 text-slate-400 rounded-full text-[9px] font-black uppercase tracking-widest">
                                {policies[0].subTag}
                            </span>
                        </div>
                    </div>

                    <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-6 relative z-10">{policies[0].title}</h2>
                    <p className="text-[15px] font-medium text-slate-500 dark:text-slate-400 leading-relaxed mb-12 max-w-2xl relative z-10">
                        {policies[0].description}
                    </p>

                    <div className="flex items-center justify-between pt-8 border-t border-slate-50 dark:border-white/5">
                        <div className="flex items-center gap-3 text-slate-400">
                            <span className="material-symbols-outlined text-[18px]">schedule</span>
                            <span className="text-[10px] font-black uppercase tracking-widest">Last Updated: {policies[0].updatedAt}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <button className="px-8 py-3 bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-300 rounded-xl text-[10px] font-black uppercase tracking-widest border border-slate-100 hover:brightness-95 transition-all">View</button>
                            <button 
                                onClick={() => openEdit(policies[0])}
                                className="px-8 py-3 bg-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:brightness-110 transition-all"
                            >
                                Edit
                            </button>
                        </div>
                    </div>
                </div>

                {/* Secondary Policy Card Style */}
                <div className="space-y-8">
                    {policies.slice(1).map((policy, idx) => (
                        <div key={idx} className="p-8 rounded-[40px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm hover:shadow-xl transition-all group">
                            <div className="flex justify-between items-start mb-6">
                                <div className="size-12 rounded-[18px] bg-slate-50 dark:bg-white/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-inner">
                                    <span className="material-symbols-outlined text-[24px]">{policy.icon}</span>
                                </div>
                                <div className="flex gap-2">
                                    <button className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                                        <span className="material-symbols-outlined text-[18px]">visibility</span>
                                    </button>
                                    <button 
                                        onClick={() => openEdit(policy)}
                                        className="p-2 text-primary hover:scale-125 transition-transform"
                                    >
                                        <span className="material-symbols-outlined text-[18px]">edit</span>
                                    </button>
                                </div>
                            </div>
                            <h3 className="text-xl font-black text-slate-900 dark:text-white mb-4">{policy.title}</h3>
                            <p className="text-[13px] font-medium text-slate-500 dark:text-slate-400 leading-relaxed mb-6 line-clamp-2">
                                {policy.description}
                            </p>
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">UPDATED: {policy.updatedAt}</p>
                        </div>
                    ))}

                    {/* Dotted Compliance Extension Card */}
                    <div className="p-10 rounded-[40px] border-2 border-dashed border-slate-100 dark:border-white/10 flex flex-col items-center justify-center text-center group cursor-pointer hover:bg-slate-50 dark:hover:bg-white/5 transition-all">
                        <div className="size-14 rounded-full bg-slate-50 dark:bg-white/5 flex items-center justify-center text-slate-300 group-hover:text-primary group-hover:scale-110 transition-all mb-6">
                            <span className="material-symbols-outlined text-[28px]">verified</span>
                        </div>
                        <h4 className="text-lg font-black text-slate-900 dark:text-white mb-2">Extend Compliance</h4>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">Create Cookie Policy or Disclaimer</p>
                        <button className="text-[10px] font-black text-primary uppercase tracking-[3px] border-b-2 border-primary/10 hover:border-primary transition-all">GENERATE NOW</button>
                    </div>
                </div>
            </div>

            {/* Bottom Info Bar (Image 1) */}
            <div className="p-10 rounded-[48px] bg-slate-50 dark:bg-white/[0.02] border border-slate-100 dark:border-white/5 flex flex-col lg:flex-row items-center justify-between gap-10">
                <div className="flex gap-16">
                    <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">TOTAL POLICIES</p>
                        <h3 className="text-4xl font-black text-slate-900 dark:text-white">04</h3>
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">NEXT AUDIT</p>
                        <h3 className="text-4xl font-black text-slate-900 dark:text-white">Jan 2024</h3>
                    </div>
                </div>
                <div className="flex-1 w-full max-w-xl flex flex-col gap-4">
                    <div className="flex justify-between items-end">
                        <div className="h-2 w-full bg-slate-200 dark:bg-white/5 rounded-full overflow-hidden mr-10 shadow-inner">
                            <div className="h-full bg-primary/80 w-[85%] rounded-full shadow-lg shadow-primary/20" />
                        </div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">85% Compliance Score</span>
                    </div>
                </div>
            </div>

            {/* Policy Editor Modal (Image 2 Style) */}
            {showEditModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white dark:bg-obsidian w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-10 duration-500 border border-white/10">
                        <div className="p-12 relative">
                            <button 
                                onClick={() => setShowEditModal(false)}
                                className="absolute top-8 right-8 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                            >
                                <span className="material-symbols-outlined">close</span>
                            </button>

                            <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2 text-center uppercase">Edit Policy</h2>
                            <p className="text-[10px] font-black text-slate-400 text-center uppercase tracking-[4px] mb-12">UPDATE LEGAL FRAMEWORK</p>

                            <div className="space-y-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">POLICY TITLE</label>
                                    <input 
                                        type="text" 
                                        defaultValue={selectedPolicy?.title}
                                        className="w-full h-16 px-8 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-[15px] font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">POLICY DESCRIPTION</label>
                                    <div className="bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl overflow-hidden focus-within:ring-4 focus-within:ring-primary/10 transition-all">
                                        <div className="flex gap-4 p-4 border-b border-slate-100 dark:border-white/5 bg-slate-100/30">
                                            <span className="material-symbols-outlined text-slate-500 cursor-pointer hover:text-primary">format_bold</span>
                                            <span className="material-symbols-outlined text-slate-500 cursor-pointer hover:text-primary">format_italic</span>
                                            <span className="material-symbols-outlined text-slate-500 cursor-pointer hover:text-primary">format_list_bulleted</span>
                                            <span className="material-symbols-outlined text-slate-500 cursor-pointer hover:text-primary">link</span>
                                        </div>
                                        <textarea 
                                            defaultValue={selectedPolicy?.description}
                                            className="w-full h-48 px-8 py-6 bg-transparent text-[15px] font-bold focus:outline-none dark:text-white resize-none"
                                        ></textarea>
                                    </div>
                                </div>

                                <div className="flex items-center justify-center gap-6 pt-10">
                                    <button 
                                        onClick={() => setShowEditModal(false)}
                                        className="px-12 py-5 text-xs font-black text-slate-400 uppercase tracking-widest hover:text-slate-900 transition-colors cursor-pointer"
                                    >
                                        Cancel
                                    </button>
                                    <button 
                                        onClick={() => setShowEditModal(false)}
                                        className="px-12 py-5 bg-primary text-white rounded-full text-xs font-black uppercase tracking-widest shadow-2xl shadow-primary/30 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                                    >
                                        Save Changes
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
