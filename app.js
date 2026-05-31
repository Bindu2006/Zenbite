/* ==========================================================================
   ZENBITE APPLICATION LOGIC SYSTEM (SPA CONTROLLER)
   ========================================================================== */

// 1. Core Organic Gastronomy Database
const PRODUCT_DATABASE = [
  {
    id: "snack_1",
    category: "healthy-snacks",
    title: "Gourmet Baked Ragi Crisps & Clean Hummus",
    price: 180,
    time: "12 mins",
    cookedTime: "3 mins ago",
    farm: "Sourced from Organic Millets Co-op, Rajasthan",
    image: "assets/snacks.png",
    description: "Traditional roasted Ragi (finger millet) crisps, stone-ground with rock salt, served with cold-pressed olive oil organic chickpea hummus. Crisp, nutritious, and rich in calcium.",
    protein: 8, // grams
    carbs: 24, // grams
    fats: 7, // grams
    calories: 190,
    ingredients: "Organic Finger Millet, Cold-Pressed Olive Oil, Chickpeas, Tahini, Garlic, Rock Salt, Cumin.",
    dieticianApproved: true,
    organicCertified: true,
    isCookingLive: true
  },
  {
    id: "millet_1",
    category: "millet-specials",
    title: "Green Goddess Organic Millet & Avocado Salad Bowl",
    price: 260,
    time: "15 mins",
    cookedTime: "8 mins ago",
    farm: "Eco-Farms, Haryana (Plot #14)",
    image: "assets/millet.png",
    description: "Nutrient-packed Pearl Millet and Foxtail Millet grains steam-cooked, tossed with hass avocado cubes, microgreens, roasted squash, and golden turmeric tahini dressing. Optimal slow-release energy.",
    protein: 12,
    carbs: 38,
    fats: 14,
    calories: 320,
    ingredients: "Organic Pearl Millet, Foxtail Millet, Hass Avocado, Pomegranate, Turmeric, Tahini, Maple Syrup.",
    dieticianApproved: true,
    organicCertified: true,
    isCookingLive: true
  },
  {
    id: "protein_1",
    category: "gym-protein",
    title: "High-Protein Organic Paneer Tikka Salad",
    price: 290,
    time: "14 mins",
    cookedTime: "Just cooked",
    farm: "Pristine Dairy Pastures, Punjab",
    image: "assets/chef.png", // Fallback beautifully
    description: "Cubes of hand-made organic milk cottage cheese marinated in low-fat Greek yogurt and stone-ground spices, clay-oven charred with fresh bell peppers, served over baby spinach.",
    protein: 24,
    carbs: 12,
    fats: 11,
    calories: 245,
    ingredients: "Organic A2 Cottage Cheese, Greek Yogurt, Mint Chutney, Bell Peppers, Spinach, Kashmiri Chili.",
    dieticianApproved: true,
    organicCertified: true,
    isCookingLive: false
  },
  {
    id: "diabetic_1",
    category: "diabetic-friendly",
    title: "Organic Steel-Cut Oats & Almond Butter Porridge",
    price: 195,
    time: "10 mins",
    cookedTime: "5 mins ago",
    farm: "Nirvana Foothills Organic Farms, Himachal",
    image: "assets/millet.png",
    description: "Slow-simmered unpolished steel-cut oats topped with home-pressed almond butter, flax seeds, and organic mountain blueberries. Structured to prevent glycemic spike.",
    protein: 9,
    carbs: 30,
    fats: 8,
    calories: 220,
    ingredients: "Unpolished Oats, Roasted Almonds, Flax Seeds, Stevia Leaf Extract, Wild Blueberries, Himalayan Salt.",
    dieticianApproved: true,
    organicCertified: true,
    isCookingLive: false
  },
  {
    id: "traditional_1",
    category: "traditional-foods",
    title: "Traditional Brass-Cooked Organic Dal Tadka",
    price: 210,
    time: "18 mins",
    cookedTime: "12 mins ago",
    farm: "Ancient Grains Farms, Uttar Pradesh",
    image: "assets/snacks.png",
    description: "Authentic double-yellow split lentils slow-boiled in premium brass pots to retain natural copper minerals, tempered with unrefined cow ghee, dry red chilis, and fresh coriander.",
    protein: 14,
    carbs: 32,
    fats: 6,
    calories: 235,
    ingredients: "Organic Yellow Dal, Cow Ghee, Turmeric, Cumin, Garlic, Whole Red Chili, Cilantro.",
    dieticianApproved: true,
    organicCertified: true,
    isCookingLive: false
  },
  {
    id: "kids_1",
    category: "kids-nutrition",
    title: "Superfood Millet Bites & Fresh Berry Jelly",
    price: 160,
    time: "12 mins",
    cookedTime: "6 mins ago",
    farm: "ZenBite Organic Labs, Delhi NCR",
    image: "assets/millet.png",
    description: "Fun, circular cookies baked with ragi and almonds, naturally sweetened with organic dates, accompanied by 100% fruit-juice strawberry jelly sets (agar-agar, zero gelatin).",
    protein: 6,
    carbs: 22,
    fats: 5,
    calories: 155,
    ingredients: "Almond Flour, Finger Millet, Date Syrup, Strawberry Puree, Agar-Agar.",
    dieticianApproved: true,
    organicCertified: true,
    isCookingLive: false
  },
  {
    id: "seasonal_1",
    category: "seasonal-specials",
    title: "Golden Saffron Mango Detox Lassi",
    price: 140,
    time: "8 mins",
    cookedTime: "Blend fresh",
    farm: "Alphonso Orchards, Ratnagiri",
    image: "assets/snacks.png",
    description: "Prebiotic rich home-set curd blended with organic hand-harvested Ratnagiri mangoes, premium Kashmiri saffron strands, and a light dash of organic forest honey.",
    protein: 6,
    carbs: 28,
    fats: 4,
    calories: 170,
    ingredients: "Prebiotic Curd, Ratnagiri Mango, Organic Honey, Kashmiri Saffron, Cardamom.",
    dieticianApproved: true,
    organicCertified: true,
    isCookingLive: false
  }
];

