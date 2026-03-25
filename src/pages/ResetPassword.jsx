import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useLocation, useNavigate, Link } from 'react-router-dom';

export default function ResetPassword() {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const { resetPassword } = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    const email = location.state?.email || '';

    if (!email) {
        navigate('/forgot-password');
        return null;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        if (password !== confirmPassword) {
            setMessage('Passwords do not match');
            return;
        }

        setLoading(true);
        const result = await resetPassword(email, password);
        setLoading(false);
        if (result.success) {
            setSuccessMsg('Password has been successfully reset. You can now log in.');
        } else {
            setMessage(result.message);
        }
    };

    if (successMsg) {
        return (
            <main className="bg-[#1c1614] min-h-[calc(100vh-100px)] flex items-center justify-center p-6 py-20 font-sans">
                <div className="w-full max-w-[480px] bg-[#2a211c] border border-[#362b25]/50 rounded-[28px] p-10 flex flex-col items-center text-center shadow-2xl">
                    <div className="w-[84px] h-[84px] rounded-full flex items-center justify-center mb-8 bg-[#f97316]/5 shadow-[0_0_40px_rgba(249,115,22,0.1)]">
                        <span className="material-symbols-outlined text-[#f97316] text-[40px]">task_alt</span>
                    </div>
                    <h2 className="text-white text-2xl font-bold mb-3 tracking-wide">Password Reset</h2>
                    <p className="text-[#a39a96] text-[14px] leading-relaxed mb-8">
                        {successMsg}
                    </p>
                    <Link to="/login" className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white font-bold text-[14px] py-4 rounded-lg tracking-wide uppercase transition-colors shadow-lg">
                        Go to Login
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="bg-[#1c1614] min-h-[calc(100vh-100px)] py-16 px-4 flex justify-center items-center font-sans relative">
            <div className="w-full max-w-[480px] bg-[#2a211c] rounded-[24px] p-8 md:p-12 shadow-2xl border border-[#362b25]/50 relative z-10">
                <div className="text-center mb-10">
                    <h1 className="text-white text-[32px] font-bold mb-3 tracking-wide">Reset Password</h1>
                    <p className="text-[#a39a96] text-[13px]">Enter your new password below</p>
                </div>

                {message && <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-lg text-sm mb-6 text-center">{message}</div>}

                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-2 text-left">
                        <label className="text-[#c8c2bc] text-[12px] ml-1">New Password</label>
                        <input
                            className="w-full bg-[#18120f] border border-[#362b25] rounded-xl px-4 py-3.5 text-white text-[14px] placeholder:text-[#5c504a] focus:outline-none focus:border-[#f97316]/50 focus:ring-1 focus:ring-[#f97316]/50 transition-all font-medium tracking-widest"
                            placeholder="••••••••"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="space-y-2 text-left">
                        <label className="text-[#c8c2bc] text-[12px] ml-1">Confirm Password</label>
                        <input
                            className="w-full bg-[#18120f] border border-[#362b25] rounded-xl px-4 py-3.5 text-white text-[14px] placeholder:text-[#5c504a] focus:outline-none focus:border-[#f97316]/50 focus:ring-1 focus:ring-[#f97316]/50 transition-all font-medium tracking-widest"
                            placeholder="••••••••"
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#f97316] hover:bg-[#ea580c] disabled:opacity-50 text-white font-bold text-[14px] py-4 rounded-lg tracking-wide transition-all shadow-lg flex items-center justify-center gap-2 mt-4 cursor-pointer"
                    >
                        {loading ? 'Processing...' : 'Reset Password'} <span className="material-symbols-outlined text-[18px]">lock_reset</span>
                    </button>
                </form>
            </div>
        </main>
    );
}
