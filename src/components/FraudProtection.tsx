import React from 'react';
import { ShieldCheck, FileText, Activity, Eye, Handshake } from 'lucide-react';

export default function FraudProtection() {
  const features = [
    {
      icon: <FileText className="h-6 w-6" />,
      title: 'Verified Documentation',
      description: 'All documents are strictly verified by our IRDA-registered agents to ensure complete authenticity.'
    },
    {
      icon: <Activity className="h-6 w-6" />,
      title: 'Real-Time Monitoring',
      description: 'We utilize advanced fraud detection systems to monitor and secure your transactions in real-time.'
    },
    {
      icon: <Eye className="h-6 w-6" />,
      title: 'Transparent Process',
      description: 'No hidden terms or conditions. We explain every detail of your policy clearly before you buy.'
    },
    {
      icon: <Handshake className="h-6 w-6" />,
      title: 'Insurer Partnerships',
      description: 'Direct, official partnerships with top insurers like Shriram, Tata AIG, and others guarantee genuine policies.'
    }
  ];

  return (
    <section className="py-20 bg-[#f4f6f9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="h-6 w-6 text-green-600" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">We Protect You From Insurance Fraud</h2>
          <p className="text-gray-500 text-lg">
            Your security is our top priority. We have implemented strict measures to ensure every policy you purchase is 100% genuine and secure.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 flex gap-6 shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center flex-shrink-0 text-gray-700">
                {feature.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#0f172a] rounded-2xl p-8 text-center">
          <p className="text-white font-medium mb-2">Disclaimer: Akhnaaz Insurance Services does not favour any particular insurer.</p>
          <p className="text-gray-400 text-sm">Benefits, coverage, premium & claims are subject to insurer policy terms, conditions, exclusions & underwriting approval.</p>
        </div>
      </div>
    </section>
  );
}