// 2. High-Quality Simulated Cooking Feeds (Infinitely Loopable CDN MP4s)
const COOKING_VIDEO_LINKS = {
  live_stream: "https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c054ba208d90467b5090557dd8ec4b5a&profile_id=139&oauth2_token_id=57447761", // Chef preparing food in clean premium kitchen
  order_tracking: "https://player.vimeo.com/external/403844623.sd.mp4?s=80b91d24bb485303dfc8c83c0724f796076378e9&profile_id=139&oauth2_token_id=57447761" // Packing and kitchen cooking closeup
};

const MOCK_CHAT_MESSAGES = [
  { user: "Sneha Kapoor", text: "Is that unrefined wood-pressed oil?" },
  { user: "Rahul Sharma", text: "Yes, Chef Rahul mentioned they only use cold-pressed organic oils." },
  { user: "GenZ_Organic", text: "The kitchen layout looks so clean, literally sterile!" },
  { user: "Dr. Ananya", text: "Excellent fiber contents in the Millet salad bowl. Recommended for diabetics." },
  { user: "FitDad_Delhi", text: "Just ordered the Ragi Crisps for my kids. Better than toxic fried potato chips." },
  { user: "Chef Rahul", text: "Welcome everyone! I am currently seasoning the Millet Samosas. 100% baked.", isChef: true },
  { user: "Aarav Mehra", text: "Can we see the organic barcode certification?" },
  { user: "Karan_Club", text: "Order placed. Watching my food cook is next level transparency!" },
  { user: "Chef Rahul", text: "Aarav, yes! Every box has a QR link to the farm coordinates.", isChef: true },
  { user: "Anjali_Zen", text: "Wow, it smells good even through the screen!" }
];

const MOCK_CHEF_LOGS = [
  "Chef Rahul is rolling out the organic ragi dough...",
  "Chef Rahul added fresh ground organic cardamom...",
  "Sterilized cooling pans activated in Kitchen #1...",
  "Chef Rahul glazed baked samosas with wood-pressed oil...",
  "Sugarcane bagasse boxes sterilized for packaging..."
];

// 3. Application Global State
let AppState = {
  user: {
    name: "Guest Diner",
    email: "",
    isAuthenticated: false,
    orderStreak: 14,
    healthLogs: {
      calories: 2450,
      protein: 120,
      milletScore: 84
    }
  },
  currentScreen: "screen-splash",
  cart: [],
  selectedProductId: null,
  activeVideoTime: 0,
  isMuted: true,
  ecoPackagingSelected: true,
  activeOrder: null,
  trackingInterval: null,
  chatTicker: null,
  chefLogTicker: null
};

// 4. Initializer on DOM Load
document.addEventListener("DOMContentLoaded", () => {
  initAppRouter();
  initAuthActions();
  initHomeDashboard();
  initProductDetails();
  initCartAndCheckout();
  initOrderTracking();
  
  // Transition Splash to Auth after progress finishes (approx 3 seconds)
  setTimeout(() => {
    transitionToScreen("screen-auth");
  }, 3200);
});

/* ==========================================================================
   SPA ROUTER ENGINE
   ========================================================================== */
function initAppRouter() {
  const navTabs = document.querySelectorAll(".nav-tab");
  navTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const targetScreen = tab.getAttribute("data-target");
      
      // Update Active Navigation Tab Style
      navTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      transitionToScreen(targetScreen);
    });
  });
  
  // PiP Mini Player Clicks
  const pipClickTarget = document.getElementById("pip-click-target");
  pipClickTarget.addEventListener("click", () => {
    // Expand to full screen Live cooking page
    const liveTab = document.getElementById("nav-btn-live");
    liveTab.click();
  });
  
  const pipCloseBtn = document.getElementById("pip-close-btn");
  pipCloseBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    hidePiPWidget();
  });
}

