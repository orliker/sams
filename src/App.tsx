/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Scissors, 
  User, 
  Star, 
  Calendar, 
  Instagram, 
  Phone, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  ChevronRight, 
  Menu, 
  X,
  Award,
  Users,
  ShieldCheck,
  Smartphone
} from 'lucide-react';

// --- DATA ---

const SERVICES = [
  {
    title: "Fresh Fade",
    description: "Clean blending, sharp finish and a cut that stays fresh.",
    price: "From £20",
    icon: <Scissors className="w-5 h-5" />
  },
  {
    title: "Beard Trim",
    description: "Shape, detail and definition for a cleaner look.",
    price: "From £12",
    icon: <User className="w-5 h-5" />
  },
  {
    title: "Haircut & Beard",
    description: "A complete grooming session for a polished result.",
    price: "From £30",
    icon: <ShieldCheck className="w-5 h-5" />
  },
  {
    title: "Line Up",
    description: "Crisp edges and clean detailing to finish the look.",
    price: "From £10",
    icon: <Award className="w-5 h-5" />
  },
  {
    title: "Kids Cut",
    description: "Clean and comfortable cuts for younger clients.",
    price: "From £15",
    icon: <Users className="w-5 h-5" />
  },
  {
    title: "Full Grooming Experience",
    description: "Haircut, beard work and finishing details in one appointment.",
    price: "Ask for price",
    icon: <Star className="w-5 h-5" />
  }
];

const REVIEWS = [
  {
    name: "Regular Client",
    text: "Always clean, sharp and professional. Easy to book and consistent every time.",
    rating: 5
  },
  {
    name: "Local Customer",
    text: "The fade is always on point. You can tell there is real experience behind the work.",
    rating: 5
  },
  {
    name: "Returning Client",
    text: "Professional service, clean finish and a barber you can trust.",
    rating: 5
  }
];

