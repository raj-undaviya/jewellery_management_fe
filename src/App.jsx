import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Collection from './pages/Collection';
import ProductDetail from './pages/ProductDetail';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import OrderHistory from './pages/OrderHistory';
import ForgotPassword from './pages/ForgotPassword';
import VerifyOTP from './pages/VerifyOTP';
import ResetPassword from './pages/ResetPassword';
import AdminDashboard from './pages/AdminDashboard';
import AdminOrderTracking from './pages/AdminOrderTracking';
import AdminLogin from './pages/AdminLogin';
import CareGuide from './pages/CareGuide';
import SizeGuide from './pages/SizeGuide';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import AdminOrderManagement from './pages/AdminOrderManagement';
import UserDashboard from './pages/UserDashboard';

function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 transition-colors duration-300 flex flex-col font-sans">
      {!isAdminRoute && <Header />}

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify-otp" element={<VerifyOTP />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
          <Route path="/orders/history" element={<OrderHistory />} />
          <Route path="/dashboard" element={<UserDashboard />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/collection/:categoryName" element={<Collection />} />
          <Route path="/product/:id" element={<ProductDetail />} />

          {/* Info Pages */}
          <Route path="/care" element={<CareGuide />} />
          <Route path="/size-guide" element={<SizeGuide />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />

          {/* Admin Routes */}
          {/* <Route path="/admin/login" element={<AdminLogin />} /> */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/order" element={<AdminOrderManagement />} />
          <Route path="/admin/orders/:id" element={<AdminOrderTracking />} />
        </Routes>

      </main>

      {!isAdminRoute && <Footer />}
    </div>
  );
}

export default App;
