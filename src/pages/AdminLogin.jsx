import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { adminLogin } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await adminLogin(email, password);
        if (result.success) {
            navigate('/admin');
        } else {
            alert(result.message);
        }
    };

    return (
        <main className="flex-1 flex items-center justify-center px-4 py-12 min-h-[80vh] bg-slate-50 dark:bg-background-dark">
            <div className="w-full max-w-[480px] bg-white dark:bg-slate-900 p-8 md:p-12 rounded-xl shadow-2xl shadow-primary/10 border border-primary/20 relative z-10 overflow-hidden">
                {/* Decorative header patch */}
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-[#d4a817]"></div>

                <div className="flex flex-col gap-3 mb-10 text-center">
                    <div className="w-16 h-16 bg-primary/10 mx-auto rounded-full flex items-center justify-center mb-2">
                        <span className="material-symbols-outlined text-3xl text-primary">security</span>
                    </div>
                    <h2 className="text-slate-900 dark:text-white text-3xl font-serif font-bold tracking-tight">System Admin</h2>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-widest">Restricted Access Portal</p>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                    {/* Email Input */}
                    <div className="flex flex-col gap-2">
                        <label className="text-slate-700 dark:text-slate-200 text-xs font-bold uppercase tracking-widest px-1">Admin Email</label>
                        <input
                            className="form-input flex w-full rounded-lg text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 focus:ring-primary h-14 px-4 text-sm transition-all outline-none"
                            placeholder="admin@muse.com"
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    {/* Password Input */}
                    <div className="flex flex-col gap-2">
                        <label className="text-slate-700 dark:text-slate-200 text-xs font-bold uppercase tracking-widest px-1">Security Key</label>
                        <div className="relative flex items-center">
                            <input
                                className="form-input flex w-full rounded-lg text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 focus:ring-primary h-14 px-4 pr-12 text-sm transition-all outline-none"
                                placeholder="..."
                                type="password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required
                            />
                            <button className="absolute right-4 text-slate-400 hover:text-primary transition-colors" type="button">
                                <span className="material-symbols-outlined">key</span>
                            </button>
                        </div>
                    </div>

                    {/* Login Button */}
                    <button
                        className="w-full bg-slate-900 dark:bg-slate-100 dark:text-slate-900 hover:bg-primary dark:hover:bg-primary hover:text-white dark:hover:text-white h-14 rounded-lg font-bold text-sm uppercase tracking-widest shadow-lg transition-all transform active:scale-[0.98] cursor-pointer"
                        type="submit"
                    >
                        Authenticate
                    </button>
                </form>

                <div className="mt-8 text-center bg-red-50 dark:bg-red-900/10 p-4 rounded-lg border border-red-100 dark:border-red-900/30">
                    <p className="text-red-600 dark:text-red-400 text-xs font-medium flex items-center justify-center gap-2">
                        <span className="material-symbols-outlined text-[16px]">warning</span>
                        Unauthorized access is prohibited
                    </p>
                </div>
            </div>
        </main>
    );
}
