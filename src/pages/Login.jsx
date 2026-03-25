import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login, adminLogin } = useContext(AuthContext);
    const navigate = useNavigate();
    const [showSuccess, setShowSuccess] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const location = useLocation();
    const from = location.state?.from?.pathname || "/";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // ✅ 1. Try normal user login
        let result = await login(email, password);

        // ✅ 2. Agar fail hua to admin login try karo
        if (!result.success) {
            result = await adminLogin(email, password);
        }

        if (result.success) {
            const role = localStorage.getItem('role');

            console.log("ROLE:", role);

            if (role === 'Admin') {
                navigate('/admin', { replace: true });
            } else {
                navigate(from, { replace: true });
            }

        } else {
            alert(result.message);
        }

        setIsSubmitting(false);
    };

    if (showSuccess) {
        return (
            <main className="bg-[#1c1614] min-h-[calc(100vh-100px)] font-sans flex items-center justify-center p-6 py-20">
                <div className="w-full max-w-[480px] bg-[#261e19] md:bg-[#2a211c] border border-[#362b25]/50 rounded-[28px] p-10 md:p-12 flex flex-col items-center text-center shadow-2xl">
                    <div className="w-[84px] h-[84px] rounded-full border border-[#f97316]/30 flex items-center justify-center mb-8 bg-[#f97316]/5 shadow-[0_0_40px_rgba(249,115,22,0.1)]">
                        <div className="w-[52px] h-[52px] rounded-full border-2 border-[#f97316] flex items-center justify-center bg-transparent">
                            <span className="material-symbols-outlined text-[#f97316] text-[28px] font-bold">check</span>
                        </div>
                    </div>
                    <h2 className="text-white text-3xl font-bold mb-3 font-serif tracking-wide">Success</h2>
                    <h3 className="text-[#f97316] font-semibold text-[15px] mb-6 tracking-wide">Welcome Back to the Inner Circle</h3>
                    <p className="text-[#a39a96] text-[13px] leading-relaxed mb-10 px-2">
                        You have successfully logged in. You now have exclusive access to our bespoke jewelry collections, your wishlist, and orders.
                    </p>
                    <Link to="/collection/all" className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white font-bold text-[13px] py-4 rounded-lg tracking-wider uppercase transition-colors mb-4 block shadow-[0_4px_14px_rgba(249,115,22,0.3)]">
                        EXPLORE COLLECTIONS
                    </Link>
                    <Link to="/" className="w-full bg-[#18120f] hover:bg-black text-[#c8c2bc] hover:text-white text-[13px] font-medium py-4 rounded-lg transition-colors border border-transparent block">
                        Go to Profile
                    </Link>
                    <div className="w-full h-[1px] bg-[#362b25] my-8"></div>
                    <button className="flex items-center justify-center w-full gap-2 text-[#877a73] hover:text-[#c8c2bc] text-[11px] font-medium transition-colors cursor-pointer">
                        <span className="material-symbols-outlined text-[13px]">help</span>
                        Need help? Contact Concierge Support
                    </button>
                </div>
            </main>
        );
    }

    return (
        <main className="bg-[#1c1614] min-h-[calc(100vh-100px)] py-16 px-4 flex justify-center items-center font-sans relative">
            <div className="w-full max-w-[480px] bg-[#2a211c] rounded-[24px] p-8 md:p-12 shadow-2xl border border-[#362b25]/50 relative z-10">
                <div className="text-center mb-10">
                    <h1 className="text-white text-[32px] font-bold mb-3 tracking-wide">Welcome Back</h1>
                    <p className="text-[#a39a96] text-[13px]">Sign in to access your wishlist and orders</p>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-2 text-left">
                        <label className="text-[#c8c2bc] text-[12px] ml-1">Email Address</label>
                        <input
                            className="w-full bg-[#18120f] border border-[#362b25] rounded-xl px-4 py-3.5 text-white text-[14px] placeholder:text-[#5c504a] focus:outline-none focus:border-[#f97316]/50 focus:ring-1 focus:ring-[#f97316]/50 transition-all font-medium"
                            placeholder="example@jewels.com"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="space-y-2 text-left">
                        <label className="text-[#c8c2bc] text-[12px] ml-1">Password</label>
                        <input
                            className="w-full bg-[#18120f] border border-[#362b25] rounded-xl px-4 py-3.5 text-white text-[14px] placeholder:text-[#5c504a] focus:outline-none focus:border-[#f97316]/50 focus:ring-1 focus:ring-[#f97316]/50 transition-all font-medium tracking-widest"
                            placeholder="••••••••"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="flex items-center justify-between pt-2">
                        <label className="flex items-center gap-2 cursor-pointer group">
                            <div className="w-[18px] h-[18px] border border-[#362b25] rounded-[4px] bg-[#18120f] group-hover:border-[#f97316]/50 transition-colors flex items-center justify-center relative">
                                <input type="checkbox" className="opacity-0 absolute inset-0 cursor-pointer peer" />
                                <span className="material-symbols-outlined text-[14px] text-transparent peer-checked:text-[#f97316] transition-colors">check</span>
                            </div>
                            <span className="text-[#a39a96] text-[13px] group-hover:text-[#c8c2bc] transition-colors">Remember Me</span>
                        </label>
                        <Link to="/forgot-password" className="text-[#f97316] text-[13px] hover:text-[#ea580c] transition-colors font-medium">
                            Forgot Password?
                        </Link>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white font-bold text-[14px] py-4 rounded-lg tracking-wide transition-all shadow-lg flex items-center justify-center gap-2 mt-4 cursor-pointer"
                    >
                        Sign In <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                    </button>
                </form>

                <div className="w-full h-[1px] bg-[#362b25] mt-10 mb-8"></div>

                <div className="text-center">
                    <p className="text-[#a39a96] text-[13px]">
                        Don't have an account? <Link to="/register" className="text-[#f97316] font-bold hover:text-[#ea580c] transition-colors ml-1">Sign Up</Link>
                    </p>
                </div>
            </div>
        </main>
    );
}
