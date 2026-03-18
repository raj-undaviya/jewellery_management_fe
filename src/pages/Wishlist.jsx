import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { WishlistContext } from '../context/WishlistContext';
import { CartContext } from '../context/CartContext';

export default function Wishlist() {
    const { wishlist, removeFromWishlist } = useContext(WishlistContext);
    const { addToCart } = useContext(CartContext);

    const wishlistItems = wishlist?.items || [];
    const defaultImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuD19Y3i7PmSUqz6x_OHh-qPoVmclEPtBu6AaPe6BjKfpPinxGkIRWOOeRgwUntQNQmneyEvJCKPYWM8vxOnl2S8jwAEuyI35thphr_Pfx4yhgikkVV1i5CXerfzVHj7JGLGgApgpjPcF7F5MVl_jL9sj0xU7XwtX2WYG08Z_NiJcW76E1NBJXQTscNIn4KXWnfOVjnM9m_67qP2PLEw65YDjSHJNWCNmazSLIQfi0truj9-VhDzENkrjm51xa3vRIcmZ2ugvtLF2dY";

    const handleAddToCart = (productId) => {
        addToCart(productId, 1);
        alert('Added to cart!');
    };

    return (
        <main className="max-w-[1440px] mx-auto px-4 md:px-10 lg:px-20 py-12 min-h-[60vh]">
            <div className="mb-12">
                <nav className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-slate-400 mb-4">
                    <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                    <span className="material-symbols-outlined text-xs">chevron_right</span>
                    <span className="text-primary">Wishlist</span>
                </nav>
                <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">Your Wishlist</h2>
            </div>

            {wishlistItems.length === 0 ? (
                <div className="text-center py-20 bg-primary/5 rounded-xl border border-primary/10">
                    <span className="material-symbols-outlined text-6xl text-primary/30 mb-4">favorite_border</span>
                    <h3 className="text-2xl font-display font-medium text-slate-700 dark:text-slate-300 mb-4">Your wishlist is currently empty.</h3>
                    <Link to="/collection/rings" className="inline-block px-10 py-4 bg-primary text-background-dark font-bold uppercase tracking-widest text-sm hover:scale-105 transition-transform rounded">
                        Explore Collections
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-12">
                    {wishlistItems.map((item) => {
                        const product = item.productId;
                        if (!product) return null; // Handle case if product was deleted but wishlist item remains

                        return (
                            <div key={item._id} className="group flex flex-col relative border border-primary/10 p-4 rounded-xl hover:shadow-xl hover:shadow-primary/5 transition-all bg-white dark:bg-slate-900/50">
                                <Link to={`/product/${product._id}`} className="relative aspect-[4/5] overflow-hidden bg-primary/5 rounded-lg mb-6 block">
                                    <img
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 mix-blend-multiply dark:mix-blend-normal"
                                        src={product.images && product.images.length > 0 ? product.images[0] : defaultImage}
                                        alt={product.name}
                                    />
                                </Link>

                                <button
                                    onClick={() => removeFromWishlist(product._id)}
                                    className="absolute top-6 right-6 p-2 bg-white/90 dark:bg-slate-800/90 rounded-full text-red-500 hover:text-red-600 shadow-sm cursor-pointer z-10 hover:scale-110 transition-transform"
                                    title="Remove from Wishlist"
                                >
                                    <span className="material-symbols-outlined text-sm font-bold shadow-black">close</span>
                                </button>

                                <div className="flex flex-col gap-1 flex-1">
                                    <Link to={`/product/${product._id}`}>
                                        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 group-hover:text-primary transition-colors">{product.name}</h3>
                                    </Link>
                                    <div className="flex items-baseline gap-2 mt-2">
                                        <span className="text-xl font-extrabold text-slate-900 dark:text-slate-100">${(product.price || 0).toLocaleString()}</span>
                                    </div>
                                    <div className="mt-auto pt-6">
                                        <button
                                            onClick={() => handleAddToCart(product._id)}
                                            className="w-full py-3 bg-primary/10 hover:bg-primary text-primary hover:text-background-dark border border-primary transition-colors font-bold text-xs uppercase tracking-widest rounded flex items-center justify-center gap-2 cursor-pointer"
                                        >
                                            <span className="material-symbols-outlined text-sm">shopping_bag</span>
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </main>
    );
}
