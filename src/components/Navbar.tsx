
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, Mail } from 'lucide-react';
import { SERVICES, COMPANY_INFO } from '../data';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services', isDropdown: true },
    { name: 'Clients', path: '/clients' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'glass py-2' : 'bg-transparent py-4'
      }`}
    >
      {/* Top Bar - Hidden on mobile, visible on desktop */}
      <div className={`hidden md:block container mx-auto px-4 mb-2 transition-opacity duration-300 ${scrolled ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}`}>
        <div className="flex justify-end items-center space-x-6 text-sm text-silver">
          <div className="flex items-center space-x-2">
            <Mail size={14} className="text-accent" />
            <a href={`mailto:${COMPANY_INFO.emails[0]}`} className="hover:text-white transition-colors">
              {COMPANY_INFO.emails[0]}
            </a>
          </div>
          <div className="flex items-center space-x-2">
            <Phone size={14} className="text-accent" />
            <a href={`tel:${COMPANY_INFO.phones[0]}`} className="hover:text-white transition-colors">
              {COMPANY_INFO.phones[0]}
            </a>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-accent to-accent-dark rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-accent/50 transition-all duration-300">
              <span className="text-white font-bold text-lg sm:text-xl">D</span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-bold text-white tracking-tight leading-none">DAREW</span>
              <span className="hidden sm:block text-xs text-silver tracking-widest uppercase">Ventures Ltd</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                {link.isDropdown ? (
                  <button
                    onClick={() => setIsServicesOpen(!isServicesOpen)}
                    onMouseEnter={() => setIsServicesOpen(true)}
                    className={`flex items-center space-x-1 font-medium transition-colors duration-300 ${
                      location.pathname.includes(link.path) ? 'text-accent' : 'text-silver hover:text-white'
                    }`}
                  >
                    <span>{link.name}</span>
                    <ChevronDown size={16} className={`transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
                  </button>
                ) : (
                  <Link
                    to={link.path}
                    className={`font-medium transition-colors duration-300 relative ${
                      location.pathname === link.path ? 'text-accent' : 'text-silver hover:text-white'
                    }`}
                  >
                    {link.name}
                    {location.pathname === link.path && (
                      <motion.div
                        layoutId="underline"
                        className="absolute left-0 right-0 -bottom-1 h-0.5 bg-accent"
                      />
                    )}
                  </Link>
                )}

                {/* Dropdown Menu */}
                {link.isDropdown && (
                  <AnimatePresence>
                    {isServicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        onMouseLeave={() => setIsServicesOpen(false)}
                        className="absolute top-full left-0 mt-2 w-64 glass-card rounded-xl shadow-2xl py-2 overflow-hidden"
                      >
                        {SERVICES.map((service) => (
                          <Link
                            key={service.id}
                            to={`/services#${service.id}`}
                            className="block px-4 py-3 text-sm text-silver hover:text-white hover:bg-white/5 transition-colors border-b border-white/5 last:border-0"
                            onClick={() => setIsServicesOpen(false)}
                          >
                            {service.title}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}

            <Link
              to="/contact"
              className="bg-accent hover:bg-accent-light text-primary-dark font-bold py-2.5 px-6 rounded-full transition-all duration-300 shadow-lg hover:shadow-accent/50 transform hover:-translate-y-0.5"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            className="md:hidden text-white hover:text-accent transition-colors p-2 rounded-lg focus:outline-none"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-8 space-y-4">
              {navLinks.map((link) => (
                <div key={link.name}>
                  {link.isDropdown ? (
                    <div className="space-y-2">
                      <button
                        onClick={() => setIsServicesOpen(!isServicesOpen)}
                        className="flex items-center justify-between w-full text-lg font-medium text-white py-3"
                      >
                        <span>{link.name}</span>
                        <ChevronDown size={20} className={`transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {isServicesOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="pl-4 space-y-2 border-l-2 border-white/10 ml-2"
                          >
                            {SERVICES.map((service) => (
                              <Link
                                key={service.id}
                                to={`/services#${service.id}`}
                                className="block py-2 text-silver hover:text-accent"
                                onClick={() => {
                                  setIsOpen(false);
                                  setIsServicesOpen(false);
                                }}
                              >
                                {service.title}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      to={link.path}
                      className={`block text-lg font-medium py-3 ${
                        location.pathname === link.path ? 'text-accent' : 'text-white'
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
              <Link
                to="/contact"
                className="block w-full text-center bg-accent text-primary-dark font-bold py-3 rounded-xl mt-6"
                onClick={() => setIsOpen(false)}
              >
                Get a Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
