import { Link } from 'react-router-dom';
import { type LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface ServiceCardProps {
  id: string;
  title: string;
  icon: LucideIcon;
  description: string;
}

const ServiceCard = ({ id, title, icon: Icon, description }: ServiceCardProps) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="glass-card p-6 sm:p-8 rounded-2xl group relative overflow-hidden"
    >
      {/* Decorative large icon hidden on small screens to avoid overflow */}
      <div className="hidden md:block absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
        <Icon size={120} className="text-white transform rotate-12" />
      </div>
      
      <div className="relative z-10">
        <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-accent to-accent-dark rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-accent/50 transition-all duration-300">
          <Icon size={24} className="text-white sm:text-white" />
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors duration-300">
          {title}
        </h3>
        
        <p className="text-silver text-sm sm:text-base mb-6 line-clamp-3 leading-relaxed">
          {description}
        </p>
        
        <Link 
          to={`/services#${id}`} 
          className="inline-flex items-center text-accent font-semibold hover:text-white transition-colors group/link"
        >
          Learn More 
          <span className="ml-2 transform group-hover/link:translate-x-1 transition-transform">→</span>
        </Link>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
