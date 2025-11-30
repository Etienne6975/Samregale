// Products data
const products = [
    {
        id: 1,
        name: "Pommes de terre Bintje",
        producer: "Ferme Joos",
        price: 14.00,
        unit: "2,80 € / kg",
        image: "images/pommes-terre.jpg",
        bio: false,
        category: "legumes"
    },
    {
        id: 2,
        name: "Panier de saison Bio",
        producer: "Les Jardins de Gérard",
        price: 50.00,
        unit: "5,55 € / kg",
        image: "images/panier-bio.jpg",
        bio: true,
        category: "paniers"
    },
    {
        id: 3,
        name: "Tomates anciennes Bio",
        producer: "Les Jardins de Gérard",
        price: 23.90,
        unit: "7,96 € / kg",
        image: "images/tomates.jpg",
        bio: true,
        category: "legumes"
    },
    {
        id: 4,
        name: "Courgettes fraîches",
        producer: "Ferme des Petits Fruits",
        price: 5.50,
        unit: "5,50 € / kg",
        image: "images/courgettes.jpg",
        bio: true,
        category: "legumes"
    },
    {
        id: 5,
        name: "Carottes Bio",
        producer: "Maraîchage Local",
        price: 6.80,
        unit: "3,40 € / kg",
        image: "images/carrottes.jpg",
        bio: true,
        category: "legumes"
    },
    {
        id: 6,
        name: "Prunes de Provence",
        producer: "Vergers du Sud",
        price: 8.90,
        unit: "8,90 € / kg",
        image: "images/prunes.jpg",
        bio: false,
        category: "fruits"
    },
    {
        id: 7,
        name: "Agrumes Bio Assortiment",
        producer: "Citrus Bio",
        price: 18.50,
        unit: "6,17 € / kg",
        image: "images/orange.jpg",
        bio: true,
        category: "fruits"
    },
    {
        id: 8,
        name: "Oignons frais",
        producer: "Champs du Sud",
        price: 5.20,
        unit: "5,20 € / kg",
        image: "images/oignons.jpg",
        bio: true,
        category: "legumes"
    },
    {
        id: 9,
        name: "Panier de légumes Bio",
        producer: "Les Jardins de Gérard",
        price: 30.00,
        unit: "7,50 € / kg",
        image: "images/panier-legumes.jpg",
        bio: true,
        category: "paniers"
    }
];

// Cart state
let cart = [];
let filteredProducts = [...products];

// Animation au scroll du header
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Effet parallaxe sur la bannière promo
window.addEventListener('scroll', () => {
    const promoBanner = document.querySelector('.promo-banner');
    if (promoBanner) {
        const scrolled = window.pageYOffset;
        promoBanner.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Observer pour animer les éléments au scroll
const observeElements = () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.product-card, .category-item').forEach(el => {
        el.classList.add('fade-in-on-scroll');
        observer.observe(el);
    });
};

// Check if user is logged in and update header
function checkUserAuth() {
    const currentUser = JSON.parse(localStorage.getItem('samregale_current_user') || 'null');
    const loginBtn = document.querySelector('.login-btn');
    
    if (currentUser && currentUser.loggedIn && loginBtn) {
        // User is logged in - replace login button with user info
        const userMenu = document.createElement('div');
        userMenu.className = 'user-info';
        userMenu.innerHTML = `
            <span style="font-size: 20px;">👤</span>
            <span>${currentUser.name}</span>
            <button class="logout-btn" onclick="logout()">
                🚪
            </button>
        `;
        loginBtn.replaceWith(userMenu);
    }
}

// Logout function with animation
function logout() {
    if (confirm('Voulez-vous vraiment vous déconnecter ?')) {
        localStorage.removeItem('samregale_current_user');
        showNotification('👋 Vous êtes déconnecté !');
        setTimeout(() => {
            window.location.reload();
        }, 1000);
    }
}

// Load cart from localStorage on page load
function loadCart() {
    try {
        const savedCart = localStorage.getItem('samregale_cart');
        if (savedCart) {
            cart = JSON.parse(savedCart);
            updateCart();
        }
    } catch (e) {
        console.log('Cannot load cart from localStorage');
    }
}

// Save cart to localStorage
function saveCart() {
    try {
        localStorage.setItem('samregale_cart', JSON.stringify(cart));
    } catch (e) {
        console.log('Cannot save cart to localStorage');
    }
}

// Generate producer avatar
function generateProducerAvatar(name) {
    const colors = ['#2d5016', '#8ab446', '#f4a261', '#e76f51', '#264653'];
    const initial = name.charAt(0);
    const color = colors[name.length % colors.length];
    return `data:image/svg+xml,%3Csvg width='50' height='50' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='25' cy='25' r='25' fill='${encodeURIComponent(color)}'/%3E%3Ctext x='50%25' y='50%25' font-size='20' text-anchor='middle' dy='.35em' fill='white'%3E${initial}%3C/text%3E%3C/svg%3E`;
}

