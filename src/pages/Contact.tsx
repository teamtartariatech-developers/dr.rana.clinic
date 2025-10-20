import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useState, FormEvent } from 'react';
import SEO from '../components/SEO';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
    message: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const whatsappMessage = `*New Appointment Request*%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Email:* ${formData.email}%0A*Service:* ${formData.service}%0A*Preferred Date:* ${formData.date}%0A*Preferred Time:* ${formData.time}%0A*Message:* ${formData.message}`;

    const whatsappNumber = '919876543210';
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

    window.open(whatsappURL, '_blank');
  };

  const services = [
    'Root Canal Treatment',
    'Dental Implants',
    'Orthodontic Treatment',
    'Teeth Whitening',
    'Dental Crown',
    'Scaling & Polishing',
    'Tooth Extraction',
    'Consultation',
    'Other',
  ];

  const timeSlots = [
    '9:00 AM - 10:00 AM',
    '10:00 AM - 11:00 AM',
    '11:00 AM - 12:00 PM',
    '12:00 PM - 1:00 PM',
    '2:00 PM - 3:00 PM',
    '3:00 PM - 4:00 PM',
    '4:00 PM - 5:00 PM',
    '5:00 PM - 6:00 PM',
    '6:00 PM - 7:00 PM',
    '7:00 PM - 8:00 PM',
  ];

  return (
    <>
      <SEO
        title="Contact Us - Book Appointment | Dr Rana Dental Care"
        description="Book your dental appointment online. Contact Dr Rana Dental Care for consultations, emergency care, and inquiries. Call us or visit our clinic today."
        keywords="book appointment, contact dentist, dental consultation, dental clinic location, dental emergency, appointment booking"
      />
      <div className="bg-[#FDFFFC]">
        <section className="bg-gradient-to-r from-[#D71212] to-[#B01010] text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">Contact Us</h1>
              <p className="text-xl text-white/90">
                Get in touch with us to book your appointment or ask any questions
              </p>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-[#040403] mb-8">Book Your Appointment</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#040403] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-[#040403]/10 focus:border-[#D71212] outline-none shadow-[4px_4px_0_0_rgba(4,4,3,0.05)] transition-all"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-[#040403] mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-[#040403]/10 focus:border-[#D71212] outline-none shadow-[4px_4px_0_0_rgba(4,4,3,0.05)] transition-all"
                        placeholder="+91 98765 43210"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-[#040403] mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-[#040403]/10 focus:border-[#D71212] outline-none shadow-[4px_4px_0_0_rgba(4,4,3,0.05)] transition-all"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-[#040403] mb-2">
                      Select Service *
                    </label>
                    <select
                      id="service"
                      required
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-[#040403]/10 focus:border-[#D71212] outline-none shadow-[4px_4px_0_0_rgba(4,4,3,0.05)] transition-all"
                    >
                      <option value="">Choose a service</option>
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="date" className="block text-sm font-medium text-[#040403] mb-2">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        id="date"
                        required
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-4 py-3 border-2 border-[#040403]/10 focus:border-[#D71212] outline-none shadow-[4px_4px_0_0_rgba(4,4,3,0.05)] transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="time" className="block text-sm font-medium text-[#040403] mb-2">
                        Preferred Time *
                      </label>
                      <select
                        id="time"
                        required
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-[#040403]/10 focus:border-[#D71212] outline-none shadow-[4px_4px_0_0_rgba(4,4,3,0.05)] transition-all"
                      >
                        <option value="">Choose a time slot</option>
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-[#040403] mb-2">
                      Additional Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-[#040403]/10 focus:border-[#D71212] outline-none shadow-[4px_4px_0_0_rgba(4,4,3,0.05)] transition-all resize-none"
                      placeholder="Tell us about your concern or any specific requirements..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#D71212] text-white px-8 py-4 font-medium shadow-[6px_6px_0_0_rgba(4,4,3,0.2)] hover:shadow-[3px_3px_0_0_rgba(4,4,3,0.2)] hover:translate-x-[3px] hover:translate-y-[3px] transition-all flex items-center justify-center space-x-2"
                  >
                    <Send size={20} />
                    <span>Send via WhatsApp</span>
                  </button>

                  <p className="text-sm text-[#040403]/60 text-center">
                    Your appointment request will be sent directly to our WhatsApp. We'll confirm your booking shortly.
                  </p>
                </form>
              </div>

              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold text-[#040403] mb-8">Get In Touch</h2>

                  <div className="space-y-6">
                    <div className="flex items-start space-x-4 bg-white p-6 shadow-[4px_4px_0_0_rgba(4,4,3,0.08)]">
                      <div className="w-12 h-12 bg-[#D71212]/10 flex items-center justify-center flex-shrink-0 shadow-[3px_3px_0_0_rgba(215,18,18,0.2)]">
                        <Phone className="text-[#D71212]" size={24} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[#040403] mb-1">Phone</h3>
                        <a
                          href="tel:+919876543210"
                          className="text-[#040403]/70 hover:text-[#D71212] transition-colors"
                        >
                          +91 98765 43210
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4 bg-white p-6 shadow-[4px_4px_0_0_rgba(4,4,3,0.08)]">
                      <div className="w-12 h-12 bg-[#D71212]/10 flex items-center justify-center flex-shrink-0 shadow-[3px_3px_0_0_rgba(215,18,18,0.2)]">
                        <Mail className="text-[#D71212]" size={24} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[#040403] mb-1">Email</h3>
                        <a
                          href="mailto:info@drranadental.com"
                          className="text-[#040403]/70 hover:text-[#D71212] transition-colors"
                        >
                          info@drranadental.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4 bg-white p-6 shadow-[4px_4px_0_0_rgba(4,4,3,0.08)]">
                      <div className="w-12 h-12 bg-[#D71212]/10 flex items-center justify-center flex-shrink-0 shadow-[3px_3px_0_0_rgba(215,18,18,0.2)]">
                        <MapPin className="text-[#D71212]" size={24} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[#040403] mb-1">Location</h3>
                        <p className="text-[#040403]/70">
                          123 Dental Street<br />
                          Medical District, City 110001<br />
                          India
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4 bg-white p-6 shadow-[4px_4px_0_0_rgba(4,4,3,0.08)]">
                      <div className="w-12 h-12 bg-[#D71212]/10 flex items-center justify-center flex-shrink-0 shadow-[3px_3px_0_0_rgba(215,18,18,0.2)]">
                        <Clock className="text-[#D71212]" size={24} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[#040403] mb-2">Clinic Hours</h3>
                        <div className="text-[#040403]/70 space-y-1">
                          <p>Monday - Saturday: 9:00 AM - 8:00 PM</p>
                          <p>Sunday: 10:00 AM - 2:00 PM</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-[#D71212]/5 p-6 border-l-4 border-[#D71212]">
                  <h3 className="text-lg font-bold text-[#040403] mb-2">Emergency Dental Care</h3>
                  <p className="text-[#040403]/70 mb-4">
                    For dental emergencies outside regular hours, please call our emergency hotline:
                  </p>
                  <a
                    href="tel:+919876543210"
                    className="inline-block bg-[#D71212] text-white px-6 py-3 font-medium shadow-[4px_4px_0_0_rgba(4,4,3,0.2)] hover:shadow-[2px_2px_0_0_rgba(4,4,3,0.2)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
                  >
                    Call Emergency Line
                  </a>
                </div>

                <div className="bg-white p-4 shadow-[6px_6px_0_0_rgba(4,4,3,0.08)]">
                  <div className="aspect-video bg-[#040403]/5 flex items-center justify-center">
                    <MapPin size={48} className="text-[#D71212]/30" />
                  </div>
                  <p className="text-sm text-[#040403]/60 text-center mt-4">
                    Map integration available
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-[#040403] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Visit Us Today</h2>
            <p className="text-xl text-white/80">
              We look forward to welcoming you to our clinic and helping you achieve your perfect smile
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
