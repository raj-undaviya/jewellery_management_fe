import React, { useState, useRef } from 'react';

export default function AdminSettings() {
    const [activeSection, setActiveSection] = useState('general');

    // Refs for scrolling
    const generalRef = useRef(null);
    const contactRef = useRef(null);
    const socialRef = useRef(null);
    const appearanceRef = useRef(null);

    const sectionRefs = {
        general: generalRef,
        contact: contactRef,
        social: socialRef,
        appearance: appearanceRef
    };

    const scrollToSection = (id) => {
        setActiveSection(id);
        sectionRefs[id].current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const sectionsResource = [
        { id: 'general', label: 'General Settings', icon: 'settings' },
        { id: 'contact', label: 'Contact Info', icon: 'contact_support' },
        { id: 'social', label: 'Social Media', icon: 'share' },
        { id: 'appearance', label: 'Store Appearance', icon: 'palette' }
    ];

    return (
        <div className="flex flex-col lg:flex-row gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20 max-h-[calc(100vh-180px)] overflow-y-auto pr-4 custom-scrollbar">
            {/* Sub-nav Sidebar (Image 1 Left) */}
            <aside className="w-full lg:w-64 flex-shrink-0">
                <div className="sticky top-0 space-y-2">
                    {sectionsResource.map(section => (
                        <button
                            key={section.id}
                            onClick={() => scrollToSection(section.id)}
                            className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all cursor-pointer group ${activeSection === section.id ? 'bg-primary text-white shadow-xl shadow-primary/20' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5 dark:text-slate-400'}`}
                        >
                            <span className="material-symbols-outlined text-[20px]">{section.icon}</span>
                            <span className="text-[11px] font-black uppercase tracking-widest">{section.label}</span>
                        </button>
                    ))}
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 space-y-10">
                <header>
                    <h1 className="text-4xl font-black text-slate-900 dark:text-white leading-tight tracking-tight">Site Settings</h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">Manage your boutique's digital identity and contact preferences.</p>
                </header>

                <div className="space-y-12">
                    {/* General Settings Section */}
                    <div ref={generalRef} className="p-10 rounded-[48px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm space-y-10 scroll-mt-10">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-1">General Settings</h3>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Logo and core branding assets.</p>
                            </div>
                            <div className="size-10 rounded-full bg-slate-50 dark:bg-white/5 flex items-center justify-center text-slate-300">
                                <span className="material-symbols-outlined">info</span>
                            </div>
                        </div>

                        <div className="flex flex-col md:flex-row gap-10 items-start">
                            <div className="size-40 rounded-[32px] bg-slate-900 flex items-center justify-center p-6 border border-white/10 shadow-inner group relative overflow-hidden">
                                <img src="/logo-white.png" className="w-full object-contain brightness-0 invert opacity-50" alt="Logo preview" />
                                <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                                    <span className="material-symbols-outlined text-white">upload</span>
                                </div>
                            </div>
                            <div className="flex-1 space-y-6">
                                <div>
                                    <h4 className="text-sm font-black text-slate-900 dark:text-white mb-2 tracking-tight">Website Logo</h4>
                                    <p className="text-xs font-bold text-slate-400 max-w-sm">Recommended: 512×512px, PNG or SVG format with transparent background.</p>
                                </div>
                                <div className="flex gap-4">
                                    <button className="px-6 py-3 bg-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:brightness-110 transition-all">Change Logo</button>
                                    <button className="px-6 py-3 bg-slate-50 dark:bg-white/5 text-red-500 rounded-xl text-[10px] font-black uppercase tracking-widest border border-slate-100 dark:border-white/10 hover:bg-red-50 transition-all">Remove</button>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-50 dark:border-white/5">
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">PRIMARY BRAND COLOR</label>
                                <div className="flex items-center gap-4 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 p-4 rounded-2xl">
                                    <div className="size-10 rounded-xl bg-[#914614] shadow-lg"></div>
                                    <span className="text-sm font-bold text-slate-500 font-mono">#914614</span>
                                    <button className="ml-auto p-2 text-slate-300 hover:text-primary"><span className="material-symbols-outlined text-[18px]">edit</span></button>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">ACCENT COLOR</label>
                                <div className="flex items-center gap-4 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 p-4 rounded-2xl">
                                    <div className="size-10 rounded-xl bg-[#F07316] shadow-lg"></div>
                                    <span className="text-sm font-bold text-slate-500 font-mono">#F07316</span>
                                    <button className="ml-auto p-2 text-slate-300 hover:text-primary"><span className="material-symbols-outlined text-[18px]">edit</span></button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Information Section */}
                    <div ref={contactRef} className="p-10 rounded-[48px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm space-y-10 scroll-mt-10">
                        <div>
                            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-1">Contact Information</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">This information will be displayed on your 'Contact Us' page.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">COMPANY EMAIL (PUBLIC)</label>
                                <div className="relative group">
                                    <span className="material-symbols-outlined absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors">mail</span>
                                    <input type="email" defaultValue="concierge@radhejewels.com" className="w-full h-16 pl-16 pr-8 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-sm font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white" />
                                </div>
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">SUPPORT PHONE</label>
                                <div className="relative group">
                                    <span className="material-symbols-outlined absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors">call</span>
                                    <input type="text" defaultValue="+1 (555) 012-3456" className="w-full h-16 pl-16 pr-8 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-sm font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white" />
                                </div>
                            </div>
                            <div className="md:col-span-2 space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">BUSINESS ADDRESS</label>
                                <div className="relative group">
                                    <span className="material-symbols-outlined absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors">location_on</span>
                                    <input type="text" defaultValue="72 Madison Avenue, The Diamond District, New York, NY 10016" className="w-full h-16 pl-16 pr-8 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-sm font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Social Media Links Section */}
                    <div ref={socialRef} className="p-10 rounded-[48px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm space-y-10 scroll-mt-10">
                        <div>
                            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-1">Social Media Links</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Connect your atelier to the world.</p>
                        </div>

                        <div className="space-y-6">
                            {[
                                { platform: 'Instagram', icon: 'camera_alt', value: 'radhe.jewels' },
                                { platform: 'Facebook', icon: 'facebook', value: 'your-page-id' },
                                { platform: 'Pinterest', icon: 'circles', value: 'radhe_curated' }
                            ].map((social, i) => (
                                <div key={i} className="flex flex-col md:flex-row items-center gap-6 group">
                                    <div className="size-14 rounded-full bg-slate-50 dark:bg-white/5 flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-all shadow-inner border border-slate-100 dark:border-white/10">
                                        <span className="material-symbols-outlined">{social.icon}</span>
                                    </div>
                                    <div className="flex-1 w-full relative">
                                        <span className="absolute left-6 top-1/2 -translate-y-1/2 text-[11px] font-black text-slate-400/60 uppercase tracking-widest border-r border-slate-100 dark:border-white/5 pr-4 mr-4 z-10 pointer-events-none">{social.platform.toLowerCase()}.com/</span>
                                        <input type="text" defaultValue={social.value} className="w-full h-14 pl-44 pr-8 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-sm font-bold focus:outline-none focus:border-primary transition-all dark:text-white" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Store Appearance Section */}
                    <div ref={appearanceRef} className="p-10 rounded-[48px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm space-y-10 scroll-mt-10">
                        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                            <div className="size-20 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <span className="material-symbols-outlined text-4xl">palette</span>
                            </div>
                            <div>
                                <h3 className="text-xl font-black text-slate-900 dark:text-white">Store Appearance</h3>
                                <p className="text-sm text-slate-500 max-w-xs">Customization options for themes, typography, and dark mode preferences are coming soon.</p>
                            </div>
                        </div>
                    </div>

                    {/* Action Bar */}
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 px-4 pb-10">
                        <p className="flex items-center gap-2 text-[10px] font-black text-slate-300 uppercase tracking-widest italic">
                            <span className="material-symbols-outlined text-[16px]">history</span>
                            Last saved: 2 minutes ago
                        </p>
                        <div className="flex items-center gap-6">
                            <button className="px-10 py-5 text-xs font-black text-slate-400 uppercase tracking-widest hover:text-slate-900 transition-colors cursor-pointer">Cancel</button>
                            <button className="px-12 py-5 bg-[#914614] text-white rounded-[20px] text-xs font-black uppercase tracking-[3px] shadow-2xl shadow-primary/30 hover:brightness-110 active:scale-95 transition-all cursor-pointer">Save Changes</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
