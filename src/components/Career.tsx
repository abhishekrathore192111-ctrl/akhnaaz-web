import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

export default function Career() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="career" className="py-20 bg-blue-900 text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 transform -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Career Objective</h2>
            <div className="w-20 h-1 bg-yellow-500 mb-6 rounded-full"></div>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              We are looking for passionate individuals who want to build a successful career in the insurance industry.
            </p>
            <ul className="space-y-4 mb-8">
              {['Comprehensive Training Programs', 'Uncapped Earning Potential', 'Flexible Working Hours', 'Fast-track Career Growth'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-blue-50">
                  <CheckCircle2 className="h-5 w-5 text-yellow-500 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-2xl relative">
            {isSubmitted ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-white rounded-2xl p-8 text-center z-20">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank you!</h3>
                <p className="text-gray-600">Our team will contact you soon.</p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 text-blue-900 font-medium hover:underline"
                >
                  Submit another application
                </button>
              </div>
            ) : null}

            <h3 className="text-2xl font-bold text-blue-900 mb-6">Apply Now</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input required type="text" id="fullName" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 outline-none transition-all text-gray-900" placeholder="John Doe" />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1">Age *</label>
                  <input required type="number" id="age" min="18" max="100" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 outline-none transition-all text-gray-900" placeholder="25" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                  <input required type="tel" id="phone" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 outline-none transition-all text-gray-900" placeholder="9065108689" />
                </div>
              </div>
              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
                <input required type="text" id="location" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 outline-none transition-all text-gray-900" placeholder="City, State" />
              </div>
              <button type="submit" className="w-full bg-yellow-500 hover:bg-yellow-400 text-blue-950 font-bold py-4 rounded-lg transition-colors flex items-center justify-center gap-2 mt-2">
                Submit Application
                <Send className="h-5 w-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
