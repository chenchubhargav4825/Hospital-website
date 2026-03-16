/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  ShieldCheck, 
  HeartPulse, 
  Moon, 
  Stethoscope, 
  User, 
  CheckCircle2,
  Menu,
  X,
  ChevronRight,
  ArrowRight,
  Award,
  Users,
  Sparkles,
  ExternalLink,
  Activity,
  Thermometer,
  Wind,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TESTIMONIALS = [
  {
    text: "Experienced doctor, good service. The diagnosis was very accurate and the treatment plan was clear.",
    author: "Local Resident",
    rating: 5,
    tag: "Experienced Doctor"
  },
  {
    text: "Perfect treatment... supported even during night time. Truly a dependable local hospital.",
    author: "Patient Family",
    rating: 5,
    tag: "Night-time Support"
  },
  {
    text: "Empathetic staff and a very clean environment. Dr. Christal Doss is very communicative.",
    author: "Verified Patient",
    rating: 5,
    tag: "Clean Environment"
  }
];

const SERVICES = [
  {
    title: "B.P & Sugar Management",
    description: "Regular monitoring and expert management of blood pressure and blood sugar levels for long-term health.",
    icon: <Activity className="w-6 h-6" />,
    color: "bg-medical-blue-light text-medical-blue-dark",
    border: "border-medical-blue/10"
  },
  {
    title: "Thyroid Consultation",
    description: "Specialized diagnosis and treatment for thyroid-related disorders to restore hormonal balance.",
    icon: <ShieldCheck className="w-6 h-6" />,
    color: "bg-medical-green-light text-medical-green-dark",
    border: "border-medical-green/10"
  },
  {
    title: "Fever & Infection",
    description: "Comprehensive care for various types of fevers and infections with accurate diagnostic testing.",
    icon: <Thermometer className="w-6 h-6" />,
    color: "bg-medical-blue-light text-medical-blue-dark",
    border: "border-medical-blue/10"
  },
  {
    title: "Lung & Respiratory",
    description: "Expert care for breathing difficulties, asthma, and other lung-related health concerns.",
    icon: <Wind className="w-6 h-6" />,
    color: "bg-medical-green-light text-medical-green-dark",
    border: "border-medical-green/10"
  },
  {
    title: "Gastric & Digestive",
    description: "Effective treatment for acidity, indigestion, and other gastric or digestive system problems.",
    icon: <Zap className="w-6 h-6" />,
    color: "bg-medical-blue-light text-medical-blue-dark",
    border: "border-medical-blue/10"
  },
  {
    title: "Skin Allergies",
    description: "Diagnosis and treatment for various skin conditions, rashes, and allergic reactions.",
    icon: <Sparkles className="w-6 h-6" />,
    color: "bg-medical-green-light text-medical-green-dark",
    border: "border-medical-green/10"
  },
  {
    title: "Medical Diagnosis",
    description: "Accurate and reliable diagnostic services using modern medical practices to identify health issues effectively.",
    icon: <Stethoscope className="w-6 h-6" />,
    color: "bg-medical-blue-light text-medical-blue-dark",
    border: "border-medical-blue/10"
  },
  {
    title: "Treatment & Care",
    description: "Patient-centered treatment plans focused on recovery and long-term wellness with empathetic nursing staff.",
    icon: <HeartPulse className="w-6 h-6" />,
    color: "bg-medical-green-light text-medical-green-dark",
    border: "border-medical-green/10"
  },
  {
    title: "Night-time Support",
    description: "Committed to supporting our community during emergencies and night-time situations when care is needed most.",
    icon: <Moon className="w-6 h-6" />,
    color: "bg-medical-blue-light text-medical-blue-dark",
    border: "border-medical-blue/10"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [testimonials, setTestimonials] = useState<any[]>([]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    
    fetch('/api/testimonials')
      .then(res => res.json())
      .then(data => setTestimonials(data))
      .catch(err => console.error("Failed to fetch testimonials:", err));

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen selection:bg-medical-blue/10 selection:text-medical-blue-dark">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-lg shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3 cursor-pointer group" onClick={() => scrollToSection('hero')}>
              <div className="w-11 h-11 bg-medical-blue rounded-xl flex items-center justify-center shadow-lg shadow-medical-blue/20 group-hover:scale-105 transition-transform">
                <ShieldCheck className="text-white w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <h1 className="text-lg font-extrabold tracking-tight text-medical-ink leading-none">LILY HOSPITAL</h1>
                <p className="text-[10px] font-bold text-medical-blue uppercase tracking-widest mt-1">LILY హాస్పిటల్</p>
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-10">
              {['Services', 'Doctors', 'Reviews', 'Contact'].map((item) => (
                <button 
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())} 
                  className="text-sm font-semibold text-medical-muted hover:text-medical-blue transition-colors relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-medical-blue transition-all group-hover:w-full" />
                </button>
              ))}
              <a 
                href="tel:07416640024"
                className="bg-medical-ink text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-medical-blue transition-all shadow-xl shadow-medical-ink/10 flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                7416640024
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button className="md:hidden p-2 text-medical-ink" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 shadow-2xl"
            >
              <div className="px-6 py-8 space-y-6">
                {['Services', 'Doctors', 'Reviews', 'Contact'].map((item) => (
                  <button 
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())} 
                    className="block w-full text-left text-lg font-bold text-medical-ink"
                  >
                    {item}
                  </button>
                ))}
                <a href="tel:07416640024" className="block w-full text-center bg-medical-blue text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-medical-blue/20">
                  Call 74166 40024
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative pt-32 pb-20 lg:pt-56 lg:pb-40 overflow-hidden">
        <div className="absolute inset-0 medical-gradient -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-medical-blue-light border border-medical-blue/10 text-medical-blue-dark text-xs font-extrabold uppercase tracking-widest mb-8">
                <Sparkles className="w-3.5 h-3.5" />
                Trusted Local Healthcare Provider
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-medical-ink leading-[1.05] mb-8 tracking-tight">
                Quality Care for <br />
                <span className="text-medical-blue">Your Family.</span>
              </h1>
              <p className="text-xl text-medical-muted mb-10 max-w-lg leading-relaxed font-medium">
                Lily Hospital provides dependable medical diagnosis and treatment in Thukivakam. 
                Experience patient-centered care with our dedicated team.
              </p>
              <div className="flex flex-col sm:flex-row gap-5">
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="bg-medical-blue text-white px-10 py-5 rounded-2xl font-extrabold text-lg hover:bg-medical-blue-dark transition-all shadow-2xl shadow-medical-blue/30 flex items-center justify-center gap-3 group"
                >
                  Visit Hospital
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <div className="flex items-center gap-5 px-4">
                  <div className="flex -space-x-3">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-slate-200 overflow-hidden shadow-sm">
                        <img src={`https://picsum.photos/seed/patient${i}/100/100`} alt="Patient" referrerPolicy="no-referrer" />
                      </div>
                    ))}
                    <div className="w-12 h-12 rounded-full border-4 border-white bg-medical-blue text-white flex items-center justify-center text-xs font-bold shadow-sm">
                      +26
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span className="font-extrabold text-medical-ink">5.0</span>
                    </div>
                    <p className="text-xs font-bold text-medical-muted uppercase tracking-wider">Patient Reviews</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] relative z-10 border-8 border-white">
                <img 
                  src="src/ChatGPT Image Mar 8, 2026, 07_06_03 PM.png" 
                  alt="Lily Clinic Banner" 
                  className="w-full h-full object-contain bg-medical-ink"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Floating Trust Card */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-2xl z-20 border border-slate-100 hidden sm:block"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-medical-green-light rounded-2xl flex items-center justify-center">
                    <CheckCircle2 className="text-medical-green w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-base font-extrabold text-medical-ink">Clean Environment</p>
                    <p className="text-sm font-bold text-medical-muted">Patient Safety First</p>
                  </div>
                </div>
              </motion.div>

              {/* Decorative Elements */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-medical-blue/10 rounded-full blur-3xl -z-10" />
              <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-medical-green/10 rounded-full blur-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Signals Bar */}
      <div className="bg-white border-y border-slate-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: "Google Rating", value: "5.0", icon: <Star className="w-5 h-5 text-amber-400" /> },
              { label: "Patient Reviews", value: "26+", icon: <Users className="w-5 h-5 text-medical-blue" /> },
              { label: "Clean Environment", value: "100%", icon: <Sparkles className="w-5 h-5 text-medical-green" /> },
              { label: "Emergency Support", value: "24/7", icon: <Clock className="w-5 h-5 text-rose-500" /> }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="mb-3">{stat.icon}</div>
                <p className="text-3xl font-extrabold text-medical-ink mb-1">{stat.value}</p>
                <p className="text-[10px] font-bold text-medical-muted uppercase tracking-[0.2em]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services Section */}
      <section id="services" className="py-32 bg-medical-slate/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-sm font-extrabold text-medical-blue uppercase tracking-[0.3em] mb-4">Our Expertise</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold text-medical-ink tracking-tight">Comprehensive Medical Services</h3>
            </div>
            <p className="text-medical-muted font-medium max-w-xs">
              Providing reliable healthcare, diagnosis, and treatment to the Thukivakam community.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {SERVICES.map((service, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -12 }}
                className={`p-10 rounded-[2.5rem] bg-white border ${service.border} shadow-[0_20px_40px_-12px_rgba(0,0,0,0.05)] hover:shadow-xl transition-all group`}
              >
                <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                  {service.icon}
                </div>
                <h4 className="text-2xl font-extrabold text-medical-ink mb-5">{service.title}</h4>
                <p className="text-medical-muted font-medium leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctor Section */}
      <section id="doctors" className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl relative z-10 border-8 border-medical-slate">
                <img 
                  src="https://picsum.photos/seed/doctor-profile/800/1000" 
                  alt="Dr. Christal Doss" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-medical-blue/5 rounded-full blur-3xl -z-10" />
              
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="absolute -bottom-8 -right-8 bg-medical-ink p-8 rounded-3xl shadow-2xl z-20 text-white"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-medical-green animate-pulse" />
                  <p className="text-[10px] font-bold text-medical-green uppercase tracking-widest">Available for Consult</p>
                </div>
                <p className="text-xl font-extrabold mb-1">Dr. Christal Doss</p>
                <p className="text-xs font-bold text-medical-muted uppercase tracking-widest">Chief Medical Officer</p>
              </motion.div>
            </div>
            
            <div>
              <h2 className="text-sm font-extrabold text-medical-blue uppercase tracking-[0.3em] mb-6">Meet the Doctors</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold text-medical-ink mb-8 tracking-tight">Experienced & Empathetic Care</h3>
              
              <div className="space-y-10 mb-12">
                <div className="p-6 rounded-3xl bg-medical-slate border border-slate-100">
                  <h4 className="text-xl font-extrabold text-medical-ink mb-1">Dr. S. Christal Doss, M.B.B.S.</h4>
                  <p className="text-medical-blue font-bold text-sm uppercase tracking-wider">Family Physician</p>
                </div>
                <div className="p-6 rounded-3xl bg-medical-slate border border-slate-100">
                  <h4 className="text-xl font-extrabold text-medical-ink mb-1">Dr. D. Ratna Kumari, MPT(SVIMS)</h4>
                  <p className="text-medical-blue font-bold text-sm uppercase tracking-wider">Physiotherapy in Cardiothoracic</p>
                </div>
              </div>
              
              <p className="text-lg text-medical-muted mb-10 leading-relaxed font-medium italic border-l-4 border-medical-blue pl-6">
                "We treat, God heals." Our doctors bring a communicative and patient-focused approach, 
                with years of experience recognized by our local community.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                {[
                  "Family Physician Expertise",
                  "Specialized Physiotherapy",
                  "Patient-centered approach",
                  "Night-time emergency care"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-medical-green-light flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-medical-green" />
                    </div>
                    <span className="text-medical-ink font-bold text-sm">{item}</span>
                  </div>
                ))}
              </div>
              
              <a 
                href="tel:07416640024"
                className="inline-flex items-center gap-3 bg-medical-ink text-white px-10 py-5 rounded-2xl font-extrabold hover:bg-medical-blue transition-all shadow-xl shadow-medical-ink/20"
              >
                <Phone className="w-5 h-5" />
                Contact Our Team
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-32 bg-medical-blue-dark relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-medical-green rounded-full blur-3xl" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-sm font-extrabold text-medical-blue uppercase tracking-[0.3em] mb-4">Patient Stories</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">Trusted by the Community</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {(testimonials.length > 0 ? testimonials : TESTIMONIALS).map((t, i) => (
              <motion.div 
                key={i} 
                whileHover={{ scale: 1.02 }}
                className="p-10 rounded-[2.5rem] bg-white shadow-2xl flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <div className="px-3 py-1 rounded-full bg-medical-blue-light text-medical-blue-dark text-[10px] font-extrabold uppercase tracking-wider">
                    {t.tag || "Verified"}
                  </div>
                </div>
                
                <p className="text-medical-ink font-medium italic mb-10 leading-relaxed flex-grow">
                  "{t.text}"
                </p>
                
                <div className="flex items-center gap-4 pt-8 border-t border-slate-100">
                  <div className="w-12 h-12 rounded-2xl bg-medical-slate flex items-center justify-center text-medical-blue font-extrabold text-lg">
                    {t.author[0]}
                  </div>
                  <div>
                    <p className="font-extrabold text-medical-ink">{t.author}</p>
                    <p className="text-[10px] font-bold text-medical-muted uppercase tracking-widest">Verified Patient</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-20 text-center">
            <div className="inline-flex items-center gap-4 px-8 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                <span className="text-xl font-extrabold">5.0</span>
              </div>
              <div className="w-px h-6 bg-white/20" />
              <p className="text-sm font-bold uppercase tracking-widest">Based on 26 Google Reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Info */}
      <section id="contact" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-medical-ink rounded-[3rem] p-12 lg:p-24 text-white relative overflow-hidden shadow-[0_48px_96px_-24px_rgba(15,23,42,0.3)]">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-medical-blue/20 to-transparent pointer-events-none" />
            
            <div className="relative z-10">
              <div className="text-center mb-20">
                <h2 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">Visit Lily Hospital</h2>
                <p className="text-medical-muted text-lg max-w-xl mx-auto font-medium">
                  We are conveniently located in Gowri Nagar, Thukivakam. Visit us for professional medical care.
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-16">
                <div className="flex flex-col items-center text-center group">
                  <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-medical-blue transition-colors">
                    <MapPin className="text-medical-blue group-hover:text-white w-10 h-10 transition-colors" />
                  </div>
                  <p className="text-medical-muted text-[10px] font-bold uppercase tracking-[0.3em] mb-4">Location</p>
                  <p className="text-xl font-bold leading-relaxed">
                    Gowri Nagar, Thukivakam,<br />
                    Andhra Pradesh 517520, India
                  </p>
                </div>
                
                <div className="flex flex-col items-center text-center group">
                  <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-medical-green transition-colors">
                    <Phone className="text-medical-green group-hover:text-white w-10 h-10 transition-colors" />
                  </div>
                  <p className="text-medical-muted text-[10px] font-bold uppercase tracking-[0.3em] mb-4">Phone</p>
                  <a href="tel:07416640024" className="text-3xl font-extrabold text-medical-blue hover:text-white transition-colors">074166 40024</a>
                  <p className="text-sm font-bold text-medical-muted mt-2">Emergency: 9652198941</p>
                </div>
                
                <div className="flex flex-col items-center text-center group">
                  <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-amber-500 transition-colors">
                    <Clock className="text-amber-500 group-hover:text-white w-10 h-10 transition-colors" />
                  </div>
                  <p className="text-medical-muted text-[10px] font-bold uppercase tracking-[0.3em] mb-4">Hours</p>
                  <p className="text-2xl font-extrabold">Opens at 1:00 PM</p>
                  <p className="text-sm font-bold text-medical-muted mt-2">Available for Night Emergencies</p>
                </div>
              </div>
              
              <div className="mt-24 text-center">
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=Lily+Hospital+Gowri+Nagar+Thukivakam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-4 bg-white text-medical-ink px-12 py-6 rounded-[2rem] font-extrabold text-lg hover:bg-medical-blue hover:text-white transition-all shadow-2xl shadow-black/20"
                >
                  <MapPin className="w-6 h-6" />
                  Get Directions on Maps
                  <ExternalLink className="w-4 h-4 opacity-50" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-medical-slate border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-medical-blue rounded-xl flex items-center justify-center shadow-lg shadow-medical-blue/20">
                <ShieldCheck className="text-white w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-medical-ink font-extrabold tracking-tight">LILY HOSPITAL</span>
                <span className="text-[10px] font-bold text-medical-muted uppercase tracking-widest">LILY హాస్పిటల్</span>
              </div>
            </div>
            
            <div className="flex gap-10">
              {['Services', 'Doctors', 'Reviews', 'Contact'].map((item) => (
                <button 
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())} 
                  className="text-sm font-bold text-medical-muted hover:text-medical-blue transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
            
            <p className="text-sm font-bold text-medical-muted">
              © {new Date().getFullYear()} Lily Hospital. All rights reserved.
            </p>
          </div>
          
          <div className="mt-16 pt-10 border-t border-slate-200 text-center">
            <p className="text-xs font-bold text-medical-muted max-w-2xl mx-auto leading-relaxed uppercase tracking-widest">
              Providing reliable healthcare, diagnosis, and treatment to the Thukivakam community. 
              Committed to patient safety and clean clinical environments.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
