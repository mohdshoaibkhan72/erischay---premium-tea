import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ShoppingBag, Leaf, Mountain, Flame, Ban, ArrowRight, Instagram, Facebook, Twitter, MapPin, Mail, Phone, ArrowUp, Plus, Minus, ChevronDown, ChevronUp, Trash2, CheckCircle, Calendar, Send, Loader2, Sparkles, Eye, Heart } from 'lucide-react';
import { PRODUCTS, NAV_ITEMS, TESTIMONIALS, PROCESS_STEPS, JOURNAL_POSTS, FAQS, CATEGORIES } from './constants';
import { Page, TeaProduct, JournalPost } from './types';
import { getTeaRecommendation } from './services/geminiService';

// --- Services ---
// Using imported services

// --- Theme Constants (Centralized for reference, used inline for tailwind) ---
// Primary Dark Text: #1A231E (Deep Forest)
// Secondary Text: #525D56 (Slate Green)
// Primary Accent: #5F6F52 (Sage)
// Background: #F8FAF9 (Misty White)
// Secondary BG: #EFF1EF (Light Mist)
// Footer BG: #111613 (Almost Black Green)

// --- Utility Components ---

const ScrollToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 500) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 z-40 p-4 bg-[#1A231E] text-[#F8FAF9] rounded-full shadow-xl transition-all duration-700 ease-out hover:bg-[#5F6F52] hover:-translate-y-1 border border-white/10 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
      aria-label="Scroll to top"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
};

const ScrollReveal: React.FC<{ children: React.ReactNode; delay?: string }> = ({ children, delay = '0s' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
      style={{ transitionDelay: delay }}
    >
      {children}
    </div>
  );
};

