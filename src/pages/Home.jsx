
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Users, Award, Clock } from 'lucide-react';
import bannerImg from '../assets/hero_bg_2.jpg';
import exerciseImg from '../assets/exercise.jpg';

const Home = () => {
  const services = [
    {
      title: "Pain Management",
      description: "Expert treatment for chronic and acute pain conditions",
      icon: Heart
    },
    {
      title: "Sports Injury Rehab",
      description: "Specialized rehabilitation for athletes and active individuals",
      icon: Award
    },
    {
      title: "Post-Surgery Care",
      description: "Comprehensive recovery support after surgical procedures",
      icon: Users
    },
    {
      title: "Home Visits",
      description: "Convenient physiotherapy services at your doorstep",
      icon: Clock
    }
  ];

  return (
    <>
      <Helmet>
        <title>Cure-n-Care Physiotherapy Clinic | Best Physiotherapy in Jammu</title>
        <meta name="description" content="Leading physiotherapy clinic in Talab Tillo, Jammu. Expert treatment for pain management, sports injuries, post-surgery rehabilitation. Home physiotherapy services available." />
        <meta name="keywords" content="physiotherapy in Jammu, best physiotherapy clinic in Jammu, physiotherapy exercises, home physiotherapy Jammu, pain management Jammu, sports injury rehabilitation" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative min-h-svh flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={bannerImg}
            alt="Cure-n-Care Physiotherapy Clinic Banner - Professional physiotherapy services in Jammu"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-opacity-70 bg-green-700"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-5 leading-tight">
              Welcome to <span className="text-green-400 md:inline block">Cure-n-Care</span>
              <div>Physiotherapy Clinic</div>
            </h1>
            <p className="text-xl md:text-2xl mb-2 max-w-3xl mx-auto opacity-90">
              Your trusted partner for professional physiotherapy services in Jammu. 
              Expert care for pain management, sports injuries, and rehabilitation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary text-lg px-8 py-4">
                Book Appointment
                <ArrowRight className="ml-2 inline" size={20} />
              </Link>
              <Link to="/services" className="btn-primary bg-transparent border-2 border-white text-white hover:bg-white hover:text-green-700 text-lg px-8 py-4">
                Our Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Highlights */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Specialized Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive physiotherapy treatments designed to help you recover, heal, and achieve optimal physical wellness
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-custom hover-lift text-center"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <service.icon className="text-green-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Choose Cure-n-Care?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Award className="text-green-600" size={16} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Expert Physiotherapists</h3>
                    <p className="text-gray-600">Highly qualified and experienced professionals dedicated to your recovery</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Heart className="text-green-600" size={16} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Personalized Treatment</h3>
                    <p className="text-gray-600">Customized therapy plans tailored to your specific needs and goals</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Clock className="text-green-600" size={16} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Convenient Location</h3>
                    <p className="text-gray-600">Easily accessible clinic in Talab Tillo, Jammu with home visit options</p>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img 
                className="rounded-xl shadow-custom w-full h-96 object-cover"
                alt="Professional physiotherapy treatment session at Cure-n-Care clinic"
               src={exerciseImg} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="gradient-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-white"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Recovery Journey?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Book your consultation today and take the first step towards better health and mobility
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="bg-white text-green-700 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:transform hover:scale-105">
                Book Appointment
              </Link>
              <a 
                href="tel:+919906279791" 
                className="border-2 border-white text-white hover:bg-white hover:text-green-700 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
              >
                Call Now: +91 9906279791
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Home;
