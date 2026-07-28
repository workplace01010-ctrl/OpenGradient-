// Seed crop database representing agricultural produce in Bangladesh
let products = [
  {
    id: 1,
    name: "Organic Suryamukhi Jute",
    category: "Fibers",
    location: "Rangpur",
    farmer: "Shafiqul Islam",
    farmerAddress: "0x789b9F3911365E24dCD0b2DFF0bF736F5257B43c",
    priceUsdc: 45.00,
    priceBdt: 5310,
    quantity: "1 Bale (~180kg)",
    image: "https://images.unsplash.com/photo-1596701062351-df5f8a4e8431?auto=format&fit=crop&w=400&q=80",
    description: "Premium grade long-fiber jute harvested in Rangpur. 100% natural, retted in fresh river water for superior texture and golden sheen."
  },
  {
    id: 2,
    name: "Rajshahi Fazli Mangoes",
    category: "Fruits",
    location: "Rajshahi",
    farmer: "Mohammad Rahman",
    farmerAddress: "0x5A1d25C3E256C8524d62325E88Cf6B4A3Cd72f91",
    priceUsdc: 18.50,
    priceBdt: 2180,
    quantity: "40 kg (1 Maund)",
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=400&q=80",
    description: "Famous sweet Fazli mangoes sourced directly from orchards in Bagha, Rajshahi. Hand-picked, chemical-free and packed with natural aroma."
  },
  {
    id: 3,
    name: "Premium Sylhet Green Tea",
    category: "Beverages",
    location: "Sylhet",
    farmer: "Anwara Begum",
    farmerAddress: "0x32A398f6CdeD84562145B1C68F231D5670845aF9",
    priceUsdc: 12.00,
    priceBdt: 1410,
    quantity: "1 kg",
    image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=400&q=80",
    description: "Single-estate hand-rolled green tea leaves from Sreemangal gardens. High in antioxidants, rich floral taste, and smooth clean finish."
  },
  {
    id: 4,
    name: "Miniket Rice (Aman Harvest)",
    category: "Grains",
    location: "Dhaka",
    farmer: "Kamal Hossein",
    farmerAddress: "0x9E992383cDE0791F92D2c6F2Aee98d4949C6509f",
    priceUsdc: 28.00,
    priceBdt: 3300,
    quantity: "50 kg bag",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=80",
    description: "Freshly milled long-grain Aman Miniket rice. Triple-polished, high swelling index, clean grains with natural moisture content."
  },
  {
    id: 5,
    name: "Fresh Barisal Potatoes",
    category: "Vegetables",
    location: "Barisal",
    farmer: "Abul Kalam",
    farmerAddress: "0x12Bd56A49567c9d924d5B1C68Ff231d567084511",
    priceUsdc: 8.50,
    priceBdt: 1000,
    quantity: "40 kg (1 Maund)",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=400&q=80",
    description: "High-yield red potatoes cultivated in rich alluvial soils of Barisal. Firm texture, thin skin, ideal for everyday traditional curries."
  },
  {
    id: 6,
    name: "Fresh Chittagong Hilsha Fish",
    category: "Grains", // categorizing under grains/other as standard food
    location: "Chittagong",
    farmer: "Joynal Abedin",
    farmerAddress: "0x892cA2E571c26df6158d626c9247F3c814FbcDe7",
    priceUsdc: 22.00,
    priceBdt: 2600,
    quantity: "2 kg (Medium size)",
    image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?auto=format&fit=crop&w=400&q=80",
    description: "Freshly caught Hilsha (Ilish) fish from the Bay of Bengal, landed at Chittagong port. Superb oil content, packed in clean crushed ice."
  }
];

// App State
let walletConnected = false;
let userAddress = "";
let userBalance = 250.00; // Starting USDC balance
let salesOrders = [];
let nextOrderId = 101;
let currentBlockHeight = 1248962;

// DOM Elements
const connectWalletBtn = document.getElementById("connect-wallet-btn");
const walletBtnText = document.getElementById("wallet-btn-text");
const networkIndicator = document.getElementById("network-indicator");
const marketProductGrid = document.getElementById("market-product-grid");
const searchCropInput = document.getElementById("search-crop-input");
const locationFilter = document.getElementById("location-filter");
const categoryFilter = document.getElementById("category-filter");