const Toast: React.FC<{ message: string; isVisible: boolean }> = ({ message, isVisible }) => {
  return (
    <div className={`fixed top-24 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}>
      <div className="bg-[#1A231E] text-[#F8FAF9] px-6 py-3 rounded-full shadow-xl flex items-center gap-3 border border-white/10">
        <CheckCircle className="w-5 h-5 text-[#849681]" />
        <span className="font-medium text-sm tracking-wide">{message}</span>
      </div>
    </div>
  );
};

// --- Tea Sommelier Component ---
const TeaSommelier: React.FC = () => {
  const [input, setInput] = useState('');
  const [recommendation, setRecommendation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setRecommendation(null);
    try {
      const result = await getTeaRecommendation(input);
      setRecommendation(result);
    } catch (e) {
      setRecommendation("Ah, something went wrong in the tea gardens. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#F2F4F2] p-8 rounded-2xl shadow-sm border border-[#E2E6E3] max-w-2xl mx-auto my-12 text-center">
      <div className="flex justify-center mb-4 text-[#5F6F52]">
        <Sparkles className="w-8 h-8" />
      </div>
      <h3 className="text-2xl font-serif text-[#1A231E] mb-2">Ask the Erischay Sommelier</h3>
      <p className="text-[#525D56] mb-6 italic">
        "Tell me how you feel, or what the weather is like outside..."
      </p>

      <div className="relative max-w-md mx-auto">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
          placeholder="e.g., It's raining and I feel lazy..."
          className="w-full px-4 py-3 pr-12 rounded-full border border-[#CDD4D0] bg-white focus:outline-none focus:ring-1 focus:ring-[#5F6F52] text-[#1A231E] placeholder:text-[#A6B0AC]"
        />
        <button
          onClick={handleAsk}
          disabled={loading}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-[#5F6F52] text-white rounded-full hover:bg-[#4A5D4F] transition-colors disabled:opacity-50"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        </button>
      </div>

      {recommendation && (
        <div className="mt-6 fade-in-up">
          <div className="inline-block p-6 bg-white rounded-lg border-l-4 border-[#5F6F52] shadow-sm text-left">
            <p className="text-lg font-serif italic text-[#404944] leading-relaxed">
              "{recommendation}"
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

const CartDrawer: React.FC<{ 
  isOpen: boolean; 
  onClose: () => void; 
  cart: { product: TeaProduct; qty: number }[]; 
  onClear: () => void;
  onRemove: (id: string) => void;
}> = ({ isOpen, onClose, cart, onClear, onRemove }) => {
  const [showConfirm, setShowConfirm] = useState(false);
  const total = cart.reduce((acc, item) => acc + (item.product.price * item.qty), 0);

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/40 z-[60] transition-opacity duration-300 backdrop-blur-sm ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#F8FAF9] z-[70] shadow-2xl transform transition-transform duration-500 ease-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 border-b border-[#E2E6E3] flex justify-between items-center bg-white relative">
          <h2 className="font-serif text-2xl text-[#1A231E]">Your Cart</h2>
          <button onClick={onClose} className="p-2 hover:bg-[#F2F4F2] rounded-full transition-colors text-[#525D56]">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Confirmation Overlay */}
        {showConfirm && (
          <div className="absolute inset-0 bg-white/95 z-50 flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-200">
             <h3 className="text-xl font-serif text-[#1A231E] mb-2">Clear your cart?</h3>
             <p className="text-[#525D56] text-sm mb-6">All your selected teas will be removed.</p>
             <div className="flex gap-4">
                <button 
                  onClick={() => setShowConfirm(false)}
                  className="px-6 py-2 border border-[#CDD4D0] rounded-sm text-sm uppercase tracking-wide hover:bg-[#F2F4F2] transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => { onClear(); setShowConfirm(false); }}
                  className="px-6 py-2 bg-[#AB3B3A] text-white rounded-sm text-sm uppercase tracking-wide hover:bg-[#8B2B2A] transition-colors shadow-lg"
                >
                  Yes, Clear
                </button>
             </div>
          </div>
        )}

        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="text-center py-20 opacity-50">
              <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-[#CDD4D0]" />
              <p className="text-lg text-[#525D56]">Your cart is empty.</p>
              <button onClick={onClose} className="mt-4 text-[#5F6F52] underline underline-offset-4">Start Shopping</button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.product.id} className="flex gap-4 items-center">
                <img src={item.product.image} alt={item.product.name} className="w-20 h-20 object-cover rounded-md bg-[#F2F4F2]" />
                <div className="flex-grow">
                  <h4 className="font-serif text-[#1A231E]">{item.product.name}</h4>
                  <p className="text-sm text-[#525D56]">{item.qty} x ₹{item.product.price}</p>
                </div>
                <button 
                  onClick={() => onRemove(item.product.id)}
                  className="p-2 text-[#A6B0AC] hover:text-[#AB3B3A] transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-[#E2E6E3] bg-white space-y-4">
            <div className="flex justify-between items-center text-xl font-serif text-[#1A231E]">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
            <button className="w-full py-4 bg-[#1A231E] text-[#F8FAF9] font-bold uppercase tracking-widest text-sm hover:bg-[#000000] transition-colors rounded-sm">
              Checkout
            </button>
            <button 
              onClick={() => setShowConfirm(true)}
              className="w-full py-2 text-[#525D56] text-xs uppercase tracking-widest hover:text-[#AB3B3A] transition-colors"
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
};

const JournalPostCard: React.FC<{ post: JournalPost }> = ({ post }) => (
  <ScrollReveal>
    <div className="group cursor-pointer flex flex-col h-full">
      <div className="overflow-hidden rounded-md mb-4 aspect-[4/3] relative">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" 
        />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
      </div>
      <div className="flex items-center gap-2 text-xs text-[#5F6F52] uppercase tracking-wide mb-2">
        <Calendar className="w-3 h-3" />
        <span>{post.date}</span>
      </div>
      <h3 className="text-2xl font-serif text-[#1A231E] mb-3 group-hover:text-[#5F6F52] transition-colors leading-tight">{post.title}</h3>
      <p className="text-[#525D56] text-sm leading-relaxed mb-4 flex-grow">{post.excerpt}</p>
      <button className="text-[#1A231E] border-b border-[#CDD4D0] pb-1 w-max text-xs uppercase tracking-widest group-hover:border-[#5F6F52] group-hover:text-[#5F6F52] transition-all">
        Read Article
      </button>
    </div>
  </ScrollReveal>
);

const Navbar: React.FC<{ 
  onNavigate: (page: Page) => void;
  cartCount: number;
  onOpenCart: () => void;
  animateCart: boolean;
}> = ({ onNavigate, cartCount, onOpenCart, animateCart }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ease-in-out ${scrolled ? 'bg-[#F8FAF9]/95 backdrop-blur-md shadow-md py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div 
          onClick={() => onNavigate(Page.HOME)} 
          className="cursor-pointer flex items-center gap-2 group"
        >
          <span className={`font-serif text-2xl font-bold tracking-widest transition-colors duration-300 ${scrolled ? 'text-[#1A231E] logo-animate' : 'text-[#1A231E] md:text-[#F8FAF9]'} group-hover:text-[#5F6F52]`}>
            ERISCHAY
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 items-center">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              onClick={() => onNavigate(item.page)}
              className={`text-sm tracking-wide uppercase transition-all duration-300 relative group
                ${scrolled ? 'text-[#404944] hover:text-[#5F6F52]' : 'text-[#F8FAF9]/90 hover:text-white'}`}
            >
              {item.label}
              <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-[#5F6F52] transition-all duration-300 group-hover:w-full opacity-0 group-hover:opacity-100`}></span>
            </button>
          ))}
          <button 
            onClick={onOpenCart}
            className={`relative p-2 transition-all duration-300 ${animateCart ? 'scale-125 rotate-12' : 'scale-100'} ${scrolled ? 'text-[#404944] hover:text-[#5F6F52]' : 'text-[#F8FAF9] hover:text-white'}`}
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#AB3B3A] text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full shadow-sm animate-pulse">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className={`md:hidden ${scrolled ? 'text-[#1A231E]' : 'text-[#F8FAF9]'}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#F8FAF9] shadow-lg md:hidden flex flex-col items-center py-8 gap-6 border-t border-[#E2E6E3] animate-in slide-in-from-top-2 duration-300">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                onNavigate(item.page);
                setMobileMenuOpen(false);
              }}
              className="text-lg font-serif text-[#1A231E]"
            >
              {item.label}
            </button>
          ))}
          <button onClick={() => { onOpenCart(); setMobileMenuOpen(false); }} className="flex items-center gap-2 text-[#1A231E] font-bold">
            <ShoppingBag className="w-5 h-5" /> Cart ({cartCount})
          </button>
        </div>
      )}
    </nav>
  );
};