function transitionToScreen(screenId) {
  const currentScreenEl = document.getElementById(AppState.currentScreen);
  const targetScreenEl = document.getElementById(screenId);
  
  if (!targetScreenEl) return;
  
  // Special Rule: Hiding or Showing Bottom Nav bar
  const appNav = document.getElementById("app-nav-bar");
  if (screenId === "screen-splash" || screenId === "screen-auth") {
    appNav.classList.add("hidden");
  } else {
    appNav.classList.remove("hidden");
  }
  
  // SPECIAL PIP LOGIC: When transitioning AWAY from screen-live
  if (AppState.currentScreen === "screen-live" && screenId !== "screen-live") {
    minimizeLiveVideoToPiP();
  }
  
  // SPECIAL PIP LOGIC: When transitioning TO screen-live
  if (screenId === "screen-live") {
    expandPiPToFullScreen();
  }

  // Handle active navigation highlighting during direct code transitions
  const navTabs = document.querySelectorAll(".nav-tab");
  navTabs.forEach(tab => {
    if (tab.getAttribute("data-target") === screenId) {
      navTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
    }
  });

  // Perform transitions
  if (currentScreenEl) {
    currentScreenEl.classList.remove("screen-enter");
    currentScreenEl.classList.add("screen-exit");
    
    // After animation delay, hide the old screen
    setTimeout(() => {
      currentScreenEl.classList.add("hidden");
      currentScreenEl.classList.remove("screen-exit");
      
      // Show new screen
      targetScreenEl.classList.remove("hidden");
      targetScreenEl.classList.add("screen-enter");
      targetScreenEl.scrollTop = 0; // Scroll to top
    }, 200);
  } else {
    targetScreenEl.classList.remove("hidden");
    targetScreenEl.classList.add("screen-enter");
  }
  
  AppState.currentScreen = screenId;
}

/* ==========================================================================
   AUTHENTICATION ENGINE
   ========================================================================== */
function initAuthActions() {
  const tabLogin = document.getElementById("tab-login");
  const tabRegister = document.getElementById("tab-register");
  const formLogin = document.getElementById("form-login");
  const formRegister = document.getElementById("form-register");
  
  // Tab toggling
  tabLogin.addEventListener("click", () => {
    tabLogin.classList.add("active");
    tabRegister.classList.remove("active");
    formLogin.classList.remove("hidden");
    formRegister.classList.add("hidden");
  });
  
  tabRegister.addEventListener("click", () => {
    tabRegister.classList.add("active");
    tabLogin.classList.remove("active");
    formRegister.classList.remove("hidden");
    formLogin.classList.add("hidden");
  });
  
  // Submit actions
  formLogin.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value;
    AppState.user.name = "Raghav Sharma"; // Set simulated luxury account name
    AppState.user.email = email;
    AppState.user.isAuthenticated = true;
    
    authenticateSuccess();
  });
  
  formRegister.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("reg-name").value || "Noble Diner";
    const email = document.getElementById("reg-email").value;
    AppState.user.name = name;
    AppState.user.email = email;
    AppState.user.isAuthenticated = true;
    
    authenticateSuccess();
  });
  
  // Guest pass
  document.getElementById("btn-guest-pass").addEventListener("click", () => {
    AppState.user.name = "Organic Guest";
    AppState.user.email = "guest@zenbite.com";
    AppState.user.isAuthenticated = false;
    
    authenticateSuccess();
  });
  
  // Sign out
  document.getElementById("profile-logout-btn").addEventListener("click", () => {
    AppState.user.name = "Guest Diner";
    AppState.user.isAuthenticated = false;
    transitionToScreen("screen-auth");
  });
}

function authenticateSuccess() {
  // Update header and profile names
  document.getElementById("header-user-name").textContent = " " + AppState.user.name;
  
  // Redirect to home
  transitionToScreen("screen-home");
  triggerDynamicNotification("Success", "Welcome to the Zen Garden of Organic Dining.");
}

/* ==========================================================================
   HOME DASHBOARD ENGINE
   ========================================================================== */
function initHomeDashboard() {
  const menuGrid = document.getElementById("menu-items-grid");
  const categoryChips = document.querySelectorAll(".category-chip");
  
  // Render initial menu database
  renderMenuGrid(PRODUCT_DATABASE);
  
  // Category slider filtering
  categoryChips.forEach(chip => {
    chip.addEventListener("click", () => {
      categoryChips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      
      const category = chip.getAttribute("data-category");
      if (category === "all") {
        renderMenuGrid(PRODUCT_DATABASE);
        document.getElementById("menu-section-title").textContent = "Nourishing Organic Menu";
      } else if (category === "live-cooking") {
        // Redirect to Live page
        transitionToScreen("screen-live");
      } else {
        const filtered = PRODUCT_DATABASE.filter(p => p.category === category);
        renderMenuGrid(filtered);
        
        // Clean Title Case
        const categoryName = category.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
        document.getElementById("menu-section-title").textContent = categoryName;
      }
    });
  });
  
  // View Live streams click
  document.getElementById("view-all-live-btn").addEventListener("click", (e) => {
    e.preventDefault();
    transitionToScreen("screen-live");
  });
  
  document.getElementById("live-kitchen-grid").addEventListener("click", () => {
    transitionToScreen("screen-live");
  });

  document.getElementById("home-sub-btn").addEventListener("click", () => {
    transitionToScreen("screen-profile");
    // Scroll profile down to subscriptions
    setTimeout(() => {
      document.querySelector(".profile-subscriptions-card").scrollIntoView({ behavior: 'smooth' });
    }, 300);
  });
  
  // Setup Time-of-Day AI Advice
  updateAISuggestion();
}

