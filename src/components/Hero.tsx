import React from 'react';
import { ArrowRight, Shield } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0 bg-gray-900">
        <img 
          src="https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?q=80&w=2000&auto=format&fit=crop" 
          alt="Modern Office Building" 
          className="w-full h-full object-cover object-center opacity-60"
          referrerPolicy="no-referrer"
        />
        {/* Subtle gradient to ensure text readability without making the whole image blue */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-transparent"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-yellow-500 mb-8 backdrop-blur-sm">
          <Shield className="h-4 w-4" />
          <span className="text-sm font-medium tracking-wide">Trusted by 10,000+ Customers</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-4 leading-tight max-w-3xl">
          Protecting What <br />
          <span className="text-yellow-500">
            Matters Most
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl leading-relaxed">
          Compare and buy the best insurance policies from 51+ top insurers in India. Get instant quotes and 100% claim assistance.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 bg-[#f59e0b] hover:bg-[#d97706] text-white font-bold rounded-xl transition-all shadow-lg flex items-center justify-center"
          >
            Buy Insurance
          </a>
          <a
            href="https://wa.me/919065108689"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-bold rounded-xl transition-all backdrop-blur-sm flex items-center justify-center"
          >
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
