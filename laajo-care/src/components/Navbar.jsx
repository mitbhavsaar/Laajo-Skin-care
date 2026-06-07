import React, { useState, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { StoreContext } from '../context/StoreContext';
import { ShoppingCart, Menu, X, Settings, Heart, Search } from 'lucide-react';

export default function Navbar() {
  const { cart, currentCustomer, isAdminAuthenticated } = useContext(StoreContext);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Wholesale Inquiry', path: '/wholesale' },
    { name: 'Beauty Blog', path: '/blog' },
    { name: 'About Brand', path: '/about' },
    { name: 'Contact Us', path: '/contact' },
    { name: 'Track Order', path: '/track' },
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  // Hide customer navbar if we are on the admin pages
  const isAdminPage = location.pathname.startsWith('/admin');

  if (isAdminPage) {
    return null; // The admin panel will render its own sidebar/navbar
  }

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      {/* Top Banner */}
      <div className="bg-teal-950 text-white text-xs py-2 px-4 text-center font-medium tracking-wide">
        🎉 Grand Wholesale Launch | ✨ Cash on Delivery Available | 🚚 Free Delivery above ₹499
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <span className="bg-teal-600 text-white p-2 rounded-xl shadow-md shadow-teal-600/20 font-bold text-lg tracking-wider">
                LC
              </span>
              <div>
                <span className="font-extrabold text-2xl tracking-tight text-teal-950 block leading-none">
                  LAAJO
                </span>
                <span className="text-[10px] text-teal-600 font-semibold uppercase tracking-widest">
                  Care & Wellness
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navlinks */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-semibold transition-colors duration-200 ${
                  isActive(link.path)
                    ? 'text-teal-600 border-b-2 border-teal-600 pb-1'
                    : 'text-slate-600 hover:text-teal-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Icons/Action buttons */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Search Trigger Placeholder */}
            <Link to="/products" className="text-slate-500 hover:text-teal-600 transition">
              <Search className="w-5 h-5" />
            </Link>

            {/* Shopping Cart */}
            <Link to="/cart" className="relative p-2.5 bg-slate-50 hover:bg-teal-50 text-slate-700 hover:text-teal-600 rounded-full transition-all duration-300">
              <ShoppingCart className="w-5.5 h-5.5" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-teal-600 text-white font-bold text-xs w-5.5 h-5.5 rounded-full flex items-center justify-center border-2 border-white animate-pulse">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Customer Portal Shortcut */}
            {currentCustomer ? (
              <Link
                to="/customer/dashboard"
                className="flex items-center gap-1.5 px-4 py-2 border border-slate-200 hover:border-teal-600 text-slate-700 hover:text-teal-600 rounded-full text-xs font-semibold shadow-sm transition bg-teal-50/50"
              >
                <Heart className="w-4 h-4 text-teal-600" />
                My Account
              </Link>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-1.5 px-4 py-2 border border-slate-200 hover:border-teal-600 text-slate-700 hover:text-teal-600 rounded-full text-xs font-semibold shadow-sm transition"
              >
                Sign In
              </Link>
            )}

            {/* Admin Panel Portal Shortcut */}
            {isAdminAuthenticated && (
              <Link
                to="/admin"
                className="flex items-center gap-1.5 px-3 py-2 border border-amber-250 bg-amber-50 text-amber-800 rounded-full text-[10px] font-semibold transition hover:bg-amber-100"
              >
                <Settings className="w-3.5 h-3.5 text-amber-700" />
                Admin Dashboard
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden gap-3">
            <Link to="/cart" className="relative p-2 bg-slate-50 text-slate-700 rounded-full">
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-teal-600 text-white font-bold text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-500 hover:text-teal-600 hover:bg-slate-50 transition"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-4 pt-2 pb-6 space-y-2 shadow-inner">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-2.5 rounded-xl text-base font-semibold transition ${
                isActive(link.path)
                  ? 'bg-teal-50 text-teal-600'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-teal-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
            {currentCustomer ? (
              <Link
                to="/customer/dashboard"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-teal-50 hover:bg-teal-100 border border-teal-100 text-teal-700 font-semibold rounded-xl text-sm transition"
              >
                <Heart className="w-4 h-4 text-teal-600" />
                My Account
              </Link>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-semibold rounded-xl text-sm transition"
              >
                Sign In
              </Link>
            )}
            {isAdminAuthenticated && (
              <Link
                to="/admin"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 font-semibold rounded-xl text-sm transition"
              >
                <Settings className="w-4 h-4 text-amber-700" />
                Admin Dashboard
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
