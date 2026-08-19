import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';
import {
  Search,
  User,
  ShoppingBag,
  Heart,
  X,
  Menu,
  Sparkles,
  CheckCircle2,
  Plus,
  Minus,
  Trash2,
  Eye,
  Check,
  Lock,
  Mail
} from 'lucide-react';
import { FaInstagram, FaPinterestP, FaFacebookF, FaXTwitter } from 'react-icons/fa6';
import './Home.css';

// Import newly uploaded PNG images
import heroNecklace from '../assets/images/phototune.ai_1787072806-Photoroom.png';
import modelGrandSoiree from '../assets/images/j9-removebg-preview.png';
import modelEarrings from '../assets/images/j10-removebg-preview.png';
import diamondBracelet from '../assets/images/j11-Photoroom.png';
import sparklingDiamonds from '../assets/images/j12_PhotoGrid-Photoroom.png';
import diamondRingRoseGold from '../assets/images/wmremove-transformed (2)-Photoroom.png';
import diamondSolitairePendant from '../assets/images/wmremove-transformed (3)-Photoroom.png';
import coupleHandsRing from '../assets/images/wmremove-transformed (1)-Photoroom.png';
import heroRing from '../assets/images/hero-ring.jpg';
import parallaxBridalImg from '../assets/images/wmremove-transformed (1)-Photoroom.png';
import newsletterParallaxImg from '../assets/images/newsletter-parallax.jpg';

// Products Catalog matching reference design & extra luxury items
const PRODUCTS = [
  {
    id: 'crimson-garnet-ring',
    name: 'Crimson Garnet Ring',
    category: 'Rings',
    price: 1450,
    priceFormatted: '$1,450',
    image: diamondRingRoseGold,
    tag: 'Bestseller',
    description: 'Mastercrafted cushion-cut crimson garnet nested in hand-sculpted 18K solid rose gold with micro-pavé architectural band.',
    specs: ['18K Solid Rose Gold', '1.8ct Natural Garnet', 'Color Grade E-F Diamonds', 'Micro-Pavé Setting']
  },
  {
    id: 'verdant-pearls',
    name: 'Verdant Pearls',
    category: 'Necklaces',
    price: 2850,
    priceFormatted: '$2,850',
    image: diamondSolitairePendant,
    tag: 'New',
    description: 'Pure brilliance solitaire gemstone pendant suspended from a hand-finished 18K white gold delicate diamond link chain.',
    specs: ['18K White Gold', '2.0ct Brilliant Solitaire', 'VS1 Clarity', 'Double Safety Clasp']
  },
  {
    id: 'franklin-sparkly-bracelet',
    name: 'Franklin Sparkly Bracelet',
    category: 'Bracelets',
    price: 4250,
    priceFormatted: '$4,250',
    image: diamondBracelet,
    tag: 'Signature',
    description: 'A seamless continuous line of brilliant-cut diamonds prong-set in 18K solid white gold with ultra-secure hidden clasp.',
    specs: ['18K Solid White Gold', '4.5 Carat Total Weight', 'Ideal Round Brilliant', 'Custom Wrist Sizing']
  },
  {
    id: 'grand-soiree-collar',
    name: 'Grand Soirée Diamond Collar',
    category: 'Necklaces',
    price: 18500,
    priceFormatted: '$18,500',
    image: heroNecklace,
    tag: 'Haute Joaillerie',
    description: 'A breathtaking high-jewelry masterpiece with cascading marquise diamond petals and a luminous center pear-cut diamond.',
    specs: ['Platinum 950 / 18K White Gold', '12.8 Carat Diamond Total', 'VVS1 Exceptional Clarity', 'Hand-Crafted in Geneva']
  },
  {
    id: 'midnight-bloom-pendant',
    name: 'Midnight Bloom Sapphire',
    category: 'Necklaces',
    price: 3200,
    priceFormatted: '$3,200',
    image: diamondSolitairePendant,
    tag: 'Limited',
    description: 'Dark mystery meets timeless fire. Rare royal blue sapphire set in hand-burnished 18K black-rhodium gold.',
    specs: ['18K Black-Rhodium Gold', '2.4ct Royal Blue Sapphire', 'Pavé Diamond Halo', 'Artisan Bezel']
  },
  {
    id: 'silkened-pearl-drops',
    name: 'Silkened Chandelier Drops',
    category: 'Earrings',
    price: 2600,
    priceFormatted: '$2,600',
    image: modelEarrings,
    tag: 'Trending',
    description: 'Cascading graduated diamond studs crafted for weightless elegance and mesmerizing evening light reflection.',
    specs: ['18K White Gold', 'Four Graduated Diamonds each', 'Comfort Post & Clutch', 'High Lustre Polish']
  },
  {
    id: 'eternal-promise-band',
    name: 'Eternal Promise Band',
    category: 'Rings',
    price: 3800,
    priceFormatted: '$3,800',
    image: coupleHandsRing,
    tag: 'Bridal',
    description: 'Hand-crafted bridal ring pairing timeless craftsmanship with exceptional conflict-free ethical diamond fire.',
    specs: ['18K Yellow / Rose / White Gold', 'Certified Conflict-Free', 'Bespoke Engraving Included', 'Lifetime Care']
  }
];