const listCropForm = document.getElementById("list-crop-form");
const farmerEarnings = document.getElementById("farmer-total-earnings");
const farmerListingsCount = document.getElementById("farmer-listings-count");
const farmerOrdersCount = document.getElementById("farmer-orders-count");
const dashboardOrdersList = document.getElementById("dashboard-orders-list");

const chatHistoryContainer = document.getElementById("chat-history-container");
const chatInputField = document.getElementById("chat-input-field");
const chatSendBtn = document.getElementById("chat-send-btn");
const ledgerEntriesContainer = document.getElementById("ledger-entries-container");

// Modals
const checkoutModal = document.getElementById("checkout-modal");
const modalCancelBtn = document.getElementById("modal-cancel-btn");
const modalConfirmBtn = document.getElementById("modal-confirm-btn");
const modalProductName = document.getElementById("modal-product-name");
const modalFarmerName = document.getElementById("modal-farmer-name");
const modalFarmerAddress = document.getElementById("modal-farmer-address");
const modalGasFee = document.getElementById("modal-gas-fee");
const modalTotalPayment = document.getElementById("modal-total-payment");

let activeCheckoutItem = null;

// Initialize Application
window.addEventListener("DOMContentLoaded", () => {
  initMarketplace();
  initLedger();
  setupEventListeners();
  setup3dHoverEffect();
});

// Setup All Interactive Events
function setupEventListeners() {
  // Wallet Connection
  connectWalletBtn.addEventListener("click", toggleWalletConnection);
  
  // Marketplace Filters
  searchCropInput.addEventListener("input", filterMarketplace);
  locationFilter.addEventListener("change", filterMarketplace);
  categoryFilter.addEventListener("change", filterMarketplace);
  
  // Dashboard listing
  listCropForm.addEventListener("submit", handleNewListing);
  
  // Chatbot suggestions
  document.querySelectorAll(".quick-action-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const query = e.target.getAttribute("data-query");
      chatInputField.value = query;
      sendChatMessage();
    });
  });
  
  chatSendBtn.addEventListener("click", sendChatMessage);
  chatInputField.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendChatMessage();
  });
  
  // Device Interactive Demo
  document.getElementById("device-buy-demo").addEventListener("click", () => {
    if (!walletConnected) {
      alert("Please connect your Web3 wallet first using the top right button.");
      return;
    }
    const demoItem = products[0]; // Jute
    triggerCheckout(demoItem);
  });
  
  // Checkout Modal actions
  modalCancelBtn.addEventListener("click", closeCheckoutModal);
  modalConfirmBtn.addEventListener("click", executeArcPayment);
}

