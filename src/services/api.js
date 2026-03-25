import axios from 'axios';
import { environment } from '../environment';

const API_BASE_URL = environment.apiBaseUrl;

// Create an axios instance with base configuration
const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor to attach Authorization token to every request
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// =======================
// Authentication APIs
// =======================
export const authAPI = {
    login: (data) => apiClient.post('/users/auth', data),
    adminLogin: (data) => apiClient.post('/users/auth/', data),
    forgetPassword: (data) => apiClient.post('/users/auth/forget-password', data),
    resetPassword: (data) => apiClient.post('/users/auth/reset-password', data),
    verifyOtp: (data) => apiClient.post('/users/auth/verify-otp', data),
};

// =======================
// User APIs
// =======================
export const userAPI = {
    getAllUsers: () => apiClient.get('/users/'),
    getUserById: (id) => apiClient.get(`/users/${id}`),
    addUser: (data) => apiClient.post('/users/auth', data),
    updateUser: (id, data) => apiClient.put(`/users/update/${id}`, data),
    deleteUser: (id) => apiClient.delete(`/users/delete/${id}`),
};

// =======================
// Category APIs
// =======================
export const categoryAPI = {
    addCategory: (data) => apiClient.post('/category/add-category', data),
    getAllCategories: () => apiClient.get('/category/'),
    getCategoryById: (id) => apiClient.get(`/category/${id}`),
    updateCategory: (id, data) => apiClient.put(`/category/update/${id}`, data),
    deleteCategory: (id) => apiClient.delete(`/category/delete/${id}`),
};

// =======================
// Subcategory APIs
// =======================
export const subcategoryAPI = {
    addSubcategory: (data) => apiClient.post('/admin/subcategory/add-subcategory', data),
    getAllSubcategories: () => apiClient.get('/admin/subcategory/'),
    getSubcategoryById: (id) => apiClient.get(`/admin/subcategory/${id}`),
    updateSubcategory: (id, data) => apiClient.put(`/admin/subcategory/update/${id}`, data),
    deleteSubcategory: (id) => apiClient.delete(`/admin/subcategory/delete/${id}`),
};

// =======================
// Product APIs
// =======================
export const productAPI = {
    addProduct: (formData) => apiClient.post('/admin/product/add-product', formData, {
        headers: {
            'Content-Type': 'multipart/form-data' // Assuming products involve image uploads
        }
    }),
    getAllProducts: () => apiClient.get('/admin/product/'),
    getProductById: (id) => apiClient.get(`/admin/product/${id}`),
    updateProduct: (id, formData) => apiClient.put(`/admin/product/update/${id}`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    }),
    deleteProduct: (id) => apiClient.delete(`/admin/product/delete/${id}`),
};

// =======================
// Order APIs
// =======================
export const orderAPI = {
    addOrder: (data) => apiClient.post('/order/add-order', data),
    getAllOrders: () => apiClient.get('/order/'),
    getOrderById: (id) => apiClient.get(`/order/${id}`),
    updateOrderStatus: (id, data) => apiClient.put(`/order/update/${id}/status`, data),
    deleteOrder: (id) => apiClient.delete(`/order/delete/${id}`),
};

// =======================
// Cart APIs
// =======================
export const cartAPI = {
    addCart: (data) => apiClient.post('/cart/add-cart', data),
    getCart: () => apiClient.get('/cart/'),
    getCartById: (id) => apiClient.get(`/cart/${id}`),
    updateCart: (id, data) => apiClient.put(`/cart/update/${id}`, data),
    removeCartItem: (id) => apiClient.delete(`/cart/remove/${id}`),
    deleteCart: () => apiClient.delete('/cart/delete'),
};

// =======================
// Address APIs
// =======================
export const addressAPI = {
    addAddress: (data) => apiClient.post('/address/add-address', data),
    getAllAddresses: () => apiClient.get('/address/'),
    getAddressById: (id) => apiClient.get(`/address/${id}`),
    updateAddress: (id, data) => apiClient.put(`/address/update/${id}`, data),
    deleteAddress: (id) => apiClient.delete(`/address/delete/${id}`),
};

// =======================
// Wishlist APIs
// =======================
export const wishlistAPI = {
    addWishlist: (data) => apiClient.post('/wishlist/add-wishlist', data),
    getWishlist: () => apiClient.get('/wishlist'),
    deleteWishlistItem: (productId) => apiClient.delete(`/wishlist/delete/${productId}`),
};

// =======================
// Review / Rating APIs
// =======================
export const reviewAPI = {
    getAllReviews: () => apiClient.get('/reviews'),
    getReviewsByProductId: (productId) => apiClient.get(`/reviews/${productId}`),
    updateReview: (id, data) => apiClient.put(`/reviews/update/${id}`, data),
    deleteReview: (id) => apiClient.delete(`/reviews/delete/${id}`),
};

// =======================
// Payment APIs
// =======================
export const paymentAPI = {
    createOrder: (data) => apiClient.post('/payment/create-order', data),
    verifyPayment: (data) => apiClient.post('/payment/verify-payment', data),
    webhook: (data) => apiClient.post('/payment/webhook', data),
    getHistory: () => apiClient.get('/payment/history'),
};

// =======================
// Sale & Report APIs
// =======================
export const reportAPI = {
    getProductSales: () => apiClient.get('/reports/product-sales'),
};

// =======================
// Coupon / Discount APIs
// =======================
export const discountAPI = {
    addCoupon: (data) => apiClient.post('/discount/add-coupan', data),
    deleteCoupon: (id) => apiClient.delete(`/discount/delete/${id}`),
};

// =======================
// Booking / Appointment APIs
// =======================
export const appointmentAPI = {
    addAppointment: (data) => apiClient.post('/appointments/add-appointment', data),
    getAllAppointments: () => apiClient.get('/appointments/'),
    getAppointmentById: (id) => apiClient.get(`/appointments/${id}`),
    updateAppointmentStatus: (id, data) => apiClient.put(`/appointments/update/${id}/status`, data),
    deleteAppointment: (id) => apiClient.delete(`/appointments/delete/${id}`),
};

// =======================
// Invoice APIs
// =======================
export const invoiceAPI = {
    addInvoice: (data) => apiClient.post('/invoices/add-invoice', data),
    getAllInvoices: () => apiClient.get('/invoices/'),
    getInvoiceById: (id) => apiClient.get(`/invoices/${id}`),
    updateInvoice: (id, data) => apiClient.put(`/invoices/update/${id}`, data),
    deleteInvoice: (id) => apiClient.delete(`/invoices/delete/${id}`),
    // For downloading PDF, responseType blob is needed
    getInvoicePdf: (id) => apiClient.get(`/invoices/${id}/pdf`, { responseType: 'blob' }),
};

export default apiClient;
