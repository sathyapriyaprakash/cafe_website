// Mock Data for Menu (In case backend is not running)
const mockMenu = [
  // Drinks
  { _id: '1', name: 'Filter Coffee', category: 'Drinks', price: 40, description: 'Authentic South Indian filter coffee.', image: 'https://images.unsplash.com/photo-1551829026-66f8acab61ca?auto=format&fit=crop&w=600&q=80', isTodaySpecial: true },
  { _id: '2', name: 'Masala Chai', category: 'Drinks', price: 30, description: 'Spiced Indian tea brewed with milk.', image: 'https://images.unsplash.com/photo-1576092762791-dd9e2220abd0?auto=format&fit=crop&w=600&q=80', isTodaySpecial: false },
  { _id: '3', name: 'Rose Milk', category: 'Drinks', price: 60, description: 'Refreshing cold milk flavored with rose syrup.', image: 'https://images.unsplash.com/photo-1550461716-ba3b2a5eb23b?auto=format&fit=crop&w=600&q=80', isTodaySpecial: false },
  
  // Starters
  { _id: '4', name: 'Paneer Tikka', category: 'Starters', price: 180, description: 'Marinated cottage cheese cooked in tandoor.', image: 'https://images.unsplash.com/photo-1599487405615-5f50a4175ac2?auto=format&fit=crop&w=600&q=80', isTodaySpecial: true },
  { _id: '5', name: 'Gobi Manchurian', category: 'Starters', price: 150, description: 'Indo-Chinese style crispy cauliflower.', image: 'https://images.unsplash.com/photo-1626779816223-9520cb2ce7fe?auto=format&fit=crop&w=600&q=80', isTodaySpecial: false },
  { _id: '6', name: 'Peri Peri Fries', category: 'Starters', price: 120, description: 'Crispy fries tossed in spicy peri peri mix.', image: 'https://images.unsplash.com/photo-1573080496219-bb080e7552aa?auto=format&fit=crop&w=600&q=80', isTodaySpecial: false },
  
  // Snacks
  { _id: '7', name: 'Samosa', category: 'Snacks', price: 20, description: 'Crispy pastry filled with spiced potatoes.', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80', isTodaySpecial: false },
  { _id: '8', name: 'Veg Puff', category: 'Snacks', price: 25, description: 'Flaky pastry filled with mixed vegetables.', image: 'https://images.unsplash.com/photo-1603569283847-aa295f0d016a?auto=format&fit=crop&w=600&q=80', isTodaySpecial: true },
  
  // Desserts
  { _id: '9', name: 'Gulab Jamun', category: 'Desserts', price: 60, description: 'Soft milk solids floating in sweet syrup.', image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80', isTodaySpecial: false },
  { _id: '10', name: 'Chocolate Brownie', category: 'Desserts', price: 120, description: 'Warm fudgy brownie.', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80', isTodaySpecial: true }
];

const mockReviews = [
  { customerName: 'Arun Kumar', rating: 5, reviewMessage: 'Best filter coffee in town! The ambience is so cozy.', avatar: 'https://ui-avatars.com/api/?name=Arun+Kumar&background=8c4a23&color=fff' },
  { customerName: 'Priya S', rating: 4, reviewMessage: 'Loved the peri peri fries and vibrant atmosphere.', avatar: 'https://ui-avatars.com/api/?name=Priya+S&background=d97736&color=fff' },
  { customerName: 'Rahul D', rating: 5, reviewMessage: 'The gulab jamun is a must try. Excellent service.', avatar: 'https://ui-avatars.com/api/?name=Rahul+D&background=2c1e16&color=fff' }
];

// Global State
let cart = JSON.parse(localStorage.getItem('saanCart')) || [];
const API_URL = 'http://localhost:5000/api';

// Utility Functions
const saveCart = () => localStorage.setItem('saanCart', JSON.stringify(cart));
const updateCartBadge = () => {
  const count = cart.reduce((acc, item) => acc + item.qty, 0);
  document.querySelectorAll('.cart-count').forEach(el => el.innerText = count);
};
const showToast = (message) => {
  const toast = document.getElementById("toast");
  if(toast) {
    toast.innerText = message;
    toast.className = "toast show";
    setTimeout(() => { toast.className = toast.className.replace("show", ""); }, 3000);
  }
};

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
  
  // Initialize UI features
  initNavbar();
  updateCartBadge();
  setupAuthModals();
  setupReviewModal();
  
  // Page specific initializations
  const path = window.location.pathname;
  if (path.includes('index.html') || path === '/' || path.endsWith('/')) {
    loadSpecialDishes();
    loadReviews();
  } else if (path.includes('menu')) {
    loadMenu();
    setupMenuFilters();
  } else if (path.includes('cart')) {
    renderCart();
  } else if (path.includes('order.html')) {
    setupCheckout();
  }
});

// --- Navbar & Scroll ---
const initNavbar = () => {
  const navbar = document.querySelector('.navbar');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }
};

