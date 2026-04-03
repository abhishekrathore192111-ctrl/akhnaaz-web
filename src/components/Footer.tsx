import React from 'react';
import { Phone, Mail, MapPin, Facebook, Youtube, Instagram } from 'lucide-react';

// Update these links with your actual social media page URLs
export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/share/1QQtyL4XNS/",
  instagram: "https://www.instagram.com/akhnaazinsurance?igsh=MXNtaXJoZWRkNDJjcA==",
  youtube: "https://youtube.com/@akhnaazinsurance?si=BWMtf38faLHD_wpC"
};

export default function Footer() {
  return (
    <footer className="bg-blue-950 text-blue-50 pt-16 pb-8 border-t border-blue-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="https://i.ibb.co/3y6BKVB2/651854636-122106113595258630-5172237536547188461-n.jpg" 
                alt="Akhnaaz Insurance Logo" 
                className="h-14 w-auto object-contain bg-white p-2 rounded-xl"
              />
            </div>
            <p className="text-blue-200 text-sm leading-relaxed mb-6">
              Providing trusted general and life insurance solutions to secure your future and protect what matters most.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Services', 'Career Objective', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-blue-200 hover:text-yellow-400 transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Our Services</h3>
            <ul className="space-y-3">
              {['Life Insurance', 'Health Insurance', 'Vehicle Insurance', 'Business Insurance'].map((service) => (
                <li key={service}>
                  <a href="#services" className="text-blue-200 hover:text-yellow-400 transition-colors text-sm">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-yellow-500 flex-shrink-0" />
                <a href="tel:9065108689" className="text-blue-200 hover:text-white transition-colors text-sm">9065108689</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-yellow-500 flex-shrink-0" />
                <a href="mailto:info@akhnaazinsurance.com" className="text-blue-200 hover:text-white transition-colors text-sm">info@akhnaazinsurance.com</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-yellow-500 flex-shrink-0" />
                <span className="text-blue-200 text-sm">Corporate Office, Akhnaaz Insurance Service Company</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-blue-900/50 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-blue-300 text-sm text-center md:text-left">
            &copy; 2026 Akhnaaz Insurance Service Company. All Rights Reserved.
          </p>
          
          {/* Social Media Links */}
          <div className="flex items-center gap-5">
            <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:text-yellow-400 transition-colors" aria-label="Facebook">
              <Facebook className="h-5 w-5" />
            </a>
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:text-yellow-400 transition-colors" aria-label="Instagram">
              <Instagram className="h-5 w-5" />
            </a>
            <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:text-yellow-400 transition-colors" aria-label="YouTube">
              <Youtube className="h-5 w-5" />
            </a>
          </div>

          <div className="flex gap-4 text-sm text-blue-300">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
