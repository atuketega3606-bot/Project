import { Link } from 'react-router-dom';
import { Phone, Mail, Facebook, Linkedin, Twitter } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data';
import Logo from '../assets/logo.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-dark text-silver pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Company Info */}
        <div>
          <div className="flex items-center space-x-2 mb-6">
            <img src={Logo} alt="Darew Ventures Ltd" className="h-10 w-auto" />
            <span className="text-xl font-bold text-white">Darew Ventures Ltd</span>
          </div>
          <p className="text-silver/80 mb-6 leading-relaxed">
            {COMPANY_INFO.description}
          </p>
          <div className="space-y-4">
            {COMPANY_INFO.phones.map((phone, index) => (
              <a key={index} href={`tel:${phone}`} className="flex items-center text-silver hover:text-accent transition-colors group">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center mr-3 group-hover:bg-accent/20 transition-colors">
                  <Phone size={16} />
                </div>
                {phone}
              </a>
            ))}
            {COMPANY_INFO.emails.map((email, index) => (
              <a key={index} href={`mailto:${email}`} className="flex items-center text-silver hover:text-accent transition-colors group">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center mr-3 group-hover:bg-accent/20 transition-colors">
                  <Mail size={16} />
                </div>
                {email}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold text-white mb-6">Quick Links</h3>
          <ul className="space-y-3">
            {['Home', 'About Us', 'Services', 'Clients', 'Contact'].map((item) => (
              <li key={item}>
                <Link 
                  to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`} 
                  className="text-silver hover:text-white transition-colors flex items-center group"
                >
                  <span className="w-1.5 h-1.5 bg-accent rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-xl font-bold text-white mb-6">Our Services</h3>
          <ul className="space-y-3">
            {SERVICES.slice(0, 5).map((service) => (
              <li key={service.id}>
                <Link to={`/services#${service.id}`} className="text-silver hover:text-white transition-colors capitalize block truncate">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Social Media & Copyright */}
      <div className="container mx-auto px-4 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center">
        <div className="flex space-x-6 mb-4 md:mb-0">
          {[Facebook, Linkedin, Twitter].map((Icon, index) => (
            <a key={index} href="#" className="text-silver hover:text-accent transition-colors transform hover:scale-110">
              <Icon size={20} />
            </a>
          ))}
        </div>
        <p className="text-silver/60 text-sm text-center md:text-right">
          &copy; {currentYear} Darew Ventures Limited. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
