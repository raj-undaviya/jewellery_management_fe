import { Link } from 'react-router-dom';
import heroImg from '../assets/banner.png';
import rivaahImg from '../assets/Container (1).png';
import miaImg from '../assets/Container (2).png';
import aveenImg from '../assets/Container (3).png';

export default function Home() {
    return (
        <main className="bg-[#1c1614] min-h-screen font-sans overflow-hidden">
            {/* Hero Banner */}
            <section className="relative w-full min-h-[90vh] flex items-center pt-20 pb-32">
                <div className="absolute inset-0 z-0">
                    <img
                        src={heroImg}
                        alt="Diamond Necklace"
                        className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1c1614] via-transparent to-[#1c1614]/30"></div>
                </div>

                <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
                    <div className="max-w-2xl">
                        <span className="text-[#f97316] text-[10px] font-bold tracking-[0.2em] uppercase mb-6 block">
                            FINE JEWELLERY
                        </span>
                        <h1 className="text-white text-5xl md:text-7xl font-serif leading-[1.1] mb-8">
                            Masterpieces of<br />Indian<br />Craftsmanship
                        </h1>
                        <p className="text-[#c8c2bc] text-[15px] leading-relaxed max-w-md mb-10 font-medium">
                            Discover our latest array of brilliant and exquisite pieces of findings, love, and grandeur courtesy.
                        </p>
                        <Link to="/collection/all" className="inline-block bg-[#f97316] hover:bg-[#ea580c] text-white text-[11px] font-bold uppercase tracking-widest py-4 px-8 transition-colors">
                            EXPLORE COLLECTION
                        </Link>
                    </div>
                </div>
            </section>

            {/* Rivaah Section */}
            <section className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-24 md:py-32 flex flex-col md:flex-row items-center gap-16 lg:gap-32">
                <div className="w-full md:w-5/12 order-2 md:order-1">
                    <span className="text-[#f97316] text-[10px] font-bold tracking-[0.2em] uppercase mb-4 block">
                        BRIDAL COLLECTION
                    </span>
                    <h2 className="text-white text-[44px] md:text-5xl font-serif mb-6 leading-tight tracking-wide">
                        Rivaah
                    </h2>
                    <p className="text-[#e2dbd6] text-[15px] leading-relaxed mb-10 font-medium">
                        Make the most of our most cherished and curated pieces. Detailed with exquisite craftsmanship and the finest purity to handcraft magnificent masterpieces that will be passed on for generations.
                    </p>
                    <div className="flex flex-col gap-5">
                        <div className="flex items-center gap-4">
                            <span className="material-symbols-outlined text-[#f97316] text-[20px]">diamond</span>
                            <span className="text-[#c8c2bc] text-[13px] font-bold uppercase tracking-wider">Handcrafted Magic</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="material-symbols-outlined text-[#f97316] text-[20px]">palette</span>
                            <span className="text-[#c8c2bc] text-[13px] font-bold uppercase tracking-wider">Customized Regional Designs</span>
                        </div>
                    </div>
                    <div className="mt-10">
                        <Link to="/collection/all" className="inline-flex items-center justify-between px-6 py-3 border border-white text-white bg-transparent hover:bg-white/10 transition-colors uppercase tracking-widest text-[13px] font-bold min-w-[200px] w-max">
                            Explore Rivaah <span className="material-symbols-outlined">arrow_forward</span>
                        </Link>
                    </div>
                </div>
                <div className="w-full md:w-7/12 order-1 md:order-2">
                    <div className="relative aspect-[3/4] w-full max-w-md ml-auto">
                        <img
                            src={rivaahImg}
                            alt="Rivaah Bridal Jewelry"
                            className="w-full h-full object-cover shadow-2xl rounded-sm border border-[#362b25]"
                        />
                    </div>
                </div>
            </section>

            {/* Mia Section */}
            <section className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-24 md:py-32 flex flex-col md:flex-row items-center gap-16 lg:gap-32 bg-[#1f1915]">
                <div className="w-full md:w-6/12">
                    <div className="relative aspect-square w-full max-w-lg mr-auto">
                        <img
                            src={miaImg}
                            alt="Mia Modern Jewelry"
                            className="w-full h-full object-cover shadow-2xl rounded-sm border border-[#362b25]"
                        />
                    </div>
                </div>
                <div className="w-full md:w-5/12">
                    <span className="text-[#f97316] text-[10px] font-bold tracking-[0.2em] uppercase mb-4 block">
                        MODERN ELEGANCE
                    </span>
                    <h2 className="text-white text-[44px] md:text-5xl font-serif mb-6 leading-tight tracking-wide">
                        Mia
                    </h2>
                    <p className="text-[#e2dbd6] text-[15px] leading-relaxed mb-12 font-medium">
                        Everyday wear diamond jewelry that brings out the diva in you. Featuring lightweight, minimalist designs with a touch of elegance that compliment your work attire or date night in one go.
                    </p>
                    <div className="flex items-center gap-16">
                        <div className="flex flex-col items-center">
                            <span className="text-[#f97316] font-bold text-xl mb-1">14K</span>
                            <span className="text-[#c8c2bc] text-[9px] font-bold uppercase tracking-widest text-center">Solid<br />Gold</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-[#f97316] font-bold text-xl mb-1">100%</span>
                            <span className="text-[#c8c2bc] text-[9px] font-bold uppercase tracking-widest text-center">Hallmarked<br />Jewelry</span>
                        </div>
                    </div>
                    <div className="mt-10">
                        <Link to="/collection/all" className="inline-flex items-center justify-between px-6 py-3 border border-white text-white bg-transparent hover:bg-white/10 transition-colors uppercase tracking-widest text-[13px] font-bold min-w-[200px] w-max">
                            Explore Mia <span className="material-symbols-outlined">arrow_forward</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Aveen Section */}
            <section className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-24 md:py-32 flex flex-col md:flex-row items-center gap-16 lg:gap-32">
                <div className="w-full md:w-5/12 order-2 md:order-1">
                    <span className="text-[#f97316] text-[10px] font-bold tracking-[0.2em] uppercase mb-4 block">
                        HERITAGE PIECES
                    </span>
                    <h2 className="text-white text-[44px] md:text-5xl font-serif mb-6 leading-tight tracking-wide">
                        Aveen
                    </h2>
                    <p className="text-[#e2dbd6] text-[15px] leading-relaxed mb-10 font-medium">
                        A tribute to our rich architectural finesse and temple heritage pieces that were brought to life by master craftsmen over hundreds of hours of delicate artistry.
                    </p>
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-8 h-8 rounded-full bg-emerald-700 flex items-center justify-center text-white text-[10px] font-bold border border-[#f97316]/30">EM</div>
                        <div className="w-8 h-8 rounded-full bg-red-700 flex items-center justify-center text-white text-[10px] font-bold border border-[#f97316]/30">RU</div>
                        <div className="w-8 h-8 rounded-full bg-blue-900 flex items-center justify-center text-white text-[10px] font-bold border border-[#f97316]/30">SA</div>
                        <span className="text-[#c8c2bc] text-[11px] font-bold uppercase tracking-wider ml-2">Precious Gemstones</span>
                    </div>
                    <div className="mt-10">
                        <Link to="/collection/all" className="inline-flex items-center justify-between px-6 py-3 border border-white text-white bg-transparent hover:bg-white/10 transition-colors uppercase tracking-widest text-[13px] font-bold min-w-[200px] w-max">
                            Explore Aveen <span className="material-symbols-outlined">arrow_forward</span>
                        </Link>
                    </div>
                </div>
                <div className="w-full md:w-7/12 order-1 md:order-2">
                    <div className="relative aspect-[4/5] w-full max-w-md ml-auto">
                        <img
                            src={aveenImg}
                            alt="Aveen Heritage Pieces"
                            className="w-full h-full object-cover shadow-2xl rounded-sm border border-[#362b25]"
                        />
                    </div>
                </div>
            </section>

            {/* Inquiry Form Section */}
            <section className="w-full max-w-[1000px] mx-auto px-6 py-12 mb-20">
                <div className="bg-[#241c18] border border-[#362b25] rounded-xl p-8 md:p-12 shadow-inner">
                    <h3 className="text-white text-xl md:text-2xl font-bold mb-8 text-center md:text-left">Customize Jewellery Inquiry</h3>
                    <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                        <div className="flex flex-col md:flex-row gap-6">
                            <div className="w-full md:w-1/2 flex flex-col gap-2">
                                <label className="text-[#c8c2bc] text-[11px] font-bold uppercase tracking-wider">Your Name *</label>
                                <input type="text" className="bg-[#1c1614] border border-[#362b25] rounded text-white px-4 py-3 focus:ring-1 focus:ring-[#f97316] outline-none placeholder-[#877a73] text-sm" placeholder="John Doe" />
                            </div>
                            <div className="w-full md:w-1/2 flex flex-col gap-2">
                                <label className="text-[#c8c2bc] text-[11px] font-bold uppercase tracking-wider">Phone Number *</label>
                                <input type="tel" className="bg-[#1c1614] border border-[#362b25] rounded text-white px-4 py-3 focus:ring-1 focus:ring-[#f97316] outline-none placeholder-[#877a73] text-sm" placeholder="+1 (555) 000-0000" />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-[#c8c2bc] text-[11px] font-bold uppercase tracking-wider">Email Address *</label>
                            <input type="email" className="bg-[#1c1614] border border-[#362b25] rounded text-white px-4 py-3 focus:ring-1 focus:ring-[#f97316] outline-none placeholder-[#877a73] text-sm" placeholder="john@example.com" />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-[#c8c2bc] text-[11px] font-bold uppercase tracking-wider">Reference Photo / Upload</label>
                            <div className="bg-[#1c1614] border border-dashed border-[#5b4a42] rounded text-center px-4 py-8 flex flex-col items-center justify-center cursor-pointer hover:bg-[#1a1412] transition-colors">
                                <span className="material-symbols-outlined text-[#f97316] text-3xl mb-2">cloud_upload</span>
                                <span className="text-white text-sm font-medium">Click to upload reference image</span>
                                <span className="text-[#877a73] text-[10px] mt-1">Format: JPG, PNG, PDF</span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-[#c8c2bc] text-[11px] font-bold uppercase tracking-wider">Budget Expectations *</label>
                            <select className="bg-[#1c1614] border border-[#362b25] rounded text-white px-4 py-3 focus:ring-1 focus:ring-[#f97316] outline-none text-sm appearance-none cursor-pointer">
                                <option>Select a budget range</option>
                                <option>$1,000 - $5,000</option>
                                <option>$5,000 - $10,000</option>
                                <option>$10,000+</option>
                            </select>
                        </div>

                        <button className="mt-4 w-full bg-[#f97316] hover:bg-[#ea580c] text-white font-bold uppercase tracking-widest text-[12px] py-4 rounded transition-colors flex items-center justify-center gap-2">
                            Book an Appointment
                            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                        </button>
                    </form>
                </div>
            </section>

            {/* Subscribe Section */}
            <section className="w-full bg-[#1c1614] py-24 border-t border-[#362b25] flex flex-col items-center justify-center text-center px-6">
                <span className="material-symbols-outlined text-[#f97316] text-4xl mb-6">mail</span>
                <p className="text-[#c8c2bc] text-[11px] font-bold tracking-[0.2em] uppercase mb-8 max-w-md leading-relaxed">
                    SUBSCRIBE TO RECEIVE NEWS AND UPDATES AND OUR LATEST OFFERS AND EVENTS.
                </p>
                <div className="flex w-full max-w-[400px]">
                    <input
                        type="email"
                        placeholder="Your email address"
                        className="flex-1 bg-black text-white px-5 py-3.5 text-[13px] border border-[#362b25] border-r-0 focus:border-[#f97316] focus:outline-none placeholder-[#877a73] rounded-l"
                    />
                    <button className="bg-[#f97316] hover:bg-[#ea580c] text-white text-[11px] font-bold uppercase tracking-widest px-6 transition-colors rounded-r">
                        SUBSCRIBE
                    </button>
                </div>
            </section>
        </main>
    );
}