// Render products with stagger animation
function renderProducts(productsToRender = filteredProducts) {
    const grid = document.getElementById('productsGrid');
    grid.style.opacity = '0';
    
    setTimeout(() => {
        grid.innerHTML = productsToRender.map((product, index) => `
            <div class="product-card" style="animation-delay: ${index * 0.1}s; cursor: pointer;">
                <div class="product-image" 
                     style="background-image: url('${product.image}')"
                     onclick="window.location.href='detail.html?id=${product.id}'">
                    ${product.bio ? '<span class="bio-label">🌿 BIO</span>' : ''}
                    <div class="producer-badge" style="background-image: url('${generateProducerAvatar(product.producer)}')"></div>
                </div>
                <div class="product-info">
                    <div class="product-producer">${product.producer}</div>
                    <div class="product-name" onclick="window.location.href='detail.html?id=${product.id}'" style="cursor: pointer;">${product.name}</div>
                    <div class="product-price-row">
                        <div class="product-unit">${product.unit}</div>
                        <div class="product-price">${product.price.toFixed(2).replace('.', ',')} €</div>
                    </div>
                    <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id})">
                        🛒 Ajouter au panier
                    </button>
                </div>
            </div>
        `).join('');
        
        grid.style.opacity = '1';
        observeElements();
    }, 100);
}

// Add to cart with animation
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    // Animation du bouton
    const btn = event.target.closest('.add-to-cart-btn');
    if (btn) {
        btn.classList.add('loading');
        setTimeout(() => {
            btn.classList.remove('loading');
            updateCart();
            saveCart();
            showNotification(`✅ ${product.name} ajouté au panier !`);
            animateCartIcon();
        }, 500);
    } else {
        updateCart();
        saveCart();
        showNotification(`✅ ${product.name} ajouté au panier !`);
        animateCartIcon();
    }
}

// Animer l'icône du panier
function animateCartIcon() {
    const cartIcon = document.querySelector('.cart-icon');
    const cartCount = document.querySelector('.cart-count');
    
    if (cartIcon) {
        cartIcon.style.animation = 'none';
        setTimeout(() => {
            cartIcon.style.animation = 'cartSwing 0.5s ease';
        }, 10);
    }
    
    if (cartCount) {
        cartCount.style.animation = 'none';
        setTimeout(() => {
            cartCount.style.animation = 'bounceIn 0.5s ease';
        }, 10);
    }
}

// Update cart display
function updateCart() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    const cartTotal = document.getElementById('cartTotal');
    const cartCountEl = document.getElementById('cartCount');
    
    if (cartTotal) {
        cartTotal.style.animation = 'pulse 0.3s ease';
        cartTotal.textContent = `${total.toFixed(2).replace('.', ',')} €`;
    }
    
    if (cartCountEl) {
        cartCountEl.style.animation = 'pulse 0.3s ease';
        cartCountEl.textContent = count;
    }

    renderCartItems();
}

// Render cart items with animations
function renderCartItems() {
    const cartBody = document.getElementById('cartBody');
    
    if (cart.length === 0) {
        cartBody.innerHTML = `
            <div class="empty-cart-message">
                <div class="empty-cart-icon">🛒</div>
                <h3>Votre panier est vide</h3>
                <p>Découvrez nos délicieux produits bio !</p>
            </div>
        `;
        return;
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= 60 ? 0 : 6.90;
    const total = subtotal + shipping;

    cartBody.innerHTML = `
        ${cart.map((item, index) => `
            <div class="cart-item" style="animation: fadeInUp 0.3s ease ${index * 0.1}s backwards">
                <div class="cart-item-image" style="background-image: url('${item.image}')"></div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <div class="cart-item-producer">${item.producer}</div>
                    <div class="quantity-controls">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">−</button>
                        <input type="number" class="qty-input" value="${item.quantity}" readonly>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                </div>
                <div class="cart-item-total">${(item.price * item.quantity).toFixed(2).replace('.', ',')} €</div>
            </div>
        `).join('')}

        <div class="cart-summary">
            <div class="summary-row">
                <span>Sous-total:</span>
                <span>${subtotal.toFixed(2).replace('.', ',')} €</span>
            </div>
            <div class="summary-row">
                <span>Livraison:</span>
                <span>${shipping === 0 ? 'GRATUITE 🎉' : shipping.toFixed(2).replace('.', ',') + ' €'}</span>
            </div>
            ${shipping > 0 ? `
                <div style="margin: 15px 0; padding: 15px; background: linear-gradient(135deg, #fff3cd, #ffe6a7); border-radius: 10px; text-align: center; border: 2px solid #ffc107;">
                    <small style="font-weight: 600;">Plus que <strong style="color: #f4a261;">${(60 - subtotal).toFixed(2).replace('.', ',')} €</strong> pour la livraison gratuite ! 🚚</small>
                </div>
            ` : ''}
            <div class="summary-row total">
                <span>Total:</span>
                <span>${total.toFixed(2).replace('.', ',')} €</span>
            </div>
            <button class="checkout-btn" onclick="checkout()">🚀 Commander maintenant</button>
        </div>
    `;
}

// Update quantity with animation
function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        if (confirm('Voulez-vous retirer cet article du panier ?')) {
            cart = cart.filter(item => item.id !== productId);
            showNotification('🗑️ Article retiré du panier');
        } else {
            return;
        }
    } else {
        const item = cart.find(item => item.id === productId);
        if (item) item.quantity = newQuantity;
    }
    updateCart();
    saveCart();
}

