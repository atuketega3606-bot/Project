
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { SERVICES, COMPANY_INFO } from '../data';
import ServiceCard from '../components/ServiceCard';
import Image6 from '../assets/Image-6.jpeg';
import Image7 from '../assets/Image-7.jpeg';

const Home = () => {
  return (
    <div className="overflow-hidden">
      <Helmet>
        <title>Home | Darew Ventures Limited - Oil & Gas Services</title>
        <meta name="description" content="Darew Ventures Limited provides top-tier chemical supplies, engineering consultancy, and environmental services to the Nigerian Oil & Gas industry." />
      </Helmet>
  {/* Hero Section */}
  <section className="relative h-[80vh] md:h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
          style={{ 
            backgroundImage: `url(${Image6})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/70 via-primary/50 to-primary-dark/70" />
        </div>

        {/* Animated Particles/Glow */}
        <div className="absolute inset-0 z-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-accent font-bold tracking-widest uppercase mb-4 text-sm md:text-base">
              Excellence in Oil & Gas Services
            </h2>
            <h1 className="text-3xl sm:text-4xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
              Powering the Future of <br />
              <span className="text-gradient-gold">Energy Production</span>
            </h1>
            <p className="text-base sm:text-lg md:text-2xl text-silver mb-10 max-w-3xl mx-auto font-light">
              Delivering world-class chemical solutions and engineering services to the Nigerian Oil & Gas industry since 1995.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4 md:space-x-6">
              <Link 
                to="/services" 
                className="bg-accent hover:bg-accent-light text-primary-dark font-bold py-3 px-6 sm:px-8 md:px-10 rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] transform hover:-translate-y-1 text-base sm:text-lg"
              >
                Explore Solutions
              </Link>
              <Link 
                to="/contact" 
                className="bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white px-6 sm:px-8 py-3 rounded-full font-bold text-base sm:text-lg transition-all duration-300 text-center"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Brief */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <img 
                src={Image7} 
                alt="Industrial Workers" 
                className="rounded-lg shadow-2xl"
              />
            </div>
            <div className="md:w-1/2">
              <h4 className="text-primary font-bold uppercase tracking-wider mb-2">Who We Are</h4>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                25+ Years of Indigenous Excellence
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {COMPANY_INFO.description} Since our incorporation in {COMPANY_INFO.incorporated}, we have grown into a multi-discipline contracting firm, serving major players in the Nigerian Oil and Gas sector.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Wholly Indigenous Company",
                  "ISO Certified Standards",
                  "Experienced Technical Team",
                  "Commitment to Safety (HSE)"
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <CheckCircle className="text-accent mr-3" size={20} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link 
                to="/about" 
                className="text-primary font-bold hover:text-primary-dark inline-flex items-center"
              >
                Read More About Us <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 md:py-24 bg-primary relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-accent font-bold tracking-widest uppercase mb-2">Our Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white">Comprehensive Solutions</h3>
            <div className="w-24 h-1 bg-accent mx-auto mt-4 rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.slice(0, 6).map((service) => (
              <ServiceCard 
                key={service.id}
                id={service.id}
                title={service.title}
                icon={service.icon}
                description={service.description}
              />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link 
              to="/services" 
              className="inline-block border border-white/20 hover:border-accent text-white hover:text-accent font-semibold py-3 px-8 rounded-full transition-all duration-300"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
  <section className="py-12 md:py-20 bg-primary-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Years of Excellence", value: "28+" },
              { label: "Expert Engineers", value: "50+" },
              { label: "Satisfied Clients", value: "100+" },
              { label: "Safety Record", value: "100%" },
            ].map((stat, index) => (
              <div key={index} className="p-4">
                <div className="text-4xl md:text-5xl font-bold text-gradient-gold mb-2">{stat.value}</div>
                <div className="text-silver text-sm uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
  <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-accent/10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to Elevate Your Operations?</h2>
          <p className="text-xl text-silver mb-10 max-w-2xl mx-auto">
            Partner with Darew Ventures for reliable, high-quality chemical solutions and engineering expertise.
          </p>
          <Link 
            to="/contact" 
            className="bg-white text-primary-dark hover:bg-silver font-bold py-4 px-10 rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 inline-block"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
