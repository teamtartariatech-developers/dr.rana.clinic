import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#040403] text-[#FDFFFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-[#D71212] rounded-sm flex items-center justify-center shadow-[4px_4px_0_0_rgba(97,63,117,0.3)]">
                <span className="text-[#FDFFFC] font-bold text-xl">DR</span>
              </div>
              <div>
                <h1 className="text-[#FDFFFC] font-bold text-lg leading-tight">Dr Rana</h1>
                <p className="text-[#D71212] text-xs font-medium tracking-wide">DENTAL CARE</p>
              </div>
            </div>
            <p className="text-sm text-[#FDFFFC]/70 leading-relaxed">
              Providing premium dental care with modern technology and expert professionals for your perfect smile.
            </p>
          </div>

          <div>
            <h3 className="text-[#FDFFFC] font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { to: '/', label: 'Home' },
                { to: '/services', label: 'Services' },
                { to: '/about', label: 'About Us' },
                { to: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#FDFFFC]/70 hover:text-[#D71212] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[#FDFFFC] font-bold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone size={18} className="text-[#D71212] mt-0.5 flex-shrink-0" />
                <a href="tel:+919876543210" className="text-sm text-[#FDFFFC]/70 hover:text-[#D71212]">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail size={18} className="text-[#D71212] mt-0.5 flex-shrink-0" />
                <a href="mailto:info@drranadental.com" className="text-sm text-[#FDFFFC]/70 hover:text-[#D71212]">
                  info@drranadental.com
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-[#D71212] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[#FDFFFC]/70">
                  123 Dental Street, Medical District, City 110001
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#FDFFFC] font-bold text-lg mb-4">Clinic Hours</h3>
            <div className="space-y-3 mb-6">
              <div className="flex items-start space-x-3">
                <Clock size={18} className="text-[#D71212] mt-0.5 flex-shrink-0" />
                <div className="text-sm text-[#FDFFFC]/70">
                  <p>Mon - Sat: 9:00 AM - 8:00 PM</p>
                  <p>Sunday: 10:00 AM - 2:00 PM</p>
                </div>
              </div>
            </div>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#613F75] flex items-center justify-center hover:bg-[#D71212] transition-colors shadow-[2px_2px_0_0_rgba(253,255,252,0.1)]"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#613F75] flex items-center justify-center hover:bg-[#D71212] transition-colors shadow-[2px_2px_0_0_rgba(253,255,252,0.1)]"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#613F75] flex items-center justify-center hover:bg-[#D71212] transition-colors shadow-[2px_2px_0_0_rgba(253,255,252,0.1)]"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#FDFFFC]/10 mt-8 pt-8 text-center">
          <p className="text-sm text-[#FDFFFC]/60">
            © {new Date().getFullYear()} Dr Rana Dental Care. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
