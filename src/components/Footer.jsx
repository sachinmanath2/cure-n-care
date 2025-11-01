
import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import LogoImg from '../../src/assets/cnc-logo.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="gradient-bg text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src={LogoImg}
                alt="Cure-n-Care Physiotherapy Logo" 
                className="h-10 w-auto bg-white"
              />
              <div>
                <span className="text-xl font-bold">Cure-n-Care</span>
                <p className="text-sm opacity-90">Physiotherapy Clinic</p>
              </div>
            </div>
            <p className="text-sm opacity-90 leading-relaxed">
              Professional physiotherapy services in Jammu, dedicated to helping you recover, heal, and achieve optimal physical wellness.
            </p>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Contact Info</span>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin size={16} className="text-green-300" />
                <span className="text-sm">403, Colonel's Colony, Talab Tillo Rd, Bohri, Jammu (J&K)</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-green-300" />
                <a href="tel:+919906279791" className="text-sm hover:text-green-300 transition-colors">
                  +91 9906279791
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-green-300" />
                <a href="mailto:info@physiocurencare.com" className="text-sm hover:text-green-300 transition-colors">
                  info@physiocurencare.com
                </a>
              </div>
            </div>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Quick Links</span>
            <div className="space-y-2">
              <p className="text-sm opacity-90">• Pain Management</p>
              <p className="text-sm opacity-90">• Sports Injury Rehabilitation</p>
              <p className="text-sm opacity-90">• Post-Surgery Physiotherapy</p>
              <p className="text-sm opacity-90">• Home Visit Services</p>
              
            </div>
          </div>
        </div>

        <div className="border-t border-green-400 mt-8 pt-8 text-center">
          <p className="text-sm opacity-90">
            © {currentYear} Cure-n-Care Physiotherapy Clinic. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
