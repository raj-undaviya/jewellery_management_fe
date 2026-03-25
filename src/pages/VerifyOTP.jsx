import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useLocation, useNavigate } from 'react-router-dom';

export default function VerifyOTP() {
    const [otp, setOtp] = useState('');
    const { verifyOTP } = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const email = location.state?.email || '';

    if (!email) {
        navigate('/forgot-password');
        return null;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        const result = await verifyOTP(email, otp);
        setLoading(false);
        if (result.success) {
            navigate('/reset-password', { state: { email } });
        } else {
            setMessage(result.message);
        }
    };

    return (
        <main className="bg-[#1c1614] min-h-[calc(100vh-100px)] py-16 px-4 flex justify-center items-center font-sans relative">
            <div className="w-full max-w-[480px] bg-[#2a211c] rounded-[24px] p-8 md:p-12 shadow-2xl border border-[#362b25]/50 relative z-10">
                <div className="text-center mb-10">
                    <h1 className="text-white text-[32px] font-bold mb-3 tracking-wide">Verify OTP</h1>
                    <p className="text-[#a39a96] text-[13px]">Enter the 6-digit code sent to {email}</p>
                </div>

                {message && <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-lg text-sm mb-6 text-center">{message}</div>}

                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-2 text-left">
                        <label className="text-[#c8c2bc] text-[12px] ml-1">OTP Code</label>
                        <input
                            className="w-full bg-[#18120f] border border-[#362b25] rounded-xl px-4 py-3.5 text-white text-[14px] placeholder:text-[#5c504a] focus:outline-none focus:border-[#f97316]/50 focus:ring-1 focus:ring-[#f97316]/50 transition-all font-medium tracking-widest text-center"
                            placeholder="------"
                            type="text"
                            maxLength="6"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#f97316] hover:bg-[#ea580c] disabled:opacity-50 text-white font-bold text-[14px] py-4 rounded-lg tracking-wide transition-all shadow-lg flex items-center justify-center gap-2 mt-4 cursor-pointer"
                    >
                        {loading ? 'Verifying...' : 'Verify Code'} <span className="material-symbols-outlined text-[18px]">check_circle</span>
                    </button>
                </form>
            </div>
        </main>
    );
}
