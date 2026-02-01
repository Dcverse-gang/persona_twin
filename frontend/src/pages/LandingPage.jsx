import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  Shield, 
  Eye, 
  DollarSign, 
  Zap, 
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Check,
  Star
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const LOGO_URL = "https://customer-assets.emergentagent.com/job_2b8d7f47-55ae-4151-928e-91c66ed8b422/artifacts/vbb2gy51_WhatsApp%20Image%202026-02-01%20at%2022.53.20.jpeg";

// Navbar Component
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "nav-sticky border-b border-gray-100" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3" data-testid="logo-link">
            <img src={LOGO_URL} alt="CloneOS" className="h-8 w-auto" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="font-mono text-sm uppercase tracking-wider text-gray-600 hover:text-black transition-colors" data-testid="nav-features">
              Features
            </a>
            <a href="#how-it-works" className="font-mono text-sm uppercase tracking-wider text-gray-600 hover:text-black transition-colors" data-testid="nav-how-it-works">
              How it Works
            </a>
            <a href="#testimonials" className="font-mono text-sm uppercase tracking-wider text-gray-600 hover:text-black transition-colors" data-testid="nav-testimonials">
              Testimonials
            </a>
            <a href="#faq" className="font-mono text-sm uppercase tracking-wider text-gray-600 hover:text-black transition-colors" data-testid="nav-faq">
              FAQ
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link 
              to="/login" 
              className="font-mono text-sm uppercase tracking-wider text-gray-600 hover:text-black transition-colors"
              data-testid="nav-login"
            >
              Login
            </Link>
            <Link 
              to="/signup" 
              className="retro-btn retro-btn-primary"
              data-testid="nav-signup"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-6 border-t border-gray-100" data-testid="mobile-menu">
            <div className="flex flex-col gap-4">
              <a href="#features" className="font-mono text-sm uppercase tracking-wider py-2">Features</a>
              <a href="#how-it-works" className="font-mono text-sm uppercase tracking-wider py-2">How it Works</a>
              <a href="#testimonials" className="font-mono text-sm uppercase tracking-wider py-2">Testimonials</a>
              <a href="#faq" className="font-mono text-sm uppercase tracking-wider py-2">FAQ</a>
              <div className="flex flex-col gap-3 mt-4">
                <Link to="/login" className="font-mono text-sm uppercase tracking-wider py-2">Login</Link>
                <Link to="/signup" className="retro-btn retro-btn-primary text-center">Get Started</Link>
              </div>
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
    <section 
      className="min-h-screen flex items-center justify-center pt-20 hero-gradient grain-overlay"
      data-testid="hero-section"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="animate-fade-in">
            <p className="font-mono text-sm uppercase tracking-widest text-gray-500 mb-6" data-testid="hero-tagline">
              Your Digital Twin Platform
            </p>
            <h1 className="font-mono text-5xl md:text-7xl font-bold tracking-tighter leading-[0.9] mb-8" data-testid="hero-title">
              Own Your
              <br />
              <span className="iridescent-text">AI Likeness</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-10 max-w-lg" data-testid="hero-description">
              Create, control, and monetize your AI clone with complete transparency. 
              Scale your presence while you sleep.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/signup" 
                className="retro-btn retro-btn-primary flex items-center justify-center gap-2 glitch-hover"
                data-testid="hero-cta-primary"
              >
                Start Creating <ArrowRight size={16} />
              </Link>
              <Link 
                to="/waitlist" 
                className="retro-btn retro-btn-secondary flex items-center justify-center gap-2"
                data-testid="hero-cta-secondary"
              >
                Join Waitlist
              </Link>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative animate-fade-in-delay-2">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1676542592529-f19af3c3e856?w=600&h=700&fit=crop"
                alt="AI Portrait"
                className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-500"
                data-testid="hero-image"
              />
              {/* Floating stats */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 border border-gray-200 shadow-lg animate-float">
                <p className="font-mono text-xs uppercase tracking-wider text-gray-500">Active Clones</p>
                <p className="font-mono text-3xl font-bold">12,847</p>
              </div>
              <div className="absolute -top-6 -right-6 bg-black text-white p-4 animate-float" style={{ animationDelay: '0.5s' }}>
                <p className="font-mono text-xs uppercase tracking-wider text-gray-400">Revenue Generated</p>
                <p className="font-mono text-3xl font-bold">$2.4M+</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-16">
          <a href="#features" className="animate-bounce">
            <ChevronDown size={32} className="text-gray-400" />
          </a>
        </div>
      </div>
    </section>
  );
};

