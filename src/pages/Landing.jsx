import React from 'react';

const Landing = () => {
    return (
        <div className="font-sans antialiased overflow-x-hidden min-h-screen">
            {/* BEGIN: Navigation */}
            <nav className="fixed top-0 w-full z-50 bg-obsidian/80 backdrop-blur-md border-b border-white/5"
                data-purpose="main-navigation">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center space-x-8">
                        <a className="text-xs uppercase tracking-widest text-white/60 hover:text-gold transition-colors"
                            href="/collections">Collections</a>
                        <a className="text-xs uppercase tracking-widest text-white/60 hover:text-gold transition-colors"
                            href="#">Heritage</a>
                    </div>
                    {/* Logo */}
                    <div className="text-2xl font-serif tracking-widest text-gold uppercase">
                        <a href="/home">Tanishq</a>
                    </div>
                    <div className="flex items-center space-x-8">
                        <a className="text-xs uppercase tracking-widest text-white/60 hover:text-gold transition-colors" href="#">Stores</a>
                        <div className="flex items-center space-x-4">
                            {/* Search Icon Placeholder */}
                            <svg className="h-5 w-5 text-white/60 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg">
                                <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeLinecap="round" strokeLinejoin="round"
                                    strokeWidth="1.5"></path>
                            </svg>
                            {/* Profile Circle */}
                            <div
                                className="w-8 h-8 rounded-full bg-charcoal border border-white/10 flex items-center justify-center text-[10px] text-gold font-bold">
                                JD
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
            {/* END: Navigation */}

            {/* BEGIN: Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden" data-purpose="hero-banner">
                <div className="hero-glow"></div>
                <div className="relative z-10 text-center px-4 mt-20">
                    <div className="mb-4">
                        <span
                            className="text-[10px] uppercase tracking-[0.3em] text-gold-light/80 bg-gold/10 px-4 py-1.5 rounded-full border border-gold/20">
                            2026 High Jewelry Collection
                        </span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-serif mb-8 text-white">The Aura of <br /> <span className="italic">Eternal
                        Brilliance</span></h1>
                    {/* Central Hero Image Component */}
                    <div className="relative max-w-2xl mx-auto mb-12 group">
                        {/* Floating Jewelry Image */}
                        <img alt="Diamond Necklace"
                            className="w-full h-auto object-contain rounded-twelve relative z-10 transition-transform duration-700 group-hover:scale-105"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuClRhSHmeeebTuOjr6WFssxZEnJFViF3mdxMx3BcUCe65yNgK2xsFC7OWSJ40ZtOyFJCw2AilxSLpZVn3ME4xG0gTiYh4CERYA5gd8Sus7D82UI9JE7eVyise7I8O5-gajvVtUw16tO5faJXgvxJugWkhnkO4VBdWUoGZT7LJE3DOY3tGgaPRUVXr4Y55LkM3dkr0543vajgeCJIz1FLxM25BDOAPafa9-C27_9xrxl7AEn7IRd5KEgB5QAfjdyuVYf2V9_Eva9uxCR" />
                        {/* Interactive Elements */}
                        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-full max-w-md flex justify-center space-x-4 z-20">
                            <button
                                className="px-8 py-3 bg-obsidian border border-white/10 rounded-full text-sm text-white/80 hover:bg-gold hover:text-obsidian hover:border-gold transition-all duration-300">
                                Explore Piece
                            </button>
                            <button
                                className="px-8 py-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-sm text-white/80 hover:bg-white/10 transition-all duration-300">
                                Book Appointment
                            </button>
                        </div>
                    </div>
                </div>
                {/* Decorative Bottom Gradient */}
                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-obsidian to-transparent"></div>
            </section>
            {/* END: Hero Section */}

            {/* BEGIN: Collections Grid */}
            <section className="py-24 px-6 bg-obsidian" data-purpose="collections-overview">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-end justify-between mb-16">
                        <div>
                            <h2 className="text-3xl font-serif mb-2">New Arrivals</h2>
                            <p className="text-white/40 text-sm tracking-wide">Handcrafted stories in gold and diamond.</p>
                        </div>
                        <a className="text-xs uppercase tracking-widest text-gold hover:text-gold-light transition-colors border-b border-gold/30 pb-1"
                            href="#">View All Arrivals</a>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Collection Item 1 */}
                        <div className="group cursor-pointer" data-purpose="jewelry-card">
                            <div className="relative aspect-[4/5] overflow-hidden rounded-twelve bg-charcoal card-aura mb-6">
                                <img alt="Bangles"
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6ZosfU2Q9nAaTO5LWpoyDcIJjnAJvVn49Q0ngNl0-xf6NbeC5oay-mIHtHBQP9eACpH95uTMYVExxvDCRCdc43cMKYegH7W4XELGLO2D8JjkX2p6iLk_DEIxerpqE28V3WsI2Aoip8ECoQ_ZgvrwGO8QNE_oUIPZ41IsDpOGUmjmwLN55X_nhWHY5al0JfGGBj9lF37-iPIvATctktlBd0u-IJ9otgyGb3XjYad2QOXEkdKgt7qhGsciVH2pc0yOV8zAFsysgrb_b" />
                                <div
                                    className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                </div>
                            </div>
                            <p className="text-[10px] uppercase tracking-widest text-gold mb-1">Ethereal Series</p>
                            <h3 className="text-xl font-serif">Aurelian Gold Bangles</h3>
                            <p className="text-white/40 text-sm mt-2">$12,400</p>
                        </div>
                        {/* Collection Item 2 */}
                        <div className="group cursor-pointer" data-purpose="jewelry-card">
                            <div className="relative aspect-[4/5] overflow-hidden rounded-twelve bg-charcoal card-aura mb-6">
                                <img alt="Earrings"
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXYF6kevx6LdkyeeqCGIOWR1CpO-bCUJhlbCzjRQ6GHakLTWPalii5-zg8ig6bkobvy7WfztU4rxtZ87-QHmA2BskU40xKmLIGQrqIgz1CHrKdg8FplN2cTZK5j-UWG08Tz3xbnxt97mH1pIXYfbsH666XhJQKNg49mQg8lIFjxe709S9nRJ7p-JXy52Iq83sWjxPmDL9Gw3fxMsZLfR11RWt3cXjt1FMF7WVfBhnQk8s2_bnZ2giSnMjsGJeJ-deUNZk7hyJZ04pL" />
                                <div
                                    className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                </div>
                            </div>
                            <p className="text-[10px] uppercase tracking-widest text-gold mb-1">Celestial Series</p>
                            <h3 className="text-xl font-serif">Diamond Drop Orbit</h3>
                            <p className="text-white/40 text-sm mt-2">$8,900</p>
                        </div>
                        {/* Collection Item 3 */}
                        <div className="group cursor-pointer" data-purpose="jewelry-card">
                            <div className="relative aspect-[4/5] overflow-hidden rounded-twelve bg-charcoal card-aura mb-6">
                                <img alt="Ring" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDF_uHE2bfIU61-V1TIFN6mzo0dtH9xjp6jx6XK5p5HR5gNnbxOSI6ihZXVVlN4J214Gpo8iEpQdCduY7RTezMEnHMHon-0RE-bfPjcSc17igGG9q65ZVvOetywh6nQeJry9VZGu5RrC6kj8p0yx3PiUHPUTcOFIY4VHpAtNgZVLTOKfWOdfxZ2TNOWrxqzC9B3yP48Udz8NQ5a_vtNnkl2lrCznsory7SBkgRPDJMaLvoNrKaeslkialX_R1un2PeQSYY24ApMnPv2" />
                                <div
                                    className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                </div>
                            </div>
                            <p className="text-[10px] uppercase tracking-widest text-gold mb-1">Heritage Series</p>
                            <h3 className="text-xl font-serif">The Royal Solitaire</h3>
                            <p className="text-white/40 text-sm mt-2">$24,500</p>
                        </div>
                    </div>
                </div>
            </section>
            {/* END: Collections Grid */}

            {/* BEGIN: Heritage Spotlight */}
            <section className="py-24 bg-charcoal relative overflow-hidden" data-purpose="heritage-section">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
                    <div className="w-full md:w-1/2">
                        <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">Legacy Carved in <span className="italic">Purest
                            Gold</span></h2>
                        <p className="text-white/60 leading-relaxed mb-10 max-w-lg">
                            For generations, Tanishq has been a custodian of India's jewelry heritage. Each piece is a marriage of ancient
                            craftsmanship and futuristic design vision, creating icons that transcend time.
                        </p>
                        <div className="grid grid-cols-2 gap-8 mb-12">
                            <div>
                                <h4 className="text-gold text-2xl font-serif mb-2">22K</h4>
                                <p className="text-xs uppercase tracking-widest text-white/40">Purest Hallmark</p>
                            </div>
                            <div>
                                <h4 className="text-gold text-2xl font-serif mb-2">150+</h4>
                                <p className="text-xs uppercase tracking-widest text-white/40">Master Artisans</p>
                            </div>
                        </div>
                        <button
                            className="px-10 py-4 border border-gold/40 text-gold text-xs uppercase tracking-widest hover:bg-gold hover:text-obsidian transition-all duration-300 rounded-twelve">
                            Discover Our Heritage
                        </button>
                    </div>
                    <div className="w-full md:w-1/2">
                        <div className="relative">
                            {/* Main Heritage Image */}
                            <img alt="Craftsmanship" className="rounded-twelve card-aura w-full shadow-2xl"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaREkiJS8JnmQWqPltFbHHIV1XdsWUi7QuLU5C-gTLZFAUXUWcsKxZagyB-yzKX2hgw2PCbjdoFzyAQjKsDBPVjoP62A0tfKo1IrNw_dLLQmP1yDjysZPxB0ZbMaUXc0GQ5kkB9sD0mGyn9pUEAqnt1YL-phTKcvPetEjrwx3pYQWSnuFmaOT-slyi5iJJxZnu4v2Ag5NikFoC1ZEelcYgSTQIb-MB9yP27f0k1RIs-zBGGxX--zDvBWl7wSh71-fWpdQtW-HZA6Q1" />
                            {/* Floating Accessory Image */}
                            <div
                                className="absolute -bottom-10 -left-10 w-48 h-48 rounded-twelve overflow-hidden border-4 border-obsidian shadow-2xl hidden md:block">
                                <img alt="Detail View" className="w-full h-full object-cover"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWnn8mniyZdWHQ6mwGe245qa8GsXzoFcFN3HbXFvCiWGCzDz-iWynb9883OrbLlqc2mPOFbLMv0TwCWRcRGs430QlBtaM1cAofGYI8PQgwXG2g28kpNaoK1wWKSBdI8GoEEL-Z73UPcg3GG8_gM747-ORx5Z6dtpSiZBtYs-iO0Eo47CcomgkkXTEsi8HdU7qNfAx6SjngSN8MBRpJgmC41Ayz0TJreukyscI30w-Ur3yhPPkEeWRnUwmmzn7uxME3cvzTA0weLJBi" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* END: Heritage Spotlight */}

            {/* BEGIN: Footer */}
            {/* <footer className="bg-obsidian border-t border-white/5 pt-20 pb-10" data-purpose="main-footer">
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
            </footer> */}
            {/* END: Footer */}
        </div>
    );
};

export default Landing;