const DiscountBanner = () => (
  <section className="bg-[#1A231E] py-16 px-6 relative overflow-hidden border-t border-[#2A332E]">
    <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
       <div className="absolute top-1/2 left-10 w-64 h-64 bg-[#5F6F52] rounded-full blur-[100px]"></div>
       <div className="absolute bottom-0 right-10 w-96 h-96 bg-[#849681] rounded-full blur-[120px]"></div>
    </div>
    
    <div className="max-w-4xl mx-auto text-center relative z-10">
      <span className="text-[#849681] uppercase tracking-[0.2em] text-xs font-bold mb-4 block">Welcome to the family</span>
      <h2 className="font-serif text-3xl md:text-5xl text-[#F8FAF9] mb-6">15% Off Your First Harvest</h2>
      <p className="text-[#A6B0AC] mb-10 text-lg font-light max-w-xl mx-auto">
        Join our community of slow-living enthusiasts. Receive brewing guides, early access to new flushes, and a welcome gift.
      </p>
      
      <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
        <input 
          type="email" 
          placeholder="Enter your email address" 
          className="flex-grow px-6 py-4 bg-[#F8FAF9]/10 text-[#F8FAF9] border border-[#F8FAF9]/20 rounded-sm focus:outline-none focus:border-[#5F6F52] placeholder:text-[#525D56] transition-colors" 
        />
        <button className="px-8 py-4 bg-[#F8FAF9] text-[#1A231E] uppercase tracking-widest text-xs font-bold hover:bg-[#5F6F52] hover:text-[#F8FAF9] transition-all duration-300 rounded-sm whitespace-nowrap shadow-lg">
          Claim Offer
        </button>
      </div>
      <p className="text-[#525D56] text-xs mt-6">By subscribing, you agree to our privacy policy. No spam, ever.</p>
    </div>
  </section>
);

