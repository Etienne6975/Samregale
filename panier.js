// Load cart data
let cart = [];
let deliveryMode = 'standard';
let paymentMode = 'card';
let deliveryCost = 6.90;

// Animations au chargement
document.addEventListener('DOMContentLoaded', () => {
    // Animation d'entrée
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.6s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Check if user is logged in
function checkAuth() {
    const currentUser = JSON.parse(localStorage.getItem('samregale_current_user') || 'null');
    
    if (!currentUser || !currentUser.loggedIn) {
        // Animation avant redirection
        document.body.style.opacity = '0';
        
        setTimeout(() => {
            alert('⚠️ Vous devez être connecté pour finaliser votre commande !');
            window.location.href = 'login.html';
        }, 300);
        return false;
    }
    return true;
}

// Load cart from localStorage
function loadCart() {
    // Check authentication first
    if (!checkAuth()) {
        return;
    }
    
    try {
        const savedCart = localStorage.getItem('samregale_cart');
        if (savedCart) {
            cart = JSON.parse(savedCart);
        } else {
            // Si le panier est vide, rediriger vers l'accueil
            document.body.style.opacity = '0';
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 300);
        }
    } catch (e) {
        console.error('Cannot load cart');
        window.location.href = 'index.html';
    }
}

// Format price
function formatPrice(price) {
    return price.toFixed(2).replace('.', ',');
}

// Render order summary with animations
function renderOrderSummary() {
    const summaryItems = document.getElementById('summaryItems');
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Update delivery cost based on subtotal
    if (subtotal >= 60 && deliveryMode === 'standard') {
        deliveryCost = 0;
        const deliveryPrice = document.getElementById('deliveryPrice');
        if (deliveryPrice) {
            deliveryPrice.style.transition = 'all 0.4s ease';
            deliveryPrice.style.color = 'var(--success)';
            deliveryPrice.textContent = 'Gratuit 🎉';
        }
    } else if (deliveryMode === 'pickup') {
        deliveryCost = 0;
    } else if (deliveryMode === 'express') {
        deliveryCost = 12.90;
    } else {
        deliveryCost = 6.90;
    }
    
    const total = subtotal + deliveryCost;

    // Render items with animation
    summaryItems.innerHTML = cart.map((item, index) => `
        <div class="summary-item" style="animation: fadeInUp 0.4s ease ${index * 0.1}s backwards">
            <div class="summary-item-image" style="background-image: url('${item.image}')"></div>
            <div class="summary-item-details">
                <div class="summary-item-name">${item.name}</div>
                <div class="summary-item-quantity">Quantité: ${item.quantity}</div>
            </div>
            <div class="summary-item-price">${formatPrice(item.price * item.quantity)} €</div>
        </div>
    `).join('');

    // Update totals with animation
    const subtotalEl = document.getElementById('summarySubtotal');
    const shippingEl = document.getElementById('summaryShipping');
    const totalEl = document.getElementById('summaryTotal');
    
    if (subtotalEl) {
        subtotalEl.style.animation = 'pulse 0.5s ease';
        subtotalEl.textContent = `${formatPrice(subtotal)} €`;
    }
    
    if (shippingEl) {
        shippingEl.style.animation = 'pulse 0.5s ease';
        shippingEl.textContent = deliveryCost === 0 ? 'Gratuit 🎉' : `${formatPrice(deliveryCost)} €`;
    }
    
    if (totalEl) {
        totalEl.style.animation = 'pulse 0.5s ease';
        totalEl.textContent = `${formatPrice(total)} €`;
    }
}

// Handle delivery mode change with animations
function setupDeliveryMode() {
    const deliveryOptions = document.querySelectorAll('input[name="deliveryMode"]');
    const deliveryOptionLabels = document.querySelectorAll('.delivery-option');

    deliveryOptions.forEach((option, index) => {
        option.addEventListener('change', (e) => {
            deliveryMode = e.target.value;
            
            // Animation de sélection
            deliveryOptionLabels.forEach(label => {
                label.classList.remove('selected');
                label.style.transform = 'scale(1)';
            });
            
            deliveryOptionLabels[index].classList.add('selected');
            deliveryOptionLabels[index].style.transform = 'scale(0.98)';
            setTimeout(() => {
                deliveryOptionLabels[index].style.transform = 'scale(1)';
            }, 150);
            
            // Update summary
            renderOrderSummary();
            
            // Notification
            const optionName = deliveryOptionLabels[index].querySelector('.option-title').textContent;
            showNotification(`✅ ${optionName} sélectionné`);
        });
    });
}

// Handle payment mode change with animations
function setupPaymentMode() {
    const paymentOptions = document.querySelectorAll('input[name="paymentMode"]');
    const paymentOptionLabels = document.querySelectorAll('.payment-option');
    const cardForm = document.getElementById('cardForm');

    paymentOptions.forEach((option, index) => {
        option.addEventListener('change', (e) => {
            paymentMode = e.target.value;
            
            // Animation de sélection
            paymentOptionLabels.forEach(label => {
                label.classList.remove('selected');
                label.style.transform = 'scale(1)';
            });
            
            paymentOptionLabels[index].classList.add('selected');
            paymentOptionLabels[index].style.transform = 'scale(0.98)';
            setTimeout(() => {
                paymentOptionLabels[index].style.transform = 'scale(1)';
            }, 150);
            
            // Show/hide card form with animation
            if (paymentMode === 'card') {
                cardForm.style.display = 'block';
                cardForm.style.animation = 'slideDown 0.4s ease';
            } else {
                cardForm.style.opacity = '0';
                setTimeout(() => {
                    cardForm.style.display = 'none';
                    cardForm.style.opacity = '1';
                }, 300);
            }
            
            // Notification
            const optionName = paymentOptionLabels[index].querySelector('.payment-title').textContent;
            showNotification(`💳 ${optionName} sélectionné`);
        });
    });
}

// Format card number with spaces
function setupCardFormatting() {
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\s/g, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
            
            // Animation de validation
            if (value.length === 16) {
                e.target.style.borderColor = 'var(--success)';
                e.target.parentElement.classList.add('success');
            } else {
                e.target.style.borderColor = '';
                e.target.parentElement.classList.remove('success');
            }
        });
    }

    const cardExpiryInput = document.getElementById('cardExpiry');
    if (cardExpiryInput) {
        cardExpiryInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
            
            // Animation de validation
            if (value.length === 5) {
                e.target.style.borderColor = 'var(--success)';
                e.target.parentElement.classList.add('success');
            } else {
                e.target.style.borderColor = '';
                e.target.parentElement.classList.remove('success');
            }
        });
    }

    const cardCVVInput = document.getElementById('cardCVV');
    if (cardCVVInput) {
        cardCVVInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '').slice(0, 3);
            
            // Animation de validation
            if (e.target.value.length === 3) {
                e.target.style.borderColor = 'var(--success)';
                e.target.parentElement.classList.add('success');
            } else {
                e.target.style.borderColor = '';
                e.target.parentElement.classList.remove('success');
            }
        });
    }
}

