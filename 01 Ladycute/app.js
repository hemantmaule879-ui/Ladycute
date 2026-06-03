// Ladycute Storefront Main Controller
import { products as initialProducts, testimonials, instagramFeed, categories } from './data.js';
import { renderAdminDashboard } from './admin.js';

// Application State
const STATE_KEY = 'ladycute_state';
let state = {
  products: [...initialProducts],
  cart: [],
  wishlist: [],
  user: null, // Logged in user details { name, email, mobile, address, city, state, pincode }
  orders: [],
  coupons: {
    'LADYCUTE10': 0.10,
    'WELCOME20': 0.20,
    'FESTIVE30': 0.30
  },
  banners: {
    title: "Elegant Fashion For Every Woman",
    subtitle: "Discover Premium Kurtis & Trendy Jewellery Designed To Make You Shine.",
    image: "hero_banner.png",
    link: "#shop"
  }
};

// Initialize State from LocalStorage
const savedState = localStorage.getItem(STATE_KEY);
if (savedState) {
  try {
    state = JSON.parse(savedState);
    // Ensure coupons and banners are preserved if user state is older
    if (!state.coupons) state.coupons = { 'LADYCUTE10': 0.10, 'WELCOME20': 0.20 };
    if (!state.banners) state.banners = { title: "Elegant Fashion For Every Woman", subtitle: "Discover Premium Kurtis & Trendy Jewellery Designed To Make You Shine.", image: "hero_banner.png", link: "#shop" };
  } catch (e) {
    console.error("Error restoring state, using defaults", e);
  }
}

function saveState() {
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

// Router & Controller
document.addEventListener('DOMContentLoaded', () => {
  initApp();
  window.addEventListener('hashchange', router);
  router(); // Initial page load
});

// App initialization
function initApp() {
  renderHeaderAndFooter();
  setupEventListeners();
  updateBadges();
  registerServiceWorker();
}

// Header & Footer Layout setup
function renderHeaderAndFooter() {
  const isUserAdmin = state.user && state.user.isAdmin;
  
  // Update header shell HTML
  const header = document.getElementById('app-header');
  if (header) {
    header.innerHTML = `
      <div class="container">
        <div class="navbar">
          <button class="mobile-toggle" id="mobile-menu-open" aria-label="Open Menu">
            <i class="fas fa-bars"></i>
          </button>
          
          <a href="#home" class="nav-logo">
            <i class="fas fa-gem" style="font-size: 1.4rem;"></i>
            LADYCUTE
          </a>
          
          <nav class="nav-links">
            <a href="#home" class="nav-link" id="nav-home">Home</a>
            <a href="#shop" class="nav-link" id="nav-shop">Shop</a>
            <a href="#shop?category=kurtis" class="nav-link" id="nav-kurtis">Kurtis</a>
            <a href="#shop?category=jewellery" class="nav-link" id="nav-jewellery">Jewellery</a>
            <a href="#account" class="nav-link" id="nav-account">My Account</a>
            ${isUserAdmin ? '<a href="#admin" class="nav-link" id="nav-admin" style="color: var(--primary-rose-gold); font-weight: 600;"><i class="fas fa-cog"></i> Admin</a>' : ''}
          </nav>
          
          <div class="nav-actions">
            <button class="nav-btn" id="search-open" aria-label="Search"><i class="fas fa-search"></i></button>
            <a href="#account?tab=wishlist" class="nav-btn" aria-label="Wishlist">
              <i class="far fa-heart"></i>
              <span class="badge" id="wishlist-badge">0</span>
            </a>
            <a href="#cart" class="nav-btn" aria-label="Cart">
              <i class="fas fa-shopping-bag"></i>
              <span class="badge" id="cart-badge">0</span>
            </a>
          </div>
        </div>
      </div>
    `;
  }

  // Render Footer
  const footer = document.getElementById('app-footer');
  if (footer) {
    footer.innerHTML = `
      <div class="container section-padding" style="padding-bottom: 40px;">
        <div class="footer-grid">
          <div>
            <div class="footer-logo">LADYCUTE</div>
            <p class="footer-desc">Premium fashion brand dedicated to modern Indian women. Discover designer Kurtis, elegant Ethnic wear, and stunning imitation jewellery collection tailored to make you shine.</p>
            <div class="footer-socials">
              <a href="https://instagram.com" class="social-icon" target="_blank" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
              <a href="https://facebook.com" class="social-icon" target="_blank" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
              <a href="https://youtube.com" class="social-icon" target="_blank" aria-label="Youtube"><i class="fab fa-youtube"></i></a>
              <a href="https://wa.me/919999999999" class="social-icon" target="_blank" aria-label="WhatsApp" style="background-color: #25D366;"><i class="fab fa-whatsapp"></i></a>
            </div>
          </div>
          <div>
            <h4 class="footer-title">Shop Collection</h4>
            <ul class="footer-links">
              <li><a href="#shop?category=kurtis&subcategory=cotton_kurtis">Cotton Kurtis</a></li>
              <li><a href="#shop?category=kurtis&subcategory=designer_kurtis">Designer Kurtis</a></li>
              <li><a href="#shop?category=jewellery&subcategory=earrings">Imitation Earrings</a></li>
              <li><a href="#shop?category=jewellery&subcategory=jewellery_sets">Necklaces & Sets</a></li>
              <li><a href="#shop?category=accessories">Bags & Accessories</a></li>
            </ul>
          </div>
          <div>
            <h4 class="footer-title">Customer Support</h4>
            <ul class="footer-links">
              <li><a href="#home">About Us</a></li>
              <li><a href="#home">Shipping & Delivery Policy</a></li>
              <li><a href="#home">Easy Returns & Refunds</a></li>
              <li><a href="#home">Privacy & Security Policy</a></li>
              <li><a href="#home">Terms & Conditions</a></li>
            </ul>
          </div>
          <div>
            <h4 class="footer-title">Contact Us</h4>
            <div class="footer-contact">
              <div class="footer-contact-item">
                <i class="fas fa-map-marker-alt"></i>
                <span>Ladycute Boutique, SV Road, Bandra West, Mumbai, India - 400050</span>
              </div>
              <div class="footer-contact-item">
                <i class="fas fa-phone-alt"></i>
                <span>+91 98765 43210</span>
              </div>
              <div class="footer-contact-item">
                <i class="fas fa-envelope"></i>
                <span>support@ladycute.com</span>
              </div>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2026 Ladycute Fashion Store. All Rights Reserved. Crafted with love for modern premium aesthetics.</p>
        </div>
      </div>
    `;
  }
}

// Attach listeners for Drawer, Search
function setupEventListeners() {
  // Mobile drawer open/close
  document.addEventListener('click', (e) => {
    const mobileOpen = document.getElementById('mobile-menu-open');
    const mobileClose = document.getElementById('mobile-menu-close');
    const drawer = document.getElementById('mobile-drawer');
    const overlay = document.getElementById('drawer-overlay');

    if (mobileOpen && mobileOpen.contains(e.target)) {
      drawer.classList.add('open');
      overlay.classList.add('active');
    } else if ((mobileClose && mobileClose.contains(e.target)) || (overlay && overlay.contains(e.target))) {
      drawer.classList.remove('open');
      overlay.classList.remove('active');
    }
  });

  // Search overlay open/close
  document.addEventListener('click', (e) => {
    const searchOpen = document.getElementById('search-open');
    const searchClose = document.getElementById('search-close');
    const searchOverlay = document.getElementById('search-overlay');
    const searchForm = document.getElementById('search-bar-form');

    if (searchOpen && searchOpen.contains(e.target)) {
      searchOverlay.classList.add('active');
      setTimeout(() => document.getElementById('search-bar-input').focus(), 300);
    } else if (searchClose && searchClose.contains(e.target)) {
      searchOverlay.classList.remove('active');
    }
  });

  // Search form submit
  const searchForm = document.getElementById('search-bar-form');
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('search-bar-input').value.trim();
      document.getElementById('search-overlay').classList.remove('active');
      window.location.hash = `#shop?search=${encodeURIComponent(input)}`;
    });
  }

  // WhatsApp widget action
  const waWidget = document.getElementById('whatsapp-widget');
  if (waWidget) {
    waWidget.addEventListener('click', () => {
      const msg = encodeURIComponent("Hello Ladycute Support! I am interested in exploring your latest premium designer Kurtis and jewellery collections. Can you help me?");
      window.open(`https://wa.me/919876543210?text=${msg}`, '_blank');
    });
  }
}

// Router logic
function router() {
  const hash = window.location.hash || '#home';
  const appView = document.getElementById('app-view');
  
  // Highlight active header links
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === hash) a.classList.add('active');
  });

  // Reset page position
  window.scrollTo(0, 0);

  // Close drawer if open
  document.getElementById('mobile-drawer').classList.remove('open');
  document.getElementById('drawer-overlay').classList.remove('active');

  // Simple route parser
  if (hash.startsWith('#home')) {
    renderHome(appView);
  } else if (hash.startsWith('#shop')) {
    renderShop(appView, parseQueryString(hash));
  } else if (hash.startsWith('#product/')) {
    const id = hash.split('/')[1]?.split('?')[0];
    renderProductDetails(appView, id);
  } else if (hash.startsWith('#cart')) {
    renderCart(appView);
  } else if (hash.startsWith('#checkout')) {
    renderCheckout(appView);
  } else if (hash.startsWith('#account')) {
    renderAccount(appView, parseQueryString(hash));
  } else if (hash.startsWith('#admin')) {
    if (state.user && state.user.isAdmin) {
      renderAdminDashboard(appView, state, () => {
        saveState();
        updateBadges();
      });
    } else {
      showToast("Access Denied: Admin authorization required.");
      window.location.hash = '#home';
    }
  } else {
    renderHome(appView);
  }
}

// Utility to parse URL hash query parameters
function parseQueryString(hash) {
  const params = {};
  const split = hash.split('?');
  if (split.length > 1) {
    const pairs = split[1].split('&');
    pairs.forEach(p => {
      const parts = p.split('=');
      params[parts[0]] = decodeURIComponent(parts[1] || '');
    });
  }
  return params;
}

// Update Wishlist and Cart count badges in navigation
function updateBadges() {
  const wishBadge = document.getElementById('wishlist-badge');
  const cartBadge = document.getElementById('cart-badge');
  
  if (wishBadge) wishBadge.innerText = state.wishlist.length;
  
  if (cartBadge) {
    const totalQty = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.innerText = totalQty;
  }
}