// --- Auth Modals ---
const setupAuthModals = () => {
  const loginBtn = document.getElementById('loginBtn');
  const authModal = document.getElementById('authModal');
  const loginFormContainer = document.getElementById('loginFormContainer');
  const signupFormContainer = document.getElementById('signupFormContainer');
  const btnClose = authModal ? authModal.querySelector('.close-modal') : null;

  if (loginBtn && authModal) {
    // Check if logged in
    const token = localStorage.getItem('saanToken');
    const user = JSON.parse(localStorage.getItem('saanUser'));
    if(token && user) {
      loginBtn.innerText = `Hi, ${user.name.split(' ')[0]}`;
      loginBtn.addEventListener('click', () => {
        localStorage.removeItem('saanToken');
        localStorage.removeItem('saanUser');
        window.location.reload();
      });
    } else {
      loginBtn.addEventListener('click', () => authModal.classList.add('show'));
    }

    if(btnClose) btnClose.addEventListener('click', () => authModal.classList.remove('show'));

    document.getElementById('showSignup')?.addEventListener('click', (e) => {
      e.preventDefault();
      loginFormContainer.style.display = 'none';
      signupFormContainer.style.display = 'block';
    });

    document.getElementById('showLogin')?.addEventListener('click', (e) => {
      e.preventDefault();
      signupFormContainer.style.display = 'none';
      loginFormContainer.style.display = 'block';
    });

    window.addEventListener('click', (e) => {
      if (e.target === authModal) authModal.classList.remove('show');
    });

    // Real Login Submit
    document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value;
      const password = document.getElementById('loginPassword').value;
      try {
        const res = await fetch(`${API_URL}/auth/login`, {
          method: 'POST', headers:{'Content-Type':'application/json'},
          body: JSON.stringify({email, password})
        });
        const data = await res.json();
        if(res.ok) {
          localStorage.setItem('saanToken', data.token);
          localStorage.setItem('saanUser', JSON.stringify(data));
          authModal.classList.remove('show');
          window.location.reload();
        } else {
          showToast(data.message || 'Login failed');
        }
      } catch(err) {
        showToast('Network error');
      }
    });

    // Real Signup Submit
    document.getElementById('signupForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('signupName').value;
      const email = document.getElementById('signupEmail').value;
      const phone = document.getElementById('signupPhone').value;
      const password = document.getElementById('signupPassword').value;
      const confirmPassword = document.getElementById('signupConfirmPassword').value;
      
      if(password !== confirmPassword) {
        showToast('Passwords do not match');
        return;
      }

      try {
        const res = await fetch(`${API_URL}/auth/signup`, {
          method: 'POST', headers:{'Content-Type':'application/json'},
          body: JSON.stringify({name, email, phone, password})
        });
        const data = await res.json();
        if(res.ok) {
          localStorage.setItem('saanToken', data.token);
          localStorage.setItem('saanUser', JSON.stringify(data));
          authModal.classList.remove('show');
          window.location.reload();
        } else {
          showToast(data.message || 'Signup failed');
        }
      } catch(err) {
        showToast('Network error');
      }
    });
  }
};

