import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Award, Eye, Heart, Compass, CheckCircle } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-slate-50 min-h-screen text-left">
      
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-teal-950 to-teal-900 text-white py-16 px-4 md:py-24">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <span className="text-teal-400 font-bold uppercase tracking-widest text-xs">Our Heritage & Mission</span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white m-0">
            Pioneering Skincare & Haircare Science
          </h1>
          <p className="text-slate-300 text-sm md:text-base max-w-xl mx-auto">
            At Laajo, we build therapeutic-grade beauty and wellness products backed by clinically proven botanical science and pure manufacturing.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-teal-600 font-bold text-xs uppercase tracking-widest">How We Started</span>
            <h2 className="text-3xl font-extrabold text-teal-950 m-0">The Laajo Journey</h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Laajo was founded in Noida by a group of pharmacologists and traditional wellness advocates who noticed a critical gap in the market: premium cosmetic and haircare products were either heavily loaded with toxic synthetics or lacked standardized active botanical ingredients, reducing their efficacy.
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We started by partnering directly with organic farming cooperatives across the Western Ghats and Himalayan foothills. By establishing a localized supply chain and investing in cold-pressed extraction technology, we created pure, bioactive skin and hair care formulas that respect both ancient Ayurvedic wisdom and modern clinical scrutiny.
            </p>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=600"
              alt="Ayurvedic Botanical Extraction Process"
              className="rounded-3xl shadow-lg w-full object-cover aspect-video lg:aspect-square"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision cards */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="p-8 bg-slate-50 rounded-3xl border border-slate-200 space-y-4">
            <div className="p-3 bg-teal-100 text-teal-600 rounded-2xl w-fit">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-teal-950 m-0">Our Mission</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              To build a healthier, glowing society by making standardized, premium-quality Ayurvedic cosmetics, hair protectants, and daily defense skin solutions accessible to everyone, ensuring clinical safety and transparency.
            </p>
          </div>

          <div className="p-8 bg-slate-50 rounded-3xl border border-slate-200 space-y-4">
            <div className="p-3 bg-teal-100 text-teal-600 rounded-2xl w-fit">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-teal-950 m-0">Our Vision</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              To become the most trusted global standard in clean cosmetics and hair care, recognized for our organic farm-to-bottle traceability, zero-toxic-chemical policy, and pioneering skin health research.
            </p>
          </div>

        </div>
      </section>

      {/* Manufacturing & Quality */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <img
              src="https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=600"
              alt="Quality testing lab for cosmetics"
              className="rounded-3xl shadow-lg w-full object-cover aspect-video lg:aspect-square"
            />
          </div>
          <div className="space-y-6 order-1 lg:order-2">
            <span className="text-teal-600 font-bold text-xs uppercase tracking-widest">Our Laboratory Standards</span>
            <h2 className="text-3xl font-extrabold text-teal-950 m-0">Dermatological & GMP Manufacturing</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Our state-of-the-art facility operates under strict ISO-GMP guidelines for cosmetics. We deploy cleanroom technology to prevent environmental cross-contamination, ensuring absolute product purity.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                'Cruelty-Free & Vegan Formulation',
                'Dermatologically Tested & Safe',
                'Paraben & Sulfate-Free Bases',
                'Cold-Pressed Botanical Actives',
                'pH Balanced Skincare Synergy',
                'Eco-Friendly Recyclable Packaging'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-teal-600 flex-shrink-0" />
                  <span className="text-xs font-semibold text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Distributor Info Section */}
      <section className="py-16 bg-teal-950 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl font-extrabold m-0">Grow Your Business With Us</h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
            Laajo supplies beauty salons, premium cosmetics stores, pharmacies, and wellness chains across India and the GCC. We provide high profit margins, promotional support, and rapid distribution capabilities. Fill out our distributor application form to get started.
          </p>
          <div className="pt-2">
            <Link
              to="/wholesale"
              className="inline-block px-8 py-4 bg-white hover:bg-teal-50 text-teal-950 font-bold rounded-2xl shadow-lg transition"
            >
              Wholesale Application Portal
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
