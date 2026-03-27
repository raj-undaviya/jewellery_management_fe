import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Register() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [showSuccess, setShowSuccess] = useState(false);
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert("Passwords don't match");
            return;
        }
        const fullName = `${firstName} ${lastName}`;
        const result = await register(fullName, email, username, phone, password);
        if (result.success) {
            setShowSuccess(true);
        } else {
            alert(result.message);
        }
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
                    <h3 className="text-[#f97316] font-semibold text-[15px] mb-6 tracking-wide">Welcome to the Inner Circle</h3>
                    <p className="text-[#a39a96] text-[13px] leading-relaxed mb-10 px-2">
                        Your account has been successfully created. You now have exclusive access to our bespoke jewelry collections.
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
        <main className="bg-[#1c1614] min-h-[calc(100vh-100px)] flex justify-center py-16 px-4 font-sans">
            <div className="w-full max-w-[560px] bg-[#2a211c] rounded-[24px] p-8 md:p-12 shadow-2xl border border-[#362b25]/50 relative z-10 my-auto">
                <div className="text-center mb-10">
                    <h1 className="text-white text-[32px] font-bold mb-3 tracking-wide">Create Your Account</h1>
                    <p className="text-[#a39a96] text-[13px]">Join our inner circle for exclusive access to bespoke imitation jewels</p>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="flex flex-col sm:flex-row gap-5">
                        <div className="space-y-2 flex-1 text-left">
                            <label className="text-[#c8c2bc] text-[12px] ml-1">First Name</label>
                            <input
                                className="w-full bg-[#18120f] border border-[#362b25] rounded-xl px-4 py-3.5 text-white text-[14px] placeholder:text-[#5c504a] focus:outline-none focus:border-[#f97316]/50 focus:ring-1 focus:ring-[#f97316]/50 transition-all font-medium"
                                placeholder="Aarav"
                                type="text"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2 flex-1 text-left">
                            <label className="text-[#c8c2bc] text-[12px] ml-1">Last Name</label>
                            <input
                                className="w-full bg-[#18120f] border border-[#362b25] rounded-xl px-4 py-3.5 text-white text-[14px] placeholder:text-[#5c504a] focus:outline-none focus:border-[#f97316]/50 focus:ring-1 focus:ring-[#f97316]/50 transition-all font-medium"
                                placeholder="Sharma"
                                type="text"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2 text-left">
                        <label className="text-[#c8c2bc] text-[12px] ml-1">Username</label>
                        <input
                            className="w-full bg-[#18120f] border border-[#362b25] rounded-xl px-4 py-3.5 text-white text-[14px] placeholder:text-[#5c504a] focus:outline-none focus:border-[#f97316]/50 focus:ring-1 focus:ring-[#f97316]/50 transition-all font-medium"
                            placeholder="aarav_jewels"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

                    <div className="space-y-2 text-left">
                        <label className="text-[#c8c2bc] text-[12px] ml-1">Email Address</label>
                        <input
                            className="w-full bg-[#18120f] border border-[#362b25] rounded-xl px-4 py-3.5 text-white text-[14px] placeholder:text-[#5c504a] focus:outline-none focus:border-[#f97316]/50 focus:ring-1 focus:ring-[#f97316]/50 transition-all font-medium"
                            placeholder="aarav@luxury.com"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="space-y-2 text-left">
                        <label className="text-[#c8c2bc] text-[12px] ml-1">Phone Number</label>
                        <input
                            className="w-full bg-[#18120f] border border-[#362b25] rounded-xl px-4 py-3.5 text-white text-[14px] placeholder:text-[#5c504a] focus:outline-none focus:border-[#f97316]/50 focus:ring-1 focus:ring-[#f97316]/50 transition-all font-medium"
                            placeholder="+91 98765 43210"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                        />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-5">
                        <div className="space-y-2 flex-1 text-left">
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
                        <div className="space-y-2 flex-1 text-left">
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
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white font-bold text-[14px] py-4 rounded-lg tracking-wide transition-all shadow-[0_4px_14px_rgba(249,115,22,0.3)] flex items-center justify-center gap-2 mt-6 cursor-pointer"
                    >
                        Initialize Membership <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                    </button>
                </form>

                <div className="w-full h-[1px] bg-[#362b25] mt-10 mb-8"></div>

                <div className="text-center">
                    <p className="text-[#a39a96] text-[13px]">
                        Already have an account? <Link to="/login" className="text-[#f97316] font-bold hover:text-[#ea580c] transition-colors ml-1">Sign In</Link>
                    </p>
                </div>
            </div>
        </main>
    );
}
