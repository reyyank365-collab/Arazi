import { Home, Search, MapPin, Bed, Bath, Maximize, Phone, Mail, Instagram, Facebook, Twitter, Menu, X, ChevronRight, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect } from 'react';

// --- Types ---
interface Listing {
  id: number;
  title: string;
  price: string;
  location: string;
  beds: number;
  baths: number;
  sqft: string | number;
  image: string;
  category: string;
  status?: 'On Sale' | 'Sold Out';
}

// --- Components ---

const AdminPortal = ({ 
  isOpen, 
  onClose, 
  onListingAdded, 
  isLoggedIn, 
  onLogin, 
  editingListing,
  onDelete,
  showNotification
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  onListingAdded: () => void; 
  isLoggedIn: boolean;
  onLogin: (success: boolean) => void;
  editingListing?: Listing | null;
  onDelete?: (id: number) => void;
  showNotification: (message: string, type?: 'success' | 'error') => void;
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formData, setFormData] = useState<Partial<Listing>>({
    title: '',
    price: '',
    location: '',
    beds: 0,
    baths: 0,
    sqft: '',
    image: '',
    category: 'Buy',
    status: 'On Sale'
  });

  useEffect(() => {
    if (editingListing) {
      setFormData(editingListing);
    } else {
      setFormData({
        title: '',
        price: '',
        location: '',
        beds: 0,
        baths: 0,
        sqft: '',
        image: '',
        category: 'Buy',
        status: 'On Sale'
      });
    }
  }, [editingListing]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'arazicompany86@gmail.com' && password === 'noormandokhail') {
      onLogin(true);
      showNotification('Logged in successfully');
    } else {
      showNotification('Invalid credentials', 'error');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingListing ? `/api/listings/${editingListing.id}` : '/api/listings';
    const method = editingListing ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: 'noormandokhail', listing: formData })
      });
      if (response.ok) {
        showNotification(editingListing ? 'Listing updated successfully!' : 'Listing added successfully!');
        onListingAdded();
        onClose();
      } else {
        showNotification('Failed to save listing', 'error');
      }
    } catch (error) {
      console.error('Error saving listing:', error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
      <div className="bg-white w-full max-w-2xl p-10 relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-brand-primary hover:text-brand-accent transition-colors">
          <X className="w-6 h-6" />
        </button>

        {!isLoggedIn ? (
          <form onSubmit={handleLogin} className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tighter mb-8">Admin Login</h2>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest mb-2">Email</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-200 p-4 outline-none focus:border-brand-accent" 
                required 
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest mb-2">Password</label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-200 p-4 outline-none focus:border-brand-accent" 
                required 
              />
            </div>
            <button type="submit" className="w-full bg-brand-primary text-white py-4 font-bold uppercase tracking-widest hover:bg-brand-accent transition-colors">
              Login
            </button>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 max-h-[70vh] overflow-y-auto pr-4">
            <h2 className="text-3xl font-bold tracking-tighter mb-8">{editingListing ? 'Edit Listing' : 'Add New Listing'}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest mb-2">Title</label>
                <input 
                  type="text" 
                  value={formData.title} 
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full border border-gray-200 p-4 outline-none focus:border-brand-accent" 
                  required 
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest mb-2">Price</label>
                <input 
                  type="text" 
                  value={formData.price} 
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                  className="w-full border border-gray-200 p-4 outline-none focus:border-brand-accent" 
                  required 
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest mb-2">Location</label>
                <input 
                  type="text" 
                  value={formData.location} 
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  className="w-full border border-gray-200 p-4 outline-none focus:border-brand-accent" 
                  required 
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest mb-2">Category</label>
                <select 
                  value={formData.category} 
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full border border-gray-200 p-4 outline-none focus:border-brand-accent"
                >
                  <option value="Buy">Buy</option>
                  <option value="Rent">Rent</option>
                  <option value="Sell">Sell</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest mb-2">Beds</label>
                <input 
                  type="number" 
                  value={formData.beds} 
                  onChange={(e) => setFormData({...formData, beds: parseInt(e.target.value)})}
                  className="w-full border border-gray-200 p-4 outline-none focus:border-brand-accent" 
                  required 
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest mb-2">Baths</label>
                <input 
                  type="number" 
                  value={formData.baths} 
                  onChange={(e) => setFormData({...formData, baths: parseInt(e.target.value)})}
                  className="w-full border border-gray-200 p-4 outline-none focus:border-brand-accent" 
                  required 
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest mb-2">Sqft</label>
                <input 
                  type="text" 
                  value={formData.sqft} 
                  onChange={(e) => setFormData({...formData, sqft: e.target.value})}
                  className="w-full border border-gray-200 p-4 outline-none focus:border-brand-accent" 
                  required 
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest mb-2">Image URL</label>
                <input 
                  type="text" 
                  value={formData.image} 
                  onChange={(e) => setFormData({...formData, image: e.target.value})}
                  className="w-full border border-gray-200 p-4 outline-none focus:border-brand-accent" 
                  required 
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest mb-2">Status</label>
                <select 
                  value={formData.status} 
                  onChange={(e) => setFormData({...formData, status: e.target.value as any})}
                  className="w-full border border-gray-200 p-4 outline-none focus:border-brand-accent"
                >
                  <option value="On Sale">On Sale</option>
                  <option value="Sold Out">Sold Out</option>
                </select>
              </div>
            </div>
            <div className="flex gap-4">
              {editingListing && onDelete && (
                <button 
                  type="button"
                  onClick={() => {
                    onDelete(editingListing.id);
                    onClose();
                  }}
                  className="flex-1 border border-red-200 text-red-600 py-4 font-bold uppercase tracking-widest hover:bg-red-50 transition-colors"
                >
                  Delete Property
                </button>
              )}
              <button type="submit" className="flex-[2] bg-brand-primary text-white py-4 font-bold uppercase tracking-widest hover:bg-brand-accent transition-colors">
                {editingListing ? 'Update Listing' : 'Add Listing'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-16 h-16 bg-white flex items-center justify-center p-1 shadow-sm">
            <img 
              src="https://picsum.photos/seed/arazi-real-estate/400/400" 
              alt="ARAZI Logo" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col">
            <span className={`text-2xl font-bold tracking-tighter leading-none ${isScrolled ? 'text-brand-primary' : 'text-white'}`}>ARAZI</span>
            <span className={`text-[10px] font-medium uppercase tracking-[0.2em] ${isScrolled ? 'text-gray-500' : 'text-white/70'}`}>The Real Estate Company</span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {['Home', 'Properties', 'Services', 'About', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className={`text-xs font-bold uppercase tracking-widest hover:text-brand-accent transition-colors ${isScrolled ? 'text-brand-primary' : 'text-white'}`}
            >
              {item}
            </a>
          ))}
          <button className="bg-brand-accent text-white px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-opacity-90 transition-all">
            List Property
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className={isScrolled ? 'text-brand-primary' : 'text-white'} /> : <Menu className={isScrolled ? 'text-brand-primary' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl p-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {['Home', 'Properties', 'Services', 'About', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  className="text-brand-primary text-lg font-bold border-b border-gray-100 pb-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button className="bg-brand-accent text-white py-4 font-bold uppercase tracking-widest mt-4">
                List Property
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Home" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-8xl text-white font-bold mb-6 leading-none tracking-tighter"
        >
          ARAZI <span className="text-brand-accent">REAL ESTATE</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-white/90 mb-12 font-medium tracking-widest uppercase"
        >
          The Real Estate Company
        </motion.p>
      </div>
    </section>
  );
};

interface ListingCardProps {
  listing: Listing;
  isAdmin: boolean;
  onEdit: (listing: Listing) => void;
  onDelete: (id: number) => void;
  key?: number;
}

const ListingCard = ({ 
  listing, 
  isAdmin, 
  onEdit, 
  onDelete 
}: ListingCardProps) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 relative group"
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={listing.image} 
          alt={listing.title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-0 left-0 bg-brand-primary px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-white">
          {listing.category}
        </div>
        {listing.status && (
          <div className={`absolute top-0 right-0 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-white ${listing.status === 'Sold Out' ? 'bg-red-600' : 'bg-green-600'}`}>
            {listing.status}
          </div>
        )}
      </div>
      <div className="p-8">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-brand-primary tracking-tight">{listing.title}</h3>
          <span className="text-brand-accent font-bold">{listing.price}</span>
        </div>
        <div className="flex items-center gap-1 text-gray-500 text-xs mb-6 uppercase tracking-wider">
          <MapPin className="w-3 h-3" />
          <span>{listing.location}</span>
        </div>
        
        <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-100">
          <div className="flex items-center gap-2 text-gray-600">
            <Bed className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider">{listing.beds} Beds</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Bath className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider">{listing.baths} Baths</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Maximize className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider">{listing.sqft} sqft</span>
          </div>
        </div>

        {isAdmin && (
          <div className="flex gap-2 mt-6 pt-6 border-t border-gray-100">
            <button 
              onClick={() => onEdit(listing)}
              className="flex-1 bg-brand-primary text-white py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-brand-accent transition-colors"
            >
              Edit Property
            </button>
            <button 
              onClick={() => onDelete(listing.id)}
              className="flex-1 bg-red-600 text-white py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-red-700 transition-colors"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const FeaturedListings = ({ 
  listings, 
  isAdmin, 
  onEdit, 
  onDelete 
}: { 
  listings: Listing[]; 
  isAdmin: boolean; 
  onEdit: (listing: Listing) => void; 
  onDelete: (id: number) => void;
}) => {
  return (
    <section id="properties" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-brand-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Our Portfolio</span>
            <h2 className="text-4xl md:text-6xl font-bold text-brand-primary leading-none tracking-tighter">Featured Properties</h2>
          </div>
          <button className="flex items-center gap-2 text-brand-primary font-bold uppercase tracking-widest text-xs hover:text-brand-accent transition-colors group">
            View All <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {listings.map((listing) => (
            <ListingCard 
              key={listing.id} 
              listing={listing} 
              isAdmin={isAdmin} 
              onEdit={onEdit} 
              onDelete={onDelete} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Buy",
      desc: "Exclusive access to premium listings and off-market opportunities.",
      icon: Home,
    },
    {
      title: "Sell",
      desc: "Strategic marketing and expert negotiation for maximum value.",
      icon: Search,
    },
    {
      title: "Rent",
      desc: "Curated rental experiences in the world's most desirable neighborhoods.",
      icon: MapPin,
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-brand-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Expertise</span>
          <h2 className="text-4xl md:text-6xl font-bold text-brand-primary mb-8 tracking-tighter">Our Services</h2>
          <p className="text-gray-500 font-medium uppercase tracking-widest text-xs">Precision. Excellence. Results.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-gray-100">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              className="text-center p-16 border-r border-gray-100 last:border-r-0 hover:bg-gray-50 transition-colors"
            >
              <div className="w-12 h-12 bg-brand-primary text-white flex items-center justify-center mx-auto mb-8">
                <service.icon className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-brand-primary mb-6 uppercase tracking-tight">{service.title}</h3>
              <p className="text-gray-500 leading-relaxed text-sm font-medium">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-brand-primary text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
            <div className="relative z-10 overflow-hidden aspect-[4/5] border-8 border-white/5">
              <img 
                src="https://picsum.photos/seed/arazi-ceo/800/1000" 
                alt="CEO of ARAZI" 
                className="w-full h-full object-cover grayscale brightness-75"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-full h-full border-2 border-brand-accent -z-0 hidden md:block"></div>
          </div>

          <div>
            <span className="text-brand-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">About ARAZI</span>
            <h2 className="text-4xl md:text-7xl font-bold mb-10 leading-none tracking-tighter">Visionary Leadership</h2>
            <p className="text-white/70 leading-relaxed mb-10 font-medium text-lg">
              As the CEO of ARAZI, I am committed to redefining the luxury real estate experience. Our boutique firm is dedicated to the art of luxury living, defined by precision, integrity, and an unwavering commitment to our clients' success.
            </p>
            <div className="space-y-6 mb-12">
              {[
                "Strategic Market Intelligence",
                "Bespoke Client Concierge",
                "Global Network of Partners",
                "Seamless Transaction Management"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-6 group">
                  <div className="w-2 h-2 bg-brand-accent group-hover:w-8 transition-all duration-300"></div>
                  <span className="text-white font-bold uppercase tracking-widest text-xs">{item}</span>
                </div>
              ))}
            </div>
            <button className="bg-white text-brand-primary px-12 py-5 font-bold uppercase tracking-widest hover:bg-brand-accent hover:text-white transition-all">
              Our Story
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Sarah Johnson",
      role: "Client",
      text: "RAZI redefined my expectations of real estate. Their precision and professionalism are unmatched in the industry.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Investor",
      text: "The most strategic team I've ever worked with. They understand value and how to capture it.",
      rating: 5
    },
    {
      name: "Emma Williams",
      role: "Client",
      text: "A seamless experience from start to finish. They handled every detail with absolute care.",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-brand-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Reviews</span>
          <h2 className="text-4xl md:text-6xl font-bold text-brand-primary tracking-tighter">Client Feedback</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-gray-200">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-white p-12 border-r border-gray-200 last:border-r-0 hover:bg-gray-50 transition-colors">
              <div className="flex gap-1 mb-8">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-brand-accent text-brand-accent" />
                ))}
              </div>
              <p className="text-gray-600 font-medium mb-10 leading-relaxed text-sm">"{review.text}"</p>
              <div>
                <h4 className="font-bold text-brand-primary uppercase tracking-tight">{review.name}</h4>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{review.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-gray-50 border border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-12 md:p-24">
              <span className="text-brand-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Contact</span>
              <h2 className="text-4xl md:text-7xl font-bold text-brand-primary mb-10 tracking-tighter leading-none">Let's Connect</h2>
              <p className="text-gray-500 mb-12 font-medium uppercase tracking-widest text-xs">Start your journey with ARAZI today.</p>
              
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" placeholder="Name" className="w-full bg-white border border-gray-200 px-6 py-5 outline-none focus:border-brand-accent transition-colors font-bold text-xs uppercase tracking-widest" />
                  <input type="email" placeholder="Email" className="w-full bg-white border border-gray-200 px-6 py-5 outline-none focus:border-brand-accent transition-colors font-bold text-xs uppercase tracking-widest" />
                </div>
                <input type="text" placeholder="Subject" className="w-full bg-white border border-gray-200 px-6 py-5 outline-none focus:border-brand-accent transition-colors font-bold text-xs uppercase tracking-widest" />
                <textarea placeholder="Message" rows={5} className="w-full bg-white border border-gray-200 px-6 py-5 outline-none focus:border-brand-accent transition-colors resize-none font-bold text-xs uppercase tracking-widest"></textarea>
                <button className="w-full bg-brand-primary text-white py-6 font-bold uppercase tracking-widest hover:bg-opacity-90 transition-all">
                  Submit Request
                </button>
              </form>
            </div>

            <div className="bg-brand-primary p-12 md:p-24 text-white flex flex-col justify-between">
              <div>
                <h3 className="text-3xl font-bold mb-12 uppercase tracking-tighter">Information</h3>
                <div className="space-y-10">
                  <div className="flex items-start gap-8">
                    <Phone className="w-5 h-5 text-brand-accent mt-1" />
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-widest opacity-50 mb-2">Phone</div>
                      <div className="text-xl font-bold tracking-tight">03053403959</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-8">
                    <Mail className="w-5 h-5 text-brand-accent mt-1" />
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-widest opacity-50 mb-2">Email</div>
                      <div className="text-xl font-bold tracking-tight">arazicompany86@gmail.com</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-8">
                    <MapPin className="w-5 h-5 text-brand-accent mt-1" />
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-widest opacity-50 mb-2">Office</div>
                      <div className="text-xl font-bold tracking-tight">5E mezzanine floor, badar com street 5 Dha 5 ext karachi</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-16 border-t border-white/10">
                <div className="flex gap-10">
                  <a href="#" className="hover:text-brand-accent transition-colors uppercase font-bold text-[10px] tracking-[0.3em]">Instagram</a>
                  <a href="#" className="hover:text-brand-accent transition-colors uppercase font-bold text-[10px] tracking-[0.3em]">Facebook</a>
                  <a href="#" className="hover:text-brand-accent transition-colors uppercase font-bold text-[10px] tracking-[0.3em]">Twitter</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-primary text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-10 h-10 bg-white flex items-center justify-center shadow-sm">
                <img 
                  src="https://picsum.photos/seed/arazi-real-estate/400/400" 
                  alt="ARAZI Logo" 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-2xl font-bold tracking-tighter">ARAZI</span>
            </div>
            <p className="text-white/50 leading-relaxed font-medium text-sm mb-10">
              The standard of excellence in luxury real estate. Precision in every square foot.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] mb-10 text-brand-accent">Menu</h4>
            <ul className="space-y-5">
              {['Home', 'Properties', 'Services', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-white/50 hover:text-white transition-colors font-bold text-[10px] uppercase tracking-widest">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] mb-10 text-brand-accent">Portfolio</h4>
            <ul className="space-y-5">
              {['Villas', 'Penthouses', 'Estates', 'Retreats', 'Lofts'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/50 hover:text-white transition-colors font-bold text-[10px] uppercase tracking-widest">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] mb-10 text-brand-accent">Newsletter</h4>
            <p className="text-white/50 mb-8 font-medium text-sm">Join our exclusive network.</p>
            <div className="flex flex-col gap-3">
              <input type="email" placeholder="Email Address" className="bg-white/5 border border-white/10 px-6 py-4 outline-none focus:border-brand-accent text-xs font-bold uppercase tracking-widest" />
              <button className="bg-white text-brand-primary py-4 font-bold text-xs uppercase tracking-widest hover:bg-brand-accent hover:text-white transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-white/30 text-[10px] font-bold uppercase tracking-[0.2em]">
            © 2026 ARAZI THE REAL ESTATE COMPANY.
          </p>
          <div className="flex gap-10 text-white/30 text-[10px] font-bold uppercase tracking-[0.2em]">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};


export default function App() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [editingListing, setEditingListing] = useState<Listing | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [notification, setNotification] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

  const showNotification = (message: string, type: 'success' | 'error' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const fetchListings = async () => {
    try {
      const response = await fetch('/api/listings');
      const data = await response.json();
      setListings(data);
    } catch (error) {
      console.error('Error fetching listings:', error);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`/api/listings/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: 'noormandokhail' })
      });
      if (response.ok) {
        fetchListings();
        setDeletingId(null);
        showNotification('Property deleted successfully');
      } else {
        const err = await response.json();
        showNotification('Failed to delete property', 'error');
        console.error('Failed to delete:', err);
      }
    } catch (error) {
      console.error('Error deleting listing:', error);
    }
  };

  const handleEdit = (listing: Listing) => {
    setEditingListing(listing);
    setIsAdminOpen(true);
  };

  useEffect(() => {
    fetchListings();
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <FeaturedListings 
        listings={listings} 
        isAdmin={isLoggedIn} 
        onEdit={handleEdit} 
        onDelete={(id) => setDeletingId(id)} 
      />
      <Services />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
      
      {/* Admin Trigger (Secretly in Footer or similar) */}
      <div className="bg-brand-primary py-4 text-center border-t border-white/5">
        <button 
          onClick={() => {
            setEditingListing(null);
            setIsAdminOpen(true);
          }}
          className="text-[8px] uppercase tracking-[0.5em] text-white/10 hover:text-white/50 transition-colors"
        >
          Admin Access
        </button>
      </div>

      <AdminPortal 
        isOpen={isAdminOpen} 
        onClose={() => {
          setIsAdminOpen(false);
          setEditingListing(null);
        }} 
        onListingAdded={fetchListings} 
        isLoggedIn={isLoggedIn}
        onLogin={setIsLoggedIn}
        editingListing={editingListing}
        onDelete={(id) => setDeletingId(id)}
        showNotification={showNotification}
      />

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deletingId !== null && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white w-full max-w-md p-10 relative text-center"
            >
              <h3 className="text-2xl font-bold tracking-tighter mb-4">Confirm Deletion</h3>
              <p className="text-gray-500 mb-8 font-medium">Are you sure you want to permanently remove this property listing?</p>
              <div className="flex gap-4">
                <button 
                  onClick={() => setDeletingId(null)}
                  className="flex-1 border border-gray-200 py-4 font-bold uppercase tracking-widest hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => deletingId !== null && handleDelete(deletingId)}
                  className="flex-1 bg-red-600 text-white py-4 font-bold uppercase tracking-widest hover:bg-red-700 transition-colors"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Global Notifications */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className={`fixed bottom-10 right-10 z-[200] px-8 py-4 font-bold uppercase tracking-widest text-xs shadow-2xl ${
              notification.type === 'success' ? 'bg-brand-primary text-white' : 'bg-red-600 text-white'
            }`}
          >
            {notification.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
