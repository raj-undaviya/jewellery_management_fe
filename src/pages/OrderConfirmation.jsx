import { useLocation, Link } from 'react-router-dom';

export default function OrderConfirmation() {
    const location = useLocation();
    const orderId = location.state?.orderId || 'UNKNOWN_ORDER_ID';

    return (
        <main className="min-h-[70vh] flex items-center justify-center p-6">
            <div className="max-w-xl w-full text-center space-y-8 p-10 bg-white dark:bg-background-dark border border-primary/20 rounded-2xl shadow-xl shadow-primary/5">
                <div className="w-24 h-24 mx-auto bg-primary/10 rounded-full flex items-center justify-center border-4 border-primary">
                    <span className="material-symbols-outlined text-5xl text-primary">done_all</span>
                </div>

                <div>
                    <h1 className="text-4xl font-display font-extrabold text-slate-900 dark:text-slate-100 mb-4">Order Confirmed!</h1>
                    <p className="text-slate-500 dark:text-slate-400">Thank you for placing your order with MUSE Jewellery. We have received your request and will begin processing it shortly.</p>
                </div>

                <div className="p-6 bg-slate-50 dark:bg-slate-900/50 rounded-lg text-left border border-slate-100 dark:border-slate-800">
                    <p className="text-xs uppercase font-bold tracking-widest text-slate-400 mb-1">Order Reference</p>
                    <p className="text-lg font-mono font-medium text-slate-800 dark:text-slate-200">{orderId}</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Link to="/orders/history" className="px-8 py-3 bg-primary text-background-dark font-bold text-sm uppercase tracking-widest rounded-lg transition-transform hover:-translate-y-1 shadow-md">
                        View Order History
                    </Link>
                    <Link to="/" className="px-8 py-3 border border-primary/20 text-slate-600 dark:text-slate-300 font-bold text-sm uppercase tracking-widest rounded-lg transition-colors hover:bg-primary/5">
                        Continue Shopping
                    </Link>
                </div>
            </div>
        </main>
    );
}
