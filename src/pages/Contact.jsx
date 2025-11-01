
import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import ReCAPTCHA from 'react-google-recaptcha';

import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import AddressMap from '@/components/AddressMap';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [captchaValue, setCaptchaValue] = useState(null);
  const recaptchaRef = useRef(null);

  // Initialize EmailJS
  React.useEffect(() => {
    emailjs.init("PsgtVgXhmB-YAnmHl"); // Replace with actual key
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const onCaptchaChange = (value) => {
    setCaptchaValue(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    console.log(captchaValue);
    if (!captchaValue) {
      alert("Please complete the reCAPTCHA verification.");
      setIsSubmitting(false);
      return;
    }


    try {
      // Simulate form submission
      // await new Promise(resolve => setTimeout(resolve, 1000));
      const result = await emailjs.send(
        'service_df7f9xp',    // Replace with your service ID
        'template_cu9h7cf',   // Replace with your template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          subject: formData.subject || 'Contact Form Submission',
          message: formData.message,
          to_email: 'info@physiocurencare.com',
          'g-recaptcha-response': captchaValue,
        }
      );

      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for contacting us. We'll get back to you soon.",
      });

      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again or call us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Location",
      details: "403, Colonel's Colony, Talab Tillo Rd, Bohri, Jammu (J&K)",
      action: "Get Directions",
      link: "https://maps.app.goo.gl/VEVVCV85roHptYex9"
    },
    {
      icon: Phone,
      title: "Phone",
      details: "+91 9906279791",
      action: "Call Now",
      link: "tel:+919906279791"
    },
    {
      icon: Mail,
      title: "Email",
      details: "info@physiocurencare.com",
      action: "Send Email",
      link: "mailto:info@physiocurencare.com"
    },
    {
      icon: Clock,
      title: "Hours",
      details: "Mon-Sat: 9AM-7PM",
      action: "Book Appointment",
      link: "tel:+919906279791"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Contact Us | Cure-n-Care Physiotherapy Clinic Jammu</title>
        <meta name="description" content="Contact Cure-n-Care Physiotherapy Clinic in Talab Tillo, Jammu. Book appointments, get directions, or send us a message. Call +91 9906279791." />
        <meta name="keywords" content="contact physiotherapy clinic Jammu, book appointment, Talab Tillo physiotherapy, physiotherapy consultation Jammu" />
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
              Get in touch with our team to schedule your appointment or ask any questions about our services
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-custom hover-lift text-center"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <info.icon className="text-green-600" size={32} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{info.title}</h3>
                <p className="text-gray-600 mb-4">{info.details}</p>
                <a
                  href={info.link}
                  target={info.link.startsWith('http') ? '_blank' : '_self'}
                  rel={info.link.startsWith('http') ? 'noopener noreferrer' : ''}
                  className="text-green-600 hover:text-green-700 font-medium text-sm transition-colors"
                >
                  {info.action}
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl p-8 shadow-custom"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your full name"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 XXXXXXXXXX"
                      className="mt-1"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="What is this regarding?"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Please describe your condition or inquiry..."
                    rows={5}
                    className="mt-1"
                  />
                </div>
                {/* reCAPTCHA */}
                <div className="flex justify-center">
                  <ReCAPTCHA
                    ref={recaptchaRef}
                    sitekey="6LeK5MwrAAAAAPNW-Bbf5gJyiu77Ond24uZnIjqR" // Replace with your site key
                    onChange={onCaptchaChange}
                    theme="light"
                  />
                </div>
              <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 text-lg"
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      Send Message
                      <Send className="ml-2" size={20} />
                    </>
                  )}
                </Button>
              </form>
            </motion.div>

            {/* Map and Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              {/* Google Map */}
              {/* <div className="bg-white rounded-xl shadow-custom">
                {/* <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3356.041026718764!2d74.81657797503317!3d32.73810127367987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391e85d4f19af14b%3A0xf22ceeb944035616!2sPhysiotherapy%20-%20Cure%20and%20Care!5e0!3m2!1sen!2sae!4v1758108274715!5m2!1sen!2sae" 
                width="600" height="450" style={{ border: 0 }}
                allowfullscreen="" loading="lazy" referrerpolicy="no-referrer">
                </iframe> */}
                {/* <AddressMap/> */}
              {/* </div> */}

              {/* Additional Information */}
              <div className="bg-white rounded-xl p-8 shadow-custom">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Why Choose Us?</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-600">Expert physiotherapists with years of experience</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-600">Personalized treatment plans for every patient</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-600">Modern equipment and proven techniques</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-600">Convenient location with home visit options</p>
                  </div>
                </div>
              </div>

              {/* Emergency Contact */}
              <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                <h3 className="text-lg font-semibold text-green-800 mb-3">Need Immediate Assistance?</h3>
                <p className="text-green-700 mb-4">For urgent consultations or emergency appointments, call us directly:</p>
                <a
                  href="tel:+919906279791"
                  className="inline-flex items-center bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                >
                  <Phone className="mr-2" size={20} />
                  +91 9906279791
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">Quick answers to common questions</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl p-6 shadow-custom"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Do I need a referral?</h3>
              <p className="text-gray-600">No referral is required. You can book an appointment directly with us for most conditions.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white rounded-xl p-6 shadow-custom"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-3">What should I bring to my first appointment?</h3>
              <p className="text-gray-600">Bring any relevant medical reports, X-rays, MRI scans, and wear comfortable clothing.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-6 shadow-custom"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Do you provide home visits?</h3>
              <p className="text-gray-600">Yes, we offer home physiotherapy services for patients who cannot visit our clinic.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-xl p-6 shadow-custom"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-3">How long is each session?</h3>
              <p className="text-gray-600">Typical sessions last 45-60 minutes, depending on your condition and treatment plan.</p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
