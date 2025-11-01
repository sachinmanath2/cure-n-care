
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Users, Award, Heart, Clock, MapPin, Target } from 'lucide-react';

const About = () => {
  const stats = [
    { number: "500+", label: "Patients Treated", icon: Users },
    { number: "20+", label: "Years Experience", icon: Award },
    { number: "24/7", label: "Support Available", icon: Clock },
    { number: "100%", label: "Dedicated Care", icon: Heart }
  ];

  const values = [
    {
      title: "Patient-Centered Care",
      description: "We prioritize your comfort, needs, and recovery goals in every treatment plan",
      icon: Heart
    },
    {
      title: "Evidence-Based Treatment",
      description: "Our therapies are based on the latest research and proven clinical practices",
      icon: Award
    },
    {
      title: "Holistic Approach",
      description: "We treat the whole person, not just the symptoms, for comprehensive healing",
      icon: Target
    }
  ];

  return (
    <>
      <Helmet>
        <title>About Us | Cure-n-Care Physiotherapy Clinic Jammu</title>
        <meta name="description" content="Learn about Cure-n-Care Physiotherapy Clinic in Jammu. Our experienced team provides personalized physiotherapy treatments with a patient-centered approach." />
        <meta name="keywords" content="about physiotherapy clinic Jammu, experienced physiotherapists, patient care, rehabilitation center Jammu" />
      </Helmet>

      {/* Hero Section */}
      <section className="pt-24 pb-12 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Cure-n-Care</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
              Dedicated to providing exceptional physiotherapy care in Jammu with compassion, expertise, and personalized attention
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Cure-n-Care Physiotherapy Clinic was founded with a simple yet powerful mission: to provide world-class physiotherapy services to the people of Jammu and surrounding areas. Located in the heart of Talab Tillo, our clinic has become a trusted destination for those seeking professional rehabilitation and wellness services.
                </p>
                <p>
                  Led by <b>Dr. Sachdeva Sachdeva(PT), B.P.T, MIAP,</b> a highly qualified physiotherapist with more than <b>10 years of experience</b>, 
                  we take pride in delivering expert and compassionate care. Dr. Sachdeva has helped countless patients recover 
                  from pain, injuries, and mobility challenges through personalized treatment plans and evidence-based 
                  physiotherapy practices.
                </p>
                <p>
                  From sports injury rehabilitation to chronic pain management, post-surgical recovery to 
                  preventive care, we are committed to helping our patients achieve optimal physical health 
                  and improved quality of life.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <img 
                className="rounded-xl shadow-custom w-full h-96 object-cover"
                alt="Cure-n-Care physiotherapy clinic interior with modern equipment"
               src="https://images.unsplash.com/photo-1629909613638-0e4a1fad8f81" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Impact</h2>
            <p className="text-xl text-gray-600">Numbers that reflect our commitment to excellence</p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="text-green-600" size={32} />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide our practice and define our commitment to patient care
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl p-8 shadow-custom hover-lift text-center"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="text-green-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <img 
                className="rounded-xl shadow-custom w-full h-96 object-cover"
                alt="Physiotherapist providing personalized treatment to patient"
               src="https://images.unsplash.com/photo-1675270714610-11a5cadcc7b3" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Treatment Approach</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  At Cure-n-Care, we believe in a comprehensive approach to physiotherapy that addresses 
                  not just the symptoms, but the root cause of your condition. Our treatment philosophy 
                  is built on three fundamental pillars:
                </p>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p><strong>Assessment & Diagnosis:</strong> Thorough evaluation to understand your condition and create an accurate treatment plan</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p><strong>Personalized Treatment:</strong> Customized therapy sessions designed specifically for your needs and goals</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p><strong>Education & Prevention:</strong> Empowering you with knowledge and exercises to prevent future injuries</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Visit Our Clinic</h2>
            <p className="text-xl text-gray-600">Conveniently located in Talab Tillo, Jammu</p>
          </motion.div>

          <div className="bg-white rounded-xl shadow-custom p-8 text-center">
            <div className="flex items-center justify-center mb-6">
              <MapPin className="text-green-600 mr-3" size={32} />
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Cure-n-Care Physiotherapy Clinic</h3>
                <p className="text-gray-600">Talab Tillo, Jammu</p>
              </div>
            </div>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Our clinic is easily accessible and equipped with modern facilities to provide you with 
              the best possible care. We also offer home visit services for your convenience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:+919906279791" 
                className="btn-primary"
              >
                Call: +91 9906279791
              </a>
              <a 
                href="https://maps.app.goo.gl/VEVVCV85roHptYex9" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-primary bg-gray-600 hover:bg-gray-700"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
