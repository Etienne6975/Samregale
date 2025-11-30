// Products data (same as in script.js)
const products = [
    {
        id: 1,
        name: "Pommes de terre Bintje",
        producer: "Ferme Joos",
        price: 14.00,
        unit: "2,80 € / kg",
        image: "images/pommes-terre.jpg",
        bio: false,
        category: "legumes",
        images: [
            "images/pommes-terre.jpg",
            "images/pommes-terre.jpg",
            "images/pommes-terre.jpg",
            "images/pommes-terre.jpg"
        ]
    },
    {
        id: 2,
        name: "Panier de saison Bio",
        producer: "Les Jardins de Gérard",
        price: 50.00,
        unit: "5,55 € / kg",
        image: "images/panier-bio.jpg",
        bio: true,
        category: "paniers",
        images: [
            "images/panier-bio.jpg",
            "images/panier-bio.jpg",
            "images/panier-bio.jpg",
            "images/panier-bio.jpg"
        ]
    },
    {
        id: 3,
        name: "Tomates anciennes Bio",
        producer: "Les Jardins de Gérard",
        price: 23.90,
        unit: "7,96 € / kg",
        image: "images/tomates.jpg",
        bio: true,
        category: "legumes",
        images: [
            "images/tomates.jpg",
            "images/tomates.jpg",
            "images/tomates.jpg",
            "images/tomates.jpg"
        ]
    },
    {
        id: 4,
        name: "Courgettes fraîches",
        producer: "Ferme des Petits Fruits",
        price: 5.50,
        unit: "5,50 € / kg",
        image: "images/courgettes.jpg",
        bio: true,
        category: "legumes",
        images: [
            "images/courgettes.jpg",
            "images/courgettes.jpg",
            "images/courgettes.jpg",
            "images/courgettes.jpg"
        ]
    },
    {
        id: 5,
        name: "Carottes Bio",
        producer: "Maraîchage Local",
        price: 6.80,
        unit: "3,40 € / kg",
        image: "images/carrottes.jpg",
        bio: true,
        category: "legumes",
        images: [
            "images/carrottes.jpg",
            "images/carrottes.jpg",
            "images/carrottes.jpg",
            "images/carrottes.jpg"
        ]
    },
    {
        id: 6,
        name: "Prunes de Provence",
        producer: "Vergers du Sud",
        price: 8.90,
        unit: "8,90 € / kg",
        image: "images/prunes.jpg",
        bio: false,
        category: "fruits",
        images: [
            "images/prunes.jpg",
            "images/prunes.jpg",
            "images/prunes.jpg",
            "images/prunes.jpg"
        ]
    },
    {
        id: 7,
        name: "Agrumes Bio Assortiment",
        producer: "Citrus Bio",
        price: 18.50,
        unit: "6,17 € / kg",
        image: "images/orange.jpg",
        bio: true,
        category: "fruits",
        images: [
            "images/orange.jpg",
            "images/orange.jpg",
            "images/orange.jpg",
            "images/orange.jpg"
        ]
    },
    {
        id: 8,
        name: "Oignons frais",
        producer: "Champs du Sud",
        price: 5.20,
        unit: "5,20 € / kg",
        image: "images/oignons.jpg",
        bio: true,
        category: "legumes",
        images: [
            "images/oignons.jpg",
            "images/oignons.jpg",
            "images/oignons.jpg",
            "images/oignons.jpg"
        ]
    },
    {
        id: 9,
        name: "Panier de légumes Bio",
        producer: "Les Jardins de Gérard",
        price: 30.00,
        unit: "7,50 € / kg",
        image: "images/panier-legumes.jpg",
        bio: true,
        category: "paniers",
        images: [
            "images/panier-legumes.jpg",
            "images/panier-legumes.jpg",
            "images/panier-legumes.jpg",
            "images/panier-legumes.jpg"
        ]
    }
];

// Cart state
let cart = [];
let currentProduct = null;

// Generate producer avatar
function generateProducerAvatar(name) {
    const colors = ['#2d5016', '#8ab446', '#f4a261', '#e76f51', '#264653'];
    const initial = name.charAt(0);
    const color = colors[name.length % colors.length];
    return `data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='30' cy='30' r='30' fill='${encodeURIComponent(color)}'/%3E%3Ctext x='50%25' y='50%25' font-size='28' text-anchor='middle' dy='.35em' fill='white' font-weight='bold'%3E${initial}%3C/text%3E%3C/svg%3E`;
}

