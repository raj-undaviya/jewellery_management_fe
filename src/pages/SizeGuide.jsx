import { Link } from 'react-router-dom';

export default function SizeGuide() {
    return (
        <main className="max-w-4xl mx-auto px-6 py-20">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-light tracking-tight mb-4">Ring Size Guide</h1>
                <p className="text-slate-500 max-w-2xl mx-auto">Find your perfect fit. We offer complimentary resizing within 30 days of purchase.</p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-primary/20 rounded-xl overflow-hidden shadow-lg mb-12">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-primary/10">
                            <th className="p-4 md:p-6 font-bold uppercase tracking-widest text-sm text-slate-800 dark:text-slate-200 border-b border-primary/20">US Size</th>
                            <th className="p-4 md:p-6 font-bold uppercase tracking-widest text-sm text-slate-800 dark:text-slate-200 border-b border-primary/20">UK / AU Size</th>
                            <th className="p-4 md:p-6 font-bold uppercase tracking-widest text-sm text-slate-800 dark:text-slate-200 border-b border-primary/20">EU Size</th>
                            <th className="p-4 md:p-6 font-bold uppercase tracking-widest text-sm text-slate-800 dark:text-slate-200 border-b border-primary/20">Inner Circumference (mm)</th>
                        </tr>
                    </thead>
                    <tbody className="text-slate-600 dark:text-slate-300">
                        <tr className="border-b border-primary/10 hover:bg-primary/5 transition-colors">
                            <td className="p-4 md:p-6">4</td><td className="p-4 md:p-6">H 1/2</td><td className="p-4 md:p-6">47</td><td className="p-4 md:p-6">46.8</td>
                        </tr>
                        <tr className="border-b border-primary/10 hover:bg-primary/5 transition-colors">
                            <td className="p-4 md:p-6">5</td><td className="p-4 md:p-6">J 1/2</td><td className="p-4 md:p-6">49.5</td><td className="p-4 md:p-6">49.3</td>
                        </tr>
                        <tr className="border-b border-primary/10 hover:bg-primary/5 transition-colors">
                            <td className="p-4 md:p-6">6</td><td className="p-4 md:p-6">M</td><td className="p-4 md:p-6">52</td><td className="p-4 md:p-6">51.9</td>
                        </tr>
                        <tr className="border-b border-primary/10 hover:bg-primary/5 transition-colors">
                            <td className="p-4 md:p-6">7</td><td className="p-4 md:p-6">O</td><td className="p-4 md:p-6">54.5</td><td className="p-4 md:p-6">54.4</td>
                        </tr>
                        <tr className="border-b border-primary/10 hover:bg-primary/5 transition-colors">
                            <td className="p-4 md:p-6">8</td><td className="p-4 md:p-6">Q</td><td className="p-4 md:p-6">57</td><td className="p-4 md:p-6">57.0</td>
                        </tr>
                        <tr className="border-b border-primary/10 hover:bg-primary/5 transition-colors">
                            <td className="p-4 md:p-6">9</td><td className="p-4 md:p-6">S</td><td className="p-4 md:p-6">59.5</td><td className="p-4 md:p-6">59.5</td>
                        </tr>
                        <tr className="border-b border-primary/10 hover:bg-primary/5 transition-colors">
                            <td className="p-4 md:p-6">10</td><td className="p-4 md:p-6">T 1/2</td><td className="p-4 md:p-6">62</td><td className="p-4 md:p-6">62.1</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="bg-primary/5 border border-primary/10 rounded-xl p-8 text-center">
                <h3 className="text-xl font-bold mb-4">How to Measure</h3>
                <p className="text-slate-600 dark:text-slate-300 max-w-lg mx-auto mb-6">Wrap a piece of string or paper around the base of your finger. Mark the point where the ends meet with a pen. Measure the string or paper with a ruler in millimeters.</p>
                <Link to="/collection/rings" className="text-primary font-bold uppercase tracking-widest text-sm hover:underline">Shop Rings</Link>
            </div>
        </main>
    );
}
