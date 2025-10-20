import { Award, GraduationCap, Heart, Users, CheckCircle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function About() {
  const achievements = [
    { number: '15+', label: 'Years Experience' },
    { number: '10,000+', label: 'Happy Patients' },
    { number: '25+', label: 'Treatments Offered' },
    { number: '98%', label: 'Success Rate' },
  ];

  const qualifications = [
    'Bachelor of Dental Surgery (BDS)',
    'Master of Dental Surgery (MDS)',
    'Advanced Implantology Certification',
    'Certified Orthodontist',
    'Member - Indian Dental Association',
  ];

  const expertise = [
    'Root Canal Treatment',
    'Dental Implants',
    'Cosmetic Dentistry',
    'Orthodontic Treatment',
    'Oral Surgery',
    'Pediatric Dentistry',
  ];

  const values = [
    {
      icon: Heart,
      title: 'Patient-Centered Care',
      description: 'Your comfort and wellbeing are our top priorities in every treatment',
    },
    {
      icon: Award,
      title: 'Excellence in Service',
      description: 'We maintain the highest standards of dental care and professionalism',
    },
    {
      icon: Users,
      title: 'Personalized Treatment',
      description: 'Every patient receives a customized treatment plan tailored to their needs',
    },
    {
      icon: Clock,
      title: 'Modern Technology',
      description: 'We use the latest dental equipment and techniques for optimal results',
    },
  ];

  return (
    <>
      <SEO
        title="About Dr Rana - Expert Dentist | Dr Rana Dental Care"
        description="Meet Dr. Rana, an experienced dentist with 15+ years of expertise in advanced dental care. Learn about our mission, values, and commitment to your smile."
        keywords="Dr Rana, dentist, dental expert, dental care, experienced dentist, dental clinic, about us"
      />
      <div className="bg-[#FDFFFC]">
        <section className="bg-gradient-to-r from-[#D71212] to-[#B01010] text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">About Dr Rana Dental Care</h1>
              <p className="text-xl text-white/90">
                Committed to excellence in dental care with a patient-first approach
              </p>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="relative z-10 bg-white p-8 shadow-[12px_12px_0_0_rgba(215,18,18,0.15)]">
                  <img
                    src="public/this.jpg"
                    alt="Dr Rana"
                    className="w-full h-[600px] object-cover"
                  />
                </div>
                <div className="absolute -bottom-8 -right-8 w-full h-full bg-[#613F75]/10 -z-0"></div>
              </div>

              <div>
                <div className="inline-block bg-[#D71212]/10 text-[#D71212] px-4 py-2 font-medium mb-6 shadow-[3px_3px_0_0_rgba(215,18,18,0.2)]">
                  Meet Your Dentist
                </div>

                <h2 className="text-4xl font-bold text-[#040403] mb-6">Dr. Rana</h2>

                <p className="text-lg text-[#040403]/80 leading-relaxed mb-6">
                  With over 15 years of experience in comprehensive dental care, Dr. Rana has built a
                  reputation for excellence in providing personalized, patient-centered treatment. Known
                  for a gentle approach and commitment to staying current with the latest dental
                  technologies and techniques.
                </p>

                <p className="text-lg text-[#040403]/80 leading-relaxed mb-8">
                  Dr. Rana believes in educating patients about their oral health and involving them in
                  treatment decisions. This collaborative approach, combined with advanced skills and
                  compassionate care, has helped thousands of patients achieve healthy, beautiful smiles.
                </p>

                <div className="bg-[#D71212]/5 p-6 mb-8 border-l-4 border-[#D71212]">
                  <p className="text-[#040403] italic text-lg">
                    "My mission is to provide exceptional dental care that improves not just smiles, but
                    the overall quality of life for my patients."
                  </p>
                  <p className="text-[#D71212] font-bold mt-2">- Dr. Rana</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-[#040403] mb-3 flex items-center">
                      <GraduationCap className="mr-2 text-[#D71212]" size={24} />
                      Qualifications & Certifications
                    </h3>
                    <ul className="space-y-2">
                      {qualifications.map((qual, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle className="text-[#D71212] mr-2 mt-1 flex-shrink-0" size={18} />
                          <span className="text-[#040403]/80">{qual}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-[#040403] mb-3 flex items-center">
                      <Award className="mr-2 text-[#D71212]" size={24} />
                      Areas of Expertise
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {expertise.map((area, index) => (
                        <span
                          key={index}
                          className="bg-white border border-[#D71212]/20 text-[#040403] px-4 py-2 text-sm font-medium shadow-[3px_3px_0_0_rgba(4,4,3,0.08)]"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-b from-[#FDFFFC] to-[#F8F8F8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="text-center bg-white p-8 shadow-[6px_6px_0_0_rgba(4,4,3,0.08)] hover:shadow-[8px_8px_0_0_rgba(215,18,18,0.15)] transition-all"
                >
                  <div className="text-4xl font-bold text-[#D71212] mb-2">{achievement.number}</div>
                  <div className="text-sm font-medium text-[#040403]/70">{achievement.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#FDFFFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-[#040403] mb-4">Our Core Values</h2>
              <p className="text-lg text-[#040403]/70 max-w-2xl mx-auto">
                The principles that guide everything we do at Dr Rana Dental Care
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-white p-8 shadow-[6px_6px_0_0_rgba(4,4,3,0.08)] hover:shadow-[8px_8px_0_0_rgba(215,18,18,0.15)] hover:-translate-y-1 transition-all"
                >
                  <div className="w-14 h-14 bg-[#D71212]/10 flex items-center justify-center mb-4 shadow-[3px_3px_0_0_rgba(215,18,18,0.2)]">
                    <value.icon className="text-[#D71212]" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-[#040403] mb-3">{value.title}</h3>
                  <p className="text-[#040403]/70 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#D71212]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="text-white">
                <h2 className="text-4xl font-bold mb-6">Why Patients Choose Us</h2>
                <div className="space-y-6">
                  {[
                    {
                      title: 'Experienced Team',
                      desc: 'Led by Dr. Rana with 15+ years of expertise and supported by skilled professionals',
                    },
                    {
                      title: 'Advanced Technology',
                      desc: 'Latest dental equipment and techniques for accurate diagnosis and treatment',
                    },
                    {
                      title: 'Comprehensive Care',
                      desc: 'Full range of dental services from preventive care to complex procedures',
                    },
                    {
                      title: 'Patient Comfort',
                      desc: 'Warm, welcoming environment with sedation options for anxiety-free visits',
                    },
                    {
                      title: 'Transparent Pricing',
                      desc: 'Clear cost breakdown and flexible payment plans for all treatments',
                    },
                    {
                      title: 'Convenient Hours',
                      desc: 'Extended hours and weekend appointments to fit your schedule',
                    },
                  ].map((item, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <CheckCircle size={24} className="text-white flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                        <p className="text-white/90">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-8 shadow-[12px_12px_0_0_rgba(4,4,3,0.3)]">
                <img
                  src="public/hhh.jpg"
                  alt="Modern dental clinic interior"
                  className="w-full h-[500px] object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#040403] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Experience the Difference?</h2>
            <p className="text-xl text-white/80 mb-8">
              Join thousands of satisfied patients who trust Dr. Rana for their dental care
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link
                to="/contact"
                className="bg-[#D71212] text-white px-10 py-4 text-lg font-medium shadow-[6px_6px_0_0_rgba(253,255,252,0.2)] hover:shadow-[3px_3px_0_0_rgba(253,255,252,0.2)] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
              >
                Schedule Appointment
              </Link>
              <Link
                to="/services"
                className="border-2 border-white text-white px-10 py-4 text-lg font-medium shadow-[6px_6px_0_0_rgba(253,255,252,0.1)] hover:shadow-[3px_3px_0_0_rgba(253,255,252,0.1)] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
              >
                View Services
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
