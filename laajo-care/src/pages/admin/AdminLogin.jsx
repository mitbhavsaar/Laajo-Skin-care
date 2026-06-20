import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, AlertCircle, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';
import { StoreContext } from '../../context/StoreContext';

export default function AdminLogin() {
  const { fetchAdminData, setIsAdminAuthenticated } = useContext(StoreContext);
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin');
  const navigate = useNavigate();

  // Forgot password flow states
  const [isForgotMode, setIsForgotMode] = useState(false);
  const [forgotUsername, setForgotUsername] = useState('admin');
  const [forgotPhone, setForgotPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const apiBaseUrl = import.meta.env.VITE_API_URL 
    ? import.meta.env.VITE_API_URL 
    : (import.meta.env.MODE === 'production' ? '' : 'http://localhost:5000');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${apiBaseUrl}/api/admin/login`, {
        username,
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

  const handleRequestOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(`${apiBaseUrl}/api/admin/forgot-password`, {
        username: forgotUsername,
        phoneNumber: forgotPhone
      });
      toast.success(res.data.message || 'OTP sent successfully!');
      setOtpSent(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to request OTP!');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(`${apiBaseUrl}/api/admin/reset-password`, {
        username: forgotUsername,
        otp: otpCode,
        newPassword
      });
      toast.success(res.data.message || 'Password reset successfully!');
      setIsForgotMode(false);
      setOtpSent(false);
      setOtpCode('');
      setNewPassword('');
      setPassword(''); // clear login password field so user can enter new password
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to reset password!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-950 min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 text-left relative overflow-hidden">
      
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-md w-full space-y-8 bg-slate-900 border border-slate-800 p-8 sm:p-10 rounded-3xl relative z-10 text-white shadow-2xl">
        
        {/* Back Link */}
        <button
          onClick={() => {
            if (isForgotMode) {
              setIsForgotMode(false);
              setOtpSent(false);
            } else {
              navigate('/');
            }
          }}
          className="text-xs font-bold text-teal-400 hover:text-teal-300 flex items-center gap-1 hover:underline"
        >
          <ArrowLeft size={14} /> {isForgotMode ? 'Back to Login' : 'Back to Customer Store'}
        </button>

        {!isForgotMode ? (
          <>
            <div className="text-center space-y-2">
              <span className="bg-teal-950 text-teal-400 font-extrabold text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full border border-teal-800">
                Control Center
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight m-0 text-white">Admin Portal Access</h2>
              <p className="text-slate-400 text-xs sm:text-sm">Please log in to manage products, orders, and review analytics.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">Username</label>
                <div className="relative">
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-9 pr-4 py-3 bg-slate-950 border border-slate-800 focus:border-teal-500 text-white focus:outline-none rounded-xl text-xs"
                    required
                  />
                  <Mail className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">Password</label>
                  <button
                    type="button"
                    onClick={() => setIsForgotMode(true)}
                    className="text-xs text-teal-400 hover:text-teal-300 hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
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
                <span>Use prefilled credentials <strong>admin</strong> / <strong>admin</strong> to log in.</span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs sm:text-sm transition shadow-lg shadow-teal-600/10"
              >
                Authorize Connection
              </button>

            </form>
          </>
        ) : (
          <>
            <div className="text-center space-y-2">
              <span className="bg-teal-950 text-teal-400 font-extrabold text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full border border-teal-800">
                Security Recovery
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight m-0 text-white">Reset Admin Password</h2>
              <p className="text-slate-400 text-xs sm:text-sm">
                {!otpSent 
                  ? 'Verify your identity using your username and registered phone number.'
                  : 'Enter the 6-digit OTP code printed in the server console and set a new password.'
                }</p>
            </div>

            {!otpSent ? (
              <form onSubmit={handleRequestOtp} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">Username</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={forgotUsername}
                      onChange={(e) => setForgotUsername(e.target.value)}
                      className="w-full pl-9 pr-4 py-3 bg-slate-950 border border-slate-800 focus:border-teal-500 text-white focus:outline-none rounded-xl text-xs"
                      required
                    />
                    <Mail className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">Registered Phone Number</label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="e.g. 9876543210"
                      value={forgotPhone}
                      onChange={(e) => setForgotPhone(e.target.value)}
                      className="w-full pl-9 pr-4 py-3 bg-slate-950 border border-slate-800 focus:border-teal-500 text-white focus:outline-none rounded-xl text-xs"
                      required
                    />
                    <Lock className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-bold rounded-xl text-xs sm:text-sm transition shadow-lg shadow-teal-600/10"
                >
                  {loading ? 'Requesting OTP...' : 'Send Verification OTP'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleResetPassword} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">Verification OTP (6-digits)</label>
                  <div className="relative">
                    <input
                      type="text"
                      maxLength={6}
                      placeholder="Enter 6-digit OTP"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      className="w-full pl-9 pr-4 py-3 bg-slate-950 border border-slate-800 focus:border-teal-500 text-white focus:outline-none rounded-xl text-xs"
                      required
                    />
                    <Lock className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">New Password</label>
                  <div className="relative">
                    <input
                      type="password"
                      placeholder="Enter new password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full pl-9 pr-4 py-3 bg-slate-950 border border-slate-800 focus:border-teal-500 text-white focus:outline-none rounded-xl text-xs"
                      required
                    />
                    <Lock className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-bold rounded-xl text-xs sm:text-sm transition shadow-lg shadow-teal-600/10"
                >
                  {loading ? 'Resetting Password...' : 'Reset Password & Login'}
                </button>
              </form>
            )}
          </>
        )}

      </div>
    </div>
  );
}
