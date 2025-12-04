import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { COMPANY_INFO } from '../data';
import Image10 from '../assets/Image-10.jpeg';

const Contact = () => {
  return (
    <div className="pt-20 min-h-screen bg-primary-dark">
      <Helmet>
        <title>Contact Us - Darew Ventures Limited</title>
        <meta name="description" content="Get in touch with Darew Ventures Limited for inquiries, quotes, or support. Located in Warri, Delta State, Nigeria." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50"
          style={{ backgroundImage: `url(${Image10})` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-primary/70 to-primary-dark/80"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Get in <span className="text-gradient-gold">Touch</span>
            </h1>
            <p className="text-xl text-silver leading-relaxed">
              We are here to answer any questions you may have about our services and solutions. Reach out to us and we'll respond as soon as we can.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-white mb-8">Contact Information</h3>
              <div className="space-y-8">
                <div className="flex items-start space-x-6 group">
                  <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary-dark transition-all duration-300">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-2">Visit Us</h4>
                    <p className="text-silver leading-relaxed">{COMPANY_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6 group">
                  <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary-dark transition-all duration-300">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-2">Call Us</h4>
                    {COMPANY_INFO.phones.map(phone => (
                      <a key={phone} href={`tel:${phone}`} className="block text-silver hover:text-accent transition-colors mb-1">
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-start space-x-6 group">
                  <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary-dark transition-all duration-300">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-2">Email Us</h4>
                    {COMPANY_INFO.emails.map(email => (
                      <a key={email} href={`mailto:${email}`} className="block text-silver hover:text-accent transition-colors mb-1">
                        {email}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-start space-x-6 group">
                  <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary-dark transition-all duration-300">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-2">Working Hours</h4>
                    <p className="text-silver">Mon - Fri: 8:00 AM - 5:00 PM</p>
                    <p className="text-silver">Sat - Sun: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="h-80 glass-card rounded-2xl overflow-hidden relative border border-white/10">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3971.086976666666!2d5.75!3d5.55!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzMnMDAuMCJOIDXCsDQ1JzAwLjAiRQ!5e0!3m2!1sen!2sng!4v1600000000000!5m2!1sen!2sng" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }} 
                allowFullScreen={true} 
                loading="lazy"
                title="Office Location"
              ></iframe>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:p-10 rounded-2xl"
          >
            <h3 className="text-2xl font-bold text-white mb-8">Send a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-silver mb-2">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-4 py-3 bg-primary-dark/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent outline-none text-white placeholder-white/20 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-silver mb-2">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full px-4 py-3 bg-primary-dark/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent outline-none text-white placeholder-white/20 transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-silver mb-2">Subject</label>
                <select 
                  id="subject" 
                  className="w-full px-4 py-3 bg-primary-dark/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent outline-none text-white transition-all [&>option]:bg-primary-dark"
                >
                  <option>General Inquiry</option>
                  <option>Request for Quote</option>
                  <option>Partnership</option>
                  <option>Support</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-silver mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows={5}
                  className="w-full px-4 py-3 bg-primary-dark/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent outline-none text-white placeholder-white/20 transition-all resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-accent hover:bg-accent-light text-primary-dark font-bold py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-accent/50 flex items-center justify-center group"
              >
                <span>Send Message</span>
                <Send size={18} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