// Toast notification helper
export function showToast(msg) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast-notification toast-success';
  toast.innerHTML = `
    <i class="fas fa-heart" style="color: var(--primary-rose-gold)"></i>
    <span>${msg}</span>
  `;
  container.appendChild(toast);

  // Auto clean up after 3 seconds
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-30px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// ----------------------------------------------------
// PAGE RENDERERS
// ----------------------------------------------------

// 1. HOME PAGE
function renderHome(container) {
  // Testimonial Slider internal states
  let activeSlide = 0;

  const handleSlideChange = (idx) => {
    activeSlide = idx;
    const track = container.querySelector('.testimonials-track');
    const dots = container.querySelectorAll('.testimonial-dot');
    if (track) {
      track.style.transform = `translateX(-${activeSlide * 100}%)`;
    }
    dots.forEach((dot, i) => {
      if (i === activeSlide) dot.classList.add('active');
      else dot.classList.remove('active');
    });
  };

  container.innerHTML = `
    <!-- Hero Section -->
    <section class="hero fade-in-el">
      <div class="container" style="height: 100%;">
        <div class="hero-grid">
          <div class="hero-content">
            <span class="hero-tagline">Premium Collection</span>
            <h1 class="hero-title">${state.banners.title}</h1>
            <p class="hero-subtitle">${state.banners.subtitle}</p>
            <div class="hero-actions">
              <a href="#shop?category=kurtis" class="btn btn-primary">Shop Kurtis</a>
              <a href="#shop?category=jewellery" class="btn btn-outline">Shop Jewellery</a>
            </div>
          </div>
          <div class="hero-image-wrapper">
            <div class="hero-img-container">
              <img src="${state.banners.image}" alt="Beautiful Indian Woman wearing Designer Kurti" class="hero-img" id="hero-banner-image">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Categories Section -->
    <section class="section-padding">
      <div class="container">
        <div class="section-title-wrapper">
          <h2 class="section-title">Shop by Categories</h2>
          <p class="section-subtitle">Exquisite design collections crafted with high premium textiles and hand-done ornaments.</p>
        </div>
        <div class="categories-grid">
          <div class="category-card" onclick="window.location.hash = '#shop?category=kurtis'">
            <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80" alt="Kurtis" class="category-card-img">
            <div class="category-card-overlay">
              <h3 class="category-title">Designer Kurtis</h3>
              <p class="category-subtext">Cotton, Printed & Festive</p>
              <div class="category-details-list">
                <span>Cotton</span>
                <span>Anarkali</span>
                <span>Silk Set</span>
                <span>Festive Yoke</span>
              </div>
            </div>
          </div>
          <div class="category-card" onclick="window.location.hash = '#shop?category=jewellery'">
            <img src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80" alt="Jewellery" class="category-card-img">
            <div class="category-card-overlay">
              <h3 class="category-title">Ethnic Jewellery</h3>
              <p class="category-subtext">Kundan, Gold Plated & Sets</p>
              <div class="category-details-list">
                <span>Earrings</span>
                <span>Chokers</span>
                <span>Rings</span>
                <span>Bangles</span>
              </div>
            </div>
          </div>
          <div class="category-card" onclick="window.location.hash = '#shop?category=accessories'">
            <img src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&auto=format&fit=crop&q=80" alt="Accessories" class="category-card-img">
            <div class="category-card-overlay">
              <h3 class="category-title">Accessories</h3>
              <p class="category-subtext">Raw Silk Clutches & Belts</p>
              <div class="category-details-list">
                <span>Silk Clutch</span>
                <span>Embroidered</span>
                <span>Metal Clasp</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- New Arrivals Section -->
    <section class="section-padding" style="background-color: var(--bg-white);">
      <div class="container">
        <div class="section-title-wrapper">
          <h2 class="section-title">New Arrivals</h2>
          <p class="section-subtitle">Be the first to explore our latest designs. Hot additions to elevate your ethnic look.</p>
        </div>
        <div class="products-grid" id="new-arrivals-grid">
          <!-- Populated Dynamically -->
        </div>
        <div style="text-align: center; margin-top: 40px;">
          <a href="#shop" class="btn btn-primary">View All Products</a>
        </div>
      </div>
    </section>

    <!-- Best Sellers Section -->
    <section class="section-padding">
      <div class="container">
        <div class="section-title-wrapper">
          <h2 class="section-title">Best Sellers</h2>
          <p class="section-subtitle">Highly rated garments and jewellery sets chosen by our community of fashion buyers.</p>
        </div>
        <div class="products-grid" id="best-sellers-grid">
          <!-- Populated Dynamically -->
        </div>
      </div>
    </section>

    <!-- Trending Collections Lookbook -->
    <section class="section-padding" style="background-color: var(--bg-white);">
      <div class="container">
        <div class="section-title-wrapper">
          <h2 class="section-title">Trending Lookbook</h2>
          <p class="section-subtitle">Specially curated ensembles for major Indian wedding, office, and festive events.</p>
        </div>
        <div class="lookbook-grid">
          <div class="lookbook-card">
            <img src="https://images.unsplash.com/photo-1609357518652-6cf0416f0cbe?w=400&fit=crop&q=80" alt="Festive" class="lookbook-img">
            <div class="lookbook-overlay">
              <h4 class="lookbook-title">Festive Collection</h4>
              <a href="#shop?category=kurtis&subcategory=festive_kurtis" class="lookbook-link">Explore Now <i class="fas fa-arrow-right"></i></a>
            </div>
          </div>
          <div class="lookbook-card">
            <img src="https://images.unsplash.com/photo-1596783074918-c84cb06531ca?w=400&fit=crop&q=80" alt="Wedding" class="lookbook-img">
            <div class="lookbook-overlay">
              <h4 class="lookbook-title">Wedding Guest Wear</h4>
              <a href="#shop?category=jewellery&subcategory=jewellery_sets" class="lookbook-link">Explore Now <i class="fas fa-arrow-right"></i></a>
            </div>
          </div>
          <div class="lookbook-card">
            <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&fit=crop&q=80" alt="Casual" class="lookbook-img">
            <div class="lookbook-overlay">
              <h4 class="lookbook-title">Casual Office Wear</h4>
              <a href="#shop?category=kurtis&subcategory=cotton_kurtis" class="lookbook-link">Explore Now <i class="fas fa-arrow-right"></i></a>
            </div>
          </div>
          <div class="lookbook-card">
            <img src="https://images.unsplash.com/photo-1630019852942-f89202989a59?w=400&fit=crop&q=80" alt="Jewellery" class="lookbook-img">
            <div class="lookbook-overlay">
              <h4 class="lookbook-title">Statement Earrings</h4>
              <a href="#shop?category=jewellery&subcategory=earrings" class="lookbook-link">Explore Now <i class="fas fa-arrow-right"></i></a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose Section -->
    <section class="section-padding">
      <div class="container">
        <div class="section-title-wrapper">
          <h2 class="section-title">The Ladycute Experience</h2>
          <p class="section-subtitle">We guarantee premium material selection, beautiful handcrafting, and secure deliveries.</p>
        </div>
        <div class="features-grid">
          <div class="feature-box">
            <div class="feature-icon-wrapper"><i class="fas fa-gem"></i></div>
            <h4 class="feature-title">Premium Quality</h4>
            <p class="feature-desc">Uncompromised materials & detailed embellishments.</p>
          </div>
          <div class="feature-box">
            <div class="feature-icon-wrapper"><i class="fas fa-tags"></i></div>
            <h4 class="feature-title">Affordable Luxury</h4>
            <p class="feature-desc">Premium boutique style at direct-to-consumer prices.</p>
          </div>
          <div class="feature-box">
            <div class="feature-icon-wrapper"><i class="fas fa-shield-alt"></i></div>
            <h4 class="feature-title">Secure Payments</h4>
            <p class="feature-desc">All transactions are fully encrypted & protected.</p>
          </div>
          <div class="feature-box">
            <div class="feature-icon-wrapper"><i class="fas fa-shipping-fast"></i></div>
            <h4 class="feature-title">Fast Shipping</h4>
            <p class="feature-desc">Express delivery across India & global logistics.</p>
          </div>
          <div class="feature-box">
            <div class="feature-icon-wrapper"><i class="fas fa-undo-alt"></i></div>
            <h4 class="feature-title">Easy 7-day Returns</h4>
            <p class="feature-desc">Hassle-free reverse pick up and quick exchanges.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Customer Testimonials Section -->
    <section class="section-padding testimonial-section">
      <div class="container">
        <div class="section-title-wrapper">
          <h2 class="section-title">What Our Customers Say</h2>
          <p class="section-subtitle">Real experiences and reviews from our lovely buyers.</p>
        </div>
        <div class="testimonial-container">
          <div class="testimonials-track">
            ${testimonials.map(t => `
              <div class="testimonial-slide">
                <i class="fas fa-quote-left testimonial-quote-icon"></i>
                <img src="${t.photo}" alt="${t.name}" class="testimonial-photo">
                <h4 class="testimonial-name">${t.name}</h4>
                <p class="testimonial-role">${t.role}</p>
                <div class="testimonial-stars">
                  ${Array(t.rating).fill('<i class="fas fa-star"></i>').join('')}
                </div>
                <p class="testimonial-text">"${t.text}"</p>
              </div>
            `).join('')}
          </div>
          <div class="testimonial-nav">
            ${testimonials.map((_, idx) => `
              <button class="testimonial-dot ${idx === 0 ? 'active' : ''}" data-idx="${idx}"></button>
            `).join('')}
          </div>
        </div>
      </div>
    </section>

    <!-- Instagram Gallery Section -->
    <section class="section-padding" style="background-color: var(--bg-white);">
      <div class="container">
        <div class="section-title-wrapper">
          <h2 class="section-title">#LadycuteFashion</h2>
          <p class="section-subtitle">Tag us on Instagram to get featured in our gorgeous community lookbook.</p>
        </div>
        <div class="instagram-grid">
          ${instagramFeed.map(img => `
            <div class="instagram-item">
              <img src="${img.image}" alt="Instagram lookbook" class="instagram-img">
              <div class="instagram-overlay" onclick="window.location.hash='#shop'">
                <i class="fab fa-instagram"></i>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Newsletter Section -->
    <section class="section-padding newsletter-section">
      <div class="container">
        <div class="newsletter-content">
          <h2 class="newsletter-title">Get Exclusive Offers</h2>
          <p class="newsletter-desc">Subscribe to receive launch announcements, private discount codes, and styling tips.</p>
          <form class="newsletter-form" id="home-newsletter-form">
            <input type="email" placeholder="Your Email Address" class="newsletter-input" required id="home-newsletter-input">
            <button type="submit" class="newsletter-btn">Subscribe</button>
          </form>
        </div>
      </div>
    </section>
  `;

  // Bind homepage specific events (newsletter, slider)
  const nwForm = container.querySelector('#home-newsletter-form');
  if (nwForm) {
    nwForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = container.querySelector('#home-newsletter-input').value;
      showToast(`Thank you! ${email} has been subscribed to premium offers.`);
      nwForm.reset();
    });
  }

  // Bind Dots click on testimonial slider
  container.querySelectorAll('.testimonial-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-idx'));
      handleSlideChange(idx);
    });
  });

  // Render Product Grids for New arrivals and Best sellers
  const arrivals = state.products.filter(p => p.newArrival).slice(0, 4);
  const sellers = state.products.filter(p => p.bestSeller).slice(0, 4);

  const renderProductGrid = (targetEl, list) => {
    if (!targetEl) return;
    targetEl.innerHTML = list.map(p => {
      const inWishlist = state.wishlist.includes(p.id);
      const discountPercentage = Math.round(((p.price - p.discountPrice) / p.price) * 100);
      return `
        <div class="product-card">
          <div class="product-card-img-wrapper" onclick="window.location.hash='#product/${p.id}'">
            <img src="${p.images[0]}" alt="${p.name}" class="product-card-img" loading="lazy">
            <span class="product-card-badge">NEW</span>
            ${discountPercentage > 0 ? `<span class="product-card-badge sale" style="left: auto; right: 12px;">-${discountPercentage}%</span>` : ''}
          </div>
          <button class="wishlist-btn ${inWishlist ? 'active' : ''}" data-id="${p.id}" aria-label="Add to Wishlist">
            <i class="${inWishlist ? 'fas' : 'far'} fa-heart"></i>
          </button>
          <div class="product-card-info">
            <span class="product-card-category">${p.category}</span>
            <a href="#product/${p.id}" class="product-card-title">${p.name}</a>
            <div class="rating-stars">
              ${renderRatingStars(p.rating)}
              <span class="rating-count">(${p.reviews.length})</span>
            </div>
            <div class="product-card-price-row">
              <span class="discount-price">₹${p.discountPrice}</span>
              <span class="original-price">₹${p.price}</span>
            </div>
          </div>
          <button class="mobile-quick-buy quick-buy-action" data-id="${p.id}">
            <i class="fas fa-shopping-bag"></i> Quick Add
          </button>
        </div>
      `;
    }).join('');
  };

  renderProductGrid(container.querySelector('#new-arrivals-grid'), arrivals);
  renderProductGrid(container.querySelector('#best-sellers-grid'), sellers);

  // Bind quick add & wishlist triggers
  bindProductCardEvents(container);
}

// Helper to render gold rating stars
function renderRatingStars(rating) {
  let stars = '';
  const rounded = Math.round(rating);
  for (let i = 1; i <= 5; i++) {
    if (i <= rounded) stars += '<i class="fas fa-star"></i>';
    else stars += '<i class="far fa-star"></i>';
  }
  return stars;
}

// Binds clicks on Wishlist hearts and Quick Add buttons on any product grid
function bindProductCardEvents(container) {
  // Wishlist actions
  container.querySelectorAll('.wishlist-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-id');
      const idx = state.wishlist.indexOf(id);
      if (idx > -1) {
        state.wishlist.splice(idx, 1);
        btn.classList.remove('active');
        btn.querySelector('i').className = 'far fa-heart';
        showToast("Removed from wishlist.");
      } else {
        state.wishlist.push(id);
        btn.classList.add('active');
        btn.querySelector('i').className = 'fas fa-heart';
        showToast("Added to wishlist!");
      }
      saveState();
      updateBadges();
    });
  });

  // Quick buy actions
  container.querySelectorAll('.quick-buy-action').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-id');
      const prod = state.products.find(p => p.id === id);
      if (!prod) return;

      const size = prod.sizes[0] || 'Free Size';
      const color = prod.colors[0]?.name || 'Default';
      
      addToCart(prod, size, color, 1);
    });
  });
}

// Global Cart Add Function
function addToCart(product, size, color, quantity = 1) {
  const existingIndex = state.cart.findIndex(
    item => item.id === product.id && item.selectedSize === size && item.selectedColor === color
  );

  if (existingIndex > -1) {
    state.cart[existingIndex].quantity += quantity;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      discountPrice: product.discountPrice,
      image: product.images[0],
      selectedSize: size,
      selectedColor: color,
      quantity: quantity
    });
  }
  
  saveState();
  updateBadges();
  showToast("Added to shopping cart!");
}

// ----------------------------------------------------
// 2. PRODUCT LISTING (SHOP) PAGE
// ----------------------------------------------------
function renderShop(container, params) {
  let activeFilters = {
    category: params.category || '',
    subcategory: params.subcategory || '',
    sizes: [],
    colors: [],
    priceMax: 5000,
    search: params.search || '',
    fabric: []
  };

  let sortBy = 'popular';

  // Available filters from current catalog
  const allFabrics = Array.from(new Set(state.products.map(p => p.fabric).filter(Boolean)));
  const allColors = [{name: 'Blush Pink', hex: '#F8D7DA'}, {name: 'Rose Gold', hex: '#B76E79'}, {name: 'Soft Gold', hex: '#D4AF37'}, {name: 'Beige', hex: '#F5E6D3'}, {name: 'Emerald Green', hex: '#046307'}, {name: 'Ruby Red', hex: '#9B111E'}];
  const allSizes = ["S", "M", "L", "XL", "XXL", "Free Size"];

  const filterAndSortProducts = () => {
    let filtered = state.products.filter(p => {
      // Search term
      if (activeFilters.search && !p.name.toLowerCase().includes(activeFilters.search.toLowerCase()) && !p.description.toLowerCase().includes(activeFilters.search.toLowerCase())) {
        return false;
      }
      // Category
      if (activeFilters.category && p.category !== activeFilters.category) return false;
      // Subcategory
      if (activeFilters.subcategory && p.subcategory !== activeFilters.subcategory) return false;
      // Max Price
      if (p.discountPrice > activeFilters.priceMax) return false;
      // Sizes
      if (activeFilters.sizes.length > 0) {
        const hasSize = p.sizes.some(size => activeFilters.sizes.includes(size));
        if (!hasSize) return false;
      }
      // Colors
      if (activeFilters.colors.length > 0) {
        const hasColor = p.colors.some(col => activeFilters.colors.includes(col.name));
        if (!hasColor) return false;
      }
      // Fabric
      if (activeFilters.fabric.length > 0 && !activeFilters.fabric.includes(p.fabric)) return false;

      return true;
    });

    // Sorting
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.discountPrice - b.discountPrice);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.discountPrice - a.discountPrice);
    } else if (sortBy === 'newest') {
      filtered.sort((a, b) => (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0));
    } else {
      // Popular (Rating based)
      filtered.sort((a, b) => b.rating - a.rating);
    }

    return filtered;
  };

  const updateProductListUI = () => {
    const listEl = container.querySelector('#shop-products-grid');
    const countEl = container.querySelector('#shop-results-count');
    const items = filterAndSortProducts();

    countEl.innerText = `${items.length} Products Found`;

    if (items.length === 0) {
      listEl.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
          <i class="fas fa-tshirt" style="font-size: 3rem; color: var(--text-light); margin-bottom: 15px;"></i>
          <h3>No Matching Products Found</h3>
          <p style="color: var(--text-gray); margin-top: 10px;">Try relaxing your filter parameters or search queries.</p>
          <button class="btn btn-primary" id="clear-filters-btn" style="margin-top: 20px;">Reset All Filters</button>
        </div>
      `;
      const clrBtn = listEl.querySelector('#clear-filters-btn');
      if (clrBtn) {
        clrBtn.addEventListener('click', () => {
          activeFilters = { category: '', subcategory: '', sizes: [], colors: [], priceMax: 5000, search: '', fabric: [] };
          // Reset DOM UI values
          container.querySelectorAll('.filters-sidebar input[type="checkbox"]').forEach(c => c.checked = false);
          container.querySelectorAll('.size-box').forEach(sb => sb.classList.remove('active'));
          container.querySelectorAll('.color-circle').forEach(cc => cc.classList.remove('active'));
          const priceSlider = container.querySelector('#price-range-slider');
          if (priceSlider) priceSlider.value = 5000;
          const priceText = container.querySelector('#price-range-val');
          if (priceText) priceText.innerText = '₹5,000';
          updateProductListUI();
        });
      }
      return;
    }

    listEl.innerHTML = items.map(p => {
      const inWishlist = state.wishlist.includes(p.id);
      const discountPercentage = Math.round(((p.price - p.discountPrice) / p.price) * 100);
      return `
        <div class="product-card">
          <div class="product-card-img-wrapper" onclick="window.location.hash='#product/${p.id}'">
            <img src="${p.images[0]}" alt="${p.name}" class="product-card-img" loading="lazy">
            ${p.newArrival ? '<span class="product-card-badge">NEW</span>' : ''}
            ${discountPercentage > 0 ? `<span class="product-card-badge sale" style="left: auto; right: 12px;">-${discountPercentage}%</span>` : ''}
          </div>
          <button class="wishlist-btn ${inWishlist ? 'active' : ''}" data-id="${p.id}">
            <i class="${inWishlist ? 'fas' : 'far'} fa-heart"></i>
          </button>
          <div class="product-card-info">
            <span class="product-card-category">${p.category}</span>
            <a href="#product/${p.id}" class="product-card-title">${p.name}</a>
            <div class="rating-stars">
              ${renderRatingStars(p.rating)}
              <span class="rating-count">(${p.reviews.length})</span>
            </div>
            <div class="product-card-price-row">
              <span class="discount-price">₹${p.discountPrice}</span>
              <span class="original-price">₹${p.price}</span>
            </div>
          </div>
          <button class="mobile-quick-buy quick-buy-action" data-id="${p.id}">
            <i class="fas fa-shopping-bag"></i> Quick Add
          </button>
        </div>
      `;
    }).join('');

    bindProductCardEvents(listEl);
  };

  container.innerHTML = `
    <div class="container section-padding">
      <div class="shop-layout">
        <!-- Sidebar Filters -->
        <aside class="filters-sidebar" id="shop-filters-sidebar">
          <div class="filters-header-mobile">
            <h3>Filters</h3>
            <button id="close-filters-mobile" class="drawer-close"><i class="fas fa-times"></i></button>
          </div>
          
          <!-- Category Filter -->
          <div class="filter-group">
            <h4 class="filter-title">Categories</h4>
            <div class="checkbox-list">
              <label class="checkbox-label">
                <input type="checkbox" id="chk-cat-kurtis" ${activeFilters.category === 'kurtis' ? 'checked' : ''} data-filter="category" value="kurtis">
                Kurtis & Ethnic Wear
              </label>
              <label class="checkbox-label">
                <input type="checkbox" id="chk-cat-jewellery" ${activeFilters.category === 'jewellery' ? 'checked' : ''} data-filter="category" value="jewellery">
                Imitation Jewellery
              </label>
              <label class="checkbox-label">
                <input type="checkbox" id="chk-cat-accessories" ${activeFilters.category === 'accessories' ? 'checked' : ''} data-filter="category" value="accessories">
                Accessories
              </label>
            </div>
          </div>

          <!-- Price Filter -->
          <div class="filter-group">
            <h4 class="filter-title">Max Price</h4>
            <div style="padding-top: 5px;">
              <input type="range" min="500" max="5000" step="100" value="5000" id="price-range-slider" style="width: 100%; accent-color: var(--primary-rose-gold);">
              <div style="display: flex; justify-content: space-between; font-size: 0.8rem; margin-top: 8px;">
                <span>Min: ₹500</span>
                <span id="price-range-val" style="font-weight: 600; color: var(--primary-rose-gold);">₹5,000</span>
              </div>
            </div>
          </div>

          <!-- Sizes Filter -->
          <div class="filter-group">
            <h4 class="filter-title">Filter by Size</h4>
            <div class="size-boxes">
              ${allSizes.map(s => `
                <button class="size-box" data-size="${s}">${s}</button>
              `).join('')}
            </div>
          </div>

          <!-- Colors Filter -->
          <div class="filter-group">
            <h4 class="filter-title">Filter by Color</h4>
            <div class="color-circles">
              ${allColors.map(c => `
                <button class="color-circle" style="background-color: ${c.hex};" data-color="${c.name}" title="${c.name}"></button>
              `).join('')}
            </div>
          </div>

          <!-- Fabrics Filter -->
          <div class="filter-group">
            <h4 class="filter-title">Fabric Type</h4>
            <div class="checkbox-list">
              ${allFabrics.map((f, i) => `
                <label class="checkbox-label">
                  <input type="checkbox" class="fabric-checkbox" value="${f}">
                  ${f}
                </label>
              `).join('')}
            </div>
          </div>
        </aside>

        <!-- Main Product Area -->
        <div>
          <!-- Search Header if applicable -->
          ${activeFilters.search ? `
            <div class="admin-card" style="margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center; padding: 15px 25px;">
              <span>Search Results for: <strong>"${activeFilters.search}"</strong></span>
              <button class="nav-btn" onclick="window.location.hash='#shop'" style="font-size: 0.8rem; text-decoration: underline;">Clear Search</button>
            </div>
          ` : ''}

          <!-- Toolbar -->
          <div class="shop-toolbar">
            <div id="shop-results-count">0 Products Found</div>
            <div style="display: flex; gap: 15px; align-items: center;">
              <button class="mobile-filter-btn" id="open-filters-mobile">
                <i class="fas fa-filter"></i> Filters
              </button>
              <select class="sort-select" id="shop-sort-select">
                <option value="popular">Popularity (Best Rated)</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>
          </div>

          <!-- Products Grid -->
          <div class="products-grid" id="shop-products-grid">
            <!-- Loaded by script -->
          </div>
        </div>
      </div>
    </div>
  `;

  // Bind Filter Events
  // Category Checkboxes
  container.querySelectorAll('input[data-filter="category"]').forEach(chk => {
    chk.addEventListener('change', () => {
      const activeCats = Array.from(container.querySelectorAll('input[data-filter="category"]:checked')).map(c => c.value);
      // If none or multiple selected, we relax strict URL query category
      if (activeCats.length === 1) {
        activeFilters.category = activeCats[0];
      } else {
        activeFilters.category = ''; // handles multiple or none internally by checking array membership
      }
      
      // Override standard checks if multiple category filters are active
      activeFilters.categoriesList = activeCats;
      updateProductListUI();
    });
  });

  // Price Slider
  const slider = container.querySelector('#price-range-slider');
  const priceValText = container.querySelector('#price-range-val');
  slider.addEventListener('input', (e) => {
    const val = parseInt(e.target.value);
    priceValText.innerText = `₹${val.toLocaleString()}`;
    activeFilters.priceMax = val;
    updateProductListUI();
  });

  // Size boxes click
  container.querySelectorAll('.size-box').forEach(box => {
    box.addEventListener('click', () => {
      const s = box.getAttribute('data-size');
      const idx = activeFilters.sizes.indexOf(s);
      if (idx > -1) {
        activeFilters.sizes.splice(idx, 1);
        box.classList.remove('active');
      } else {
        activeFilters.sizes.push(s);
        box.classList.add('active');
      }
      updateProductListUI();
    });
  });

  // Color circles click
  container.querySelectorAll('.color-circle').forEach(circle => {
    circle.addEventListener('click', () => {
      const col = circle.getAttribute('data-color');
      const idx = activeFilters.colors.indexOf(col);
      if (idx > -1) {
        activeFilters.colors.splice(idx, 1);
        circle.classList.remove('active');
      } else {
        activeFilters.colors.push(col);
        circle.classList.add('active');
      }
      updateProductListUI();
    });
  });

  // Fabric checkboxes
  container.querySelectorAll('.fabric-checkbox').forEach(chk => {
    chk.addEventListener('change', () => {
      activeFilters.fabric = Array.from(container.querySelectorAll('.fabric-checkbox:checked')).map(c => c.value);
      updateProductListUI();
    });
  });

  // Sorting
  const sortSelect = container.querySelector('#shop-sort-select');
  sortSelect.addEventListener('change', (e) => {
    sortBy = e.target.value;
    updateProductListUI();
  });

  // Mobile Filters panel toggle
  const openFiltersBtn = container.querySelector('#open-filters-mobile');
  const closeFiltersBtn = container.querySelector('#close-filters-mobile');
  const sidebar = container.querySelector('#shop-filters-sidebar');

  if (openFiltersBtn) {
    openFiltersBtn.addEventListener('click', () => {
      sidebar.classList.add('open');
    });
  }
  if (closeFiltersBtn) {
    closeFiltersBtn.addEventListener('click', () => {
      sidebar.classList.remove('open');
    });
  }

  // Load initial listing
  updateProductListUI();
}

