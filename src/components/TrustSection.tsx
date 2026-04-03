import React from 'react';
import { Award, FileCheck, CheckCircle, Shield, PhoneCall } from 'lucide-react';

export default function TrustSection() {
  const trustFeatures = [
    {
      icon: <Award className="h-6 w-6" />,
      title: '10+ Years',
      subtitle: 'Of Experience'
    },
    {
      icon: <FileCheck className="h-6 w-6" />,
      title: 'IRDA Registered',
      subtitle: 'Certified Partner'
    },
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: '100% Transparent',
      subtitle: 'Claims Process'
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: 'Zero Hidden',
      subtitle: 'Charges or Fees'
    },
    {
      icon: <PhoneCall className="h-6 w-6" />,
      title: '24/7 Support',
      subtitle: 'Always Available'
    }
  ];

  return (
    <section className="py-20 bg-[#f4f6f9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#004b87] mb-4">Why Trust Akhnaaz Insurance?</h2>
          <p className="text-gray-500 text-lg">
            We are committed to providing reliable, transparent, and customer-first insurance solutions.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {trustFeatures.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-8 flex flex-col items-center justify-center text-center w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-[#f0f7ff] rounded-full flex items-center justify-center mb-4 text-[#0066cc]">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900">{feature.title}</h3>
              <p className="text-gray-500 text-sm mt-1">{feature.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
