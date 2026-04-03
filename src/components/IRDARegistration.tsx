import React from 'react';
import { Award } from 'lucide-react';

export default function IRDARegistration() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1e3a5f] rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row gap-8 md:gap-12 items-start md:items-center">
            
            {/* Badge Icon */}
            <div className="w-24 h-24 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 border border-white/10 backdrop-blur-sm">
              <Award className="h-10 w-10 text-yellow-500" />
            </div>

            <div className="flex-1 w-full">
              <h2 className="text-2xl md:text-3xl font-bold text-yellow-500 mb-8">Official IRDA Registration</h2>
              
              <div className="grid sm:grid-cols-2 gap-y-8 gap-x-12 mb-8 border-b border-white/10 pb-8">
                <div>
                  <p className="text-blue-200 text-xs font-semibold tracking-wider uppercase mb-1">Company</p>
                  <p className="text-white font-medium text-lg">AKHNAAZ INSURANCE SERVICES</p>
                </div>
                <div>
                  <p className="text-blue-200 text-xs font-semibold tracking-wider uppercase mb-1">Registered Office</p>
                  <p className="text-white font-medium text-lg">Mamura, Noida, UP-201301</p>
                </div>
                <div>
                  <p className="text-blue-200 text-xs font-semibold tracking-wider uppercase mb-1">Role</p>
                  <p className="text-white font-medium text-lg">POSP Agent</p>
                </div>
                <div>
                  <p className="text-blue-200 text-xs font-semibold tracking-wider uppercase mb-1">License Validity</p>
                  <p className="text-white font-medium text-lg">As per IRDAI Guidelines (Renewable)</p>
                </div>
              </div>

              <div>
                <p className="text-blue-200 text-xs font-semibold tracking-wider uppercase mb-3">Partner Codes</p>
                <div className="flex flex-wrap gap-3 mb-6">
                  <span className="bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium border border-white/5">
                    Shriram General: PSN000070462
                  </span>
                  <span className="bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium border border-white/5">
                    Turtlemint: DP-3888088
                  </span>
                  <span className="bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium border border-white/5">
                    Tata AIG: 3097330000
                  </span>
                </div>
                <p className="text-blue-300/70 text-xs italic">
                  *Standard T&C Apply. Akhnaaz Insurance Services operates in compliance with all regulatory guidelines.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
