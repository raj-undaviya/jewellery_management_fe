import { useState, useContext } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';

export default function ProductDetail() {
    const { id } = useParams();
    const { addToCart } = useContext(CartContext);
    const { addToWishlist, removeFromWishlist, wishlist } = useContext(WishlistContext);
    const [selectedMetal, setSelectedMetal] = useState('18kt Yellow Gold');

    const isInWishlist = (productId) => {
        return wishlist?.items?.some(item => item.productId?._id === productId || item.productId === productId);
    };

    // Dummy product data for visual representation
    const product = {
        _id: id || '1',
        name: 'Solitaire Gold Ring',
        price: 3450.00,
        images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuA0e54bDDgmRujDVjS--y8w8lIPkdc1dNjTVC1I-v4ms1QncP8HFrbDYBLyLUr8HFvGM_X3BLlOpr84WAglCKcD28oklFL7hlj1gd8-grIK_zhquttpxuMfRPfEUW1uNVsFNocVGX0zaRfAFnU2cm9UhyWi0GMegmUs__hPAn8p7s5gRmymKUjM7kFGzb9MVmdBQ8bW1bS4ZRcm-5iST6dXO6ycYEh7grCdENx_llRpCiEPZ_3GAsTqlcEBqZ1BMP_fBKdjsrtqsz4',
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCxb0toDXbLZBc9kqcIqFun9aviQbbNhh1qrA_zz1XF2aLlGw8MXTJ6ABks3McUAMforgLFMvI0LL3I7kcSdL3b0_f5kmkR6R2zcGAnt9e8UmAs0NL6DDt-tcshxZyfeN302lo0L9jznFUDo8s34xnvE3lj8bttEjxU2RTPc4NgkRdqE0V1GJ0TckLVfK1iTYoVxqCcCxCiVzqYLp-sCLqSKWoio6IUMZ3Mecq0SRfujGMkWcPGjIRoxP0jBwswlKwYvHlNVs2kAPQ',
            'https://lh3.googleusercontent.com/aida-public/AB6AXuB_-ouf_P12OjMso1inzN9mZeVyYvmvTnx4uq8t2UZU3Q_p2gpwMUreoH6drsNFm5nI-BXEMjUm2RgX2bwINMl3gUqsWXQrXawYc2nRE_28i16-TeZ31Vi6CGQCsENcb1eg1C7U1A6H3iPavTB6XFB2QuH2ThvVdJGuK-sxgIJ6LemKH6TCBh-7lhDehCMNL3Q4HdWGJXubSF1U_vOOxH7qeeRZrEyL-4syRceqOkpWYDz_w3xPuxd0pHfXavN9fFHr5NqqC6WKBPU',
            'https://lh3.googleusercontent.com/aida-public/AB6AXuD2M1mk5CJ3co50Lg1wR0awn2d6YIfSRpUAftsybujp5Y94xfvXyULLfqxn1tZhRqesI1Hcy9-RBkwfcM2WA0P1-rHVBn32OfYtMu33jRT313h8V_gQKlyK5falxdaLSkko2jUEbqpKaIY1ht16-JrbMDnQj-ouPvTP_VVQikdirH-ZQBL9PHBzxoXcAkHLZJAxIte-mKjJkYG9yt_bQK3UDuPZ3b6cgClhDYxcoOvprrXFflX-Lg-NObyW_FwI1WKEQ7iPqCTBkVk'
        ],
        purity: '18KT (750)',
        weight: '3.85 Grams',
        carat: '1.50 ct.',
        clarity: 'VVS1 / E Grade'
    };

    const [mainImage, setMainImage] = useState(product.images[0]);

    const handleAddToCart = () => {
        addToCart(product, 1);
    };

    return (
        <main className="flex-1 max-w-[1440px] mx-auto w-full px-6 lg:px-20 py-8">
            {/* Breadcrumbs */}
            <nav className="flex items-center gap-2 text-xs uppercase tracking-widest text-slate-500 mb-8">
                <Link className="hover:text-primary transition-colors" to="/">Home</Link>
                <span className="material-symbols-outlined text-[10px]">chevron_right</span>
                <Link className="hover:text-primary transition-colors" to="/collection/rings">Engagement Rings</Link>
                <span className="material-symbols-outlined text-[10px]">chevron_right</span>
                <span className="text-slate-900 dark:text-slate-100 font-bold">Diamond Solitaire</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                {/* Left: Image Gallery */}
                <div className="flex flex-col gap-4">
                    <div className="aspect-[4/5] bg-white dark:bg-slate-800 rounded overflow-hidden relative group cursor-zoom-in">
                        <img
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            src={mainImage}
                            alt={product.name}
                        />
                        <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded text-[10px] font-bold tracking-tighter uppercase text-slate-900">
                            High Definition
                        </div>
                    </div>
                    <div className="flex gap-4 overflow-x-auto no-scrollbar py-2">
                        {product.images.map((img, idx) => (
                            <button
                                key={idx}
                                onClick={() => setMainImage(img)}
                                className={`min-w-[100px] aspect-square rounded border-2 ${mainImage === img ? 'border-primary' : 'border-primary/10 opacity-60'} overflow-hidden hover:opacity-100 transition-opacity cursor-pointer`}
                            >
                                <img className="w-full h-full object-cover" src={img} alt={`${product.name} view ${idx + 1}`} />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right: Product Info */}
                <div className="flex flex-col gap-8">
                    <div className="space-y-2">
                        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">{product.name}</h1>
                        <p className="text-primary font-bold text-2xl">${product.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-widest mb-4">Metal & Finish</h3>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => setSelectedMetal('18kt Yellow Gold')}
                                    className={`w-10 h-10 rounded-full border-2 ${selectedMetal === '18kt Yellow Gold' ? 'border-primary ring-2 ring-transparent ring-offset-2' : 'border-primary/20'} bg-[#E6BE8A] transition-all cursor-pointer`}
                                    title="18kt Yellow Gold"
                                ></button>
                                <button
                                    onClick={() => setSelectedMetal('Platinum')}
                                    className={`w-10 h-10 rounded-full border-2 ${selectedMetal === 'Platinum' ? 'border-primary ring-2 ring-transparent ring-offset-2' : 'border-primary/20'} bg-[#E5E4E2] transition-all cursor-pointer`}
                                    title="Platinum"
                                ></button>
                                <button
                                    onClick={() => setSelectedMetal('Rose Gold')}
                                    className={`w-10 h-10 rounded-full border-2 ${selectedMetal === 'Rose Gold' ? 'border-primary ring-2 ring-transparent ring-offset-2' : 'border-primary/20'} bg-[#F3D1C1] transition-all cursor-pointer`}
                                    title="Rose Gold"
                                ></button>
                            </div>
                            <p className="mt-2 text-xs text-slate-500 uppercase font-medium">{selectedMetal} Selected</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4 border-y border-primary/10 py-6">
                            <div className="space-y-1">
                                <p className="text-[10px] uppercase text-slate-500 font-bold tracking-tighter">Purity</p>
                                <p className="text-sm font-semibold">{product.purity}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] uppercase text-slate-500 font-bold tracking-tighter">Approx. Weight</p>
                                <p className="text-sm font-semibold">{product.weight}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] uppercase text-slate-500 font-bold tracking-tighter">Diamond Carat</p>
                                <p className="text-sm font-semibold">{product.carat}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] uppercase text-slate-500 font-bold tracking-tighter">Diamond Clarity</p>
                                <p className="text-sm font-semibold">{product.clarity}</p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3">
                            <button onClick={handleAddToCart} className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded transition-all uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer">
                                <span className="material-symbols-outlined text-xl">shopping_cart</span>
                                Add to Cart
                            </button>
                            <button
                                onClick={() => isInWishlist(product._id) ? removeFromWishlist(product._id) : addToWishlist(product._id)}
                                className="w-full bg-primary/10 hover:bg-primary/20 text-slate-900 dark:text-slate-100 font-bold py-4 rounded transition-all uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer"
                            >
                                <span className={isInWishlist(product._id) ? 'material-symbols-outlined text-primary' : 'material-symbols-outlined'}>favorite</span>
                                <span className={isInWishlist(product._id) ? 'text-primary' : ''}>
                                    {isInWishlist(product._id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
                                </span>
                            </button>
                        </div>

                        <div className="flex items-center gap-6 py-4">
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">verified</span>
                                <span className="text-[10px] font-bold uppercase tracking-widest">Certified GIA</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">local_shipping</span>
                                <span className="text-[10px] font-bold uppercase tracking-widest">Free Shipping</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">history</span>
                                <span className="text-[10px] font-bold uppercase tracking-widest">30 Day Return</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs: Description & Reviews */}
            <div className="mt-20 border-t border-primary/10 pt-12">
                <div className="flex gap-12 border-b border-primary/10 mb-8">
                    <button className="pb-4 border-b-2 border-primary text-sm font-extrabold uppercase tracking-widest cursor-pointer">Product Details</button>
                    <button className="pb-4 border-b-2 border-transparent text-slate-400 hover:text-slate-600 text-sm font-extrabold uppercase tracking-widest transition-all cursor-pointer">Reviews (24)</button>
                    <button className="pb-4 border-b-2 border-transparent text-slate-400 hover:text-slate-600 text-sm font-extrabold uppercase tracking-widest transition-all cursor-pointer">Shipping Info</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="md:col-span-2 space-y-6">
                        <h2 className="text-2xl font-bold tracking-tight">The Timeless Solitaire</h2>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                            Crafted to symbolize a lifetime of love, this exquisite 1.5 Carat Diamond Solitaire Ring is the epitome of luxury and grace. Each diamond is hand-selected for its exceptional brilliance and mounted in a bespoke setting designed to maximize light performance.
                        </p>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                            The slim, polished band provides a modern yet classic silhouette that complements the center stone perfectly. Every MUSE ring comes with an official GIA certification and a lifetime warranty on craftsmanship.
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3 text-sm font-medium">
                                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                                Hand-forged in ethical recycled 18kt gold
                            </li>
                            <li className="flex items-center gap-3 text-sm font-medium">
                                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                                Conflict-free, GIA certified diamond
                            </li>
                            <li className="flex items-center gap-3 text-sm font-medium">
                                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                                High-polish finish with comfort-fit band
                            </li>
                        </ul>
                    </div>
                    <div className="space-y-6">
                        <div className="bg-primary/5 p-6 rounded border border-primary/10">
                            <h3 className="font-bold text-sm uppercase tracking-widest mb-4">Customer Rating</h3>
                            <div className="flex items-center gap-2 mb-2">
                                <div className="flex text-primary">
                                    <span className="material-symbols-outlined fill-1">star</span>
                                    <span className="material-symbols-outlined fill-1">star</span>
                                    <span className="material-symbols-outlined fill-1">star</span>
                                    <span className="material-symbols-outlined fill-1">star</span>
                                    <span className="material-symbols-outlined fill-1">star</span>
                                </div>
                                <span className="font-bold text-lg">4.9/5</span>
                            </div>
                            <p className="text-xs text-slate-500 uppercase font-bold mb-6">Based on 24 verified purchasers</p>

                            <div className="space-y-4">
                                <div className="space-y-1">
                                    <div className="flex justify-between text-xs font-bold uppercase tracking-tighter">
                                        <span>"Perfect Clarity"</span>
                                        <span>- Sarah M.</span>
                                    </div>
                                    <p className="text-xs text-slate-500 italic">"The stone is even more brilliant in person. Truly breathtaking."</p>
                                </div>
                                <div className="space-y-1">
                                    <div className="flex justify-between text-xs font-bold uppercase tracking-tighter">
                                        <span>"Fast Delivery"</span>
                                        <span>- James L.</span>
                                    </div>
                                    <p className="text-xs text-slate-500 italic">"Arrived in 2 days. Packaging was high-end and secure."</p>
                                </div>
                            </div>
                            <button className="w-full mt-6 text-xs font-bold text-primary uppercase border-b border-primary pb-1 hover:text-primary/70 cursor-pointer">Read all reviews</button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
