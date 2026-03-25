import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { WishlistContext } from '../context/WishlistContext';
import { CartContext } from '../context/CartContext';

export default function Wishlist() {
    const { wishlist, removeFromWishlist } = useContext(WishlistContext);
    const { addToCart } = useContext(CartContext);
    const [activeTab, setActiveTab] = useState('All Items');

    const wishlistItems = wishlist?.items || [];
    const defaultImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuD19Y3i7PmSUqz6x_OHh-qPoVmclEPtBu6AaPe6BjKfpPinxGkIRWOOeRgwUntQNQmneyEvJCKPYWM8vxOnl2S8jwAEuyI35thphr_Pfx4yhgikkVV1i5CXerfzVHj7JGLGgApgpjPcF7F5MVl_jL9sj0xU7XwtX2WYG08Z_NiJcW76E1NBJXQTscNIn4KXWnfOVjnM9m_67qP2PLEw65YDjSHJNWCNmazSLIQfi0truj9-VhDzENkrjm51xa3vRIcmZ2ugvtLF2dY";

    const tabs = ['All Items', 'Necklaces', 'Rings', 'Bangles', 'Earrings'];

    const filteredItems = activeTab === 'All Items'
        ? wishlistItems
        : wishlistItems.filter(item => item.productId?.category?.toLowerCase() === activeTab.toLowerCase());

    const handleAddToCart = (product) => {
        addToCart(product._id, 1);
        alert('Added to cart!');
    };

    const handleMoveAllToCart = () => {
        filteredItems.forEach(item => {
            if (item.productId) {
                addToCart(item.productId._id, 1);
            }
        });
        alert('Items moved to cart!');
    };

    return (
        <main className="bg-[#1e1713] min-h-screen font-sans py-16 px-6 md:px-12 lg:px-24">
            <div className="max-w-[1200px] mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <div>
                        <h1 className="text-white text-5xl font-bold mb-3 tracking-wide font-serif">My Wishlist</h1>
                        <p className="text-[#a89f98] text-[15px] font-medium">Keep track of your favorite obsidian and gold handcrafted pieces.</p>
                    </div>
                    <button
                        onClick={handleMoveAllToCart}
                        disabled={filteredItems.length === 0}
                        className="bg-[#f97316] hover:bg-[#ea580c] disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3.5 rounded font-bold text-[15px] flex items-center justify-center gap-2 transition-colors shrink-0"
                    >
                        <span className="material-symbols-outlined text-[20px]">shopping_cart_checkout</span>
                        Move all to Cart
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex items-center gap-8 border-b border-[#3c312a] mb-12 overflow-x-auto no-scrollbar">
                    {tabs.map((tab) => {
                        const isActive = activeTab === tab;
                        const matchCount = tab === 'All Items' ? wishlistItems.length : wishlistItems.filter(item => item.productId?.category?.toLowerCase() === tab.toLowerCase()).length;
                        return (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`pb-4 text-[15px] font-bold whitespace-nowrap transition-colors relative ${isActive ? 'text-[#f97316]' : 'text-[#a89f98] hover:text-[#e2dbd6]'}`}
                            >
                                {tab} {tab === 'All Items' && `(${wishlistItems.length})`}
                                {isActive && (
                                    <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#f97316]"></div>
                                )}
                            </button>
                        );
                    })}
                </div>

                {filteredItems.length === 0 ? (
                    <div className="text-center py-24 border border-[#3c312a] bg-[#2a221d] rounded-xl shadow-xl">
                        <span className="material-symbols-outlined text-7xl text-[#4a3d35] mb-6 block">favorite_border</span>
                        <h3 className="text-xl font-bold text-[#e2dbd6] mb-4">No items in this category.</h3>
                        <Link to="/collection/all" className="inline-block mt-2 px-8 py-3 bg-[#f97316] hover:bg-[#ea580c] text-white font-bold text-sm rounded transition-colors tracking-wider uppercase">
                            Explore Collection
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredItems.map((item) => {
                            const product = item.productId;
                            if (!product) return null;

                            return (
                                <div key={item._id} className="bg-[#2a221d] border border-[#3c312a] rounded-xl p-4 flex flex-col group hover:border-[#4a3d35] transition-colors">
                                    <div className="relative aspect-square rounded-lg overflow-hidden bg-[#1e1713] mb-5 border border-[#3c312a]/50">
                                        <img
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                            src={product.images && product.images.length > 0 ? product.images[0] : defaultImage}
                                            alt={product.name}
                                        />
                                        <button
                                            className="absolute top-3 right-3 w-8 h-8 bg-[#2a221d] rounded-full flex items-center justify-center text-[#f97316] hover:bg-[#3c312a] transition-colors shadow-lg border border-[#3c312a]"
                                            title="Unfavorite"
                                            onClick={() => removeFromWishlist(product._id)}
                                        >
                                            <span
                                                className="material-symbols-outlined text-[16px] text-current"
                                                style={{ fontVariationSettings: "'FILL' 1" }}
                                            >
                                                favorite
                                            </span>
                                        </button>
                                    </div>
                                    <h3 className="text-white font-bold text-[15px] leading-tight mb-2 line-clamp-2 min-h-[40px]">{product.name}</h3>
                                    <div className="text-[#f97316] font-bold text-[17px] mb-5">₹{(product.price || 0).toLocaleString('en-IN')}</div>
                                    <div className="mt-auto flex items-center gap-3">
                                        <button
                                            onClick={() => handleAddToCart(product)}
                                            className="flex-1 bg-[#f97316] hover:bg-[#ea580c] text-white py-2.5 rounded text-[13px] font-bold flex items-center justify-center gap-2 transition-colors uppercase tracking-wider"
                                        >
                                            <span className="material-symbols-outlined text-[18px]">shopping_cart</span>
                                            Add to Cart
                                        </button>
                                        <button
                                            onClick={() => removeFromWishlist(product._id)}
                                            className="w-[42px] h-[42px] shrink-0 bg-[#3c312a] hover:bg-[#4a3d35] text-[#a89f98] hover:text-white rounded flex items-center justify-center transition-colors border border-[#4a3d35]"
                                            title="Remove"
                                        >
                                            <span className="material-symbols-outlined text-[18px]">delete</span>
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </main>
    );
}
