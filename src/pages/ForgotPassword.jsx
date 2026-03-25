import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const { forgotPassword } = useContext(AuthContext);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        const result = await forgotPassword(email);
        setLoading(false);
        if (result.success) {
            navigate('/verify-otp', { state: { email } });
        } else {
            setMessage(result.message);
        }
    };

    return (
        <main className="bg-[#1c1614] min-h-[calc(100vh-100px)] py-16 px-4 flex justify-center items-center font-sans relative">
            <div className="w-full max-w-[480px] bg-[#2a211c] rounded-[24px] p-8 md:p-12 shadow-2xl border border-[#362b25]/50 relative z-10">
                <div className="text-center mb-10">
                    <h1 className="text-white text-[32px] font-bold mb-3 tracking-wide">Forgot Password</h1>
                    <p className="text-[#a39a96] text-[13px]">Enter your email and we'll send you an OTP to reset your password</p>
                </div>

                {message && <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-lg text-sm mb-6 text-center">{message}</div>}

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

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#f97316] hover:bg-[#ea580c] disabled:opacity-50 text-white font-bold text-[14px] py-4 rounded-lg tracking-wide transition-all shadow-lg flex items-center justify-center gap-2 mt-4 cursor-pointer"
                    >
                        {loading ? 'Sending...' : 'Send OTP'} <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                    </button>
                </form>

                <div className="w-full h-[1px] bg-[#362b25] mt-10 mb-8"></div>

                <div className="text-center">
                    <p className="text-[#a39a96] text-[13px]">
                        Remembered your password? <Link to="/login" className="text-[#f97316] font-bold hover:text-[#ea580c] transition-colors ml-1">Log In</Link>
                    </p>
                </div>
            </div>
        </main>
    );
}