// Marquee Brand Highlights for Center Animated Ticker
const MARQUEE_ITEMS = [
  'HAUTE JOAILLERIE',
  '18K SOLID GOLD',
  'GIA CERTIFIED DIAMONDS',
  'HANDCRAFTED IN GENEVA',
  'ETHICALLY SOURCED',
  'BESPOKE CREATIONS',
  'TIMELESS BRILLIANCE',
  'LIFETIME CARE'
];

export default function Home() {
  // State management
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [accountOpen, setAccountOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  
  // Customization selection in modal
  const [selectedMetal, setSelectedMetal] = useState('18K Yellow Gold');
  const [selectedSize, setSelectedSize] = useState('US 6 (16.5mm)');
  const [toastMessage, setToastMessage] = useState(null);

  // Active Category Filter
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Cart & Wishlist state
  const [cart, setCart] = useState([
    {
      ...PRODUCTS[0],
      quantity: 1,
      selectedMetal: '18K Solid Rose Gold',
      selectedSize: 'US 6 (16.5mm)'
    }
  ]);
  const [wishlist, setWishlist] = useState(['crimson-garnet-ring', 'franklin-sparkly-bracelet']);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Checkout modal
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);

  // Initialize AOS (Animate On Scroll)
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 70,
      delay: 50,
    });
  }, []);

  // Refresh AOS on dynamic content change
  useEffect(() => {
    AOS.refresh();
  }, [selectedCategory]);

  // Scroll effect for header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Toast notification trigger
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  // Cart actions
  const addToCart = (product, metal = selectedMetal, size = selectedSize) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.id === product.id && item.selectedMetal === metal && item.selectedSize === size
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      return [...prev, { ...product, quantity: 1, selectedMetal: metal, selectedSize: size }];
    });
    showToast(`Added "${product.name}" to your Shopping Bag.`);
  };

  const updateCartQty = (id, metal, size, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id && item.selectedMetal === metal && item.selectedSize === size) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (id, metal, size) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.id === id && item.selectedMetal === metal && item.selectedSize === size)
      )
    );
    showToast('Item removed from your Shopping Bag.');
  };

  // Wishlist toggle
  const toggleWishlist = (productId, productName) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        showToast(`Removed "${productName}" from your Wishlist.`);
        return prev.filter((id) => id !== productId);
      } else {
        showToast(`Saved "${productName}" to your Wishlist.`);
        return [...prev, productId];
      }
    });
  };

  // Newsletter handler
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (newsletterEmail && newsletterEmail.includes('@')) {
      setNewsletterSuccess(true);
      showToast('Welcome to the VANTÉ Circle. You have been subscribed.');
      setNewsletterEmail('');
    }
  };

  // Search filtering
  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const bestSellerList = PRODUCTS.slice(0, 3);

  return (
    <div className="vante-app">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            className="vante-toast"
            initial={{ opacity: 0, y: -25, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
          >
            <Sparkles size={16} className="toast-sparkle" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================
          1. HEADER / NAVIGATION (Exact match to Reference Image)
      ======================================================== */}
      <header className={`vante-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-inner">
          {/* Mobile Menu Button */}
          <button
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Left Navigation Links */}
          <nav className="nav-group nav-left">
            <button type="button" onClick={() => scrollToSection('collections')} className="nav-item">Collections</button>
            <button type="button" onClick={() => { setSelectedCategory('Rings'); scrollToSection('bestsellers'); }} className="nav-item">Rings</button>
            <button type="button" onClick={() => { setSelectedCategory('Necklaces'); scrollToSection('bestsellers'); }} className="nav-item">Necklaces</button>
            <button type="button" onClick={() => { setSelectedCategory('Bracelets'); scrollToSection('bestsellers'); }} className="nav-item">Bracelets</button>
          </nav>

          {/* Center Brand Logo */}
          <div className="brand-center">
            <button
              type="button"
              onClick={() => scrollToSection('hero')}
              className="vante-logo"
            >
              VANTE
            </button>
          </div>

          {/* Right Navigation Links & Action Icons */}
          <div className="nav-group nav-right">
            <button type="button" onClick={() => scrollToSection('bestsellers')} className="nav-item">Best Sellers</button>
            <button type="button" onClick={() => scrollToSection('bridal')} className="nav-item">Bridal</button>

            <div className="action-icons">
              <button
                className="icon-btn"
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                title="Search Jewelry"
              >
                <Search size={18} />
              </button>

              <button
                className="icon-btn"
                onClick={() => setAccountOpen(true)}
                aria-label="Account"
                title="VANTÉ Account"
              >
                <User size={18} />
              </button>

              <button
                className="icon-btn badge-container"
                onClick={() => setCartOpen(true)}
                aria-label="Shopping Bag"
                title="Shopping Bag"
              >
                <ShoppingBag size={18} />
                {cart.length > 0 && (
                  <span className="cart-badge">
                    {cart.reduce((total, item) => total + item.quantity, 0)}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="mobile-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mobile-drawer-links">
                <button type="button" onClick={() => { scrollToSection('collections'); setMobileMenuOpen(false); }}>Collections</button>
                <button type="button" onClick={() => { setSelectedCategory('Rings'); scrollToSection('bestsellers'); setMobileMenuOpen(false); }}>Rings</button>
                <button type="button" onClick={() => { setSelectedCategory('Necklaces'); scrollToSection('bestsellers'); setMobileMenuOpen(false); }}>Necklaces</button>
                <button type="button" onClick={() => { setSelectedCategory('Bracelets'); scrollToSection('bestsellers'); setMobileMenuOpen(false); }}>Bracelets</button>
                <button type="button" onClick={() => { scrollToSection('bestsellers'); setMobileMenuOpen(false); }}>Best Sellers</button>
                <button type="button" onClick={() => { scrollToSection('bridal'); setMobileMenuOpen(false); }}>Bridal</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ========================================================
          2. HERO SECTION (Exact match to Reference Image with AOS)
      ======================================================== */}
      <section id="hero" className="hero-section">
        <div className="hero-ambient-glow" />
        
        <div className="hero-container">
          {/* Centered Diamond Necklace Showcase with Unveil & Fix-in-Place Entry Animation */}
          <div
            className="hero-necklace-frame"
            data-aos="fade-down"
            data-aos-duration="1200"
          >
            <div className="necklace-spotlight" />
            <img
              src={heroNecklace}
              alt="VANTÉ Haute Joaillerie Diamond Necklace"
              className="hero-necklace-img"
            />
            <div className="necklace-shine-flare" />
          </div>

          {/* Centered Typography & CTA */}
          <div className="hero-content">
            <h1
              className="hero-title"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              Where Value Becomes Desire
            </h1>

            <p
              className="hero-subtitle"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              Handcrafted luxury jewelry made with pure gold and real diamonds. Designed to shine for a lifetime.
            </p>

            <div
              className="hero-cta-wrapper"
              data-aos="fade-up"
              data-aos-delay="450"
            >
              <a href="#collections" className="btn-vante-pill">
                Explore Our Collection
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. FEATURED COLLECTIONS (Exact match with AOS)
      ======================================================== */}
      <section id="collections" className="featured-section">
        <div className="section-container">
          <h2 className="section-title" data-aos="fade-up">Featured Collections</h2>

          <div className="featured-grid">
            {/* Left Large Card: Grand Soirée */}
            <div
              className="featured-card card-large"
              data-aos="fade-right"
              data-aos-duration="900"
            >
              <div className="card-image-bg">
                <img
                  src={modelGrandSoiree}
                  alt="VANTÉ Grand Soirée Collection Model"
                  className="model-img"
                />
                <div className="card-gradient-overlay" />
              </div>

              <div className="card-content-overlay">
                <div className="gold-pill-tag">Grand Soirée</div>
                <p className="card-text-desc">
                  Stunning diamond sets made for your special moments.
                </p>
                <a
                  href="#bestsellers"
                  className="btn-card-action"
                  onClick={() => setSelectedCategory('Necklaces')}
                >
                  Shop Collection
                </a>
              </div>
            </div>

            {/* Right Column: Two Stacked Cards */}
            <div className="featured-stacked-col">
              {/* Top Card: Midnight Bloom */}
              <div
                className="featured-card card-stacked card-midnight"
                data-aos="fade-left"
                data-aos-duration="850"
                data-aos-delay="100"
              >
                <div className="stacked-badge-circle">New</div>

                <div className="stacked-content">
                  <h3 className="stacked-title">Midnight Bloom</h3>
                  <p className="stacked-desc">
                    Deep sapphire and diamond pieces crafted with modern elegance.
                  </p>
                  <button
                    className="btn-card-action"
                    onClick={() => {
                      const prod = PRODUCTS.find((p) => p.id === 'midnight-bloom-pendant');
                      setQuickViewProduct(prod || PRODUCTS[1]);
                    }}
                  >
                    Shop Midnight
                  </button>
                </div>

                <div className="stacked-image-wrapper">
                  <img
                    src={diamondSolitairePendant}
                    alt="Midnight Bloom Sapphire Necklace"
                    className="stacked-img dark-pendant"
                  />
                </div>
              </div>

              {/* Bottom Card: Silkened Pearls (Light silver/pearl background matching reference) */}
              <div
                className="featured-card card-stacked card-pearls"
                data-aos="fade-left"
                data-aos-duration="850"
                data-aos-delay="250"
              >
                <div className="stacked-badge-circle pearl-badge">50%</div>

                <div className="stacked-content">
                  <h3 className="stacked-title">Silkened Pearls</h3>
                  <p className="stacked-desc">
                    Classic freshwater pearls with a soft, natural shine.
                  </p>
                  <button
                    className="btn-card-action pearl-btn"
                    onClick={() => {
                      const prod = PRODUCTS.find((p) => p.id === 'silkened-pearl-drops');
                      setQuickViewProduct(prod || PRODUCTS[2]);
                    }}
                  >
                    Shop Pearls
                  </button>
                </div>

                <div className="stacked-image-wrapper">
                  <img
                    src={sparklingDiamonds}
                    alt="Silkened Pearls Collection"
                    className="stacked-img pearl-img"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SIGNATURE LUXURY MARQUEE TICKER (Center Animation & Effects)
      ======================================================== */}
      <section className="luxury-marquee-section" data-aos="fade-up" data-aos-duration="900">
        <div className="marquee-ambient-glow" />
        <div className="marquee-light-sweep" />

        <div className="marquee-track-container">
          {/* Track 1 */}
          <div className="marquee-content-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <div key={`m1-${i}`} className="marquee-item">
                <span className="marquee-sparkle">✦</span>
                <span className="marquee-text">{item}</span>
              </div>
            ))}
          </div>

          {/* Track 2 (Seamless loop replica) */}
          <div className="marquee-content-track" aria-hidden="true">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <div key={`m2-${i}`} className="marquee-item">
                <span className="marquee-sparkle">✦</span>
                <span className="marquee-text">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          4. OUR BEST SELLERS (Exact match with AOS)
      ======================================================== */}
      <section id="bestsellers" className="bestsellers-section">
        <div className="section-container">
          <h2 className="section-title" data-aos="fade-up">Our Best Sellers</h2>

          <div className="bestsellers-grid">
            {bestSellerList.map((product, idx) => (
              <div
                key={product.id}
                className="bestseller-card"
                data-aos="fade-up"
                data-aos-delay={idx * 120}
                data-aos-duration="750"
              >
                {/* Luxury Border Glow Beam on Hover */}
                <div className="card-border-beam" />
                <div className="card-hover-halo" />

                {/* Heart / Wishlist Icon Button at Top-Left */}
                <button
                  className={`card-heart-btn ${wishlist.includes(product.id) ? 'active' : ''}`}
                  onClick={() => toggleWishlist(product.id, product.name)}
                  aria-label="Save to wishlist"
                  title="Save to Wishlist"
                >
                  <Heart
                    size={15}
                    fill={wishlist.includes(product.id) ? '#06070a' : 'none'}
                    color="#06070a"
                    strokeWidth={2}
                  />
                </button>

                {/* Product Thumbnail & Quick View Trigger */}
                <div
                  className="bestseller-img-box"
                  onClick={() => setQuickViewProduct(product)}
                >
                  {/* Optical Light-Sweep Beam on Hover */}
                  <div className="light-sweep-beam" />
                  <div className="ambient-jewel-halo" />

                  <img
                    src={product.image}
                    alt={product.name}
                    className="bestseller-product-img"
                  />

                  {/* Micro Sparkle Accents on Hover */}
                  <div className="card-sparkle sparkle-1">✦</div>
                  <div className="card-sparkle sparkle-2">✦</div>

                  <div className="quickview-hover-hint">
                    <Eye size={15} />
                    <span>Quick View</span>
                  </div>
                </div>

                {/* Product Details & Price */}
                <div className="bestseller-info">
                  <h3
                    className="product-name"
                    onClick={() => setQuickViewProduct(product)}
                  >
                    {product.name}
                  </h3>
                  <div className="product-price">{product.priceFormatted}</div>
                </div>

                {/* Add to Bag Quick Action */}
                <button
                  className="btn-quick-add"
                  onClick={() => addToCart(product)}
                >
                  <span>Add to Bag</span>
                  <Plus size={15} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          5. EDITORIAL CAMPAIGN (Seamless Dark Theme with AOS)
      ======================================================== */}
      <section id="campaign" className="editorial-campaign-section">
        <div className="section-container">
          <div className="editorial-grid">
            {/* Left Side: Overlapping Multi-Panel Split Image Composition */}
            <div className="editorial-visual-container">
              {/* Brand Stamp */}
              <div
                className="editorial-brand-stamp"
                data-aos="fade-down"
                data-aos-delay="100"
              >
                VANTÉ
              </div>

              <div className="editorial-layers-wrapper">
                {/* Panel 1 (Left Grayscale Silhouette) */}
                <div
                  className="split-panel panel-left-mono"
                  data-aos="fade-down"
                  data-aos-delay="150"
                  data-aos-duration="1000"
                >
                  <div className="mono-block-bg" />
                  <img
                    src={heroRing}
                    alt="VANTÉ Diamond Ring Craft"
                    className="split-img mono-img ring-macro-img"
                  />
                </div>

                {/* Panel 2 (Center Vibrant Color Primary Focus) */}
                <div
                  className="split-panel panel-center-main"
                  data-aos="fade-down"
                  data-aos-delay="300"
                  data-aos-duration="1000"
                >
                  <div className="panel-ambient-glow" />
                  <img
                    src={modelGrandSoiree}
                    alt="VANTÉ Diva Araya Collection"
                    className="split-img color-main-img"
                  />
                  <div className="panel-gold-border" />
                </div>

                {/* Panel 3 (Right Vertical Detail Slice) */}
                <div
                  className="split-panel panel-right-slice"
                  data-aos="fade-down"
                  data-aos-delay="450"
                  data-aos-duration="1000"
                >
                  <img
                    src={modelEarrings}
                    alt="VANTÉ Diamond Detail"
                    className="split-img slice-img"
                  />
                </div>
              </div>
            </div>

            {/* Right Side: High-Fashion Editorial Typography & CTA */}
            <div className="editorial-content-pane">
              <div
                className="editorial-kicker"
                data-aos="fade-left"
                data-aos-delay="150"
              >
                VANTÉ SIGNATURE
              </div>

              <h2
                className="editorial-hero-title"
                data-aos="fade-left"
                data-aos-delay="250"
              >
                <span className="title-row-1">DIVA</span>
                <span className="title-row-2">ARAYA</span>
              </h2>

              <h3
                className="editorial-tagline"
                data-aos="fade-left"
                data-aos-delay="350"
              >
                ELEGANCE, REIMAGINED.
              </h3>

              <p
                className="editorial-paragraph"
                data-aos="fade-left"
                data-aos-delay="450"
              >
                Modern luxury jewelry made with real diamonds and 18K solid gold. Designed to stand out and capture the light from every angle.
              </p>

              <div
                className="editorial-badges-row"
                data-aos="fade-left"
                data-aos-delay="550"
              >
                <div className="editorial-badge-pill">
                  <span>✦ 18K Solid Gold</span>
                </div>
                <div className="editorial-badge-pill">
                  <span>✦ Real Natural Diamonds</span>
                </div>
                <div className="editorial-badge-pill">
                  <span>✦ Handcrafted with Care</span>
                </div>
              </div>

              <div
                className="editorial-btn-group"
                data-aos="fade-left"
                data-aos-delay="650"
              >
                <button
                  className="btn-editorial-primary"
                  onClick={() => scrollToSection('bestsellers')}
                >
                  Explore Collection
                </button>
                <button
                  className="btn-editorial-ghost"
                  onClick={() => {
                    const prod = PRODUCTS.find((p) => p.id === 'grand-soiree-collar');
                    setQuickViewProduct(prod || PRODUCTS[0]);
                  }}
                >
                  View Lookbook
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          6. BRIDAL PROMISE PARALLAX SECTION (Clean PNG with AOS)
      ======================================================== */}
      <section id="bridal" className="parallax-bridal-section">
        {/* Layered Golden Bokeh Atmospheric Background */}
        <div className="parallax-ambient-bg" />
        <div className="parallax-bokeh-orb orb-1" />
        <div className="parallax-bokeh-orb orb-2" />
        <div className="parallax-bokeh-orb orb-3" />
        <div className="parallax-bokeh-orb orb-4" />
        <div className="parallax-spotlight-radial" />

        <div className="section-container parallax-content-wrapper">
          {/* Top Title */}
          <div
            className="parallax-top-box"
            data-aos="fade-up"
            data-aos-duration="800"
          >
            <div className="parallax-gold-kicker">BRIDAL & ENGAGEMENT RINGS</div>
            <h2 className="parallax-main-title">
              <span>Where Time</span>
              <span className="italic-gold-title">Stands Still</span>
            </h2>
          </div>

          {/* Large Wide Parallax Hands Visual with Sparkling Diamond Ring */}
          <div
            className="parallax-wide-visual-wrap"
            data-aos="zoom-in"
            data-aos-duration="900"
            data-aos-delay="150"
          >
            <div className="hands-diamond-sparkle">✦</div>
            <img
              src={parallaxBridalImg}
              alt="VANTÉ Eternal Diamond Promise"
              className="parallax-large-hands-png"
            />
            <div className="hands-ambient-glow" />
          </div>

          {/* Bottom Content & CTAs */}
          <div
            className="parallax-bottom-box"
            data-aos="fade-up"
            data-aos-delay="250"
            data-aos-duration="800"
          >
            <p className="parallax-quote">
              “Every diamond is handpicked for pure sparkle, made to celebrate your forever love.”
            </p>

            <div className="parallax-pillars-ribbon" data-aos="fade-up" data-aos-delay="350">
              <div className="parallax-pillar-item">
                <span className="pillar-sparkle">✦</span>
                <span>Certified Natural Diamonds</span>
              </div>
              <div className="parallax-pillar-item">
                <span className="pillar-sparkle">✦</span>
                <span>Free Ring Inscription</span>
              </div>
              <div className="parallax-pillar-item">
                <span className="pillar-sparkle">✦</span>
                <span>Free Lifetime Resizing</span>
              </div>
            </div>

            <div className="parallax-btn-group" data-aos="fade-up" data-aos-delay="450">
              <button
                className="btn-parallax-primary"
                onClick={() => {
                  const prod = PRODUCTS.find((p) => p.id === 'crimson-garnet-ring');
                  setQuickViewProduct(prod || PRODUCTS[0]);
                }}
              >
                Book an Appointment
              </button>
              <button
                className="btn-parallax-ghost"
                onClick={() => scrollToSection('bestsellers')}
              >
                Explore Rings
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          7. SIMPLE & ELEGANT FOOTER (With AOS)
      ======================================================== */}
      <footer className="vante-footer">
        {/* Newsletter with Parallax Background */}
        <div
          className="footer-parallax-newsletter"
          style={{ backgroundImage: `url(${newsletterParallaxImg})` }}
          data-aos="fade-up"
        >
          {/* Dark overlay */}
          <div className="parallax-newsletter-overlay" />

          {/* Content on top */}
          <div className="parallax-newsletter-content">
            <span className="parallax-newsletter-badge">✦ VANTE CIRCLE</span>
            <h3 className="parallax-newsletter-title">Stay in Touch</h3>
            <p className="parallax-newsletter-subtitle">
              Get new arrivals, special offers, and private updates straight to your inbox.
            </p>

            {newsletterSuccess ? (
              <div className="parallax-newsletter-success">
                <CheckCircle2 size={18} />
                <span>Thank you for subscribing to VANTE.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="parallax-newsletter-form">
                <input
                  type="email"
                  placeholder="Your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                  className="parallax-newsletter-input"
                />
                <button type="submit" className="parallax-newsletter-btn">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Simple Footer Links */}
        <div className="footer-main-links section-container" data-aos="fade-up" data-aos-delay="100">
          <div className="footer-col brand-col">
            <div className="footer-logo">VANTE</div>
            <p className="footer-tagline">Where Value Becomes Desire</p>
            <p className="footer-address">
              Pure Gold & Real Natural Diamonds
            </p>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Shop</h4>
            <ul>
              <li><a href="#collections">Collections</a></li>
              <li><a href="#bestsellers">Rings</a></li>
              <li><a href="#bestsellers">Necklaces</a></li>
              <li><a href="#bestsellers">Bracelets</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Help</h4>
            <ul>
              <li><a href="#bridal">Book Appointment</a></li>
              <li><a href="#bridal">Free Resizing</a></li>
              <li><a href="#bridal">Ring Sizing Guide</a></li>
              <li><a href="#hero">Customer Care</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">About</h4>
            <ul>
              <li><a href="#campaign">Our Story</a></li>
              <li><a href="#bridal">Bridal Suite</a></li>
              <li><a href="#bestsellers">Best Sellers</a></li>
              <li><a href="#campaign">Lookbook</a></li>
            </ul>
          </div>
        </div>

        {/* Simple Bottom Copyright & Socials */}
        <div className="footer-bottom-bar section-container">
          <p className="copyright-text">
            © {new Date().getFullYear()} VANTE Jewelry. All rights reserved.
          </p>
          <div className="footer-social-icons">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer" aria-label="Pinterest"><FaPinterestP /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebookF /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter"><FaXTwitter /></a>
          </div>
        </div>
      </footer>

      {/* ========================================================
          8. SHOPPING BAG DRAWER
      ======================================================== */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              className="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
            />
            <motion.div
              className="vante-drawer cart-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            >
              <div className="drawer-header">
                <h3>Your Shopping Bag ({cart.reduce((t, i) => t + i.quantity, 0)})</h3>
                <button
                  className="close-drawer-btn"
                  onClick={() => setCartOpen(false)}
                  aria-label="Close Bag"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="drawer-body">
                {cart.length === 0 ? (
                  <div className="empty-drawer-state">
                    <ShoppingBag size={48} className="empty-icon" />
                    <p className="empty-title">Your shopping bag is empty</p>
                    <p className="empty-subtitle">Explore our handcrafted creations to begin your collection.</p>
                    <button
                      className="btn-vante-pill"
                      onClick={() => setCartOpen(false)}
                    >
                      Browse Collections
                    </button>
                  </div>
                ) : (
                  <div className="cart-items-list">
                    {cart.map((item) => (
                      <div key={`${item.id}-${item.selectedMetal}-${item.selectedSize}`} className="cart-item-row">
                        <img src={item.image} alt={item.name} className="cart-item-thumb" />
                        <div className="cart-item-details">
                          <h4 className="cart-item-name">{item.name}</h4>
                          <div className="cart-item-specs">
                            <span>{item.selectedMetal}</span>
                            <span>•</span>
                            <span>{item.selectedSize}</span>
                          </div>
                          <div className="cart-item-price">${(item.price * item.quantity).toLocaleString()}</div>

                          <div className="cart-qty-row">
                            <div className="qty-counter">
                              <button
                                onClick={() => updateCartQty(item.id, item.selectedMetal, item.selectedSize, -1)}
                                aria-label="Decrease quantity"
                              >
                                <Minus size={13} />
                              </button>
                              <span>{item.quantity}</span>
                              <button
                                onClick={() => updateCartQty(item.id, item.selectedMetal, item.selectedSize, 1)}
                                aria-label="Increase quantity"
                              >
                                <Plus size={13} />
                              </button>
                            </div>
                            <button
                              className="remove-btn"
                              onClick={() => removeFromCart(item.id, item.selectedMetal, item.selectedSize)}
                              title="Remove item"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="drawer-footer">
                  <div className="subtotal-row">
                    <span>Estimated Subtotal</span>
                    <span className="subtotal-amount">${cartSubtotal.toLocaleString()}</span>
                  </div>
                  <p className="shipping-note">Complimentary insured worldwide white-glove shipping & signature box.</p>
                  <button
                    className="btn-checkout-primary"
                    onClick={() => {
                      setCartOpen(false);
                      setCheckoutModalOpen(true);
                    }}
                  >
                    Proceed to Secure Checkout
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ========================================================
          9. WISHLIST DRAWER
      ======================================================== */}
      <AnimatePresence>
        {wishlistOpen && (
          <>
            <motion.div
              className="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setWishlistOpen(false)}
            />
            <motion.div
              className="vante-drawer wishlist-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            >
              <div className="drawer-header">
                <h3>Your Saved Pieces ({wishlist.length})</h3>
                <button
                  className="close-drawer-btn"
                  onClick={() => setWishlistOpen(false)}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="drawer-body">
                {wishlist.length === 0 ? (
                  <div className="empty-drawer-state">
                    <Heart size={48} className="empty-icon" />
                    <p className="empty-title">Your wishlist is empty</p>
                    <p className="empty-subtitle">Save your favorite pieces to view them anytime.</p>
                  </div>
                ) : (
                  <div className="cart-items-list">
                    {PRODUCTS.filter((p) => wishlist.includes(p.id)).map((item) => (
                      <div key={item.id} className="cart-item-row">
                        <img src={item.image} alt={item.name} className="cart-item-thumb" />
                        <div className="cart-item-details">
                          <h4 className="cart-item-name">{item.name}</h4>
                          <div className="cart-item-price">{item.priceFormatted}</div>
                          <div className="wishlist-action-btns">
                            <button
                              className="btn-wishlist-add"
                              onClick={() => {
                                addToCart(item);
                                toggleWishlist(item.id, item.name);
                              }}
                            >
                              Move to Bag
                            </button>
                            <button
                              className="remove-btn"
                              onClick={() => toggleWishlist(item.id, item.name)}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ========================================================
          10. QUICK VIEW MODAL
      ======================================================== */}
      <AnimatePresence>
        {quickViewProduct && (
          <div className="modal-root">
            <motion.div
              className="modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuickViewProduct(null)}
            />
            <motion.div
              className="quickview-modal-card"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.3 }}
            >
              <button
                className="modal-close-btn"
                onClick={() => setQuickViewProduct(null)}
                aria-label="Close"
              >
                <X size={20} />
              </button>

              <div className="quickview-grid">
                <div className="quickview-image-pane">
                  <img
                    src={quickViewProduct.image}
                    alt={quickViewProduct.name}
                    className="quickview-main-img"
                  />
                  <div className="quickview-badge">{quickViewProduct.tag}</div>
                </div>

                <div className="quickview-info-pane">
                  <span className="qv-category">{quickViewProduct.category}</span>
                  <h2 className="qv-title">{quickViewProduct.name}</h2>
                  <div className="qv-price">{quickViewProduct.priceFormatted}</div>
                  <p className="qv-desc">{quickViewProduct.description}</p>

                  <div className="qv-option-group">
                    <label className="option-label">Select Precious Metal</label>
                    <div className="metal-pill-options">
                      {['18K Solid Rose Gold', '18K Yellow Gold', '18K White Gold', 'Platinum 950'].map((metal) => (
                        <button
                          key={metal}
                          className={`metal-option-pill ${selectedMetal === metal ? 'active' : ''}`}
                          onClick={() => setSelectedMetal(metal)}
                        >
                          {metal}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="qv-option-group">
                    <label className="option-label">Select Size</label>
                    <div className="size-pill-options">
                      {['US 5 (15.7mm)', 'US 6 (16.5mm)', 'US 7 (17.3mm)', 'US 8 (18.1mm)', 'Bespoke'].map((sz) => (
                        <button
                          key={sz}
                          className={`size-option-pill ${selectedSize === sz ? 'active' : ''}`}
                          onClick={() => setSelectedSize(sz)}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="qv-specs-list">
                    {quickViewProduct.specs.map((spec, i) => (
                      <div key={i} className="qv-spec-item">
                        <Check size={14} className="spec-check" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>

                  <div className="qv-cta-group">
                    <button
                      className="btn-add-bag-modal"
                      onClick={() => {
                        addToCart(quickViewProduct, selectedMetal, selectedSize);
                        setQuickViewProduct(null);
                        setCartOpen(true);
                      }}
                    >
                      <ShoppingBag size={18} />
                      <span>Add to Bag • {quickViewProduct.priceFormatted}</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================
          11. SEARCH MODAL
      ======================================================== */}
      <AnimatePresence>
        {searchOpen && (
          <div className="modal-root">
            <motion.div
              className="modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSearchOpen(false)}
            />
            <motion.div
              className="search-modal-box"
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="search-input-header">
                <Search size={22} className="search-input-icon" />
                <input
                  type="text"
                  placeholder="Search rings, necklaces, bracelets, gemstones..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  className="search-field"
                />
                <button
                  className="close-search-btn"
                  onClick={() => setSearchOpen(false)}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="search-results-pane">
                {filteredProducts.length === 0 ? (
                  <p className="no-results">No jewelry pieces found matching "{searchQuery}".</p>
                ) : (
                  <div className="search-grid">
                    {filteredProducts.map((prod) => (
                      <div
                        key={prod.id}
                        className="search-card-item"
                        onClick={() => {
                          setSearchOpen(false);
                          setQuickViewProduct(prod);
                        }}
                      >
                        <img src={prod.image} alt={prod.name} className="search-card-thumb" />
                        <div>
                          <div className="search-card-cat">{prod.category}</div>
                          <div className="search-card-name">{prod.name}</div>
                          <div className="search-card-price">{prod.priceFormatted}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================
          12. ACCOUNT / SIGN IN MODAL
      ======================================================== */}
      <AnimatePresence>
        {accountOpen && (
          <div className="modal-root">
            <motion.div
              className="modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAccountOpen(false)}
            />
            <motion.div
              className="account-modal-card"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <button
                className="modal-close-btn"
                onClick={() => setAccountOpen(false)}
              >
                <X size={20} />
              </button>

              <div className="account-modal-content">
                <div className="vante-seal-brand">✦ VANTÉ ✦</div>
                <h3 className="account-modal-title">Client Concierge Sign In</h3>
                <p className="account-modal-subtitle">
                  Access your private jewelry portfolio, certificate registry, and concierge bookings.
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    showToast('Signed in successfully as VANTÉ Privileged Client.');
                    setAccountOpen(false);
                  }}
                  className="account-form"
                >
                  <div className="input-group">
                    <Mail size={16} className="field-icon" />
                    <input type="email" placeholder="Email address" required />
                  </div>
                  <div className="input-group">
                    <Lock size={16} className="field-icon" />
                    <input type="password" placeholder="Password" required />
                  </div>
                  <button type="submit" className="btn-signin-primary">
                    Access My Portfolio
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================
          13. SECURE CHECKOUT MODAL
      ======================================================== */}
      <AnimatePresence>
        {checkoutModalOpen && (
          <div className="modal-root">
            <motion.div
              className="modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCheckoutModalOpen(false)}
            />
            <motion.div
              className="checkout-modal-card"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <button
                className="modal-close-btn"
                onClick={() => setCheckoutModalOpen(false)}
              >
                <X size={20} />
              </button>

              <div className="checkout-content">
                <CheckCircle2 size={44} className="checkout-check-icon" />
                <h3 className="checkout-title">Complimentary Concierge Checkout</h3>
                <p className="checkout-desc">
                  Your order for <strong style={{ color: '#C5A059' }}>${cartSubtotal.toLocaleString()}</strong> has been pre-authorized. A VANTÉ dedicated private jeweler will contact you to verify custom sizing and arrange insured armored delivery.
                </p>
                <button
                  className="btn-vante-pill"
                  onClick={() => {
                    setCheckoutModalOpen(false);
                    setCart([]);
                    showToast('Order confirmed. Thank you for choosing VANTÉ.');
                  }}
                >
                  Confirm & Complete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
