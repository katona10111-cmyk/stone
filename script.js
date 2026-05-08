const STORAGE_USERS = 'maluti_ecom_users';
const STORAGE_PRODUCTS = 'maluti_ecom_products';
const STORAGE_ORDERS = 'maluti_ecom_orders';
const STORAGE_CURRENT = 'maluti_ecom_current';
const users = loadUsers();
const products = loadProducts();
const orders = loadOrders();
let currentUser = loadCurrentUser();

const btnLogin = document.getElementById('btn-login');
const btnLogout = document.getElementById('btn-logout');
const btnViewProducts = document.getElementById('btn-view-products');
const btnOpenCart = document.getElementById('btn-open-cart');
const btnCloseCart = document.getElementById('btn-close-cart');
const btnCheckout = document.getElementById('btn-checkout');
const authMessage = document.getElementById('auth-message');
const adminMessage = document.getElementById('admin-message');
const productGrid = document.getElementById('product-grid');
const adminProductList = document.getElementById('admin-product-list');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const userGreeting = document.getElementById('user-greeting');
const panelAuth = document.getElementById('panel-auth');
const panelStore = document.getElementById('panel-store');
const panelAdmin = document.getElementById('panel-admin');
const panelCart = document.getElementById('panel-cart');
const filterButtons = document.querySelectorAll('.filter-btn');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const productForm = document.getElementById('product-form');
const btnResetProduct = document.getElementById('btn-reset-product');
const productIdField = document.getElementById('product-id');
const productNameField = document.getElementById('product-name');
const productCategoryField = document.getElementById('product-category');
const productPriceField = document.getElementById('product-price');
const productStockField = document.getElementById('product-stock');
const productDescriptionField = document.getElementById('product-description');
const productImageField = document.getElementById('product-image');
const paymentMethodField = document.getElementById('payment-method');
const paymentNameField = document.getElementById('payment-name');
const paymentNumberField = document.getElementById('payment-number');
const paymentExpiryField = document.getElementById('payment-expiry');
const cartMessage = document.getElementById('cart-message');
const adminOrderList = document.getElementById('admin-order-list');
const adminNotificationsPanel = document.getElementById('admin-notifications');
const adminUserList = document.getElementById('admin-user-list');

const cartKey = () => currentUser ? `maluti_cart_${currentUser.email}` : null;

document.addEventListener('DOMContentLoaded', () => {
  renderApp();
  addEventListeners();
});

function addEventListeners() {
  btnLogin.addEventListener('click', () => showSection('auth'));
  btnLogout.addEventListener('click', logoutUser);
  btnViewProducts.addEventListener('click', () => showSection(currentUser?.role === 'admin' ? 'admin' : 'store'));
  btnOpenCart.addEventListener('click', () => panelCart.classList.remove('hidden'));
  btnCloseCart.addEventListener('click', () => panelCart.classList.add('hidden'));
  btnCheckout.addEventListener('click', checkoutCart);

  loginForm.addEventListener('submit', handleLogin);
  registerForm.addEventListener('submit', handleRegister);
  productForm.addEventListener('submit', handleSaveProduct);
  btnResetProduct.addEventListener('click', resetProductForm);

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      renderProducts(button.dataset.category);
    });
  });
}

function loadUsers() {
  const stored = localStorage.getItem(STORAGE_USERS);
  if (!stored) {
    localStorage.setItem(STORAGE_USERS, JSON.stringify([]));
    return [];
  }
  return JSON.parse(stored);
}

function saveUsers() {
  localStorage.setItem(STORAGE_USERS, JSON.stringify(users));
}

