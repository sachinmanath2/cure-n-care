
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Heart, Activity, Users, Home, Zap, Shield, Target, Clock } from 'lucide-react';
import painImg from '../assets/pain.jpg';

const Services = () => {
  const services = [
    {
      title: "Pain Management",
      description: "Comprehensive treatment for chronic and acute pain conditions including back pain, neck pain, joint pain, and muscle pain. Our evidence-based approaches help reduce pain and improve quality of life.",
      icon: Heart,
      features: ["Chronic pain relief", "Acute injury treatment", "Joint pain management", "Muscle pain therapy"]
    },
    {
      title: "Sports Injury Rehabilitation",
      description: "Specialized treatment for athletes and active individuals recovering from sports-related injuries. We focus on safe return to sport and injury prevention strategies.",
      icon: Activity,
      features: ["Athletic injury recovery", "Performance enhancement", "Injury prevention", "Sport-specific training"]
    },
    {
      title: "Post-Surgery Physiotherapy",
      description: "Expert rehabilitation following surgical procedures to restore function, mobility, and strength. Our post-operative care ensures optimal recovery outcomes.",
      icon: Users,
      features: ["Post-operative care", "Mobility restoration", "Strength rebuilding", "Scar tissue management"]
    },
    {
      title: "Home Visit Services",
      description: "Convenient physiotherapy treatments in the comfort of your home. Perfect for patients with mobility limitations or those who prefer personalized care at home.",
      icon: Home,
      features: ["In-home treatment", "Personalized care", "Mobility assistance", "Family education"]
    },
    {
      title: "Neurological Rehabilitation",
      description: "Specialized therapy for patients with neurological conditions such as stroke, spinal cord injuries, and other neurological disorders to improve function and independence.",
      icon: Zap,
      features: ["Stroke rehabilitation", "Balance training", "Coordination improvement", "Functional recovery"]
    },
    {
      title: "Orthopedic Physiotherapy",
      description: "Treatment for musculoskeletal conditions affecting bones, joints, ligaments, and muscles. We help restore normal movement and function.",
      icon: Shield,
      features: ["Joint mobilization", "Muscle strengthening", "Range of motion", "Postural correction"]
    },
    {
      title: "Geriatric Physiotherapy",
      description: "Specialized care for elderly patients focusing on maintaining independence, preventing falls, and managing age-related conditions.",
      icon: Target,
      features: ["Fall prevention", "Balance improvement", "Mobility maintenance", "Age-related care"]
    },
    {
      title: "Pediatric Physiotherapy",
      description: "Gentle and effective treatment for children with developmental delays, injuries, or conditions affecting their physical development and motor skills.",
      icon: Clock,
      features: ["Developmental delays", "Motor skill development", "Injury recovery", "Growth support"]
    }
  ];

  const treatmentApproaches = [
    "Manual Therapy Techniques",
    "Exercise Prescription",
    "Electrotherapy",
    "Heat and Cold Therapy",
    "Ultrasound Therapy",
    "TENS (Transcutaneous Electrical Nerve Stimulation)",
    "Dry Needling",
    "Postural Education"
  ];

  return (
    <>
      <Helmet>
        <title>Physiotherapy Services | Cure-n-Care Clinic Jammu</title>
        <meta name="description" content="Comprehensive physiotherapy services in Jammu including pain management, sports injury rehabilitation, post-surgery care, home visits, and specialized treatments." />
        <meta name="keywords" content="physiotherapy services Jammu, pain management, sports injury rehab, post surgery physiotherapy, home physiotherapy, neurological rehabilitation, orthopedic physiotherapy" />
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
              Comprehensive physiotherapy treatments designed to restore function, reduce pain, and improve your quality of life
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Specialized Treatment Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our expert physiotherapists provide personalized care across a wide range of conditions and specialties
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl p-8 shadow-custom hover-lift"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <service.icon className="text-green-600" size={32} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                    <div className="grid grid-cols-2 gap-2">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                          <span className="text-sm text-gray-600">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Approaches */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Treatment Approaches
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We utilize a comprehensive range of evidence-based treatment techniques and modalities 
                to ensure the most effective care for our patients. Our approach combines traditional 
                physiotherapy methods with modern therapeutic technologies.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {treatmentApproaches.map((approach, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                    <span className="text-gray-700 font-medium">{approach}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <img 
                className="rounded-xl shadow-custom w-full h-96 object-cover"
                alt="Modern physiotherapy equipment and treatment techniques"
               src={painImg} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Conditions We Treat */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Conditions We Treat
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our experienced physiotherapists treat a wide range of conditions affecting mobility, function, and quality of life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl p-6 shadow-custom"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Musculoskeletal Conditions</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Back and neck pain</li>
                <li>• Joint pain and stiffness</li>
                <li>• Muscle strains and sprains</li>
                <li>• Arthritis management</li>
                <li>• Postural problems</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white rounded-xl p-6 shadow-custom"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Sports Injuries</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Ligament injuries</li>
                <li>• Tendon problems</li>
                <li>• Fracture rehabilitation</li>
                <li>• Overuse injuries</li>
                <li>• Return to sport programs</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-6 shadow-custom"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Neurological Conditions</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Stroke recovery</li>
                <li>• Balance disorders</li>
                <li>• Coordination problems</li>
                <li>• Movement disorders</li>
                <li>• Functional improvement</li>
              </ul>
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
              Ready to Begin Your Treatment?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Contact us today to schedule your consultation and start your journey to better health
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:+919906279791" 
                className="bg-white text-green-700 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:transform hover:scale-105"
              >
                Call: +91 9906279791
              </a>
              <a 
                href="https://wa.me/919906279791?text=Hello,%20I%20would%20like%20to%20book%20a%20physiotherapy%20session." 
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-white text-white hover:bg-white hover:text-green-700 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Services;
