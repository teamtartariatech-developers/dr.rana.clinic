import { Phone, MessageCircle } from 'lucide-react';

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col space-y-3 z-50">
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[4px_4px_0_0_rgba(4,4,3,0.2)] hover:shadow-[6px_6px_0_0_rgba(4,4,3,0.3)] hover:scale-105 transition-all group"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle size={24} className="group-hover:scale-110 transition-transform" />
      </a>
      <a
        href="tel:+919876543210"
        className="w-14 h-14 bg-[#D71212] text-white rounded-full flex items-center justify-center shadow-[4px_4px_0_0_rgba(4,4,3,0.2)] hover:shadow-[6px_6px_0_0_rgba(4,4,3,0.3)] hover:scale-105 transition-all group"
        aria-label="Call us now"
      >
        <Phone size={24} className="group-hover:scale-110 transition-transform" />
      </a>
    </div>
  );
}