function loadProducts() {
  const stored = localStorage.getItem(STORAGE_PRODUCTS);
  if (!stored) {
    const seed = [
      { id: 'p1', name: 'Maluti Laptop Pro', category: 'laptops', price: 14500, stock: 12, description: 'High-performance laptop for demanding work and study.', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80' },
      { id: 'p2', name: 'Desktop Core X', category: 'desktops', price: 12000, stock: 8, description: 'Reliable desktop with expandable memory and storage.', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80' },
      { id: 'p3', name: '16GB DDR4 RAM Kit', category: 'rams', price: 2200, stock: 25, description: 'Fast RAM for smooth multitasking and faster performance.', image: 'https://images.unsplash.com/photo-1586072075625-23b3ffd80f4d?auto=format&fit=crop&w=800&q=80' },
      { id: 'p4', name: '1TB SSD Hard Drive', category: 'harddrives', price: 5800, stock: 18, description: 'Compact SSD with fast read/write speeds and reliable storage.', image: 'https://images.unsplash.com/photo-1581091870628-5f5ca4885f88?auto=format&fit=crop&w=800&q=80' },
      { id: 'p5', name: 'Precision Wireless Mouse', category: 'mouses', price: 950, stock: 30, description: 'Ergonomic mouse with precise tracking and long battery life.', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80' }
    ]; 
    localStorage.setItem(STORAGE_PRODUCTS, JSON.stringify(seed));
    return seed;
  }
  return JSON.parse(stored);
}

function saveProducts() {
  localStorage.setItem(STORAGE_PRODUCTS, JSON.stringify(products));
}

function loadOrders() {
  const stored = localStorage.getItem(STORAGE_ORDERS);
  if (!stored) {
    localStorage.setItem(STORAGE_ORDERS, JSON.stringify([]));
    return [];
  }
  return JSON.parse(stored);
}

function saveOrders() {
  localStorage.setItem(STORAGE_ORDERS, JSON.stringify(orders));
}

function loadCurrentUser() {
  const stored = localStorage.getItem(STORAGE_CURRENT);
  if (!stored) return null;
  return JSON.parse(stored);
}

function saveCurrentUser(user) {
  if (user) {
    localStorage.setItem(STORAGE_CURRENT, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_CURRENT);
  }
}

function showSection(section) {
  panelAuth.classList.toggle('hidden', section !== 'auth');
  panelStore.classList.toggle('hidden', section !== 'store');
  panelAdmin.classList.toggle('hidden', section !== 'admin');
  panelCart.classList.add('hidden');
}

function renderApp() {
  if (currentUser) {
    btnLogin.classList.add('hidden');
    btnLogout.classList.remove('hidden');
    document.getElementById('user-greeting').textContent = `Signed in as ${currentUser.username} (${currentUser.role})`;
    if (currentUser.role === 'admin') {
      showSection('admin');
    } else {
      showSection('store');
    }
  } else {
    btnLogin.classList.remove('hidden');
    btnLogout.classList.add('hidden');
    userGreeting.textContent = '';
    showSection('auth');
  }
  renderProducts();
  renderAdminPanel();
  renderCart();
}

function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;
  const role = document.getElementById('login-role').value;
  const account = users.find(user => user.email === email && user.role === role);
  if (!account) {
    authMessage.textContent = 'No account found for that role and email.';
    return;
  }
  if (account.password !== password) {
    authMessage.textContent = 'Invalid password. Please try again.';
    return;
  }
  currentUser = { username: account.username, email: account.email, role: account.role };
  saveCurrentUser(currentUser);
  authMessage.textContent = '';
  renderApp();
}

function handleRegister(event) {
  event.preventDefault();
  const username = document.getElementById('register-username').value.trim();
  const email = document.getElementById('register-email').value.trim().toLowerCase();
  const password = document.getElementById('register-password').value;
  const role = document.getElementById('register-role').value;

  if (users.some(user => user.email === email)) {
    authMessage.textContent = 'An account already exists with that email.';
    return;
  }
  if (role === 'admin') {
    const adminCount = users.filter(u => u.role === 'admin').length;
    if (adminCount >= 2) {
      authMessage.textContent = 'Admin registration is limited to 2 accounts.';
      return;
    }
  }
  const newUser = { username, email, password, role };
  users.push(newUser);
  saveUsers();
  currentUser = { username, email, role };
  saveCurrentUser(currentUser);
  authMessage.textContent = '';
  renderApp();
}

function logoutUser() {
  currentUser = null;
  saveCurrentUser(null);
  renderApp();
}

function renderProducts(filter = 'all') {
  const visibleProducts = filter === 'all' ? products : products.filter(item => item.category === filter);
  productGrid.innerHTML = visibleProducts.map(product => `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}" />
      <h4>${product.name}</h4>
      <p>${product.description}</p>
      <div class="product-meta">
        <span>M${product.price.toLocaleString()}</span>
        <span>${product.stock} in stock</span>
      </div>
      <button class="btn btn-primary" data-action="add-to-cart" data-id="${product.id}" ${product.stock === 0 ? 'disabled' : ''}>Add to cart</button>
    </article>`).join('');
  productGrid.querySelectorAll('[data-action="add-to-cart"]').forEach(button => {
    button.addEventListener('click', () => addToCart(button.dataset.id));
  });
}

function renderAdminPanel() {
  const userCount = users.filter(user => user.role === 'user').length;
  const adminCount = users.filter(user => user.role === 'admin').length;
  const productCount = products.length;
  document.getElementById('summary-users').textContent = userCount;
  document.getElementById('summary-admins').textContent = adminCount;
  document.getElementById('summary-products').textContent = productCount;
  adminProductList.innerHTML = products.map(product => `
    <article class="admin-product">
      <img src="${product.image}" alt="${product.name}" />
      <div class="product-meta">
        <span>${product.name}</span>
        <span>M${product.price.toLocaleString()}</span>
      </div>
      <p>${product.description}</p>
      <p><strong>Category:</strong> ${capitalize(product.category)} • <strong>Stock:</strong> ${product.stock}</p>
      <button class="btn btn-secondary" data-action="edit-product" data-id="${product.id}">Edit</button>
      <button class="btn btn-danger" data-action="delete-product" data-id="${product.id}">Delete</button>
    </article>`).join('');
  adminProductList.querySelectorAll('[data-action="edit-product"]').forEach(button => {
    button.addEventListener('click', () => loadProductForEdit(button.dataset.id));
  });
  adminProductList.querySelectorAll('[data-action="delete-product"]').forEach(button => {
    button.addEventListener('click', () => deleteProduct(button.dataset.id));
  });
  renderUserList();
  renderOrderPanel();
}

function renderUserList() {
  if (users.length === 0) {
    adminUserList.innerHTML = '<p class="small-text">No users registered.</p>';
    return;
  }
  adminUserList.innerHTML = users.map(user => `
    <div class="user-item">
      <div class="user-info">
        <span class="user-name">${user.username}</span>
        <span class="user-email">${user.email}</span>
        <span class="user-role" data-role="${user.role}">${capitalize(user.role)}</span>
      </div>
      <button class="btn btn-danger btn-small" data-action="delete-user" data-email="${user.email}">Delete</button>
    </div>`).join('');
  adminUserList.querySelectorAll('[data-action="delete-user"]').forEach(button => {
    button.addEventListener('click', () => deleteUser(button.dataset.email));
  });
}

function deleteUser(email) {
  const index = users.findIndex(u => u.email === email);
  if (index < 0) return;
  const user = users[index];
  if (confirm(`Delete user ${user.username}? This action cannot be undone.`)) {
    users.splice(index, 1);
    saveUsers();
    renderAdminPanel();
    adminMessage.textContent = `User ${user.username} has been deleted.`;
  }
}

function renderOrderPanel() {
  if (orders.length === 0) {
    adminOrderList.innerHTML = '<p class="small-text">No orders have been placed yet.</p>';
    adminNotificationsPanel.innerHTML = '<p>No recent purchases.</p>';
    return;
  }
  const recent = orders.slice(0, 5);
  adminOrderList.innerHTML = recent.map(order => {
    const createdAt = new Date(order.createdAt).toLocaleString();
    return `
      <article class="order-card">
        <div class="product-meta">
          <span>${order.buyer}</span>
          <span>M${order.total.toLocaleString()}</span>
        </div>
        <p>${order.items.length} item(s) • ${createdAt}</p>
        <p>${order.paymentMethod} • ${order.status}</p>
      </article>`;
  }).join('');
  const lastOrder = orders[0];
  adminNotificationsPanel.innerHTML = `<p><strong>Latest sale:</strong> ${lastOrder.buyer} paid M${lastOrder.total.toLocaleString()} for ${lastOrder.items.length} item(s).</p>`;
}

function addToCart(productId) {
  if (!currentUser || currentUser.role !== 'user') {
    authMessage.textContent = 'Please sign in as a user to add items to the cart.';
    return;
  }
  authMessage.textContent = '';
  const cartKeyName = cartKey();
  if (!cartKeyName) {
    setCartMessage('Unable to access cart. Please refresh the page.', 'error');
    return;
  }
  const cart = loadCart(cartKeyName);
  if (!cart) return;
  const product = products.find(item => item.id === productId);
  if (!product || product.stock === 0) {
    setCartMessage('This product is unavailable right now.', 'error');
    return;
  }
  const existing = cart.find(line => line.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
  }
  saveCart(cartKeyName, cart);
  renderCart();
  panelCart.classList.remove('hidden');
  setCartMessage('');
}

function renderCart() {
  if (!currentUser || currentUser.role !== 'user') {
    cartItems.innerHTML = '<p class="small-text">Sign in as a user to build a cart.</p>';
    cartTotal.textContent = 'M0.00';
    setCartMessage('');
    return;
  }
  const cartKeyName = cartKey();
  const cart = cartKeyName ? loadCart(cartKeyName) : [];
  if (!cart) {
    cartItems.innerHTML = '<p class="small-text">Unable to load cart.</p>';
    cartTotal.textContent = 'M0.00';
    setCartMessage('Cart data is corrupted. Please refresh the page.', 'error');
    return;
  }
  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="small-text">Your cart is empty.</p>';
    cartTotal.textContent = 'M0.00';
    setCartMessage('');
    return;
  }
  let total = 0;
  cartItems.innerHTML = cart.map(item => {
    const lineTotal = item.price * item.qty;
    total += lineTotal;
    return `
      <div class="cart-item">
        <div class="item-row">
          <span>${item.name}</span>
          <strong>M${lineTotal.toLocaleString()}</strong>
        </div>
        <div class="item-row">
          <small>Qty: ${item.qty}</small>
          <button class="btn btn-danger" data-action="remove-cart" data-id="${item.id}">Remove</button>
        </div>
      </div>`;
  }).join('');
  cartTotal.textContent = `M${total.toLocaleString()}`;
  cartItems.querySelectorAll('[data-action="remove-cart"]').forEach(button => {
    button.addEventListener('click', () => removeCartItem(button.dataset.id));
  });
}

function removeCartItem(productId) {
  const cartKeyName = cartKey();
  if (!cartKeyName) {
    setCartMessage('Unable to update cart.', 'error');
    return;
  }
  const cart = loadCart(cartKeyName);
  if (!cart) return;
  const updated = cart.filter(item => item.id !== productId);
  saveCart(cartKeyName, updated);
  setCartMessage('');
  renderCart();
}

function setCartMessage(text, type) {
  if (!cartMessage) return;
  cartMessage.textContent = text;
  cartMessage.classList.toggle('success', type === 'success');
  cartMessage.classList.toggle('error', type === 'error');
}

function loadCart(cartKeyName) {
  try {
    const raw = localStorage.getItem(cartKeyName);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (error) {
    console.error('Cart parse error', error);
    setCartMessage('Cart data is corrupted. Please refresh the page.', 'error');
    return null;
  }
}

function saveCart(cartKeyName, cart) {
  try {
    localStorage.setItem(cartKeyName, JSON.stringify(cart));
  } catch (error) {
    console.error('Cart save error', error);
    setCartMessage('Unable to save cart. Please refresh the page.', 'error');
  }
}

function checkoutCart() {
  if (!currentUser || currentUser.role !== 'user') return;
  const cartKeyName = cartKey();
  if (!cartKeyName) {
    setCartMessage('Unable to access your cart. Please refresh the page.', 'error');
    return;
  }
  const cart = loadCart(cartKeyName);
  if (!cart) return;
  if (cart.length === 0) {
    setCartMessage('Your cart is empty. Add products before paying.', 'error');
    return;
  }
  const method = paymentMethodField.value;
  const name = paymentNameField.value.trim();
  const number = paymentNumberField.value.trim();
  const expiry = paymentExpiryField.value.trim();

  if (!name || !number || !expiry) {
    setCartMessage('Enter your payment details to complete purchase.', 'error');
    return;
  }
  if (!/^[0-9 ]{12,19}$/.test(number)) {
    setCartMessage('Please enter a valid card number.', 'error');
    return;
  }
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
    setCartMessage('Expiry date must be in MM/YY format.', 'error');
    return;
  }

  const outOfStock = cart.some(item => {
    const product = products.find(prod => prod.id === item.id);
    return !product || product.stock < item.qty;
  });
  if (outOfStock) {
    setCartMessage('One or more items in your cart are no longer available in the chosen quantity.', 'error');
    return;
  }

  try {
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const order = {
      id: `o${Date.now()}`,
      buyer: currentUser.username,
      email: currentUser.email,
      paymentMethod: method,
      total,
      items: cart.map(item => ({ id: item.id, name: item.name, qty: item.qty, price: item.price })),
      status: 'Completed',
      createdAt: new Date().toISOString()
    };
    orders.unshift(order);
    saveOrders();

    cart.forEach(item => {
      const product = products.find(prod => prod.id === item.id);
      if (product) {
        product.stock -= item.qty;
      }
    });
    saveProducts();

    saveCart(cartKeyName, []);
    renderProducts();
    renderCart();
    renderAdminPanel();
    setCartMessage(`Payment successful. M${total.toLocaleString()} charged.`, 'success');
    resetPaymentFields();
  } catch (error) {
    console.error(error);
    setCartMessage('Payment failed unexpectedly. Please try again.', 'error');
  }
}

function resetPaymentFields() {
  paymentMethodField.value = 'Card';
  paymentNameField.value = '';
  paymentNumberField.value = '';
  paymentExpiryField.value = '';
}

function handleSaveProduct(event) {
  event.preventDefault();
  const id = productIdField.value || `p${Date.now()}`;
  const product = {
    id,
    name: productNameField.value.trim(),
    category: productCategoryField.value,
    price: Number(productPriceField.value),
    stock: Number(productStockField.value),
    description: productDescriptionField.value.trim() || 'Elegant product description.',
    image: productImageField.value.trim() || 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80'
  };
  const existingIndex = products.findIndex(item => item.id === id);
  if (existingIndex >= 0) {
    products[existingIndex] = product;
    adminMessage.textContent = 'Product updated successfully.';
  } else {
    products.push(product);
    adminMessage.textContent = 'Product added successfully.';
  }
  saveProducts();
  renderProducts();
  renderAdminPanel();
  resetProductForm();
}

function loadProductForEdit(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;
  productIdField.value = product.id;
  productNameField.value = product.name;
  productCategoryField.value = product.category;
  productPriceField.value = product.price;
  productStockField.value = product.stock;
  productDescriptionField.value = product.description;
  productImageField.value = product.image;
  adminMessage.textContent = 'Edit the product details and save.';
}

function deleteProduct(productId) {
  const index = products.findIndex(item => item.id === productId);
  if (index < 0) return;
  products.splice(index, 1);
  saveProducts();
  renderProducts();
  renderAdminPanel();
  adminMessage.textContent = 'Product deleted successfully.';
}

function resetProductForm() {
  productIdField.value = '';
  productForm.reset();
  adminMessage.textContent = '';
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
