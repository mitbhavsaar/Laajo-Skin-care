import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { Toaster } from 'react-hot-toast';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Customer Portal Pages
import Home from './pages/Home';
import About from './pages/About';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Wholesale from './pages/Wholesale';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';
import TrackOrder from './pages/TrackOrder';
import Policies from './pages/Policies';

// Customer Auth Pages
import CustomerLogin from './pages/customer/CustomerLogin';
import CustomerDashboard from './pages/customer/CustomerDashboard';

// Admin Portal Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminOrders from './pages/admin/AdminOrders';
import AdminInquiries from './pages/admin/AdminInquiries';
import AdminCustomers from './pages/admin/AdminCustomers';

export default function App() {
  return (
    <StoreProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-slate-50">
          
          {/* Global Toast Alerts container */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: '#0f172a',
                color: '#fff',
                fontSize: '12px',
                fontWeight: 'bold',
                borderRadius: '16px',
                padding: '12px 24px',
              },
              success: {
                iconTheme: {
                  primary: '#10b981',
                  secondary: '#fff',
                },
              },
              error: {
                iconTheme: {
                  primary: '#f43f5e',
                  secondary: '#fff',
                },
              },
            }}
          />

          {/* Navigation bar (automatically hidden on admin views) */}
          <Navbar />

          {/* Route views container */}
          <div className="flex-grow">
            <Routes>
              
              {/* Customer Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/products" element={<Catalog />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/wholesale" element={<Wholesale />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogPost />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/track" element={<TrackOrder />} />
              <Route path="/policies" element={<Policies />} />
              <Route path="/shipping-policy" element={<Policies />} />
              <Route path="/refund-policy" element={<Policies />} />
              <Route path="/privacy-policy" element={<Policies />} />
              <Route path="/terms-conditions" element={<Policies />} />

              {/* Customer Portal Routes */}
              <Route path="/login" element={<CustomerLogin />} />
              <Route path="/customer/dashboard" element={<CustomerDashboard />} />

              {/* Admin Portal Routes */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/products" element={<AdminProducts />} />
              <Route path="/admin/orders" element={<AdminOrders />} />
              <Route path="/admin/inquiries" element={<AdminInquiries />} />
              <Route path="/admin/customers" element={<AdminCustomers />} />

              {/* Catch-all fallback redirect */}
              <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>
          </div>

          {/* Footer quicklinks (automatically hidden on admin views) */}
          <Footer />

        </div>
      </Router>
    </StoreProvider>
  );
}
