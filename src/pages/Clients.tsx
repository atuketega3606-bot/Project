import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Building2 } from 'lucide-react';
import Image9 from '../assets/Image-9.jpeg';

const Clients = () => {
  const clients = [
    "Shell Petroleum Development Company",
    "Total Energies",
    "Chevron Nigeria Limited",
    "ExxonMobil",
    "Nigerian Agip Oil Company",
    "Seplat Energy",
    "NPDC",
    "Heritage Energy",
    "Oando PLC",
    "First E&P"
  ];

  return (
    <div className="pt-20 min-h-screen bg-primary-dark">
      <Helmet>
        <title>Our Clients - Darew Ventures Limited</title>
        <meta name="description" content="We are proud to work with leading companies in the Nigerian Oil & Gas industry." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50"
          style={{ backgroundImage: `url(${Image9})` }}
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
              Valued <span className="text-gradient-gold">Partners</span>
            </h1>
            <p className="text-xl text-silver leading-relaxed">
              We are proud to have established long-standing relationships with some of the most prominent names in the industry.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Clients Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clients.map((client, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="glass-card p-8 rounded-xl flex items-center group"
              >
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mr-6 group-hover:bg-accent/20 transition-colors">
                  <Building2 className="text-accent" size={24} />
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors">{client}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Clients;
