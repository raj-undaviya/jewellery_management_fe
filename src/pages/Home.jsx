import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div className="font-display bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 antialiased min-h-screen">
            {/* Top Navigation Bar */}
            {/* <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background-dark/80 backdrop-blur-md px-6 lg:px-20 py-4">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-12">
                        <div className="flex items-center gap-3">
                            <div className="text-primary">
                                <span className="material-symbols-outlined text-3xl">diamond</span>
                            </div>
                            <h1 className="font-serif text-2xl font-bold tracking-widest uppercase text-white">Tanishq</h1>
                        </div>
                        <nav className="hidden md:flex items-center gap-8">
                            <a className="text-xs font-semibold uppercase tracking-widest text-primary border-b border-primary pb-1" href="#">Collections</a>
                            <a className="text-xs font-semibold uppercase tracking-widest text-slate-400 hover:text-white transition-colors" href="#">Bridal</a>
                            <a className="text-xs font-semibold uppercase tracking-widest text-slate-400 hover:text-white transition-colors" href="#">Heritage</a>
                            <a className="text-xs font-semibold uppercase tracking-widest text-slate-400 hover:text-white transition-colors" href="#">Stores</a>
                        </nav>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="hidden sm:flex items-center bg-white/5 border border-white/10 rounded-full px-4 py-1.5">
                            <span className="material-symbols-outlined text-slate-400 text-xl">search</span>
                            <input className="bg-transparent border-none focus:ring-0 text-sm text-white placeholder-slate-500 w-40" placeholder="Search treasures..." type="text" />
                        </div>
                        <button className="text-slate-400 hover:text-white"><span className="material-symbols-outlined">favorite</span></button>
                        <button className="text-slate-400 hover:text-white"><span className="material-symbols-outlined">shopping_bag</span></button>
                        <button className="text-slate-400 hover:text-white"><span className="material-symbols-outlined">person</span></button>
                    </div>
                </div>
            </header> */}

            <main>
                {/* Hero Section */}
                <section className="relative h-[80vh] w-full overflow-hidden bg-background-dark">
                    <div className="absolute inset-0 bg-cover bg-center opacity-70"
                        data-alt="Cinematic close-up of high-end diamond necklace on a dark bust"
                        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDhtqfex-C1Mk9Rkpv3iMh9o8_bpFw3A-eDlWZpZe6eNj8oDQwdU74pKh_fTMMjNEJIVc9DOwMPclcc2fpQTY5YwZzmbgY-bcQ-o9TOQcoToSdF9ZPlEuIdEJYQKwYtgf7datzbejSfNnitjelkCOTmp416hVk9p44WbiozuDuN4l9PEPZiLSfB_-FQsz2KDqAUehLqj6VyITBuoB1LJJCPgqJFf4ze6XdzvfW0JD_EjE02dMEMx7jbnYKON3pXgUUVCNuVzvcjl4Iz')" }}>
                    </div>
                    <div className="hero-overlay absolute inset-0"></div>
                    <div className="relative h-full max-w-7xl mx-auto px-6 lg:px-20 flex flex-col justify-center items-start">
                        <span className="text-primary font-semibold tracking-[0.3em] uppercase text-xs mb-4">The Grand Opus</span>
                        <h2 className="font-serif text-5xl md:text-7xl text-white mb-6 max-w-2xl leading-tight">Masterpieces of Indian Craftsmanship</h2>
                        <p className="text-slate-300 text-lg max-w-xl mb-10 font-light leading-relaxed">Discover a world where every jewel tells a timeless story of heritage, love, and unmatched artistry.</p>
                        <div className="flex gap-4">
                            <button className="bg-primary hover:bg-primary/90 text-white px-10 py-4 rounded-none text-xs font-bold uppercase tracking-widest transition-all">View All Collections</button>
                            <button className="border border-white/20 hover:bg-white/5 text-white px-10 py-4 rounded-none text-xs font-bold uppercase tracking-widest transition-all">Book Appointment</button>
                        </div>
                    </div>
                </section>

                {/* Collection Segments */}
                <section className="py-24 px-6 lg:px-20 max-w-7xl mx-auto">
                    <div className="flex flex-col gap-32">
                        {/* Rivaah */}
                        <div className="group relative grid md:grid-cols-2 gap-12 items-center">
                            <div className="order-2 md:order-1 space-y-8">
                                <div>
                                    <h3 className="font-serif text-4xl md:text-5xl text-white mb-4 italic">Rivaah</h3>
                                    <p className="text-primary font-medium tracking-widest uppercase text-xs mb-6">The Bridal Soul</p>
                                    <p className="text-slate-400 leading-relaxed max-w-md font-light">Handcrafted for the modern bride who cherishes her roots. Rivaah brings together the diverse wedding traditions of India with exquisite gold and diamond sets designed for your once-in-a-lifetime moments.</p>
                                </div>
                                <div className="flex flex-col gap-4 border-l border-primary/30 pl-6">
                                    <div className="flex items-center gap-3">
                                        <span className="material-symbols-outlined text-primary">auto_awesome</span>
                                        <span className="text-sm text-slate-300">Intricate Filigree Work</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="material-symbols-outlined text-primary">temp_preferences_custom</span>
                                        <span className="text-sm text-slate-300">Customized Regional Designs</span>
                                    </div>
                                </div>
                                <a className="inline-flex items-center gap-2 group/link text-white text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors" href="#">
                                    Explore Rivaah <span className="material-symbols-outlined group-hover/link:translate-x-1 transition-transform">arrow_forward</span>
                                </a>
                            </div>
                            <div className="order-1 md:order-2 relative aspect-[4/5] overflow-hidden rounded-lg">
                                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                    data-alt="Indian bride wearing heavy gold jewelry sets"
                                    style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDz7OYDCqdUtuuIhTFrJbplblNc_zS81BvKjsgs_zuHDxzSyhfP27YG1jo5POj4aBf4zxRY__adpZPrIuO35hqAtts4RWvOn8VtQDy_zERnJaQKC0PUWWmUCtMNTkzgkOfuu4ib5IRMm-Qgl_33TGx9uS_YGvJqTXtNVAkHv3WxY1ZWrxGJQWVLHFvSHr0OYnKP1ekxvljvq62RYBOAOc3I1goexzaSYFDeqGU5FCdN_Sl2WWCYj1yXIkmhLXmeAQpL64ZvRkAr7DvM')" }}>
                                </div>
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
                            </div>
                        </div>

                        {/* Mia */}
                        <div className="group relative grid md:grid-cols-2 gap-12 items-center">
                            <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
                                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                    data-alt="Modern woman wearing elegant minimalist gold jewelry"
                                    style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCYLxev2kPfNaTRShQK8pWVESzd8BDVUWC-H42t2ayFi0ccE32KAZ1ep5P761mbBl6yBfKUymGUOSs-pNOT9JkS-qE8ZRG4jFS6KVLfXAA5tbV10xkLI3yn_etI4TZbgI-gOyXI_VP5ENXxZS57SPzaAdFHuqxPWvtN1zc6apRMvVloOdKILMGTxs4ZCKC294nuZGEWhVlHXPi0BHzx91A5PkNT5NHXHb9yB_dYYQvVN3sN3f64eNH4FIkYktpcjz2soZP4HyFWSXHp')" }}>
                                </div>
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
                            </div>
                            <div className="space-y-8">
                                <div>
                                    <h3 className="font-serif text-4xl md:text-5xl text-white mb-4 italic">Mia</h3>
                                    <p className="text-primary font-medium tracking-widest uppercase text-xs mb-6">Modern Elegance</p>
                                    <p className="text-slate-400 leading-relaxed max-w-md font-light">Designed for the woman of today. Mia offers versatile, chic, and light-weight jewelry that transitions seamlessly from boardroom meetings to cocktail evenings. Sophistication in every line.</p>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 bg-white/5 border border-white/10 text-center">
                                        <span className="block text-2xl font-serif text-primary">14k</span>
                                        <span className="text-[10px] uppercase tracking-widest text-slate-500">Rose Gold</span>
                                    </div>
                                    <div className="p-4 bg-white/5 border border-white/10 text-center">
                                        <span className="block text-2xl font-serif text-primary">0.5ct</span>
                                        <span className="text-[10px] uppercase tracking-widest text-slate-500">Daily Diamonds</span>
                                    </div>
                                </div>
                                <a className="inline-flex items-center gap-2 group/link text-white text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors" href="#">
                                    Explore Mia <span className="material-symbols-outlined group-hover/link:translate-x-1 transition-transform">arrow_forward</span>
                                </a>
                            </div>
                        </div>

                        {/* Aveen */}
                        <div className="group relative grid md:grid-cols-2 gap-12 items-center">
                            <div className="order-2 md:order-1 space-y-8">
                                <div>
                                    <h3 className="font-serif text-4xl md:text-5xl text-white mb-4 italic">Aveen</h3>
                                    <p className="text-primary font-medium tracking-widest uppercase text-xs mb-6">Timeless Heritage</p>
                                    <p className="text-slate-400 leading-relaxed max-w-md font-light">A tribute to the royal archives. Aveen features rare gemstones, uncut diamonds (Polki), and traditional meenakari work that echoes the grandeur of India's princely states.</p>
                                </div>
                                <div className="flex items-center gap-6">
                                    <div className="flex -space-x-3">
                                        <div className="size-12 rounded-full border-2 border-background-dark bg-cover"
                                            data-alt="Close up of emerald stone"
                                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDxtHb19LqcJUIp2vrbZ-2Q2a4Qb2dqoEz4ef3qTM1RDEXxH3njTQXkGlrK6uorM6UtMiwoDjp77f_JvLSZOKjJWW0hH0q-I04THAXHETV9boMkTWo3ki15AuoPpEX0iL-Yy1OIEDhkkWddbnCvchg-EXSRBvlPy0bohH3HjP5suKdC_quWIzuG5SiltQklOaNNXCqQlOxTktZb3Y1hFy0h6BDQUMtRXZR2yZg2H_gVrM93OSPWQPvqUTrf3Qo5wUwKfiOzSuKU-xdP')" }}>
                                        </div>
                                        <div className="size-12 rounded-full border-2 border-background-dark bg-cover"
                                            data-alt="Close up of ruby stone"
                                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBdk-jgIgYivs82rH9ghO8T-fNmDFM2SaUxuNHclNaj0AThhp3hXjH6MAju2slb2Hy7fPTZG6ntEVVF93PQCzBsSp4I0XFmV7hKtQFhNNQ8JloIdSkm6Da9tgw_-BRL2p73sskwCW9fW8pGsQjeEzItQ1dDGfRWpGCxfxCzCXZ55au_GchXShHbIzoPKS2xPt9DDxVkpAVclb0g4r38BFK5LtaQtXkf_BqFQFnbyYqMRIv1H2I1NvMiDzJXTnogXijzQccd2gZD0v7K')" }}>
                                        </div>
                                        <div className="size-12 rounded-full border-2 border-background-dark bg-cover"
                                            data-alt="Close up of sapphire stone"
                                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCuXzC8_ncq5cF8SblhoRuymiydGERJFlSrozABuK0CEE33bQe9MoOGTuLzWxvCwG98ET3poYyi8R0kb2aWzW7duh4lMUsCZNC7F7FQOnn0vhAPndhLbR-yNxn0I2h7goMC51FP-bsZj6Dje_2Gmj8e56VrcgnjnFfJZzqRsVpu7QBUFAZSSIO3nxXOcEbtxGtx--_uagcpFjheER7CKhSA1FxaeLHgulO1SrPPjGsEqrocO6Jf7wvBPJvy0seKkASz9T4LxGWdhKUl')" }}>
                                        </div>
                                    </div>
                                    <span className="text-xs text-slate-400 italic">Limited Edition Series</span>
                                </div>
                                <a className="inline-flex items-center gap-2 group/link text-white text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors" href="#">
                                    Explore Aveen <span className="material-symbols-outlined group-hover/link:translate-x-1 transition-transform">arrow_forward</span>
                                </a>
                            </div>
                            <div className="order-1 md:order-2 relative aspect-[4/5] overflow-hidden rounded-lg">
                                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                    data-alt="Antique polki diamond necklace with emeralds"
                                    style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDEZXwbB4-nNQwbMWUAWdXvLBrGAuY0xRRmr6YdUWpFrCQUIuf-fU5ChVehUXgG883c96kfF8HqlwcMx5Q0G7pfDmsBiUCbtF1ogeqBnkLlp66UhidBZXqFothY4F1EbfGil61HyP2gM3Qa830QXiUK3ervnNQ7ENMmYnYQ0sUsaQNUYETj7rWsmlWBlV09befxE6EdBMMmwTRbxDvlAdIc_vCVk9wmtbzIG_rgC0nyP4kRligK3iboHdLUsSAJ-TKe3T64iYgOP1ux')" }}>
                                </div>
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Newsletter / Contact */}
                <section className="bg-white/5 border-y border-white/10 py-20 px-6 lg:px-20 text-center">
                    <div className="max-w-2xl mx-auto space-y-8">
                        <span className="material-symbols-outlined text-primary text-5xl">mail</span>
                        <h2 className="font-serif text-3xl text-white">Join the Circle of Elegance</h2>
                        <p className="text-slate-400 font-light">Subscribe to receive exclusive previews of our new collections and private event invitations.</p>
                        <form className="flex flex-col sm:flex-row gap-4">
                            <input className="flex-1 bg-background-dark border-white/10 text-white focus:border-primary focus:ring-primary px-6 py-4" placeholder="Your email address" type="email" />
                            <button className="bg-primary text-white px-8 py-4 text-xs font-bold uppercase tracking-widest whitespace-nowrap">Subscribe</button>
                        </form>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-background-dark text-slate-500 py-16 px-6 lg:px-20">
                <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 border-b border-white/5 pb-12">
                    <div className="col-span-2 md:col-span-1 space-y-6">
                        <div className="flex items-center gap-3 text-white">
                            <span className="material-symbols-outlined text-2xl text-primary">diamond</span>
                            <h2 className="font-serif text-xl font-bold tracking-widest uppercase">Tanishq</h2>
                        </div>
                        <p className="text-sm leading-relaxed font-light">India's most loved jewelry brand, crafting dreams into reality since 1994.</p>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-white text-xs font-bold uppercase tracking-widest">Company</h4>
                        <ul className="text-sm space-y-2 font-light">
                            <li><a className="hover:text-primary transition-colors" href="#">About Us</a></li>
                            <li><a className="hover:text-primary transition-colors" href="#">Careers</a></li>
                            <li><a className="hover:text-primary transition-colors" href="#">Investor Relations</a></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-white text-xs font-bold uppercase tracking-widest">Support</h4>
                        <ul className="text-sm space-y-2 font-light">
                            <li><a className="hover:text-primary transition-colors" href="#">Diamond Guide</a></li>
                            <li><a className="hover:text-primary transition-colors" href="#">Gold Rate</a></li>
                            <li><a className="hover:text-primary transition-colors" href="#">Find a Store</a></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-white text-xs font-bold uppercase tracking-widest">Social</h4>
                        <div className="flex gap-4">
                            <a className="hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">public</span></a>
                            <a className="hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">chat</span></a>
                            <a className="hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">camera</span></a>
                        </div>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest font-medium">
                    <p>© 2024 Titan Company Limited. All Rights Reserved.</p>
                    <div className="flex gap-8">
                        <a className="hover:text-white transition-colors" href="#">Privacy Policy</a>
                        <a className="hover:text-white transition-colors" href="#">Terms of Use</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