// Features Section
const Features = () => {
  const features = [
    {
      icon: Shield,
      title: "Full Transparency",
      description: "Know exactly where, when, and how your AI clone is used. Complete audit trails and consent management.",
      size: "large"
    },
    {
      icon: Eye,
      title: "Total Visibility",
      description: "Real-time dashboard showing all clone interactions.",
      size: "small"
    },
    {
      icon: DollarSign,
      title: "Earn Passively",
      description: "Monetize every interaction. Set your rates, collect royalties automatically.",
      size: "small"
    },
    {
      icon: Zap,
      title: "Scale Infinitely",
      description: "Your clone can be everywhere at once. Engage millions simultaneously without lifting a finger.",
      size: "large"
    }
  ];

  return (
    <section id="features" className="py-24 md:py-32 bg-[#F4F4F0]" data-testid="features-section">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-16">
          <p className="font-mono text-sm uppercase tracking-widest text-gray-500 mb-4">Features</p>
          <h2 className="font-mono text-4xl md:text-5xl font-bold tracking-tight">
            Control Your <span className="iridescent-text">Digital Self</span>
          </h2>
        </div>

        <div className="bento-grid">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`retro-card p-8 md:p-12 ${
                feature.size === "large" ? "bento-item-large" : "bento-item-small"
              } animate-fade-in`}
              style={{ animationDelay: `${index * 0.1}s` }}
              data-testid={`feature-card-${index}`}
            >
              <feature.icon size={32} className="mb-6" strokeWidth={1.5} />
              <h3 className="font-mono text-xl md:text-2xl font-semibold mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// How It Works Section
const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      title: "Create Your Clone",
      description: "Upload your likeness data - voice samples, images, and personality traits. Our AI builds your digital twin."
    },
    {
      number: "02",
      title: "Set Your Terms",
      description: "Define how your clone can be used. Set pricing, approve use cases, and establish boundaries."
    },
    {
      number: "03",
      title: "Go Live & Earn",
      description: "Deploy your clone across platforms. Track usage, collect earnings, and scale your presence."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 md:py-32" data-testid="how-it-works-section">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-16">
          <p className="font-mono text-sm uppercase tracking-widest text-gray-500 mb-4">Process</p>
          <h2 className="font-mono text-4xl md:text-5xl font-bold tracking-tight">
            How It <span className="iridescent-text">Works</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="relative animate-fade-in"
              style={{ animationDelay: `${index * 0.15}s` }}
              data-testid={`step-${index}`}
            >
              <div className="mb-6">
                <span className="font-mono text-6xl md:text-7xl font-bold text-gray-100">{step.number}</span>
              </div>
              <h3 className="font-mono text-xl md:text-2xl font-semibold mb-4">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.description}</p>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 right-0 translate-x-1/2">
                  <ArrowRight size={24} className="text-gray-300" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Testimonials Section
const Testimonials = () => {
  const testimonials = [
    {
      quote: "CloneOS gave me back my time. My AI clone handles fan interactions 24/7 while I focus on creating new content.",
      author: "Alex Rivera",
      role: "Content Creator, 2M+ followers"
    },
    {
      quote: "The transparency features are game-changing. I know exactly how my likeness is being used and I'm in complete control.",
      author: "Jordan Chen",
      role: "Professional Speaker"
    },
    {
      quote: "I've earned more from my AI clone in 6 months than I did from traditional appearances in 2 years.",
      author: "Morgan Blake",
      role: "Influencer & Entrepreneur"
    }
  ];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-[#F4F4F0]" data-testid="testimonials-section">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-16">
          <p className="font-mono text-sm uppercase tracking-widest text-gray-500 mb-4">Testimonials</p>
          <h2 className="font-mono text-4xl md:text-5xl font-bold tracking-tight">
            Trusted by <span className="iridescent-text">Creators</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white p-8 border-l-2 border-black animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
              data-testid={`testimonial-${index}`}
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="#000" strokeWidth={0} />
                ))}
              </div>
              <p className="text-lg mb-6 leading-relaxed">"{testimonial.quote}"</p>
              <div>
                <p className="font-mono font-semibold">{testimonial.author}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// FAQ Section