// ----------------------------------------------------
// 3. PRODUCT DETAILS PAGE
// ----------------------------------------------------
function renderProductDetails(container, productId) {
  const product = state.products.find(p => p.id === productId);
  if (!product) {
    container.innerHTML = `
      <div class="container section-padding" style="text-align: center;">
        <h2>Product Not Found</h2>
        <p style="margin-top: 15px;"><a href="#shop" class="btn btn-primary">Return to Shop</a></p>
      </div>
    `;
    return;
  }

  let selectedSize = product.sizes[0] || 'Free Size';
  let selectedColor = product.colors[0]?.name || 'Default';
  let quantity = 1;
  let activeImageIndex = 0;

  const updateQuantityUI = () => {
    container.querySelector('#product-qty-val').value = quantity;
  };

  const discountPercentage = Math.round(((product.price - product.discountPrice) / product.price) * 100);

  container.innerHTML = `
    <div class="container section-padding">
      <div class="detail-grid">
        <!-- Gallery Container -->
        <div class="gallery-container">
          <div class="thumbnails-col">
            ${product.images.map((img, idx) => `
              <div class="thumb-img ${idx === 0 ? 'active' : ''}" data-idx="${idx}">
                <img src="${img}" alt="${product.name} alternate view" style="width: 100%; height: 100%; object-fit: cover;">
              </div>
            `).join('')}
          </div>
          
          <div class="main-image-container">
            <img src="${product.images[0]}" alt="${product.name}" class="main-image" id="detail-main-img-tag">
          </div>
        </div>

        <!-- Detail Information -->
        <div class="detail-info">
          <div class="detail-badge-row">
            ${product.newArrival ? '<span class="detail-save-badge" style="background: var(--primary-rose-gold); color: white;">NEW ARRIVAL</span>' : ''}
            ${discountPercentage > 0 ? `<span class="detail-save-badge">SAVE ${discountPercentage}%</span>` : ''}
            <span class="detail-save-badge" style="background: #E8F5E9; color: #2E7D32;">IN STOCK</span>
          </div>

          <h1 class="detail-title">${product.name}</h1>
          
          <div class="detail-rating-row">
            <div class="rating-stars" style="margin-bottom: 0;">
              ${renderRatingStars(product.rating)}
              <span class="rating-count" style="font-size: 0.85rem; font-weight: 500;">${product.rating} / 5.0 (${product.reviews.length} customer reviews)</span>
            </div>
          </div>

          <div class="detail-price-row">
            <span class="detail-discount-price">₹${product.discountPrice}</span>
            <span class="detail-original-price">₹${product.price}</span>
          </div>

          <p class="detail-desc">${product.description}</p>

          <!-- Specifications Options -->
          <div class="detail-options">
            <!-- Sizing option -->
            ${product.sizes.length > 0 && product.sizes[0] !== 'Free Size' ? `
              <div class="option-group">
                <div class="option-header">
                  <span>Select Size: <strong id="selected-size-text" style="color: var(--primary-rose-gold);">${selectedSize}</strong></span>
                  <span class="size-chart-link" id="size-chart-modal-btn">Size Guide</span>
                </div>
                <div class="size-boxes">
                  ${product.sizes.map(s => `
                    <button class="size-box ${s === selectedSize ? 'active' : ''}" data-size="${s}">${s}</button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <!-- Colors Option -->
            ${product.colors.length > 0 && product.colors[0].name !== 'Default' ? `
              <div class="option-group" style="margin-top: 20px;">
                <div class="option-header">
                  <span>Select Color: <strong id="selected-color-text" style="color: var(--primary-rose-gold);">${selectedColor}</strong></span>
                </div>
                <div class="color-circles">
                  ${product.colors.map(c => `
                    <button class="color-circle ${c.name === selectedColor ? 'active' : ''}" style="background-color: ${c.hex};" data-color="${c.name}" title="${c.name}"></button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <!-- Quantity Option -->
            <div class="option-group" style="margin-top: 25px;">
              <div class="option-header">
                <span>Quantity</span>
              </div>
              <div class="qty-selector">
                <button class="qty-btn" id="qty-decrement-btn"><i class="fas fa-minus"></i></button>
                <input type="text" value="1" readonly class="qty-input" id="product-qty-val">
                <button class="qty-btn" id="qty-increment-btn"><i class="fas fa-plus"></i></button>
              </div>
            </div>
          </div>

          <!-- Checkout Actions -->
          <div class="detail-actions">
            <button class="btn btn-outline" id="detail-add-cart-btn"><i class="fas fa-shopping-bag"></i> Add To Cart</button>
            <button class="btn btn-primary" id="detail-buy-now-btn">Buy Now</button>
          </div>

          <!-- Specifications Table -->
          <div class="detail-meta-box">
            <div class="meta-item">
              <span class="meta-label">Fabric / Material</span>
              <span class="meta-val">${product.fabric || 'Premium Quality Alloy'}</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">Product ID</span>
              <span class="meta-val">${product.id}</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">Occasion</span>
              <span class="meta-val">${product.category === 'kurtis' ? 'Festive & Casual Wear' : 'Ethnic Weddings & Parties'}</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">Care Tips</span>
              <span class="meta-val">Dry clean or soft hand wash</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Tab Details & Reviews -->
      <div style="margin-top: 80px;">
        <nav class="tabs-nav">
          <button class="tab-btn active" data-tab="specs">Product Specifications</button>
          <button class="tab-btn" data-tab="reviews">Customer Reviews (${product.reviews.length})</button>
        </nav>

        <!-- Specifications Tab Pane -->
        <div class="tab-pane active" id="pane-specs">
          <ul style="list-style-type: disc; padding-left: 20px; display: flex; flex-direction: column; gap: 10px;">
            ${product.details.map(item => `<li>${item}</li>`).join('')}
            <li>Secure luxury brand packaging included.</li>
          </ul>
        </div>

        <!-- Reviews Tab Pane -->
        <div class="tab-pane" id="pane-reviews">
          <div class="reviews-list">
            ${product.reviews.length === 0 ? '<p style="color: var(--text-light); text-align: center; padding: 20px;">No reviews yet. Be the first to write a review below!</p>' : ''}
            ${product.reviews.map(rev => `
              <div class="review-card">
                <div class="review-header">
                  <span class="review-name">${rev.name}</span>
                  <span class="review-date">${new Date(rev.date).toLocaleDateString()}</span>
                </div>
                <div class="rating-stars" style="margin-bottom: 8px;">
                  ${renderRatingStars(rev.rating)}
                </div>
                <p class="review-comment">"${rev.comment}"</p>
              </div>
            `).join('')}
          </div>

          <!-- Write Review form -->
          <div class="write-review-form">
            <h4>Write a Customer Review</h4>
            <form id="details-new-review-form" style="margin-top: 15px;">
              <div class="option-header" style="margin-bottom: 5px;">Your Rating *</div>
              <div class="star-rating-input" id="form-review-stars">
                <i class="fas fa-star" data-val="1"></i>
                <i class="fas fa-star" data-val="2"></i>
                <i class="fas fa-star" data-val="3"></i>
                <i class="fas fa-star" data-val="4"></i>
                <i class="fas fa-star" data-val="5"></i>
              </div>
              <input type="hidden" id="form-review-rating-val" value="0">
              
              <div class="form-grid">
                <div>
                  <label class="input-label">Your Name *</label>
                  <input type="text" id="form-review-name" class="form-input" required placeholder="e.g. Shalini Sharma">
                </div>
                <div>
                  <label class="input-label">Email Address *</label>
                  <input type="email" id="form-review-email" class="form-input" required placeholder="e.g. shalini@gmail.com">
                </div>
                <div class="form-group-full">
                  <label class="input-label">Review Details *</label>
                  <textarea id="form-review-comment" class="form-input" rows="3" required placeholder="Explain your experience with the material quality, fit, and colors..."></textarea>
                </div>
              </div>
              <button type="submit" class="btn btn-primary" style="margin-top: 20px; padding: 10px 25px;">Submit Review</button>
            </form>
          </div>
        </div>
      </div>

      <!-- Related Products Grid -->
      <div style="margin-top: 80px;">
        <h3 style="margin-bottom: 30px; text-align: center; font-size: 2rem;">Related Collections</h3>
        <div class="products-grid" id="related-products-grid">
          <!-- Populated Dynamically -->
        </div>
      </div>
    </div>
  `;

  // Bind Gallery Thumbnails Clicks
  const mainImage = container.querySelector('#detail-main-img-tag');
  container.querySelectorAll('.thumb-img').forEach(thumb => {
    thumb.addEventListener('click', () => {
      container.querySelectorAll('.thumb-img').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      const idx = parseInt(thumb.getAttribute('data-idx'));
      activeImageIndex = idx;
      mainImage.src = product.images[idx];
    });
  });

  // Bind Zoom-on-hover effect
  const mainImageContainer = container.querySelector('.main-image-container');
  if (mainImageContainer) {
    mainImageContainer.addEventListener('mousemove', (e) => {
      const { left, top, width, height } = mainImageContainer.getBoundingClientRect();
      const x = ((e.pageX - left - window.scrollX) / width) * 100;
      const y = ((e.pageY - top - window.scrollY) / height) * 100;
      mainImage.style.transformOrigin = `${x}% ${y}%`;
      mainImage.style.transform = 'scale(1.5)';
    });

    mainImageContainer.addEventListener('mouseleave', () => {
      mainImage.style.transform = 'scale(1)';
    });
  }

  // Bind Option Selection (Sizes)
  container.querySelectorAll('.option-group .size-box').forEach(box => {
    box.addEventListener('click', () => {
      container.querySelectorAll('.option-group .size-box').forEach(b => b.classList.remove('active'));
      box.classList.add('active');
      selectedSize = box.getAttribute('data-size');
      container.querySelector('#selected-size-text').innerText = selectedSize;
    });
  });

  // Bind Option Selection (Colors)
  container.querySelectorAll('.option-group .color-circle').forEach(circle => {
    circle.addEventListener('click', () => {
      container.querySelectorAll('.option-group .color-circle').forEach(c => c.classList.remove('active'));
      circle.classList.add('active');
      selectedColor = circle.getAttribute('data-color');
      container.querySelector('#selected-color-text').innerText = selectedColor;
    });
  });

  // Bind Quantity buttons
  container.querySelector('#qty-increment-btn').addEventListener('click', () => {
    quantity++;
    updateQuantityUI();
  });

  container.querySelector('#qty-decrement-btn').addEventListener('click', () => {
    if (quantity > 1) {
      quantity--;
      updateQuantityUI();
    }
  });

  // Add to Cart Action
  container.querySelector('#detail-add-cart-btn').addEventListener('click', () => {
    addToCart(product, selectedSize, selectedColor, quantity);
  });

  // Buy Now Action
  container.querySelector('#detail-buy-now-btn').addEventListener('click', () => {
    // Add to cart first, then route to checkout
    addToCart(product, selectedSize, selectedColor, quantity);
    window.location.hash = '#checkout';
  });

  // Size chart modal open
  const sizeGuideBtn = container.querySelector('#size-chart-modal-btn');
  if (sizeGuideBtn) {
    sizeGuideBtn.addEventListener('click', () => {
      openSizeChartModal();
    });
  }

  // Tab switching logic
  container.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const tabId = btn.getAttribute('data-tab');
      container.querySelector('#pane-specs').classList.remove('active');
      container.querySelector('#pane-reviews').classList.remove('active');
      container.querySelector(`#pane-${tabId}`).classList.add('active');
    });
  });

  // Reviews Star Input listener
  const starsContainer = container.querySelector('#form-review-stars');
  if (starsContainer) {
    starsContainer.querySelectorAll('i').forEach(star => {
      star.addEventListener('click', () => {
        const ratingVal = parseInt(star.getAttribute('data-val'));
        container.querySelector('#form-review-rating-val').value = ratingVal;
        
        starsContainer.querySelectorAll('i').forEach(s => {
          const sVal = parseInt(s.getAttribute('data-val'));
          if (sVal <= ratingVal) s.classList.add('active');
          else s.classList.remove('active');
        });
      });
    });
  }

  // Review Form Submit
  const reviewForm = container.querySelector('#details-new-review-form');
  reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const ratingVal = parseInt(container.querySelector('#form-review-rating-val').value);
    const name = container.querySelector('#form-review-name').value;
    const comment = container.querySelector('#form-review-comment').value;

    if (ratingVal === 0) {
      alert("Please select a star rating!");
      return;
    }

    product.reviews.unshift({
      name: name,
      rating: ratingVal,
      date: new Date().toISOString().split('T')[0],
      comment: comment
    });

    // Recompute product avg rating
    const totalRatingSum = product.reviews.reduce((sum, r) => sum + r.rating, 0);
    product.rating = parseFloat((totalRatingSum / product.reviews.length).toFixed(1));

    saveState();
    showToast("Review submitted successfully! Thank you.");
    renderProductDetails(container, productId); // Reload pane
  });

  // Render Related Collections (Filtered by category)
  const relatedList = state.products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const relatedGrid = container.querySelector('#related-products-grid');
  if (relatedList.length > 0) {
    relatedGrid.innerHTML = relatedList.map(p => {
      const inWishlist = state.wishlist.includes(p.id);
      return `
        <div class="product-card">
          <div class="product-card-img-wrapper" onclick="window.location.hash='#product/${p.id}'">
            <img src="${p.images[0]}" alt="${p.name}" class="product-card-img" loading="lazy">
          </div>
          <button class="wishlist-btn ${inWishlist ? 'active' : ''}" data-id="${p.id}">
            <i class="${inWishlist ? 'fas' : 'far'} fa-heart"></i>
          </button>
          <div class="product-card-info">
            <span class="product-card-category">${p.category}</span>
            <a href="#product/${p.id}" class="product-card-title">${p.name}</a>
            <div class="rating-stars">${renderRatingStars(p.rating)}</div>
            <div class="product-card-price-row">
              <span class="discount-price">₹${p.discountPrice}</span>
              <span class="original-price">₹${p.price}</span>
            </div>
          </div>
          <button class="mobile-quick-buy quick-buy-action" data-id="${p.id}">
            <i class="fas fa-shopping-bag"></i> Quick Add
          </button>
        </div>
      `;
    }).join('');
    bindProductCardEvents(relatedGrid);
  } else {
    relatedGrid.innerHTML = `<p style="grid-column:1/-1; text-align:center; color: var(--text-light);">No other related products found.</p>`;
  }
}