function renderMenuGrid(products) {
  const menuGrid = document.getElementById("menu-items-grid");
  menuGrid.innerHTML = "";
  
  if (products.length === 0) {
    menuGrid.innerHTML = `<div class="no-items-placeholder">No organic recipes found in this category.</div>`;
    return;
  }
  
  products.forEach(p => {
    const card = document.createElement("div");
    card.className = "menu-card ripple";
    card.innerHTML = `
      <div class="card-media">
        <img src="${p.image}" alt="${p.title}" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 100\'><rect width=\'100\' height=\'100\' fill=\'%23e9f5ed\'/><text x=\'20\' y=\'55\' fill=\'%231b4332\' font-size=\'10\'>ZenBite Food</text></svg>'">
        ${p.cookedTime ? `<span class="cooked-now-label">Cooked Just Now</span>` : ''}
        <button class="card-add-btn" data-id="${p.id}">+</button>
      </div>
      <div class="card-info">
        <div>
          <span class="card-cat">${p.category.replace("-", " ")}</span>
          <h4>${p.title}</h4>
        </div>
        <div class="card-meta">
          <span class="card-price">₹${p.price}</span>
          <span class="card-time">🛵 ${p.time}</span>
        </div>
      </div>
    `;
    
    // Click on Card (Except ADD button) to view details
    card.addEventListener("click", (e) => {
      if (e.target.classList.contains("card-add-btn")) {
        e.stopPropagation();
        addToCart(p.id);
      } else {
        viewProductDetails(p.id);
      }
    });
    
    menuGrid.appendChild(card);
  });
}

function updateAISuggestion() {
  const currentHour = new Date().getHours();
  const txtEl = document.getElementById("ai-recommendation-text");
  
  let advice = "ZenAI Recommends: Low GI Foxtail Millet Khichdi after your morning workout!";
  if (currentHour < 11) {
    advice = "ZenAI Recommends: Sprouted Steel-Cut Oats Porridge for a steady organic morning focus.";
  } else if (currentHour >= 11 && currentHour < 16) {
    advice = "ZenAI Recommends: Pure Organic Millet & Avocado Bowl for sustaining afternoon energy.";
  } else if (currentHour >= 16 && currentHour < 19) {
    advice = "ZenAI Recommends: Baked Ragi Crisps & Cold-Pressed Hummus for a zero-fat guiltless tea time.";
  } else {
    advice = "ZenAI Recommends: Copper-boiled Dal Tadka with organic brown grains for a restorative sleep cycle.";
  }
  txtEl.textContent = advice;
}

/* ==========================================================================
   PRODUCT DETAILS ENGINE
   ========================================================================== */
function initProductDetails() {
  document.getElementById("product-back-btn").addEventListener("click", () => {
    transitionToScreen("screen-home");
  });
  
  // Qty selectors in sticky footer
  let currentQty = 1;
  const qtyMinus = document.getElementById("detail-qty-minus");
  const qtyPlus = document.getElementById("detail-qty-plus");
  const qtyVal = document.getElementById("detail-qty-val");
  const totalPriceEl = document.getElementById("detail-total-price");
  
  qtyMinus.addEventListener("click", () => {
    if (currentQty > 1) {
      currentQty--;
      qtyVal.textContent = currentQty;
      updateProductPriceCalc();
    }
  });
  
  qtyPlus.addEventListener("click", () => {
    currentQty++;
    qtyVal.textContent = currentQty;
    updateProductPriceCalc();
  });
  
  function updateProductPriceCalc() {
    const product = PRODUCT_DATABASE.find(p => p.id === AppState.selectedProductId);
    if (product) {
      totalPriceEl.textContent = "₹" + (product.price * currentQty);
    }
  }
  
  // Add to cart in details
  document.getElementById("detail-add-cart-btn").addEventListener("click", () => {
    addToCart(AppState.selectedProductId, currentQty);
    transitionToScreen("screen-home");
  });
}

function viewProductDetails(productId) {
  const product = PRODUCT_DATABASE.find(p => p.id === productId);
  if (!product) return;
  
  AppState.selectedProductId = productId;
  
  // Populate detail elements
  document.getElementById("product-detail-image").src = product.image;
  document.getElementById("product-detail-category").textContent = product.category.replace("-", " ");
  document.getElementById("product-detail-title").textContent = product.title;
  document.getElementById("product-detail-farm").textContent = "Farm Source: " + product.farm;
  document.getElementById("product-detail-price").textContent = "₹" + product.price;
  document.getElementById("product-detail-desc").textContent = product.description;
  document.getElementById("product-detail-ingredients").textContent = product.ingredients;
  document.getElementById("product-detail-time-tag").textContent = "Cooked " + product.cookedTime;
  
  // Dietician / Organic labels
  document.getElementById("product-detail-dietician-badge").style.display = product.dieticianApproved ? "inline-block" : "none";
  document.getElementById("product-detail-organic-badge").style.display = product.organicCertified ? "inline-block" : "none";
  
  // Macros breakdown
  document.getElementById("product-detail-protein").textContent = product.protein + "g";
  document.getElementById("product-detail-carbs").textContent = product.carbs + "g";
  document.getElementById("product-detail-fats").textContent = product.fats + "g";
  document.getElementById("product-detail-cals").textContent = product.calories;
  
  // Visual conic gradients for nutrition rings
  const pCircle = document.querySelector(".nutrition-ring-item:nth-child(1) .macro-progress-circle");
  const cCircle = document.querySelector(".nutrition-ring-item:nth-child(2) .macro-progress-circle");
  const fCircle = document.querySelector(".nutrition-ring-item:nth-child(3) .macro-progress-circle");
  
  // Calculate relative percentages of serving weight
  const totalMacros = product.protein + product.carbs + product.fats;
  const pPct = Math.round((product.protein / totalMacros) * 100);
  const cPct = Math.round((product.carbs / totalMacros) * 100);
  const fPct = Math.round((product.fats / totalMacros) * 100);
  
  pCircle.style.background = `conic-gradient(var(--color-green) ${pPct}%, var(--color-mint) 0)`;
  cCircle.style.background = `conic-gradient(var(--color-gold) ${cPct}%, var(--color-mint) 0)`;
  fCircle.style.background = `conic-gradient(var(--color-brown) ${fPct}%, var(--color-mint) 0)`;
  
  // Reset Qty inputs
  document.getElementById("detail-qty-val").textContent = "1";
  document.getElementById("detail-total-price").textContent = "₹" + product.price;
  
  // Redirect
  transitionToScreen("screen-product");
}

