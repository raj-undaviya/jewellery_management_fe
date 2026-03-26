import { useState, useEffect, useContext } from 'react';
import { Link, useLocation, useParams, useNavigate } from 'react-router-dom';
import { WishlistContext } from '../context/WishlistContext';
import { CartContext } from '../context/CartContext';
import { categoryAPI, productAPI, subcategoryAPI } from '../services/api';

export default function Collection() {
    const { categoryName } = useParams();
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [allCategories, setAllCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToWishlist, removeFromWishlist, wishlist } = useContext(WishlistContext);
    const { addToCart } = useContext(CartContext);
    const location = useLocation();
    const [subcategories, setSubcategories] = useState([]);
    const [selectedSubcategory, setSelectedSubcategory] = useState('');

    const [searchKeyword, setSearchKeyword] = useState('');

    const [sortBy, setSortBy] = useState('New Arrivals'); // Kept for functional stability if used later

    // Helper to check if item is in wishlist
    const isInWishlist = (productId) => {
        return wishlist?.items?.some(item => item.productId?._id === productId || item.productId === productId);
    };

    const isAllCollection = !categoryName || categoryName.toLowerCase() === 'all';
    const displayCategory = categoryName ? categoryName.charAt(0).toUpperCase() + categoryName.slice(1).toLowerCase() : 'Rivaah';
    const pageTitle = isAllCollection ? 'Rivaah' : displayCategory;
    const pageSubtitle = 'Keep track of your favorite obsidian and gold handcrafted pieces.';

    // Fetch categories on mount
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const { data } = await categoryAPI.getAllCategories();
                setAllCategories(res.data.data || res.data);
            } catch (err) {
                console.error("Could not fetch categories", err);
            }
        };
        fetchCategories();
    }, []);

    useEffect(() => {
        const fetchSubcategories = async () => {
            try {
                if (!categoryName || categoryName === 'all') {
                    setSubcategories([]);
                    return;
                }

                const catRes = await categoryAPI.getAllCategories();
                const categories = catRes.data.data || catRes.data;

                const selectedCategory = categories.find(
                    (c) => c.name.toLowerCase() === categoryName.toLowerCase()
                );

                if (!selectedCategory) return;

                // ✅ Subcategory API call
                const subRes = await subcategoryAPI.getAllSubcategories();
                const allSubs = subRes.data.data || subRes.data;

                // ✅ Filter by categoryId
                const filteredSubs = allSubs.filter(
                    (sub) => sub.categoryId === selectedCategory._id
                );

                setSubcategories(filteredSubs);
            } catch (err) {
                console.error("Subcategory error", err);
            }
        };

        fetchSubcategories();
    }, [categoryName]);

    // Fetch products
    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                let queryParams = new URLSearchParams();

                // ✅ Category filter
                if (!isAllCollection) {
                    const categoriesRes = await categoryAPI.getAllCategories();
                    const categories = categoriesRes.data;

                    const category = categories.find(
                        (c) => c.name.toLowerCase() === categoryName.toLowerCase()
                    );

                    if (category) {
                        queryParams.set('category', category._id);
                    } else {
                        const searchStr = categoryName.endsWith('s')
                            ? categoryName.slice(0, -1)
                            : categoryName;

                        queryParams.set('keyword', searchStr);
                    }
                }

                // ✅ Search filter
                if (searchKeyword) {
                    queryParams.set('keyword', searchKeyword);
                }

                // ✅ Subcategory filter
                if (selectedSubcategory) {
                    queryParams.set('subcategory', selectedSubcategory);
                }

                // ✅ Final API call
                const queryString = queryParams.toString();
                const { data } = await productAPI.getAllProducts(
                    queryString ? `?${queryString}` : ''
                );

                const fallbackImages = [
                    'https://via.placeholder.com/300',
                    'https://via.placeholder.com/300',
                    'https://via.placeholder.com/300'
                ];

                let enhancedProducts = data.map((p, idx) => ({
                    ...p,
                    image:
                        p.images && p.images.length > 0
                            ? p.images[0]
                            : fallbackImages[idx % fallbackImages.length],
                    collection: p.categoryId?.name || displayCategory,
                    isNew: idx === 0
                }));

                // ✅ Sorting
                if (sortBy === 'Price: Low to High') {
                    enhancedProducts.sort((a, b) => a.price - b.price);
                } else if (sortBy === 'Price: High to Low') {
                    enhancedProducts.sort((a, b) => b.price - a.price);
                }

                setProducts(enhancedProducts);
            } catch (err) {
                console.error('Failed to fetch products', err);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [categoryName, sortBy, searchKeyword]);

    if (loading) return <div className="p-20 text-center font-bold text-[#f97316] animate-pulse bg-[#1f1915] min-h-screen">Loading {pageTitle}...</div>;

    return (
        <main className="min-h-screen bg-[#1f1915] w-full px-4 md:px-10 lg:px-20 py-12 font-sans pb-24 border-b border-[#362b25]">
            <div className="max-w-[1280px] mx-auto">
                {/* Breadcrumbs */}
                <nav className="flex items-center gap-2 text-[13px] font-semibold mb-6">
                    <Link to="/" className="text-white hover:text-[#f97316] transition-colors">Home</Link>
                    <strong className="text-white font-bold">&gt;</strong>
                    <span className="text-[#f97316] border-b border-[#f97316] pb-0.5">{pageTitle}</span>
                </nav>

                {/* Title & Subtitle */}
                <div className="mb-12">
                    <h2 className="text-[40px] font-bold text-white tracking-tight mb-2">{pageTitle}</h2>
                    <p className="text-[#a39a96] text-[15px]">
                        {pageSubtitle}
                    </p>
                </div>

                {/* Filter and Search Section */}
                <div className="mb-10">
                    <h3 className="text-lg font-bold text-[#b5aba6] mb-4">Sort by</h3>
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div className="flex flex-nowrap overflow-x-auto no-scrollbar items-center gap-6 md:gap-8 border-b border-[#362b25] flex-grow">
                            <Link
                                to="/collection/all"
                                className={`pb-3 font-semibold text-sm transition-colors border-b-2 whitespace-nowrap ${isAllCollection
                                    ? 'text-[#f97316] border-[#f97316]'
                                    : 'text-[#877a73] border-transparent hover:text-[#c4b9b3]'
                                    }`}
                            >
                                All Items ({products.length})
                            </Link>
                            {allCategories.map(cat => (
                                <Link
                                    key={cat._id}
                                    to={`/collection/${cat.name.toLowerCase()}`}
                                    className={`pb-3 font-semibold text-sm transition-colors border-b-2 whitespace-nowrap ${categoryName?.toLowerCase() === cat.name.toLowerCase()
                                        ? 'text-[#f97316] border-[#f97316]'
                                        : 'text-[#877a73] border-transparent hover:text-[#c4b9b3]'
                                        }`}
                                >
                                    {cat.name}
                                </Link>
                            ))}

                        </div>
                        <div className="w-full md:w-[260px] flex-shrink-0">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search jewelry..."
                                    value={searchKeyword}
                                    onChange={(e) => setSearchKeyword(e.target.value)}
                                    className="w-full bg-[#36281e] text-white placeholder-[#877a73] py-2.5 px-4 rounded focus:outline-none focus:ring-1 focus:ring-[#f97316] text-[13px] border-none"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {subcategories.length > 0 && (
                    <div className="flex gap-4 mt-4 flex-wrap">
                        <button
                            onClick={() => setSelectedSubcategory('')}
                            className={`px-4 py-1 rounded text-sm ${selectedSubcategory === ''
                                ? 'bg-[#f97316] text-white'
                                : 'bg-[#36281e] text-[#a39a96]'
                                }`}
                        >
                            All
                        </button>

                        {subcategories.map((sub) => (
                            <button
                                key={sub._id}
                                onClick={() => setSelectedSubcategory(sub._id)}
                                className={`px-4 py-1 rounded text-sm ${selectedSubcategory === sub._id
                                    ? 'bg-[#f97316] text-white'
                                    : 'bg-[#36281e] text-[#a39a96]'
                                    }`}
                            >
                                {sub.name}
                            </button>
                        ))}
                    </div>
                )}

                {/* Product Grid */}
                {products.length === 0 ? (
                    <div className="py-20 text-center flex flex-col items-center justify-center bg-[#2b211a] rounded-xl border border-[#36281e]">
                        <span className="material-symbols-outlined text-5xl text-[#5b4a42] mb-4">inventory_2</span>
                        <h3 className="text-xl font-bold text-white mb-2">No pieces found</h3>
                        <p className="text-[#a39a96] max-w-sm">We couldn't find any products matching your criteria.</p>
                        <button onClick={() => setSearchKeyword('')} className="mt-6 px-6 py-2.5 bg-[#f97316] text-white font-bold text-sm rounded transition-colors hover:bg-orange-600">
                            Clear Filters
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {products.map((product, index) => (
                            <div key={product._id} className="bg-[#2b211a] border border-[#3a2e28] rounded-[10px] p-3.5 flex flex-col group transition-transform hover:-translate-y-1 duration-300 shadow-sm">
                                <div className="relative aspect-square rounded-lg mb-4 overflow-hidden bg-[#1f1915]">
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
                                        className={`absolute top-2 right-2 p-1.5 rounded-full transition-all z-10 
                                            ${isInWishlist(product._id) ? 'bg-[#1a1412]/80 text-[#f97316]' : 'bg-[#1a1412]/40 text-white hover:bg-[#1a1412]/80'}`}
                                    >
                                        <span className={`material-symbols-outlined text-[18px] ${isInWishlist(product._id) ? 'material-symbols-filled' : ''}`}>
                                            favorite
                                        </span>
                                    </button>
                                    <Link to={`/product/${product._id}`} className="block w-full h-full">
                                        <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out" src={product.image} alt={product.name} />
                                    </Link>
                                </div>
                                <div className="flex-grow flex flex-col px-1">
                                    <Link to={`/product/${product._id}`}>
                                        <h3 className="text-white font-bold text-[14px] mb-1.5 leading-snug hover:text-[#f97316] transition-colors">{product.name}</h3>
                                    </Link>
                                    <p className="text-[#f97316] font-bold text-[17px] mt-auto mb-4">₹{(product.price || 0).toLocaleString()}</p>

                                    <div className="flex flex-col gap-2 mt-auto">
                                        <Link to={`/product/${product._id}`} className="w-full py-2.5 bg-[#1c1613] hover:bg-black text-[#f1f1f1] text-[13px] font-bold text-center rounded transition-colors">
                                            View Details
                                        </Link>
                                        <button
                                            onClick={() => addToCart(product._id)}
                                            className="w-full py-2.5 bg-[#f97316] hover:bg-[#ea580c] text-white text-[13px] font-bold rounded flex items-center justify-center gap-2 transition-colors"
                                        >
                                            <span className="material-symbols-outlined text-[16px]">shopping_cart</span>
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
