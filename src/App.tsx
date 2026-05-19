import React, { useState } from 'react';
import Chatbot from './Chatbot';
import { 
  ShoppingBag, 
  Heart, 
  User, 
  MapPin, 
  Search, 
  Menu, 
  X, 
  Star, 
  ChevronRight, 
  Info, 
  Check, 
  Plus, 
  Minus, 
  Trash2, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  Award, 
  Sparkles, 
  ArrowRight,
  Copy
} from 'lucide-react';
import { PRODUCTS, STORES, OFFERS, REVIEWS } from './data';
import type { Product, Store, Offer, Review } from './data';

interface CartItem {
  product: Product;
  quantity: number;
  size: string;
  metal: string;
}

interface Appointment {
  id: string;
  storeId: string;
  storeName: string;
  date: string;
  time: string;
  service: string;
  userName: string;
  phone: string;
}

interface Order {
  id: string;
  items: {
    name: string;
    price: number;
    qty: number;
    size: string;
    metal: string;
  }[];
  subtotal: number;
  discountCode: string;
  discountAmount: number;
  total: number;
  date: string;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  shippingAddress: {
    name: string;
    address: string;
    city: string;
    zip: string;
    phone: string;
  };
}

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

function App() {
  // Views Routing State
  const [currentView, setCurrentView] = useState<'home' | 'shop' | 'product-detail' | 'bridal' | 'offers' | 'stores' | 'cart' | 'checkout' | 'profile'>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('aurelia-solitaire');
  
  // State Orchestration
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  
  // Search & Filters State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedMaterial, setSelectedMaterial] = useState<string>('all');
  const [priceSort, setPriceSort] = useState<string>('default');
  const [priceRange, setPriceRange] = useState<number>(50000);

  // Cart / Checkout Coupons & Address
  const [appliedCoupon, setAppliedCoupon] = useState<Offer | null>(null);
  const [couponInput, setCouponInput] = useState<string>('');
  const [checkoutStep, setCheckoutStep] = useState<number>(1);
  const [shippingDetails, setShippingDetails] = useState({
    name: 'Eleanor Sterling',
    address: '42 Park Lane, Mayfair',
    city: 'London',
    zip: 'W1K 1PR',
    phone: '+44 7911 123456'
  });
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '•••• •••• •••• 8824',
    expiry: '12/29',
    cvv: '•••'
  });
  const [isProcessingOrder, setIsProcessingOrder] = useState<boolean>(false);
  const [orderSuccessId, setOrderSuccessId] = useState<string>('');

  // Store Booking State
  const [selectedStoreForBooking, setSelectedStoreForBooking] = useState<Store | null>(null);
  const [storeBookingDetails, setStoreBookingDetails] = useState({
    date: '',
    time: '11:00 AM',
    service: 'Private Consultation',
    name: '',
    phone: ''
  });

  // Bridal Styling Appointment Form state
  const [bridalForm, setBridalForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '14:00 PM',
    stylePreference: 'Classic Elegance'
  });

  // Mobile navigation state
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Product detail image gallery zoom & selector
  const [activeDetailImageIndex, setActiveDetailImageIndex] = useState<number>(0);
  const [selectedProductSize, setSelectedProductSize] = useState<string>('6');
  const [selectedProductMetal, setSelectedProductMetal] = useState<string>('Platinum 950');

  // Custom User Review state
  const [reviewsList, setReviewsList] = useState<Review[]>(REVIEWS);
  const [newReview, setNewReview] = useState({
    userName: '',
    rating: 5,
    comment: ''
  });

  // Helper: Trigger custom notification toast
  const addToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Add item to shopping cart
  const addToCart = (product: Product, quantity = 1, size = '6', metal = 'Platinum 950') => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.size === size && item.metal === metal
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        addToast(`Increased quantity of ${product.name} in your cart`, 'success');
        return updated;
      }
      addToast(`Added ${product.name} to your shopping cart`, 'success');
      return [...prev, { product, quantity, size, metal }];
    });
  };

  // Adjust cart item quantity
  const updateCartQty = (index: number, delta: number) => {
    setCart((prev) => {
      const updated = [...prev];
      const newQty = updated[index].quantity + delta;
      if (newQty <= 0) {
        addToast(`Removed ${updated[index].product.name} from cart`, 'info');
        return prev.filter((_, i) => i !== index);
      }
      updated[index].quantity = newQty;
      return updated;
    });
  };

  // Remove single item from cart
  const removeCartItem = (index: number) => {
    addToast(`Removed ${cart[index].product.name} from cart`, 'info');
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  // Toggle wishlist item
  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        addToast(`Removed ${product.name} from wishlist`, 'info');
        return prev.filter((item) => item.id !== product.id);
      } else {
        addToast(`Added ${product.name} to wishlist`, 'success');
        return [...prev, product];
      }
    });
  };

  // Calculate pricing subtotals
  const getSubtotal = () => {
    return cart.reduce((total, item) => {
      const price = item.product.isOffer && item.product.offerPrice ? item.product.offerPrice : item.product.price;
      return total + (price * item.quantity);
    }, 0);
  };

  const getDiscountAmount = (subtotal: number) => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.type === 'percentage') {
      return (subtotal * appliedCoupon.value) / 100;
    } else {
      return appliedCoupon.value;
    }
  };

  // Apply discount coupon
  const handleApplyCoupon = (code: string) => {
    const offer = OFFERS.find((o) => o.code.toUpperCase() === code.trim().toUpperCase());
    if (offer) {
      setAppliedCoupon(offer);
      addToast(`Promo code "${offer.code}" applied successfully!`, 'success');
    } else {
      addToast('Invalid promotion code. Please try another code.', 'error');
    }
  };

  // Checkout order placement process
  const handlePlaceOrder = () => {
    setIsProcessingOrder(true);
    setTimeout(() => {
      const subtotal = getSubtotal();
      const discount = getDiscountAmount(subtotal);
      const total = Math.max(0, subtotal - discount);
      
      const newOrder: Order = {
        id: `LG-${Math.floor(100000 + Math.random() * 900000)}`,
        items: cart.map((item) => ({
          name: item.product.name,
          price: item.product.isOffer && item.product.offerPrice ? item.product.offerPrice : item.product.price,
          qty: item.quantity,
          size: item.size,
          metal: item.metal
        })),
        subtotal,
        discountCode: appliedCoupon ? appliedCoupon.code : 'None',
        discountAmount: discount,
        total,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        status: 'Processing',
        shippingAddress: { ...shippingDetails }
      };

      setOrders((prev) => [newOrder, ...prev]);
      setOrderSuccessId(newOrder.id);
      setCart([]);
      setAppliedCoupon(null);
      setCouponInput('');
      setIsProcessingOrder(false);
      setCheckoutStep(3); // Success step
      addToast('Your order has been authorized successfully!', 'success');
    }, 3000);
  };

  // Book showroom appointments
  const handleBookStore = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStoreForBooking) return;
    
    const newAppointment: Appointment = {
      id: `APT-${Math.floor(1000 + Math.random() * 9000)}`,
      storeId: selectedStoreForBooking.id,
      storeName: selectedStoreForBooking.name,
      date: storeBookingDetails.date,
      time: storeBookingDetails.time,
      service: storeBookingDetails.service,
      userName: storeBookingDetails.name,
      phone: storeBookingDetails.phone
    };

    setAppointments((prev) => [...prev, newAppointment]);
    setSelectedStoreForBooking(null);
    setStoreBookingDetails({ date: '', time: '11:00 AM', service: 'Private Consultation', name: '', phone: '' });
    addToast('Private appointment booked successfully! Details in Profile.', 'success');
  };

  // Book bridal consultation
  const handleBookBridal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bridalForm.name || !bridalForm.date || !bridalForm.phone) {
      addToast('Please complete all bridal booking fields', 'error');
      return;
    }

    const newAppointment: Appointment = {
      id: `APT-${Math.floor(1000 + Math.random() * 9000)}`,
      storeId: 'bridal-concierge',
      storeName: `Exclusive Bridal Suite (${bridalForm.stylePreference})`,
      date: bridalForm.date,
      time: bridalForm.time,
      service: `Bridal consultation for ${bridalForm.name}`,
      userName: bridalForm.name,
      phone: bridalForm.phone
    };

    setAppointments((prev) => [...prev, newAppointment]);
    setBridalForm({ name: '', email: '', phone: '', date: '', time: '14:00 PM', stylePreference: 'Classic Elegance' });
    addToast('Private Bridal Concierge consultation booked!', 'success');
    setCurrentView('profile');
  };

  // Cancel appointments
  const handleCancelAppointment = (id: string) => {
    setAppointments((prev) => prev.filter((a) => a.id !== id));
    addToast('Appointment cancelled successfully.', 'info');
  };

  // Submit product review
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.userName || !newReview.comment) {
      addToast('Please complete review form fields', 'error');
      return;
    }

    const review: Review = {
      id: `R-${Math.floor(1000 + Math.random() * 9000)}`,
      userName: newReview.userName,
      rating: newReview.rating,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      comment: newReview.comment,
      verified: true
    };

    setReviewsList((prev) => [review, ...prev]);
    setNewReview({ userName: '', rating: 5, comment: '' });
    addToast('Review submitted. Thank you for your review!', 'success');
  };

  // Copy offer code helper
  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    addToast(`Coupon "${code}" copied to clipboard!`, 'success');
    setCouponInput(code);
  };

  // Filtered Products getter
  const getFilteredProducts = () => {
    return PRODUCTS.filter((product) => {
      // Search match
      const queryMatch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Category match
      const catMatch = selectedCategory === 'all' || product.category === selectedCategory;
      
      // Material match
      const matMatch = selectedMaterial === 'all' || product.material === selectedMaterial;
      
      // Price range
      const priceMatch = (product.isOffer && product.offerPrice ? product.offerPrice : product.price) <= priceRange;

      return queryMatch && catMatch && matMatch && priceMatch;
    }).sort((a, b) => {
      const priceA = a.isOffer && a.offerPrice ? a.offerPrice : a.price;
      const priceB = b.isOffer && b.offerPrice ? b.offerPrice : b.price;
      if (priceSort === 'low-to-high') return priceA - priceB;
      if (priceSort === 'high-to-low') return priceB - priceA;
      return 0; // Default
    });
  };

  const selectedProduct = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  return (
    <div className="app-container">
      {/* Toast Notification Panel */}
      <div style={{
        position: 'fixed',
        top: '24px',
        right: '24px',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        maxWidth: '350px'
      }}>
        {toasts.map((toast) => (
          <div key={toast.id} style={{
            padding: '16px 20px',
            borderRadius: '4px',
            backgroundColor: toast.type === 'success' ? '#1e3a1e' : toast.type === 'error' ? '#5a1e1e' : '#2b2a27',
            color: '#fef9f1',
            boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            border: `1px solid ${toast.type === 'success' ? '#44aa44' : toast.type === 'error' ? '#cc4444' : '#c9a84c'}`,
            animation: 'fadeIn 0.3s ease-out'
          }}>
            <span style={{ fontSize: '1.1rem' }}>
              {toast.type === 'success' ? '✓' : toast.type === 'error' ? '𐄂' : 'ℹ'}
            </span>
            <p style={{ margin: 0, fontSize: '0.875rem', fontWeight: 500 }}>{toast.message}</p>
          </div>
        ))}
      </div>

      {/* TOP DECORATIVE PROMO BAR */}
      <div style={{
        backgroundColor: '#0a0a0a',
        color: '#fef9f1',
        padding: '10px 0',
        fontSize: '0.75rem',
        textTransform: 'uppercase',
        letterSpacing: '0.15em',
        textAlign: 'center',
        borderBottom: '1px solid #755b00'
      }}>
        ✨ Luxury Private Reserve: Apply coupon <strong style={{ color: '#c9a84c', cursor: 'pointer' }} onClick={() => handleCopyCode('ROYALTY10')}>ROYALTY10</strong> at checkout for 10% elite savings
      </div>

      {/* LUXURY NAVIGATION HEADER */}
      <header style={{
        backgroundColor: '#fef9f1',
        borderBottom: '1px solid #d0c5b2',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 2px 10px rgba(117,91,0,0.04)'
      }}>
        <div className="container-luxury flex items-center justify-between py-4" style={{ position: 'relative' }}>
          
          {/* Logo brand */}
          <div style={{ display: 'flex', flexDirection: 'column', cursor: 'pointer' }} onClick={() => { setCurrentView('home'); window.scrollTo(0,0); }}>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '0.12em', margin: 0, lineHeight: 1.1 }}>
              LUXE GOLD
            </h1>
            <span style={{ fontSize: '0.625rem', letterSpacing: '0.45em', color: '#755b00', textTransform: 'uppercase', paddingLeft: '2px' }}>
              &amp; DIAMONDS
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="flex items-center" style={{ gap: '28px', display: 'none' }} id="desktop-nav">
            <button className={`nav-link ${currentView === 'home' ? 'active' : ''}`} onClick={() => { setCurrentView('home'); window.scrollTo(0,0); }}>Home</button>
            <button className={`nav-link ${currentView === 'shop' ? 'active' : ''}`} onClick={() => { setCurrentView('shop'); window.scrollTo(0,0); }}>Collections</button>
            <button className={`nav-link ${currentView === 'bridal' ? 'active' : ''}`} onClick={() => { setCurrentView('bridal'); window.scrollTo(0,0); }}>Bridal</button>
            <button className={`nav-link ${currentView === 'offers' ? 'active' : ''}`} onClick={() => { setCurrentView('offers'); window.scrollTo(0,0); }}>Offers</button>
            <button className={`nav-link ${currentView === 'stores' ? 'active' : ''}`} onClick={() => { setCurrentView('stores'); window.scrollTo(0,0); }}>Stores</button>
          </nav>

          <style dangerouslySetInnerHTML={{__html: `
            @media (min-width: 900px) {
              #desktop-nav { display: flex !important; }
            }
          `}} />

          {/* Quick Interactive Search Bar */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', width: '220px', maxWidth: '30%' }} id="nav-search">
            <Search size={16} style={{ position: 'absolute', left: '8px', color: '#7e7665' }} />
            <input 
              type="text" 
              placeholder="Search heirloom..." 
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (currentView !== 'shop' && currentView !== 'product-detail') {
                  setCurrentView('shop');
                }
              }}
              style={{
                padding: '6px 12px 6px 32px',
                borderRadius: '999px',
                border: '1px solid #d0c5b2',
                fontSize: '0.8125rem',
                backgroundColor: 'rgba(255,255,255,0.7)',
                width: '100%'
              }}
            />
          </div>

          {/* User Icons Actions */}
          <div className="flex items-center" style={{ gap: '18px' }}>
            <button 
              onClick={() => { setCurrentView('profile'); window.scrollTo(0,0); }} 
              style={{ position: 'relative', color: currentView === 'profile' ? '#755b00' : '#0a0a0a' }}
              title="Client Profile"
            >
              <User size={20} />
            </button>
            
            <button 
              onClick={() => { setCurrentView('profile'); window.scrollTo(0,0); }}
              style={{ position: 'relative', color: '#0a0a0a' }}
              title="Wishlist"
            >
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-6px',
                  right: '-6px',
                  backgroundColor: '#7b5455',
                  color: 'white',
                  borderRadius: '50%',
                  width: '14px',
                  height: '14px',
                  fontSize: '0.625rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold'
                }}>
                  {wishlist.length}
                </span>
              )}
            </button>

            <button 
              onClick={() => { setCurrentView('cart'); window.scrollTo(0,0); }} 
              style={{ position: 'relative', color: currentView === 'cart' ? '#755b00' : '#0a0a0a' }}
              title="Shopping Cart"
            >
              <ShoppingBag size={20} />
              {cart.length > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-6px',
                  right: '-6px',
                  backgroundColor: '#755b00',
                  color: 'white',
                  borderRadius: '50%',
                  width: '14px',
                  height: '14px',
                  fontSize: '0.625rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold'
                }}>
                  {cart.reduce((tot, item) => tot + item.quantity, 0)}
                </span>
              )}
            </button>

            {/* Mobile Menu Trigger */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              style={{ color: '#0a0a0a' }}
              id="mobile-menu-btn"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            <style dangerouslySetInnerHTML={{__html: `
              @media (min-width: 900px) {
                #mobile-menu-btn { display: none !important; }
              }
            `}} />
          </div>
        </div>

        {/* MOBILE MENU DROPDOWN */}
        {mobileMenuOpen && (
          <div style={{
            backgroundColor: '#fef9f1',
            borderTop: '1px solid #d0c5b2',
            padding: '16px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            animation: 'fadeIn 0.3s ease-out'
          }}>
            <button className="nav-link text-center w-full" onClick={() => { setCurrentView('home'); setMobileMenuOpen(false); window.scrollTo(0,0); }}>Home</button>
            <button className="nav-link text-center w-full" onClick={() => { setCurrentView('shop'); setMobileMenuOpen(false); window.scrollTo(0,0); }}>Collections</button>
            <button className="nav-link text-center w-full" onClick={() => { setCurrentView('bridal'); setMobileMenuOpen(false); window.scrollTo(0,0); }}>Bridal</button>
            <button className="nav-link text-center w-full" onClick={() => { setCurrentView('offers'); setMobileMenuOpen(false); window.scrollTo(0,0); }}>Offers</button>
            <button className="nav-link text-center w-full" onClick={() => { setCurrentView('stores'); setMobileMenuOpen(false); window.scrollTo(0,0); }}>Stores</button>
          </div>
        )}
      </header>

      {/* VIEW STATE CONTROLLER MAIN BODY */}
      <main style={{ flex: 1 }}>

        {/* ================= HOMEPAGE VIEW ================= */}
        {currentView === 'home' && (
          <div className="animate-fade-in">
            {/* HERO HERO SECTION */}
            <section style={{
              position: 'relative',
              height: '80vh',
              minHeight: '500px',
              backgroundColor: '#1c1b18',
              backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.7), rgba(0,0,0,0.3)), url("https://images.unsplash.com/photo-1543294001-f7cbfe92237e?q=80&w=1920&auto=format&fit=crop")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              display: 'flex',
              alignItems: 'center',
              color: '#fef9f1'
            }}>
              <div className="container-luxury">
                <div style={{ maxWidth: '600px', zIndex: 2, position: 'relative' }}>
                  <span className="badge-gold" style={{ marginBottom: '16px', display: 'inline-block' }}>Private Exhibition</span>
                  <h1 className="font-serif text-gold-container" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.2rem)', color: '#ffe08f', lineHeight: 1.1, marginBottom: '20px' }}>
                    Eternal Brilliance, Handcrafted.
                  </h1>
                  <p className="font-sans" style={{ fontSize: '1.1rem', color: '#e5e2e1', marginBottom: '32px', lineHeight: 1.6, fontWeight: 300 }}>
                    Experience the timeless luxury of certified GIA diamonds and bespoke goldsmith artistry. Hand-curated, conflict-free, and polished to architectural perfection.
                  </p>
                  <div className="flex gap-4">
                    <button className="btn-gold" onClick={() => { setCurrentView('shop'); window.scrollTo(0,0); }}>
                      Explore Showroom
                    </button>
                    <button className="btn-outline" style={{ borderColor: '#ffe08f', color: '#ffe08f' }} onClick={() => { setCurrentView('bridal'); window.scrollTo(0,0); }}>
                      Bridal Concierge
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* ASSURANCE VALUES CREDENTIALS */}
            <section style={{ backgroundColor: '#f2ede5', paddingTop: '24px', paddingBottom: '24px', borderBottom: '1px solid #d0c5b2' }}>
              <div className="container-luxury" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '32px', padding: '40px 24px' }}>
                <div style={{ textAlign: 'center' }}>
                  <Award size={36} style={{ color: '#755b00', marginBottom: '12px' }} />
                  <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>GIA Certified Diamonds</h3>
                  <p style={{ fontSize: '0.875rem', color: '#5f5e5e' }}>Every centerpiece diamond is GIA inspected with individual certificates.</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <ShieldCheck size={36} style={{ color: '#755b00', marginBottom: '12px' }} />
                  <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Ethical & Conflict-Free</h3>
                  <p style={{ fontSize: '0.875rem', color: '#5f5e5e' }}>Sourced fully complying with the Kimberley Process scheme.</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <Sparkles size={36} style={{ color: '#755b00', marginBottom: '12px' }} />
                  <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Bespoke Goldsmithing</h3>
                  <p style={{ fontSize: '0.875rem', color: '#5f5e5e' }}>Handcrafted in London by award-winning legacy metal masters.</p>
                </div>
              </div>
            </section>

            {/* HIGH FIDELITY PRODUCT SPOTLIGHT */}
            <section style={{ padding: '80px 0' }}>
              <div className="container-luxury">
                <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                  <span style={{ fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#755b00' }}>Curated Masterpieces</span>
                  <h2 className="font-serif" style={{ fontSize: '2.25rem', marginTop: '8px' }}>Featured Private Acquisitions</h2>
                  <div style={{ width: '40px', height: '1.5px', backgroundColor: '#755b00', margin: '16px auto 0' }}></div>
                </div>

                <div className="luxury-grid">
                  {PRODUCTS.slice(0, 3).map((product) => {
                    return (
                      <div key={product.id} className="product-card">
                        {product.isNewArrival && (
                          <span style={{ position: 'absolute', top: '12px', left: '12px', zIndex: 5 }} className="badge-gold">
                            New Arrival
                          </span>
                        )}
                        {product.isLimitedEdition && (
                          <span style={{ position: 'absolute', top: '12px', left: '12px', zIndex: 5 }} className="badge-rose">
                            Limited Release
                          </span>
                        )}
                        <button 
                          style={{ position: 'absolute', top: '12px', right: '12px', zIndex: 5, backgroundColor: 'white', padding: '6px', borderRadius: '50%' }}
                          onClick={() => toggleWishlist(product)}
                        >
                          <Heart size={16} fill={wishlist.find((w) => w.id === product.id) ? '#7b5455' : 'transparent'} color={wishlist.find((w) => w.id === product.id) ? '#7b5455' : '#7e7665'} />
                        </button>

                        <div className="img-container" onClick={() => { setSelectedProductId(product.id); setCurrentView('product-detail'); window.scrollTo(0,0); }}>
                          <img src={product.image} alt={product.name} />
                        </div>

                        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#5f5e5e', marginBottom: '4px' }}>
                            {product.category}
                          </span>
                          <h3 
                            className="font-serif" 
                            style={{ fontSize: '1.15rem', marginBottom: '8px', cursor: 'pointer' }}
                            onClick={() => { setSelectedProductId(product.id); setCurrentView('product-detail'); window.scrollTo(0,0); }}
                          >
                            {product.name}
                          </h3>
                          <div className="flex items-center" style={{ gap: '4px', marginBottom: '12px' }}>
                            <Star size={12} fill="#c9a84c" color="#c9a84c" />
                            <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{product.rating}</span>
                            <span style={{ fontSize: '0.75rem', color: '#7e7665' }}>({product.reviewsCount} inquiries)</span>
                          </div>
                          <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'between' }}>
                            <div>
                              {product.isOffer ? (
                                <div className="flex items-center" style={{ gap: '8px' }}>
                                  <span style={{ textDecoration: 'line-through', color: '#7e7665', fontSize: '0.875rem' }}>${product.price.toLocaleString()}</span>
                                  <span style={{ color: '#7b5455', fontWeight: 600, fontSize: '1.1rem' }}>${product.offerPrice?.toLocaleString()}</span>
                                </div>
                              ) : (
                                <span style={{ fontWeight: 600, fontSize: '1.1rem' }}>${product.price.toLocaleString()}</span>
                              )}
                            </div>
                            <button 
                              className="btn-gold" 
                              style={{ padding: '8px 16px', fontSize: '0.75rem' }}
                              onClick={() => addToCart(product, 1, '6', 'Platinum 950')}
                            >
                              Acquire
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div style={{ textAlign: 'center', marginTop: '48px' }}>
                  <button className="btn-outline" onClick={() => { setCurrentView('shop'); window.scrollTo(0,0); }}>
                    View Full Catalog <ArrowRight size={14} style={{ marginLeft: '4px' }} />
                  </button>
                </div>
              </div>
            </section>

            {/* BRIDAL SUITE EDITORIAL BANNER */}
            <section style={{
              backgroundColor: '#f2ede5',
              padding: '100px 0',
              borderTop: '1px solid #d0c5b2',
              borderBottom: '1px solid #d0c5b2'
            }}>
              <div className="container-luxury" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '48px', alignItems: 'center' }}>
                <div>
                  <span style={{ fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#7b5455' }}>Wedding &amp; Devotion</span>
                  <h2 className="font-serif" style={{ fontSize: '2.5rem', margin: '12px 0 20px', lineHeight: 1.2 }}>
                    The Royal Bridal Collection
                  </h2>
                  <p style={{ color: '#5f5e5e', lineHeight: 1.7, marginBottom: '28px' }}>
                    Indulge in our exquisite collection of bespoke matrimonial bands, sparkling pave sets, and South Sea pearl tiaras custom manufactured to represent the pinnacle of romantic union.
                  </p>
                  <ul style={{ listStyle: 'none', marginBottom: '32px' }}>
                    <li className="flex items-center gap-2" style={{ marginBottom: '12px', fontSize: '0.9375rem' }}>
                      <Check size={16} style={{ color: '#7b5455' }} /> <span>Personalized styling recommendations</span>
                    </li>
                    <li className="flex items-center gap-2" style={{ marginBottom: '12px', fontSize: '0.9375rem' }}>
                      <Check size={16} style={{ color: '#7b5455' }} /> <span>Free laser inscription on all rings</span>
                    </li>
                    <li className="flex items-center gap-2" style={{ marginBottom: '12px', fontSize: '0.9375rem' }}>
                      <Check size={16} style={{ color: '#7b5455' }} /> <span>Matched wedding band coordination credits</span>
                    </li>
                  </ul>
                  <button className="btn-gold" style={{ backgroundColor: '#7b5455' }} onClick={() => { setCurrentView('bridal'); window.scrollTo(0,0); }}>
                    Explore Bridal Suite
                  </button>
                </div>
                <div style={{ position: 'relative' }}>
                  <img 
                    src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop" 
                    alt="Bridal ring"
                    style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '4px', boxShadow: 'var(--shadow-lg)' }}
                  />
                  <div style={{
                    position: 'absolute',
                    bottom: '-20px',
                    left: '-20px',
                    backgroundColor: '#ffffff',
                    padding: '24px',
                    boxShadow: 'var(--shadow-md)',
                    borderRadius: '4px',
                    maxWidth: '240px',
                    border: '1px solid #c9a84c'
                  }}>
                    <p style={{ fontStyle: 'italic', fontSize: '0.875rem', marginBottom: '8px', color: '#755b00' }}>"An unforgettable legacy piece that we will hand down for generations."</p>
                    <p style={{ fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase' }}>— Lady Arabella V.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* DYNAMIC TIMED OFFERS TEASER */}
            <section style={{ padding: '80px 0' }}>
              <div className="container-luxury" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px', alignItems: 'center' }}>
                <div style={{ paddingRight: '20px' }}>
                  <span className="badge-rose">Limited Time Offer</span>
                  <h2 className="font-serif" style={{ fontSize: '2.25rem', margin: '12px 0 20px' }}>Elite Reserve Promotions</h2>
                  <p style={{ color: '#5f5e5e', lineHeight: 1.6, marginBottom: '24px' }}>
                    Browse our seasonal private reserves. Complete checkout with these elite codes to access immediate premium adjustments on diamonds, gold settings, and custom accessories.
                  </p>
                  <button className="btn-gold" onClick={() => { setCurrentView('offers'); window.scrollTo(0,0); }}>
                    View Active Codes
                  </button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {OFFERS.slice(0, 2).map((offer) => (
                    <div key={offer.code} style={{
                      backgroundColor: '#ffffff',
                      border: '1.5px dashed #c9a84c',
                      borderRadius: '4px',
                      padding: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'between'
                    }}>
                      <div>
                        <h4 className="font-serif" style={{ fontSize: '1.1rem', color: '#755b00', marginBottom: '4px' }}>{offer.title}</h4>
                        <p style={{ fontSize: '0.8125rem', color: '#5f5e5e', marginBottom: '12px' }}>{offer.description}</p>
                        <span style={{ fontSize: '0.75rem', fontWeight: 600, backgroundColor: '#f2ede5', padding: '4px 8px', borderRadius: '2px', color: '#0a0a0a' }}>
                          Code: {offer.code}
                        </span>
                      </div>
                      <button 
                        onClick={() => handleCopyCode(offer.code)}
                        style={{ padding: '8px', border: '1px solid #d0c5b2', borderRadius: '4px', color: '#755b00' }}
                        title="Copy Code"
                      >
                        <Copy size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* MAP STORES SHOWROOM TEASER */}
            <section style={{ backgroundColor: '#0a0a0a', color: '#fef9f1', padding: '80px 0' }}>
              <div className="container-luxury flex flex-col items-center">
                <span style={{ fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#c9a84c', marginBottom: '8px' }}>Global Boutiques</span>
                <h2 className="font-serif text-center" style={{ fontSize: '2.25rem', color: '#fef9f1', marginBottom: '24px' }}>Visit LuxeGold Showrooms</h2>
                <p style={{ textAlign: 'center', maxWidth: '600px', color: '#e5e2e1', lineHeight: 1.6, marginBottom: '40px' }}>
                  Witness our exquisite craftsmanship firsthand. Walk through our curated viewing rooms in London Mayfair, NYC Fifth Avenue, and Paris Place Vendôme with a dedicated private concierge advisor.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '32px', width: '100%', marginBottom: '40px' }}>
                  {STORES.map((store) => (
                    <div key={store.id} style={{
                      backgroundColor: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(208, 197, 178, 0.2)',
                      padding: '24px',
                      borderRadius: '4px'
                    }}>
                      <div className="flex items-center gap-2" style={{ marginBottom: '12px' }}>
                        <MapPin size={18} style={{ color: '#c9a84c' }} />
                        <h4 className="font-serif" style={{ color: '#fef9f1', fontSize: '1.2rem' }}>{store.city}</h4>
                      </div>
                      <p style={{ fontSize: '0.875rem', color: '#e5e2e1', marginBottom: '8px' }}>{store.name}</p>
                      <p style={{ fontSize: '0.75rem', color: '#5f5e5e', marginBottom: '16px' }}>{store.address}</p>
                      <button 
                        className="btn-gold" 
                        style={{ width: '100%', padding: '10px', fontSize: '0.75rem' }}
                        onClick={() => {
                          setSelectedStoreForBooking(store);
                          setCurrentView('stores');
                          window.scrollTo(0,0);
                        }}
                      >
                        Book In-Store Viewing
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ================= PRODUCT LISTING VIEW ================= */}
        {currentView === 'shop' && (
          <div className="container-luxury py-12 animate-fade-in">
            {/* Page Header */}
            <div style={{ marginBottom: '40px', textAlign: 'center' }}>
              <span style={{ fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#755b00' }}>Showroom Exhibition</span>
              <h1 className="font-serif" style={{ fontSize: '2.5rem', marginTop: '8px', marginBottom: '12px' }}>The Luxe Catalog</h1>
              <p style={{ color: '#5f5e5e', maxWidth: '600px', margin: '0 auto' }}>Filter by designer material, luxury categories, and price thresholds to discover the perfect treasure.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '32px' }}>
              {/* FILTER SIDEBAR PANEL */}
              <div style={{ gridColumn: 'span 3', display: 'none' }} id="shop-sidebar">
                <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '6px', border: '1px solid #d0c5b2', position: 'sticky', top: '120px' }}>
                  <h3 className="font-serif" style={{ fontSize: '1.25rem', borderBottom: '1px solid #d0c5b2', paddingBottom: '12px', marginBottom: '20px' }}>
                    Refine Search
                  </h3>

                  {/* Category Filter */}
                  <div style={{ marginBottom: '24px' }}>
                    <h4 style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '12px' }}>Category</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {['all', 'rings', 'necklaces', 'earrings', 'bracelets'].map((cat) => (
                        <label key={cat} className="flex items-center gap-2" style={{ fontSize: '0.875rem', textTransform: 'capitalize', cursor: 'pointer' }}>
                          <input 
                            type="radio" 
                            name="category" 
                            checked={selectedCategory === cat} 
                            onChange={() => setSelectedCategory(cat)}
                            style={{ accentColor: '#755b00' }}
                          />
                          <span>{cat === 'all' ? 'All Collections' : cat}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Material Filter */}
                  <div style={{ marginBottom: '24px' }}>
                    <h4 style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '12px' }}>Precious Material</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {['all', 'diamond', 'gold', 'rose-gold', 'platinum'].map((mat) => (
                        <label key={mat} className="flex items-center gap-2" style={{ fontSize: '0.875rem', textTransform: 'capitalize', cursor: 'pointer' }}>
                          <input 
                            type="radio" 
                            name="material" 
                            checked={selectedMaterial === mat} 
                            onChange={() => setSelectedMaterial(mat)}
                            style={{ accentColor: '#755b00' }}
                          />
                          <span>{mat === 'all' ? 'All Materials' : mat.replace('-', ' ')}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Price range selector */}
                  <div style={{ marginBottom: '24px' }}>
                    <div className="flex justify-between" style={{ marginBottom: '8px' }}>
                      <h4 style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Max Price</h4>
                      <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>${priceRange.toLocaleString()}</span>
                    </div>
                    <input 
                      type="range" 
                      min="5000" 
                      max="50000" 
                      step="1000"
                      value={priceRange} 
                      onChange={(e) => setPriceRange(Number(e.target.value))}
                      style={{ width: '100%', accentColor: '#755b00' }}
                    />
                  </div>

                  {/* Reset Filters CTA */}
                  <button 
                    className="btn-secondary" 
                    style={{ width: '100%', fontSize: '0.75rem', padding: '10px' }}
                    onClick={() => {
                      setSelectedCategory('all');
                      setSelectedMaterial('all');
                      setPriceRange(50000);
                      setPriceSort('default');
                      setSearchQuery('');
                    }}
                  >
                    Clear Filters
                  </button>
                </div>
              </div>

              <style dangerouslySetInnerHTML={{__html: `
                @media (min-width: 900px) {
                  #shop-sidebar { display: block !important; }
                  #shop-grid-col { grid-column: span 9 !important; }
                }
              `}} />

              {/* PRODUCTS GRID SECTION */}
              <div style={{ gridColumn: 'span 12' }} id="shop-grid-col">
                {/* Search Sort Info Bar */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'between',
                  alignItems: 'center',
                  backgroundColor: '#f2ede5',
                  padding: '12px 20px',
                  borderRadius: '4px',
                  border: '1px solid #d0c5b2',
                  marginBottom: '24px'
                }}>
                  <p style={{ fontSize: '0.875rem', color: '#5f5e5e' }}>
                    Showing <strong style={{ color: '#0a0a0a' }}>{getFilteredProducts().length}</strong> premium heirlooms
                  </p>
                  
                  {/* Price Sort Selection */}
                  <div className="flex items-center gap-2">
                    <span style={{ fontSize: '0.8125rem', color: '#5f5e5e' }}>Sort:</span>
                    <select 
                      value={priceSort} 
                      onChange={(e) => setPriceSort(e.target.value)}
                      style={{
                        padding: '6px 12px',
                        border: '1px solid #d0c5b2',
                        borderRadius: '4px',
                        fontSize: '0.8125rem',
                        backgroundColor: '#fef9f1'
                      }}
                    >
                      <option value="default">Release Date</option>
                      <option value="low-to-high">Price: Low to High</option>
                      <option value="high-to-low">Price: High to Low</option>
                    </select>
                  </div>
                </div>

                {/* Grid */}
                {getFilteredProducts().length === 0 ? (
                  <div style={{
                    padding: '80px 24px',
                    textAlign: 'center',
                    backgroundColor: 'white',
                    borderRadius: '6px',
                    border: '1px solid #d0c5b2'
                  }}>
                    <Info size={40} style={{ color: '#7e7665', marginBottom: '16px' }} />
                    <h3 className="font-serif" style={{ fontSize: '1.5rem', marginBottom: '8px' }}>No Artifacts Found</h3>
                    <p style={{ color: '#5f5e5e', marginBottom: '24px' }}>No items match your selected filter criteria. Try clearing some search parameters.</p>
                    <button className="btn-gold" onClick={() => {
                      setSelectedCategory('all');
                      setSelectedMaterial('all');
                      setPriceRange(50000);
                      setPriceSort('default');
                      setSearchQuery('');
                    }}>
                      Reset All Filters
                    </button>
                  </div>
                ) : (
                  <div className="luxury-grid">
                    {getFilteredProducts().map((product) => {
                      return (
                        <div key={product.id} className="product-card" style={{ animation: 'fadeIn 0.5s ease-out' }}>
                          {product.isNewArrival && (
                            <span style={{ position: 'absolute', top: '12px', left: '12px', zIndex: 5 }} className="badge-gold">
                              New Arrival
                            </span>
                          )}
                          {product.isOffer && (
                            <span style={{ position: 'absolute', top: '12px', left: '12px', zIndex: 5 }} className="badge-rose">
                              Special Offer
                            </span>
                          )}
                          <button 
                            style={{ position: 'absolute', top: '12px', right: '12px', zIndex: 5, backgroundColor: 'white', padding: '6px', borderRadius: '50%' }}
                            onClick={() => toggleWishlist(product)}
                          >
                            <Heart size={16} fill={wishlist.find((w) => w.id === product.id) ? '#7b5455' : 'transparent'} color={wishlist.find((w) => w.id === product.id) ? '#7b5455' : '#7e7665'} />
                          </button>

                          <div className="img-container" onClick={() => { setSelectedProductId(product.id); setCurrentView('product-detail'); window.scrollTo(0,0); }}>
                            <img src={product.image} alt={product.name} />
                          </div>

                          <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#5f5e5e', marginBottom: '4px' }}>
                              {product.category} • {product.material.replace('-', ' ')}
                            </span>
                            <h3 
                              className="font-serif" 
                              style={{ fontSize: '1.1rem', marginBottom: '8px', cursor: 'pointer' }}
                              onClick={() => { setSelectedProductId(product.id); setCurrentView('product-detail'); window.scrollTo(0,0); }}
                            >
                              {product.name}
                            </h3>
                            <div className="flex items-center" style={{ gap: '4px', marginBottom: '16px' }}>
                              <Star size={12} fill="#c9a84c" color="#c9a84c" />
                              <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{product.rating}</span>
                              <span style={{ fontSize: '0.75rem', color: '#7e7665' }}>({product.reviewsCount})</span>
                            </div>
                            
                            <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'between' }}>
                              <div>
                                {product.isOffer ? (
                                  <div className="flex items-center" style={{ gap: '8px' }}>
                                    <span style={{ textDecoration: 'line-through', color: '#7e7665', fontSize: '0.8125rem' }}>${product.price.toLocaleString()}</span>
                                    <span style={{ color: '#7b5455', fontWeight: 600, fontSize: '1.05rem' }}>${product.offerPrice?.toLocaleString()}</span>
                                  </div>
                                ) : (
                                  <span style={{ fontWeight: 600, fontSize: '1.05rem' }}>${product.price.toLocaleString()}</span>
                                )}
                              </div>
                              <button 
                                className="btn-gold" 
                                style={{ padding: '6px 12px', fontSize: '0.75rem' }}
                                onClick={() => addToCart(product, 1, '6', 'Platinum 950')}
                              >
                                Acquire
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================= PRODUCT DETAIL VIEW ================= */}
        {currentView === 'product-detail' && (
          <div className="container-luxury py-12 animate-fade-in">
            {/* Breadcrumb navigation */}
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '0.8125rem', color: '#5f5e5e', marginBottom: '32px' }}>
              <span style={{ cursor: 'pointer' }} onClick={() => setCurrentView('home')}>Home</span>
              <ChevronRight size={12} />
              <span style={{ cursor: 'pointer' }} onClick={() => setCurrentView('shop')}>Shop</span>
              <ChevronRight size={12} />
              <span style={{ textTransform: 'capitalize' }}>{selectedProduct.category}</span>
              <ChevronRight size={12} />
              <strong style={{ color: '#0a0a0a' }}>{selectedProduct.name}</strong>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '48px', marginBottom: '64px' }}>
              
              {/* Product Gallery */}
              <div>
                <div style={{
                  backgroundColor: '#f2ede5',
                  borderRadius: '6px',
                  overflow: 'hidden',
                  position: 'relative',
                  border: '1px solid #d0c5b2',
                  aspectRatio: '1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px'
                }}>
                  <img 
                    src={selectedProduct.images[activeDetailImageIndex] || selectedProduct.image} 
                    alt={selectedProduct.name} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <button 
                    style={{ position: 'absolute', top: '16px', right: '16px', backgroundColor: 'white', padding: '8px', borderRadius: '50%', boxShadow: 'var(--shadow-sm)' }}
                    onClick={() => toggleWishlist(selectedProduct)}
                  >
                    <Heart size={18} fill={wishlist.find((w) => w.id === selectedProduct.id) ? '#7b5455' : 'transparent'} color={wishlist.find((w) => w.id === selectedProduct.id) ? '#7b5455' : '#7e7665'} />
                  </button>
                </div>
                
                {/* Thumbnails row */}
                <div className="flex" style={{ gap: '12px' }}>
                  {selectedProduct.images.map((img, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setActiveDetailImageIndex(idx)}
                      style={{
                        width: '70px',
                        height: '70px',
                        borderRadius: '4px',
                        overflow: 'hidden',
                        border: activeDetailImageIndex === idx ? '2px solid #755b00' : '1px solid #d0c5b2',
                        backgroundColor: '#f2ede5'
                      }}
                    >
                      <img src={img} alt="detail thumbnail" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Product Configuration details */}
              <div>
                <span className="badge-gold" style={{ marginBottom: '8px', display: 'inline-block' }}>GIA CERTIFIED</span>
                <h1 className="font-serif" style={{ fontSize: '2.25rem', marginBottom: '12px' }}>{selectedProduct.name}</h1>
                
                <div className="flex items-center" style={{ gap: '16px', marginBottom: '24px' }}>
                  <div className="flex items-center" style={{ gap: '4px' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill={i < Math.floor(selectedProduct.rating) ? '#c9a84c' : 'transparent'} color="#c9a84c" />
                    ))}
                  </div>
                  <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{selectedProduct.rating} Rating</span>
                  <span style={{ color: '#7e7665', fontSize: '0.875rem' }}>|</span>
                  <span style={{ fontSize: '0.875rem', color: '#5f5e5e' }}>{selectedProduct.reviewsCount} customer inquiries</span>
                </div>

                <div style={{ marginBottom: '24px' }}>
                  {selectedProduct.isOffer ? (
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
                      <span style={{ fontSize: '2rem', fontWeight: 700, color: '#7b5455' }}>${selectedProduct.offerPrice?.toLocaleString()}</span>
                      <span style={{ fontSize: '1.25rem', textDecoration: 'line-through', color: '#7e7665' }}>${selectedProduct.price.toLocaleString()}</span>
                      <span style={{ color: '#7b5455', fontSize: '0.875rem', fontWeight: 'bold' }}>SAVE ${(selectedProduct.price - (selectedProduct.offerPrice || 0)).toLocaleString()}</span>
                    </div>
                  ) : (
                    <span style={{ fontSize: '2rem', fontWeight: 700 }}>${selectedProduct.price.toLocaleString()}</span>
                  )}
                  <p style={{ fontSize: '0.8125rem', color: '#7e7665', marginTop: '4px' }}>Complimentary insured courier delivery &amp; premium mahogany packaging included.</p>
                </div>

                <p style={{ lineHeight: 1.6, color: '#5f5e5e', marginBottom: '32px' }}>
                  {selectedProduct.description}
                </p>

                {/* Sizing & Material Selectors */}
                {selectedProduct.category === 'rings' && (
                  <div style={{ marginBottom: '24px' }}>
                    <div className="flex justify-between" style={{ marginBottom: '8px' }}>
                      <label style={{ fontSize: '0.8125rem', fontWeight: 600, textTransform: 'uppercase' }}>Select Ring Size (US)</label>
                      <button style={{ fontSize: '0.75rem', textDecoration: 'underline', color: '#755b00' }}>Sizing Assistant</button>
                    </div>
                    <div className="flex" style={{ gap: '8px' }}>
                      {['5', '6', '7', '8', '9'].map((size) => (
                        <button 
                          key={size}
                          onClick={() => setSelectedProductSize(size)}
                          style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            border: selectedProductSize === size ? '2px solid #755b00' : '1px solid #d0c5b2',
                            backgroundColor: selectedProductSize === size ? '#ffe08f' : 'white',
                            color: '#0a0a0a',
                            fontWeight: 'bold',
                            fontSize: '0.875rem'
                          }}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div style={{ marginBottom: '32px' }}>
                  <label style={{ fontSize: '0.8125rem', fontWeight: 600, textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Precious Metal Casting</label>
                  <div className="flex" style={{ gap: '8px' }}>
                    {['Platinum 950', '18K Yellow Gold', '18K Rose Gold', '18K White Gold'].map((metal) => (
                      <button
                        key={metal}
                        onClick={() => setSelectedProductMetal(metal)}
                        style={{
                          padding: '8px 16px',
                          borderRadius: '4px',
                          border: selectedProductMetal === metal ? '2px solid #755b00' : '1px solid #d0c5b2',
                          backgroundColor: selectedProductMetal === metal ? '#ffe08f' : 'white',
                          fontSize: '0.8125rem',
                          fontWeight: 500
                        }}
                      >
                        {metal}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Primary CTA Buttons */}
                <div className="flex gap-4" style={{ marginBottom: '40px' }}>
                  <button 
                    className="btn-gold" 
                    style={{ flex: 2, padding: '16px' }}
                    onClick={() => addToCart(selectedProduct, 1, selectedProductSize, selectedProductMetal)}
                  >
                    Acquire Artifact <ShoppingBag size={16} style={{ marginLeft: '8px' }} />
                  </button>
                  <button 
                    className="btn-outline" 
                    style={{ flex: 1, padding: '16px' }}
                    onClick={() => toggleWishlist(selectedProduct)}
                  >
                    Wishlist <Heart size={16} fill={wishlist.find((w) => w.id === selectedProduct.id) ? '#7b5455' : 'transparent'} />
                  </button>
                </div>

                {/* Accordion list */}
                <div className="luxury-details">
                  <details open>
                    <summary>Features &amp; Elements <ChevronRight size={14} /></summary>
                    <div className="details-content">
                      <ul style={{ paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {selectedProduct.features.map((f, i) => <li key={i}>{f}</li>)}
                      </ul>
                    </div>
                  </details>
                  <details>
                    <summary>GIA Specifications <ChevronRight size={14} /></summary>
                    <div className="details-content">
                      <table style={{ width: '100%', fontSize: '0.875rem' }}>
                        <tbody>
                          <tr>
                            <td style={{ padding: '6px 0', fontWeight: 600 }}>Casting Metal:</td>
                            <td style={{ color: '#0a0a0a' }}>{selectedProduct.specifications.metal}</td>
                          </tr>
                          <tr>
                            <td style={{ padding: '6px 0', fontWeight: 600 }}>Metal Purity:</td>
                            <td style={{ color: '#0a0a0a' }}>{selectedProduct.specifications.purity}</td>
                          </tr>
                          <tr>
                            <td style={{ padding: '6px 0', fontWeight: 600 }}>Stone Type:</td>
                            <td style={{ color: '#0a0a0a' }}>{selectedProduct.specifications.stone}</td>
                          </tr>
                          <tr>
                            <td style={{ padding: '6px 0', fontWeight: 600 }}>Total Weight:</td>
                            <td style={{ color: '#0a0a0a' }}>{selectedProduct.specifications.stoneWeight}</td>
                          </tr>
                          <tr>
                            <td style={{ padding: '6px 0', fontWeight: 600 }}>Diamond Clarity:</td>
                            <td style={{ color: '#0a0a0a' }}>{selectedProduct.specifications.stoneClarity}</td>
                          </tr>
                          <tr>
                            <td style={{ padding: '6px 0', fontWeight: 600 }}>GIA Report:</td>
                            <td style={{ color: '#755b00', fontWeight: 'bold' }}>{selectedProduct.specifications.certification}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </details>
                </div>
              </div>
            </div>

            {/* REVIEWS SECTION */}
            <section style={{ borderTop: '1px solid #d0c5b2', paddingTop: '48px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '48px' }}>
                {/* Existing Reviews */}
                <div>
                  <h3 className="font-serif" style={{ fontSize: '1.75rem', marginBottom: '24px' }}>Client Inquiries &amp; Reviews</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    {reviewsList.map((review) => (
                      <div key={review.id} style={{ borderBottom: '1px solid #e5e2e1', paddingBottom: '20px' }}>
                        <div className="flex justify-between items-center" style={{ marginBottom: '8px' }}>
                          <span style={{ fontWeight: 600, fontSize: '0.9375rem' }}>{review.userName}</span>
                          <span style={{ fontSize: '0.75rem', color: '#7e7665' }}>{review.date}</span>
                        </div>
                        <div className="flex items-center" style={{ gap: '4px', marginBottom: '8px' }}>
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={12} fill={i < review.rating ? '#c9a84c' : 'transparent'} color="#c9a84c" />
                          ))}
                          {review.verified && <span style={{ fontSize: '0.625rem', backgroundColor: '#e5e2e1', padding: '2px 6px', marginLeft: '8px', borderRadius: '2px', color: '#755b00', fontWeight: 'bold' }}>Verified Owner</span>}
                        </div>
                        <p style={{ fontSize: '0.875rem', color: '#5f5e5e', lineHeight: 1.5 }}>{review.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Submit review form */}
                <div style={{ backgroundColor: 'white', padding: '32px', borderRadius: '6px', border: '1px solid #d0c5b2' }}>
                  <h4 className="font-serif" style={{ fontSize: '1.25rem', marginBottom: '16px' }}>Submit Your Valuation</h4>
                  <form onSubmit={handleAddReview} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>Your Name / Title</label>
                      <input 
                        type="text" 
                        className="luxury-input"
                        placeholder="e.g. Lady Katherine M."
                        value={newReview.userName}
                        onChange={(e) => setNewReview((prev) => ({ ...prev, userName: e.target.value }))}
                        required
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>Rating Appreciation</label>
                      <select 
                        value={newReview.rating} 
                        onChange={(e) => setNewReview((prev) => ({ ...prev, rating: Number(e.target.value) }))}
                        style={{ padding: '8px', border: '1px solid #d0c5b2', width: '100%', borderRadius: '4px', backgroundColor: '#fef9f1' }}
                      >
                        <option value="5">★★★★★ Exceptional (5/5)</option>
                        <option value="4">★★★★☆ Very Fine (4/5)</option>
                        <option value="3">★★★☆☆ Commendable (3/5)</option>
                        <option value="2">★★☆☆☆ Fair (2/5)</option>
                        <option value="1">★☆☆☆☆ Disappointing (1/5)</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>Comment / Experience</label>
                      <textarea 
                        className="luxury-input" 
                        rows={4}
                        placeholder="Share your experience regarding diamond dispersion, mount polishing, or boutique service..."
                        value={newReview.comment}
                        onChange={(e) => setNewReview((prev) => ({ ...prev, comment: e.target.value }))}
                        required
                        style={{ resize: 'none', border: '1px solid #d0c5b2', padding: '8px', borderRadius: '4px' }}
                      />
                    </div>
                    <button type="submit" className="btn-gold" style={{ width: '100%' }}>Submit Review</button>
                  </form>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ================= BRIDAL SUITE VIEW ================= */}
        {currentView === 'bridal' && (
          <div className="animate-fade-in">
            {/* Elegant Matrimonial Header banner */}
            <section style={{
              height: '50vh',
              minHeight: '350px',
              backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.4)), url("https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1920&auto=format&fit=crop")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              display: 'flex',
              alignItems: 'center',
              color: 'white',
              textAlign: 'center'
            }}>
              <div className="container-luxury w-full">
                <span className="badge-rose" style={{ backgroundColor: '#ffffff', color: '#7b5455', padding: '6px 12px' }}>THE WEDDING HEIRLOOM ATELIER</span>
                <h1 className="font-serif text-white mt-4" style={{ fontSize: '3rem', color: '#ffffff' }}>Private Matrimonial Design Suite</h1>
                <p style={{ maxWidth: '600px', margin: '16px auto 0', color: '#e5e2e1', fontSize: '1.1rem', fontWeight: 300 }}>
                  Begin your forever with meticulously coordinates sets, GIA certified diamond engagement centerpieces, and handmade wedding bands designed by our master goldsmith.
                </p>
              </div>
            </section>

            {/* CURATED BRIDAL SETS SHOWCASE */}
            <section className="container-luxury py-16">
              <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                <span style={{ fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#7b5455' }}>Pure Romance</span>
                <h2 className="font-serif" style={{ fontSize: '2.25rem', marginTop: '8px' }}>The Matrimonial Masterpieces</h2>
                <div style={{ width: '40px', height: '1.5px', backgroundColor: '#7b5455', margin: '16px auto 0' }}></div>
              </div>

              <div className="luxury-grid" style={{ marginBottom: '64px' }}>
                {PRODUCTS.filter(p => p.category === 'rings').slice(0, 3).map((prod) => (
                  <div key={prod.id} className="product-card" style={{ borderColor: 'var(--tertiary-rose-container)' }}>
                    <div className="img-container" onClick={() => { setSelectedProductId(prod.id); setCurrentView('product-detail'); window.scrollTo(0,0); }}>
                      <img src={prod.image} alt={prod.name} />
                    </div>
                    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                      <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#7b5455', marginBottom: '4px' }}>
                        Bridal Eternity Ring
                      </span>
                      <h3 className="font-serif" style={{ fontSize: '1.15rem', marginBottom: '8px' }}>{prod.name}</h3>
                      <p style={{ fontSize: '0.875rem', color: '#5f5e5e', lineHeight: 1.5, marginBottom: '16px' }}>{prod.description.substring(0, 100)}...</p>
                      <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'between', alignItems: 'center' }}>
                        <span style={{ fontWeight: 600 }}>${prod.price.toLocaleString()}</span>
                        <button className="btn-gold" style={{ backgroundColor: '#7b5455', padding: '8px 16px', fontSize: '0.75rem' }} onClick={() => { setSelectedProductId(prod.id); setCurrentView('product-detail'); window.scrollTo(0,0); }}>
                          Configure Ring
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* DUAL SECTION: VIP HEIRLOOM SERVICE & BOOKING FORM */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '48px', alignItems: 'stretch' }}>
                {/* Info Text */}
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <h3 className="font-serif" style={{ fontSize: '1.75rem', marginBottom: '16px' }}>Custom Bridal Design Consultation</h3>
                  <p style={{ color: '#5f5e5e', lineHeight: 1.7, marginBottom: '20px' }}>
                    A marriage represents the beautiful union of two unique paths. Let our design atelier transform your love story into a custom structural monument. We invite you to schedule a complimentary, private bridal consultation.
                  </p>
                  <p style={{ color: '#5f5e5e', lineHeight: 1.7, marginBottom: '32px' }}>
                    Enjoy premium champagne and French pastries while exploring private gem collections, choosing metal casts, and discussing sizing alterations in absolute isolation inside our vault viewing lounges.
                  </p>
                  <div style={{ display: 'flex', gap: '24px' }}>
                    <div>
                      <h4 className="font-serif text-rose" style={{ fontSize: '1.25rem', marginBottom: '4px' }}>GIA Grading</h4>
                      <p style={{ fontSize: '0.8125rem', color: '#7e7665' }}>Examine conflict-free certified stones with 10x gem loupes.</p>
                    </div>
                    <div>
                      <h4 className="font-serif text-rose" style={{ fontSize: '1.25rem', marginBottom: '4px' }}>Custom Casts</h4>
                      <p style={{ fontSize: '0.8125rem', color: '#7e7665' }}>Choose Platinum 950 or warm 18K yellow, rose, or white gold alloys.</p>
                    </div>
                  </div>
                </div>

                {/* Interactive Booking Form */}
                <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '6px', border: '1px solid #dfa0a0', boxShadow: 'var(--shadow-md)' }}>
                  <h4 className="font-serif text-rose" style={{ fontSize: '1.35rem', marginBottom: '4px', textAlign: 'center' }}>Schedule Concierge Appointment</h4>
                  <p style={{ fontSize: '0.8125rem', color: '#7e7665', textAlign: 'center', marginBottom: '24px' }}>Complementary lounge hospitality &amp; GIA consultation</p>
                  
                  <form onSubmit={handleBookBridal} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                      <div>
                        <label style={{ fontSize: '0.75rem', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Full Name</label>
                        <input 
                          type="text" 
                          required 
                          className="luxury-input"
                          placeholder="Eleanor Sterling"
                          value={bridalForm.name}
                          onChange={(e) => setBridalForm(p => ({ ...p, name: e.target.value }))}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.75rem', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Contact Email</label>
                        <input 
                          type="email" 
                          required 
                          className="luxury-input"
                          placeholder="eleanor@sterling.com"
                          value={bridalForm.email}
                          onChange={(e) => setBridalForm(p => ({ ...p, email: e.target.value }))}
                        />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                      <div>
                        <label style={{ fontSize: '0.75rem', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Desired Date</label>
                        <input 
                          type="date" 
                          required 
                          className="luxury-input"
                          value={bridalForm.date}
                          onChange={(e) => setBridalForm(p => ({ ...p, date: e.target.value }))}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.75rem', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Preferred Time</label>
                        <select 
                          className="luxury-input"
                          value={bridalForm.time}
                          onChange={(e) => setBridalForm(p => ({ ...p, time: e.target.value }))}
                        >
                          <option value="11:00 AM">11:00 AM</option>
                          <option value="14:00 PM">14:00 PM</option>
                          <option value="16:00 PM">16:00 PM</option>
                          <option value="18:00 PM">18:00 PM</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Bespoke Preference style</label>
                      <select 
                        className="luxury-input"
                        value={bridalForm.stylePreference}
                        onChange={(e) => setBridalForm(p => ({ ...p, stylePreference: e.target.value }))}
                      >
                        <option value="Classic Elegance">Classic Round Solitaire</option>
                        <option value="Modern Architectural">Geometric Emerald Cuts</option>
                        <option value="Bold Splendor">Cushion Cut Pave Halo</option>
                        <option value="Eternity Harmony">Matrimonial Diamond Bands</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Secure Mobile Telephone</label>
                      <input 
                        type="tel" 
                        required 
                        className="luxury-input" 
                        placeholder="+44 7911 5543" 
                        value={bridalForm.phone}
                        onChange={(e) => setBridalForm(p => ({ ...p, phone: e.target.value }))}
                      />
                    </div>

                    <button 
                      type="submit" 
                      className="btn-gold" 
                      style={{ backgroundColor: '#7b5455', color: 'white', marginTop: '8px' }}
                    >
                      Authorize Bridal Consultation
                    </button>
                  </form>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ================= OFFERS VIEW ================= */}
        {currentView === 'offers' && (
          <div className="container-luxury py-12 animate-fade-in">
            <div style={{ marginBottom: '48px', textAlign: 'center' }}>
              <span className="badge-rose" style={{ marginBottom: '8px', display: 'inline-block' }}>Exclusive VIP Reserve</span>
              <h1 className="font-serif" style={{ fontSize: '2.5rem', marginTop: '8px', marginBottom: '12px' }}>Active Showroom Adjustments</h1>
              <p style={{ color: '#5f5e5e', maxWidth: '600px', margin: '0 auto' }}>Copy one of our active luxury promocodes below to apply exclusive elite reserve values to your premium catalog carts.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', maxWidth: '800px', margin: '0 auto' }}>
              {OFFERS.map((offer) => (
                <div key={offer.code} style={{
                  backgroundColor: 'white',
                  borderRadius: '6px',
                  border: '1.5px dashed #c9a84c',
                  overflow: 'hidden',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  {/* Visual Teaser */}
                  <div style={{ height: '200px', position: 'relative' }}>
                    <img src={offer.imageUrl} alt={offer.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', top: '12px', left: '12px', backgroundColor: '#755b00', color: 'white', padding: '6px 12px', fontSize: '0.875rem', fontWeight: 'bold', borderRadius: '2px' }}>
                      {offer.discount}
                    </div>
                  </div>

                  {/* Coupon Details */}
                  <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <h3 className="font-serif" style={{ fontSize: '1.35rem', color: '#755b00', marginBottom: '8px' }}>{offer.title}</h3>
                    <p style={{ fontSize: '0.875rem', color: '#5f5e5e', lineHeight: 1.6, marginBottom: '20px' }}>{offer.description}</p>
                    
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'between', marginTop: 'auto' }}>
                      <span style={{ fontSize: '0.75rem', color: '#7e7665' }}>Expires: {offer.expires}</span>
                      <button 
                        className="btn-gold" 
                        style={{ padding: '8px 16px', fontSize: '0.75rem' }}
                        onClick={() => handleCopyCode(offer.code)}
                      >
                        Copy Promo Code <Copy size={12} style={{ marginLeft: '6px' }} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Promo Instructions */}
            <div style={{
              backgroundColor: '#f2ede5',
              padding: '32px',
              borderRadius: '6px',
              border: '1px solid #d0c5b2',
              maxWidth: '800px',
              margin: '48px auto 0',
              textAlign: 'center'
            }}>
              <h3 className="font-serif" style={{ fontSize: '1.25rem', marginBottom: '8px' }}>How to Claim Active Adjustments</h3>
              <p style={{ fontSize: '0.875rem', color: '#5f5e5e', lineHeight: 1.6 }}>
                Simply copy any code using the golden button. The code will automatically load into your clipboard buffer. At the bottom of the Cart page, type or paste the code inside the coupon promotion box and select "Apply Code" to claim your premium adjustment credit before checkout.
              </p>
            </div>
          </div>
        )}

        {/* ================= STORE LOCATOR VIEW ================= */}
        {currentView === 'stores' && (
          <div className="container-luxury py-12 animate-fade-in">
            <div style={{ marginBottom: '40px', textAlign: 'center' }}>
              <span style={{ fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#755b00' }}>Global Footprint</span>
              <h1 className="font-serif" style={{ fontSize: '2.5rem', marginTop: '8px', marginBottom: '12px' }}>Luxury Flagship Boutiques</h1>
              <p style={{ color: '#5f5e5e', maxWidth: '600px', margin: '0 auto' }}>Visit our private salons or book a secure, personalized, face-to-face diamond review.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', marginBottom: '64px' }}>
              {STORES.map((store) => (
                <div key={store.id} style={{
                  backgroundColor: 'white',
                  borderRadius: '6px',
                  border: selectedStoreForBooking?.id === store.id ? '2px solid #755b00' : '1px solid #d0c5b2',
                  padding: '32px',
                  boxShadow: 'var(--shadow-sm)',
                  display: 'flex',
                  flexDirection: 'column'
                }}>
                  <div className="flex items-center gap-2" style={{ marginBottom: '16px' }}>
                    <MapPin size={20} style={{ color: '#755b00' }} />
                    <h3 className="font-serif" style={{ fontSize: '1.5rem' }}>{store.city} Flagship</h3>
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.875rem', color: '#5f5e5e', marginBottom: '24px', flex: 1 }}>
                    <p><strong>Boutique Name:</strong> {store.name}</p>
                    <p><strong>Address:</strong> {store.address}</p>
                    <p><strong>Direct Line:</strong> {store.phone}</p>
                    <p><strong>Hours:</strong> {store.hours}</p>
                  </div>

                  <div style={{ borderTop: '1px solid #e5e2e1', paddingTop: '20px', marginBottom: '24px' }}>
                    <h4 style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#0a0a0a', marginBottom: '12px' }}>SALON SERVICES</h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px', paddingLeft: '16px', fontSize: '0.8125rem', color: '#5f5e5e' }}>
                      {store.services.map((serv, index) => <li key={index}>{serv}</li>)}
                    </ul>
                  </div>

                  <button 
                    className="btn-gold" 
                    style={{ width: '100%', marginTop: 'auto' }}
                    onClick={() => {
                      setSelectedStoreForBooking(store);
                      const el = document.getElementById('booking-form-anchor');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Schedule Boutique Visit
                  </button>
                </div>
              ))}
            </div>

            {/* DYNAMIC BOOKING SYSTEM ANCHOR */}
            {selectedStoreForBooking && (
              <div id="booking-form-anchor" style={{
                backgroundColor: 'white',
                border: '1.5px solid #c9a84c',
                borderRadius: '6px',
                padding: '40px',
                maxWidth: '650px',
                margin: '0 auto',
                animation: 'fadeIn 0.5s ease-out'
              }}>
                <div className="flex justify-between items-center" style={{ marginBottom: '24px' }}>
                  <div>
                    <h3 className="font-serif text-gold" style={{ fontSize: '1.5rem' }}>Book Showroom Appointment</h3>
                    <p style={{ fontSize: '0.8125rem', color: '#7e7665' }}>At the {selectedStoreForBooking.name}</p>
                  </div>
                  <button 
                    onClick={() => setSelectedStoreForBooking(null)}
                    style={{ padding: '6px', border: '1px solid #d0c5b2', borderRadius: '50%' }}
                  >
                    <X size={16} />
                  </button>
                </div>

                <form onSubmit={handleBookStore} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Your Name / Title</label>
                      <input 
                        type="text" 
                        required 
                        className="luxury-input" 
                        placeholder="e.g. Lord Charles P." 
                        value={storeBookingDetails.name}
                        onChange={(e) => setStoreBookingDetails(p => ({ ...p, name: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Telephone Number</label>
                      <input 
                        type="tel" 
                        required 
                        className="luxury-input" 
                        placeholder="+44 7911 9988" 
                        value={storeBookingDetails.phone}
                        onChange={(e) => setStoreBookingDetails(p => ({ ...p, phone: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Boutique Date</label>
                      <input 
                        type="date" 
                        required 
                        className="luxury-input"
                        value={storeBookingDetails.date}
                        onChange={(e) => setStoreBookingDetails(p => ({ ...p, date: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Boutique Hour</label>
                      <select 
                        className="luxury-input"
                        value={storeBookingDetails.time}
                        onChange={(e) => setStoreBookingDetails(p => ({ ...p, time: e.target.value }))}
                      >
                        <option value="10:00 AM">10:00 AM</option>
                        <option value="11:30 AM">11:30 AM</option>
                        <option value="13:00 PM">1:00 PM</option>
                        <option value="15:00 PM">3:00 PM</option>
                        <option value="17:30 PM">5:30 PM</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.75rem', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Concierge Service Required</label>
                    <select 
                      className="luxury-input"
                      value={storeBookingDetails.service}
                      onChange={(e) => setStoreBookingDetails(p => ({ ...p, service: e.target.value }))}
                    >
                      <option value="Private VIP Diamond Viewing">Private VIP Diamond Valuation</option>
                      <option value="Custom Solitaire Band Design">Custom Solitaire Band Design</option>
                      <option value="matrimonial Wedding Coordination">Matrimonial Wedding Bands Design</option>
                      <option value="Fine jewelry Deep Laser Cleaning">Fine Jewelry Deep Laser Cleaning</option>
                    </select>
                  </div>

                  <button type="submit" className="btn-gold" style={{ width: '100%', marginTop: '12px' }}>
                    Request Boutique Appointment
                  </button>
                </form>
              </div>
            )}
          </div>
        )}

        {/* ================= SHOPPING CART VIEW ================= */}
        {currentView === 'cart' && (
          <div className="container-luxury py-12 animate-fade-in">
            <h1 className="font-serif text-center" style={{ fontSize: '2.5rem', marginBottom: '40px' }}>Your Showroom Acquisition Cart</h1>

            {cart.length === 0 ? (
              <div style={{
                padding: '80px 24px',
                textAlign: 'center',
                backgroundColor: 'white',
                borderRadius: '6px',
                border: '1px solid #d0c5b2',
                maxWidth: '600px',
                margin: '0 auto'
              }}>
                <ShoppingBag size={48} style={{ color: '#7e7665', marginBottom: '16px' }} />
                <h3 className="font-serif" style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Your Cart is Empty</h3>
                <p style={{ color: '#5f5e5e', marginBottom: '24px' }}>Discover the perfect matrimonial set, rings, or necklaces from our showroom catalog.</p>
                <button className="btn-gold" onClick={() => setCurrentView('shop')}>
                  Browse Collections
                </button>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '32px' }}>
                
                {/* Cart Items List */}
                <div style={{ gridColumn: 'span 12' }} id="cart-list-col">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {cart.map((item, index) => {
                      const price = item.product.isOffer && item.product.offerPrice ? item.product.offerPrice : item.product.price;
                      return (
                        <div key={index} style={{
                          backgroundColor: 'white',
                          borderRadius: '6px',
                          border: '1px solid #d0c5b2',
                          padding: '24px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '24px',
                          flexWrap: 'wrap'
                        }}>
                          {/* Image */}
                          <div style={{ width: '80px', height: '80px', borderRadius: '4px', overflow: 'hidden', backgroundColor: '#f2ede5' }}>
                            <img src={item.product.image} alt={item.product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          </div>

                          {/* Info */}
                          <div style={{ flex: 1, minWidth: '200px' }}>
                            <h3 className="font-serif" style={{ fontSize: '1.15rem', marginBottom: '4px' }}>{item.product.name}</h3>
                            <p style={{ fontSize: '0.8125rem', color: '#5f5e5e' }}>
                              Metal: <strong>{item.metal}</strong> {item.product.category === 'rings' && (<span>• Size: <strong>{item.size}</strong></span>)}
                            </p>
                          </div>

                          {/* Price */}
                          <div>
                            <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>${price.toLocaleString()}</span>
                          </div>

                          {/* Qty adjustments */}
                          <div className="flex items-center" style={{ gap: '12px', border: '1px solid #d0c5b2', borderRadius: '4px', padding: '4px 8px' }}>
                            <button onClick={() => updateCartQty(index, -1)} style={{ padding: '4px' }}><Minus size={14} /></button>
                            <span style={{ fontWeight: 'bold', fontSize: '0.875rem', width: '20px', textAlign: 'center' }}>{item.quantity}</span>
                            <button onClick={() => updateCartQty(index, 1)} style={{ padding: '4px' }}><Plus size={14} /></button>
                          </div>

                          {/* Actions */}
                          <button 
                            onClick={() => removeCartItem(index)}
                            style={{ color: '#ba1a1a', padding: '8px' }}
                            title="Remove item"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* DUAL ACTION: BACK & GO TO CHECKOUT */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginTop: '32px' }}>
                    {/* Promo Box */}
                    <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '6px', border: '1px solid #d0c5b2' }}>
                      <label style={{ fontSize: '0.8125rem', fontWeight: 600, display: 'block', marginBottom: '8px', textTransform: 'uppercase' }}>Apply Reserve Promotion Code</label>
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          placeholder="e.g. ROYALTY10"
                          value={couponInput}
                          onChange={(e) => setCouponInput(e.target.value)}
                          style={{
                            padding: '8px 12px',
                            border: '1px solid #d0c5b2',
                            borderRadius: '4px',
                            fontSize: '0.875rem',
                            flex: 1
                          }}
                        />
                        <button 
                          className="btn-gold" 
                          style={{ padding: '8px 16px', fontSize: '0.75rem' }}
                          onClick={() => handleApplyCoupon(couponInput)}
                        >
                          Apply Code
                        </button>
                      </div>
                      {appliedCoupon && (
                        <div className="flex items-center justify-between" style={{ marginTop: '12px', backgroundColor: '#e5e2e1', padding: '6px 12px', borderRadius: '2px' }}>
                          <span style={{ fontSize: '0.8125rem', color: '#755b00', fontWeight: 'bold' }}>✓ Coupon "{appliedCoupon.code}" active!</span>
                          <button style={{ fontSize: '0.75rem', textDecoration: 'underline', color: '#ba1a1a' }} onClick={() => setAppliedCoupon(null)}>Remove</button>
                        </div>
                      )}
                    </div>

                    {/* Cost totals card */}
                    <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '6px', border: '1px solid #d0c5b2', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <div className="flex justify-between" style={{ fontSize: '0.875rem', color: '#5f5e5e' }}>
                        <span>Subtotal:</span>
                        <span>${getSubtotal().toLocaleString()}</span>
                      </div>
                      {appliedCoupon && (
                        <div className="flex justify-between" style={{ fontSize: '0.875rem', color: '#7b5455', fontWeight: 'bold' }}>
                          <span>Adjustment ({appliedCoupon.discount}):</span>
                          <span>-${getDiscountAmount(getSubtotal()).toLocaleString()}</span>
                        </div>
                      )}
                      <div className="flex justify-between" style={{ fontSize: '0.875rem', color: '#5f5e5e' }}>
                        <span>Premium Insured Shipping:</span>
                        <span style={{ color: '#755b00', fontWeight: 'bold' }}>FREE</span>
                      </div>
                      <div className="flex justify-between" style={{ borderTop: '1px solid #e5e2e1', paddingTop: '12px', fontSize: '1.25rem', fontWeight: 700 }}>
                        <span>Order Total:</span>
                        <span style={{ color: '#755b00' }}>
                          ${Math.max(0, getSubtotal() - getDiscountAmount(getSubtotal())).toLocaleString()}
                        </span>
                      </div>
                      
                      <button 
                        className="btn-gold" 
                        style={{ width: '100%', marginTop: '8px', padding: '14px' }}
                        onClick={() => {
                          setCheckoutStep(1);
                          setCurrentView('checkout');
                          window.scrollTo(0,0);
                        }}
                      >
                        Proceed To Checkout <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>

                <style dangerouslySetInnerHTML={{__html: `
                  @media (min-width: 900px) {
                    #cart-list-col { grid-column: span 12 !important; }
                  }
                `}} />
              </div>
            )}
          </div>
        )}

        {/* ================= CHECKOUT VIEW ================= */}
        {currentView === 'checkout' && (
          <div className="container-luxury py-12 animate-fade-in" style={{ maxWidth: '850px' }}>
            {/* Steps Visual Tracker */}
            <div className="flex items-center justify-center" style={{ gap: '12px', marginBottom: '48px' }}>
              <span style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: checkoutStep >= 1 ? '#755b00' : '#d0c5b2',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                fontSize: '0.875rem'
              }}>1</span>
              <span style={{ width: '60px', height: '2px', backgroundColor: checkoutStep >= 2 ? '#755b00' : '#d0c5b2' }}></span>
              <span style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: checkoutStep >= 2 ? '#755b00' : '#d0c5b2',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                fontSize: '0.875rem'
              }}>2</span>
              <span style={{ width: '60px', height: '2px', backgroundColor: checkoutStep >= 3 ? '#755b00' : '#d0c5b2' }}></span>
              <span style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: checkoutStep >= 3 ? '#755b00' : '#d0c5b2',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                fontSize: '0.875rem'
              }}>3</span>
            </div>

            {/* STEP 1: SHIPPING & CONTACT */}
            {checkoutStep === 1 && (
              <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '6px', border: '1px solid #d0c5b2', boxShadow: 'var(--shadow-sm)' }}>
                <h2 className="font-serif" style={{ fontSize: '1.75rem', marginBottom: '24px' }}>Insured Shipping Address</h2>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '32px' }}>
                  <div>
                    <label style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>Consignee Full Name</label>
                    <input 
                      type="text" 
                      className="luxury-input" 
                      value={shippingDetails.name}
                      onChange={(e) => setShippingDetails(p => ({ ...p, name: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>Postal Shipping Address</label>
                    <input 
                      type="text" 
                      className="luxury-input" 
                      value={shippingDetails.address}
                      onChange={(e) => setShippingDetails(p => ({ ...p, address: e.target.value }))}
                      required
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>City / State</label>
                      <input 
                        type="text" 
                        className="luxury-input" 
                        value={shippingDetails.city}
                        onChange={(e) => setShippingDetails(p => ({ ...p, city: e.target.value }))}
                        required
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>Postal Code / ZIP</label>
                      <input 
                        type="text" 
                        className="luxury-input" 
                        value={shippingDetails.zip}
                        onChange={(e) => setShippingDetails(p => ({ ...p, zip: e.target.value }))}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>Secure Delivery Telephone</label>
                    <input 
                      type="text" 
                      className="luxury-input" 
                      value={shippingDetails.phone}
                      onChange={(e) => setShippingDetails(p => ({ ...p, phone: e.target.value }))}
                      required
                    />
                  </div>
                </div>

                <div className="flex justify-between">
                  <button className="btn-secondary" onClick={() => setCurrentView('cart')}>
                    Modify Cart
                  </button>
                  <button className="btn-gold" onClick={() => setCheckoutStep(2)}>
                    Proceed To Payment
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: SECURE BANK PAYMENT */}
            {checkoutStep === 2 && (
              <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '6px', border: '1px solid #d0c5b2', boxShadow: 'var(--shadow-sm)' }}>
                <h2 className="font-serif" style={{ fontSize: '1.75rem', marginBottom: '4px' }}>Secure Asset Payment</h2>
                <p style={{ fontSize: '0.8125rem', color: '#7e7665', marginBottom: '24px' }}>Transaction secured with 256-bit AES end-to-end encryption</p>
                
                {isProcessingOrder ? (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '64px 0' }}>
                    <div style={{
                      width: '48px',
                      height: '48px',
                      border: '3px solid #f2ede5',
                      borderTopColor: '#755b00',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite',
                      marginBottom: '24px'
                    }}></div>
                    <style dangerouslySetInnerHTML={{__html: `
                      @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                      }
                    `}} />
                    <h3 className="font-serif" style={{ fontSize: '1.35rem', marginBottom: '8px' }}>Authorizing Premium Transaction...</h3>
                    <p style={{ color: '#5f5e5e', fontSize: '0.875rem' }}>Communicating with secure merchant bank vaults. Please do not close this browser tab.</p>
                  </div>
                ) : (
                  <>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '32px' }}>
                      <div>
                        <label style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>Mastercard / VISA Card Number</label>
                        <input 
                          type="text" 
                          className="luxury-input" 
                          value={paymentDetails.cardNumber}
                          onChange={(e) => setPaymentDetails(p => ({ ...p, cardNumber: e.target.value }))}
                          required
                        />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                        <div>
                          <label style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>Expiration date</label>
                          <input 
                            type="text" 
                            className="luxury-input" 
                            value={paymentDetails.expiry}
                            onChange={(e) => setPaymentDetails(p => ({ ...p, expiry: e.target.value }))}
                            required
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>Security Code (CVV)</label>
                          <input 
                            type="password" 
                            className="luxury-input" 
                            value={paymentDetails.cvv}
                            onChange={(e) => setPaymentDetails(p => ({ ...p, cvv: e.target.value }))}
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div style={{
                      backgroundColor: '#f2ede5',
                      padding: '24px',
                      borderRadius: '4px',
                      border: '1px solid #d0c5b2',
                      marginBottom: '32px'
                    }}>
                      <h4 className="font-serif" style={{ fontSize: '1.1rem', marginBottom: '12px' }}>Checkout Order Summary</h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.875rem' }}>
                        <div className="flex justify-between">
                          <span>Acquisitions Subtotal:</span>
                          <span>${getSubtotal().toLocaleString()}</span>
                        </div>
                        {appliedCoupon && (
                          <div className="flex justify-between" style={{ color: '#7b5455', fontWeight: 'bold' }}>
                            <span>Discount ({appliedCoupon.code}):</span>
                            <span>-${getDiscountAmount(getSubtotal()).toLocaleString()}</span>
                          </div>
                        )}
                        <div className="flex justify-between" style={{ borderTop: '1px solid #d0c5b2', paddingTop: '8px', fontWeight: 'bold', fontSize: '1.1rem' }}>
                          <span>Authorized Total:</span>
                          <span style={{ color: '#755b00' }}>
                            ${Math.max(0, getSubtotal() - getDiscountAmount(getSubtotal())).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <button className="btn-secondary" onClick={() => setCheckoutStep(1)}>
                        Back to Address
                      </button>
                      <button className="btn-gold" onClick={handlePlaceOrder}>
                        Authorize Settlement
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* STEP 3: TRANSACTION SUCCESS ORDER CONFIRMATION */}
            {checkoutStep === 3 && (
              <div style={{
                backgroundColor: 'white',
                padding: '48px',
                borderRadius: '6px',
                border: '1px solid #c9a84c',
                textAlign: 'center',
                boxShadow: 'var(--shadow-lg)'
              }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  backgroundColor: '#fef9f1',
                  color: '#755b00',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 24px',
                  fontSize: '2rem',
                  boxShadow: 'var(--shadow-sm)',
                  border: '2px solid #755b00'
                }}>✓</div>
                
                <span className="badge-gold" style={{ marginBottom: '12px', display: 'inline-block' }}>TRANSACTION COMPLETED</span>
                <h2 className="font-serif" style={{ fontSize: '2.25rem', marginBottom: '12px' }}>Order Confirmation</h2>
                <p style={{ color: '#5f5e5e', maxWidth: '550px', margin: '0 auto 24px', lineHeight: 1.6 }}>
                  Thank you for your elite acquisition. Your order <strong style={{ color: '#0a0a0a' }}>{orderSuccessId}</strong> has been successfully authorized and passed to our Mayfair vault packing division.
                </p>

                <div style={{
                  backgroundColor: '#f2ede5',
                  padding: '24px',
                  borderRadius: '4px',
                  border: '1px solid #d0c5b2',
                  maxWidth: '500px',
                  margin: '0 auto 32px',
                  textAlign: 'left'
                }}>
                  <h4 className="font-serif" style={{ fontSize: '1rem', marginBottom: '8px', color: '#755b00' }}>Delivery Information</h4>
                  <p style={{ fontSize: '0.875rem', color: '#5f5e5e', lineHeight: 1.5 }}>
                    <strong>Consignee:</strong> {shippingDetails.name}<br />
                    <strong>Address:</strong> {shippingDetails.address}, {shippingDetails.city}, {shippingDetails.zip}<br />
                    <strong>Transit Alert:</strong> A secure bonded courier service agent will contact you on <strong>{shippingDetails.phone}</strong> within 24 hours to schedule direct handover.
                  </p>
                </div>

                <div className="flex justify-center gap-4">
                  <button className="btn-gold" onClick={() => { setCurrentView('profile'); window.scrollTo(0,0); }}>
                    Track Acquisitions
                  </button>
                  <button className="btn-outline" onClick={() => { setCurrentView('home'); window.scrollTo(0,0); }}>
                    Return to Showroom
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= USER PROFILE VIEW ================= */}
        {currentView === 'profile' && (
          <div className="container-luxury py-12 animate-fade-in">
            {/* Dashboard greeting banner */}
            <div style={{
              backgroundColor: '#f2ede5',
              padding: '32px',
              borderRadius: '6px',
              border: '1px solid #d0c5b2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'between',
              flexWrap: 'wrap',
              gap: '20px',
              marginBottom: '40px'
            }}>
              <div>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#755b00' }}>WELCOME BACK ELITE CLIENT</span>
                <h1 className="font-serif" style={{ fontSize: '2rem', margin: '4px 0' }}>Eleanor Sterling</h1>
                <p style={{ fontSize: '0.875rem', color: '#5f5e5e' }}>LuxeGold Reserve tier client since 2024</p>
              </div>
              <div className="flex gap-4">
                <div style={{ backgroundColor: 'white', padding: '12px 20px', borderRadius: '4px', border: '1px solid #d0c5b2', textAlign: 'center' }}>
                  <span style={{ fontSize: '0.6875rem', color: '#7e7665', textTransform: 'uppercase' }}>Orders Authorized</span>
                  <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#755b00' }}>{orders.length}</p>
                </div>
                <div style={{ backgroundColor: 'white', padding: '12px 20px', borderRadius: '4px', border: '1px solid #d0c5b2', textAlign: 'center' }}>
                  <span style={{ fontSize: '0.6875rem', color: '#7e7665', textTransform: 'uppercase' }}>Boutique Bookings</span>
                  <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#755b00' }}>{appointments.length}</p>
                </div>
              </div>
            </div>

            {/* TABBED INTERFACE DISPLAY */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '32px' }}>
              
              {/* Order History */}
              <div style={{ gridColumn: 'span 8' }} id="profile-history">
                <h3 className="font-serif" style={{ fontSize: '1.5rem', marginBottom: '24px', borderBottom: '1px solid #d0c5b2', paddingBottom: '12px' }}>
                  Showroom Acquisitions ({orders.length})
                </h3>

                {orders.length === 0 ? (
                  <div style={{ padding: '40px 24px', textAlign: 'center', backgroundColor: 'white', border: '1px dashed #d0c5b2', borderRadius: '4px' }}>
                    <p style={{ color: '#5f5e5e', marginBottom: '16px' }}>No previous acquisitions are recorded for your credentials.</p>
                    <button className="btn-gold" onClick={() => setCurrentView('shop')}>View Showroom</button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {orders.map((order) => (
                      <div key={order.id} style={{
                        backgroundColor: 'white',
                        border: '1px solid #d0c5b2',
                        borderRadius: '6px',
                        padding: '24px'
                      }}>
                        <div className="flex justify-between items-center" style={{ borderBottom: '1px solid #e5e2e1', paddingBottom: '12px', marginBottom: '16px' }}>
                          <div>
                            <span style={{ fontSize: '0.8125rem', color: '#7e7665' }}>Acquisition ID</span>
                            <h4 style={{ fontSize: '1.05rem', fontWeight: 'bold' }}>{order.id}</h4>
                          </div>
                          <div>
                            <span style={{ fontSize: '0.8125rem', color: '#7e7665' }}>Authorized Date</span>
                            <p style={{ fontSize: '0.875rem', fontWeight: 500 }}>{order.date}</p>
                          </div>
                          <div>
                            <span style={{ fontSize: '0.8125rem', color: '#7e7665' }}>Status</span>
                            <p style={{
                              fontSize: '0.75rem',
                              fontWeight: 'bold',
                              color: order.status === 'Processing' ? '#755b00' : '#1e3a1e',
                              backgroundColor: order.status === 'Processing' ? '#ffe08f' : '#ddffdd',
                              padding: '2px 8px',
                              borderRadius: '2px',
                              textTransform: 'uppercase',
                              textAlign: 'center'
                            }}>{order.status}</p>
                          </div>
                        </div>

                        {/* Order Items list */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
                          {order.items.map((item, i) => (
                            <div key={i} className="flex justify-between" style={{ fontSize: '0.875rem' }}>
                              <span>
                                {item.name} <span style={{ color: '#7e7665' }}>(Qty: {item.qty} • Metal: {item.metal} {item.size !== '6' && `• Size: ${item.size}`})</span>
                              </span>
                              <span style={{ fontWeight: 600 }}>${item.price.toLocaleString()}</span>
                            </div>
                          ))}
                        </div>

                        {/* Order Subtotals */}
                        <div style={{ borderTop: '1px solid #e5e2e1', paddingTop: '12px', display: 'flex', justifyContent: 'between', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.8125rem', color: '#5f5e5e' }}>
                            Insured courier shipment to <strong>{order.shippingAddress.address}, {order.shippingAddress.city}</strong>
                          </span>
                          <span style={{ fontWeight: 'bold', color: '#755b00' }}>Total Settlement: ${order.total.toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Wishlisted Items */}
                <h3 className="font-serif" style={{ fontSize: '1.5rem', marginTop: '48px', marginBottom: '24px', borderBottom: '1px solid #d0c5b2', paddingBottom: '12px' }}>
                  Client Wishlist ({wishlist.length})
                </h3>

                {wishlist.length === 0 ? (
                  <div style={{ padding: '40px 24px', textAlign: 'center', backgroundColor: 'white', border: '1px dashed #d0c5b2', borderRadius: '4px' }}>
                    <p style={{ color: '#5f5e5e' }}>Your wishlist buffer is empty. Mark items using the luxury heart icon.</p>
                  </div>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
                    {wishlist.map((item) => (
                      <div key={item.id} style={{ backgroundColor: 'white', border: '1px solid #d0c5b2', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{ height: '150px', backgroundColor: '#f2ede5' }}>
                          <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div style={{ padding: '16px' }}>
                          <h4 className="font-serif" style={{ fontSize: '0.9375rem', marginBottom: '8px' }}>{item.name}</h4>
                          <div className="flex justify-between items-center">
                            <span style={{ fontWeight: 'bold', fontSize: '0.875rem' }}>${item.price.toLocaleString()}</span>
                            <button style={{ color: '#755b00', fontSize: '0.75rem', fontWeight: 'bold' }} onClick={() => { setSelectedProductId(item.id); setCurrentView('product-detail'); window.scrollTo(0,0); }}>View Product</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* appointments and consultations */}
              <div style={{ gridColumn: 'span 4' }} id="profile-appointments">
                <h3 className="font-serif" style={{ fontSize: '1.5rem', marginBottom: '24px', borderBottom: '1px solid #d0c5b2', paddingBottom: '12px' }}>
                  Concierge Bookings ({appointments.length})
                </h3>

                {appointments.length === 0 ? (
                  <div style={{ padding: '24px', backgroundColor: 'white', border: '1px dashed #d0c5b2', borderRadius: '4px', textAlign: 'center' }}>
                    <p style={{ color: '#5f5e5e', fontSize: '0.875rem' }}>No private showroom visits or bridal concierge appointments booked.</p>
                    <button className="btn-gold" style={{ marginTop: '16px', width: '100%' }} onClick={() => setCurrentView('stores')}>Book Salon Visit</button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {appointments.map((apt) => (
                      <div key={apt.id} style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #c9a84c',
                        borderRadius: '4px',
                        padding: '20px'
                      }}>
                        <div className="flex justify-between items-center" style={{ marginBottom: '12px' }}>
                          <span style={{
                            fontSize: '0.625rem',
                            fontWeight: 'bold',
                            backgroundColor: '#ffe08f',
                            color: '#755b00',
                            padding: '2px 6px',
                            borderRadius: '2px',
                            textTransform: 'uppercase'
                          }}>{apt.id}</span>
                          <button 
                            style={{ color: '#ba1a1a', fontSize: '0.75rem', textDecoration: 'underline' }}
                            onClick={() => handleCancelAppointment(apt.id)}
                          >
                            Cancel
                          </button>
                        </div>
                        <h4 className="font-serif" style={{ fontSize: '1.1rem', marginBottom: '8px' }}>{apt.storeName}</h4>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.8125rem', color: '#5f5e5e' }}>
                          <p className="flex items-center gap-2"><Calendar size={12} /> Date: <strong>{apt.date}</strong></p>
                          <p className="flex items-center gap-2"><Clock size={12} /> Hour: <strong>{apt.time}</strong></p>
                          <p><strong>Service:</strong> {apt.service}</p>
                          <p><strong>Guest:</strong> {apt.userName}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <style dangerouslySetInnerHTML={{__html: `
                @media (max-width: 900px) {
                  #profile-history { grid-column: span 12 !important; }
                  #profile-appointments { grid-column: span 12 !important; margin-top: 32px; }
                }
              `}} />
            </div>
          </div>
        )}
      </main>

      {/* LUXE BRONZE ACCENTED FOOTER */}
      <footer style={{
        backgroundColor: '#0a0a0a',
        color: '#ece8e0',
        padding: '64px 0 32px',
        borderTop: '3px solid #755b00',
        fontSize: '0.875rem'
      }}>
        <div className="container-luxury">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '48px', marginBottom: '48px' }}>
            
            {/* Brand story */}
            <div>
              <h3 className="font-serif" style={{ color: '#ffe08f', fontSize: '1.25rem', marginBottom: '16px', letterSpacing: '0.08em' }}>LUXE GOLD</h3>
              <p style={{ color: '#c9c6c5', lineHeight: 1.6, fontSize: '0.8125rem' }}>
                Est. 1994, London Mayfair. LuxeGold &amp; Diamonds represents the absolute zenith of modern luxury matrimonial bands, GIA custom diamonds, and legacy goldsmith creations.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 style={{ color: '#ffe08f', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>Curated Portals</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.8125rem' }}>
                <li><button style={{ color: '#c9c6c5' }} onClick={() => { setCurrentView('shop'); window.scrollTo(0,0); }}>Shop Diamonds Catalog</button></li>
                <li><button style={{ color: '#c9c6c5' }} onClick={() => { setCurrentView('bridal'); window.scrollTo(0,0); }}>matrimonial Bridal Suite</button></li>
                <li><button style={{ color: '#c9c6c5' }} onClick={() => { setCurrentView('offers'); window.scrollTo(0,0); }}>Elite Promotion Reserves</button></li>
                <li><button style={{ color: '#c9c6c5' }} onClick={() => { setCurrentView('stores'); window.scrollTo(0,0); }}>Showroom Boutique Locations</button></li>
              </ul>
            </div>

            {/* Concierge Services */}
            <div>
              <h4 style={{ color: '#ffe08f', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>Boutique Support</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.8125rem', color: '#c9c6c5' }}>
                <li>Private Lounge Booking</li>
                <li>GIA Report Verification</li>
                <li>Conflict-Free Kimberley Process</li>
                <li>Laser Inscription Alterations</li>
                <li>Complimentary Insured Handover</li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 style={{ color: '#ffe08f', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>The Reserve Newsletter</h4>
              <p style={{ color: '#c9c6c5', fontSize: '0.8125rem', marginBottom: '12px' }}>Subscribe to access private acquisitions catalogs &amp; exclusive wedding events previews.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="VIP client email..." 
                  style={{
                    padding: '8px 12px',
                    border: '1px solid #474646',
                    backgroundColor: 'rgba(255,255,255,0.05)',
                    color: '#fef9f1',
                    borderRadius: '4px',
                    fontSize: '0.8125rem',
                    flex: 1
                  }}
                />
                <button 
                  className="btn-gold" 
                  style={{ padding: '8px 16px', fontSize: '0.75rem' }}
                  onClick={() => addToast('Welcome to LuxeGold Reserve! Subscribed successfully.', 'success')}
                >
                  Join
                </button>
              </div>
            </div>

          </div>

          {/* Bottom credentials */}
          <div style={{
            borderTop: '1px solid #2e303a',
            paddingTop: '24px',
            textAlign: 'center',
            fontSize: '0.75rem',
            color: '#c9c6c5'
          }}>
            <p>© {new Date().getFullYear()} LuxeGold &amp; Diamonds Ltd. All Rights Authorized. Conflict-Free GIA Registered Jeweler.</p>
          </div>
        </div>
      </footer>

      {/* ===== FLOATING AI CHATBOT ===== */}
      <Chatbot />
    </div>
  );
}

export default App;