/* ==========================================================================
   LIVE TRANSMISSION VIDEO STREAM & CHAT COMMUNITY ENGINE
   ========================================================================== */
function initLiveCookingPage() {
  const mainVideo = document.getElementById("live-main-video");
  const muteBtn = document.getElementById("video-mute-btn");
  
  // Set video source
  mainVideo.src = COOKING_VIDEO_LINKS.live_stream;
  mainVideo.play().catch(e => console.log("Auto-play blocked, awaiting user input."));
  
  // Mute toggle
  muteBtn.addEventListener("click", () => {
    AppState.isMuted = !AppState.isMuted;
    mainVideo.muted = AppState.isMuted;
    
    if (AppState.isMuted) {
      muteBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"></path><path d="M15.54 8.46a5 5 0 0 1 0 7.07" fill="none"></path></svg> Unmute Kitchen Audio`;
    } else {
      muteBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14" stroke="currentColor"></path></svg> Mute Kitchen Audio`;
    }
  });
  
  // Fill quick-order items in bottom drawer
  const shelfContainer = document.getElementById("shelf-live-items");
  shelfContainer.innerHTML = "";
  
  const liveProducts = PRODUCT_DATABASE.filter(p => p.isCookingLive);
  liveProducts.forEach(p => {
    const item = document.createElement("div");
    item.className = "shelf-item";
    item.innerHTML = `
      <img src="${p.image}" class="shelf-img" alt="${p.title}">
      <div class="shelf-info">
        <h5>${p.title}</h5>
        <p>₹${p.price} &bull; Cooked Hot</p>
      </div>
      <button class="shelf-add-btn" data-id="${p.id}">Quick Add</button>
    `;
    item.querySelector(".shelf-add-btn").addEventListener("click", () => {
      addToCart(p.id);
      triggerDynamicNotification("Added", `${p.title} added out of the live pan!`);
    });
    shelfContainer.appendChild(item);
  });
  
  // Back button routing
  document.getElementById("live-back-btn").addEventListener("click", () => {
    transitionToScreen("screen-home");
  });
  
  // Begin Community chat tick
  startCommunityChatSimulation();
}

function startCommunityChatSimulation() {
  const chatContainer = document.getElementById("chat-messages-box");
  chatContainer.innerHTML = "";
  
  // Append standard first chats
  for(let i = 0; i < 4; i++) {
    appendMockChatMessage(MOCK_CHAT_MESSAGES[i]);
  }
  
  // Clear any old interval timers
  if (AppState.chatTicker) clearInterval(AppState.chatTicker);
  if (AppState.chefLogTicker) clearInterval(AppState.chefLogTicker);
  
  let chatIdx = 4;
  AppState.chatTicker = setInterval(() => {
    if (chatIdx < MOCK_CHAT_MESSAGES.length) {
      appendMockChatMessage(MOCK_CHAT_MESSAGES[chatIdx]);
      chatIdx++;
    } else {
      chatIdx = 0; // Loop chats
    }
  }, 4000);
  
  // Chef action logs ticking
  const chefStatusEl = document.querySelector(".chef-live-action");
  let logIdx = 0;
  AppState.chefLogTicker = setInterval(() => {
    if (logIdx < MOCK_CHEF_LOGS.length) {
      chefStatusEl.innerHTML = MOCK_CHEF_LOGS[logIdx];
      logIdx++;
    } else {
      logIdx = 0;
    }
  }, 7000);
  
  // Custom user chat send
  const chatForm = document.getElementById("chat-send-form");
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const chatInput = document.getElementById("chat-input");
    const userText = chatInput.value.trim();
    
    if (userText) {
      const userMsg = { user: AppState.user.name, text: userText };
      appendMockChatMessage(userMsg);
      chatInput.value = "";
      
      // Simulated immediate Chef response!
      setTimeout(() => {
        appendMockChatMessage({ 
          user: "Chef Rahul", 
          text: `Thanks for the comment, ${AppState.user.name}! We prepare everything with sterile steel ladles.`, 
          isChef: true 
        });
      }, 1500);
    }
  });
}

function appendMockChatMessage(msgObj) {
  const container = document.getElementById("chat-messages-box");
  const bubble = document.createElement("div");
  bubble.className = `chat-bubble ${msgObj.isChef ? 'chef' : ''}`;
  bubble.innerHTML = `
    <div class="chat-user-initial">${msgObj.user.charAt(0)}</div>
    <div class="chat-msg-content">
      <div class="chat-msg-user">${msgObj.user} ${msgObj.isChef ? '👨‍🍳 CHEF' : ''}</div>
      <div class="chat-msg-text">${msgObj.text}</div>
    </div>
  `;
  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight; // Auto scroll down
}

