import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { SERVICES } from '../data';

const Services = () => {
  return (
    <div className="pt-20 min-h-screen bg-primary-dark">
      <Helmet>
        <title>Our Services - Darew Ventures Limited</title>
        <meta name="description" content="Explore our comprehensive range of oilfield services including production chemicals, drilling chemicals, and engineering consultancy." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-accent/5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Our <span className="text-gradient-gold">Services</span>
            </h1>
            <p className="text-xl text-silver leading-relaxed">
              Delivering innovative and reliable solutions tailored to the unique challenges of the oil and gas industry.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {SERVICES.map((service, index) => (
              <motion.div 
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}
              >
                <div className="md:w-1/2">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-accent rounded-2xl transform rotate-3 group-hover:rotate-6 transition-transform duration-300 opacity-20"></div>
                    <div className="relative overflow-hidden rounded-2xl shadow-2xl border border-white/10">
                      {/* Service Image */}
                      <div className="w-full h-[220px] md:h-[400px] bg-primary-light flex items-center justify-center overflow-hidden">
                        <img 
                          src={service.image} 
                          alt={service.title} 
                          className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/70 to-transparent"></div>
                      <div className="absolute bottom-6 left-6">
                        <div className="w-16 h-16 bg-accent rounded-xl flex items-center justify-center mb-4 shadow-lg">
                          <service.icon size={32} className="text-primary-dark" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="md:w-1/2">
                  <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                    <span className="w-12 h-1 bg-accent mr-4"></span>
                    {service.title}
                  </h2>
                  <p className="text-silver text-lg leading-relaxed mb-8">
                    {service.description}
                  </p>
                  
                  <div className="glass-card p-8 rounded-xl border-l-4 border-accent">
                    <h3 className="text-xl font-bold text-white mb-4">Key Capabilities</h3>
                    <ul className="space-y-3">
                      {service.details.split(', ').map((detail, idx) => (
                        <li key={idx} className="flex items-start text-silver">
                          <span className="text-accent mr-3 mt-1.5">♦</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