// Get product ID from URL
function getProductIdFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    return parseInt(urlParams.get('id')) || 1;
}

// Load product details
function loadProductDetails() {
    const productId = getProductIdFromUrl();
    currentProduct = products.find(p => p.id === productId);
    
    if (!currentProduct) {
        window.location.href = 'index.html';
        return;
    }

    // Update page title
    document.title = `${currentProduct.name} - Sam'Régale`;

    // Update breadcrumb
    document.getElementById('productCategory').textContent = getCategoryName(currentProduct.category);
    document.getElementById('productBreadcrumbName').textContent = currentProduct.name;

    // Update main image
    const mainImage = document.getElementById('mainImage');
    mainImage.style.backgroundImage = `url('${currentProduct.image}')`;

    // Show bio badge if bio
    if (currentProduct.bio) {
        document.getElementById('bioBadge').style.display = 'block';
    }

    // Update thumbnails
    const thumbnails = document.getElementById('thumbnails');
    thumbnails.innerHTML = currentProduct.images.map((img, index) => `
        <div class="thumbnail ${index === 0 ? 'active' : ''}" 
             style="background-image: url('${img}')"
             onclick="changeMainImage('${img}', ${index})">
        </div>
    `).join('');

    // Update producer info
    const producerAvatar = document.getElementById('producerAvatar');
    producerAvatar.textContent = currentProduct.producer.charAt(0);
    document.getElementById('producerName').textContent = currentProduct.producer;

    // Update product info
    document.getElementById('productTitle').textContent = currentProduct.name;
    document.getElementById('productPrice').textContent = `${currentProduct.price.toFixed(2).replace('.', ',')} €`;
    document.getElementById('unitPrice').textContent = currentProduct.unit;

    // Load related products
    loadRelatedProducts();
}

// Get category name
function getCategoryName(category) {
    const categories = {
        'legumes': 'Légumes',
        'fruits': 'Fruits',
        'paniers': 'Paniers'
    };
    return categories[category] || 'Produits';
}

// Change main image
function changeMainImage(imageUrl, index) {
    const mainImage = document.getElementById('mainImage');
    mainImage.style.backgroundImage = `url('${imageUrl}')`;
    
    // Update active thumbnail
    document.querySelectorAll('.thumbnail').forEach((thumb, i) => {
        thumb.classList.toggle('active', i === index);
    });
}

// Quantity controls
function increaseQuantity() {
    const input = document.getElementById('quantity');
    if (parseInt(input.value) < parseInt(input.max)) {
        input.value = parseInt(input.value) + 1;
    }
}

function decreaseQuantity() {
    const input = document.getElementById('quantity');
    if (parseInt(input.value) > parseInt(input.min)) {
        input.value = parseInt(input.value) - 1;
    }
}

// Add to cart from detail page
function addToCartDetail() {
    const quantity = parseInt(document.getElementById('quantity').value);
    const existingItem = cart.find(item => item.id === currentProduct.id);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...currentProduct, quantity: quantity });
    }

    saveCart();
    updateCart();
    showNotification(`✅ ${quantity}x ${currentProduct.name} ajouté au panier !`);
    
    // Animation du bouton
    const btn = document.getElementById('addToCartBtn');
    btn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        btn.style.transform = 'scale(1)';
    }, 200);
    
    // Reset quantity
    document.getElementById('quantity').value = 1;
}

// Wishlist toggle
const wishlistBtn = document.getElementById('wishlistBtn');
if (wishlistBtn) {
    wishlistBtn.addEventListener('click', function() {
        this.classList.toggle('active');
        if (this.classList.contains('active')) {
            this.innerHTML = '❤️';
            showNotification('❤️ Ajouté aux favoris');
        } else {
            this.innerHTML = '♡';
            showNotification('♡ Retiré des favoris');
        }
    });
}

// Tabs functionality
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const targetTab = this.dataset.tab;
        
        // Remove active class from all tabs
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        // Add active class to clicked tab
        this.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
    });
});