/* Picture in Picture (PiP) Stream Engine */
function minimizeLiveVideoToPiP() {
  const mainVideo = document.getElementById("live-main-video");
  const pipContainer = document.getElementById("pip-container");
  const pipVideo = document.getElementById("pip-video");
  
  if (mainVideo && !mainVideo.paused) {
    // Sync current timestamp
    AppState.activeVideoTime = mainVideo.currentTime;
    
    // Hide main video
    mainVideo.pause();
    
    // Enable mini-player
    pipContainer.classList.remove("hidden");
    pipVideo.src = COOKING_VIDEO_LINKS.live_stream;
    pipVideo.currentTime = AppState.activeVideoTime;
    pipVideo.muted = true; // PiP always muted to avoid intrusive browser loops
    
    pipVideo.play().catch(e => console.log("PiP play blocked."));
    
    // Clear page chat tickers
    if (AppState.chatTicker) clearInterval(AppState.chatTicker);
    if (AppState.chefLogTicker) clearInterval(AppState.chefLogTicker);
  }
}

function expandPiPToFullScreen() {
  const mainVideo = document.getElementById("live-main-video");
  const pipVideo = document.getElementById("pip-video");
  
  if (pipVideo && !pipVideo.paused) {
    AppState.activeVideoTime = pipVideo.currentTime;
  }
  
  // Hide PiP
  hidePiPWidget();
  
  // Initialize Full page cooking elements
  initLiveCookingPage();
  
  // Sync timestamp to full video
  if (mainVideo) {
    mainVideo.currentTime = AppState.activeVideoTime;
    mainVideo.muted = AppState.isMuted;
    mainVideo.play().catch(e => console.log("Main video play blocked."));
  }
}

function hidePiPWidget() {
  const pipContainer = document.getElementById("pip-container");
  const pipVideo = document.getElementById("pip-video");
  
  pipContainer.classList.add("hidden");
  if (pipVideo) {
    pipVideo.pause();
    pipVideo.src = "";
  }
}

/* ==========================================================================
   CART & BILLING TRANSACTIONS ENGINE
   ========================================================================== */
function initCartAndCheckout() {
  // Empty cart shop button
  document.getElementById("cart-shop-now-btn").addEventListener("click", () => {
    transitionToScreen("screen-home");
  });
  
  // Sustainable Cotton pouch fee checkbox
  const packToggle = document.getElementById("packaging-eco-toggle");
  packToggle.addEventListener("change", (e) => {
    AppState.ecoPackagingSelected = e.target.checked;
    updateBasketTotals();
  });
  
  // Cart direct back btn
  document.getElementById("cart-back-btn").addEventListener("click", () => {
    transitionToScreen("screen-home");
  });
  
  // Cart Checkout Proceed button
  document.getElementById("cart-checkout-btn").addEventListener("click", () => {
    if (AppState.cart.length > 0) {
      openCheckoutDetails();
    }
  });
  
  // Checkout back btn
  document.getElementById("checkout-back-btn").addEventListener("click", () => {
    transitionToScreen("screen-cart");
  });
  
  // Place Order Action!
  document.getElementById("btn-place-order").addEventListener("click", () => {
    authorizeSecurePayment();
  });
}

function addToCart(productId, quantity = 1) {
  const product = PRODUCT_DATABASE.find(p => p.id === productId);
  if (!product) return;
  
  const existing = AppState.cart.find(item => item.product.id === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    AppState.cart.push({ product, quantity });
  }
  
  updateBasketBadge();
  triggerDynamicNotification("Organic Selection Added", `Added ${quantity}x ${product.title} to your sustainable basket.`);
}

function updateBasketBadge() {
  const totalItems = AppState.cart.reduce((sum, item) => sum + item.quantity, 0);
  const badgeEl = document.getElementById("nav-cart-badge");
  const headerCount = document.getElementById("cart-nav-count");
  
  badgeEl.textContent = totalItems;
  headerCount.textContent = totalItems + " items";
  
  // Make badge bounce gently
  badgeEl.style.transform = "scale(1.3)";
  setTimeout(() => {
    badgeEl.style.transform = "scale(1)";
  }, 250);
  
  updateBasketTotals();
}

