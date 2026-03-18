import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await login(email, password);
        if (result.success) {
            navigate('/');
        } else {
            alert(result.message);
        }
    };

    return (
        <>
            <main className="flex-1 flex items-center justify-center px-4 py-12 min-h-[70vh]">
                <div className="w-full max-w-[480px] bg-white dark:bg-slate-900 p-8 md:p-12 rounded-xl shadow-xl shadow-primary/5 border border-primary/5 relative z-10">
                    <div className="flex flex-col gap-2 mb-10 text-center">
                        <h2 className="text-slate-900 dark:text-white text-3xl font-serif font-bold tracking-tight">Welcome Back</h2>
                        <p className="text-slate-500 dark:text-slate-400 text-base">Access your premium MUSE account</p>
                    </div>

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {/* Email Input */}
                        <div className="flex flex-col gap-2">
                            <label className="text-slate-700 dark:text-slate-200 text-sm font-medium px-1">Email Address</label>
                            <input
                                className="form-input flex w-full rounded-lg text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 focus:ring-primary h-14 px-4 text-base transition-all outline-none"
                                placeholder="name@example.com"
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        {/* Password Input */}
                        <div className="flex flex-col gap-2">
                            <div className="flex justify-between items-center px-1">
                                <label className="text-slate-700 dark:text-slate-200 text-sm font-medium">Password</label>
                                <Link to="#" className="text-primary text-xs font-medium hover:underline">Forgot Password?</Link>
                            </div>
                            <div className="relative flex items-center">
                                <input
                                    className="form-input flex w-full rounded-lg text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 focus:ring-primary h-14 px-4 pr-12 text-base transition-all outline-none"
                                    placeholder="Enter your password"
                                    type="password"
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    required
                                />
                                <button className="absolute right-4 text-slate-400 hover:text-primary" type="button">
                                    <span className="material-symbols-outlined">visibility</span>
                                </button>
                            </div>
                        </div>

                        {/* Login Button */}
                        <button
                            className="w-full bg-gradient-to-r from-primary to-[#d4a817] hover:brightness-105 text-white h-14 rounded-lg font-bold text-base tracking-wide shadow-lg shadow-primary/20 transition-all transform active:scale-[0.98] cursor-pointer"
                            type="submit"
                        >
                            Sign In
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="relative my-10 text-center">
                        <div aria-hidden="true" className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-200 dark:border-slate-800"></div>
                        </div>
                        <span className="relative bg-white dark:bg-slate-900 px-4 text-xs font-medium uppercase tracking-widest text-slate-400">Exclusive Access</span>
                    </div>

                    {/* CTA */}
                    <div className="text-center">
                        <p className="text-slate-600 dark:text-slate-400 text-sm">
                            New to MUSE?
                            <Link to="/register" className="text-primary font-bold hover:underline ml-1">Create an Account</Link>
                        </p>
                    </div>
                </div>
            </main>

            {/* Background Decoration */}
            <div className="fixed top-0 right-0 z-0 w-1/3 h-screen opacity-5 pointer-events-none">
                <div className="w-full h-full bg-no-repeat bg-right-top bg-contain" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDcu0PunmeBnFN7lBJRMvM2zeNq0ninqRhCXVkS62gHtpChcHBcVN69Xv0fOW2Td-bycW13AecgNp4E3YiM7L4yw4v2YXRikMqNjjs8DutDpz7x6j8cTDpT0Eg9knS1Tr3eMVlrtDpzSIEDc8NBgi_Dn8FXOZQSGnPmF820nnqdVSn1mDYkGNkxnwJqfdLBgZVaGxRD3jH53FBFEwLfaomNO7BYHCaf_wxl7m6MS5pgXj5qw83ETceaEXt57XgXC3bzaejMHLpXpcc")' }}></div>
            </div>
            <div className="fixed bottom-0 left-0 z-0 w-1/4 h-1/2 opacity-10 pointer-events-none">
                <div className="w-full h-full bg-no-repeat bg-left-bottom bg-contain" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuATWlRBCjiWvN9ZvpCns0TD8Zus8im4QCGOjHmSDIKyfDyCnFYQ-Za3h_EHzdtTw23R4U1HKBb7oHZtUHmRaUcU7cZXl3Wh6v0uWZHQ12ApCs-dE3JeDIUuLXK0v1hG40n9wpt5EEWf-e3PlAmEqheBgXMQkhTsOLxoF1Auoa_WZ148Jcc1dHMr5Pyy4Qvsc7QgVa42xOKqxqKcz03MvRkReq8ko0evcHD5GvuT7AWslfj7xnZqSkQ4DXhlLt11iHtv9bnWcKk6Q2s")' }}></div>
            </div>
        </>
    );
}
