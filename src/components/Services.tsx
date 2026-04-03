import React from 'react';
import { HeartPulse, ShieldPlus, Car, Briefcase } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <HeartPulse className="h-8 w-8" />,
      title: 'Life Insurance',
      description: 'Secure your family\'s financial future with our comprehensive life insurance plans tailored to your life stage.'
    },
    {
      icon: <ShieldPlus className="h-8 w-8" />,
      title: 'Health Insurance',
      description: 'Access the best healthcare without financial stress. Our health plans cover you and your loved ones.'
    },
    {
      icon: <Car className="h-8 w-8" />,
      title: 'Vehicle Insurance',
      description: 'Drive with confidence. We provide extensive coverage for your cars, bikes, and commercial vehicles.'
    },
    {
      icon: <Briefcase className="h-8 w-8" />,
      title: 'Business Insurance',
      description: 'Protect your enterprise from unforeseen risks with our customized commercial insurance solutions.'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Our Services</h2>
          <div className="w-20 h-1 bg-yellow-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-600">
            Comprehensive coverage options designed to protect every aspect of your life and business.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-yellow-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-yellow-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              <div className="text-blue-900 group-hover:text-yellow-500 transition-colors mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-900 transition-colors">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
