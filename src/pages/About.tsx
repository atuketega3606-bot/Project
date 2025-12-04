import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Globe, Award, Users, CheckCircle, BarChart2, Target, Clock as ClockIcon, Briefcase, Award as AwardIcon } from 'lucide-react';
import { useState, useEffect } from 'react';
import Image8 from '../assets/Image-8.jpeg';

const About = () => {
  const policies = [
    {
      title: "HSE Management Policy",
      content: "Darew Ventures' H.S.E Management Policy is aimed at creating an enabling environment to continuously improve on our set objectives and performance. We prioritize safety in our service delivery to prevent accidents and losses.",
      icon: Shield
    },
    {
      title: "Local Content Policy",
      content: "We are committed to the Nigerian Content Development aspirations by employing local skills, providing training, and prioritizing locally manufactured products of international standards.",
      icon: Globe
    },
    {
      title: "Quality Assurance (QA/QC)",
      content: "We do not compromise on the quality of our products and services. We ensure continual improvement to meet client demands and maintain good relationships with suppliers.",
      icon: Award
    }
  ];

  const [activeTab, setActiveTab] = useState('about');
  const [yearsInOperation, setYearsInOperation] = useState(0);
  const [projectsCompleted, setProjectsCompleted] = useState(0);
  const [clientSatisfaction, setClientSatisfaction] = useState(0);

  useEffect(() => {
    // Animate counters
    const startYear = 1995;
    const currentYear = new Date().getFullYear();
    const years = currentYear - startYear;
    
    const animateCounters = () => {
      let y = 0, p = 0, c = 0;
      const yInterval = setInterval(() => {
        y += 1;
        setYearsInOperation(y);
        if (y >= years) clearInterval(yInterval);
      }, 50);
      
      const pInterval = setInterval(() => {
        p += 10;
        setProjectsCompleted(p);
        if (p >= 1000) clearInterval(pInterval);
      }, 1);
      
      const cInterval = setInterval(() => {
        c += 1;
        setClientSatisfaction(c);
        if (c >= 98) clearInterval(cInterval);
      }, 20);
    };

    // Start animation when component mounts
    const timer = setTimeout(animateCounters, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="pt-20 min-h-screen bg-primary-dark">
      <Helmet>
        <title>About Us - Darew Ventures Limited</title>
        <meta name="description" content="Learn about Darew Ventures Limited, a leading indigenous oilfield service company in Nigeria." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden bg-gradient-to-b from-primary to-primary-dark">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50"
          style={{ backgroundImage: `url(${Image8})` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-primary/70 to-primary-dark/80"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block bg-accent/10 text-accent text-sm font-medium px-4 py-1.5 rounded-full mb-4"
            >
              About Our Company
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-4xl md:text-6xl font-bold text-white mb-6"
            >
              Pioneering <span className="text-gradient-gold">Excellence</span> Since 1995
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl text-silver/90 leading-relaxed"
            >
              Darew Ventures Limited has been at the forefront of providing world-class chemical solutions and engineering services to the Nigerian Oil & Gas industry, delivering innovative and sustainable solutions that drive operational excellence.
            </motion.p>
          </motion.div>
          
          {/* Stats */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-5xl mx-auto"
          >
            {[
              { value: yearsInOperation, label: 'Years of Excellence', icon: <AwardIcon className="text-accent" size={32} /> },
              { value: `${projectsCompleted}+`, label: 'Projects Completed', icon: <Briefcase className="text-accent" size={32} /> },
              { value: `${clientSatisfaction}%`, label: 'Client Satisfaction', icon: <CheckCircle className="text-accent" size={32} /> }
            ].map((stat, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/5 hover:border-accent/30 transition-all duration-300">
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-lg bg-accent/10">
                    {stat.icon}
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white">{stat.value}</div>
                    <div className="text-silver/80">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Tabs Navigation */}
      <div className="container mx-auto px-4 mt-12">
        <div className="flex flex-wrap border-b border-white/10">
          {[
            { id: 'about', label: 'About Us' },
            { id: 'mission', label: 'Mission & Vision' },
            { id: 'values', label: 'Our Values' },
            { id: 'policies', label: 'Our Policies' },
            { id: 'history', label: 'Our History' },
            { id: 'team', label: 'Our Team' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 font-medium text-sm md:text-base transition-colors ${
                activeTab === tab.id
                  ? 'text-accent border-b-2 border-accent'
                  : 'text-silver hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="container mx-auto px-4 py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="min-h-[400px]"
          >
            {activeTab === 'about' && (
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-6">Who We Are</h2>
                  <div className="space-y-4 text-silver/90">
                    <p>
                      Darew Ventures Limited is a leading indigenous oilfield service company incorporated in 1995, specializing in the supply of specialty chemicals, engineering services, and technical solutions to the Nigerian Oil & Gas industry.
                    </p>
                    <p>
                      With over two decades of industry experience, we have built a strong reputation for delivering high-quality products and services that meet international standards while adhering to strict health, safety, and environmental regulations.
                    </p>
                    <p>
                      Our team of experienced professionals is committed to providing innovative solutions that address the unique challenges faced by our clients in the upstream, midstream, and downstream sectors of the oil and gas industry.
                    </p>
                  </div>
                </div>
                <div className="bg-white/5 p-8 rounded-xl border border-white/10">
                  <h3 className="text-xl font-semibold text-white mb-4">Our Strengths</h3>
                  <ul className="space-y-4">
                    {[
                      "Extensive industry experience and technical expertise",
                      "Strong partnerships with leading global manufacturers",
                      "Commitment to quality, safety, and environmental sustainability",
                      "Customer-focused approach with 24/7 support",
                      "Compliance with international standards and best practices"
                    ].map((strength, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="text-accent mt-1 mr-3 flex-shrink-0" size={18} />
                        <span>{strength}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'mission' && (
              <div className="grid md:grid-cols-2 gap-8">
                <motion.div 
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="glass-card p-8 rounded-xl hover:border-accent/30 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                    <Target className="text-accent" size={24} />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
                  <p className="text-silver/90 leading-relaxed">
                    To provide high-quality, cost-effective, and environmentally friendly solutions that enhance the operational efficiency of our clients in the oil and gas sector. We are committed to delivering innovative products and services that meet the evolving needs of our customers while maintaining the highest standards of safety, quality, and environmental responsibility.
                  </p>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="glass-card p-8 rounded-xl hover:border-accent/30 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                    <BarChart2 className="text-accent" size={24} />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-4">Our Vision</h2>
                  <p className="text-silver/90 leading-relaxed">
                    To be the preferred partner for chemical supplies and engineering services in West Africa, recognized for our commitment to quality, safety, and innovation. We strive to set the benchmark for excellence in the oilfield services industry while contributing to the sustainable development of the communities in which we operate.
                  </p>
                </motion.div>
              </div>
            )}

            {activeTab === 'values' && (
              <div className="space-y-12">
                <div className="text-center max-w-3xl mx-auto">
                  <h2 className="text-3xl font-bold text-white mb-4">Our Core Values</h2>
                  <p className="text-silver/80">These principles guide our decisions, actions, and relationships with clients, partners, and employees.</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { 
                      icon: <Award className="text-accent" size={24} />, 
                      title: "Excellence", 
                      description: "We are committed to delivering superior quality and continuous improvement in all aspects of our business."
                    },
                    { 
                      icon: <Shield className="text-accent" size={24} />, 
                      title: "Integrity", 
                      description: "We conduct our business with honesty, transparency, and the highest ethical standards."
                    },
                    { 
                      icon: <Users className="text-accent" size={24} />, 
                      title: "Teamwork", 
                      description: "We foster a collaborative environment that values diverse perspectives and collective success."
                    },
                    { 
                      icon: <Globe className="text-accent" size={24} />, 
                      title: "Sustainability", 
                      description: "We are committed to environmental stewardship and sustainable business practices."
                    },
                    { 
                      icon: <ClockIcon className="text-accent" size={24} />, 
                      title: "Reliability", 
                      description: "We deliver on our promises with consistency and dependability."
                    },
                    { 
                      icon: <CheckCircle className="text-accent" size={24} />, 
                      title: "Customer Focus", 
                      description: "We build lasting relationships by understanding and exceeding customer expectations."
                    },
                    { 
                      icon: <BarChart2 className="text-accent" size={24} />, 
                      title: "Innovation", 
                      description: "We embrace creativity and new technologies to provide cutting-edge solutions."
                    },
                    { 
                      icon: <Briefcase className="text-accent" size={24} />, 
                      title: "Professionalism", 
                      description: "We maintain the highest standards of competence, quality, and service."
                    }
                  ].map((value, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white/5 p-6 rounded-xl border border-white/5 hover:border-accent/30 transition-all duration-300"
                    >
                      <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                        {value.icon}
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-2">{value.title}</h3>
                      <p className="text-silver/80">{value.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'policies' && (
              <div className="grid md:grid-cols-3 gap-8">
                {policies.map((policy, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white/5 p-8 rounded-xl border border-white/5 hover:border-accent/30 transition-all duration-300 h-full"
                  >
                    <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                      <policy.icon className="text-accent" size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4">{policy.title}</h3>
                    <p className="text-silver/80 leading-relaxed">{policy.content}</p>
                  </motion.div>
                ))}
              </div>
            )}

            {activeTab === 'history' && (
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-white mb-8 text-center">Our Journey</h2>
                <div className="relative">
                  {/* Timeline line */}
                  <div className="absolute left-1/2 w-0.5 h-full bg-gradient-to-b from-accent/30 to-transparent -translate-x-1/2"></div>
                  
                  {/* Timeline items */}
                  <div className="space-y-12">
                    {[
                      { 
                        year: "1995", 
                        title: "Company Founded", 
                        description: "Darew Ventures Limited was established with a vision to provide quality chemical solutions to the Nigerian oil and gas industry.",
                        icon: <Briefcase className="text-accent" size={20} />
                      },
                      { 
                        year: "2002", 
                        title: "First Major Contract", 
                        description: "Secured our first major contract with a leading international oil company, marking the beginning of long-term partnerships.",
                        icon: <Award className="text-accent" size={20} />
                      },
                      { 
                        year: "2010", 
                        title: "Expansion of Services", 
                        description: "Expanded our service portfolio to include engineering and technical services, becoming a full-service oilfield solutions provider.",
                        icon: <BarChart2 className="text-accent" size={20} />
                      },
                      { 
                        year: "2018", 
                        title: "ISO Certification", 
                        description: "Achieved ISO 9001:2015 certification, demonstrating our commitment to quality management systems and continuous improvement.",
                        icon: <CheckCircle className="text-accent" size={20} />
                      },
                      { 
                        year: "2023", 
                        title: "Digital Transformation", 
                        description: "Implemented advanced digital solutions to enhance operational efficiency and customer service delivery.",
                        icon: <Globe className="text-accent" size={20} />
                      }
                    ].map((item, index) => (
                      <div key={index} className={`relative flex ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center`}>
                        <div className="hidden md:block md:w-1/2">
                          {index % 2 === 0 && (
                            <div className="pr-12">
                              <h3 className="text-xl font-semibold text-white mb-1">{item.title}</h3>
                              <p className="text-silver/80">{item.description}</p>
                            </div>
                          )}
                        </div>
                        
                        {/* Timeline dot */}
                        <div className="absolute left-1/2 w-6 h-6 rounded-full bg-accent border-4 border-primary-dark flex items-center justify-center -translate-x-1/2 z-10">
                          {item.icon}
                        </div>
                        
                        <div className="w-24 text-center">
                          <span className="inline-block px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">
                            {item.year}
                          </span>
                        </div>
                        
                        <div className="hidden md:block md:w-1/2">
                          {index % 2 !== 0 && (
                            <div className="pl-12">
                              <h3 className="text-xl font-semibold text-white mb-1">{item.title}</h3>
                              <p className="text-silver/80">{item.description}</p>
                            </div>
                          )}
                        </div>
                        
                        {/* Mobile view */}
                        <div className="md:hidden mt-4 pl-12 w-full">
                          <h3 className="text-xl font-semibold text-white mb-1">{item.title}</h3>
                          <p className="text-silver/80">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'team' && (
              <div className="text-center">
                <h2 className="text-3xl font-bold text-white mb-2">Meet Our Leadership</h2>
                <p className="text-silver/80 mb-12 max-w-2xl mx-auto">Our experienced leadership team brings together diverse expertise and a shared commitment to excellence.</p>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[
                    {
                      name: "Dr. Williams Dare",
                      role: "Chairman/CEO",
                      bio: "Over 30 years of experience in the oil and gas industry with expertise in business development and strategic planning.",
                      image: ""
                    },
                    {
                      name: "Mrs. Evelyn Okafor",
                      role: "Director of Operations",
                      bio: "Specializes in operational excellence and process optimization with 20+ years in the industry.",
                      image: ""
                    },
                    {
                      name: "Engr. Tunde Balogun",
                      role: "Technical Director",
                      bio: "Chemical engineer with extensive experience in oilfield chemicals and technical solutions.",
                      image: ""
                    },
                    {
                      name: "Mrs. Ngozi Eze",
                      role: "Finance Director",
                      bio: "Chartered accountant with expertise in financial management and corporate strategy.",
                      image: ""
                    },
                    {
                      name: "Dr. Ibrahim Mohammed",
                      role: "HSE Manager",
                      bio: "Health, Safety, and Environment specialist committed to sustainable operations.",
                      image: ""
                    },
                    {
                      name: "Engr. Chika Okonkwo",
                      role: "Business Development Manager",
                      bio: "Expert in market analysis and business growth strategies for the energy sector.",
                      image: ""
                    }
                  ].map((member, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="group"
                    >
                      <div className="aspect-square w-full bg-white/5 rounded-xl mb-4 overflow-hidden relative">
                        <div className="w-full h-full bg-gradient-to-br from-accent/10 to-primary-dark/50 flex items-center justify-center">
                          <div className="w-32 h-32 rounded-full bg-accent/10 flex items-center justify-center">
                            <span className="text-4xl font-bold text-accent/50">
                              {member.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                          <p className="text-silver text-sm text-left">{member.bio}</p>
                        </div>
                      </div>
                      <h3 className="text-xl font-semibold text-white">{member.name}</h3>
                      <p className="text-accent">{member.role}</p>
                    </motion.div>
                  ))}
                </div>
                
                <div className="mt-16 bg-white/5 p-8 rounded-xl border border-white/10">
                  <h3 className="text-2xl font-bold text-white mb-4">Join Our Team</h3>
                  <p className="text-silver/80 mb-6 max-w-2xl mx-auto">
                    We're always looking for talented individuals who are passionate about making a difference in the oil and gas industry.
                  </p>
                  <button className="bg-accent hover:bg-accent/90 text-white font-medium py-2.5 px-6 rounded-lg transition-colors duration-300 inline-flex items-center">
                    View Open Positions
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgcGF0dGVyblRyYW5zZm9ybT0icm90YXRlKDQ1KSI+PHJlY3Qgd2lkdGg9IjUwIiBoZWlnaHQ9IjUwIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI3BhdHRlcm4pIi8+PC9zdmc+')]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-white mb-6"
            >
              Ready to Experience the Darew Difference?
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-silver/90 mb-8 max-w-2xl mx-auto"
            >
              Partner with us for innovative solutions and exceptional service in the oil and gas industry.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <Link 
                to="/contact" 
                className="bg-accent hover:bg-accent/90 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-300 inline-flex items-center justify-center"
              >
                Get in Touch
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </Link>
              <Link 
                to="/services" 
                className="bg-transparent hover:bg-white/10 text-white font-medium py-3 px-8 rounded-lg border border-white/20 transition-colors duration-300 inline-flex items-center justify-center"
              >
                Our Services
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );

};

export default About;