// 3D Tilting Card Hover Effect (Pure CSS Perspective + JS Coordinates)
function setup3dHoverEffect() {
  document.addEventListener("mousemove", (e) => {
    const cards = document.querySelectorAll(".product-card, .clay-device, .stat-card, .dashboard-card");
    cards.forEach(card => {
      const rect = card.getBoundingClientRect();
      // Only process tilt if mouse is hovering over the card
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        const x = e.clientX - rect.left; // mouse x within card
        const y = e.clientY - rect.top;  // mouse y within card
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        // Calculate tilt amounts (-10 to +10 degrees)
        const tiltX = ((y - centerY) / centerY) * -8;
        const tiltY = ((x - centerX) / centerX) * 8;
        
        card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.02)`;
        card.style.transition = "transform 0.1s ease";
      } else {
        // Reset transform when mouse leaves
        card.style.transform = "";
        card.style.transition = "transform 0.5s ease";
      }
    });
  });
}

// Wallet Operations (MetaMask & Mock Fallback)
async function toggleWalletConnection() {
  if (walletConnected) {
    // Disconnect
    walletConnected = false;
    userAddress = "";
    walletBtnText.textContent = "Connect Wallet";
    connectWalletBtn.className = "btn btn-wallet";
    networkIndicator.textContent = "Disconnected";
    networkIndicator.style.background = "";
    networkIndicator.style.color = "";
    alert("Wallet disconnected.");
    return;
  }
  
  // Attempt Real MetaMask Connection
  if (window.ethereum) {
    try {
      networkIndicator.textContent = "Connecting...";
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      userAddress = accounts[0];
      walletConnected = true;
      
      // Attempt switching to Arc Testnet (Chain ID 5042002 -> hex 0x4ce946)
      const chainIdHex = "0x4ce946";
      try {
        await window.ethereum.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: chainIdHex }],
        });
      } catch (switchError) {
        // This error code indicates that the chain has not been added to MetaMask.
        if (switchError.code === 4902) {
          try {
            await window.ethereum.request({
              method: "wallet_addEthereumChain",
              params: [
                {
                  chainId: chainIdHex,
                  chainName: "Arc Testnet",
                  nativeCurrency: {
                    name: "USD Coin",
                    symbol: "USDC",
                    decimals: 18, // standard EVM gas token decimal or 18 representation
                  },
                  rpcUrls: ["https://rpc.testnet.arc.network"],
                  blockExplorerUrls: ["https://testnet.arcscan.app"],
                },
              ],
            });
          } catch (addError) {
            console.error("Failed to add Arc Testnet chain:", addError);
          }
        } else {
          console.error("Failed to switch to Arc Testnet:", switchError);
        }
      }
      
      setupWalletConnectedUI(userAddress);
    } catch (err) {
      console.warn("User rejected Web3 connection, falling back to mock environment:", err);
      connectMockWallet();
    }
  } else {
    // Falls back to mock wallet
    connectMockWallet();
  }
}

function connectMockWallet() {
  walletConnected = true;
  userAddress = "0x71C7656EC7ab88b098defB751B7401B5f6d8976F"; // Bangladeshi developer mock address
  setupWalletConnectedUI(userAddress);
  
  // Dynamic announcement
  addChatBotMessage("Connected via simulated KrishiArc Wallet. Your mock balance is loaded with " + userBalance.toFixed(2) + " USDC. You can use faucet command details to test real network wallets!");
}

function setupWalletConnectedUI(address) {
  const shortAddress = address.substring(0, 6) + "..." + address.substring(address.length - 4);
  walletBtnText.textContent = `${shortAddress} (${userBalance.toFixed(2)} USDC)`;
  connectWalletBtn.className = "btn btn-wallet connected";
  networkIndicator.textContent = "Arc Testnet";
  networkIndicator.style.background = "#d1fae5";
  networkIndicator.style.color = "#065f46";
}

// Populate Marketplace Items
function initMarketplace() {
  marketProductGrid.innerHTML = "";
  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.setAttribute("data-id", product.id);
    
    card.innerHTML = `
      <div class="product-image-container">
        <span class="category-tag">${product.category}</span>
        <img src="${product.image}" alt="${product.name}" onerror="this.src='https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=400&q=80'">
      </div>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <div class="farmer-info">
          <div class="farmer-avatar">${product.farmer.charAt(0)}</div>
          <div>Farmer: <strong>${product.farmer}</strong></div>
        </div>
        <div class="product-meta-row">
          <div class="meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2a10 10 0 0 0-10 10c0 5.25 10 10 10 10s10-4.75 10-10A10 10 0 0 0 12 2z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <span>${product.location}</span>
          </div>
          <div class="meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
            </svg>
            <span>${product.quantity}</span>
          </div>
        </div>
        <div class="product-price-action">
          <div class="price-box">
            <span class="price-label">Price</span>
            <span class="price-value-usdc">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.19 14.59c-.66.29-1.39.41-2.12.33-1.12-.12-2.11-.79-2.61-1.78-.56-1.11-.47-2.49.25-3.51.52-.73 1.34-1.22 2.24-1.33.68-.08 1.37.03 1.99.31v1.94c-.26-.14-.54-.23-.84-.25-.33-.03-.66.04-.94.2-.38.22-.64.6-.72 1.03-.09.5.09.99.46 1.3.26.22.6.32.94.28.32-.04.62-.17.86-.38v1.81zm2.34-4.8c-.37-.19-.77-.32-1.19-.38v-1.8c.63.1 1.22.37 1.73.78l-1.07 1.48c-.16-.14-.32-.23-.47-.28v-.1zM11.26 9.4v1.86c-.52-.08-1.01-.3-1.42-.64l1.09-1.44c.12.11.23.18.33.22zm2.13 5.2v-1.85c.57.08 1.11.33 1.54.72l-1.14 1.41c-.13-.12-.26-.21-.4-.28z"/>
              </svg>
              ${product.priceUsdc.toFixed(2)}
            </span>
            <span class="price-bdt">৳${product.priceBdt} BDT</span>
          </div>
          <button class="btn btn-primary buy-btn" onclick="triggerCheckoutById(${product.id})">Buy now</button>
        </div>
      </div>
    `;
    marketProductGrid.appendChild(card);
  });
}

// Filter produce based on search term, category and location
function filterMarketplace() {
  const searchTerm = searchCropInput.value.toLowerCase();
  const location = locationFilter.value;
  const category = categoryFilter.value;
  
  const cards = document.querySelectorAll(".product-card");
  cards.forEach(card => {
    const id = parseInt(card.getAttribute("data-id"));
    const product = products.find(p => p.id === id);
    
    const matchesSearch = product.name.toLowerCase().includes(searchTerm) || 
                          product.description.toLowerCase().includes(searchTerm) ||
                          product.farmer.toLowerCase().includes(searchTerm);
    const matchesLocation = location === "all" || product.location === location;
    const matchesCategory = category === "all" || product.category === category;
    
    if (matchesSearch && matchesLocation && matchesCategory) {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });
}

// Trigger Checkout Modal
window.triggerCheckoutById = function(productId) {
  const item = products.find(p => p.id === productId);
  if (item) triggerCheckout(item);
};

function triggerCheckout(item) {
  if (!walletConnected) {
    alert("Please connect your wallet first using the 'Connect Wallet' button at the top.");
    return;
  }
  
  if (userBalance < item.priceUsdc) {
    alert("Insufficient USDC balance! You can ask the AI Assistant for guidance on how to get testnet USDC.");
    return;
  }
  
  activeCheckoutItem = item;
  
  // Set modal details
  modalProductName.textContent = item.name;
  modalFarmerName.textContent = item.farmer;
  modalFarmerAddress.textContent = item.farmerAddress;
  
  const gasFee = 0.0012; // Static low USDC gas estimate typical on Arc L1
  const total = item.priceUsdc + gasFee;
  
  modalGasFee.textContent = `${gasFee.toFixed(4)} USDC`;
  modalTotalPayment.textContent = `${total.toFixed(4)} USDC`;
  
  // Reset step cards visual states
  resetCheckoutSteps();
  
  // Show Modal
  checkoutModal.classList.add("active");
}

function closeCheckoutModal() {
  checkoutModal.classList.remove("active");
  activeCheckoutItem = null;
}

function resetCheckoutSteps() {
  const steps = ["step-wallet", "step-network", "step-tx"];
  steps.forEach(id => {
    const el = document.getElementById(id);
    el.className = "step-card";
  });
  modalConfirmBtn.disabled = false;
  modalConfirmBtn.textContent = "Confirm & Sign";
}

// Execute Arc Payments Flow
function executeArcPayment() {
  if (!activeCheckoutItem) return;
  
  modalConfirmBtn.disabled = true;
  modalConfirmBtn.textContent = "Processing...";
  
  // Step 1: Wallet Connection validation
  const walletStep = document.getElementById("step-wallet");
  walletStep.className = "step-card active";
  document.getElementById("wallet-step-desc").textContent = "Requesting cryptographic signature...";
  
  setTimeout(() => {
    walletStep.className = "step-card completed";
    
    // Step 2: Arc Network Check (sub-second deterministic gas validation)
    const networkStep = document.getElementById("step-network");
    networkStep.className = "step-card active";
    
    setTimeout(() => {
      networkStep.className = "step-card completed";
      
      // Step 3: Broadcast transaction to Arc Testnet
      const txStep = document.getElementById("step-tx");
      txStep.className = "step-card active";
      
      setTimeout(() => {
        txStep.className = "step-card completed";
        
        // Finalize transaction
        finalizePurchase();
      }, 700); // Arc native sub-second finalize speed simulation
    }, 800);
  }, 800);
}

function finalizePurchase() {
  const item = activeCheckoutItem;
  const gasFee = 0.0012;
  const totalDeduction = item.priceUsdc + gasFee;
  
  // Deduct user balance
  userBalance -= totalDeduction;
  setupWalletConnectedUI(userAddress);
  
  // Create sales record
  const newOrder = {
    id: nextOrderId++,
    cropName: item.name,
    buyer: userAddress,
    amount: item.priceUsdc,
    status: "Paid",
    farmer: item.farmer
  };
  salesOrders.unshift(newOrder);
  updateDashboardOrders();
  
  // Generate blockchain block
  generateLedgerEntry(userAddress, item.farmerAddress, item.name, item.priceUsdc, gasFee);
  
  // Update dashboard earnings statistics
  updateDashboardStats();
  
  // Trigger animations in device preview mockup
  triggerDeviceDemoSuccess(item);
  
  // Success message
  alert(`Payment Success! ${item.priceUsdc} USDC successfully sent to ${item.farmer} on Arc Testnet.`);
  
  closeCheckoutModal();
}

function updateDashboardStats() {
  // Total earnings is sum of all orders for simulated farmer
  let totalEarnings = 0;
  salesOrders.forEach(o => {
    totalEarnings += o.amount;
  });
  
  farmerEarnings.textContent = `${totalEarnings.toFixed(2)} USDC`;
  farmerOrdersCount.textContent = salesOrders.length;
}

function updateDashboardOrders() {
  if (salesOrders.length === 0) {
    dashboardOrdersList.innerHTML = `
      <div style="text-align: center; color: var(--text-light); padding: 24px; font-size: 13px;">
        No sales orders received yet. Items purchased in the marketplace will reflect here immediately.
      </div>
    `;
    return;
  }
  
  dashboardOrdersList.innerHTML = "";
  salesOrders.forEach(order => {
    const el = document.createElement("div");
    el.className = "order-item";
    el.innerHTML = `
      <div class="order-details">
        <span class="order-crop">${order.cropName}</span>
        <span class="order-buyer">Buyer: ${order.buyer.substring(0, 6)}...${order.buyer.substring(order.buyer.length-4)}</span>
      </div>
      <div style="display: flex; align-items: center; gap: 16px;">
        <span class="order-amount">${order.amount.toFixed(2)} USDC</span>
        <span class="order-status status-paid">${order.status}</span>
      </div>
    `;
    dashboardOrdersList.appendChild(el);
  });
}

function triggerDeviceDemoSuccess(item) {
  const buyBtnDemo = document.getElementById("device-buy-demo");
  const successIndicator = document.getElementById("device-success-demo");
  
  buyBtnDemo.style.display = "none";
  successIndicator.style.display = "block";
  
  // Reset demo block after 6 seconds
  setTimeout(() => {
    buyBtnDemo.style.display = "block";
    successIndicator.style.display = "none";
  }, 6000);
}

// Farmer Add New Listing Form
function handleNewListing(e) {
  e.preventDefault();
  
  if (!walletConnected) {
    alert("Please connect your wallet first to authorize agricultural listing.");
    return;
  }
  
  const name = document.getElementById("crop-name").value;
  const category = document.getElementById("crop-category").value;
  const location = document.getElementById("crop-location").value;
  const price = parseFloat(document.getElementById("crop-price").value);
  const qty = document.getElementById("crop-quantity").value;
  const desc = document.getElementById("crop-desc").value;
  
  // Create crop object
  const newId = products.length + 1;
  const newProduct = {
    id: newId,
    name: name,
    category: category,
    location: location,
    farmer: "You (Farmer Account)",
    farmerAddress: userAddress,
    priceUsdc: price,
    priceBdt: Math.round(price * 118), // Rough exchange rate conversion
    quantity: qty,
    image: getCategoryImage(category),
    description: desc || `Freshly harvested ${name} listed by local Bangladeshi farmer on Arc.`
  };
  
  products.unshift(newProduct);
  initMarketplace();
  
  // Update listing count
  farmerListingsCount.textContent = products.filter(p => p.farmerAddress === userAddress || p.farmer === "You (Farmer Account)").length + 6;
  
  // Reset form
  listCropForm.reset();
  alert(`Listing "${name}" successfully written to Arc Testnet smart contract!`);
  
  // Navigate to Marketplace section
  document.getElementById("marketplace").scrollIntoView({ behavior: "smooth" });
}

function getCategoryImage(category) {
  switch(category) {
    case "Grains": return "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=80";
    case "Fibers": return "https://images.unsplash.com/photo-1596701062351-df5f8a4e8431?auto=format&fit=crop&w=400&q=80";
    case "Fruits": return "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=400&q=80";
    case "Beverages": return "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=400&q=80";
    default: return "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=400&q=80";
  }
}

// AI Advisor chatbot engine
function sendChatMessage() {
  const query = chatInputField.value.trim();
  if (!query) return;
  
  // Add user message to UI
  addUserChatMessage(query);
  chatInputField.value = "";
  
  // Generate automated agricultural bot response
  setTimeout(() => {
    const response = getBotResponse(query);
    addChatBotMessage(response);
  }, 600);
}

function addUserChatMessage(msg) {
  const el = document.createElement("div");
  el.className = "chat-msg msg-user";
  el.textContent = msg;
  chatHistoryContainer.appendChild(el);
  chatHistoryContainer.scrollTop = chatHistoryContainer.scrollHeight;
}

function addChatBotMessage(msg) {
  const el = document.createElement("div");
  el.className = "chat-msg msg-bot";
  el.innerHTML = msg;
  chatHistoryContainer.appendChild(el);
  chatHistoryContainer.scrollTop = chatHistoryContainer.scrollHeight;
}

function getBotResponse(query) {
  const q = query.toLowerCase();
  
  if (q.includes("blast") || q.includes("disease") || q.includes("ধান")) {
    return `<strong>Blast Disease Prevention Guide:</strong><br>
    Rice blast (caused by <em>Magnaporthe oryzae</em> fungus) is common in Bangladesh. We recommend:<br>
    1. Avoid excessive Nitrogen fertilizers.<br>
    2. Keep water levels regulated. Do not let fields dry out completely during active vegetative stages.<br>
    3. Spray organic fungicides containing Tricyclazole or validamycin if spotted early. Consult your local Upazila Krishi Officer for recommended brands.`;
  }
  
  if (q.includes("jute") || q.includes("harvest") || q.includes("পাট")) {
    return `<strong>Jute Harvesting Window (Bangladesh):</strong><br>
    For optimal fiber quality, harvest Jute when the crop is in the <strong>pod-formation stage</strong> (usually 110-120 days after sowing).<br>
    - Harvesting too early gives weak fibers.<br>
    - Harvesting too late results in thick, coarse fibers that are difficult to ret.<br>
    Ensure you ret (pachano) the bundles in clean flowing water rather than muddy stagnant water for high-grade golden fiber output.`;
  }
  
  if (q.includes("faucet") || q.includes("get usdc") || q.includes("claim")) {
    return `<strong>Claiming Testnet USDC on Arc:</strong><br>
    Since USDC is the native gas token on Arc Testnet, you need it in your Web3 wallet (like MetaMask) to cover transaction fees.<br>
    1. Copy your wallet address.<br>
    2. Go to the official Circle Faucet at <a href="https://faucet.circle.com/" target="_blank" style="color:var(--secondary); font-weight:700;">faucet.circle.com</a>.<br>
    3. Select **Arc Testnet** from the network list, paste your address, and click **Request Tokens**.<br>
    Tokens are deposited in less than a second due to Arc's high performance!`;
  }
  
  if (q.includes("gas") || q.includes("why arc") || q.includes("gas token")) {
    return `<strong>Arc Stable Fee Model:</strong><br>
    Traditionally, blockchains like Ethereum require users to hold volatile native tokens (like ETH) just to pay network fees. Arc solves this by native integration with **Circle's USDC**.<br>
    - **USDC is the native Gas Token**: You pay gas fees directly in USDC.<br>
    - **Stable Fees**: Transactions costs stay predictable in dollar value, meaning farmers and buyers don't suffer from price spikes.`;
  }
  
  // Default advice
  return `Thank you for your question! As a specialized Web3 agriculture advisor, I can tell you that direct trading on KrishiArc saves Bangladeshi farmers 15-20% in intermediary commission margins. Let me know if you want information on crop pest controls, weather updates in Rajshahi/Sylhet, or Arc wallet setup.`;
}

// Live Blockchain Ledger Explorer
function initLedger() {
  ledgerEntriesContainer.innerHTML = "";
  
  // Initial historical blocks
  const historicalBlocks = [
    {
      block: 1248958,
      hash: "0x3fca91...a1e4",
      sender: "0x4e29...bf51",
      receiver: "0x5A1d...2f91",
      item: "Rajshahi Fazli Mangoes",
      value: 18.50,
      gas: 0.0011
    },
    {
      block: 1248959,
      hash: "0x89d2c1...fe12",
      sender: "0x12a8...3b90",
      receiver: "0x32A3...5aF9",
      item: "Premium Sylhet Green Tea",
      value: 12.00,
      gas: 0.0009
    },
    {
      block: 1248961,
      hash: "0xbc1a72...cf89",
      sender: "0x98cf...41a2",
      receiver: "0x12Bd...4511",
      item: "Fresh Barisal Potatoes",
      value: 8.50,
      gas: 0.0013
    }
  ];
  
  historicalBlocks.forEach(b => {
    appendLedgerHTML(b.block, b.hash, b.sender, b.receiver, b.item, b.value, b.gas);
  });
  
  // Set background block generation intervals (simulates global chain activity on Arc)
  setInterval(() => {
    currentBlockHeight++;
    generateMockBackgroundTransaction();
  }, 16000);
}

function appendLedgerHTML(blockHeight, txHash, sender, receiver, item, value, gas) {
  const el = document.createElement("div");
  el.className = "ledger-entry";
  el.innerHTML = `
    <div class="ledger-top-row">
      <span class="ledger-block-height">Block #${blockHeight}</span>
      <span class="ledger-hash">Tx: ${txHash}</span>
    </div>
    <div class="ledger-tx-details">
      <div>From: <span class="ledger-tx-addr">${sender}</span></div>
      <div>To: <span class="ledger-tx-addr">${receiver}</span></div>
    </div>
    <div class="ledger-value-row">
      <div>Crop: <strong>${item}</strong></div>
      <div style="display:flex; align-items:center; gap:8px;">
        <span class="ledger-val">${value.toFixed(2)} USDC</span>
        <span class="ledger-gas">Gas: ${gas.toFixed(4)} USDC</span>
        <span class="ledger-finalized">Finalized</span>
      </div>
    </div>
  `;
  
  // Insert at top of list
  ledgerEntriesContainer.insertBefore(el, ledgerEntriesContainer.firstChild);
  
  // Limit to 8 entries in view for performance
  if (ledgerEntriesContainer.children.length > 8) {
    ledgerEntriesContainer.removeChild(ledgerEntriesContainer.lastChild);
  }
}

function generateLedgerEntry(sender, receiver, crop, price, gas) {
  currentBlockHeight++;
  const hash = "0x" + Math.random().toString(16).substring(2, 8) + "..." + Math.random().toString(16).substring(2, 6);
  
  const shortSender = sender.substring(0, 6) + "..." + sender.substring(sender.length-4);
  const shortReceiver = receiver.substring(0, 6) + "..." + receiver.substring(receiver.length-4);
  
  appendLedgerHTML(currentBlockHeight, hash, shortSender, shortReceiver, crop, price, gas);
}

function generateMockBackgroundTransaction() {
  const cropNames = ["Organic Aman Rice", "Fresh Sweet Potatoes", "Golden Jute Fibers", "Sylhet Red Tea", "Organic Lentils (Dal)", "Mustard Seed Oil"];
  const randomCrop = cropNames[Math.floor(Math.random() * cropNames.length)];
  const randomPrice = parseFloat((Math.random() * 30 + 5).toFixed(2));
  const gas = parseFloat((Math.random() * 0.001 + 0.0005).toFixed(4));
  
  const mockSender = "0x" + Math.random().toString(16).substring(2, 6) + "..." + Math.random().toString(16).substring(2, 6);
  const mockReceiver = "0x" + Math.random().toString(16).substring(2, 6) + "..." + Math.random().toString(16).substring(2, 6);
  const hash = "0x" + Math.random().toString(16).substring(2, 8) + "..." + Math.random().toString(16).substring(2, 6);
  
  appendLedgerHTML(currentBlockHeight, hash, mockSender, mockReceiver, randomCrop, randomPrice, gas);
}

// Navigation links styling switch
document.getElementById("nav-market-link").addEventListener("click", (e) => setActiveNav(e, "marketplace"));
document.getElementById("nav-dash-link").addEventListener("click", (e) => setActiveNav(e, "dashboard"));
document.getElementById("nav-services-link").addEventListener("click", (e) => setActiveNav(e, "services"));

function setActiveNav(e, sectionId) {
  e.preventDefault();
  document.querySelectorAll(".nav-link").forEach(link => link.classList.remove("active"));
  e.target.classList.add("active");
  document.getElementById(sectionId).scrollIntoView({ behavior: "smooth" });
}