function updateBasketTotals() {
  const itemsContainer = document.getElementById("cart-items-container");
  const emptyView = document.getElementById("cart-empty-view");
  const billCard = document.getElementById("cart-bill-card");
  const footerBar = document.getElementById("cart-footer-bar");
  const rewardBox = document.getElementById("cart-reward-box");
  
  if (AppState.cart.length === 0) {
    itemsContainer.innerHTML = "";
    emptyView.classList.remove("hidden");
    billCard.classList.add("hidden");
    footerBar.classList.add("hidden");
    rewardBox.classList.add("hidden");
    return;
  }
  
  emptyView.classList.add("hidden");
  billCard.classList.remove("hidden");
  footerBar.classList.remove("hidden");
  rewardBox.classList.remove("hidden");
  
  // Render Item listings
  itemsContainer.innerHTML = "";
  AppState.cart.forEach(item => {
    const row = document.createElement("div");
    row.className = "cart-item-row";
    row.innerHTML = `
      <img src="${item.product.image}" class="cart-item-img" alt="${item.product.title}">
      <div class="cart-item-info">
        <h4>${item.product.title}</h4>
        <p>₹${item.product.price} &bull; ${item.product.cookedTime}</p>
        
        <div class="quantity-controller" style="margin-top:6px; width:fit-content; height:24px;">
          <button class="qty-btn" style="width:24px; height:24px; font-size:12px;" data-id="${item.product.id}" data-action="minus">-</button>
          <span class="qty-count" style="font-size:11px; width:16px;">${item.quantity}</span>
          <button class="qty-btn" style="width:24px; height:24px; font-size:12px;" data-id="${item.product.id}" data-action="plus">+</button>
        </div>
      </div>
      <button class="cart-item-delete" data-id="${item.product.id}">&times;</button>
    `;
    
    // Add Event listeners to row elements
    row.querySelector('[data-action="minus"]').addEventListener("click", () => {
      adjustItemQty(item.product.id, -1);
    });
    row.querySelector('[data-action="plus"]').addEventListener("click", () => {
      adjustItemQty(item.product.id, 1);
    });
    row.querySelector(".cart-item-delete").addEventListener("click", () => {
      removeItemFromCart(item.product.id);
    });
    
    itemsContainer.appendChild(row);
  });
  
  // Invoice math
  const subtotal = AppState.cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const packagingFee = AppState.ecoPackagingSelected ? 20 : 0;
  const deliveryFee = subtotal > 400 ? 0 : 35; // Free delivery threshold
  const grandTotal = subtotal + packagingFee + deliveryFee;
  
  document.getElementById("bill-subtotal").textContent = "₹" + subtotal;
  document.getElementById("bill-packaging").textContent = "₹" + packagingFee;
  document.getElementById("bill-delivery").textContent = deliveryFee === 0 ? "Complimentary" : "₹" + deliveryFee;
  document.getElementById("bill-grandtotal").textContent = "₹" + grandTotal;
  
  // Stick footer updates
  document.getElementById("cart-checkout-total").textContent = "₹" + grandTotal;
  
  // Reward wild-flower honey thresholds
  const rewardProgressFill = document.getElementById("cart-reward-progress");
  const rewardText = document.getElementById("cart-reward-text");
  const targetGiftVal = 300;
  
  if (subtotal >= targetGiftVal) {
    rewardProgressFill.style.width = "100%";
    rewardText.innerHTML = `🌟 <strong>Congratulations!</strong> You earned a free jar of Organic Wildflower Honey!`;
  } else {
    const diff = targetGiftVal - subtotal;
    const pct = Math.round((subtotal / targetGiftVal) * 100);
    rewardProgressFill.style.width = pct + "%";
    rewardText.innerHTML = `🎁 Add <strong>₹${diff}</strong> more for free Wildflower Honey Jar!`;
  }
}

function adjustItemQty(productId, delta) {
  const item = AppState.cart.find(i => i.product.id === productId);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      removeItemFromCart(productId);
    } else {
      updateBasketBadge();
    }
  }
}

function removeItemFromCart(productId) {
  AppState.cart = AppState.cart.filter(item => item.product.id !== productId);
  updateBasketBadge();
}

function openCheckoutDetails() {
  const checkoutItemsContainer = document.getElementById("checkout-items-summary");
  checkoutItemsContainer.innerHTML = "";
  
  AppState.cart.forEach(item => {
    const row = document.createElement("div");
    row.className = "checkout-item-brief-row";
    row.innerHTML = `
      <span>${item.quantity}x ${item.product.title}</span>
      <span>₹${item.product.price * item.quantity}</span>
    `;
    checkoutItemsContainer.appendChild(row);
  });
  
  // Subtotals
  const subtotal = AppState.cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const packagingFee = AppState.ecoPackagingSelected ? 20 : 0;
  const deliveryFee = subtotal > 400 ? 0 : 35;
  const grandTotal = subtotal + packagingFee + deliveryFee;
  
  document.getElementById("checkout-grandtotal-val").textContent = "₹" + grandTotal;
  
  transitionToScreen("screen-checkout");
}

/* SECURE PAYMENT AUTHORIZATION */
function authorizeSecurePayment() {
  // Trigger a full premium glassmorphic overlay inside AppShell indicating checking encryption
  const shell = document.getElementById("app-container");
  const overlay = document.createElement("div");
  overlay.className = "payment-lock-overlay glass-panel screen-enter";
  overlay.innerHTML = `
    <div class="overlay-spinner-box">
      <div class="lock-shield-icon">🛡️</div>
      <h3>Verifying Biometrics...</h3>
      <p>Establishing encrypted link to Indian Organic Banking Union...</p>
      <div class="luxury-bar-loader"><div class="bar-fill"></div></div>
    </div>
  `;
  shell.appendChild(overlay);
  
  // After 2.5s update to order success
  setTimeout(() => {
    overlay.innerHTML = `
      <div class="overlay-spinner-box text-center">
        <div class="success-check-icon">✓</div>
        <h3 class="success-heading">Dining Approved</h3>
        <p>Your sustainable packaging lock code: ZB-9874</p>
        <p style="font-size:11px; margin-top:6px;">Chef Rahul has been allocated your orders.</p>
      </div>
    `;
    
    // Sync placed cart ingredients into Health Dashboard Streak!
    mergePlacedOrderNutrition();
    
    // Reset Cart
    AppState.cart = [];
    updateBasketBadge();
    
    setTimeout(() => {
      overlay.remove();
      beginLiveOrderTracking();
    }, 2000);
    
  }, 2500);
}

