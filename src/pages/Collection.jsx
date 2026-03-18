import { useState, useEffect, useContext } from 'react';
import { Link, useLocation, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { WishlistContext } from '../context/WishlistContext';

export default function Collection() {
    const { categoryName } = useParams();
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [allCategories, setAllCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToWishlist, removeFromWishlist, wishlist } = useContext(WishlistContext);
    const location = useLocation();

    // Filter states
    const [selectedMetals, setSelectedMetals] = useState([]);
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    
    // Sort state
    const [sortBy, setSortBy] = useState('New Arrivals');

    // Helper to check if item is in wishlist
    const isInWishlist = (productId) => {
        return wishlist?.items?.some(item => item.productId?._id === productId || item.productId === productId);
    };

    const isAllCollection = !categoryName || categoryName.toLowerCase() === 'all';
    const displayCategory = categoryName ? categoryName.charAt(0).toUpperCase() + categoryName.slice(1).toLowerCase() : 'Collections';
    const pageTitle = isAllCollection ? 'All Collections' : `Fine ${displayCategory}`;
    const pageSubtitle = isAllCollection 
        ? 'Curated collection of our finest jewellery pieces crafted by masters.' 
        : `Curated collection of artisanal ${displayCategory.toLowerCase()} crafted from responsibly sourced precious metals and ethically mined gemstones.`;

    // Fetch categories on mount
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const { data } = await axios.get('/api/categories');
                setAllCategories(data);
            } catch (err) {
                console.error("Could not fetch categories", err);
            }
        };
        fetchCategories();
    }, []);

    // Fetch products whenever filters or category change
    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                let endpoint = '/api/products';
                const queryParams = new URLSearchParams(location.search);
                
                if (!isAllCollection) {
                    try {
                        const { data: categories } = await axios.get('/api/categories');
                        const category = categories.find(c => c.name.toLowerCase() === categoryName.toLowerCase());
                        if (category) {
                            queryParams.set('category', category._id);
                        } else {
                            const searchStr = categoryName.endsWith('s') ? categoryName.slice(0, -1) : categoryName;
                            queryParams.set('keyword', searchStr);
                        }
                    } catch (catErr) {
                        console.error("Could not fetch categories for param", catErr);
                        queryParams.set('keyword', categoryName);
                    }
                }
                
                // Add filter params
                if (selectedMetals.length > 0) {
                    queryParams.set('metalType', selectedMetals.join(','));
                }
                if (minPrice) queryParams.set('minPrice', minPrice);
                if (maxPrice) queryParams.set('maxPrice', maxPrice);

                const queryString = queryParams.toString();
                if (queryString) {
                    endpoint += `?${queryString}`;
                }

                const { data } = await axios.get(endpoint);
                const fallbackImages = [
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuD6bWea0Zgb2HYoemvzCZnzynhO4NzSlRI1BFzeAFoApqsToDOB50WvNJpVeAccfqYLHzHyRe6Pb-_I3wwJ7BpYqOxQvoHSIKTkBsF9mhX8_ZkQk2zT3svVOJxW1qX1YDY4u0P1ww22OV0CxEWs0WokTtzyD3CuGyuMhIgKxKiagrFglwmRYCUxuvyQY2sd5_yLhxPViliBOVd_PRvflQ-SziPmwnUwaQl34EAB_hUcd84DwRTu81rv1p3hA634aSjztMmWjqjHmFk',
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuDySQg41uC0wmqlWQaiRnwu1qC19g0hfp9-93-9T_x1wDRMuw4EFgKGUa8XGyWTmz7YsV6yvdwAcWmvs0NPrnqKkyBWYumtT1_lFHnUgWrc9z90Zhzy-8oSvsCJweCCj3mUmqqTV_mlRAK2HvJyN13eAdIED4nfUlmyeIk_ZYgkJYHkrbHibLUYTTiB3y3qyS9yD1aVie8hUIeGUxC5a3rMe2bW8F3DdYiyMj8rBNaxbrWq056HpcbCTlol8_3xHUzBq_Y7jNSTbSo',
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuBaMkGTPdij4188VIXr2i2838G3AnjVWV2oL-GJy2BV5Cs8KGZdHgdCxQaDXUXrHlK-DjIxq_3vUMyfDREOxulil3pqm-SrjATTKkB2L5BnT3XJlMksp9GTrUAyJm7JvfhNIiFMupsQn5rcWVpkQVcvOyQPZuf0tRLnXaWj3bAvFp17O4u78xcRJ5UJnsavAcbCl2OKOOkjR7xbGXumbshom3Pvo3752AYqoGhOFTMLUPGPN6smvNJXmcjW9pgGOkwDmuzet-ZdWFI'
                ];

                let enhancedProducts = data.map((p, idx) => ({
                    ...p,
                    image: p.images && p.images.length > 0 ? p.images[0] : fallbackImages[idx % fallbackImages.length],
                    collection: p.categoryId?.name || displayCategory,
                    isNew: idx === 0
                }));

                // Sort functionality
                if (sortBy === 'Price: Low to High') {
                    enhancedProducts.sort((a, b) => a.price - b.price);
                } else if (sortBy === 'Price: High to Low') {
                    enhancedProducts.sort((a, b) => b.price - a.price);
                }

                setProducts(enhancedProducts);
            } catch (err) {
                console.error('Failed to fetch products from API.', err);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, [categoryName, location.search, selectedMetals, minPrice, maxPrice, sortBy]);

    const handleMetalChange = (metal) => {
        setSelectedMetals(prev => 
            prev.includes(metal) ? prev.filter(m => m !== metal) : [...prev, metal]
        );
    };

    if (loading) return <div className="p-20 text-center font-bold text-primary animate-pulse">Loading {pageTitle}...</div>;

    return (
        <main className="max-w-[1440px] mx-auto px-4 md:px-10 lg:px-20 py-12">
            {/* Breadcrumbs & Title */}
            <div className="mb-12">
                <nav className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-slate-400 mb-4">
                    <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                    <span className="material-symbols-outlined text-xs">chevron_right</span>
                    <span className="text-primary">{isAllCollection ? 'Collection' : displayCategory}</span>
                </nav>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h2 className="text-5xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">{pageTitle}</h2>
                        <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl text-lg font-light leading-relaxed">
                            {pageSubtitle}
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <label className="text-xs font-bold uppercase tracking-tighter text-slate-400 whitespace-nowrap">Sort By</label>
                        <select 
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="bg-transparent border-b-2 border-primary/20 focus:border-primary text-sm font-semibold py-2 px-4 focus:ring-0 transition-all outline-none cursor-pointer">
                            <option>New Arrivals</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-12">
                {/* Sidebar Filters */}
                <aside className="w-full lg:w-64 flex-shrink-0">
                    <div className="sticky top-28 space-y-10">
                        {/* Categories List */}
                        <div>
                            <h3 className="text-sm font-extrabold uppercase tracking-widest mb-6 flex items-center justify-between">
                                Categories
                                <span className="material-symbols-outlined text-sm text-primary">category</span>
                            </h3>
                            <div className="flex flex-col gap-3">
                                <Link to="/collection/all" className={`text-sm font-bold uppercase tracking-widest transition-colors ${isAllCollection ? 'text-primary' : 'text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}`}>
                                    All Collections
                                </Link>
                                {allCategories.map(cat => (
                                    <Link key={cat._id} to={`/collection/${cat.name.toLowerCase()}`} className={`text-sm font-bold uppercase tracking-widest transition-colors ${categoryName?.toLowerCase() === cat.name.toLowerCase() ? 'text-primary' : 'text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}`}>
                                        {cat.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className="border-t border-primary/10 pt-8">
                            <h3 className="text-sm font-extrabold uppercase tracking-widest mb-6 flex items-center justify-between">
                                Metal Type
                                <span className="material-symbols-outlined text-sm text-primary">keyboard_arrow_down</span>
                            </h3>
                            <div className="space-y-3">
                                {['14kt Yellow Gold', '18kt Rose Gold', 'Platinum', 'Sterling Silver'].map(metal => (
                                    <label key={metal} className="flex items-center gap-3 group cursor-pointer">
                                        <input 
                                            checked={selectedMetals.includes(metal)}
                                            onChange={() => handleMetalChange(metal)}
                                            className="w-4 h-4 rounded-sm border-primary/30 text-primary focus:ring-primary/20 cursor-pointer" 
                                            type="checkbox" 
                                        />
                                        <span className={`text-sm font-medium transition-colors ${selectedMetals.includes(metal) ? 'text-primary' : 'text-slate-600 dark:text-slate-300 group-hover:text-primary'}`}>{metal}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="border-t border-primary/10 pt-8">
                            <h3 className="text-sm font-extrabold uppercase tracking-widest mb-6 flex items-center justify-between">
                                Price Range
                                <span className="material-symbols-outlined text-sm">keyboard_arrow_down</span>
                            </h3>
                            <div className="space-y-3">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-slate-400">$</span>
                                    <input 
                                        value={minPrice}
                                        onChange={(e) => setMinPrice(e.target.value)}
                                        className="w-full bg-primary/5 border-none text-xs p-2 rounded focus:ring-1 focus:ring-primary outline-none" 
                                        placeholder="Min" 
                                        type="number" 
                                    />
                                    <span className="text-slate-400">—</span>
                                    <span className="text-xs text-slate-400">$</span>
                                    <input 
                                        value={maxPrice}
                                        onChange={(e) => setMaxPrice(e.target.value)}
                                        className="w-full bg-primary/5 border-none text-xs p-2 rounded focus:ring-1 focus:ring-primary outline-none" 
                                        placeholder="Max" 
                                        type="number" 
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Product Grid */}
                <div className="flex-1">
                    {products.length === 0 ? (
                        <div className="py-20 text-center flex flex-col items-center justify-center bg-primary/5 rounded-xl border border-primary/10">
                            <span className="material-symbols-outlined text-6xl text-slate-300 dark:text-slate-600 mb-4">inventory_2</span>
                            <h3 className="text-2xl font-bold text-slate-700 dark:text-slate-300 mb-2">No pieces found</h3>
                            <p className="text-slate-500 max-w-sm">We couldn't find any {categoryName && categoryName !== 'all' ? categoryName : 'products'} matching your criteria.</p>
                            <button onClick={() => { setSelectedMetals([]); setMinPrice(''); setMaxPrice(''); }} className="mt-8 px-8 py-3 bg-primary text-background-dark font-bold uppercase tracking-widest text-xs rounded transition-opacity hover:opacity-90 cursor-pointer shadow-lg shadow-primary/20">
                                Clear Filters
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-12">
                            {products.map(product => (
                                <div key={product._id} className="group flex flex-col cursor-pointer">
                                    <Link to={`/product/${product._id}`} className="relative aspect-[4/5] overflow-hidden bg-white dark:bg-slate-800 rounded-lg mb-6 shadow-sm border border-primary/5 block">
                                        <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={product.image} alt={product.name} />
                                        <button
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                if (isInWishlist(product._id)) {
                                                    removeFromWishlist(product._id);
                                                } else {
                                                    addToWishlist(product._id);
                                                }
                                            }}
                                            className={`absolute top-4 right-4 p-2 bg-white/90 dark:bg-background-dark/90 shadow-md rounded-full transition-opacity cursor-pointer ${isInWishlist(product._id) ? 'opacity-100 text-primary' : 'opacity-0 group-hover:opacity-100 hover:text-primary text-slate-400'}`}
                                        >
                                            <span className={isInWishlist(product._id) ? 'material-symbols-outlined material-symbols-filled' : 'material-symbols-outlined'}>favorite</span>
                                        </button>
                                        {product.isNew && (
                                            <div className="absolute bottom-4 left-4">
                                                <span className="bg-primary text-[10px] font-black uppercase tracking-widest text-background-dark px-3 py-1.5 shadow-md rounded-sm">New Collection</span>
                                            </div>
                                        )}
                                    </Link>
                                    <div className="flex flex-col gap-1 px-1">
                                        <div className="flex justify-between items-center">
                                            <p className="text-[10px] uppercase tracking-widest font-bold text-primary">{product.collection}</p>
                                            {product.stock <= 5 && product.stock > 0 && <span className="text-[10px] font-bold text-red-500 uppercase">Low Stock</span>}
                                        </div>
                                        <Link to={`/product/${product._id}`}>
                                            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 group-hover:text-primary transition-colors">{product.name}</h3>
                                        </Link>
                                        <div className="flex items-baseline gap-2 mt-2">
                                            <span className="text-xl font-extrabold text-slate-900 dark:text-slate-100">${(product.price || 0).toLocaleString()}</span>
                                            <span className="text-xs text-slate-400 font-medium border-l border-slate-300 dark:border-slate-700 pl-2">{product.metalType || product.material}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
