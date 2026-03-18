import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await register(name, email, phone, password);
        if (result.success) {
            navigate('/');
        } else {
            alert(result.message);
        }
    };

    return (
        <>
            <main className="flex-1 flex items-center justify-center p-6 md:p-12 min-h-[70vh] relative z-10">
                <div className="w-full max-w-xl bg-white dark:bg-slate-900/90 shadow-2xl rounded-xl overflow-hidden border border-slate-100 dark:border-slate-800">
                    <div className="p-8 md:p-12">
                        <div className="text-center mb-10">
                            <h1 className="font-display text-slate-900 dark:text-slate-100 text-4xl font-bold leading-tight mb-3">Create Your Account</h1>
                            <p className="text-slate-500 dark:text-slate-400 text-sm font-normal tracking-wide">Enter the world of bespoke fine jewellery and exclusive collections.</p>
                        </div>

                        <form className="space-y-6" onSubmit={handleSubmit}>
                            {/* Full Name */}
                            <div className="space-y-2">
                                <label className="text-slate-700 dark:text-slate-300 text-sm font-medium tracking-wide flex items-center gap-2">
                                    <span className="material-symbols-outlined text-xs text-primary">person</span>
                                    FULL NAME
                                </label>
                                <input
                                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-4 py-4 text-slate-900 dark:text-slate-100 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-slate-400"
                                    placeholder="Enter your full name"
                                    type="text"
                                    value={name}
                                    onChange={e => setName(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Email */}
                            <div className="space-y-2">
                                <label className="text-slate-700 dark:text-slate-300 text-sm font-medium tracking-wide flex items-center gap-2">
                                    <span className="material-symbols-outlined text-xs text-primary">mail</span>
                                    EMAIL ADDRESS
                                </label>
                                <input
                                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-4 py-4 text-slate-900 dark:text-slate-100 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-slate-400"
                                    placeholder="email@example.com"
                                    type="email"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Mobile Number */}
                            <div className="space-y-2">
                                <label className="text-slate-700 dark:text-slate-300 text-sm font-medium tracking-wide flex items-center gap-2">
                                    <span className="material-symbols-outlined text-xs text-primary">call</span>
                                    MOBILE NUMBER
                                </label>
                                <input
                                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-4 py-4 text-slate-900 dark:text-slate-100 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-slate-400"
                                    placeholder="+1 (555) 000-0000"
                                    type="tel"
                                    value={phone}
                                    onChange={e => setPhone(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Password */}
                            <div className="space-y-2">
                                <label className="text-slate-700 dark:text-slate-300 text-sm font-medium tracking-wide flex items-center gap-2">
                                    <span className="material-symbols-outlined text-xs text-primary">lock</span>
                                    PASSWORD
                                </label>
                                <div className="relative">
                                    <input
                                        className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-4 py-4 text-slate-900 dark:text-slate-100 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-slate-400"
                                        placeholder="••••••••"
                                        type="password"
                                        value={password}
                                        onChange={e => setPassword(e.target.value)}
                                        required
                                    />
                                    <button className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors cursor-pointer" type="button">
                                        <span className="material-symbols-outlined text-xl">visibility</span>
                                    </button>
                                </div>
                            </div>

                            {/* Register Button */}
                            <button
                                className="w-full bg-[#f2b90d] hover:brightness-105 text-slate-900 font-bold py-4 rounded-lg transition-all transform active:scale-[0.98] shadow-lg shadow-primary/20 tracking-widest text-sm cursor-pointer"
                                type="submit"
                            >
                                CREATE ACCOUNT
                            </button>
                        </form>

                        {/* Sign In Link */}
                        <div className="mt-10 text-center">
                            <p className="text-slate-500 dark:text-slate-400 text-sm">
                                Already have an account?
                                <Link to="/login" className="text-[#f2b90d] font-bold hover:underline underline-offset-4 ml-1">Sign In</Link>
                            </p>
                        </div>

                    </div>
                </div>
            </main>

            {/* Decorative Elements */}
            <div className="fixed top-20 -left-20 w-64 h-64 bg-[#f2b90d]/5 rounded-full blur-3xl pointer-events-none z-0"></div>
            <div className="fixed bottom-20 -right-20 w-80 h-80 bg-[#f2b90d]/5 rounded-full blur-3xl pointer-events-none z-0"></div>
        </>
    );
}