// Show notification with animation
function showNotification(message) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Checkout - WITH AUTHENTICATION CHECK
function checkout() {
    // Check if cart is not empty
    if (cart.length === 0) {
        showNotification('⚠️ Votre panier est vide !');
        return;
    }
    
    // Check if user is logged in
    const currentUser = JSON.parse(localStorage.getItem('samregale_current_user') || 'null');
    
    if (!currentUser || !currentUser.loggedIn) {
        if (confirm('🔒 Vous devez être connecté pour commander.\n\nVoulez-vous vous connecter maintenant ?')) {
            // Save cart before redirecting
            saveCart();
            window.location.href = 'login.html';
        }
        return;
    }
    
    // Save cart before redirecting
    saveCart();
    
    // Add loading effect
    const checkoutBtn = event.target;
    checkoutBtn.classList.add('loading');
    checkoutBtn.textContent = '⏳ Préparation...';
    
    setTimeout(() => {
        window.location.href = 'panier.html';
    }, 800);
}

// Event listeners
document.getElementById('cartBtn').addEventListener('click', (e) => {
    e.preventDefault();
    const modal = document.getElementById('cartModal');
    modal.style.display = 'flex';
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
});

document.getElementById('closeCart').addEventListener('click', () => {
    const modal = document.getElementById('cartModal');
    modal.style.opacity = '0';
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
});

document.getElementById('cartModal').addEventListener('click', (e) => {
    if (e.target.id === 'cartModal') {
        const modal = document.getElementById('cartModal');
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
});

// Search functionality with debounce
let searchTimeout;
document.getElementById('searchInput').addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    const searchTerm = e.target.value.toLowerCase();
    
    searchTimeout = setTimeout(() => {
        filteredProducts = products.filter(p => 
            p.name.toLowerCase().includes(searchTerm) || 
            p.producer.toLowerCase().includes(searchTerm)
        );
        renderProducts();
        
        if (searchTerm && filteredProducts.length === 0) {
            showNotification('😕 Aucun produit trouvé');
        }
    }, 300);
});

// Sort functionality with animation
document.getElementById('sortSelect').addEventListener('change', (e) => {
    const sortBy = e.target.value;
    
    switch(sortBy) {
        case 'price-asc':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        default:
            filteredProducts = [...products];
    }
    renderProducts();
    showNotification(`📊 Produits triés par ${e.target.options[e.target.selectedIndex].text}`);
});

// Bio filter with animation
let bioFilterActive = false;
document.getElementById('bioFilter').addEventListener('click', function() {
    bioFilterActive = !bioFilterActive;
    
    this.style.transform = 'scale(0.9)';
    setTimeout(() => {
        this.style.transform = 'scale(1)';
    }, 100);
    
    if (bioFilterActive) {
        this.style.background = 'var(--primary)';
        filteredProducts = products.filter(p => p.bio);
        showNotification('🌿 Filtré: Produits BIO uniquement');
    } else {
        this.style.background = 'var(--success)';
        filteredProducts = [...products];
        showNotification('📦 Tous les produits affichés');
    }
    renderProducts();
});

// Promo filter
let promoFilterActive = false;
const promoFilter = document.getElementById('promoFilter');
if (promoFilter) {
    promoFilter.addEventListener('click', function() {
        promoFilterActive = !promoFilterActive;
        
        this.style.transform = 'scale(0.9)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 100);
        
        if (promoFilterActive) {
            // Simuler des produits en promo
            showNotification('🏷️ Aucune promo disponible pour le moment');
        }
    });
}

// Category filter with animation
document.querySelectorAll('.category-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const category = item.dataset.category;
        
        // Animation de clic
        item.style.transform = 'scale(0.95)';
        setTimeout(() => {
            item.style.transform = '';
        }, 150);
        
        if (category === 'paniers') {
            filteredProducts = products.filter(p => p.category === 'paniers');
        } else if (category === 'legumes') {
            filteredProducts = products.filter(p => p.category === 'legumes');
        } else if (category === 'fruits') {
            filteredProducts = products.filter(p => p.category === 'fruits');
        }
        
        renderProducts();
        showNotification(`📦 Filtré par: ${item.querySelector('span').textContent}`);
        
        // Scroll vers les produits
        document.querySelector('.products-section').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    });
});

// Smooth scroll for all links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K pour ouvrir la recherche
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('searchInput').focus();
    }
    
    // Echap pour fermer le modal du panier
    if (e.key === 'Escape') {
        const modal = document.getElementById('cartModal');
        if (modal.style.display === 'flex') {
            modal.style.opacity = '0';
            setTimeout(() => {
                modal.style.display = 'none';
            }, 300);
        }
    }
});

// Initialize
function init() {
    checkUserAuth();
    loadCart();
    renderProducts();
    observeElements();
    
    // Animation d'entrée
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
}

// Run on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}