// Load related products
function loadRelatedProducts() {
    const relatedProducts = products
        .filter(p => p.id !== currentProduct.id && p.category === currentProduct.category)
        .slice(0, 4);
    
    const relatedGrid = document.getElementById('relatedProducts');
    relatedGrid.innerHTML = relatedProducts.map(product => `
        <div class="product-card" onclick="window.location.href='detail.html?id=${product.id}'" style="cursor: pointer;">
            <div class="product-image" style="background-image: url('${product.image}')">
                ${product.bio ? '<span class="bio-label">🌿 BIO</span>' : ''}
                <div class="producer-badge" style="background-image: url('${generateProducerAvatar(product.producer)}')"></div>
            </div>
            <div class="product-info">
                <div class="product-producer">${product.producer}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-price-row">
                    <div class="product-unit">${product.unit}</div>
                    <div class="product-price">${product.price.toFixed(2).replace('.', ',')} €</div>
                </div>
                <button class="add-to-cart-btn" onclick="event.stopPropagation(); quickAddToCart(${product.id})">
                    🛒 Ajouter au panier
                </button>
            </div>
        </div>
    `).join('');
}

// Quick add to cart from related products
function quickAddToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCart();
    showNotification(`✅ ${product.name} ajouté au panier !`);
}

// Save cart to localStorage
function saveCart() {
    try {
        localStorage.setItem('samregale_cart', JSON.stringify(cart));
    } catch (e) {
        console.log('Cannot save cart to localStorage');
    }
}

// Load cart from localStorage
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

// Update cart display
function updateCart() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    const cartTotal = document.getElementById('cartTotal');
    const cartCountEl = document.getElementById('cartCount');
    
    if (cartTotal) {
        cartTotal.textContent = `${total.toFixed(2).replace('.', ',')} €`;
    }
    
    if (cartCountEl) {
        cartCountEl.textContent = count;
    }

    renderCartItems();
}

// Render cart items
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
        ${cart.map(item => `
            <div class="cart-item">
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

// Update quantity in cart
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

// Checkout
function checkout() {
    if (cart.length === 0) {
        showNotification('⚠️ Votre panier est vide !');
        return;
    }
    
    const currentUser = JSON.parse(localStorage.getItem('samregale_current_user') || 'null');
    
    if (!currentUser || !currentUser.loggedIn) {
        if (confirm('🔒 Vous devez être connecté pour commander.\n\nVoulez-vous vous connecter maintenant ?')) {
            saveCart();
            window.location.href = 'login.html';
        }
        return;
    }
    
    saveCart();
    window.location.href = 'panier.html';
}

// Show notification
function showNotification(message) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Cart modal
const cartBtn = document.getElementById('cartBtn');
if (cartBtn) {
    cartBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const modal = document.getElementById('cartModal');
        modal.style.display = 'flex';
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 10);
    });
}

const closeCart = document.getElementById('closeCart');
if (closeCart) {
    closeCart.addEventListener('click', () => {
        const modal = document.getElementById('cartModal');
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    });
}

const cartModal = document.getElementById('cartModal');
if (cartModal) {
    cartModal.addEventListener('click', (e) => {
        if (e.target.id === 'cartModal') {
            const modal = document.getElementById('cartModal');
            modal.style.opacity = '0';
            setTimeout(() => {
                modal.style.display = 'none';
            }, 300);
        }
    });
}

// Check if user is logged in and update header
function checkUserAuth() {
    const currentUser = JSON.parse(localStorage.getItem('samregale_current_user') || 'null');
    const loginBtn = document.querySelector('.login-btn');
    
    if (currentUser && currentUser.loggedIn && loginBtn) {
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

// Logout function
function logout() {
    if (confirm('Voulez-vous vraiment vous déconnecter ?')) {
        localStorage.removeItem('samregale_current_user');
        showNotification('👋 Vous êtes déconnecté !');
        setTimeout(() => {
            window.location.reload();
        }, 1000);
    }
}

// Add to cart button event
const addToCartBtn = document.getElementById('addToCartBtn');
if (addToCartBtn) {
    addToCartBtn.addEventListener('click', addToCartDetail);
}

// Initialize
function init() {
    checkUserAuth();
    loadCart();
    loadProductDetails();
    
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