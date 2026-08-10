import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, AlertCircle, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';
import { StoreContext } from '../../context/StoreContext';

export default function AdminLogin() {
  const { fetchAdminData, setIsAdminAuthenticated } = useContext(StoreContext);
  const [email, setEmail] = useState('admin@laajo.com');
  const [password, setPassword] = useState('admin123');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';
    try {
      const res = await axios.post(`${BACKEND_URL}/api/admin/login`, {
        username: email,
        password
      });
      localStorage.setItem('laajo_admin_token', res.data.token);
      localStorage.setItem('laajo_admin_auth', 'true');
      setIsAdminAuthenticated(true);
      await fetchAdminData();
      toast.success('Admin authorized successfully!');
      navigate('/admin');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid admin credentials!');
    }
  };

  return (
    <div className="bg-slate-950 min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 text-left relative overflow-hidden">
      
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-md w-full space-y-8 bg-slate-900 border border-slate-800 p-8 sm:p-10 rounded-3xl relative z-10 text-white shadow-2xl">
        
        {/* Back Link */}
        <button
          onClick={() => navigate('/')}
          className="text-xs font-bold text-teal-400 hover:text-teal-300 flex items-center gap-1 hover:underline"
        >
          <ArrowLeft size={14} /> Back to Customer Store
        </button>

        <div className="text-center space-y-2">
          <span className="bg-teal-950 text-teal-400 font-extrabold text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full border border-teal-800">
            Control Center
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight m-0 text-white">Admin Portal Access</h2>
          <p className="text-slate-400 text-xs sm:text-sm">Please log in to manage products, orders, and review analytics.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">Email Address</label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-4 py-3 bg-slate-950 border border-slate-800 focus:border-teal-500 text-white focus:outline-none rounded-xl text-xs"
                required
              />
              <Mail className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">Password</label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-4 py-3 bg-slate-950 border border-slate-800 focus:border-teal-500 text-white focus:outline-none rounded-xl text-xs"
                required
              />
              <Lock className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
            </div>
          </div>

          <div className="p-3 bg-teal-950/40 border border-teal-800/30 rounded-xl flex gap-2 text-[10px] text-teal-400 leading-relaxed">
            <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
            <span>Use prefilled credentials <strong>admin@laajo.com</strong> / <strong>admin123</strong> to log in.</span>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs sm:text-sm transition shadow-lg shadow-teal-600/10"
          >
            Authorize Connection
          </button>

        </form>

      </div>
    </div>
  );
}
