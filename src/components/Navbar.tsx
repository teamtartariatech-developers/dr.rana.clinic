import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="bg-[#FDFFFC] shadow-[0_2px_0_0_rgba(215,18,18,0.1)] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-[#D71212] rounded-sm flex items-center justify-center shadow-[4px_4px_0_0_rgba(4,4,3,0.1)]">
              <span className="text-[#FDFFFC] font-bold text-xl">DR</span>
            </div>
            <div>
              <h1 className="text-[#040403] font-bold text-xl leading-tight">Dr Rana</h1>
              <p className="text-[#D71212] text-xs font-medium tracking-wide">DENTAL CARE</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium tracking-wide transition-colors relative ${
                  isActive(link.path)
                    ? 'text-[#D71212]'
                    : 'text-[#040403] hover:text-[#D71212]'
                }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <span className="absolute -bottom-[21px] left-0 right-0 h-[3px] bg-[#D71212]" />
                )}
              </Link>
            ))}
            <a
              href="tel:+919876543210"
              className="bg-[#D71212] text-[#FDFFFC] px-6 py-2.5 text-sm font-medium shadow-[4px_4px_0_0_rgba(4,4,3,0.2)] hover:shadow-[2px_2px_0_0_rgba(4,4,3,0.2)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center space-x-2"
            >
              <Phone size={16} />
              <span>Book Now</span>
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-[#040403]"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-[#FDFFFC] border-t border-[#D71212]/10">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2 text-sm font-medium ${
                  isActive(link.path)
                    ? 'text-[#D71212] bg-[#D71212]/5'
                    : 'text-[#040403]'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+919876543210"
              className="block bg-[#D71212] text-[#FDFFFC] px-4 py-2.5 text-sm font-medium text-center"
            >
              Book Appointment
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
