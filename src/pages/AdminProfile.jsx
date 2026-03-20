import React from 'react';

export default function AdminProfile() {
    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
            {/* Page Header (Breadcrumbs/Profile) */}
            <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-3 text-[10px] font-black tracking-[2px] uppercase">
                    <span className="text-slate-300">Dashboard</span>
                    <span className="text-slate-300">/</span>
                    <span className="text-slate-500">Account Settings</span>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-10">
                {/* Main Profile Area */}
                <div className="flex-1 space-y-10">
                    {/* Banner & Header (Image 1 Right) */}
                    <div className="relative rounded-[48px] overflow-hidden bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm">
                        <div className="h-64 bg-gradient-to-r from-orange-500 to-orange-400 relative">
                            <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]"></div>
                            <button className="absolute top-8 right-8 px-6 py-2.5 bg-white/20 backdrop-blur-md text-white rounded-full text-[9px] font-black uppercase tracking-widest border border-white/30 hover:bg-white/40 transition-all">Change Banner</button>
                        </div>
                        <div className="px-12 pb-12">
                            <div className="flex flex-col md:flex-row items-end gap-8 -mt-20 relative z-10">
                                <div className="relative group">
                                    <div className="size-44 rounded-[40px] border-[6px] border-white dark:border-obsidian overflow-hidden shadow-2xl">
                                        <img src="https://i.pravatar.cc/150?u=aurelian" className="w-full h-full object-cover" alt="Avatar" />
                                    </div>
                                    <button className="absolute bottom-4 right-4 size-10 bg-primary text-white rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                                        <span className="material-symbols-outlined text-[18px]">add_a_photo</span>
                                    </button>
                                </div>
                                <div className="flex-1 pb-4">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h2 className="text-4xl font-black text-slate-900 dark:text-white leading-tight">Rajesh Sharma</h2>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-[9px] font-black uppercase tracking-widest">Master Admin</span>
                                                <span className="flex items-center gap-1.5 text-slate-400 text-[10px] font-bold">
                                                    <span className="material-symbols-outlined text-[14px]">location_on</span>
                                                    Mumbai, Maharashtra, India
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <button className="px-8 py-3 bg-slate-50 dark:bg-white/5 text-slate-900 dark:text-white font-black text-[10px] uppercase tracking-widest rounded-2xl border border-slate-100 dark:border-white/10 hover:bg-slate-100 transition-all">Public Profile</button>
                                            <button className="px-8 py-3 bg-primary text-white font-black text-[10px] uppercase tracking-widest rounded-2xl shadow-xl shadow-primary/30 hover:brightness-110 transition-all">Edit Profile</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Forms Sections */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {/* Personal Information */}
                        <div className="md:col-span-2 p-10 rounded-[48px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm space-y-10">
                            <div className="flex items-center gap-4">
                                <div className="size-12 rounded-2xl bg-slate-50 dark:bg-white/5 flex items-center justify-center text-primary border border-slate-100 dark:border-white/10 shadow-inner">
                                    <span className="material-symbols-outlined">person</span>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-0.5">Personal Information</h3>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Manage identification & contact details.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">FIRST NAME</label>
                                    <input type="text" defaultValue="Rajesh" className="w-full h-16 px-8 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/10 transition-all dark:text-white" />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">LAST NAME</label>
                                    <input type="text" defaultValue="Sharma" className="w-full h-16 px-8 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/10 transition-all dark:text-white" />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">EMAIL ADDRESS</label>
                                    <div className="relative">
                                        <input type="email" defaultValue="admin@radhejewels.com" className="w-full h-16 pl-8 pr-14 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-sm font-bold opacity-60 pointer-events-none italic" />
                                        <span className="material-symbols-outlined absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 text-[18px]">lock</span>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">PHONE NUMBER</label>
                                    <input type="text" defaultValue="+91 98765 43210" className="w-full h-16 px-8 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/10 transition-all dark:text-white" />
                                </div>
                                <div className="col-span-2 space-y-3">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">PROFESSIONAL BIO</label>
                                    <textarea rows="3" defaultValue="Senior administrative professional managing high-value inventory and retail operations at Radhe Jewels for over 8 years." className="w-full p-8 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-[32px] text-sm font-bold focus:ring-4 focus:ring-primary/10 transition-all dark:text-white resize-none"></textarea>
                                </div>
                            </div>
                        </div>

                        {/* Security & Credentials */}
                        <div className="md:col-span-2 p-10 rounded-[48px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm space-y-10">
                            <div className="flex items-center gap-4">
                                <div className="size-12 rounded-2xl bg-slate-50 dark:bg-white/5 flex items-center justify-center text-primary border border-slate-100 dark:border-white/10 shadow-inner">
                                    <span className="material-symbols-outlined">security</span>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-0.5">Security & Credentials</h3>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Update security keys & password.</p>
                                </div>
                            </div>

                            <div className="space-y-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">CURRENT PASSWORD</label>
                                    <input type="password" placeholder="••••••••••••" className="w-full h-16 px-8 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/10 transition-all dark:text-white" />
                                </div>
                                <div className="grid grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">NEW PASSWORD</label>
                                        <input type="password" placeholder="Enter new password" className="w-full h-16 px-8 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/10 transition-all dark:text-white" />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">CONFIRM PASSWORD</label>
                                        <input type="password" placeholder="Repeat new password" className="w-full h-16 px-8 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/10 transition-all dark:text-white" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Actions */}
                    <div className="flex items-center justify-end gap-10 pt-10">
                        <button className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-900 transition-colors cursor-pointer">Discard Changes</button>
                        <button className="px-16 py-6 bg-[#914614] text-white rounded-[24px] text-xs font-black uppercase tracking-[3px] shadow-2xl shadow-primary/30 hover:brightness-110 active:scale-95 transition-all">Update Account</button>
                    </div>
                </div>

                {/* Right Sidebar Widgets */}
                <aside className="w-full lg:w-80 space-y-10">
                    {/* System Access Card */}
                    <div className="p-8 rounded-[40px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm space-y-8">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">System Access</h4>
                        <div className="flex items-center gap-6">
                            <div className="size-14 rounded-[22px] bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-inner">
                                <span className="material-symbols-outlined text-[28px]">shield</span>
                            </div>
                            <div>
                                <h4 className="text-xl font-black text-slate-900 dark:text-white leading-none">Master Authority</h4>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-2 italic">Full Tier Access</p>
                            </div>
                        </div>
                        <div className="space-y-4 pt-4 border-t border-slate-50 dark:border-white/5">
                            <div className="flex justify-between items-center text-[10px] font-bold">
                                <span className="text-slate-400 uppercase tracking-widest">Last Activity</span>
                                <span className="text-slate-900 dark:text-white">Today, 2:45 PM</span>
                            </div>
                            <div className="flex justify-between items-center text-[10px] font-bold">
                                <span className="text-slate-400 uppercase tracking-widest">Method</span>
                                <span className="text-slate-900 dark:text-white">Multi-Factor</span>
                            </div>
                            <div className="flex justify-between items-center text-[10px] font-bold">
                                <span className="text-slate-400 uppercase tracking-widest">IP Address</span>
                                <span className="text-slate-900 dark:text-white font-mono">192.168.1.45</span>
                            </div>
                        </div>
                        <button className="w-full py-4 bg-slate-50 dark:bg-white/5 rounded-2xl text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-all shadow-inner">Audit History</button>
                    </div>

                    {/* Quick Preferences */}
                    <div className="p-8 rounded-[40px] bg-slate-50 dark:bg-white/[0.02] border border-slate-100 dark:border-white/5 space-y-8">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Quick Preferences</h4>
                        <div className="space-y-6">
                            {[
                                { label: 'Critical Alerts', sub: 'System Failure', checked: true },
                                { label: 'Daily Summary', sub: 'Sales & Inventory', checked: true },
                                { label: 'Secure Login', sub: 'Biometric Access', checked: false }
                            ].map((pref, i) => (
                                <div key={i} className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-black text-slate-900 dark:text-white">{pref.label}</p>
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{pref.sub}</p>
                                    </div>
                                    <div className={`w-12 h-6 rounded-full transition-all relative cursor-pointer px-1 flex items-center ${pref.checked ? 'bg-orange-500 shadow-inner' : 'bg-slate-200 dark:bg-white/10'}`}>
                                        <div className={`size-4 bg-white rounded-full shadow-lg transition-all ${pref.checked ? 'ml-auto' : ''}`}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
}