// Show notification
function showNotification(message) {
    // Créer la notification si elle n'existe pas
    let notification = document.getElementById('checkout-notification');
    if (!notification) {
        notification = document.createElement('div');
        notification.id = 'checkout-notification';
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, var(--success), #27ae60);
            color: white;
            padding: 18px 25px;
            border-radius: 15px;
            box-shadow: 0 8px 25px rgba(39, 174, 96, 0.4);
            z-index: 2000;
            transform: translateX(400px);
            transition: transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            font-weight: 600;
            border: 2px solid rgba(255, 255, 255, 0.3);
        `;
        document.body.appendChild(notification);
    }
    
    notification.textContent = message;
    notification.style.transform = 'translateX(0)';
    
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
    }, 3000);
}

// Validate form with enhanced feedback
function validateForm() {
    const fields = {
        fullName: document.getElementById('fullName'),
        email: document.getElementById('email'),
        phone: document.getElementById('phone'),
        address: document.getElementById('address'),
        city: document.getElementById('city'),
        postalCode: document.getElementById('postalCode')
    };

    let isValid = true;
    
    // Reset all errors
    Object.values(fields).forEach(field => {
        if (field) {
            field.parentElement.classList.remove('error');
            field.style.borderColor = '';
        }
    });

    // Validate each field
    Object.entries(fields).forEach(([key, field]) => {
        if (field && !field.value.trim()) {
            isValid = false;
            field.parentElement.classList.add('error');
            field.style.borderColor = 'var(--danger)';
            field.style.animation = 'shake 0.5s ease';
        }
    });

    if (!isValid) {
        showNotification('⚠️ Veuillez remplir tous les champs obligatoires');
        return false;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(fields.email.value)) {
        fields.email.parentElement.classList.add('error');
        fields.email.style.borderColor = 'var(--danger)';
        fields.email.style.animation = 'shake 0.5s ease';
        showNotification('⚠️ Veuillez entrer une adresse email valide');
        return false;
    }

    // Validate phone
    const phoneRegex = /^[0-9\s+()-]{10,}$/;
    if (!phoneRegex.test(fields.phone.value)) {
        fields.phone.parentElement.classList.add('error');
        fields.phone.style.borderColor = 'var(--danger)';
        fields.phone.style.animation = 'shake 0.5s ease';
        showNotification('⚠️ Veuillez entrer un numéro de téléphone valide');
        return false;
    }

    const acceptTerms = document.getElementById('acceptTerms');
    if (!acceptTerms.checked) {
        acceptTerms.parentElement.style.animation = 'shake 0.5s ease';
        showNotification('⚠️ Veuillez accepter les conditions générales');
        return false;
    }

    // Validate card if payment by card
    if (paymentMode === 'card') {
        const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
        const cardExpiry = document.getElementById('cardExpiry').value;
        const cardCVV = document.getElementById('cardCVV').value;
        const cardName = document.getElementById('cardName').value.trim();

        if (!cardNumber || cardNumber.length !== 16) {
            document.getElementById('cardNumber').style.animation = 'shake 0.5s ease';
            showNotification('⚠️ Numéro de carte invalide');
            return false;
        }

        if (!cardExpiry || cardExpiry.length !== 5) {
            document.getElementById('cardExpiry').style.animation = 'shake 0.5s ease';
            showNotification('⚠️ Date d\'expiration invalide');
            return false;
        }

        if (!cardCVV || cardCVV.length !== 3) {
            document.getElementById('cardCVV').style.animation = 'shake 0.5s ease';
            showNotification('⚠️ CVV invalide');
            return false;
        }

        if (!cardName) {
            document.getElementById('cardName').style.animation = 'shake 0.5s ease';
            showNotification('⚠️ Nom sur la carte requis');
            return false;
        }
    }

    return true;
}

// Generate order number
function generateOrderNumber() {
    return 'CMD' + Date.now().toString().slice(-8);
}

// Calculate delivery date
function calculateDeliveryDate() {
    const today = new Date();
    let daysToAdd = 0;

    if (deliveryMode === 'express') {
        daysToAdd = 1;
    } else if (deliveryMode === 'standard') {
        daysToAdd = 3;
    } else if (deliveryMode === 'pickup') {
        daysToAdd = 1;
    }

    const deliveryDate = new Date(today);
    deliveryDate.setDate(today.getDate() + daysToAdd);

    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return deliveryDate.toLocaleDateString('fr-FR', options);
}

// Confirm order with enhanced animations
function confirmOrder() {
    // Check authentication again before confirming
    if (!checkAuth()) {
        return;
    }
    
    if (!validateForm()) {
        return;
    }

    const confirmBtn = document.getElementById('confirmOrderBtn');
    confirmBtn.disabled = true;
    confirmBtn.classList.add('loading');
    confirmBtn.textContent = '⏳ Traitement en cours...';

    // Simulate API call
    setTimeout(() => {
        const currentUser = JSON.parse(localStorage.getItem('samregale_current_user'));
        const orderNumber = generateOrderNumber();
        const email = document.getElementById('email').value;
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const total = subtotal + deliveryCost;

        // Show confirmation modal with animation
        document.getElementById('orderNumber').textContent = orderNumber;
        document.getElementById('orderEmail').textContent = email;
        document.getElementById('deliveryDate').textContent = calculateDeliveryDate();
        document.getElementById('orderTotal').textContent = `${formatPrice(total)} €`;

        const modal = document.getElementById('confirmationModal');
        modal.classList.add('show');
        modal.style.animation = 'fadeIn 0.4s ease';

        // Clear cart
        localStorage.removeItem('samregale_cart');

        // Save order to history with user info
        saveOrderToHistory({
            orderNumber,
            userName: currentUser.name,
            userEmail: currentUser.email,
            date: new Date().toISOString(),
            items: cart,
            total,
            deliveryMode,
            paymentMode,
            status: 'confirmed'
        });

        confirmBtn.disabled = false;
        confirmBtn.classList.remove('loading');
        confirmBtn.textContent = '🚀 Confirmer la commande';
        
        // Confetti effect (optional)
        createConfetti();
    }, 2000);
}

// Create confetti effect
function createConfetti() {
    const colors = ['#8ab446', '#2d5016', '#f4a261', '#e76f51'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                top: -10px;
                left: ${Math.random() * 100}%;
                opacity: 1;
                transform: rotate(${Math.random() * 360}deg);
                pointer-events: none;
                z-index: 9999;
                border-radius: 50%;
            `;
            document.body.appendChild(confetti);
            
            const animation = confetti.animate([
                { 
                    transform: `translateY(0) rotate(0deg)`,
                    opacity: 1
                },
                { 
                    transform: `translateY(${window.innerHeight + 20}px) rotate(${Math.random() * 720}deg)`,
                    opacity: 0
                }
            ], {
                duration: 2000 + Math.random() * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });
            
            animation.onfinish = () => confetti.remove();
        }, i * 30);
    }
}

