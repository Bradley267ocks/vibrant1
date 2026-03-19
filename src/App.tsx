import React, { useState, useEffect } from 'react';
import { 
  MessageCircle, 
  Layout, 
  Bot, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Menu, 
  X, 
  ChevronDown, 
  Smartphone, 
  Zap, 
  Globe, 
  Headphones,
  Instagram,
  Facebook,
  Twitter,
  Mail,
  Phone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { LiveAudioChat } from './LiveAudioChat';

const WHATSAPP_NUMBER = "+27645192556";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}`;

const projects = [
  {
    title: "Business Website",
    image: "https://i.ibb.co/gFwH0hNk/Chat-GPT-Image-Mar-19-2026-06-20-12-PM.png",
    category: "Home care"
  },
  {
    title: "Car Care",
    image: "https://i.ibb.co/MxJKwW11/Gemini-Generated-Image-8i0bv08i0bv08i0b.png",
    category: "Detailing"
  },
  {
    title: "Electrical",
    image: "https://i.ibb.co/Tp34Sk1/Gemini-Generated-Image-wx6rtowx6rtowx6r.png",
    category: "Home Improvment"
  },
  {
    title: "Pool Care",
    image: "https://i.ibb.co/Lh8kpzDF/Opera-Snapshot-2026-03-19-173306-www-prestigepoolscare-co-za.png",
    category: "Service"
  },
  {
    title: "Garden Service",
    image: "https://i.ibb.co/d4By0kxD/Gemini-Generated-Image-m4mj90m4mj90m4mj.png",
    category: "Content"
  },
  {
    title: "Construction",
    image: "https://i.ibb.co/Fk096S3F/Gemini-Generated-Image-hpcca0hpcca0hpcc.png",
    category: "Services"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <a href="#" className="text-2xl font-bold tracking-tighter flex items-center gap-2">
            <div className="w-8 h-8 bg-neon-green rounded-lg flex items-center justify-center">
              <Zap className="text-black w-5 h-5" />
            </div>
            VIBRANT
          </a>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm font-medium hover:text-neon-green transition-colors">Services</a>
            <a href="#how-it-works" className="text-sm font-medium hover:text-neon-green transition-colors">How It Works</a>
            <a href="#pricing" className="text-sm font-medium hover:text-neon-green transition-colors">Pricing</a>
            <a href="#portfolio" className="text-sm font-medium hover:text-neon-green transition-colors">Portfolio</a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-neon-green text-black px-6 py-2 rounded-full text-sm font-bold glow-button">
              Get Started
            </a>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-xl font-medium">Services</a>
              <a href="#how-it-works" onClick={() => setIsMenuOpen(false)} className="text-xl font-medium">How It Works</a>
              <a href="#pricing" onClick={() => setIsMenuOpen(false)} className="text-xl font-medium">Pricing</a>
              <a href="#portfolio" onClick={() => setIsMenuOpen(false)} className="text-xl font-medium">Portfolio</a>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-neon-green text-black px-8 py-4 rounded-full text-lg font-bold">
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-neon-green/5 blur-[120px] rounded-full -z-10" />
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-neon-green text-xs font-bold uppercase tracking-widest mb-6">
              South Africa's Fastest Web Agency
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 max-w-4xl mx-auto leading-[1.1]">
              Get Your Business Online in <span className="text-neon-green">48 Hours</span> – From R1000
            </h1>
            <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
              Professional, high-converting websites built for local South African businesses. Fast, affordable, and mobile-ready.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-neon-green text-black px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 glow-button">
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </a>
              <a href="#pricing" className="w-full sm:w-auto bg-white/5 border border-white/10 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all">
                View Packages
              </a>
            </div>
          </motion.div>

          {/* Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-20 relative max-w-5xl mx-auto"
          >
            <div className="relative z-10 rounded-2xl border border-white/10 bg-white/5 p-2 backdrop-blur-sm shadow-2xl overflow-hidden">
              <img 
                src="https://i.ibb.co/MkQKdCMJ/mockup-descktop.png" 
                alt="Website Mockup" 
                className="rounded-xl w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Phone Mockup */}
            <div className="absolute -bottom-10 -right-4 md:-right-10 w-32 md:w-48 z-20 rounded-3xl border-4 border-black bg-black p-1 shadow-2xl overflow-hidden hidden sm:block">
              <img 
                src="https://i.ibb.co/dsJ8G6mK/1000416693.png" 
                alt="Mobile Mockup" 
                className="rounded-2xl w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white/[0.02]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Services</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Everything you need to grow your digital presence in South Africa.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Layout className="w-8 h-8 text-neon-green" />,
                title: "Website Design",
                desc: "Modern, mobile-friendly websites that look great on any device and turn visitors into customers."
              },
              {
                icon: <Bot className="w-8 h-8 text-neon-green" />,
                title: "AI Chatbots",
                desc: "Automate your customer replies and bookings with intelligent AI that works for you 24/7."
              },
              {
                icon: <ShieldCheck className="w-8 h-8 text-neon-green" />,
                title: "Hosting & Support",
                desc: "Fast, secure local hosting with dedicated South African support whenever you need help."
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-8 rounded-2xl bg-white/5 border border-white/10 neon-border"
              >
                <div className="mb-6">{service.icon}</div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">How It Works</h2>
            <p className="text-gray-400">Your journey to a professional website in 3 simple steps.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-white/5 -translate-y-1/2 z-0" />
            
            {[
              {
                num: "01",
                title: "Contact Us",
                desc: "Send us a message on WhatsApp to discuss your business needs and goals."
              },
              {
                num: "02",
                title: "We Build",
                desc: "Our team designs and develops your custom website with speed and precision."
              },
              {
                num: "03",
                title: "Go Live",
                desc: "We launch your site in 48 hours, ready to attract and convert new customers."
              }
            ].map((step, i) => (
              <div key={i} className="relative z-10 text-center">
                <div className="w-16 h-16 bg-black border-2 border-neon-green rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold text-neon-green shadow-[0_0_15px_rgba(57,255,20,0.3)]">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold mb-4">{step.title}</h3>
                <p className="text-gray-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-white/[0.02]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Simple Pricing</h2>
            <p className="text-gray-400">Transparent packages with no hidden costs.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "Starter Website",
                price: "1000",
                features: ["1 Page Design", "Mobile Friendly", "Contact Form", "Basic SEO", "48h Turnaround"],
                popular: false
              },
              {
                name: "Business Website",
                price: "2500",
                features: ["Up to 5 Pages", "Custom Design", "WhatsApp Integration", "Advanced SEO", "Google Maps Setup"],
                popular: true
              },
              {
                name: "Pro Website",
                price: "4000+",
                features: ["Unlimited Pages", "E-commerce Ready", "AI Chatbot Setup", "Custom Functionality", "Priority Support"],
                popular: false
              }
            ].map((pkg, i) => (
              <div key={i} className={`p-8 rounded-3xl border ${pkg.popular ? 'border-neon-green bg-neon-green/5' : 'border-white/10 bg-white/5'} flex flex-col relative`}>
                {pkg.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-neon-green text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold">R{pkg.price}</span>
                  <span className="text-gray-400 text-sm">once-off</span>
                </div>
                <ul className="space-y-4 mb-8 flex-grow">
                  {pkg.features.map((feat, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-neon-green" />
                      {feat}
                    </li>
                  ))}
                </ul>
                <a href={WHATSAPP_LINK} className={`w-full py-4 rounded-xl font-bold text-center transition-all ${pkg.popular ? 'bg-neon-green text-black glow-button' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                  Choose {pkg.name}
                </a>
              </div>
            ))}
          </div>
          <p className="text-center mt-12 text-gray-500 text-sm">
            * All packages require local hosting & support at <span className="text-white font-bold">R300/month</span>.
          </p>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-8">Why South African Businesses Choose Us</h2>
              <div className="space-y-6">
                {[
                  { title: "Affordable Pricing", desc: "High-end quality at a fraction of agency costs." },
                  { title: "Fast Turnaround", desc: "We get you online in just 48 hours, not weeks." },
                  { title: "Mobile-First Design", desc: "Optimized for the way South Africans browse the web." },
                  { title: "AI Automation", desc: "Cutting-edge tools to help you scale your business." },
                  { title: "Local Support", desc: "Real South Africans helping you every step of the way." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="mt-1">
                      <CheckCircle2 className="w-6 h-6 text-neon-green" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                      <p className="text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-neon-green/10 blur-[100px] rounded-full" />
              <div className="grid grid-cols-2 gap-4 relative z-10">
                <div className="space-y-4">
                  <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                    <Smartphone className="w-10 h-10 text-neon-green mb-4" />
                    <h5 className="font-bold">Mobile Ready</h5>
                  </div>
                  <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                    <Zap className="w-10 h-10 text-neon-green mb-4" />
                    <h5 className="font-bold">Ultra Fast</h5>
                  </div>
                </div>
                <div className="space-y-4 mt-8">
                  <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                    <Globe className="w-10 h-10 text-neon-green mb-4" />
                    <h5 className="font-bold">SEO Optimized</h5>
                  </div>
                  <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                    <Headphones className="w-10 h-10 text-neon-green mb-4" />
                    <h5 className="font-bold">24/7 Support</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 bg-white/[0.02]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Work</h2>
            <p className="text-gray-400">A glimpse at some of the websites we've built recently.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative rounded-2xl overflow-hidden aspect-video bg-white/5 border border-white/10 shadow-lg"
              >
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center backdrop-blur-[2px]">
                  <div className="text-center p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-neon-green text-xs font-bold uppercase tracking-widest mb-2 block">
                      {project.category}
                    </span>
                    <h4 className="text-2xl font-bold mb-6 text-white">{project.title}</h4>
                    <button className="bg-neon-green text-black px-6 py-2 rounded-full text-sm font-bold glow-button">
                      View Project
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-400">Got questions? We've got answers.</p>
          </div>

          <div className="space-y-4">
            {[
              { q: "How long does it really take?", a: "For our Starter and Business packages, we guarantee a first draft within 48 hours of receiving your content and deposit." },
              { q: "Do I own my website?", a: "Yes, 100%. Once the final payment is made, the website and its content belong entirely to you." },
              { q: "What is the monthly R300 for?", a: "This covers high-speed local hosting, security updates, daily backups, and ongoing technical support for your site." },
              { q: "Can I update the site myself?", a: "Absolutely! We build on user-friendly platforms and provide basic training so you can make simple changes yourself." },
              { q: "Do you offer email addresses?", a: "Yes, our hosting packages include professional business email addresses (e.g., info@yourbusiness.co.za)." }
            ].map((faq, i) => (
              <FAQItem key={i} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-neon-green/5 -z-10" />
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-green to-transparent" />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to Get Your Business Online?</h2>
              <p className="text-gray-400 text-lg mb-12 max-w-xl mx-auto">
                Join hundreds of South African businesses growing their digital footprint with Vibrant Web Solutions.
              </p>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-neon-green text-black px-10 py-5 rounded-full font-bold text-xl glow-button">
                <MessageCircle className="w-6 h-6" />
                Chat on WhatsApp Now
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <a href="#" className="text-2xl font-bold tracking-tighter flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-neon-green rounded-lg flex items-center justify-center">
                  <Zap className="text-black w-5 h-5" />
                </div>
                VIBRANT
              </a>
              <p className="text-gray-400 max-w-sm mb-8">
                Empowering South African businesses with fast, affordable, and high-quality web design solutions.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-neon-green hover:text-black transition-all">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-neon-green hover:text-black transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-neon-green hover:text-black transition-all">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-6">Contact Us</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-gray-400">
                  <Phone className="w-4 h-4 text-neon-green" />
                  +27 64 519 2556
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <Mail className="w-4 h-4 text-neon-green" />
                  ocksbradley706@gmail.com
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4">
                <li><a href="#services" className="text-gray-400 hover:text-neon-green transition-colors">Services</a></li>
                <li><a href="#pricing" className="text-gray-400 hover:text-neon-green transition-colors">Pricing</a></li>
                <li><a href="#portfolio" className="text-gray-400 hover:text-neon-green transition-colors">Portfolio</a></li>
                <li><a href="#" className="text-gray-400 hover:text-neon-green transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>© 2026 Vibrant Web Solutions. All rights reserved.</p>
            <p>Built with ❤️ in South Africa</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href={WHATSAPP_LINK} 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 group"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-black px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-xl">
          Chat with us!
        </span>
      </a>

      {/* Live Audio Chat */}
      <LiveAudioChat />
    </div>
  );
}

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-white/10 rounded-2xl overflow-hidden bg-white/5">
      <button 
        className="w-full p-6 flex items-center justify-between text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-bold">{question}</span>
        <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-6 pt-0 text-gray-400 leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
