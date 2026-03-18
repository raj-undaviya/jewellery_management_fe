import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        // <footer className="bg-background-dark text-slate-300 py-20 px-6">
        //     <div className="mx-auto max-w-7xl">
        //         <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
        //             <div className="flex flex-col gap-6">
        //                 <div className="flex items-center gap-2 text-white block">
        //                     <span className="material-symbols-outlined text-primary text-3xl">flare</span>
        //                     <h2 className="text-2xl font-extrabold tracking-tighter">MUSE</h2>
        //                 </div>
        //                 <p className="text-sm leading-relaxed text-slate-400">
        //                     Creating timeless pieces that empower and inspire. Experience the fusion of cosmic inspiration and artisanal mastery.
        //                 </p>
        //                 <div className="flex gap-4">
        //                     <Link to="#" className="h-10 w-10 flex items-center justify-center rounded bg-white/5 hover:bg-primary transition-colors">
        //                         <span className="material-symbols-outlined text-xl">public</span>
        //                     </Link>
        //                     <Link to="#" className="h-10 w-10 flex items-center justify-center rounded bg-white/5 hover:bg-primary transition-colors">
        //                         <span className="material-symbols-outlined text-xl">share</span>
        //                     </Link>
        //                     <Link to="#" className="h-10 w-10 flex items-center justify-center rounded bg-white/5 hover:bg-primary transition-colors">
        //                         <span className="material-symbols-outlined text-xl">camera</span>
        //                     </Link>
        //                 </div>
        //             </div>
        //             <div>
        //                 <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">Collections</h4>
        //                 <ul className="flex flex-col gap-4 text-sm">
        //                     <li><Link to="/collections/bridal" className="hover:text-primary transition-colors">Bridal Couture</Link></li>
        //                     <li><Link to="/collections/celestial" className="hover:text-primary transition-colors">Celestial Night</Link></li>
        //                     <li><Link to="/collections/modern" className="hover:text-primary transition-colors">Modern Minimalist</Link></li>
        //                 </ul>
        //             </div>
        //             <div>
        //                 <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">Customer Support</h4>
        //                 <ul className="flex flex-col gap-4 text-sm">
        //                     <li><Link to="/orders/history" className="hover:text-primary transition-colors">Order Tracking</Link></li>
        //                     <li><Link to="/care" className="hover:text-primary transition-colors">Jewellery Care Guide</Link></li>
        //                     <li><Link to="/size-guide" className="hover:text-primary transition-colors">Size Guide</Link></li>
        //                 </ul>
        //             </div>
        //             <div>
        //                 <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">Newsletter</h4>
        //                 <p className="mb-6 text-sm text-slate-400">Be the first to know about new collection launches and exclusive offers.</p>
        //                 <div className="flex h-12 w-full overflow-hidden rounded bg-white/5 border border-white/10">
        //                     <input className="flex-1 bg-transparent px-4 text-sm border-none focus:ring-0 outline-none text-white outline-none" placeholder="Your email" type="email" />
        //                     <button className="bg-primary px-4 text-background-dark font-bold text-xs uppercase transition-opacity hover:opacity-90 cursor-pointer">Join</button>
        //                 </div>
        //             </div>
        //         </div>
        //         <div className="mt-20 border-t border-white/5 pt-10 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] uppercase tracking-[0.2em] text-slate-500">
        //             <p>© 2026 MUSE JEWELLERY ARTISTRY. ALL RIGHTS RESERVED.</p>
        //             <div className="flex gap-8">
        //                 <Link to="/privacy" className="hover:text-primary">Privacy Policy</Link>
        //                 <Link to="/terms" className="hover:text-primary">Terms of Service</Link>
        //             </div>
        //         </div>
        //     </div>
        // </footer>
        <footer className="bg-obsidian border-t border-white/5 pt-20 pb-10" data-purpose="main-footer">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
                    <div className="col-span-1 md:col-span-1">
                        <div className="text-xl font-serif tracking-widest text-gold uppercase mb-6">
                            Tanishq
                        </div>
                        <p className="text-white/40 text-sm leading-relaxed">
                            The pinnacle of luxury jewelry design and craftsmanship. Redefining elegance for the modern era.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-white text-xs uppercase tracking-[0.2em] mb-6">Collections</h4>
                        <ul className="space-y-4 text-white/40 text-sm">
                            <li><a className="hover:text-gold transition-colors" href="#">Rivaah</a></li>
                            <li><a className="hover:text-gold transition-colors" href="#">Mia</a></li>
                            <li><a className="hover:text-gold transition-colors" href="#">Zoya</a></li>
                            <li><a className="hover:text-gold transition-colors" href="#">Aveer</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white text-xs uppercase tracking-[0.2em] mb-6">Services</h4>
                        <ul className="space-y-4 text-white/40 text-sm">
                            <li><a className="hover:text-gold transition-colors" href="#">Golden Harvest</a></li>
                            <li><a className="hover:text-gold transition-colors" href="#">Encircle Program</a></li>
                            <li><a className="hover:text-gold transition-colors" href="#">Gift Cards</a></li>
                            <li><a className="hover:text-gold transition-colors" href="#">Book Video Call</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white text-xs uppercase tracking-[0.2em] mb-6">Newsletter</h4>
                        <p className="text-white/40 text-sm mb-4">Experience the latest in high jewelry.</p>
                        <div
                            className="flex items-center bg-charcoal rounded-twelve p-1 border border-white/10 focus-within:border-gold/50 transition-all">
                            <input className="bg-transparent border-none text-white text-sm w-full focus:ring-0" placeholder="Email address"
                                type="email" />
                            <button
                                className="bg-gold text-obsidian px-4 py-2 rounded-lg text-xs font-bold hover:bg-gold-light transition-colors">Join</button>
                        </div>
                    </div>
                </div>
                {/* Bottom Footer Elements */}
                <div
                    className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] text-white/30 uppercase tracking-widest gap-4">
                    <div className="flex space-x-8">
                        <span>© 2026 Tanishq Limited</span>
                        <a className="hover:text-white" href="#">Privacy Policy</a>
                        <a className="hover:text-white" href="#">Terms of Use</a>
                    </div>
                    <div className="flex items-center space-x-6">
                        <a className="hover:text-white" href="#">Instagram</a>
                        <a className="hover:text-white" href="#">Facebook</a>
                        <a className="hover:text-white" href="#">Pinterest</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