// Save order to history
function saveOrderToHistory(order) {
    try {
        let orders = JSON.parse(localStorage.getItem('samregale_orders') || '[]');
        orders.push(order);
        localStorage.setItem('samregale_orders', JSON.stringify(orders));
    } catch (e) {
        console.error('Cannot save order to history');
    }
}

// Add input animation on focus
function setupInputAnimations() {
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', (e) => {
            e.target.parentElement.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 0 0 4px rgba(138, 180, 70, 0.15)';
        });
        
        input.addEventListener('blur', (e) => {
            e.target.parentElement.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '';
        });
    });
}

// Initialize
function init() {
    loadCart();
    renderOrderSummary();
    setupDeliveryMode();
    setupPaymentMode();
    setupCardFormatting();
    setupInputAnimations();

    // Setup confirm button
    const confirmBtn = document.getElementById('confirmOrderBtn');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', confirmOrder);
    }

    // Check if cart is empty
    if (cart.length === 0) {
        document.body.style.opacity = '0';
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 300);
        return;
    }
    
    // Display user info
    const currentUser = JSON.parse(localStorage.getItem('samregale_current_user'));
    if (currentUser) {
        // Pre-fill email if available
        const emailInput = document.getElementById('email');
        if (emailInput && currentUser.email) {
            emailInput.value = currentUser.email;
        }
        
        // Pre-fill name if available
        const fullNameInput = document.getElementById('fullName');
        if (fullNameInput && currentUser.name) {
            fullNameInput.value = currentUser.name;
        }
    }
    
    // Animation d'entrée des sections
    const sections = document.querySelectorAll('.checkout-section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        setTimeout(() => {
            section.style.transition = 'all 0.6s ease';
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, index * 150);
    });
}

// Run on page load
document.addEventListener('DOMContentLoaded', init);