// --- Review Modal ---
const setupReviewModal = () => {
  const btn = document.getElementById('writeReviewBtn');
  const modal = document.getElementById('reviewModal');
  const btnClose = document.querySelector('.review-close');
  
  if (btn && modal) {
    btn.addEventListener('click', () => modal.classList.add('show'));
    if(btnClose) btnClose.addEventListener('click', () => modal.classList.remove('show'));
    
    window.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('show');
    });

    const reviewForm = document.getElementById('reviewForm');
    reviewForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const successMsg = document.getElementById('reviewSuccessMsg');
      
      // Simulate submission success
      reviewForm.style.display = 'none';
      successMsg.style.display = 'block';
      
      setTimeout(() => {
        modal.classList.remove('show');
        reviewForm.reset();
        reviewForm.style.display = 'block';
        successMsg.style.display = 'none';
      }, 2000);
    });
  }
};

// --- Render Food Cards Function ---
const createFoodCard = (item) => {
  return `
    <div class="food-card float-anim" style="animation-duration: ${Math.random() * 2 + 3}s">
      ${item.isTodaySpecial ? '<span class="food-badge">Today\'s Special</span>' : ''}
      <div class="food-favorite"><i class="fa-solid fa-heart"></i></div>
      <div class="food-img-container">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="food-info">
        <div class="food-header">
          <h3 class="food-title">${item.name}</h3>
          <span class="food-price">₹${item.price}</span>
        </div>
        <p class="food-desc">${item.description}</p>
        <button class="add-to-cart-btn" onclick="addToCart('${item._id}', '${item.name}', ${item.price}, '${item.image}')">
          <i class="fa-solid fa-plus"></i> Add to Cart
        </button>
      </div>
    </div>
  `;
};

// --- Home Page ---
const loadSpecialDishes = async () => {
  const container = document.getElementById('special-dishes');
  if(!container) return;

  try {
    const res = await fetch(`${API_URL}/menu`);
    if (!res.ok) throw new Error('API unstable');
    const data = await res.json();
    const items = data.filter(item => item.isTodaySpecial).slice(0, 4);
    if(items.length > 0) {
      container.innerHTML = items.map(createFoodCard).join('');
      attachFavoriteListeners();
    } else {
      throw new Error('No items');
    }
  } catch (error) {
    console.warn('Specials fetch failed, using mock fallback');
    const items = mockMenu.filter(item => item.isTodaySpecial).slice(0, 4);
    container.innerHTML = items.map(createFoodCard).join('');
    attachFavoriteListeners();
  }
};

const loadReviews = () => {
  const container = document.getElementById('reviewsList');
  if(!container) return;
  
  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => `<i class="fa-${i < rating ? 'solid' : 'regular'} fa-star"></i>`).join('');
  };

  container.innerHTML = mockReviews.map(review => `
    <div class="review-card float-anim" style="animation-duration: ${Math.random() * 2 + 3}s">
      <img src="${review.avatar}" alt="${review.customerName}" class="review-avatar">
      <div class="review-stars">${renderStars(review.rating)}</div>
      <p class="review-text">"${review.reviewMessage}"</p>
      <h4 class="review-author">- ${review.customerName}</h4>
    </div>
  `).join('');
};

// --- Menu Page ---
let allMenuItems = [];
const loadMenu = async () => {
  const grid = document.getElementById('menuGrid');
  if(!grid) return;
  
  try {
    const res = await fetch(`${API_URL}/menu`);
    if (!res.ok) throw new Error('API unstable');
    const data = await res.json();
    allMenuItems = data;
    renderMenuItems(allMenuItems);
    attachFavoriteListeners();
  } catch(error) {
    console.warn('API Fetch failed, using mock data fallback', error);
    allMenuItems = mockMenu;
    renderMenuItems(allMenuItems);
    attachFavoriteListeners();
    showToast('Offline Mode: Using demo data');
  }
};

const renderMenuItems = (items) => {
  const grid = document.getElementById('menuGrid');
  if(!grid) return;
  if(items.length === 0) {
    grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center;">No items found.</div>';
    return;
  }
  grid.innerHTML = items.map(createFoodCard).join('');
};

