import { Link } from 'react-router-dom';
import { Shield, Award, Clock, Users, Sparkles, Heart, Star, ArrowRight, CheckCircle } from 'lucide-react';
import SEO from '../components/SEO';

export default function Home() {
  const features = [
    {
      icon: Award,
      title: 'Expert Professionals',
      description: 'Highly qualified dentists with years of experience',
    },
    {
      icon: Shield,
      title: 'Advanced Technology',
      description: 'State-of-the-art equipment for precise treatment',
    },
    {
      icon: Clock,
      title: 'Flexible Timings',
      description: 'Open 7 days a week for your convenience',
    },
    {
      icon: Heart,
      title: 'Patient Care',
      description: 'Personalized treatment plans for every patient',
    },
  ];

  const services = [
    { name: 'Root Canal Treatment', price: '₹3,500', popular: true },
    { name: 'Dental Implants', price: '₹34,000', popular: true },
    { name: 'Orthodontic Treatment', price: '₹18,000', popular: true },
    { name: 'Teeth Whitening', price: '₹4,000', popular: false },
    { name: 'Ceramic Crown', price: '₹4,000', popular: false },
    { name: 'Scaling & Polishing', price: '₹1,800', popular: false },
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      text: 'Excellent service! Dr. Rana made my root canal treatment completely painless. Highly recommend!',
      rating: 5,
    },
    {
      name: 'Rajesh Kumar',
      text: 'Got my dental implants done here. Professional staff and modern equipment. Very satisfied!',
      rating: 5,
    },
    {
      name: 'Anjali Verma',
      text: 'Best dental clinic in the area. Clean, hygienic, and the team is very caring.',
      rating: 5,
    },
  ];

  return (
    <>
      <SEO />
      <div className="bg-[#FDFFFC]">
        <section className="relative bg-gradient-to-br from-[#FDFFFC] to-[#FDFFFC] overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-20 left-10 w-64 h-64 bg-[#D71212] rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#613F75] rounded-full blur-3xl"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center space-x-2 bg-[#D71212]/10 px-4 py-2 mb-6 shadow-[3px_3px_0_0_rgba(215,18,18,0.2)]">
                  <Sparkles size={18} className="text-[#D71212]" />
                  <span className="text-sm font-medium text-[#D71212]">Premium Dental Care</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#040403] leading-tight mb-6">
                  Your Smile,<br />
                  <span className="text-[#D71212]">Our Priority</span>
                </h1>

                <p className="text-lg text-[#040403]/70 mb-8 leading-relaxed">
                  Experience world-class dental care with modern technology and expert professionals.
                  From routine checkups to complex procedures, we've got your smile covered.
                </p>

                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-8">
                  <Link
                    to="/contact"
                    className="bg-[#D71212] text-[#FDFFFC] px-8 py-4 font-medium text-center shadow-[6px_6px_0_0_rgba(4,4,3,0.2)] hover:shadow-[3px_3px_0_0_rgba(4,4,3,0.2)] hover:translate-x-[3px] hover:translate-y-[3px] transition-all inline-flex items-center justify-center space-x-2"
                  >
                    <span>Book Appointment</span>
                    <ArrowRight size={20} />
                  </Link>
                  <Link
                    to="/services"
                    className="border-2 border-[#040403] text-[#040403] px-8 py-4 font-medium text-center shadow-[6px_6px_0_0_rgba(4,4,3,0.1)] hover:shadow-[3px_3px_0_0_rgba(4,4,3,0.1)] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
                  >
                    View Services
                  </Link>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <div className="text-3xl font-bold text-[#D71212] mb-1">15+</div>
                    <div className="text-sm text-[#040403]/60">Years Experience</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[#D71212] mb-1">10K+</div>
                    <div className="text-sm text-[#040403]/60">Happy Patients</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[#D71212] mb-1">98%</div>
                    <div className="text-sm text-[#040403]/60">Success Rate</div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="relative z-10 bg-white p-8 shadow-[12px_12px_0_0_rgba(215,18,18,0.15)]">
                  <img
                    src="public/happy.jpg"
                    alt="Modern dental clinic"
                    className="w-full h-[500px] object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-full h-full bg-[#613F75]/10 -z-0"></div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#FDFFFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white p-8 shadow-[6px_6px_0_0_rgba(4,4,3,0.08)] hover:shadow-[8px_8px_0_0_rgba(215,18,18,0.15)] hover:-translate-y-1 transition-all"
                >
                  <div className="w-14 h-14 bg-[#D71212]/10 flex items-center justify-center mb-4 shadow-[3px_3px_0_0_rgba(215,18,18,0.2)]">
                    <feature.icon className="text-[#D71212]" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-[#040403] mb-2">{feature.title}</h3>
                  <p className="text-[#040403]/70">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-b from-[#FDFFFC] to-[#F8F8F8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-[#040403] mb-4">Our Popular Services</h2>
              <p className="text-lg text-[#040403]/70 max-w-2xl mx-auto">
                From routine care to complex procedures, we offer comprehensive dental solutions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="bg-white p-6 shadow-[4px_4px_0_0_rgba(4,4,3,0.08)] hover:shadow-[6px_6px_0_0_rgba(215,18,18,0.15)] transition-all relative overflow-hidden group"
                >
                  {service.popular && (
                    <div className="absolute top-4 right-4 bg-[#D71212] text-white text-xs font-bold px-3 py-1 shadow-[2px_2px_0_0_rgba(4,4,3,0.2)]">
                      POPULAR
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-[#040403] mb-2">{service.name}</h3>
                  <div className="text-2xl font-bold text-[#D71212] mb-4">{service.price}</div>
                  <Link
                    to="/services"
                    className="inline-flex items-center text-[#040403] font-medium group-hover:text-[#D71212] transition-colors"
                  >
                    Learn More
                    <ArrowRight size={16} className="ml-2" />
                  </Link>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                to="/services"
                className="inline-block bg-[#040403] text-[#FDFFFC] px-8 py-4 font-medium shadow-[6px_6px_0_0_rgba(215,18,18,0.3)] hover:shadow-[3px_3px_0_0_rgba(215,18,18,0.3)] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
              >
                View All Services
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#D71212]/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#D71212] text-white p-12 lg:p-16 shadow-[12px_12px_0_0_rgba(4,4,3,0.2)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
              <div className="relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <h2 className="text-3xl lg:text-4xl font-bold mb-4">Why Choose Dr Rana Dental Care?</h2>
                    <p className="text-white/90 mb-8 text-lg">
                      We combine expertise, technology, and compassionate care to deliver exceptional dental services
                    </p>
                    <div className="space-y-4">
                      {[
                        'Advanced Sterilization Protocols',
                        'Pain-Free Treatment Options',
                        'Flexible Payment Plans',
                        'Emergency Dental Care Available',
                        'Family-Friendly Environment',
                        'Latest Digital Imaging Technology',
                      ].map((item, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <CheckCircle size={24} className="text-white flex-shrink-0" />
                          <span className="text-white/95">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-white p-8 shadow-[8px_8px_0_0_rgba(4,4,3,0.3)]">
                    <img
                      src="public/teeth.jpg "
                      alt="Dental equipment"
                      className="w-full h-64 object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#FDFFFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-[#040403] mb-4">What Our Patients Say</h2>
              <p className="text-lg text-[#040403]/70">
                Real experiences from our satisfied patients
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-white p-8 shadow-[6px_6px_0_0_rgba(4,4,3,0.08)] hover:shadow-[8px_8px_0_0_rgba(215,18,18,0.15)] transition-all"
                >
                  <div className="flex space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={20} className="fill-[#D71212] text-[#D71212]" />
                    ))}
                  </div>
                  <p className="text-[#040403]/80 mb-6 leading-relaxed">"{testimonial.text}"</p>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-[#D71212]/10 rounded-full flex items-center justify-center">
                      <Users size={24} className="text-[#D71212]" />
                    </div>
                    <div>
                      <div className="font-bold text-[#040403]">{testimonial.name}</div>
                      <div className="text-sm text-[#040403]/60">Verified Patient</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#040403] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Transform Your Smile?</h2>
            <p className="text-xl text-white/80 mb-8">
              Book your appointment today and take the first step towards a healthier, brighter smile
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link
                to="/contact"
                className="bg-[#D71212] text-white px-10 py-4 text-lg font-medium shadow-[6px_6px_0_0_rgba(253,255,252,0.2)] hover:shadow-[3px_3px_0_0_rgba(253,255,252,0.2)] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
              >
                Book Appointment
              </Link>
              <a
                href="tel:+919876543210"
                className="border-2 border-white text-white px-10 py-4 text-lg font-medium shadow-[6px_6px_0_0_rgba(253,255,252,0.1)] hover:shadow-[3px_3px_0_0_rgba(253,255,252,0.1)] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
              >
                Call Now
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