function mergePlacedOrderNutrition() {
  // Dynamically compound macros based on checked out cart!
  let addedCals = 0;
  let addedProtein = 0;
  
  AppState.cart.forEach(item => {
    addedCals += (item.product.calories * item.quantity);
    addedProtein += (item.product.protein * item.quantity);
  });
  
  AppState.user.healthLogs.calories += addedCals;
  AppState.user.healthLogs.protein += addedProtein;
  
  // Re-render Graph heights inside Lounge Screen!
  const graphs = document.querySelectorAll(".graph-fill");
  graphs.forEach(g => {
    // Bumps up bar height dynamically to represent eating
    const heightStr = g.style.height;
    let oldVal = parseInt(heightStr);
    g.style.height = Math.min(100, oldVal + 10) + "%";
  });
}

/* ==========================================================================
   LIVE ORDER TRACKING & TRANSIT ENGINE
   ========================================================================== */
function initOrderTracking() {
  document.getElementById("tracking-home-btn").addEventListener("click", () => {
    transitionToScreen("screen-home");
  });
  
  // Tracking video fullscreen click
  document.getElementById("tracking-video-trigger").addEventListener("click", () => {
    transitionToScreen("screen-live");
  });
}

function beginLiveOrderTracking() {
  transitionToScreen("screen-tracking");
  
  const trVideo = document.getElementById("tracking-video");
  trVideo.src = COOKING_VIDEO_LINKS.order_tracking;
  trVideo.play().catch(e => console.log("Tracking video auto play blocked."));
  
  // Initialize Tracker Timeline variables
  const milestones = [
    { id: "confirmed", active: true, time: "11:51 AM", title: "Order Authenticated", desc: "Organic ingredients sourced from clean farmstocks." },
    { id: "cooking", active: true, time: "11:53 AM", title: "Live Gourmet Hand-Cooking", desc: "Chef Rahul is preparing, spicing, and packing." },
    { id: "out", active: false, time: "12:05 PM", title: "Clean Energy Transit (Eco-EV)", desc: "Rider picked up thermal-lock sugarcane box." },
    { id: "arrived", active: false, time: "12:12 PM", title: "Arrived at Zen Garden", desc: "Eco-delivery partner arrived silently at address." }
  ];
  
  // Clear any existing active loops
  if (AppState.trackingInterval) clearInterval(AppState.trackingInterval);
  
  // Reset Milestone classes
  document.getElementById("milestone-confirmed").className = "milestone-item active";
  document.getElementById("milestone-cooking").className = "milestone-item active";
  document.getElementById("milestone-out").className = "milestone-item";
  document.getElementById("milestone-arrived").className = "milestone-item";
  
  // Reset Vector Map Driver node coordinate transform
  const mapDriverGroup = document.getElementById("map-driver-group");
  const travelledRoad = document.getElementById("map-travelled-road");
  mapDriverGroup.setAttribute("transform", "translate(20,120)");
  travelledRoad.setAttribute("stroke-dashoffset", "300");
  
  // Simulated tracking clock milestones
  let step = 0;
  const timeLeftEl = document.getElementById("tracking-time-left");
  const actionTitle = document.getElementById("tracking-action-title");
  const actionDesc = document.getElementById("tracking-action-desc");
  
  AppState.trackingInterval = setInterval(() => {
    step++;
    
    if (step === 1) {
      // Transition to Rider dispatch
      document.getElementById("milestone-out").className = "milestone-item active";
      timeLeftEl.textContent = "Out for delivery: 5m left";
      actionTitle.textContent = "Aditya Sen loaded EV Container";
      actionDesc.textContent = "Thermal lock container verified at 144°F.";
      
      // Animate driver halfway on SVG path
      mapDriverGroup.setAttribute("transform", "translate(150,120)");
      travelledRoad.setAttribute("stroke-dashoffset", "150");
      triggerDynamicNotification("Order Dispatched", "Aditya Sen is riding his EV towards you.");
      
    } else if (step === 2) {
      // Transition to Arrived
      document.getElementById("milestone-arrived").className = "milestone-item active";
      timeLeftEl.textContent = "Arrived at destination";
      actionTitle.textContent = "Arrived at Penthouse Bezel #2";
      actionDesc.textContent = "Package sanitization seals intact. Safe dining!";
      
      // Animate driver fully
      mapDriverGroup.setAttribute("transform", "translate(280,40)");
      travelledRoad.setAttribute("stroke-dashoffset", "0");
      
      triggerDynamicNotification("Order Arrived", "Your organic culinary box is at your doorstep. Safe dining!");
      
      clearInterval(AppState.trackingInterval);
    }
  }, 12000); // Progress tracker every 12 seconds for testing simulation speed!
}

/* ==========================================================================
   UTILITY & TOASTER NOTIFICATION ENGINE
   ========================================================================== */
function triggerDynamicNotification(type, message) {
  const container = document.getElementById("app-container");
  const toast = document.createElement("div");
  toast.className = "premium-toast-alert screen-enter";
  toast.innerHTML = `
    <div class="toast-body">
      <span class="toast-spark">✦</span>
      <div class="toast-text-box">
        <strong>${type}</strong>
        <p>${message}</p>
      </div>
    </div>
  `;
  container.appendChild(toast);
  
  // Auto destruct after 4 seconds
  setTimeout(() => {
    toast.classList.remove("screen-enter");
    toast.classList.add("screen-exit");
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 4000);
}
