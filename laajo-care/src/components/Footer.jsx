import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Footer() {
  const [email, setEmail] = useState('');
  const location = useLocation();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    toast.success('Thank you for subscribing to our wellness newsletter!');
    setEmail('');
  };

  // Hide footer on admin pages
  const isAdminPage = location.pathname.startsWith('/admin');
  if (isAdminPage) {
    return null;
  }

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      {/* Top Banner section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Brand Summary */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-2">
            <span className="bg-teal-600 text-white p-2 rounded-xl font-bold text-md tracking-wider">
              LC
            </span>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-white block leading-none">
                LAAJO
              </span>
              <span className="text-[9px] text-teal-400 font-semibold uppercase tracking-widest">
                Care & Wellness
              </span>
            </div>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed">
            Laajo is committed to offering high-purity Ayurvedic cosmetics, premium haircare, and clinical skincare formulations engineered for modern active lifestyles.
          </p>
          {/* Social Links */}
          <div className="flex gap-4 pt-2">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2 bg-slate-800 hover:bg-teal-600 hover:text-white rounded-lg transition" aria-label="Instagram">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="p-2 bg-slate-800 hover:bg-teal-600 hover:text-white rounded-lg transition" aria-label="Facebook">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="p-2 bg-slate-800 hover:bg-teal-600 hover:text-white rounded-lg transition" aria-label="YouTube">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><path d="m10 15 5-3-5-3v6z"/></svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold text-md mb-4 tracking-wide">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-teal-400 transition">Home</Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-teal-400 transition">Products Catalog</Link>
            </li>
            <li>
              <Link to="/wholesale" className="hover:text-teal-400 transition">Wholesale / Distributor Inquiry</Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-teal-400 transition">Beauty Blogs</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-teal-400 transition">About Brand</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-teal-400 transition">Contact Us</Link>
            </li>
          </ul>
        </div>        {/* Customer Support policies */}
        <div>
          <h3 className="text-white font-semibold text-md mb-4 tracking-wide">Customer Support</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>
              <Link to="/shipping-policy" className="hover:text-teal-400 transition">Shipping Policy</Link>
            </li>
            <li>
              <Link to="/refund-policy" className="hover:text-teal-400 transition">Return & Refund Policy</Link>
            </li>
            <li>
              <Link to="/privacy-policy" className="hover:text-teal-400 transition">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/terms-conditions" className="hover:text-teal-400 transition">Terms & Conditions</Link>
            </li>
            <li>
              <Link to="/track" className="text-teal-400 hover:underline flex items-center gap-1">
                Track Your Order <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter & Contact */}
        <div className="space-y-4">
          <h3 className="text-white font-semibold text-md tracking-wide">Newsletter Subscription</h3>
          <p className="text-xs text-slate-400">Subscribe to receive skincare tips, organic ingredient studies, and exclusive discount updates.</p>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-slate-800 border border-slate-700 text-white px-3 py-2 text-xs rounded-xl focus:outline-none focus:border-teal-500 flex-grow"
              required
            />
            <button type="submit" className="bg-teal-600 hover:bg-teal-500 text-white px-3 py-2 text-xs font-semibold rounded-xl transition">
              Join
            </button>
          </form>

          <div className="pt-2 border-t border-slate-800 space-y-2 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
              <span>+91 99887 76655</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
              <span>care@laajowellness.com</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-teal-400 flex-shrink-0 mt-0.5" />
              <span>Block A-14, Industrial Wellness Park, Phase II, Sector 62, Noida, UP - 201301</span>
            </div>
          </div>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="bg-slate-950 py-6 text-center text-xs text-slate-500 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <span>&copy; {new Date().getFullYear()} Laajo Care. All Rights Reserved. Designed for premium health advocacy.</span>
          <div className="flex gap-4 text-slate-500">
            <span className="hover:underline cursor-pointer">Sitemap</span>
            <span className="hover:underline cursor-pointer">FSSAI License</span>
            <span className="hover:underline cursor-pointer">ISO Certified</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
