import React, { useState, useContext } from 'react';
import { StoreContext } from '../context/StoreContext';
import { Send, FileText, Users, Award, ShieldCheck, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Wholesale() {
  const { submitInquiry } = useContext(StoreContext);

  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    mobile: '',
    email: '',
    city: '',
    state: '',
    productRequirement: '',
    quantity: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!formData.fullName || !formData.companyName || !formData.mobile || !formData.email || !formData.city || !formData.state || !formData.productRequirement || !formData.quantity) {
      toast.error('Please fill in all inquiry fields!');
      return;
    }

    if (isNaN(Number(formData.quantity)) || Number(formData.quantity) <= 0) {
      toast.error('Please specify a valid quantity requirement!');
      return;
    }

    submitInquiry(formData);
    setSubmitted(true);
    toast.success('Wholesale Inquiry submitted successfully!');
  };

  return (
    <div className="bg-slate-50 min-h-screen text-left">
      
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-teal-950 to-teal-900 text-white py-16 px-4 md:py-20">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <span className="text-teal-400 font-bold uppercase tracking-widest text-xs">Bulk Distributors & Retailers</span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white m-0">
            Wholesale Inquiry Portal
          </h1>
          <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Register as a certified regional distributor or request bulk stock prices. Access tiered discounts, custom logistics routing, and dedicated sales advisors.
          </p>
        </div>
      </section>

      {/* Main Content split */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          
          {/* Why partner benefits */}
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-teal-950 m-0">Why partner with Laajo Care?</h2>
              <p className="text-slate-500 text-xs sm:text-sm">We provide wholesale accounts with end-to-end support for business growth.</p>
            </div>

            <div className="space-y-6">
              {[
                { title: 'High Margin Tiers', desc: 'Enjoy up to 45% profit margins based on order quantity tiers starting from 500 units.', icon: <Award className="w-5.5 h-5.5 text-teal-600" /> },
                { title: 'Flexible Logistic Networks', desc: 'Secure temperature-controlled freight forwarding across all Indian states and GCC countries.', icon: <Users className="w-5.5 h-5.5 text-teal-600" /> },
                { title: 'Marketing & POS Collaterals', desc: 'Free access to high-res graphics, display banners, brochures, and training materials.', icon: <FileText className="w-5.5 h-5.5 text-teal-600" /> },
                { title: 'Certified Quality Assured', desc: 'Full batch laboratory analysis certificates (COA) provided with every single bulk dispatch.', icon: <ShieldCheck className="w-5.5 h-5.5 text-teal-600" /> }
              ].map((benefit, idx) => (
                <div key={idx} className="flex gap-4 items-start bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
                  <div className="p-3 bg-teal-50 rounded-xl flex-shrink-0">
                    {benefit.icon}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-800 text-sm sm:text-base mb-1">{benefit.title}</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form container */}
          <div className="lg:col-span-3 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
            
            {submitted ? (
              <div className="py-12 text-center space-y-6">
                <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mx-auto border-4 border-white shadow-xl shadow-teal-100">
                  <CheckCircle2 size={32} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-teal-950 m-0">Inquiry Logged</h3>
                  <p className="text-slate-500 text-sm max-w-sm mx-auto">
                    Your wholesale query has been saved. A regional sales manager will review your business details and call you back within 24 hours.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      fullName: '',
                      companyName: '',
                      mobile: '',
                      email: '',
                      city: '',
                      state: '',
                      productRequirement: '',
                      quantity: ''
                    });
                  }}
                  className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs transition"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="text-lg font-bold text-slate-800 m-0">Distributor Registration Form</h3>
                  <span className="text-xs text-slate-400 font-medium">Please provide accurate business coordinates for fast approval.</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Contact Name</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="e.g. Rajesh Singhal"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Company Name</label>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      placeholder="e.g. Singhal Pharma"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Mobile Number</label>
                    <input
                      type="tel"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleInputChange}
                      placeholder="10-digit mobile phone"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="business@company.com"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="e.g. Mumbai"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">State</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      placeholder="e.g. Maharashtra"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs"
                      required
                    />
                  </div>

                  <div className="space-y-1.5 col-span-1 sm:col-span-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Product Requirement Details</label>
                    <input
                      type="text"
                      name="productRequirement"
                      value={formData.productRequirement}
                      onChange={handleInputChange}
                      placeholder="e.g. 500 units of ACE+ Vitality, 1000 units of Ashwagandha Capsules"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs"
                      required
                    />
                  </div>

                  <div className="space-y-1.5 col-span-1 sm:col-span-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Estimated Monthly Volume (Quantity in Units)</label>
                    <input
                      type="number"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleInputChange}
                      placeholder="e.g. 1500"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs"
                      required
                    />
                  </div>

                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-2xl text-xs sm:text-sm transition shadow-lg shadow-teal-600/10 flex items-center justify-center gap-1.5"
                >
                  <Send size={16} /> Submit Bulk Inquiry
                </button>

              </form>
            )}

          </div>

        </div>
      </section>

    </div>
  );
}
