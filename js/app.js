/**
 * SEN PHARMACIE - Logique partagée : panier, recherche, auth simulée
 */

// ===== Panier =====
function getCart() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || '[]');
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(medicamentId, quantity = 1) {
  const cart = getCart();
  const existing = cart.find(item => item.id === medicamentId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ id: medicamentId, quantity });
  }
  saveCart(cart);
  return cart;
}

function removeFromCart(medicamentId) {
  let cart = getCart().filter(item => item.id !== medicamentId);
  saveCart(cart);
  return cart;
}

function setCartQuantity(medicamentId, quantity) {
  if (quantity <= 0) return removeFromCart(medicamentId);
  const cart = getCart();
  const item = cart.find(i => i.id === medicamentId);
  if (item) item.quantity = quantity;
  saveCart(cart);
  return cart;
}

function clearCart() {
  saveCart([]);
}

function getCartTotal(medicaments) {
  const cart = getCart();
  return cart.reduce((total, item) => {
    const med = medicaments.find(m => m.id === item.id);
    return total + (med ? med.prix * item.quantity : 0);
  }, 0);
}

function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((s, i) => s + i.quantity, 0);
  const el = document.getElementById('cart-count');
  if (el) {
    el.textContent = count;
    el.style.display = count ? 'inline' : 'none';
  }
}

// ===== Utilisateur (simulation, à remplacer par BDD) =====
function getCurrentUser() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.USER) || 'null');
}

function setCurrentUser(user) {
  if (user) localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  else localStorage.removeItem(STORAGE_KEYS.USER);
}

function registerUser(nom, email, password, telephone, adresse) {
  const users = JSON.parse(localStorage.getItem('sen_pharmacie_users') || '[]');
  if (users.some(u => u.email === email)) return { ok: false, msg: 'Cet email est déjà utilisé.' };
  const user = {
    id: Date.now(),
    nom,
    email,
    telephone: telephone || '',
    adresse: adresse || '',
  };
  users.push({ ...user, mot_de_passe: password });
  localStorage.setItem('sen_pharmacie_users', JSON.stringify(users));
  setCurrentUser(user);
  return { ok: true, user };
}

function loginUser(email, password) {
  const users = JSON.parse(localStorage.getItem('sen_pharmacie_users') || '[]');
  const u = users.find(x => x.email === email && x.mot_de_passe === password);
  if (!u) return { ok: false, msg: 'Email ou mot de passe incorrect.' };
  const user = { id: u.id, nom: u.nom, email: u.email, telephone: u.telephone, adresse: u.adresse };
  setCurrentUser(user);
  return { ok: true, user };
}

function logout() {
  setCurrentUser(null);
  window.location.href = 'index.html';
}

// ===== Commandes (simulation) =====
function getOrders() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]');
}

function saveOrder(cartItems, total, user) {
  const orders = getOrders();
  const order = {
    id: Date.now(),
    user_id: user ? user.id : null,
    user_nom: user ? user.nom : 'Client visiteur',
    user_email: user ? user.email : '',
    user_telephone: user ? user.telephone : '',
    user_adresse: user ? user.adresse : '',
    items: cartItems,
    total,
    statut: 'En attente',
    date: new Date().toISOString(),
  };
  orders.push(order);
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  return order;
}

// ===== Recherche / filtre catalogue =====
function filterMedicaments(list, searchText, category) {
  let r = list;
  if (searchText && searchText.trim()) {
    const q = searchText.trim().toLowerCase();
    r = r.filter(m => 
      m.nom.toLowerCase().includes(q) || 
      (m.description && m.description.toLowerCase().includes(q)) ||
      (m.categorie && m.categorie.toLowerCase().includes(q))
    );
  }
  if (category && category !== 'Tous') {
    r = r.filter(m => m.categorie === category);
  }
  return r;
}

// Mise à jour du compteur panier et lien Connexion/Déconnexion
document.addEventListener('DOMContentLoaded', function () {
  if (typeof STORAGE_KEYS !== 'undefined') updateCartCount();
  var loginLink = document.getElementById('nav-login');
  if (loginLink) {
    var user = getCurrentUser();
    if (user) {
      loginLink.href = '#';
      loginLink.textContent = 'Déconnexion';
      loginLink.onclick = function (e) { e.preventDefault(); logout(); };
    } else {
      loginLink.href = 'login.html';
      loginLink.textContent = 'Connexion';
    }
  }
});