const setupMenuFilters = () => {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('searchInput');
  
  if(filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const category = btn.getAttribute('data-filter');
        const filtered = category === 'all' ? allMenuItems : allMenuItems.filter(item => item.category === category);
        renderMenuItems(filtered);
      });
    });
  }

  if(searchInput) {
    searchInput.addEventListener('input', (e) => {
      const term = e.target.value.toLowerCase();
      const filtered = allMenuItems.filter(item => item.name.toLowerCase().includes(term) || item.description.toLowerCase().includes(term));
      renderMenuItems(filtered);
      
      // Reset category filter UI
      filterBtns.forEach(b => b.classList.remove('active'));
      document.querySelector('[data-filter="all"]').classList.add('active');
    });
  }
};

const attachFavoriteListeners = () => {
  document.querySelectorAll('.food-favorite').forEach(btn => {
    btn.addEventListener('click', function() {
      this.classList.toggle('active');
    });
  });
};

// --- Cart Functionality ---
window.addToCart = async (id, name, price, image) => {
  const existingItem = cart.find(item => item.id === id);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ id, name, price, image, qty: 1 });
  }
  saveCart();
  updateCartBadge();
  showToast(`${name} added to cart`);

  // Sync with backend API
  try {
    const user = JSON.parse(localStorage.getItem('saanUser'));
    const sessionID = localStorage.getItem('saanSession') || 'guest-' + Date.now();
    if(!localStorage.getItem('saanSession')) localStorage.setItem('saanSession', sessionID);
    
    await fetch(`${API_URL}/cart`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user: user ? user._id : null,
        sessionID: user ? null : sessionID,
        menuItem: id,
        name,
        price,
        qty: 1,
        image
      })
    });
  } catch(e) { console.error('Cart sync failed', e); }
};

const renderCart = () => {
  const container = document.getElementById('cartItemsContainer');
  const checkoutBtn = document.getElementById('checkoutBtn');
  if(!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart-message">
        <i class="fa-solid fa-basket-shopping" style="font-size: 3rem; color: #ccc; margin-bottom: 1rem;"></i>
        <h3>Your cart is empty</h3>
        <p>Explore our menu and add some delicious items!</p>
        <a href="menu.html" class="btn btn-primary mt-3">Explore Menu</a>
      </div>
    `;
    if(checkoutBtn) {
      checkoutBtn.style.pointerEvents = 'none';
      checkoutBtn.style.opacity = '0.5';
    }
  } else {
    container.innerHTML = cart.map((item, index) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-details">
          <h4 class="cart-item-title">${item.name}</h4>
          <p class="cart-item-price">₹${item.price}</p>
        </div>
        <div class="cart-item-actions">
          <div class="qty-controls">
            <button class="qty-btn" onclick="updateQty(${index}, -1)"><i class="fa-solid fa-minus"></i></button>
            <input type="text" class="qty-input" value="${item.qty}" readonly>
            <button class="qty-btn" onclick="updateQty(${index}, 1)"><i class="fa-solid fa-plus"></i></button>
          </div>
          <button class="remove-btn" onclick="removeFromCart(${index})"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>
    `).join('');
    
    if(checkoutBtn) {
      checkoutBtn.style.pointerEvents = 'auto';
      checkoutBtn.style.opacity = '1';
    }
  }
  updateCartSummary();
};

window.updateQty = (index, change) => {
  if(cart[index].qty + change > 0) {
    cart[index].qty += change;
  } else if (cart[index].qty + change === 0) {
    cart.splice(index, 1);
  }
  saveCart();
  renderCart();
  updateCartBadge();
};

window.removeFromCart = (index) => {
  cart.splice(index, 1);
  saveCart();
  renderCart();
  updateCartBadge();
};

const updateCartSummary = () => {
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const taxes = subtotal * 0.05; // 5% GST
  const total = subtotal + taxes;

  const stEl = document.getElementById('cartSubtotal');
  const txEl = document.getElementById('cartTaxes');
  const ttEl = document.getElementById('cartTotal');

  if(stEl) stEl.innerText = `₹${subtotal.toFixed(2)}`;
  if(txEl) txEl.innerText = `₹${taxes.toFixed(2)}`;
  if(ttEl) ttEl.innerText = `₹${total.toFixed(2)}`;
};