// Open Size chart dialog
function openSizeChartModal() {
  const overlay = document.getElementById('modal-overlay');
  const modalBox = document.getElementById('modal-content-area');
  
  overlay.classList.add('active');
  modalBox.innerHTML = `
    <h3 style="margin-bottom: 20px; font-family: var(--font-headings); font-size: 1.8rem; border-bottom: 1px solid var(--border-color); padding-bottom: 15px;">Kurtis Sizing Guide</h3>
    <table class="admin-table" style="font-size: 0.9rem;">
      <thead>
        <tr>
          <th>Size (India)</th>
          <th>Bust (inches)</th>
          <th>Waist (inches)</th>
          <th>Hip (inches)</th>
          <th>Length (inches)</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>XS (34)</td><td>34"</td><td>30"</td><td>36"</td><td>44" - 48"</td></tr>
        <tr><td>S (36)</td><td>36"</td><td>32"</td><td>38"</td><td>44" - 48"</td></tr>
        <tr><td>M (38)</td><td>38"</td><td>34"</td><td>40"</td><td>44" - 48"</td></tr>
        <tr><td>L (40)</td><td>40"</td><td>36"</td><td>42"</td><td>44" - 48"</td></tr>
        <tr><td>XL (42)</td><td>42"</td><td>38"</td><td>44"</td><td>44" - 48"</td></tr>
        <tr><td>XXL (44)</td><td>44"</td><td>40"</td><td>46"</td><td>44" - 48"</td></tr>
      </tbody>
    </table>
    <p style="font-size: 0.8rem; color: var(--text-gray); margin-top: 15px;">Note: Jewellery products are mostly Free Size or come with Adjustable cords/clasps to ensure a perfect fit.</p>
  `;

  // Bind close action
  const closeBtn = document.getElementById('modal-close');
  const handleClose = () => {
    overlay.classList.remove('active');
  };
  closeBtn.addEventListener('click', handleClose);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) handleClose();
  });
}

