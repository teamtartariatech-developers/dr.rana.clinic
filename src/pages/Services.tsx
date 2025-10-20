import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { useState } from 'react';
import SEO from '../components/SEO';

export default function Services() {
  const [searchTerm, setSearchTerm] = useState('');

  const services = [
    { name: 'Root Canal Treatment (RCT)', price: 3500, category: 'Endodontics', popular: true },
    { name: 'Dental Implants', price: 34000, category: 'Surgical', popular: true },
    { name: 'Orthodontic Treatment', price: 18000, category: 'Orthodontics', popular: true },
    { name: 'Zirconium Crown', price: 8000, category: 'Prosthodontics', popular: true },
    { name: 'IPS Empress Crown', price: 16000, category: 'Prosthodontics', popular: false },
    { name: 'Ceramic (PFM) Crown', price: 4000, category: 'Prosthodontics', popular: true },
    { name: 'Metal Crown', price: 2500, category: 'Prosthodontics', popular: false },
    { name: 'Composite Filling', price: 1800, category: 'Restorative', popular: true },
    { name: 'GIC Filling', price: 800, category: 'Restorative', popular: false },
    { name: 'Scaling & Cleaning', price: 1800, category: 'Preventive', popular: true },
    { name: 'Polishing', price: 600, category: 'Preventive', popular: false },
    { name: 'Complete Dentures', price: 25000, category: 'Prosthodontics', popular: false },
    { name: 'Tooth Extraction', price: 1800, category: 'Surgical', popular: false },
    { name: 'Soft Night Guard', price: 4000, category: 'Prosthodontics', popular: false },
    { name: 'Direct Pulp Capping (MTA)', price: 2500, category: 'Endodontics', popular: false },
    { name: 'MTA Filling', price: 2500, category: 'Endodontics', popular: false },
    { name: 'RCT Retreatment', price: 4500, category: 'Endodontics', popular: false },
    { name: 'Pediatric RCT', price: 2500, category: 'Pediatric', popular: false },
    { name: 'Fiber Post & Core', price: 2500, category: 'Endodontics', popular: false },
    { name: 'Resin Core Built Up', price: 1500, category: 'Restorative', popular: false },
    { name: 'Gingivectomy', price: 3000, category: 'Periodontics', popular: false },
    { name: 'Crown Lengthening', price: 2000, category: 'Periodontics', popular: false },
    { name: 'Curettage', price: 500, category: 'Periodontics', popular: false },
    { name: 'Excision & Curettage Surgery', price: 3500, category: 'Surgical', popular: false },
    { name: 'Apicoectomy', price: 4000, category: 'Surgical', popular: false },
    { name: 'Disimpaction', price: 3500, category: 'Surgical', popular: false },
    { name: 'Diaimpaction', price: 2000, category: 'Surgical', popular: false },
    { name: 'Operculectomy', price: 1500, category: 'Surgical', popular: false },
    { name: 'Bone Graft', price: 12000, category: 'Surgical', popular: false },
    { name: 'GIC Cementation', price: 400, category: 'Prosthodontics', popular: false },
    { name: 'PFM Cementation', price: 400, category: 'Prosthodontics', popular: false },
    { name: 'Metal Cementation', price: 400, category: 'Prosthodontics', popular: false },
    { name: 'Temporary Restoration', price: 200, category: 'Restorative', popular: false },
    { name: 'Calcium Hydroxide Layer', price: 300, category: 'Endodontics', popular: false },
    { name: 'IOPA X-Ray', price: 300, category: 'Diagnostic', popular: false },
    { name: 'Consultation', price: 300, category: 'General', popular: false },
    { name: 'Follow Up', price: 0, category: 'General', popular: false },
    { name: 'Solo Membership', price: 3500, category: 'Membership', popular: false },
    { name: 'Family Membership', price: 6200, category: 'Membership', popular: true },
  ];

  const categories = ['All', ...Array.from(new Set(services.map(s => s.category)))];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <SEO
        title="Dental Services - Dr Rana Dental Care"
        description="Comprehensive dental services including RCT, implants, orthodontics, crowns, fillings, and more. View our complete price list and book your appointment today."
        keywords="dental services, RCT, dental implants, orthodontics, dental crown, teeth cleaning, dental surgery, tooth extraction, dental filling"
      />
      <div className="bg-[#FDFFFC] min-h-screen">
        <section className="bg-gradient-to-r from-[#D71212] to-[#B01010] text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">Our Services</h1>
              <p className="text-xl text-white/90">
                Comprehensive dental care with transparent pricing and expert treatment
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 bg-white shadow-[0_4px_0_0_rgba(4,4,3,0.05)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-6 lg:space-y-0">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#040403]/40" size={20} />
                <input
                  type="text"
                  placeholder="Search services..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border-2 border-[#040403]/10 focus:border-[#D71212] outline-none shadow-[4px_4px_0_0_rgba(4,4,3,0.05)] transition-all"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 text-sm font-medium transition-all shadow-[3px_3px_0_0_rgba(4,4,3,0.1)] hover:shadow-[4px_4px_0_0_rgba(4,4,3,0.15)] ${
                      selectedCategory === category
                        ? 'bg-[#D71212] text-white'
                        : 'bg-white text-[#040403] border border-[#040403]/20'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {filteredServices.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-xl text-[#040403]/60">No services found matching your criteria</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredServices.map((service, index) => (
                  <div
                    key={index}
                    className="bg-white p-6 shadow-[4px_4px_0_0_rgba(4,4,3,0.08)] hover:shadow-[6px_6px_0_0_rgba(215,18,18,0.15)] hover:-translate-y-1 transition-all relative group"
                  >
                    {service.popular && (
                      <div className="absolute top-0 right-0 bg-[#D71212] text-white text-xs font-bold px-3 py-1 shadow-[2px_2px_0_0_rgba(4,4,3,0.2)]">
                        POPULAR
                      </div>
                    )}

                    <div className="mb-4">
                      <span className="inline-block bg-[#613F75]/10 text-[#613F75] text-xs font-medium px-3 py-1">
                        {service.category}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#040403] mb-3 leading-tight">
                      {service.name}
                    </h3>

                    <div className="flex items-baseline space-x-2 mb-4">
                      <span className="text-3xl font-bold text-[#D71212]">
                        ₹{service.price.toLocaleString('en-IN')}
                      </span>
                      {service.price > 0 && (
                        <span className="text-sm text-[#040403]/60">onwards</span>
                      )}
                    </div>

                    <Link
                      to="/contact"
                      className="inline-flex items-center text-[#040403] font-medium group-hover:text-[#D71212] transition-colors"
                    >
                      Book Appointment
                      <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="py-16 bg-[#D71212]/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white p-8 lg:p-12 shadow-[8px_8px_0_0_rgba(4,4,3,0.1)]">
              <h2 className="text-3xl font-bold text-[#040403] mb-6">Membership Plans</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="border-2 border-[#D71212]/20 p-6 shadow-[4px_4px_0_0_rgba(215,18,18,0.1)]">
                  <h3 className="text-xl font-bold text-[#040403] mb-2">Solo Membership</h3>
                  <div className="text-3xl font-bold text-[#D71212] mb-4">₹3,500</div>
                  <p className="text-[#040403]/70 mb-4">Perfect for individuals seeking regular dental care</p>
                  <ul className="space-y-2 text-sm text-[#040403]/80">
                    <li>• Annual dental checkups</li>
                    <li>• Priority appointments</li>
                    <li>• 10% discount on treatments</li>
                  </ul>
                </div>

                <div className="border-2 border-[#D71212] p-6 bg-[#D71212]/5 shadow-[4px_4px_0_0_rgba(215,18,18,0.2)] relative">
                  <div className="absolute -top-3 right-6 bg-[#040403] text-white text-xs font-bold px-3 py-1">
                    BEST VALUE
                  </div>
                  <h3 className="text-xl font-bold text-[#040403] mb-2">Family Membership</h3>
                  <div className="text-3xl font-bold text-[#D71212] mb-4">₹6,200</div>
                  <p className="text-[#040403]/70 mb-4">Comprehensive coverage for the entire family</p>
                  <ul className="space-y-2 text-sm text-[#040403]/80">
                    <li>• Covers up to 4 family members</li>
                    <li>• Annual dental checkups for all</li>
                    <li>• 15% discount on treatments</li>
                    <li>• Free dental hygiene kit</li>
                  </ul>
                </div>
              </div>

              <div className="text-center">
                <Link
                  to="/contact"
                  className="inline-block bg-[#D71212] text-white px-8 py-4 font-medium shadow-[6px_6px_0_0_rgba(4,4,3,0.2)] hover:shadow-[3px_3px_0_0_rgba(4,4,3,0.2)] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
                >
                  Get Membership Now
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-[#040403] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Need Help Choosing?</h2>
            <p className="text-xl text-white/80 mb-8">
              Our dental experts are here to guide you. Book a free consultation today!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link
                to="/contact"
                className="bg-[#D71212] text-white px-8 py-4 font-medium shadow-[6px_6px_0_0_rgba(253,255,252,0.2)] hover:shadow-[3px_3px_0_0_rgba(253,255,252,0.2)] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
              >
                Book Free Consultation
              </Link>
              <a
                href="tel:+919876543210"
                className="border-2 border-white text-white px-8 py-4 font-medium shadow-[6px_6px_0_0_rgba(253,255,252,0.1)] hover:shadow-[3px_3px_0_0_rgba(253,255,252,0.1)] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
              >
                Call Us Now
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
