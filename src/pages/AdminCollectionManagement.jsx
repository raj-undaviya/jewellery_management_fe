import React, { useState, useEffect } from 'react';
import { categoryAPI, subcategoryAPI } from '../services/api';

export default function AdminCollectionManagement() {
    const [subTab, setSubTab] = useState('category'); // 'category' or 'subcategory'
    const [showAddCategoryModal, setShowAddCategoryModal] = useState(false);
    const [showAddSubcategoryModal, setShowAddSubcategoryModal] = useState(false);

    const [categories, setCategories] = useState([]);
    const [subcategories, setSubcategories] = useState([]);
    const [loading, setLoading] = useState(false);

    const [categoryForm, setCategoryForm] = useState({ name: '', description: '' });
    const [subcategoryForm, setSubcategoryForm] = useState({ name: '', description: '', categoryId: '' });

    const [editCategory, setEditCategory] = useState(null);
    const [editSubcategory, setEditSubcategory] = useState(null);

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deleteType, setDeleteType] = useState(null); // 'category' | 'subcategory'
    const [deleteId, setDeleteId] = useState(null);
    const [selectedCategoryId, setSelectedCategoryId] = useState('');

    const [errors, setErrors] = useState({});
    const role = localStorage.getItem('role');

    const fetchData = async () => {
        setLoading(true);
        try {
            const [catRes, subcatRes] = await Promise.all([
                categoryAPI.getAllCategories(),
                subcategoryAPI.getAllSubcategories()
            ]);
            setCategories(catRes.data?.data?.data || []);
            setSubcategories(subcatRes.data?.data?.data || []);
        } catch (error) {
            console.error("Failed to fetch collections:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleDeleteCategory = async (id) => {
        try {
            await categoryAPI.deleteCategory(id);
            fetchData();
        } catch (error) {
            console.error("Failed to delete category:", error);
        }
    };

    const handleDeleteSubcategory = async (id) => {
        try {
            await subcategoryAPI.deleteSubcategory(id);
            fetchData();
        } catch (error) {
            console.error("Failed to delete subcategory:", error);
        }
    };

    const handleSaveCategory = async () => {
        if (!validateCategory()) return;

        const role = localStorage.getItem('role'); // ✅ define here

        try {
            const payload = {
                ...categoryForm,
                role
            };

            console.log("Updating Category ID:", editCategory?._id);
            console.log("Payload:", payload);

            if (editCategory) {
                // ✅ ID pass in URL
                await categoryAPI.updateCategory(editCategory._id, payload);
            } else {
                await categoryAPI.addCategory(payload);
            }

            setShowAddCategoryModal(false);
            setEditCategory(null);
            setCategoryForm({ name: '', description: '' });
            fetchData();

        } catch (err) {
            console.error("Category Error:", err);
        }
    };

    const handleSaveSubcategory = async () => {
        if (!validateSubcategory()) return;

        const role = localStorage.getItem('role'); // ✅ get role

        try {
            const payload = {
                name: subcategoryForm.name,
                description: subcategoryForm.description,
                category_id: subcategoryForm.categoryId?._id || subcategoryForm.categoryId || '', // ✅ IMPORTANT
                role // ✅ IMPORTANT
            };

            console.log("Subcategory Payload:", payload);

            if (editSubcategory) {
                console.log("Subcategory Form:", subcategoryForm);
                await subcategoryAPI.updateSubcategory(editSubcategory._id, payload);
            } else {
                await subcategoryAPI.addSubcategory(payload);
            }

            setShowAddSubcategoryModal(false);
            setEditSubcategory(null);
            setSubcategoryForm({ name: '', description: '', categoryId: '' });
            fetchData();
            console.log("Subcategory Form:", subcategoryForm);

        } catch (err) {
            console.error("Subcategory Error:", err);
        }
    };

    const validateCategory = () => {
        let err = {};
        if (!categoryForm.name.trim()) err.name = "Category name is required";
        if (!categoryForm.description.trim()) err.description = "Description is required";

        console.log("Validation Errors:", err); // 👈 ADD THIS

        setErrors(err);
        return Object.keys(err).length === 0;
    };

    const validateSubcategory = () => {
        let err = {};
        if (!subcategoryForm.name.trim()) err.name = "Subcategory name is required";
        if (!subcategoryForm.description.trim()) err.description = "Description is required";
        if (!subcategoryForm.categoryId) err.categoryId = "Select category";
        setErrors(err);
        return Object.keys(err).length === 0;
    };

    const confirmDelete = (type, id) => {
        setDeleteType(type);
        setDeleteId(id);
        setShowDeleteModal(true);
    };

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
                <div>
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[2px] mb-2">
                        <span>DASHBOARD</span>
                        <span className="material-symbols-outlined text-[12px]">chevron_right</span>
                        <span className="text-primary">COLLECTIONS</span>
                    </div>
                    <h1 className="text-4xl font-black text-slate-900 dark:text-white leading-tight tracking-tight">
                        {subTab === 'category' ? 'Categories Management' : 'Subcategories Management'}
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">
                        {subTab === 'category'
                            ? "Organize and curate your jewelry boutique's main collections."
                            : "Manage specialized subsets within your primary product categories."}
                    </p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center p-1 bg-white dark:bg-obsidian rounded-[24px] border border-slate-100 dark:border-white/5 shadow-sm">
                        <button
                            onClick={() => setSubTab('category')}
                            className={`px-8 py-3 rounded-[20px] text-[10px] font-black uppercase tracking-[2px] transition-all ${subTab === 'category' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            Categories
                        </button>
                        <button
                            onClick={() => setSubTab('subcategory')}
                            className={`px-8 py-3 rounded-[20px] text-[10px] font-black uppercase tracking-[2px] transition-all ${subTab === 'subcategory' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            Subcategories
                        </button>
                    </div>
                    <button
                        onClick={() => subTab === 'category' ? setShowAddCategoryModal(true) : setShowAddSubcategoryModal(true)}
                        className="flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-[24px] text-[10px] font-black uppercase tracking-[2px] shadow-2xl shadow-primary/30 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                    >
                        <span className="material-symbols-outlined text-[20px]">add_circle</span>
                        {subTab === 'category' ? 'Add New Category' : 'Add New Subcategory'}
                    </button>
                </div>
            </div>

            {subTab === 'category' ? (
                <>
                    {/* Category Stats Grid (Image 2) */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-8 rounded-[40px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm flex items-center gap-6">
                            <div className="size-16 rounded-[24px] bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                                <span className="material-symbols-outlined text-[32px]">category</span>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Categories</p>
                                <h3 className="text-3xl font-black text-slate-900 dark:text-white">{categories.length}</h3>
                            </div>
                        </div>
                        <div className="p-8 rounded-[40px] bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 shadow-sm flex items-center gap-6">
                            <div className="size-16 rounded-[24px] bg-amber-500/10 flex items-center justify-center text-amber-500 shadow-inner">
                                <span className="material-symbols-outlined text-[32px]">inventory_2</span>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Subcollections</p>
                                <h3 className="text-3xl font-black text-slate-900 dark:text-white">{subcategories.length}</h3>
                            </div>
                        </div>
                        <div className="p-8 rounded-[40px] bg-slate-900 border border-white/5 shadow-xl flex items-center gap-6 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform"></div>
                            <div className="size-16 rounded-[24px] bg-white/10 flex items-center justify-center text-white relative z-10 shadow-inner">
                                <span className="material-symbols-outlined text-[32px]">trending_up</span>
                            </div>
                            <div className="relative z-10">
                                <p className="text-[10px] font-black text-white/50 uppercase tracking-widest">Monthly Engagement</p>
                                <h3 className="text-3xl font-black text-white">+14.2%</h3>
                            </div>
                        </div>
                    </div>

                    {/* Category Table (Image 2) */}
                    <div className="bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 rounded-[48px] shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="text-[10px] font-black text-slate-400 uppercase tracking-[3px] border-b border-slate-50 dark:border-white/5 bg-slate-50/30 dark:bg-white/[0.01]">
                                        <th className="px-10 py-6">Category Details</th>
                                        <th className="px-10 py-6">Status</th>
                                        <th className="px-10 py-6 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50 dark:divide-white/5">
                                    {loading ? (
                                        <tr><td colSpan="3" className="text-center py-6 text-slate-400">Loading Categories...</td></tr>
                                    ) : categories.map((cat) => (
                                        <tr key={cat._id || cat.id} className="hover:bg-slate-50/50 dark:hover:bg-white/[0.02] transition-colors group">
                                            <td className="px-10 py-8">
                                                <div className="flex items-center gap-6">
                                                    <div className="size-20 rounded-[28px] overflow-hidden border-4 border-white dark:border-obsidian shadow-lg group-hover:scale-105 transition-transform">
                                                        <img src={cat.image || 'https://images.unsplash.com/photo-1599643477193-43db759ce537?w=100&h=100&fit=crop'} alt={cat.name} className="size-full object-cover" />
                                                    </div>
                                                    <div>
                                                        <p className="text-[17px] font-black text-slate-900 dark:text-white group-hover:text-primary transition-colors">{cat.name}</p>
                                                        <p className="text-xs font-medium text-slate-500 mt-0.5">{cat.description || 'No description provided'}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-10 py-8">
                                                <span className={`text-[9px] font-black px-4 py-1.5 rounded-full border bg-emerald-500/10 text-emerald-500 border-emerald-500/20`}>
                                                    ACTIVE
                                                </span>
                                            </td>
                                            <td className="px-10 py-8 text-right">
                                                <div className="flex items-center justify-end gap-3">
                                                    <button
                                                        onClick={() => {
                                                            setEditCategory(cat);
                                                            setCategoryForm({
                                                                name: cat.name,
                                                                description: cat.description
                                                            });
                                                            setShowAddCategoryModal(true);
                                                        }}
                                                        className="size-11 flex items-center justify-center rounded-xl bg-slate-50 text-blue-500 hover:bg-blue-500/10"
                                                    >
                                                        <span className="material-symbols-outlined">edit</span>
                                                    </button>
                                                    <button onClick={() => confirmDelete('category', cat._id)} className="size-11 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-white/5 text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-all">
                                                        <span className="material-symbols-outlined text-[20px]">delete</span>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            ) : (
                <>
                    {/* Subcategory View (Image 4) */}
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
                        <div className="bg-white dark:bg-obsidian border border-slate-100 dark:border-white/5 rounded-[48px] shadow-sm overflow-hidden">
                            <div className="p-10 border-b border-slate-50 dark:border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                                <div className="flex items-center gap-6">
                                    <div className="relative w-full md:w-80">
                                        <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                                        <input type="text" placeholder="Search subcategories..." className="w-full pl-14 pr-6 py-4 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-[20px] text-xs font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white" />
                                    </div>
                                </div>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="text-[10px] font-black text-slate-400 uppercase tracking-[3px] border-b border-slate-50 dark:border-white/5 bg-slate-50/30 dark:bg-white/[0.01]">
                                            <th className="px-10 py-6">Subcategory</th>
                                            <th className="px-10 py-6">Parent Category</th>
                                            <th className="px-10 py-6">Status</th>
                                            <th className="px-10 py-6 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50 dark:divide-white/5">
                                        {loading ? (
                                            <tr><td colSpan="4" className="text-center py-6 text-slate-400">Loading Subcategories...</td></tr>
                                        ) : subcategories.map((sub) => (
                                            <tr key={sub._id || sub.id} className="hover:bg-slate-50/50 dark:hover:bg-white/[0.02] transition-colors group">
                                                <td className="px-10 py-6">
                                                    <div className="flex items-center gap-5">
                                                        <div className="size-14 rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
                                                            <img src={sub.image || 'https://images.unsplash.com/photo-1605100869061-c272202f396e?w=100&h=100&fit=crop'} className="size-full object-cover" />
                                                        </div>
                                                        <div>
                                                            <p className="text-[15px] font-black text-slate-900 group-hover:text-primary transition-colors">{sub.name}</p>
                                                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-0.5">ID: {(sub._id || sub.id || '').substring(0, 8)}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-10 py-6">
                                                    <span className="px-4 py-2 bg-slate-100 rounded-xl text-[10px] font-black text-slate-500 uppercase tracking-widest">{sub.categoryId?.name || sub.parent || 'Generic Category'}</span>
                                                </td>
                                                <td className="px-10 py-6">
                                                    <span className={`text-[9px] font-black px-4 py-1.5 rounded-full border flex items-center gap-2 w-fit text-emerald-500 border-emerald-500/10`}>
                                                        <span className={`size-1.5 rounded-full bg-emerald-500 animate-pulse`}></span>
                                                        ACTIVE
                                                    </span>
                                                </td>
                                                <td className="px-10 py-6 text-right">
                                                    <div className="flex items-center justify-end gap-3">
                                                        <button
                                                            onClick={() => {
                                                                setEditSubcategory(sub);
                                                                setSubcategoryForm({
                                                                    name: sub.name,
                                                                    description: sub.description,
                                                                    categoryId: sub.categoryId?._id || ''
                                                                });
                                                                setShowAddSubcategoryModal(true);
                                                            }}
                                                            className="size-10 flex items-center justify-center rounded-xl bg-slate-50 text-blue-500"
                                                        >
                                                            <span className="material-symbols-outlined">edit</span>
                                                        </button>
                                                        <button onClick={() => handleDeleteSubcategory(sub._id || sub.id)} className="size-10 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-white/5 text-slate-400 hover:text-red-500 transition-all">
                                                            <span className="material-symbols-outlined text-[18px]">delete</span>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {/* Modals */}
            {(showAddCategoryModal || showAddSubcategoryModal) && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white dark:bg-obsidian w-full max-w-3xl rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-10 duration-500 border border-white/10">
                        <div className="p-12 relative">
                            <button
                                onClick={() => {
                                    setShowAddCategoryModal(false);
                                    setShowAddSubcategoryModal(false);
                                    setEditCategory(null);
                                    setEditSubcategory(null);
                                }}
                                className="absolute top-8 right-8 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                            >
                                <span className="material-symbols-outlined">close</span>
                            </button>

                            <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">
                                {showAddCategoryModal
                                    ? (editCategory ? 'Edit Category' : 'Add New Category')
                                    : (editSubcategory ? 'Edit Subcategory' : 'Add New Subcategory')
                                }
                            </h2>
                            <p className="text-slate-500 dark:text-slate-400 font-medium mb-12">
                                Create a new organizational tier for your curated inventory.
                            </p>

                            <div className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                                            {showAddCategoryModal ? 'CATEGORY NAME' : 'SUBCATEGORY NAME'}
                                        </label>
                                        <input
                                            type="text"
                                            value={showAddCategoryModal ? categoryForm.name : subcategoryForm.name}
                                            onChange={(e) => showAddCategoryModal ? setCategoryForm({ ...categoryForm, name: e.target.value }) : setSubcategoryForm({ ...subcategoryForm, name: e.target.value })}
                                            placeholder="e.g. Wedding Bands"
                                            className="w-full h-16 px-8 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-[28px] text-[15px] font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white placeholder:text-slate-300"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">PARENT CATEGORY (OPTIONAL)</label>
                                        <div className="relative">
                                            <select
                                                value={subcategoryForm.categoryId}
                                                onChange={(e) =>
                                                    setSubcategoryForm({
                                                        ...subcategoryForm,
                                                        categoryId: e.target.value
                                                    })
                                                }
                                                className="w-full h-16 px-8 pr-12 bg-slate-50 dark:bg-white/5 
        border border-slate-100 dark:border-white/10 
        rounded-[28px] text-[15px] font-bold 
        focus:outline-none focus:ring-4 focus:ring-primary/20 
        transition-all dark:text-white 
        appearance-none cursor-pointer"
                                            >
                                                <option value="" className="bg-white text-black">
                                                    Select Category
                                                </option>

                                                {categories.map((c) => (
                                                    <option
                                                        key={c._id}
                                                        value={c._id}
                                                        className="bg-white text-black"
                                                    >
                                                        {c.name}
                                                    </option>
                                                ))}
                                            </select>

                                            {/* Custom Arrow */}
                                            <span className="material-symbols-outlined absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                                                expand_more
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">DESCRIPTION</label>
                                    <textarea
                                        value={showAddCategoryModal ? categoryForm.description : subcategoryForm.description}
                                        onChange={(e) => showAddCategoryModal ? setCategoryForm({ ...categoryForm, description: e.target.value }) : setSubcategoryForm({ ...subcategoryForm, description: e.target.value })}
                                        placeholder="Describe the essence of this collection..."
                                        className="w-full h-32 px-8 py-6 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-[28px] text-[15px] font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white resize-none"
                                    ></textarea>
                                </div>


                                <div className="flex items-center justify-center gap-6 pt-10 border-t border-slate-50 dark:border-white/5">
                                    <button
                                        onClick={() => {
                                            setShowAddCategoryModal(false);
                                            setShowAddSubcategoryModal(false);
                                            setEditCategory(null);
                                            setEditSubcategory(null);
                                        }}
                                        className="px-12 py-5 border border-slate-200 dark:border-white/10 rounded-full text-xs font-black text-slate-500 uppercase tracking-widest hover:bg-slate-50 transition-all cursor-pointer"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={showAddCategoryModal ? handleSaveCategory : handleSaveSubcategory}
                                        className="px-12 py-5 bg-primary text-white rounded-full text-xs font-black uppercase tracking-widest shadow-2xl shadow-primary/20 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                                    >
                                        {showAddCategoryModal
                                            ? (editCategory ? 'Update Category' : 'Save Category')
                                            : (editSubcategory ? 'Update Subcategory' : 'Save Subcategory')
                                        }
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {showDeleteModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white dark:bg-obsidian p-10 rounded-[30px] w-[400px] text-center">
                        <h2 className="text-xl font-bold mb-4">Confirm Delete</h2>
                        <p className="text-slate-500 mb-6">Are you sure you want to delete?</p>

                        <div className="flex justify-center gap-4">
                            <button
                                onClick={() => setShowDeleteModal(false)}
                                className="px-6 py-3 border rounded-full"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={async () => {
                                    try {
                                        if (deleteType === 'category') {
                                            await categoryAPI.deleteCategory(deleteId);
                                        } else {
                                            await subcategoryAPI.deleteSubcategory(deleteId);
                                        }
                                        fetchData();
                                        setShowDeleteModal(false);
                                    } catch (err) {
                                        console.error(err);
                                    }
                                }}
                                className="px-6 py-3 bg-red-500 text-white rounded-full"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