// ----------------------------------------------------
// 4. SHOPPING CART PAGE
// ----------------------------------------------------
function renderCart(container) {
  let activeDiscount = null; // { code: '...', rate: 0.10 }

  const handleUpdateQty = (idx, newQty) => {
    if (newQty <= 0) {
      state.cart.splice(idx, 1);
    } else {
      state.cart[idx].quantity = newQty;
    }
    saveState();
    updateBadges();
    renderCart(container); // Reload cart view
  };

  const calculateCartSubtotal = () => {
    return state.cart.reduce((sum, item) => sum + (item.discountPrice * item.quantity), 0);
  };

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="container section-padding" style="text-align: center; max-width: 600px;">
        <i class="fas fa-shopping-bag" style="font-size: 4rem; color: var(--primary-blush-pink); margin-bottom: 20px;"></i>
        <h2>Your Shopping Cart is Empty</h2>
        <p style="color: var(--text-gray); margin-top: 10px; margin-bottom: 30px;">Discover beautiful Kurtis and Jewellery in our boutique shop.</p>
        <a href="#shop" class="btn btn-primary">Start Shopping</a>
      </div>
    `;
    return;
  }

  const subtotal = calculateCartSubtotal();
  const shipping = subtotal >= 999 ? 0 : 99;
  const grandTotal = subtotal + shipping;

  container.innerHTML = `
    <div class="container section-padding">
      <div class="section-title-wrapper" style="text-align: left; margin-bottom: 35px;">
        <h2>Shopping Cart</h2>
        <p>Review items in your cart and apply coupon discount.</p>
      </div>

      <div class="cart-layout">
        <!-- Cart Items List -->
        <div class="cart-items-container">
          ${state.cart.map((item, idx) => `
            <div class="cart-item">
              <img src="${item.image}" alt="${item.name}" class="cart-item-img">
              <div class="cart-item-info">
                <h4 class="cart-item-title">${item.name}</h4>
                <div class="cart-item-meta">
                  Size: <strong>${item.selectedSize}</strong> | Color: <strong>${item.selectedColor}</strong>
                </div>
                <div style="font-weight: 600; color: var(--primary-rose-gold);">
                  ₹${item.discountPrice} each
                </div>
              </div>

              <!-- Quantity Controls -->
              <div class="qty-selector" style="width: 100px;">
                <button class="qty-btn dec-qty-item" data-idx="${idx}"><i class="fas fa-minus" style="font-size: 0.75rem;"></i></button>
                <input type="text" value="${item.quantity}" readonly class="qty-input" style="width: 30px; font-size: 0.85rem;">
                <button class="qty-btn inc-qty-item" data-idx="${idx}"><i class="fas fa-plus" style="font-size: 0.75rem;"></i></button>
              </div>

              <!-- Actions -->
              <div style="text-align: right; min-width: 80px;">
                <div style="font-weight: 700; margin-bottom: 8px;">₹${item.discountPrice * item.quantity}</div>
                <button class="remove-item-btn" data-idx="${idx}" aria-label="Remove Item"><i class="fas fa-trash-alt"></i> Remove</button>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Order Summary Card -->
        <div class="order-summary-card">
          <h3 style="margin-bottom: 25px; border-bottom: 1px solid var(--border-color); padding-bottom: 15px;">Order Summary</h3>
          
          <div class="summary-row">
            <span>Price Subtotal (${state.cart.length} items)</span>
            <span>₹${subtotal}</span>
          </div>
          
          <div class="summary-row" id="summary-discount-row" style="display: none; color: #2E7D32; font-weight: 500;">
            <span id="summary-discount-code-text">Discount (COUPON)</span>
            <span id="summary-discount-val">-₹0</span>
          </div>

          <div class="summary-row">
            <span>Shipping Estimates</span>
            <span>${shipping === 0 ? '<strong style="color: #2E7D32;">FREE</strong>' : `₹${shipping}`}</span>
          </div>
          
          <div class="summary-row total">
            <span>Order Grand Total</span>
            <span id="summary-grand-total">₹${grandTotal}</span>
          </div>

          <!-- Coupon Application Form -->
          <div class="coupon-box">
            <input type="text" placeholder="Promo Coupon Code" class="coupon-input" id="cart-coupon-input">
            <button class="coupon-btn" id="cart-coupon-apply-btn">Apply</button>
          </div>
          <span class="coupon-success-msg" id="coupon-feedback-msg" style="display: none;">Coupon applied!</span>

          <a href="#checkout" class="btn btn-primary" style="width: 100%; margin-top: 10px;">Proceed To Checkout</a>
          
          <div style="text-align: center; margin-top: 15px;">
            <a href="#shop" style="font-size: 0.85rem; text-decoration: underline; color: var(--text-gray);">Continue Shopping</a>
          </div>
        </div>
      </div>
    </div>
  `;

  // Bind Qty buttons & Delete buttons
  container.querySelectorAll('.dec-qty-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-idx'));
      handleUpdateQty(idx, state.cart[idx].quantity - 1);
    });
  });

  container.querySelectorAll('.inc-qty-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-idx'));
      handleUpdateQty(idx, state.cart[idx].quantity + 1);
    });
  });

  container.querySelectorAll('.remove-item-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-idx'));
      handleUpdateQty(idx, 0);
      showToast("Item removed from cart.");
    });
  });

  // Bind Coupon Application
  container.querySelector('#cart-coupon-apply-btn').addEventListener('click', () => {
    const input = container.querySelector('#cart-coupon-input').value.toUpperCase().trim();
    const feedback = container.querySelector('#coupon-feedback-msg');
    
    if (state.coupons[input] !== undefined) {
      const rate = state.coupons[input];
      activeDiscount = { code: input, rate: rate };
      
      const discountVal = Math.round(subtotal * rate);
      const newGrandTotal = subtotal - discountVal + shipping;

      container.querySelector('#summary-discount-row').style.display = 'flex';
      container.querySelector('#summary-discount-code-text').innerText = `Discount (${input} - ${rate*100}%)`;
      container.querySelector('#summary-discount-val').innerText = `-₹${discountVal}`;
      container.querySelector('#summary-grand-total').innerText = `₹${newGrandTotal}`;

      feedback.innerText = `Promo Coupon "${input}" Applied successfully!`;
      feedback.style.display = 'block';
      feedback.style.color = '#2E7D32';

      // Save applied coupon in session storage for checkout use
      sessionStorage.setItem('ladycute_coupon', JSON.stringify(activeDiscount));
    } else {
      feedback.innerText = `Invalid coupon code. Try WELCOME20 or LADYCUTE10`;
      feedback.style.display = 'block';
      feedback.style.color = '#C62828';
    }
  });
}

