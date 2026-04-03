import React, { useState, useEffect } from 'react';
import { 
  HeartPulse, 
  Bike, 
  Car, 
  Truck, 
  Heart, 
  AlertTriangle, 
  CreditCard, 
  X, 
  ArrowLeft,
  CheckCircle2
} from 'lucide-react';

interface ProtectionOption {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  features: string[];
}

export default function WelcomePopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState<ProtectionOption | null>(null);

  // Show popup shortly after page load
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const options: ProtectionOption[] = [
    {
      id: 'health',
      title: 'Health Insurance',
      icon: <HeartPulse className="h-8 w-8" />,
      description: 'Comprehensive coverage for medical expenses, hospitalization, and critical illnesses to ensure you get the best healthcare without financial stress.',
      features: ['Cashless hospitalization', 'Pre & post hospitalization cover', 'Critical illness coverage', 'Daycare procedures included']
    },
    {
      id: 'bike',
      title: 'Bike Insurance',
      icon: <Bike className="h-8 w-8" />,
      description: 'Protect your two-wheeler against accidents, theft, and third-party liabilities with our comprehensive bike insurance plans.',
      features: ['Accident cover for owner/driver', 'Protection against natural disasters', 'Third-party liability cover', 'Zero depreciation add-on available']
    },
    {
      id: 'car',
      title: 'Car Insurance',
      icon: <Car className="h-8 w-8" />,
      description: 'Complete protection for your car against damages, accidents, and natural calamities. Drive with absolute peace of mind.',
      features: ['Comprehensive damage cover', '24/7 Roadside assistance', 'Cashless garage network', 'Engine protection cover']
    },
    {
      id: 'commercial',
      title: 'Commercial Vehicle',
      icon: <Truck className="h-8 w-8" />,
      description: 'Safeguard your business vehicles with our specialized commercial insurance plans designed for trucks, cabs, and fleet owners.',
      features: ['Coverage for goods carrying vehicles', 'Passenger carrying vehicle cover', 'Protection against transit damage', 'Third-party damage protection']
    },
    {
      id: 'life',
      title: 'Life Insurance',
      icon: <Heart className="h-8 w-8" />,
      description: 'Secure your family\'s financial future with our flexible life insurance policies. Ensure they are protected even when you are not around.',
      features: ['High life cover at low premiums', 'Tax benefits under Section 80C', 'Flexible payout options', 'Critical illness riders available']
    },
    {
      id: 'accident',
      title: 'Personal Accident',
      icon: <AlertTriangle className="h-8 w-8" />,
      description: 'Financial support for you and your family in case of accidental injuries, temporary/permanent disability, or accidental death.',
      features: ['Accidental death benefit', 'Permanent total disability cover', 'Hospital cash allowance', 'Education grant for children']
    },
    {
      id: 'fraud',
      title: 'Payment Fraud Protection',
      icon: <CreditCard className="h-8 w-8" />,
      description: 'Protect your hard-earned money against unauthorized digital transactions, phishing, and cyber frauds across all your accounts.',
      features: ['Coverage for unauthorized transactions', 'Protection against identity theft', 'Phishing and email spoofing cover', 'E-wallet and card fraud protection']
    }
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-sm transition-opacity">
      <div className="bg-[#f4f6f9] w-full max-w-5xl rounded-3xl shadow-2xl relative max-h-[95vh] overflow-y-auto flex flex-col">
        
        {/* Close Button */}
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-6 right-6 p-2 bg-white rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors z-10 shadow-sm"
          aria-label="Close popup"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="p-8 md:p-12">
          {!selectedOption ? (
            // Grid View
            <div className="animate-in fade-in zoom-in-95 duration-300">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-[#004b87] mb-4">Choose Your Protection</h2>
                <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                  Select from our wide range of insurance products tailored to secure your future and assets.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {options.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setSelectedOption(option)}
                    className="bg-white rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-transparent hover:border-blue-100 group"
                  >
                    <div className="w-16 h-16 bg-[#f0f7ff] rounded-2xl flex items-center justify-center mb-5 text-[#0066cc] group-hover:scale-110 transition-transform duration-300">
                      {option.icon}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#004b87] transition-colors">
                      {option.title}
                    </h3>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            // Detail View
            <div className="animate-in slide-in-from-right-8 duration-300">
              <button 
                onClick={() => setSelectedOption(null)}
                className="flex items-center gap-2 text-[#0066cc] font-medium hover:text-[#004b87] transition-colors mb-8"
              >
                <ArrowLeft className="h-5 w-5" /> Back to Options
              </button>

              <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-gray-100">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="w-24 h-24 bg-[#f0f7ff] rounded-3xl flex items-center justify-center text-[#0066cc] flex-shrink-0">
                    {React.cloneElement(selectedOption.icon as React.ReactElement, { className: 'h-12 w-12' })}
                  </div>
                  
                  <div className="flex-1">
                    <h2 className="text-3xl font-bold text-[#004b87] mb-4">{selectedOption.title}</h2>
                    <p className="text-gray-600 text-lg leading-relaxed mb-8">
                      {selectedOption.description}
                    </p>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Key Benefits</h3>
                    <ul className="grid sm:grid-cols-2 gap-4 mb-10">
                      {selectedOption.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700 font-medium">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <a 
                        href="#contact" 
                        onClick={() => setIsOpen(false)}
                        className="bg-yellow-500 hover:bg-yellow-400 text-blue-950 font-bold py-4 px-8 rounded-xl text-center transition-colors shadow-md"
                      >
                        Get a Quote Now
                      </a>
                      <a 
                        href="tel:9065108689" 
                        className="bg-[#f0f7ff] hover:bg-blue-100 text-[#004b87] font-bold py-4 px-8 rounded-xl text-center transition-colors border border-blue-200"
                      >
                        Call an Expert
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
