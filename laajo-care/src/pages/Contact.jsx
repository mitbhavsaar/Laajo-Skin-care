import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please enter name, email, and message!');
      return;
    }
    toast.success('Your message has been dispatched to Customer Support!');
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    // Open a mock WhatsApp redirection message
    toast.success('Opening secure WhatsApp API line (+91 99887 76655)...');
    window.open('https://wa.me/919988776655?text=Hello%20Laajo%20Wellness%20Support', '_blank');
  };

  return (
    <div className="bg-slate-50 min-h-screen text-left">
      
      {/* Hero Header */}
      <section className="bg-gradient-to-br from-teal-950 to-teal-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <span className="text-teal-400 font-bold uppercase tracking-widest text-xs">Reach Out Anytime</span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white m-0">
            Contact Support & Office
          </h1>
          <p className="text-slate-300 text-sm md:text-base max-w-xl mx-auto">
            Have questions about your order, our ingredients, or wholesale opportunities? Let us help you.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          
          {/* Support Info Panel */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-extrabold text-teal-950 m-0">Corporate Headquarters</h2>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              We operate from our central cleanroom and logistics hub in Noida, Noida Industrial Area.
            </p>

            <div className="space-y-4 text-xs sm:text-sm text-slate-700">
              
              {/* Address */}
              <div className="flex gap-4 items-start bg-white border border-slate-200 p-5 rounded-2xl">
                <div className="p-3 bg-teal-50 text-teal-600 rounded-xl mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 mb-1">Corporate Address</h4>
                  <p className="text-slate-500 leading-relaxed text-xs">
                    Block A-14, Industrial Wellness Park, Phase II, Sector 62, Noida, Uttar Pradesh - 201301
                  </p>
                </div>
              </div>

              {/* Call support */}
              <div className="flex gap-4 items-start bg-white border border-slate-200 p-5 rounded-2xl">
                <div className="p-3 bg-teal-50 text-teal-600 rounded-xl mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 mb-1">Phone Numbers</h4>
                  <p className="text-slate-500 text-xs">Support: +91 99887 76655</p>
                  <p className="text-slate-500 text-xs">B2B Inquiries: +91 99887 76688</p>
                </div>
              </div>

              {/* Email support */}
              <div className="flex gap-4 items-start bg-white border border-slate-200 p-5 rounded-2xl">
                <div className="p-3 bg-teal-50 text-teal-600 rounded-xl mt-0.5">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 mb-1">Email Inquiries</h4>
                  <p className="text-slate-500 text-xs">Care: care@laajowellness.com</p>
                  <p className="text-slate-500 text-xs">Dealers: wholesale@laajowellness.com</p>
                </div>
              </div>

              {/* Hours support */}
              <div className="flex gap-4 items-start bg-white border border-slate-200 p-5 rounded-2xl">
                <div className="p-3 bg-teal-50 text-teal-600 rounded-xl mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 mb-1">Working Hours</h4>
                  <p className="text-slate-500 text-xs">Monday - Saturday: 9:00 AM - 6:30 PM IST</p>
                  <p className="text-slate-500 text-xs">Sunday: Closed (Online Orders Active)</p>
                </div>
              </div>

            </div>

            {/* Quick WhatsApp CTA */}
            <button
              onClick={handleWhatsApp}
              className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl text-xs sm:text-sm transition shadow-lg shadow-emerald-600/10 flex items-center justify-center gap-2"
            >
              <MessageCircle size={18} /> Chat live on WhatsApp
            </button>
          </div>

          {/* Form and Map Panel */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Form */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-teal-950">Thank You!</h3>
                  <p className="text-slate-500 text-xs max-w-xs mx-auto">
                    Your message was logged. Our wellness support executives will review it and reply within 12 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', mobile: '', subject: '', message: '' });
                    }}
                    className="px-6 py-2 bg-teal-600 text-white font-bold rounded-xl text-xs"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-3 m-0">Send a Message</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your full name"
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
                        placeholder="name@example.com"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Mobile (Optional)</label>
                      <input
                        type="tel"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleInputChange}
                        placeholder="Mobile number"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Subject</label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        placeholder="Subject of message"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs"
                      />
                    </div>

                    <div className="space-y-1.5 col-span-1 sm:col-span-2">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Message Description</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="How can we help you today?"
                        rows={4}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs resize-none"
                        required
                      />
                    </div>

                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-2xl text-xs sm:text-sm transition flex items-center justify-center gap-1.5"
                  >
                    <Send size={15} /> Send Message
                  </button>

                </form>
              )}
            </div>

            {/* Mock Map Card */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
              <h4 className="text-sm font-bold text-slate-800 m-0">Warehouse & Office Locator Map</h4>
              
              {/* Visual Mock Map Graphic */}
              <div className="bg-slate-100 rounded-2xl border border-slate-200 h-64 overflow-hidden relative flex items-center justify-center">
                {/* Visual grid lines to mock a map */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:30px_30px] opacity-20"></div>
                
                {/* Route markers */}
                <div className="absolute top-1/3 left-1/4 w-12 h-0.5 bg-teal-600/30"></div>
                <div className="absolute top-1/2 left-1/2 w-0.5 h-16 bg-teal-600/30"></div>

                {/* Main Marker */}
                <div className="relative z-10 flex flex-col items-center gap-1 bg-white p-3 rounded-2xl border border-slate-200 shadow-lg -translate-y-4">
                  <div className="w-6 h-6 bg-teal-600 rounded-full flex items-center justify-center text-white border-2 border-white shadow shadow-teal-600/55 animate-bounce">
                    <MapPin size={12} className="fill-white" />
                  </div>
                  <span className="font-extrabold text-[10px] text-teal-950">LAAJO Headquarters</span>
                  <span className="text-[8px] text-slate-400">Sector 62, Noida</span>
                </div>

                <div className="absolute bottom-3 right-3 bg-white px-2 py-1 border border-slate-200 rounded-lg text-[9px] text-slate-500 font-semibold uppercase tracking-wider">
                  Interactive Simulation Map
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