const FAQ = () => {
  const faqs = [
    {
      question: "How does CloneOS protect my likeness?",
      answer: "CloneOS uses advanced AI watermarking and blockchain-based verification to ensure your clone is always traceable. Every interaction is logged, and you maintain full control over usage permissions."
    },
    {
      question: "What can my AI clone do?",
      answer: "Your clone can engage in conversations, create personalized content, conduct virtual meetings, and represent you across digital platforms - all while maintaining your unique voice and personality."
    },
    {
      question: "How do I earn money with my clone?",
      answer: "Set your own rates for different interaction types. Earnings are automatically collected through smart contracts and deposited directly to your account. You can also license your clone for specific campaigns."
    },
    {
      question: "Can I control where my clone appears?",
      answer: "Absolutely. You approve every platform and use case. Our consent management system lets you whitelist or blacklist specific applications, brands, or content types."
    },
    {
      question: "Is my data secure?",
      answer: "Your likeness data is encrypted and stored securely. We never sell or share your data. You can delete your clone and all associated data at any time."
    }
  ];

  return (
    <section id="faq" className="py-24 md:py-32" data-testid="faq-section">
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <div className="mb-16 text-center">
          <p className="font-mono text-sm uppercase tracking-widest text-gray-500 mb-4">FAQ</p>
          <h2 className="font-mono text-4xl md:text-5xl font-bold tracking-tight">
            Got <span className="iridescent-text">Questions?</span>
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="border border-gray-200 px-6 bg-white"
              data-testid={`faq-item-${index}`}
            >
              <AccordionTrigger className="font-mono text-left py-6 hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

// CTA Section
const CTA = () => {
  return (
    <section className="py-24 md:py-32 bg-black text-white" data-testid="cta-section">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <h2 className="font-mono text-4xl md:text-6xl font-bold tracking-tight mb-8">
          Ready to Create Your <span className="iridescent-text">Digital Twin?</span>
        </h2>
        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
          Join thousands of creators who are scaling their presence and earning while they sleep.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to="/signup" 
            className="retro-btn bg-white text-black hover:bg-gray-100 flex items-center justify-center gap-2 glitch-hover"
            data-testid="cta-signup"
          >
            Get Started Free <ArrowRight size={16} />
          </Link>
          <Link 
            to="/waitlist" 
            className="retro-btn border border-gray-700 text-white hover:bg-gray-900 flex items-center justify-center gap-2"
            data-testid="cta-waitlist"
          >
            Contact Sales
          </Link>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="py-16 border-t border-gray-200" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <img src={LOGO_URL} alt="CloneOS" className="h-8 w-auto mb-6" />
            <p className="text-gray-600 max-w-sm">
              The platform for creating, controlling, and monetizing your AI likeness with complete transparency.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="font-mono text-sm uppercase tracking-wider mb-4">Product</p>
            <ul className="space-y-3">
              <li><a href="#features" className="text-gray-600 hover:text-black transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="text-gray-600 hover:text-black transition-colors">How It Works</a></li>
              <li><a href="#faq" className="text-gray-600 hover:text-black transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-sm uppercase tracking-wider mb-4">Company</p>
            <ul className="space-y-3">
              <li><Link to="/waitlist" className="text-gray-600 hover:text-black transition-colors">Contact</Link></li>
              <li><a href="#" className="text-gray-600 hover:text-black transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-600 hover:text-black transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-mono text-sm text-gray-500">
            © {new Date().getFullYear()} CloneOS. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-black transition-colors">
              Twitter
            </a>
            <a href="#" className="text-gray-500 hover:text-black transition-colors">
              LinkedIn
            </a>
            <a href="#" className="text-gray-500 hover:text-black transition-colors">
              Discord
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main Landing Page
export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}