// ----------------------------------------------------
// 5. CHECKOUT PAGE
// ----------------------------------------------------
function renderCheckout(container) {
  if (state.cart.length === 0) {
    window.location.hash = '#cart';
    return;
  }

  // Pre-fill with user state if logged in
  const user = state.user || {};

  // Read applied coupon
  let coupon = null;
  const savedCoupon = sessionStorage.getItem('ladycute_coupon');
  if (savedCoupon) {
    try {
      coupon = JSON.parse(savedCoupon);
    } catch(e){}
  }

  const subtotal = state.cart.reduce((sum, item) => sum + (item.discountPrice * item.quantity), 0);
  const discountVal = coupon ? Math.round(subtotal * coupon.rate) : 0;
  const shipping = subtotal >= 999 ? 0 : 99;
  const total = subtotal - discountVal + shipping;

  container.innerHTML = `
    <div class="container section-padding">
      <div class="checkout-layout">
        <!-- Billing / Shipping details -->
        <div class="form-card">
          <h3 style="margin-bottom: 25px; border-bottom: 1px solid var(--border-color); padding-bottom: 15px;">Shipping Information</h3>
          
          <form id="checkout-shipping-form">
            <div class="form-grid">
              <div class="form-group-full">
                <label class="input-label">Full Name *</label>
                <input type="text" class="form-input" id="bill-name" required value="${user.name || ''}" placeholder="e.g. Shalini Sharma">
              </div>
              <div>
                <label class="input-label">Mobile Number *</label>
                <input type="tel" class="form-input" id="bill-mobile" required value="${user.mobile || ''}" placeholder="10-digit mobile number">
              </div>
              <div>
                <label class="input-label">Email Address *</label>
                <input type="email" class="form-input" id="bill-email" required value="${user.email || ''}" placeholder="e.g. name@domain.com">
              </div>
              <div class="form-group-full">
                <label class="input-label">Flat / House No. / Building / Street Address *</label>
                <input type="text" class="form-input" id="bill-address" required value="${user.address || ''}" placeholder="Street, block, floor number">
              </div>
              <div>
                <label class="input-label">City *</label>
                <input type="text" class="form-input" id="bill-city" required value="${user.city || ''}" placeholder="e.g. Mumbai">
              </div>
              <div>
                <label class="input-label">State *</label>
                <input type="text" class="form-input" id="bill-state" required value="${user.state || ''}" placeholder="e.g. Maharashtra">
              </div>
              <div>
                <label class="input-label">PIN Code *</label>
                <input type="text" class="form-input" id="bill-pincode" required value="${user.pincode || ''}" placeholder="6-digit PIN code">
              </div>
            </div>

            <!-- Payment Options -->
            <h3 style="margin-top: 40px; margin-bottom: 25px; border-bottom: 1px solid var(--border-color); padding-bottom: 15px;">Select Payment Option</h3>
            <div class="payment-options-list">
              <label class="payment-option-label active">
                <input type="radio" name="payment-opt" value="upi" checked>
                <div>
                  <strong>UPI Payment (GPay, PhonePe, Paytm)</strong>
                  <span style="display: block; font-size: 0.8rem; color: var(--text-gray); font-weight: 300;">Instant payment confirmation with automated UPI gateway redirection.</span>
                </div>
              </label>
              <label class="payment-option-label">
                <input type="radio" name="payment-opt" value="card">
                <div>
                  <strong>Credit / Debit Card</strong>
                  <span style="display: block; font-size: 0.8rem; color: var(--text-gray); font-weight: 300;">Visa, MasterCard, RuPay cards accepted.</span>
                </div>
              </label>
              <label class="payment-option-label">
                <input type="radio" name="payment-opt" value="cod">
                <div>
                  <strong>Cash On Delivery (COD)</strong>
                  <span style="display: block; font-size: 0.8rem; color: var(--text-gray); font-weight: 300;">Pay with cash at your doorstep when your shipment arrives.</span>
                </div>
              </label>
            </div>

            <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 35px; padding: 16px;">
              Place Order & Secure Pay (₹${total})
            </button>
          </form>
        </div>

        <!-- Order Summary Detail -->
        <div class="order-summary-card">
          <h3 style="margin-bottom: 20px; border-bottom: 1px solid var(--border-color); padding-bottom: 15px;">Review Order</h3>
          
          <div style="display: flex; flex-direction: column; gap: 15px; margin-bottom: 25px;">
            ${state.cart.map(item => `
              <div style="display: flex; gap: 15px; align-items: center; font-size: 0.85rem;">
                <img src="${item.image}" style="width: 50px; height: 60px; object-fit: cover; border-radius: 4px; background-color: var(--secondary-beige);">
                <div style="flex: 1;">
                  <strong style="display: block; font-size: 0.9rem;">${item.name}</strong>
                  <span style="color: var(--text-gray);">Size: ${item.selectedSize} | Qty: ${item.quantity}</span>
                </div>
                <strong>₹${item.discountPrice * item.quantity}</strong>
              </div>
            `).join('')}
          </div>

          <div class="summary-row">
            <span>Price Subtotal</span>
            <span>₹${subtotal}</span>
          </div>

          ${discountVal > 0 ? `
            <div class="summary-row" style="color: #2E7D32; font-weight: 500;">
              <span>Discount Coupon (${coupon.code})</span>
              <span>-₹${discountVal}</span>
            </div>
          ` : ''}

          <div class="summary-row">
            <span>Shipping Charges</span>
            <span>${shipping === 0 ? '<strong style="color: #2E7D32;">FREE</strong>' : `₹${shipping}`}</span>
          </div>

          <div class="summary-row total">
            <span>Amount Payable</span>
            <span>₹${total}</span>
          </div>
        </div>
      </div>
    </div>
  `;

  // Bind payment select visual changes
  container.querySelectorAll('input[name="payment-opt"]').forEach(rad => {
    rad.addEventListener('change', () => {
      container.querySelectorAll('.payment-option-label').forEach(lbl => lbl.classList.remove('active'));
      rad.closest('.payment-option-label').classList.add('active');
    });
  });

  // Handle Checkout submission
  container.querySelector('#checkout-shipping-form').addEventListener('submit', (e) => {
    e.preventDefault();

    const name = container.querySelector('#bill-name').value;
    const mobile = container.querySelector('#bill-mobile').value;
    const email = container.querySelector('#bill-email').value;
    const address = container.querySelector('#bill-address').value;
    const city = container.querySelector('#bill-city').value;
    const stateVal = container.querySelector('#bill-state').value;
    const pincode = container.querySelector('#bill-pincode').value;
    const payment = container.querySelector('input[name="payment-opt"]:checked').value;

    // Create Order Object
    const newOrderId = Math.floor(100000 + Math.random() * 900000).toString();
    const newOrder = {
      id: newOrderId,
      date: new Date().toISOString(),
      items: [...state.cart],
      subtotal,
      discount: discountVal,
      shipping,
      total,
      paymentMethod: payment,
      status: 'pending',
      trackingCode: '',
      customer: { name, mobile, email, address, city, state: stateVal, pincode }
    };

    // Push to order history
    state.orders.unshift(newOrder);

    // Save billing address details in user state for easy log
    if (!state.user) {
      state.user = { name, mobile, email, address, city, state: stateVal, pincode, isAdmin: false };
    } else {
      state.user.name = name;
      state.user.mobile = mobile;
      state.user.email = email;
      state.user.address = address;
      state.user.city = city;
      state.user.state = stateVal;
      state.user.pincode = pincode;
    }

    // Deduct inventory stock
    state.cart.forEach(cartItem => {
      const p = state.products.find(prod => prod.id === cartItem.id);
      if (p) {
        p.stock = Math.max(0, p.stock - cartItem.quantity);
      }
    });

    // Reset shopping cart and applied coupon
    state.cart = [];
    sessionStorage.removeItem('ladycute_coupon');

    saveState();
    updateBadges();

    // Trigger success layout redirection
    renderCheckoutSuccess(container, newOrder);
  });
}

