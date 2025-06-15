import { useEffect, useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Navbar Component
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed w-full top-0 z-50 bg-black/90 backdrop-blur-sm border-b border-electric-blue/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="text-white font-bold text-xl tracking-wider">
              BOZZA <span className="text-electric-blue">BRANDS</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <a href="#home" className="text-white hover:text-electric-blue px-3 py-2 text-sm font-medium transition-colors duration-300">Home</a>
              <a href="#services" className="text-white hover:text-electric-blue px-3 py-2 text-sm font-medium transition-colors duration-300">Services</a>
              <a href="#about" className="text-white hover:text-electric-blue px-3 py-2 text-sm font-medium transition-colors duration-300">About</a>
              <a href="#contact" className="bg-electric-blue text-black px-4 py-2 text-sm font-medium rounded-lg hover:bg-electric-blue/80 transition-colors duration-300">Contact</a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-electric-blue p-2"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-black/95">
              <a href="#home" className="text-white hover:text-electric-blue block px-3 py-2 text-base font-medium">Home</a>
              <a href="#services" className="text-white hover:text-electric-blue block px-3 py-2 text-base font-medium">Services</a>
              <a href="#about" className="text-white hover:text-electric-blue block px-3 py-2 text-base font-medium">About</a>
              <a href="#contact" className="text-white hover:text-electric-blue block px-3 py-2 text-base font-medium">Contact</a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

// Hero Section
const Hero = () => {
  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-circuit-pattern opacity-10"></div>
      <div className="absolute top-20 right-20 w-96 h-96 bg-electric-blue/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-64 h-64 bg-electric-blue/5 rounded-full blur-2xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-left">
            <div className="mb-8">
              <div className="bozza-logo text-6xl md:text-8xl font-black text-white tracking-wider mb-4">
                BOZZA
              </div>
              <div className="text-2xl md:text-4xl font-bold text-electric-blue tracking-wide">
                BRANDS
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Next-Gen IT Solutions & <span className="text-electric-blue">Digital Innovation</span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Empowering businesses with cutting-edge IT managed services, social media mastery, 
              web development excellence, and unforgettable event experiences.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#services" className="bg-electric-blue text-black px-8 py-4 text-lg font-semibold rounded-lg hover:bg-electric-blue/80 transition-all duration-300 transform hover:scale-105 text-center">
                Explore Services
              </a>
              <a href="#contact" className="border-2 border-electric-blue text-electric-blue px-8 py-4 text-lg font-semibold rounded-lg hover:bg-electric-blue hover:text-black transition-all duration-300 transform hover:scale-105 text-center">
                Get Started
              </a>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1660644808226-a5b2e691fc51" 
                alt="IT Managed Services" 
                className="rounded-lg shadow-2xl border border-electric-blue/20"
              />
            </div>
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-electric-blue/20 rounded-lg blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Stats Section
const Stats = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get(`${API}/stats`);
        setStats(response.data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };
    fetchStats();
  }, []);

  if (!stats) return null;

  return (
    <section className="bg-black py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
          <div className="stats-item">
            <div className="text-4xl font-bold text-electric-blue mb-2">{stats.experience_years}+</div>
            <div className="text-gray-300">Years Experience</div>
          </div>
          <div className="stats-item">
            <div className="text-4xl font-bold text-electric-blue mb-2">{stats.clients_served}+</div>
            <div className="text-gray-300">Happy Clients</div>
          </div>
          <div className="stats-item">
            <div className="text-4xl font-bold text-electric-blue mb-2">{stats.projects_completed}+</div>
            <div className="text-gray-300">Projects Completed</div>
          </div>
          <div className="stats-item">
            <div className="text-4xl font-bold text-electric-blue mb-2">{stats.services_offered}</div>
            <div className="text-gray-300">Core Services</div>
          </div>
          <div className="stats-item">
            <div className="text-4xl font-bold text-electric-blue mb-2">{stats.uptime_guarantee}</div>
            <div className="text-gray-300">Uptime Guarantee</div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Services Section
const Services = () => {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await axios.get(`${API}/services`);
        setServices(response.data);
        if (response.data.length > 0) {
          setSelectedService(response.data[0]);
        }
      } catch (error) {
        console.error('Error fetching services:', error);
      }
    };
    fetchServices();
  }, []);

  const serviceImages = {
    it_managed: "https://images.unsplash.com/photo-1660644808226-a5b2e691fc51",
    social_media: "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb",
    web_design: "https://images.unsplash.com/photo-1541462608143-67571c6738dd",
    event_management: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30"
  };

  return (
    <section id="services" className="bg-gradient-to-b from-gray-900 to-black py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6">
            Our <span className="text-electric-blue">Services</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive digital solutions designed to accelerate your business growth
          </p>
        </div>

        {/* Service Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {services.map((service) => (
            <button
              key={service.id}
              onClick={() => setSelectedService(service)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                selectedService?.id === service.id
                  ? 'bg-electric-blue text-black'
                  : 'bg-gray-800 text-white hover:bg-gray-700'
              }`}
            >
              {service.icon} {service.title}
            </button>
          ))}
        </div>

        {/* Selected Service Details */}
        {selectedService && (
          <div className="bg-gray-800/50 rounded-xl p-8 backdrop-blur-sm border border-electric-blue/20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-white mb-4">
                  {selectedService.title}
                </h3>
                <p className="text-gray-300 text-lg mb-8">
                  {selectedService.description}
                </p>
                
                {/* Service Packages */}
                <div className="grid gap-6">
                  {selectedService.packages.map((pkg) => (
                    <div key={pkg.id} className={`relative bg-gray-900/80 rounded-lg p-6 border ${pkg.popular ? 'border-electric-blue' : 'border-gray-700'}`}>
                      {pkg.popular && (
                        <div className="absolute -top-3 left-6 bg-electric-blue text-black px-3 py-1 text-sm font-semibold rounded-full">
                          Most Popular
                        </div>
                      )}
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="text-xl font-bold text-white">{pkg.name}</h4>
                          <p className="text-gray-400 text-sm">{pkg.business_size.replace('_', ' ').toUpperCase()}</p>
                        </div>
                        <div className="text-right">
                          {pkg.price_monthly && (
                            <div className="text-2xl font-bold text-electric-blue">
                              R{pkg.price_monthly.toLocaleString()}<span className="text-sm text-gray-400">/mo</span>
                            </div>
                          )}
                          {pkg.price_one_time && (
                            <div className="text-2xl font-bold text-electric-blue">
                              R{pkg.price_one_time.toLocaleString()}<span className="text-sm text-gray-400"> once</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <p className="text-gray-300 mb-4">{pkg.description}</p>
                      <ul className="space-y-2">
                        {pkg.features.map((feature, index) => (
                          <li key={index} className="flex items-center text-gray-300">
                            <span className="text-electric-blue mr-2">✓</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <img 
                  src={serviceImages[selectedService.type]} 
                  alt={selectedService.title}
                  className="rounded-lg shadow-2xl border border-electric-blue/20"
                />
                <div className="absolute inset-0 bg-electric-blue/10 rounded-lg blur-xl"></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

// About Section
const About = () => {
  const [aboutInfo, setAboutInfo] = useState(null);

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const response = await axios.get(`${API}/about`);
        setAboutInfo(response.data);
      } catch (error) {
        console.error('Error fetching about info:', error);
      }
    };
    fetchAbout();
  }, []);

  if (!aboutInfo) return null;

  return (
    <section id="about" className="bg-gradient-to-b from-black to-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6">
            About <span className="text-electric-blue">Bozza Brands</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {aboutInfo.tagline}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-3xl font-bold text-white mb-6">Our Mission</h3>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              {aboutInfo.mission}
            </p>
            
            <h3 className="text-3xl font-bold text-white mb-6">Our Vision</h3>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              {aboutInfo.vision}
            </p>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.pexels.com/photos/7663144/pexels-photo-7663144.jpeg" 
              alt="Technology Network" 
              className="rounded-lg shadow-2xl border border-electric-blue/20"
            />
            <div className="absolute inset-0 bg-electric-blue/10 rounded-lg blur-xl"></div>
          </div>
        </div>

        <div className="text-center">
          <h3 className="text-3xl font-bold text-white mb-8">Our Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {aboutInfo.values.map((value, index) => (
              <div key={index} className="bg-gray-800/50 rounded-lg p-6 backdrop-blur-sm border border-electric-blue/20">
                <div className="text-electric-blue text-2xl mb-2">⚡</div>
                <div className="text-white font-semibold">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service_type: 'it_managed',
    business_size: 'small_business',
    message: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/contact`, formData);
      alert('Thank you for your inquiry! We\'ll get back to you soon.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service_type: 'it_managed',
        business_size: 'small_business',
        message: ''
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('There was an error submitting your inquiry. Please try again.');
    }
  };

  return (
    <section id="contact" className="bg-black py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6">
            Get In <span className="text-electric-blue">Touch</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to transform your business? Let's discuss your needs and create a custom solution.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="bg-gray-800/50 rounded-xl p-8 backdrop-blur-sm border border-electric-blue/20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-white text-sm font-medium mb-2">Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-electric-blue focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-2">Email *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-electric-blue focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-2">Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-electric-blue focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-2">Company</label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-electric-blue focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-2">Service Interest</label>
                <select
                  value={formData.service_type}
                  onChange={(e) => setFormData({...formData, service_type: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-electric-blue focus:outline-none"
                >
                  <option value="it_managed">IT Managed Services</option>
                  <option value="social_media">Social Media Management</option>
                  <option value="web_design">Web Design & Development</option>
                  <option value="event_management">Event Management</option>
                </select>
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-2">Business Size</label>
                <select
                  value={formData.business_size}
                  onChange={(e) => setFormData({...formData, business_size: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-electric-blue focus:outline-none"
                >
                  <option value="small_business">Small Business</option>
                  <option value="enterprise">Enterprise</option>
                </select>
              </div>
            </div>
            <div className="mb-6">
              <label className="block text-white text-sm font-medium mb-2">Message *</label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-electric-blue focus:outline-none"
                placeholder="Tell us about your project or requirements..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-electric-blue text-black py-4 px-8 text-lg font-semibold rounded-lg hover:bg-electric-blue/80 transition-all duration-300 transform hover:scale-105"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="bg-black border-t border-electric-blue/20 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="text-white font-bold text-2xl tracking-wider mb-4">
              BOZZA <span className="text-electric-blue">BRANDS</span>
            </div>
            <p className="text-gray-400 mb-4">
              Next-Gen IT Solutions & Digital Innovation. Empowering businesses with cutting-edge technology solutions.
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#services" className="hover:text-electric-blue transition-colors">IT Managed Services</a></li>
              <li><a href="#services" className="hover:text-electric-blue transition-colors">Social Media Management</a></li>
              <li><a href="#services" className="hover:text-electric-blue transition-colors">Web Design & Development</a></li>
              <li><a href="#services" className="hover:text-electric-blue transition-colors">Event Management</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-400">
              <li>South Africa</li>
              <li>info@bozzabrands.co.za</li>
              <li>+27 (0) 11 123 4567</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-electric-blue/20 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Bozza Brands. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={
            <div className="bg-black min-h-screen">
              <Navbar />
              <Hero />
              <Stats />
              <Services />
              <About />
              <Contact />
              <Footer />
            </div>
          } />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;