// --- Checkout / Order Page ---
window.toggleUPIDetails = (show) => {
  const section = document.getElementById('upiDetailsSection');
  if(section) section.style.display = show ? 'block' : 'none';
};

const setupCheckout = () => {
  const checkoutList = document.getElementById('checkoutItemsList');
  if(!checkoutList || cart.length === 0) {
    // Redirect back to cart if empty
    if(checkoutList) window.location.href = 'cart.html';
    return;
  }

  // Handle UPI ID typing to show PIN
  const upiIdInput = document.getElementById('upiId');
  const upiPinGroup = document.getElementById('upiPinGroup');
  upiIdInput?.addEventListener('input', (e) => {
    if(e.target.value.includes('@')) {
      upiPinGroup.style.display = 'block';
    } else {
      upiPinGroup.style.display = 'none';
    }
  });

  // Populate mini order summary
  checkoutList.innerHTML = cart.map(item => `
    <div class="checkout-item-mini">
      <span>${item.qty}x ${item.name}</span>
      <span>₹${(item.price * item.qty).toFixed(2)}</span>
    </div>
  `).join('');

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const total = subtotal + (subtotal * 0.05);
  const checkoutTotalEl = document.getElementById('checkoutTotal');
  if(checkoutTotalEl) checkoutTotalEl.innerText = `₹${total.toFixed(2)}`;

  // Handle Order Submit
  const orderForm = document.getElementById('orderForm');
  const modal = document.getElementById('successModal');
  
  orderForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Read customer details from form
    const customerDetails = {
      name: document.getElementById('orderName').value,
      phone: document.getElementById('orderPhone').value,
      address: document.getElementById('orderAddress').value,
      pincode: document.getElementById('orderPincode').value
    };

    // Read payment method
    const paymentMethodEl = document.querySelector('input[name="paymentMethod"]:checked');
    const paymentMethod = paymentMethodEl ? paymentMethodEl.value : 'Cash on Delivery';

    let paymentDetails = null;
    if(paymentMethod === 'UPI Payment') {
      const upiApp = document.querySelector('input[name="upiApp"]:checked').value;
      const upiId = document.getElementById('upiId').value;
      const upiPin = document.getElementById('upiPin').value;

      if(!upiId.includes('@')) {
        showToast('Please enter a valid UPI ID');
        return;
      }
      if(upiPin.length < 4) {
        showToast('Please enter your UPI PIN');
        return;
      }
      
      paymentDetails = { upiApp, upiId };
      
      // Simulate payment processing delay
      const btn = document.getElementById('confirmOrderBtn');
      btn.innerText = 'Processing Payment...';
      btn.disabled = true;
      await new Promise(resolve => setTimeout(resolve, 2000));
    }

    // Calculate prices
    const itemsPrice = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const totalPrice = itemsPrice + (itemsPrice * 0.05);

    // Map cart items to backend format
    const orderItems = cart.map(item => ({
      name: item.name,
      qty: item.qty,
      price: item.price,
      product: /^[a-fA-F0-9]{24}$/.test(item.id) ? item.id : '64f0b2c3d4e5f6a7b8c9d001'
    }));

    try {
      const response = await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          customerDetails,
          orderItems,
          paymentMethod,
          paymentDetails,
          itemsPrice,
          totalPrice
        })
      });

      const data = await response.json();

      if (response.ok) {
        document.getElementById('successOrderId').innerText = '#' + data._id.substring(0,8).toUpperCase();
        localStorage.setItem('lastOrderId', data._id);
        cart = [];
        saveCart();
        updateCartBadge();
        modal.classList.add('show');
      } else {
        alert(data.message || 'Failed to place order.');
      }
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Network error. Please try again.');
    } finally {
      const btn = document.getElementById('confirmOrderBtn');
      if(btn) {
        btn.innerText = 'Confirm Order';
        btn.disabled = false;
      }
    }
  });
};
