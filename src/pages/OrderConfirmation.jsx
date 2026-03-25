import { useLocation, Link } from 'react-router-dom';

export default function OrderConfirmation() {
    const location = useLocation();
    const orderId = location.state?.orderId || 'UNKNOWN_ORDER_ID';

    return (
        <main className="bg-[#f9f9fc] min-h-screen flex items-center justify-center p-6 font-sans">
            <div className="max-w-xl w-full text-center space-y-8 p-10 bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
                <div className="w-24 h-24 mx-auto bg-[#fff6f2] rounded-full flex items-center justify-center border-4 border-[#ffedd5]">
                    <span className="material-symbols-outlined text-5xl text-[#ea580c]">done_all</span>
                </div>

                <div>
                    <h1 className="text-[32px] font-extrabold text-[#1a1512] mb-4 tracking-tight leading-tight">Order Confirmed!</h1>
                    <p className="text-[#52525b] text-[15px] leading-relaxed">Thank you for placing your order with Radhe Imitations. We have received your request and will begin processing it shortly.</p>
                </div>

                <div className="p-6 bg-gray-50/50 rounded-xl text-left border border-gray-100 shadow-sm">
                    <p className="text-[11px] uppercase font-bold tracking-widest text-gray-400 mb-2">Order Reference</p>
                    <p className="text-lg font-mono font-bold text-[#1a1512]">{orderId}</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                    <Link to="/orders/history" className="px-8 py-3.5 bg-[#ea580c] text-white font-bold text-[13px] uppercase tracking-wider rounded-lg transition-transform hover:-translate-y-0.5 shadow-[0_8px_15px_-3px_rgba(234,88,12,0.3)] w-full sm:w-auto flex items-center justify-center">
                        View Order
                    </Link>
                    <Link to="/collection/all" className="px-8 py-3.5 border border-gray-200 text-[#52525b] font-bold text-[13px] uppercase tracking-wider rounded-lg transition-colors hover:bg-gray-50 hover:text-[#1a1512] w-full sm:w-auto flex items-center justify-center">
                        Continue Shopping
                    </Link>
                </div>
            </div>
        </main>
    );
}