const GALLERY = [
  { title: "Clean Fade", src: "https://images.unsplash.com/photo-1621605815841-2dddbaa20b2d?q=80&w=800&auto=format&fit=crop" },
  { title: "Beard Sculpture", src: "https://images.unsplash.com/photo-1599351431247-f10b21816381?q=80&w=800&auto=format&fit=crop" },
  { title: "Master Grooming", src: "https://images.unsplash.com/photo-1512690118299-a937027bc982?q=80&w=800&auto=format&fit=crop" },
  { title: "Sharp Styling", src: "https://images.unsplash.com/photo-1622286332618-f2803b4c42c3?q=80&w=800&auto=format&fit=crop" },
  { title: "Shop Ambiance", src: "https://images.unsplash.com/photo-1592647420148-bfcc1a3ed291?q=80&w=800&auto=format&fit=crop" },
  { title: "Traditional Care", src: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?q=80&w=800&auto=format&fit=crop" }
];

const TRUST_POINTS = [
  "Online booking through Setmore",
  "Clear service menu before arrival",
  "Fresh fade and beard work focus",
  "Mobile-first booking experience",
  "Instagram portfolio touchpoint",
  "Consistent grooming for regular clients"
];

const BOOKING_URL = "https://samsunisexsalon.setmore.com/";

// --- COMPONENTS ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-midnight/80 backdrop-blur-md border-b border-white/5 py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 relative overflow-hidden hidden sm:block">
            <div className="absolute inset-0 bg-gradient-to-r from-accent-blue via-white to-accent-red skew-x-12 transform scale-150 opacity-80"></div>
          </div>
          <span className="font-display text-xl md:text-2xl font-bold tracking-tight uppercase">Sam's <span className="text-neutral-400">Unisex</span></span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">Services</a>
          <a href="#gallery" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">Fresh Cuts</a>
          <a href="#reviews" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">Reviews</a>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="bg-white text-midnight px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-all transform active:scale-95 shadow-lg shadow-white/5">
            Book Appointment
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-midnight/95 backdrop-blur-xl border-b border-white/5 p-8 md:hidden flex flex-col gap-6 shadow-2xl"
          >
            <a href="#services" onClick={() => setIsOpen(false)} className="text-xl font-bold uppercase tracking-tight text-neutral-400 hover:text-white">Services</a>
            <a href="#gallery" onClick={() => setIsOpen(false)} className="text-xl font-bold uppercase tracking-tight text-neutral-400 hover:text-white">Fresh Cuts</a>
            <a href="#reviews" onClick={() => setIsOpen(false)} className="text-xl font-bold uppercase tracking-tight text-neutral-400 hover:text-white">Reviews</a>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="bg-white text-midnight px-5 py-4 text-center rounded-2xl font-bold text-sm uppercase tracking-widest">
              Book Appointment
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ title, subtitle, centered = false }: { title: string, subtitle?: string, centered?: boolean }) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="font-display text-4xl md:text-5xl lg:text-6xl font-black tracking-tight uppercase mb-4 leading-none"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-neutral-400 max-w-2xl text-lg leading-relaxed font-light"
      >
        {subtitle}
      </motion.p>
    )}
    <div className={`h-1 w-20 bg-gradient-to-r from-accent-red via-white to-accent-blue mt-6 ${centered ? 'mx-auto' : ''}`}></div>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-midnight selection:bg-white selection:text-midnight">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="glass-card p-10 relative overflow-hidden"
            >
              <div className="accent-glow-blue" />
              <div className="accent-glow-red" />
              
              <div className="flex items-center gap-2 mb-6">
                <span className="h-[2px] w-12 bg-accent-red"></span>
                <span className="text-xs uppercase tracking-[0.2em] font-bold text-neutral-500">Professional Barbering</span>
              </div>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-black tracking-tight uppercase leading-[1] mb-8">
                Sharp Fades. <br />
                Clean Cuts. <br />
                <span className="text-neutral-500">Trusted Exp.</span>
              </h1>
              <p className="text-lg text-neutral-400 max-w-lg mb-10 leading-relaxed">
                Precision grooming with 10+ years of experience and 1,000+ loyal clients in the local community.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <a 
                  href={BOOKING_URL} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white text-midnight px-8 py-4 rounded-2xl font-bold text-sm uppercase tracking-widest hover:scale-[1.02] transition-all flex items-center justify-center gap-2 group"
                >
                  Book Your Chair
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a 
                  href="#gallery" 
                  className="bg-neutral-800 text-white border border-white/10 px-8 py-4 rounded-2xl font-bold text-sm uppercase tracking-widest hover:bg-neutral-700 transition-all text-center"
                >
                  View Work
                </a>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-8 border-t border-white/5">
                <div className="bg-neutral-900/60 p-5 rounded-2xl border border-white/5">
                  <div className="text-3xl font-black text-white mb-1">10+</div>
                  <div className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold">Years Experience</div>
                </div>
                <div className="bg-neutral-900/60 p-5 rounded-2xl border border-white/5">
                  <div className="text-3xl font-black text-white mb-1">1K+</div>
                  <div className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold">Loyal Clients</div>
                </div>
              </div>
            </motion.div>

            {/* Hero Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative aspect-[4/5] glass-card overflow-hidden p-3 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-transparent z-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=1200&auto=format&fit=crop" 
                  alt="Barber Shop Interior" 
                  className="w-full h-full object-cover grayscale opacity-50 contrast-125"
                />
                
                {/* Layered Content on Image */}
                <div className="absolute inset-x-0 bottom-0 p-8 z-20">
                  <div className="bg-midnight/80 backdrop-blur-xl p-6 rounded-2xl border border-white/5">
                    <div className="flex justify-between items-end mb-4">
                      <div>
                        <span className="text-[10px] uppercase tracking-widest font-bold text-neutral-500 block mb-1">Status</span>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-accent-blue animate-pulse"></div>
                          <span className="font-display font-bold uppercase tracking-tight text-sm">Accepting Bookings</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-neutral-400 mb-4 line-clamp-2 italic">
                      "Always clean, sharp and professional. Easy to book and consistent every single time."
                    </p>
                    <div className="h-px w-full bg-white/5"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading 
            title="Signature Services" 
            subtitle="From sharp fades to full grooming, Sam’s Unisex keeps every detail clean, consistent, and professional."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex justify-between items-center p-6 glass-card-hover group"
              >
                <div>
                  <div className="font-bold text-lg group-hover:text-accent-red transition-colors">{service.title}</div>
                  <div className="text-xs text-neutral-500">{service.description}</div>
                </div>
                <div className="text-sm font-mono text-neutral-300 bg-white/5 px-3 py-1 rounded-lg border border-white/5">
                  {service.price}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY / FRESH CUTS */}
      <section id="gallery" className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading 
            title="Fresh Cuts" 
            subtitle="Real results, clean finishes, and details that speak for themselves."
            centered
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {GALLERY.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative aspect-square overflow-hidden bezel-border group cursor-pointer"
              >
                <img 
                  src={item.src} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-midnight/60 opacity-0 group-hover:opacity-100 transition-all flex flex-col justify-end p-6">
                  <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-white/50 mb-2">Portfolio</span>
                  <h4 className="font-display text-xl font-bold uppercase tracking-tighter">{item.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <a 
              href="https://www.instagram.com/sams_unisex" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-neutral-500 hover:text-white transition-colors"
            >
              See more on Instagram
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT / TRUST SECTION */}
      <section className="py-20 md:py-40 bg-midnight relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <SectionHeading 
                title="Experience You Can Trust" 
                subtitle="With over 10 years of professional barbering experience, Sam’s Unisex has built a loyal client base through consistency, detail, and clean results."
              />
              <div className="space-y-6 max-w-xl">
                <p className="text-neutral-400 leading-relaxed font-light">
                  Every appointment is focused on precision, comfort and a finish clients can trust. We understand that your haircut is more than just a routine—it's a reflection of who you are.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
                  <div className="flex gap-4 items-start p-6 bg-neutral-900/40 rounded-2xl border border-white/5 shadow-xl shadow-accent-red/5">
                    <div className="bg-accent-red/10 p-2 rounded-lg"><CheckCircle2 className="w-5 h-5 text-accent-red" /></div>
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-tight mb-1 text-white">Professional detail</h4>
                      <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest">Focused on precision</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start p-6 bg-neutral-900/40 rounded-2xl border border-white/5 shadow-xl">
                    <div className="bg-accent-blue/10 p-2 rounded-lg"><Smartphone className="w-5 h-5 text-accent-blue" /></div>
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-tight mb-1 text-white">Easy Booking</h4>
                      <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest">Secure your spot</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start p-6 bg-neutral-900/40 rounded-2xl border border-white/5 shadow-xl">
                    <div className="bg-accent-blue/10 p-2 rounded-lg"><ShieldCheck className="w-5 h-5 text-accent-blue" /></div>
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-tight mb-1 text-white">Master Barber</h4>
                      <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest">10+ Years Skill</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start p-6 bg-neutral-900/40 rounded-2xl border border-white/5 shadow-xl shadow-accent-red/5">
                    <div className="bg-accent-red/10 p-2 rounded-lg"><Users className="w-5 h-5 text-accent-red" /></div>
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-tight mb-1 text-white">Everyone Welcome</h4>
                      <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest">A cut for everyone</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square glass-card p-3 grayscale group overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=1000&auto=format&fit=crop" 
                  alt="Barber detailing" 
                  className="w-full h-full object-cover rounded-2xl border border-white/5 group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute -bottom-10 -right-4 md:-right-10 bg-white text-midnight p-10 rounded-3xl shadow-2xl max-w-xs hidden sm:block border border-white/10">
                <span className="font-display text-5xl font-black block mb-2 tracking-tighter">1K+</span>
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-40">Successful transformations</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section id="reviews" className="py-20 md:py-32 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading 
            title="Trusted By Loyal Clients" 
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-10 bg-white text-midnight rounded-3xl border border-white/5 relative group shadow-2xl shadow-accent-blue/5"
              >
                <div className="mb-6 flex gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-midnight fill-midnight" />
                  ))}
                </div>
                <p className="text-lg italic font-medium leading-relaxed mb-8">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-4 pt-6 border-t border-midnight/5">
                  <div className="w-10 h-10 rounded-full bg-midnight/5 flex items-center justify-center font-bold text-xs">
                    {review.name[0]}
                  </div>
                  <div>
                    <h5 className="font-black text-[10px] uppercase tracking-widest opacity-40">— {review.name}</h5>
                    <span className="text-[8px] text-midnight/20 uppercase font-bold tracking-widest">Verified Customer</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING CTA */}
      <section className="py-20 md:py-32 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-neutral-900/40 p-8 md:p-20 relative overflow-hidden rounded-3xl border border-white/5 shadow-2xl">
            <div className="accent-glow-blue opacity-30" />
            
            <div className="relative z-10 max-w-3xl">
              <h2 className="font-display text-4xl md:text-6xl font-black uppercase tracking-tight mb-6 leading-none">
                Ready For Your Next Clean Cut?
              </h2>
              <p className="text-lg md:text-xl text-neutral-400 mb-10 leading-relaxed font-light">
                Book your appointment online and come in with confidence. Consistent, sharp, and professional every single time.
              </p>
              
              <div className="flex flex-wrap gap-4 items-center">
                <a 
                  href={BOOKING_URL} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white text-midnight px-8 py-5 rounded-2xl font-bold text-sm uppercase tracking-widest hover:scale-[1.02] transition-all flex items-center gap-2 group shadow-xl shadow-white/10"
                >
                  Book Appointment Now
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <div className="flex gap-4">
                  <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" aria-label="Book by phone or online" className="p-4 bg-neutral-800 rounded-2xl border border-white/10 hover:bg-neutral-700 transition-all">
                    <Phone className="w-5 h-5 text-neutral-400" />
                  </a>
                  <a href="https://www.instagram.com/sams_unisex" target="_blank" rel="noopener noreferrer" aria-label="Open Sam's Unisex Instagram" className="p-4 bg-neutral-800 rounded-2xl border border-white/10 hover:bg-neutral-700 transition-all">
                    <Instagram className="w-5 h-5 text-neutral-400" />
                  </a>
                  <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" aria-label="Confirm location through booking" className="p-4 bg-neutral-800 rounded-2xl border border-white/10 hover:bg-neutral-700 transition-all">
                    <MapPin className="w-5 h-5 text-neutral-400" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST SYSTEM */}
      <section className="py-20 md:py-32 bg-[#050505] border-y border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-accent-red mb-4 block">Client flow</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold uppercase tracking-tighter mb-6">
                Built For Regulars
              </h2>
              <p className="text-neutral-500 leading-relaxed mb-8">
                From the first tap to the final clean finish, the page now pushes visitors toward one clear action: book the chair and arrive confident.
              </p>
              <div className="flex items-center gap-4">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <Smartphone className="w-6 h-6 text-neutral-400" />
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <Calendar className="w-6 h-6 text-neutral-400" />
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <Instagram className="w-6 h-6 text-neutral-400" />
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {TRUST_POINTS.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-neutral-900/40 rounded-xl border border-white/5 text-[10px] uppercase tracking-widest font-bold text-neutral-400">
                    <CheckCircle2 className="w-4 h-4 text-accent-blue" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 border-t border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="lg:col-span-1">
              <h3 className="font-display text-2xl font-black uppercase tracking-tighter mb-6">Sam's Unisex</h3>
              <p className="text-sm text-white/40 leading-relaxed mb-8">
                Sharp fades, clean cuts, trusted experience. A local grooming establishment dedicated to consistency and master-level results.
              </p>
              <div className="flex gap-4">
                <a href="https://www.instagram.com/sams_unisex" target="_blank" rel="noopener noreferrer" aria-label="Open Instagram" className="text-white/40 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" aria-label="Open booking page" className="text-white/40 hover:text-white transition-colors"><Calendar className="w-5 h-5" /></a>
              </div>
            </div>
            
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-500 mb-6">Navigation</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#services" className="text-neutral-400 hover:text-white transition-colors">Services</a></li>
                <li><a href="#gallery" className="text-neutral-400 hover:text-white transition-colors">Fresh Cuts</a></li>
                <li><a href="#reviews" className="text-neutral-400 hover:text-white transition-colors">Client Reviews</a></li>
                <li><a href={BOOKING_URL} className="text-neutral-400 hover:text-white transition-colors">Booking Link</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-500 mb-6">Location & Hours</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex gap-3 items-start">
                  <MapPin className="w-4 h-4 text-neutral-600 shrink-0" />
                  <span className="text-neutral-400">Book online to confirm the latest address and availability.</span>
                </li>
                <li className="flex gap-3 items-start">
                  <Clock className="w-4 h-4 text-neutral-600 shrink-0" />
                  <div className="text-neutral-400">
                    <p>Mon - Fri: 9:00 - 18:00</p>
                    <p>Sat: 9:00 - 17:00</p>
                    <p>Sun: Closed</p>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-500 mb-6">Quick Actions</h4>
              <a 
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer" 
                className="w-full bg-white text-midnight p-4 flex items-center justify-center rounded-2xl font-bold text-xs uppercase tracking-widest mb-4 hover:bg-neutral-200 transition-all shadow-lg shadow-white/5"
              >
                Book Appointment
              </a>
              <p className="text-[10px] text-center text-neutral-600 uppercase tracking-widest font-bold italic">
                Trusted by 1000+ clients
              </p>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <span className="text-[10px] uppercase tracking-widest text-neutral-600 font-bold">
              © 2026 Sam's Unisex Salon. All rights reserved.
            </span>
            <div className="flex gap-8 text-[10px] uppercase tracking-widest text-neutral-600 font-bold">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Online booking</a>
              <a href="https://www.instagram.com/sams_unisex" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