const Footer = () => (
  <footer id="contact" className="bg-[#111613] text-[#A6B0AC] py-16">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div>
          <h3 className="font-serif text-2xl text-[#E2E6E3] mb-4 tracking-widest">ERISCHAY</h3>
          <p className="text-sm leading-relaxed opacity-80 mb-6">
            Chai jo sirf pi jati nahi, mehsoos hoti hai. <br/>
            From the hills to your heart, slowly steeped.
          </p>
          <div className="flex gap-4">
            <Instagram className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
            <Facebook className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
            <Twitter className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
        
        <div>
          <h4 className="font-bold text-[#E2E6E3] mb-4 uppercase text-xs tracking-wider">Shop</h4>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white cursor-pointer transition-colors">All Teas</li>
            <li className="hover:text-white cursor-pointer transition-colors">Gift Boxes</li>
            <li className="hover:text-white cursor-pointer transition-colors">Accessories</li>
            <li className="hover:text-white cursor-pointer transition-colors">Subscriptions</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-[#E2E6E3] mb-4 uppercase text-xs tracking-wider">Company</h4>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white cursor-pointer transition-colors">Our Story</li>
            <li className="hover:text-white cursor-pointer transition-colors">Journal</li>
            <li className="hover:text-white cursor-pointer transition-colors">Sustainability</li>
            <li className="hover:text-white cursor-pointer transition-colors">Contact</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-[#E2E6E3] mb-4 uppercase text-xs tracking-wider">Newsletter</h4>
          <p className="text-xs text-[#849681] mb-4">Join our community for brewing tips and new harvest alerts.</p>
          <div className="flex flex-col gap-2">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="bg-[#1A231E] border border-[#404944] text-[#F8FAF9] text-sm px-4 py-3 rounded-sm focus:outline-none focus:border-[#5F6F52] placeholder:text-[#525D56]"
            />
            <button className="bg-[#5F6F52] text-[#F8FAF9] text-xs font-bold uppercase tracking-widest py-3 px-4 rounded-sm hover:bg-[#4A5D4F] transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      
      <div className="pt-8 border-t border-[#1A231E] flex flex-col md:flex-row justify-between items-center text-xs opacity-50 gap-4">
        <p>&copy; {new Date().getFullYear()} Erischay. All rights reserved. Designed with soul.</p>
        <div className="flex gap-4">
           <span className="flex items-center gap-2"><MapPin className="w-3 h-3" /> Darjeeling, India</span>
           <span className="flex items-center gap-2"><Mail className="w-3 h-3" /> hello@erischay.com</span>
        </div>
      </div>
    </div>
  </footer>
);

const Hero: React.FC<{ onExplore: () => void; onStory: () => void }> = ({ onExplore, onStory }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Parallax effect calculations
  const textTranslate = `translateY(${scrollY * 0.4}px)`;
  const textOpacity = Math.max(0, 1 - scrollY / 600);

  return (
    <header id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat fixed-bg will-change-transform"
        style={{ 
          // New Hero Image: Misty tea gardens (High Quality)
          backgroundImage: 'url("https://images.unsplash.com/photo-1531969179221-39205560647c?q=80&w=2070&auto=format&fit=crop")',
          transform: `scale(${1 + scrollY * 0.0002}) translateZ(0)` // Subtle zoom on scroll with hardware accel
        }} 
      >
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#F8FAF9]"></div>
      </div>

      <div 
        className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16 will-change-transform"
        style={{ transform: textTranslate, opacity: textOpacity }}
      >
        <p className="text-[#E2E6E3] uppercase tracking-[0.3em] text-sm mb-6 fade-in-up" style={{ animationDelay: '0.1s' }}>
          Premium • Neutral • Authentic
        </p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl text-[#F8FAF9] font-serif font-medium mb-8 leading-tight fade-in-up" style={{ animationDelay: '0.3s' }}>
          Erischay
        </h1>
        <p className="text-xl md:text-2xl text-[#E2E6E3] font-light mb-12 italic fade-in-up" style={{ animationDelay: '0.5s' }}>
          "Chai jo sirf pi jati nahi, mehsoos hoti hai."
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center fade-in-up" style={{ animationDelay: '0.7s' }}>
          <button 
            onClick={onExplore}
            className="px-8 py-4 bg-[#F8FAF9] text-[#1A231E] font-semibold hover:bg-[#EFF1EF] transition-all rounded-sm tracking-widest uppercase text-sm shadow-lg hover:shadow-xl"
          >
            Explore Our Chai
          </button>
          <button 
            onClick={onStory}
            className="px-8 py-4 border border-[#F8FAF9] text-[#F8FAF9] hover:border-[#5F6F52] hover:text-[#F8FAF9] hover:font-bold hover:bg-white/5 transition-all duration-300 rounded-sm tracking-widest uppercase text-sm backdrop-blur-sm"
          >
            Our Story
          </button>
        </div>
      </div>
    </header>
  );
};

const ProductCard: React.FC<{ 
  product: TeaProduct; 
  onClick: () => void; 
  onQuickAdd: (product: TeaProduct) => void;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
}> = ({ product, onClick, onQuickAdd, isWishlisted, onToggleWishlist }) => (
  <ScrollReveal>
    <div 
      className="group cursor-pointer bg-white p-6 rounded-t-full rounded-b-lg shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-700 ease-out border border-[#F2F4F2] h-full flex flex-col relative"
    >
      <div className="relative overflow-hidden rounded-t-full mb-6 aspect-square bg-[#F2F4F2]">
        
        {/* Category Badge - NEW */}
        <div className="absolute top-4 left-4 z-20 bg-[#F8FAF9]/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
           <span className="text-[10px] font-bold tracking-widest uppercase text-[#1A231E]">
             {product.category}
           </span>
        </div>

        {/* Image with Zoom and Grayscale */}
        <img 
          src={product.image} 
          alt={product.name} 
          className="object-cover w-full h-full group-hover:scale-110 transition-all duration-1000 ease-out opacity-90 group-hover:opacity-100 grayscale group-hover:grayscale-0"
        />
        
        {/* Steam Effect (CSS only) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
          <div className="absolute top-[30%] left-[50%] w-8 h-24 bg-white/40 blur-3xl rounded-full steam-animation"></div>
        </div>
        
        {/* Hover Overlay with Action Buttons */}
        <div className="absolute inset-0 bg-[#1A231E]/30 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center gap-4">
           {/* Quick Add Button with click feedback */}
           <button 
             onClick={(e) => { e.stopPropagation(); onQuickAdd(product); }}
             className="px-6 py-3 bg-[#F8FAF9] text-[#1A231E] font-bold uppercase tracking-widest text-xs rounded-full hover:bg-[#5F6F52] hover:text-[#F8FAF9] transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 flex items-center gap-2 shadow-lg active:scale-95 active:bg-[#4A5D4F]"
           >
             <ShoppingBag className="w-4 h-4" /> Quick Add
           </button>
           <button 
             onClick={(e) => { e.stopPropagation(); onClick(); }}
             className="px-6 py-3 bg-[#1A231E] text-[#F8FAF9] font-bold uppercase tracking-widest text-xs rounded-full hover:bg-[#000000] transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 flex items-center gap-2 shadow-lg delay-75 active:scale-95"
           >
             <Eye className="w-4 h-4" /> View Details
           </button>
        </div>
      </div>

      {/* Wishlist Button */}
      <button 
        onClick={(e) => { e.stopPropagation(); onToggleWishlist(product.id); }}
        className={`absolute top-4 right-4 z-20 p-2 rounded-full transition-all duration-300 ${isWishlisted ? 'text-[#AB3B3A] bg-white shadow-md scale-100 opacity-100' : 'text-[#F8FAF9] bg-black/20 opacity-0 group-hover:opacity-100 hover:bg-white hover:text-[#AB3B3A] hover:scale-110'}`}
        aria-label="Add to wishlist"
      >
        <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
      </button>
      
      {/* Clicking body also navigates */}
      <div className="text-center flex-grow flex flex-col" onClick={onClick}>
        <p className="text-[#5F6F52] text-xs uppercase tracking-widest mb-2 font-bold">{product.tasteProfile.type}</p>
        <h3 className="text-xl font-serif text-[#1A231E] mb-2">{product.name}</h3>
        <p className="text-[#525D56] text-sm italic mb-4 flex-grow">"{product.tagline}"</p>
        <div className="flex justify-center items-center gap-2 text-[#1A231E] font-semibold mt-auto">
          <span>₹{product.price}</span>
          <span className="text-[#CDD4D0] font-light">|</span>
          <span className="text-[#525D56] text-sm font-normal">{product.weight}</span>
        </div>
        <button className="mt-6 flex items-center justify-center gap-2 px-6 py-3 border border-[#5F6F52] text-[#5F6F52] text-xs uppercase tracking-widest font-bold hover:bg-[#5F6F52] hover:text-white transition-all duration-300 rounded-full w-max mx-auto group-hover:shadow-md active:scale-95">
          View Details <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  </ScrollReveal>
);

const ProductDetail: React.FC<{ 
  product: TeaProduct; 
  onBack: () => void; 
  onAddToCart: (product: TeaProduct, qty: number) => void 
}> = ({ product, onBack, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [bounce, setBounce] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    // Trigger bounce once on mount
    const timer = setTimeout(() => setBounce(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-6 max-w-7xl mx-auto fade-in-up">
      <button 
        onClick={onBack}
        className="mb-8 flex items-center gap-2 text-[#525D56] hover:text-[#1A231E] transition-colors uppercase text-xs tracking-widest group"
      >
        <ArrowRight className="rotate-180 w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Collection
      </button>
      
      <div className="grid md:grid-cols-2 gap-16 items-start">
        {/* Image Side */}
        <div className="bg-[#F2F4F2] rounded-2xl overflow-hidden aspect-[4/5] relative sticky top-32 shadow-inner">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>

        {/* Content Side */}
        <div className="space-y-8">
          <div>
            <span className="text-[#5F6F52] font-bold tracking-widest uppercase text-sm">{product.tasteProfile.type} Blend</span>
            <h1 className="text-4xl md:text-5xl font-serif text-[#1A231E] mt-2 mb-4">{product.name}</h1>
            <p className="text-xl text-[#525D56] italic font-light">"{product.tagline}"</p>
            <div className="text-3xl font-serif text-[#1A231E] mt-6">₹{product.price} <span className="text-lg font-sans text-[#A6B0AC] font-normal">/ {product.weight}</span></div>
          </div>

          <p className="text-[#404944] leading-relaxed text-lg">
            {product.description}
          </p>

          <div className="grid grid-cols-2 gap-6 py-6 border-y border-[#E2E6E3]">
            <div>
              <h4 className="font-bold text-[#1A231E] text-sm uppercase mb-2">Taste Notes</h4>
              <div className="flex flex-wrap gap-2">
                {product.tasteProfile.notes.map(note => (
                  <span key={note} className="px-3 py-1 bg-[#F2F4F2] text-[#525D56] text-xs rounded-full">{note}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold text-[#1A231E] text-sm uppercase mb-2">Brewing</h4>
              <p className="text-[#525D56] text-sm">{product.brewMethod.temp} • {product.brewMethod.time}</p>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-[#1A231E] text-sm uppercase mb-2">Ingredients</h4>
            <p className="text-[#525D56] text-sm">{product.ingredients.join(', ')}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4 items-stretch sm:items-center">
            {/* Quantity Selector */}
            <div className="flex items-center justify-between border border-[#CDD4D0] rounded-sm sm:w-auto w-full bg-white">
              <button 
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="px-4 py-4 hover:bg-[#F2F4F2] text-[#404944] transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-4 font-serif text-lg text-[#1A231E] w-12 text-center select-none">{quantity}</span>
              <button 
                onClick={() => setQuantity(q => q + 1)}
                className="px-4 py-4 hover:bg-[#F2F4F2] text-[#404944] transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Add to Cart Button */}
            <button 
              onClick={handleAddToCart}
              className={`flex-1 py-4 px-8 rounded-sm uppercase tracking-widest text-sm font-semibold transition-all duration-300 transform active:scale-95 ${
                added 
                  ? 'bg-[#5F6F52] text-white hover:bg-[#4A5D4F]' 
                  : 'bg-[#1A231E] text-[#F8FAF9] hover:bg-[#000000] hover:shadow-lg'
              } ${bounce ? 'animate-soft-bounce' : ''}`}
            >
              {added ? 'Added to Cart' : 'Add to Cart'}
            </button>
          </div>
          
          <p className="text-xs text-[#A6B0AC] text-center mt-4 sm:text-left">
            Free shipping on orders above ₹999. Crafted with love.
          </p>
        </div>
      </div>
    </div>
  );
};

// --- Main Application Component ---

const App: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<TeaProduct | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [animateCart, setAnimateCart] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  
  // Cart state with LocalStorage persistence
  const [cart, setCart] = useState<{product: TeaProduct; qty: number}[]>(() => {
    try {
      const saved = localStorage.getItem('erischay_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Wishlist state with LocalStorage persistence
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('erischay_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('erischay_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('erischay_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (id: string) => {
    setWishlist(prev => {
      const isWishlisted = prev.includes(id);
      if (isWishlisted) {
        showToast("Removed from Wishlist");
        return prev.filter(item => item !== id);
      } else {
        showToast("Added to Wishlist");
        return [...prev, id];
      }
    });
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 2000);
  };

  const handleProductClick = (product: TeaProduct) => {
    setSelectedProduct(product);
  };

  const addToCart = (product: TeaProduct, qty: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { product, qty }];
    });
    
    // Trigger animations and toast
    setAnimateCart(true);
    setTimeout(() => setAnimateCart(false), 300);
    showToast("Added to Cart!");
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.product.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  const filteredProducts = selectedCategory === "All" 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === selectedCategory);

  const handleNavigation = (page: Page) => {
    if (selectedProduct) {
      setSelectedProduct(null);
      // Allow the view to switch back to home before scrolling
      setTimeout(() => scrollToSection(page), 50);
    } else {
      scrollToSection(page);
    }
  };

  const scrollToSection = (page: Page) => {
    let elementId = 'home';
    switch (page) {
      case Page.HOME: elementId = 'home'; break;
      case Page.COLLECTION: elementId = 'collection'; break;
      case Page.STORY: elementId = 'story'; break;
      case Page.JOURNAL: elementId = 'journal'; break;
      case Page.CONTACT: elementId = 'contact'; break;
      default: elementId = 'home';
    }
    
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (selectedProduct) {
    return (
      <div className="bg-[#F8FAF9] min-h-screen font-sans selection:bg-[#5F6F52] selection:text-white">
        <Navbar 
          onNavigate={handleNavigation} 
          cartCount={cartCount} 
          onOpenCart={() => setCartOpen(true)} 
          animateCart={animateCart}
        />
        <ProductDetail 
          product={selectedProduct} 
          onBack={() => setSelectedProduct(null)} 
          onAddToCart={addToCart} 
        />
        <DiscountBanner />
        <Footer />
        <CartDrawer 
          isOpen={cartOpen} 
          onClose={() => setCartOpen(false)} 
          cart={cart} 
          onClear={clearCart} 
          onRemove={removeFromCart} 
        />
        <Toast message={toastMessage || ""} isVisible={!!toastMessage} />
        <ScrollToTop />
      </div>
    );
  }

  return (
    <div className="bg-[#F8FAF9] min-h-screen font-sans selection:bg-[#5F6F52] selection:text-white">
      <Navbar 
        onNavigate={handleNavigation} 
        cartCount={cartCount} 
        onOpenCart={() => setCartOpen(true)} 
        animateCart={animateCart}
      />
      
      <div className="pb-0">
        <Hero 
          onExplore={() => scrollToSection(Page.COLLECTION)} 
          onStory={() => scrollToSection(Page.STORY)} 
        />
        
        {/* Why Erischay Section */}
        <section className="py-24 px-6 bg-[#F8FAF9]">
          <div className="max-w-7xl mx-auto text-center">
            <ScrollReveal>
              <h2 className="text-4xl font-serif text-[#1A231E] mb-16">Why Erischay?</h2>
            </ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              {[
                { icon: Leaf, title: "100% Natural Leaves", text: "Whole leaves, no dust.", color: "text-[#5F6F52]" },
                { icon: Mountain, title: "Mountain Sourced", text: "Single-origin estates.", color: "text-[#5F6F52]" },
                { icon: Flame, title: "Small Batch Crafted", text: "Crafted by hand.", color: "text-[#5F6F52]" },
                { icon: Ban, title: "No Artificial Flavours", text: "Pure and honest.", color: "text-[#AB3B3A]" }
              ].map((item, idx) => (
                <ScrollReveal key={idx} delay={`${idx * 0.1}s`}>
                  <div className="flex flex-col items-center gap-4 group">
                    <div className="p-6 bg-[#F2F4F2] rounded-full group-hover:bg-[#E2E6E3] transition-colors duration-500 shadow-sm">
                        <item.icon className={`w-8 h-8 ${item.color}`} />
                    </div>
                    <h3 className="font-serif font-bold text-lg text-[#1A231E]">{item.title}</h3>
                    <p className="text-sm text-[#525D56]">{item.text}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section id="story" className="py-32 px-6 bg-[#EFF1EF] relative overflow-hidden">
            <div className="max-w-3xl mx-auto text-center relative z-10">
                <ScrollReveal>
                  <h2 className="text-4xl md:text-5xl font-serif text-[#1A231E] mb-8">Our Story</h2>
                </ScrollReveal>
                <ScrollReveal delay="0.1s">
                  <p className="text-xl text-[#404944] leading-relaxed mb-8">
                    Erischay began with a simple thought: <span className="italic text-[#5F6F52]">"Why rush a cup of tea?"</span>
                  </p>
                </ScrollReveal>
                <ScrollReveal delay="0.2s">
                   <p className="text-lg text-[#525D56] leading-relaxed mb-12">
                     In the high altitudes of the Indian Himalayas, time moves differently. 
                     The mist rolls in slowly, the tea bushes drink the morning dew, and the pluckers 
                     select leaves with a rhythm passed down through generations.
                   </p>
                </ScrollReveal>
                <ScrollReveal delay="0.3s">
                   <img 
                      src="https://images.unsplash.com/photo-1544238556-9d32d43e7428?q=80&w=2070&auto=format&fit=crop" 
                      alt="Tea Processing" 
                      className="w-full h-auto rounded-lg shadow-xl my-8 opacity-95 hover:opacity-100 transition-opacity duration-700" 
                    />
                </ScrollReveal>
                <ScrollReveal delay="0.4s">
                   <p className="text-lg text-[#525D56] leading-relaxed">
                     We wanted to bring that stillness to your city cup. No artificial flavors, 
                     no rushed processing. Just the raw, honest taste of the earth.
                   </p>
                </ScrollReveal>
            </div>
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/30 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#5F6F52]/10 rounded-full blur-3xl"></div>
        </section>

        {/* Process Steps */}
        <section className="py-32 bg-[#F8FAF9] overflow-hidden">
             <div className="max-w-7xl mx-auto px-6">
                <ScrollReveal>
                  <h2 className="text-4xl font-serif text-[#1A231E] text-center mb-24">From Soil to Soul</h2>
                </ScrollReveal>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
                    {/* Connecting line for desktop */}
                    <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-[#E2E6E3] -z-0"></div>
                    
                    {PROCESS_STEPS.map((step, idx) => {
                      const [offset, setOffset] = useState(0);
                      useEffect(() => {
                        const handleScroll = () => {
                           // Simple parallax calculation
                           const speed = (idx % 2 === 0) ? 0.05 : -0.05;
                           const sectionTop = document.getElementById('story')?.getBoundingClientRect().bottom || 0;
                           if (window.scrollY > sectionTop) {
                               setOffset((window.scrollY - sectionTop) * speed);
                           }
                        };
                        window.addEventListener('scroll', handleScroll);
                        return () => window.removeEventListener('scroll', handleScroll);
                      }, [idx]);

                      return (
                        <div 
                          key={idx} 
                          className="relative z-10 text-center transition-transform duration-100 ease-out"
                          style={{ transform: `translateY(${offset}px)` }}
                        >
                            <div className="w-24 h-24 mx-auto bg-white rounded-full border border-[#E2E6E3] flex items-center justify-center text-xl font-serif text-[#5F6F52] mb-6 shadow-sm hover:border-[#5F6F52] transition-colors duration-500">
                                {idx + 1}
                            </div>
                            <h4 className="font-bold text-[#1A231E] mb-2">{step.title}</h4>
                            <p className="text-sm text-[#525D56] max-w-[200px] mx-auto">{step.desc}</p>
                        </div>
                      );
                    })}
                </div>
             </div>
        </section>

        {/* Collection Section */}
        <section id="collection" className="py-32 px-6 max-w-7xl mx-auto">
            <div className="text-center mb-16 fade-in-up">
                <h1 className="text-5xl font-serif text-[#1A231E] mb-4">Our Collection</h1>
                <p className="text-[#525D56] max-w-2xl mx-auto">Handpicked from the finest estates. Each leaf tells a story.</p>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-4 mb-12 fade-in-up">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-2 rounded-full border transition-all duration-300 ${selectedCategory === cat ? 'bg-[#1A231E] text-white border-[#1A231E] animate-soft-glow' : 'bg-transparent text-[#404944] border-[#CDD4D0] hover:border-[#5F6F52] hover:text-[#5F6F52]'}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Promotional Banner */}
            <div className="bg-[#EFF1EF] p-8 rounded-lg mb-16 flex flex-col md:flex-row items-center justify-between gap-8 fade-in-up shadow-inner">
              <div className="text-left">
                <h3 className="text-2xl font-serif text-[#1A231E] mb-2">Gift the Warmth</h3>
                <p className="text-[#525D56] mb-4">Curated bundles for your loved ones. Includes our signature ceramic mugs.</p>
                <button className="text-[#5F6F52] font-bold border-b border-[#5F6F52] pb-1 uppercase tracking-wider text-xs hover:text-[#4A5D4F] transition-colors">
                  Shop Bundles
                </button>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1619421832007-8e6c4df2f2e4?q=80&w=800&auto=format&fit=crop" 
                alt="Tea Gift Set" 
                className="w-32 h-32 object-cover rounded-md shadow-md" 
              />
            </div>
            
            {/* Tea Sommelier Feature */}
            <div className="fade-in-up" style={{ animationDelay: '0.2s' }}>
              <TeaSommelier />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                {filteredProducts.map(p => (
                    <ProductCard 
                      key={p.id} 
                      product={p} 
                      onClick={() => handleProductClick(p)} 
                      onQuickAdd={(p) => addToCart(p, 1)}
                      isWishlisted={wishlist.includes(p.id)}
                      onToggleWishlist={toggleWishlist}
                    />
                ))}
                {filteredProducts.length === 0 && (
                  <div className="col-span-full text-center py-20 text-[#A6B0AC]">
                    No teas found in this category.
                  </div>
                )}
            </div>

            {/* FAQ Section */}
            <section className="max-w-3xl mx-auto py-12 border-t border-[#E2E6E3]">
              <h2 className="text-3xl font-serif text-[#1A231E] text-center mb-10">Common Queries</h2>
              <div className="space-y-4">
                {FAQS.map((faq, index) => (
                  <div key={index} className="border-b border-[#E2E6E3] pb-4">
                    <button 
                      onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                      className="w-full flex justify-between items-center text-left py-2 hover:text-[#5F6F52] transition-colors"
                    >
                      <span className="font-serif text-lg text-[#404944]">{faq.question}</span>
                      {openFaqIndex === index ? <ChevronUp className="w-5 h-5 text-[#5F6F52]" /> : <ChevronDown className="w-5 h-5 text-[#A6B0AC]" />}
                    </button>
                    <div className={`overflow-hidden transition-all duration-300 ${openFaqIndex === index ? 'max-h-40 opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
                      <p className="text-[#525D56] leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
        </section>

        {/* Journal Section */}
        <section id="journal" className="py-32 px-6 bg-[#F8FAF9]">
          <div className="max-w-7xl mx-auto">
             <div className="text-center mb-16 fade-in-up">
                <span className="text-[#5F6F52] uppercase tracking-widest text-xs font-bold">The Journal</span>
                <h2 className="text-4xl font-serif text-[#1A231E] mt-2 mb-4">Stories from the Estate</h2>
                <p className="text-[#525D56] max-w-2xl mx-auto">Musings on slow living, brewing rituals, and stories from the mountains.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-12">
                {JOURNAL_POSTS.map((post, i) => (
                  <JournalPostCard key={post.id} post={post} />
                ))}
              </div>
          </div>
        </section>

        <DiscountBanner />
      </div>

      <Footer />

      <CartDrawer 
        isOpen={cartOpen} 
        onClose={() => setCartOpen(false)} 
        cart={cart} 
        onClear={clearCart} 
        onRemove={removeFromCart} 
      />
      <Toast message={toastMessage || ""} isVisible={!!toastMessage} />
      <ScrollToTop />
    </div>
  );
};

export default App;