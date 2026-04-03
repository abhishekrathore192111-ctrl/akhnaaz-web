import React from 'react';
import { Target, ShieldCheck, TrendingUp, Users } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: <Target className="h-6 w-6 text-yellow-500" />,
      title: 'Our Mission',
      description: 'To provide reliable, transparent, and comprehensive insurance solutions that safeguard our clients\' futures.'
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-yellow-500" />,
      title: 'Unwavering Trust',
      description: 'Built on a foundation of integrity, we ensure that every policy delivers on its promise when you need it most.'
    },
    {
      icon: <TrendingUp className="h-6 w-6 text-yellow-500" />,
      title: 'Financial Security',
      description: 'We offer robust financial protection plans designed to weather life\'s uncertainties and secure your wealth.'
    },
    {
      icon: <Users className="h-6 w-6 text-yellow-500" />,
      title: 'Growth Opportunity',
      description: 'Committed to the growth of our clients and our team, fostering a culture of continuous development and success.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">About Akhnaaz Insurance</h2>
          <div className="w-20 h-1 bg-yellow-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-600">
            At Akhnaaz Insurance Service Company, we believe in building lasting relationships based on trust and mutual growth. Our comprehensive general and life insurance solutions are crafted to provide you with absolute peace of mind.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-lg hover:border-blue-100 transition-all group">
              <div className="w-12 h-12 bg-blue-900 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-blue-50 rounded-3xl p-8 md:p-12 border border-blue-100 flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="flex-shrink-0 w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-md border-4 border-blue-100">
            <div className="text-center">
              <span className="block text-4xl font-black text-blue-900">51+</span>
              <span className="text-xs font-bold text-yellow-600 uppercase tracking-wider">Partners</span>
            </div>
          </div>
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-blue-900 mb-4">Associated with 51+ Insurance Companies</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              We have partnered with over 51 of the nation's top-rated insurance providers. This extensive network allows us to compare a wide variety of policies and offer you the most competitive, reliable, and comprehensive coverage options available. Our strong industry associations ensure that you always get the best protection tailored to your specific needs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