function renderCheckoutSuccess(container, order) {
  container.innerHTML = `
    <div class="container section-padding" style="text-align: center; max-width: 600px;">
      <i class="fas fa-check-circle" style="font-size: 5rem; color: #2E7D32; margin-bottom: 25px; display: block;"></i>
      <h2>Order Placed Successfully!</h2>
      <p style="color: var(--text-gray); margin-top: 15px;">Your order has been recorded in the database. Thank you for shopping with Ladycute.</p>
      
      <div class="admin-card" style="margin-top: 30px; text-align: left; background: var(--bg-white);">
        <h4 style="border-bottom: 1px solid var(--border-color); padding-bottom: 10px; margin-bottom: 15px;">Order Details</h4>
        <div style="font-size: 0.85rem; display: flex; flex-direction: column; gap: 8px;">
          <div>Order Reference: <strong>#${order.id}</strong></div>
          <div>Estimated Delivery: <strong>3-5 Business Days</strong></div>
          <div>Delivery Location: <span style="color: var(--text-gray);">${order.customer.address}, ${order.customer.city} - ${order.customer.pincode}</span></div>
          <div>Total Payment: <strong>₹${order.total}</strong> via <span style="text-transform: uppercase;">${order.paymentMethod}</span></div>
        </div>
      </div>

      <div style="margin-top: 35px; display: flex; gap: 15px; justify-content: center;">
        <a href="#account" class="btn btn-outline">View Order History</a>
        <a href="#shop" class="btn btn-primary">Continue Browsing</a>
      </div>
    </div>
  `;
}

