import { Link } from 'react-router-dom';

export default function CareGuide() {
    return (
        <main className="max-w-4xl mx-auto px-6 py-20">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-light tracking-tight mb-4">Jewellery Care Guide</h1>
                <p className="text-slate-500 max-w-2xl mx-auto">Learn how to maintain the pristine beauty of your Muse jewellery for generations to come.</p>
            </div>
            
            <div className="space-y-12">
                <div className="bg-primary/5 border border-primary/10 rounded-xl p-8 md:p-12 hover:border-primary/30 transition-colors">
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary text-3xl">flare</span>
                        General Care
                    </h2>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                        We recommend removing your jewellery before engaging in activities that could subject it to impact, scratching, or exposure to harsh chemicals. Always put your jewellery on last when styling and dressing to avoid snags or applying cosmetics to the pieces.
                    </p>
                    <ul className="list-disc list-inside text-slate-600 dark:text-slate-300 space-y-2 ml-2">
                        <li>Store your pieces individually in the provided Muse pouches or a soft-lined jewellery box.</li>
                        <li>Avoid direct contact with perfumes, hairsprays, and lotions.</li>
                        <li>Remove jewellery before swimming in chlorine pools or the ocean.</li>
                    </ul>
                </div>

                <div className="bg-primary/5 border border-primary/10 rounded-xl p-8 md:p-12 hover:border-primary/30 transition-colors">
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary text-3xl">diamond</span>
                        Diamonds & Gemstones
                    </h2>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                        To clean your diamond pieces, use a soft bristle brush with warm water and a mild, ammonia-free soap. Gently scrub around the setting to remove dust and oils that can reduce brilliance. Rinse thoroughly and dry with a lint-free cloth. Note that softer stones like emeralds, pearls, and opals require gentler care—clean only with a damp, soft cloth and never use ultrasonic cleaners.
                    </p>
                </div>
            </div>

            <div className="mt-16 text-center">
                <Link to="/collection/all" className="inline-block bg-primary text-background-dark px-10 py-4 font-bold uppercase tracking-widest text-sm rounded hover:scale-105 transition-transform">
                    Return to Collection
                </Link>
            </div>
        </main>
    );
}
