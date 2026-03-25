import { useState, useContext, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';

import microPaveImg from '../assets/micro_pave.png';
import ethicalSourceImg from '../assets/ethical_source.png';
import bespokeImg from '../assets/bespoke.png';

export default function ProductDetail() {
    const { id } = useParams();
    const { addToCart } = useContext(CartContext);

    const [product, setProduct] = useState(null);
    const [mainImage, setMainImage] = useState('');
    const [loading, setLoading] = useState(true);

    const defaultImages = [
        'https://lh3.googleusercontent.com/aida-public/AB6AXuD6bWea0Zgb2HYoemvzCZnzynhO4NzSlRI1BFzeAFoApqsToDOB50WvNJpVeAccfqYLHzHyRe6Pb-_I3wwJ7BpYqOxQvoHSIKTkBsF9mhX8_ZkQk2zT3svVOJxW1qX1YDY4u0P1ww22OV0CxEWs0WokTtzyD3CuGyuMhIgKxKiagrFglwmRYCUxuvyQY2sd5_yLhxPViliBOVd_PRvflQ-SziPmwnUwaQl34EAB_hUcd84DwRTu81rv1p3hA634aSjztMmWjqjHmFk',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuA0e54bDDgmRujDVjS--y8w8lIPkdc1dNjTVC1I-v4ms1QncP8HFrbDYBLyLUr8HFvGM_X3BLlOpr84WAglCKcD28oklFL7hlj1gd8-grIK_zhquttpxuMfRPfEUW1uNVsFNocVGX0zaRfAFnU2cm9UhyWi0GMegmUs__hPAn8p7s5gRmymKUjM7kFGzb9MVmdBQ8bW1bS4ZRcm-5iST6dXO6ycYEh7grCdENx_llRpCiEPZ_3GAsTqlcEBqZ1BMP_fBKdjsrtqsz4',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDySQg41uC0wmqlWQaiRnwu1qC19g0hfp9-93-9T_x1wDRMuw4EFgKGUa8XGyWTmz7YsV6yvdwAcWmvs0NPrnqKkyBWYumtT1_lFHnUgWrc9z90Zhzy-8oSvsCJweCCj3mUmqqTV_mlRAK2HvJyN13eAdIED4nfUlmyeIk_ZYgkJYHkrbHibLUYTTiB3y3qyS9yD1aVie8hUIeGUxC5a3rMe2bW8F3DdYiyMj8rBNaxbrWq056HpcbCTlol8_3xHUzBq_Y7jNSTbSo',
        'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop'
    ];

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(`/api/products/${id}`);
                setProduct({
                    ...data,
                    // Use actual images or fallbacks
                    images: data.images && data.images.length > 0 ? data.images : defaultImages,
                    // Generate mocked meta details for realism if not strictly in DB
                    purity: '18K Gold',
                    carat: '1.2',
                    clarity: 'VVS1',
                    cutGrade: 'Ideal',
                    weight: '15.5g',
                    originalPrice: data.price ? data.price * 1.25 : 0
                });
                
                if (data.images && data.images.length > 0) {
                    setMainImage(data.images[0]);
                } else {
                    setMainImage(defaultImages[0]);
                }
            } catch (err) {
                console.error('Failed to fetch product details', err);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        if (product) {
            addToCart(product._id, 1);
        }
    };

    const relatedProducts = [
        { name: 'Aura Drop Earrings', price: '$4,200', img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop' },
        { name: 'Aura Solitaire Ring', price: '$8,900', img: 'https://images.unsplash.com/photo-1605100804763-247f67b2548e?q=80&w=600&auto=format&fit=crop' },
        { name: 'Aura Infinity Bracelet', price: '$6,500', img: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop' },
        { name: 'Aura Band Set', price: '$3,100', img: 'https://images.unsplash.com/photo-1599643478524-fb66f7fbcfa0?q=80&w=600&auto=format&fit=crop' }
    ];

    if (loading) {
        return <div className="min-h-screen bg-[#1c1614] flex items-center justify-center text-[#f97316] text-xl font-bold uppercase tracking-widest animate-pulse">Loading Product...</div>;
    }

    if (!product) {
        return <div className="min-h-screen bg-[#1c1614] flex flex-col items-center justify-center text-white text-xl font-bold pt-20">
            Product Not Found
            <Link to="/collection/all" className="mt-6 text-[#f97316] underline text-sm uppercase tracking-widest">Back to Collection</Link>
        </div>;
    }

    return (
        <main className="bg-[#1c1614] min-h-screen font-sans pb-32">
            {/* Top Product Detail Section */}
            <section className="max-w-[1440px] mx-auto px-6 lg:px-24 py-16 lg:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
                    {/* Left: Images */}
                    <div className="flex flex-col gap-6">
                        <div className="aspect-square bg-[#0d0a08] border border-[#362b25] rounded-sm overflow-hidden flex items-center justify-center p-8">
                            <img
                                className="w-full h-full object-contain"
                                src={mainImage}
                                alt={product.name}
                            />
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                            {product.images.slice(0, 4).map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setMainImage(img)}
                                    className={`aspect-square bg-[#0d0a08] border flex items-center justify-center p-2 rounded-sm cursor-pointer transition-colors ${mainImage === img ? 'border-[#f97316]' : 'border-[#362b25] hover:border-[#f97316]/50'}`}
                                >
                                    <img className="w-full h-full object-contain" src={img} alt={`View ${idx + 1}`} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right: Info */}
                    <div className="flex flex-col justify-center">
                        <nav className="text-[#f97316] text-[10px] tracking-[0.2em] font-bold uppercase mb-8 flex items-center gap-2">
                            <Link to="/collection/all" className="hover:text-[#ea580c] transition-colors">COLLECTION</Link>
                            <span>/</span>
                            <span className="text-[#c8c2bc]">{product?.category?.name || 'JEWELRY'}</span>
                        </nav>

                        <h1 className="text-white text-4xl lg:text-[48px] font-serif leading-tight mb-4 tracking-wide">
                            {product.name}
                        </h1>
                        <span className="text-[#f97316] text-[13px] font-bold tracking-[0.05em] block mb-10 uppercase">
                            {product.purity} • {product.carat} Carat GIA Certified
                        </span>

                        <p className="text-[#c8c2bc] text-[13px] leading-relaxed mb-10 max-w-md">
                            {product.description || 'A celestial masterpiece hand-crafted over 120 hours by our master artisans to mimic the rhythmic motion of light, reflecting the inner radiance of the wearer.'}
                        </p>

                        <div className="flex items-center gap-4 mb-12">
                            <div className="flex-1 bg-[#15110e] border border-[#362b25] p-5 rounded-sm flex flex-col items-start gap-2">
                                <span className="text-[#877a73] text-[9px] font-bold tracking-[0.1em] uppercase">CUT GRADE</span>
                                <span className="text-white font-bold text-sm">{product.cutGrade}</span>
                            </div>
                            <div className="flex-1 bg-[#15110e] border border-[#362b25] p-5 rounded-sm flex flex-col items-start gap-2">
                                <span className="text-[#877a73] text-[9px] font-bold tracking-[0.1em] uppercase">CLARITY</span>
                                <span className="text-white font-bold text-sm">{product.clarity}</span>
                            </div>
                            <div className="flex-1 bg-[#15110e] border border-[#362b25] p-5 rounded-sm flex flex-col items-start gap-2">
                                <span className="text-[#877a73] text-[9px] font-bold tracking-[0.1em] uppercase">GOLD WEIGHT</span>
                                <span className="text-white font-bold text-sm">{product.weight}</span>
                            </div>
                        </div>

                        <div className="flex items-end gap-5 mb-10">
                            <span className="text-[#e2dbd6] text-4xl font-serif">₹{(product?.price || 0).toLocaleString()}</span>
                            <span className="text-[#877a73] text-sm font-bold line-through mb-1">₹{(product.originalPrice || 0).toLocaleString()}</span>
                            <span className="bg-[#f97316]/10 border border-[#f97316]/30 text-[#f97316] text-[9px] px-2 py-1 font-bold tracking-widest uppercase rounded-sm mb-2 ml-2">
                                ESTATE VALUE
                            </span>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 mb-6">
                            <button 
                                onClick={handleAddToCart}
                                className="flex-1 bg-[#f97316] hover:bg-[#ea580c] text-white text-[11px] font-bold tracking-[0.1em] uppercase py-4 rounded-sm transition-colors cursor-pointer"
                            >
                                ADD TO CART
                            </button>
                            <button className="flex-1 bg-transparent border border-[#f97316] text-[#f97316] hover:bg-[#f97316]/10 text-[11px] font-bold tracking-[0.1em] uppercase py-4 rounded-sm transition-colors cursor-pointer">
                                BUY NOW
                            </button>
                        </div>
                        
                        <div className="flex items-center justify-center sm:justify-start gap-2">
                            <span className="material-symbols-outlined text-[13px] text-[#877a73]">verified</span>
                            <span className="text-[#877a73] text-[9px] font-bold uppercase tracking-wider">
                                Complimentary Secure Global Shipping & Lifetime Warranty Included
                            </span>
                        </div>
                    </div>
                </div>
            </section>


            {/* The Art of Creation Section */}
            <section className="max-w-[1440px] mx-auto px-6 lg:px-24 py-20 lg:py-32">
                <div className="flex flex-col items-center justify-center mb-16">
                    <h2 className="text-white text-3xl md:text-4xl font-serif mb-6 text-center">The Art of Creation</h2>
                    <div className="w-12 h-[2px] bg-[#f97316] mb-8"></div>
                    <p className="text-[#c8c2bc] text-[13px] max-w-lg text-center leading-relaxed">
                        Every Aura piece undergoes a rigorous 7-stage quality check, from the initial pencil sketch to the final ultrasonic cleaning.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Art Item 1 */}
                    <div className="relative aspect-[3/4] rounded-md overflow-hidden group">
                        <img src={microPaveImg} alt="Micro-Pavé Setting" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-8">
                            <h3 className="text-white text-xl font-serif mb-2">Micro-Pavé Setting</h3>
                            <p className="text-[#c8c2bc] text-[11px] leading-relaxed">
                                Hand-set under high-power magnification for a seamless carpet of brilliance.
                            </p>
                        </div>
                    </div>
                    {/* Art Item 2 */}
                    <div className="relative aspect-[3/4] rounded-md overflow-hidden group">
                        <img src={ethicalSourceImg} alt="Ethical Sourcing" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-8">
                            <h3 className="text-white text-xl font-serif mb-2">Ethical Sourcing</h3>
                            <p className="text-[#c8c2bc] text-[11px] leading-relaxed">
                                Conflict-free diamonds sourced via the Kimberley Process with full traceability.
                            </p>
                        </div>
                    </div>
                    {/* Art Item 3 */}
                    <div className="relative aspect-[3/4] rounded-md overflow-hidden group">
                        <img src={bespokeImg} alt="Bespoke Design" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-8">
                            <h3 className="text-white text-xl font-serif mb-2">Bespoke Design</h3>
                            <p className="text-[#c8c2bc] text-[11px] leading-relaxed">
                                Fluid geometry designed to sit perfectly against the collarbone of any wearer.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Complete the Aura Ensemble Section */}
            <section className="max-w-[1440px] mx-auto px-6 lg:px-24">
                <h2 className="text-[#e2dbd6] text-2xl font-serif mb-12">Complete the Aura Ensemble</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {relatedProducts.map((item, idx) => (
                        <Link to={`/product/${idx}`} key={idx} className="flex flex-col group cursor-pointer">
                            <div className="aspect-square bg-[#0d0a08] border border-[#362b25] flex items-center justify-center p-4 rounded-sm overflow-hidden mb-5">
                                <img src={item.img} alt={item.name} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
                            </div>
                            <span className="text-[#e2dbd6] text-[11px] font-bold uppercase tracking-wider mb-2">{item.name}</span>
                            <span className="text-[#f97316] text-[11px] font-bold">{item.price}</span>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    );
}
