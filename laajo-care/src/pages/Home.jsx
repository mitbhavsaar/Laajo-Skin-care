import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { StoreContext } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { ShieldCheck, Truck, CreditCard, Award, ArrowRight, Star, MessageSquare } from 'lucide-react';
import ReviewStars from '../components/ReviewStars';
import soapImg from '../assets/soap.png';

export default function Home() {
  const { products } = useContext(StoreContext);

  // Take the first 3 or 4 products as featured/best selling
  const featuredProducts = products.slice(0, 4);

  const testimonials = [
    {
      id: 1,
      name: 'Sunita Deshmukh',
      role: 'Yoga Practitioner',
      rating: 5,
      comment: 'The Ayurvedic Face Pack Powder is a lifesaver. My skin feels fresh, clear, and glowing without any harsh chemical dryouts.',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150'
    },
    {
      id: 2,
      name: 'Dr. Vivek Anand',
      role: 'Wellness Consultant',
      rating: 5,
      comment: 'I recommend Laajo ACE DD Cream to my clients because of the broad SPF 50+ protection and active ingredients. Highly protective.',
      avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=150'
    },
    {
      id: 3,
      name: 'Ananya Roy',
      role: 'Corporate Professional',
      rating: 4.8,
      comment: 'ACE+ Soap is my daily absolute favorite. Extremely gentle on skin, hydrating, and leaves a premium natural glow. Pure luxury.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
    }
  ];

  const faqs = [
    {
      q: 'Are all Laajo products vegan and non-GMO?',
      a: 'Yes! Our cosmetic range is formulated using pure botanical bases, vitamins, and natural clay. They are completely cruelty-free, paraben-free, and safe for all skin types.'
    },
    {
      q: 'Do you offer Cash on Delivery (COD) across India?',
      a: 'Absolutely. We offer Cash on Delivery across 19,000+ pin codes in India. You can also pay securely online using UPI, cards, net banking, or GPay.'
    },
    {
      q: 'How long does shipping take?',
      a: 'We ship orders within 24 hours of placement. Metro cities usually receive deliveries within 2-3 business days, while other regions take 4-5 business days.'
    },
    {
      q: 'How can I register as a bulk distributor/wholesaler?',
      a: 'Simply head over to our Wholesale Inquiry section, fill in the business credentials and quantity requirement form, and our regional sales manager will contact you within 24 hours.'
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-950 via-teal-900 to-slate-950 text-white py-20 px-4 md:py-28 md:px-8">
        {/* Subtle background decoration */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-80 h-80 bg-teal-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-12 relative z-10">
          
          {/* Hero Content */}
          <div className="space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-teal-800/60 border border-teal-500/30 rounded-full text-xs font-semibold text-teal-300 tracking-wider">
              ✨ GMP Certified • 100% Ayurvedic Bases
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight text-white m-0">
              Premium Skincare, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-emerald-400">
                ACE+ Purity.
              </span>
            </h1>

            <p className="text-slate-300 text-lg leading-relaxed max-w-xl">
              Restore and protect your skin’s natural radiance with <strong>LAAJO</strong>'s advanced ACE+ vitamin-infused cosmetic formulations. Experience Ayurvedic purity backed by clinical science.
            </p>

            {/* Highlights bar */}
            <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-teal-400 flex-shrink-0" />
                <span className="text-xs font-semibold text-slate-200">COD Available India</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-teal-400 flex-shrink-0" />
                <span className="text-xs font-semibold text-slate-200">Free & Fast Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-teal-400 flex-shrink-0" />
                <span className="text-xs font-semibold text-slate-200">Secure Razorpay Payments</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-teal-400 flex-shrink-0" />
                <span className="text-xs font-semibold text-slate-200">GMP & FSSAI Certified</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to="/products"
                className="px-8 py-4 bg-teal-500 hover:bg-teal-400 text-teal-950 font-bold rounded-2xl shadow-lg shadow-teal-500/20 hover:shadow-teal-400/30 transition-all flex items-center gap-2"
              >
                Shop Now <ArrowRight className="w-4 h-4 text-teal-950" />
              </Link>
              <Link
                to="/wholesale"
                className="px-8 py-4 bg-transparent hover:bg-slate-900 border border-slate-700 hover:border-slate-500 text-teal-300 hover:text-white font-semibold rounded-2xl transition"
              >
                Become Distributor
              </Link>
            </div>
          </div>

          {/* Hero Image / Visual Mockup */}
          <div className="relative flex justify-center lg:justify-end w-full">
            <div className="relative w-full max-w-md aspect-square bg-white p-3 rounded-[2.25rem] shadow-[0_20px_50px_rgba(0,0,0,0.4)] hover:scale-[1.01] transition-transform duration-500">
              <img
                src={soapImg}
                alt="Laajo ACE+ Soap Highlight"
                className="w-full h-full object-cover rounded-[1.75rem]"
              />
              {/* Product Label Badge */}
              <div className="absolute bottom-6 left-6 bg-slate-900/90 backdrop-blur-md border border-slate-700/50 p-4 rounded-2xl shadow-2xl text-left hidden sm:block">
                <span className="text-[10px] uppercase font-bold text-teal-400 block tracking-wider">Best Seller</span>
                <span className="text-sm font-extrabold text-white block mt-1">ACE+ Soap</span>
                <span className="text-xs text-slate-300 block mt-0.5">Anti-Aging & Skin Whitening</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. CATEGORIES SECTION */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-extrabold text-teal-950 mb-2">Explore Wellness Solutions</h2>
        <p className="text-slate-500 text-sm max-w-md mx-auto mb-10">Select a category to discover optimized supplements designed for your specific health goals.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'ACE+', icon: '✨', desc: 'Premium DD Cream & Vitamin Soap', bg: 'bg-teal-50 border-teal-100 hover:bg-teal-100/60' },
            { name: 'Skin Care', icon: '🍃', desc: 'Ayurvedic Face Pack Powders', bg: 'bg-emerald-50 border-emerald-100 hover:bg-emerald-100/60' },
            { name: 'Hair Care', icon: '💆‍♀️', desc: 'Princy Hair Protectant Shampoos', bg: 'bg-indigo-50 border-indigo-100 hover:bg-indigo-100/60' }
          ].map((cat) => (
            <Link
              key={cat.name}
              to={`/products?category=${cat.name}`}
              className={`p-6 border rounded-3xl text-left transition-all duration-300 hover:scale-[1.02] block ${cat.bg}`}
            >
              <span className="text-3xl mb-3 block">{cat.icon}</span>
              <h3 className="font-extrabold text-lg text-slate-900 mb-1">{cat.name}</h3>
              <p className="text-slate-500 text-xs">{cat.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS SECTION */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
            <div>
              <h2 className="text-3xl font-extrabold text-teal-950 mb-2">Featured Formulations</h2>
              <p className="text-slate-500 text-sm">Our top-rated products crafted with standardized active botanicals.</p>
            </div>
            <Link
              to="/products"
              className="text-teal-600 hover:text-teal-700 font-bold text-sm flex items-center gap-1.5 hover:underline"
            >
              View Full Catalog <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=600"
              alt="Premium Ayurvedic cosmetics and skincare ingredients"
              className="rounded-3xl shadow-xl w-full object-cover aspect-video lg:aspect-square"
            />
            <div className="absolute -bottom-6 -right-6 bg-teal-600 text-white p-6 rounded-3xl shadow-xl hidden md:block">
              <span className="text-3xl font-black block">100%</span>
              <span className="text-xs font-semibold uppercase tracking-widest text-teal-200">Ayurvedic Bases</span>
            </div>
          </div>

          <div className="space-y-6 text-left">
            <h2 className="text-3xl font-extrabold text-teal-950 leading-tight">
              A Clinical Standard <br />
              <span className="text-teal-600">You Can Trust.</span>
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              At Laajo, we control the entire cosmetic formulation process. From selecting pure Ayurvedic herbs to cold-pressed botanical extraction, we ensure every product provides active skin nourishment.
            </p>

            <div className="space-y-4">
              {[
                { title: 'Standardized Ayurvedic Bases', desc: 'No raw plant dust. We measure and lock in the exact concentrations of therapeutic botanical actives.' },
                { title: 'Dermatologically Tested Purity', desc: 'Every batch is screened to be free of heavy metals, pesticides, and microbial impurities.' },
                { title: 'Zero Toxic Additives', desc: 'No chemical binders, artificial parabens, synthetic colors, or harmful mineral oils.' }
              ].map((val, idx) => (
                <div key={idx} className="flex gap-3 items-start">
                  <span className="bg-teal-50 text-teal-600 p-2 rounded-xl font-bold text-xs mt-0.5">
                    0{idx + 1}
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm mb-1">{val.title}</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">{val.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="py-16 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-radial-gradient from-teal-950/40 via-transparent to-transparent pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-2">What Our Customers Say</h2>
          <p className="text-teal-400 text-xs font-semibold uppercase tracking-widest mb-10">Real results from verified buyers</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((test) => (
              <div key={test.id} className="bg-slate-800/80 border border-slate-700/50 p-8 rounded-3xl text-left space-y-4 shadow-lg hover:border-teal-500/50 transition">
                <div className="flex items-center gap-3">
                  <img
                    src={test.avatar}
                    alt={test.name}
                    className="w-12 h-12 rounded-full object-cover border border-teal-500/30"
                  />
                  <div>
                    <h4 className="font-bold text-white text-sm leading-none">{test.name}</h4>
                    <span className="text-[10px] text-teal-400 font-medium">{test.role}</span>
                  </div>
                </div>
                <ReviewStars rating={test.rating} />
                <p className="text-slate-300 text-xs leading-relaxed italic">
                  "{test.comment}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHOLESALE DISTRIBUTOR CTA */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-teal-900 to-emerald-950 text-white rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Decorative shapes */}
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-teal-500/10 rounded-full blur-2xl"></div>

          <div className="space-y-4 max-w-xl text-left relative z-10">
            <span className="bg-teal-800 text-teal-300 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-teal-700">
              Bulk Partners Welcome
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight m-0 text-white leading-tight">
              Expand Your Business with Laajo Distributor Program
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Access wholesale pricing tiers, marketing collateral, customized logistics solutions, and product training for pharmacies, gyms, and wellness retailers.
            </p>
          </div>

          <div className="relative z-10 flex-shrink-0 w-full sm:w-auto">
            <Link
              to="/wholesale"
              className="w-full sm:w-auto text-center inline-block px-8 py-4 bg-white hover:bg-teal-50 text-teal-950 font-bold rounded-2xl shadow-lg transition"
            >
              Submit Distributor Inquiry
            </Link>
          </div>
        </div>
      </section>

      {/* 7. FAQS */}
      <section className="py-16 bg-white border-t border-slate-100 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-teal-950 mb-2">Frequently Asked Questions</h2>
          <p className="text-slate-500 text-sm mb-10">Common queries about our wellness items and shipping policies.</p>

          <div className="space-y-4 text-left">
            {faqs.map((faq, idx) => (
              <div key={idx} className="p-6 bg-slate-50 border border-slate-200 rounded-3xl">
                <h4 className="font-extrabold text-slate-800 text-sm sm:text-base mb-2 flex items-start gap-2">
                  <span className="text-teal-600 font-bold">Q.</span>
                  {faq.q}
                </h4>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed pl-5">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PAYMENT PARTNERS */}
      <section className="py-10 bg-slate-50 border-t border-slate-100 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <span className="text-xs uppercase font-extrabold tracking-widest mb-6 block text-slate-500">We Accept</span>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-85 hover:opacity-100 transition-opacity duration-300">
            {/* Visa */}
            <svg className="h-6 w-auto" viewBox="0 0 85 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M30 9.5l-2.5 11h-2l2.5-11h2zm7.2 0c-.5-.2-1.3-.4-2.2-.4-2.4 0-4.1 1.3-4.1 3.2 0 1.4 1.2 2.1 2.2 2.6 1 .5 1.3.8 1.3 1.2 0 .6-.8 1-1.5 1-1 0-1.8-.2-2.5-.6l-.3-.2-.4 2.4c.6.3 1.8.6 3 .6 2.5 0 4.1-1.3 4.1-3.3 0-1.1-.6-2-2.1-2.7-.9-.5-1.5-.8-1.5-1.3 0-.5.5-.9 1.5-.9.7 0 1.3.2 1.7.3l.2.1.4-2.3zm6.2 0h-1.6c-.6 0-1.1.4-1.3 1l-3.8 9.5h2.1l.4-1.2h2.6l.2 1.2h1.9l-1.5-10.5zm-2.5 7.1l1.1-3.1.6 3.1h-1.7zm-20.9-7.1L18.4 17.2l-.2-1.1c-.4-1.4-1.6-2.9-3-3.6l1.9 7.5h2.2l3.3-10.5H20z" fill="#1A1F71"/>
              <path d="M13.2 9.5l.1.4 5 9.4-2.5-9.8h-2.6z" fill="#F7B600"/>
            </svg>

            {/* Mastercard */}
            <svg className="h-7 w-auto" viewBox="0 0 50 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="20" cy="15" r="9" fill="#EB001B"/>
              <circle cx="30" cy="15" r="9" fill="#F79E1B" fillOpacity="0.85"/>
            </svg>

            {/* UPI Logo */}
            <svg className="h-6 w-auto" viewBox="0 0 60 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <text x="2" y="16" fill="#475569" fontFamily="sans-serif" fontWeight="900" fontStyle="italic" fontSize="16" letterSpacing="-0.5px">UPI</text>
              <path d="M34 16l4-12h3l-4 12h-3z" fill="#007A87" />
              <path d="M39 16l4-12h3l-4 12h-3z" fill="#F9A825" />
            </svg>

            {/* Google Pay */}
            <svg className="h-6 w-auto" viewBox="0 0 65 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7.5 10c0-.5-.05-.9-.12-1.3H4v2.5h2c-.1.5-.3.9-.7 1.2v1h1.1c.7-.6 1.1-1.6 1.1-2.9l-.08-.5z" fill="#4285F4"/>
              <path d="M4 13.5c1 0 1.8-.3 2.4-.9L5.3 11.6c-.3.2-.7.3-1.3.3-1 0-1.8-.7-2.1-1.6H.7v1h2.6C4 12.3 4 13.5 4 13.5z" fill="#34A853"/>
              <path d="M1.9 10.3c-.1-.3-.1-.6-.1-1s0-.7.1-1V7.3H.7c-.5.8-.7 1.7-.7 2.7s.2 1.9.7 2.7l1.2-1.4z" fill="#FBBC05"/>
              <path d="M4 6.5c.5 0 1 .2 1.4.5l1-1C5.5 5.2 4.8 4.8 4 4.8C2.5 4.8 1.3 5.7.9 7l1.2 1c.3-.9 1.1-1.5 1.9-1.5z" fill="#EA4335"/>
              <text x="12" y="14" fill="#334155" fontFamily="sans-serif" fontWeight="bold" fontSize="13">Pay</text>
            </svg>

            {/* PhonePe */}
            <svg className="h-6 w-auto" viewBox="0 0 90 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="2" width="16" height="16" rx="4" fill="#5F259F"/>
              <path d="M10 5a3 3 0 013 3c0 2-3 6-3 6s-3-4-3-6a3 3 0 013-3z" fill="#FFF"/>
              <circle cx="10" cy="8" r="1" fill="#5F259F"/>
              <text x="24" y="15" fill="#5F259F" fontFamily="sans-serif" fontWeight="bold" fontSize="13" letterSpacing="-0.2px">PhonePe</text>
            </svg>

            {/* Paytm */}
            <svg className="h-5 w-auto" viewBox="0 0 50 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <text x="0" y="13" fill="#00BAF2" fontFamily="sans-serif" fontWeight="900" fontSize="13" letterSpacing="-0.5px">pay</text>
              <text x="22" y="13" fill="#002E6E" fontFamily="sans-serif" fontWeight="900" fontSize="13" letterSpacing="-0.5px">tm</text>
            </svg>
          </div>
        </div>
      </section>

    </div>
  );
}