// ----------------------------------------------------
// 6. USER ACCOUNT PROFILE PAGE
// ----------------------------------------------------
function renderAccount(container, params) {
  let activeTab = params.tab || 'profile';

  // Toggle user state: Simulate admin status, custom registrations, or logout
  const handleUserToggle = () => {
    if (!state.user) {
      // Simulate registering customer session
      state.user = {
        name: "Roshni Malhotra",
        email: "roshni.malhotra@gmail.com",
        mobile: "+91 98765 43210",
        address: "24, Rose Gold Enclave, Linking Road",
        city: "Mumbai",
        state: "Maharashtra",
        pincode: "400050",
        isAdmin: false
      };
      saveState();
      showToast("Logged in successfully as Customer.");
      renderHeaderAndFooter(); // Update navbar setting (Admin links)
      renderAccount(container, { tab: 'profile' });
    } else if (state.user && !state.user.isAdmin) {
      // Elevate to Admin session simulation
      state.user.isAdmin = true;
      saveState();
      showToast("Access Level upgraded to Administrator!");
      renderHeaderAndFooter(); // Update navbar setting (Show Admin)
      renderAccount(container, { tab: 'profile' });
    } else {
      // Logout
      state.user = null;
      saveState();
      showToast("Logged out successfully.");
      renderHeaderAndFooter();
      renderAccount(container, { tab: 'login' });
    }
  };

  if (!state.user && activeTab !== 'login') {
    activeTab = 'login';
  }

  if (activeTab === 'login') {
    container.innerHTML = `
      <div class="container section-padding" style="max-width: 480px;">
        <div class="form-card">
          <h2 style="text-align: center; margin-bottom: 8px;">Customer Portal</h2>
          <p style="text-align: center; color: var(--text-gray); font-size: 0.85rem; margin-bottom: 30px;">Access your orders, saved addresses, and active wishlist.</p>
          
          <form id="simulate-login-form">
            <div style="margin-bottom: 20px;">
              <label class="input-label">Email Address</label>
              <input type="email" class="form-input" required placeholder="e.g. custom@domain.com" id="login-email-input">
            </div>
            <div style="margin-bottom: 25px;">
              <label class="input-label">Password</label>
              <input type="password" class="form-input" required placeholder="••••••••" id="login-pass-input">
            </div>
            <button type="submit" class="btn btn-primary" style="width: 100%; padding: 14px;">Sign In</button>
          </form>

          <div style="text-align: center; margin-top: 25px; border-top: 1px solid var(--border-color); padding-top: 20px;">
            <p style="font-size: 0.85rem; color: var(--text-gray); margin-bottom: 15px;">Want to test checkout quickly without typing credentials?</p>
            <button class="btn btn-outline" id="quick-sign-in-btn" style="width: 100%; padding: 10px;">Simulate Customer Login</button>
          </div>
        </div>
      </div>
    `;

    // Bind Quick Login
    container.querySelector('#quick-sign-in-btn').addEventListener('click', handleUserToggle);
    container.querySelector('#simulate-login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = container.querySelector('#login-email-input').value;
      
      // Simulate normal login
      state.user = {
        name: "Shalini Sharma",
        email: email,
        mobile: "+91 99999 88888",
        address: "74, Bandra West, Perry Cross Road",
        city: "Mumbai",
        state: "Maharashtra",
        pincode: "400050",
        isAdmin: email.includes('admin')
      };
      
      saveState();
      showToast(`Welcome back, ${state.user.name}!`);
      renderHeaderAndFooter();
      renderAccount(container, { tab: 'profile' });
    });
    return;
  }

  // Account Shell (Sidebar + Main Pane)
  container.innerHTML = `
    <div class="container section-padding">
      <div class="account-layout">
        <!-- Sidebar Menu -->
        <aside class="account-sidebar">
          <div style="text-align: center; margin-bottom: 25px; border-bottom: 1px solid var(--border-color); padding-bottom: 20px;">
            <div style="width: 60px; height: 60px; border-radius: 50%; background: var(--primary-blush-pink); color: var(--primary-rose-gold); display: flex; justify-content: center; align-items: center; margin: 0 auto 10px auto; font-size: 1.5rem; font-weight: 600;">
              ${state.user.name.charAt(0)}
            </div>
            <h4>${state.user.name}</h4>
            <span style="font-size: 0.75rem; color: var(--text-gray); text-transform: uppercase;">
              ${state.user.isAdmin ? 'Store Owner' : 'Registered Buyer'}
            </span>
          </div>

          <nav class="account-menu">
            <button class="account-menu-btn ${activeTab === 'profile' ? 'active' : ''}" data-tab="profile">
              <i class="fas fa-user-circle"></i> Profile Details
            </button>
            <button class="account-menu-btn ${activeTab === 'orders' ? 'active' : ''}" data-tab="orders">
              <i class="fas fa-shopping-bag"></i> Order History (${state.orders.filter(o => o.customer.email === state.user.email).length})
            </button>
            <button class="account-menu-btn ${activeTab === 'wishlist' ? 'active' : ''}" data-tab="wishlist">
              <i class="fas fa-heart"></i> My Wishlist (${state.wishlist.length})
            </button>
            <button class="account-menu-btn" id="account-logout-btn" style="color: #E03E3E;">
              <i class="fas fa-sign-out-alt"></i> Logout Session
            </button>
            
            ${!state.user.isAdmin ? `
              <div style="border-top: 1px solid var(--border-color); margin-top: 15px; padding-top: 15px; text-align: center;">
                <button class="btn btn-outline" id="elevate-admin-btn" style="font-size: 0.75rem; padding: 6px 12px; width: 100%;">
                  👑 Unlock Admin Dashboard
                </button>
              </div>
            ` : `
              <div style="border-top: 1px solid var(--border-color); margin-top: 15px; padding-top: 15px; text-align: center;">
                <a href="#admin" class="btn btn-primary" style="font-size: 0.75rem; padding: 6px 12px; width: 100%;">
                  Go To Admin Panel
                </a>
              </div>
            `}
          </nav>
        </aside>

        <!-- View Content Pane -->
        <main class="account-view-pane" id="account-tab-pane">
          <!-- Dynamic Content based on tab -->
        </main>
      </div>
    </div>
  `;

  // Bind Sidebar Buttons
  container.querySelectorAll('.account-menu-btn[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.account-menu-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeTab = btn.getAttribute('data-tab');
      renderAccountSubTab(activeTab);
    });
  });

  // Bind Logout & Elevate
  container.querySelector('#account-logout-btn').addEventListener('click', handleUserToggle);
  const elevateBtn = container.querySelector('#elevate-admin-btn');
  if (elevateBtn) elevateBtn.addEventListener('click', handleUserToggle);

  // Render initial tab content
  renderAccountSubTab(activeTab);

  function renderAccountSubTab(tab) {
    const pane = container.querySelector('#account-tab-pane');
    
    if (tab === 'profile') {
      pane.innerHTML = `
        <div class="fade-in-el">
          <h3 style="border-bottom: 1px solid var(--border-color); padding-bottom: 12px; margin-bottom: 25px;">Profile Specifications</h3>
          
          <form id="profile-update-details-form">
            <div class="form-grid">
              <div>
                <label class="input-label">Full Customer Name</label>
                <input type="text" class="form-input" id="prof-name" value="${state.user.name}">
              </div>
              <div>
                <label class="input-label">Mobile Phone</label>
                <input type="tel" class="form-input" id="prof-mobile" value="${state.user.mobile}">
              </div>
              <div class="form-group-full">
                <label class="input-label">Delivery Address</label>
                <input type="text" class="form-input" id="prof-address" value="${state.user.address}">
              </div>
              <div>
                <label class="input-label">City</label>
                <input type="text" class="form-input" id="prof-city" value="${state.user.city}">
              </div>
              <div>
                <label class="input-label">State</label>
                <input type="text" class="form-input" id="prof-state" value="${state.user.state}">
              </div>
              <div>
                <label class="input-label">PIN Code</label>
                <input type="text" class="form-input" id="prof-pincode" value="${state.user.pincode}">
              </div>
            </div>
            <button type="submit" class="btn btn-primary" style="margin-top: 30px; padding: 10px 25px;">Update Account</button>
          </form>
        </div>
      `;

      // Profile details submission
      pane.querySelector('#profile-update-details-form').addEventListener('submit', (e) => {
        e.preventDefault();
        state.user.name = pane.querySelector('#prof-name').value;
        state.user.mobile = pane.querySelector('#prof-mobile').value;
        state.user.address = pane.querySelector('#prof-address').value;
        state.user.city = pane.querySelector('#prof-city').value;
        state.user.state = pane.querySelector('#prof-state').value;
        state.user.pincode = pane.querySelector('#prof-pincode').value;
        
        saveState();
        showToast("Profile information updated successfully!");
        renderAccount(container, { tab: 'profile' }); // Reload shell
      });
    } 
    
    else if (tab === 'orders') {
      const userOrders = state.orders.filter(o => o.customer.email === state.user.email);

      pane.innerHTML = `
        <div class="fade-in-el">
          <h3 style="border-bottom: 1px solid var(--border-color); padding-bottom: 12px; margin-bottom: 25px;">Your Order History</h3>
          
          <div class="orders-list">
            ${userOrders.length === 0 ? `
              <div style="text-align: center; padding: 30px; color: var(--text-light);">
                <i class="fas fa-box-open" style="font-size: 2.5rem; margin-bottom: 10px;"></i>
                <p>No orders registered for this account email address.</p>
              </div>
            ` : ''}
            
            ${userOrders.map(order => `
              <div class="order-row">
                <div class="order-header-row">
                  <div>Order Placed:<br><strong>${new Date(order.date).toLocaleDateString()}</strong></div>
                  <div>Reference:<br><strong>#${order.id}</strong></div>
                  <div>Grand Total:<br><strong>₹${order.total}</strong></div>
                  <div>Status:<br>
                    <span class="order-status-badge status-${order.status}">
                      ${order.status.toUpperCase()}
                    </span>
                  </div>
                </div>
                <div class="order-body-row">
                  <!-- Tracking details if shipped -->
                  ${order.trackingCode ? `
                    <div style="background: rgba(37, 150, 190, 0.1); padding: 12px 18px; border-radius: 4px; font-size: 0.8rem; margin-bottom: 20px; border-left: 3px solid #2196F3;">
                      <i class="fas fa-shipping-fast"></i> Shipment tracking ID: <strong>${order.trackingCode}</strong>. Use any major tracking hub to track AWB status.
                    </div>
                  ` : ''}
                  
                  <div style="display: flex; flex-direction: column; gap: 15px;">
                    ${order.items.map(item => `
                      <div style="display: flex; gap: 15px; align-items: center; font-size: 0.85rem;">
                        <img src="${item.image}" style="width: 45px; height: 55px; object-fit: cover; border-radius: 4px; background-color: var(--secondary-beige);">
                        <div style="flex: 1;">
                          <strong>${item.name}</strong>
                          <span style="display: block; color: var(--text-gray);">Size: ${item.selectedSize} | Color: ${item.selectedColor} | Qty: ${item.quantity}</span>
                        </div>
                        <strong>₹${item.discountPrice * item.quantity}</strong>
                      </div>
                    `).join('')}
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } 
    
    else if (tab === 'wishlist') {
      const wishProducts = state.products.filter(p => state.wishlist.includes(p.id));

      pane.innerHTML = `
        <div class="fade-in-el">
          <h3 style="border-bottom: 1px solid var(--border-color); padding-bottom: 12px; margin-bottom: 25px;">My Personal Wishlist</h3>
          
          <div class="products-grid" id="wishlist-products-grid">
            ${wishProducts.length === 0 ? `
              <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-light);">
                <i class="far fa-heart" style="font-size: 2.5rem; margin-bottom: 10px;"></i>
                <p>No products saved in your wishlist yet.</p>
              </div>
            ` : ''}
            
            ${wishProducts.map(p => {
              return `
                <div class="product-card">
                  <div class="product-card-img-wrapper" onclick="window.location.hash='#product/${p.id}'">
                    <img src="${p.images[0]}" alt="${p.name}" class="product-card-img" loading="lazy">
                  </div>
                  <button class="wishlist-btn active" data-id="${p.id}">
                    <i class="fas fa-heart"></i>
                  </button>
                  <div class="product-card-info">
                    <span class="product-card-category">${p.category}</span>
                    <a href="#product/${p.id}" class="product-card-title">${p.name}</a>
                    <div class="product-card-price-row">
                      <span class="discount-price">₹${p.discountPrice}</span>
                      <span class="original-price">₹${p.price}</span>
                    </div>
                  </div>
                  <button class="mobile-quick-buy quick-buy-action" data-id="${p.id}">
                    <i class="fas fa-shopping-bag"></i> Quick Add
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;

      // Re-bind actions on card events
      bindProductCardEvents(pane);
    }
  }
}

// ----------------------------------------------------
// 7. PWA SERVICE WORKER REGISTRATION
// ----------------------------------------------------
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js')
        .then(reg => console.log('Ladycute Service Worker registered successfully', reg.scope))
        .catch(err => console.log('Service Worker registration failed: ', err));
    });
  }
}
