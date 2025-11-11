// State management
let currentPage = 'products';
let selectedProduct = null;
let cart = [];

// DOM Elements
const navigation = document.getElementById('navigation');
const mainContent = document.getElementById('main-content');
const productsList = document.getElementById('products-list');
const productDetailContent = document.getElementById('product-detail-content');
const cartItems = document.getElementById('cart-items');
const orderSummary = document.getElementById('order-summary');
const totalAmount = document.getElementById('total-amount');
const cartBadge = document.getElementById('cart-badge');
const toastContainer = document.getElementById('toast-container');

// Toast notification system
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    toastContainer.appendChild(toast);

    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => toastContainer.removeChild(toast), 300);
    }, 3000);
}

// Navigation handling
navigation.addEventListener('click', (e) => {
    if (e.target.classList.contains('nav-item')) {
        e.preventDefault();
        const page = e.target.dataset.page;
        navigateToPage(page);
    }
});

function navigateToPage(page) {
    // Update navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-page="${page}"]`).classList.add('active');

    // Update page visibility
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
    });
    document.getElementById(page).classList.add('active');

    currentPage = page;
    updatePageContent();
}

// Products page
function displayProducts() {
    productsList.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-emoji">${product.emoji}</div>
            <h3>${product.name}</h3>
            <p class="price ${product.unit === 'lb' ? 'price-per-lb' : 'price-per-item'}">
                $${product.price.toFixed(2)}<span class="unit">/${product.unit}</span>
            </p>
            <input type="number" 
                   min="1" 
                   value="1" 
                   class="quantity-input" 
                   id="qty-${product.id}"
                   aria-label="Quantity for ${product.name}">
            <button class="button" onclick="addToCart(${product.id})" aria-label="Add ${product.name} to cart">
                Add to Cart
            </button>
            <button class="button" onclick="viewProductDetails(${product.id})" aria-label="View ${product.name} details">
                View Details
            </button>
        </div>
    `).join('');
}

// Product Details page
function viewProductDetails(productId) {
    selectedProduct = products.find(p => p.id === productId);
    productDetailContent.innerHTML = `
        <div class="product-card">
            <div class="product-emoji">${selectedProduct.emoji}</div>
            <h2>${selectedProduct.name}</h2>
            <p>${selectedProduct.description}</p>
            <p>$${selectedProduct.price.toFixed(2)}/${selectedProduct.unit}</p>
            <input type="number" min="1" value="1" class="quantity-input" id="detail-qty-${selectedProduct.id}">
            <button class="button" onclick="addToCartFromDetails(${selectedProduct.id})">Add to Cart</button>
        </div>
    `;
    navigateToPage('product-details');
}

// Shopping Cart functionality
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const quantity = parseInt(document.getElementById(`qty-${productId}`).value);
    updateCart(product, quantity);
}

function addToCartFromDetails(productId) {
    const product = products.find(p => p.id === productId);
    const quantity = parseInt(document.getElementById(`detail-qty-${productId}`).value);
    updateCart(product, quantity);
    navigateToPage('shopping-cart');
}

function updateCart(product, quantity) {
    const existingItem = cart.find(item => item.product.id === product.id);
    if (existingItem) {
        existingItem.quantity = quantity;
        showToast(`Updated ${product.name} quantity to ${quantity}`, 'info');
    } else {
        cart.push({ product, quantity });
        showToast(`Added ${product.name} to cart`, 'success');
    }
    updateCartCount();
    updatePageContent();
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems || '';
    cartBadge.style.display = totalItems ? 'inline-flex' : 'none';
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.product.id !== productId);
    updatePageContent();
}

function updateCartQuantity(productId, newQuantity) {
    const item = cart.find(item => item.product.id === productId);
    if (item) {
        item.quantity = parseInt(newQuantity);
        updatePageContent();
    }
}

// Cart display
function displayCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <span>${item.product.emoji} ${item.product.name}</span>
            <div>
                <input type="number" min="1" value="${item.quantity}" 
                       onchange="updateCartQuantity(${item.product.id}, this.value)"
                       class="quantity-input">
                <button class="button" onclick="removeFromCart(${item.product.id})">Remove</button>
            </div>
        </div>
    `).join('');
}

// Checkout display
function displayCheckout() {
    const total = calculateTotal();
    
    orderSummary.innerHTML = cart.map(item => `
        <div class="order-item">
            <span>${item.product.emoji} ${item.product.name} x${item.quantity}</span>
            <span>$${(item.product.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');

    totalAmount.innerHTML = `<h3>Total: $${total.toFixed(2)}</h3>`;
}

function calculateTotal() {
    return cart.reduce((total, item) => {
        return total + (item.product.price * item.quantity);
    }, 0);
}

// Event Listeners
document.getElementById('back-to-products').addEventListener('click', () => {
    navigateToPage('products');
});

document.getElementById('go-to-checkout').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty. Please add items before proceeding to checkout.');
        return;
    }
    navigateToPage('checkout');
});

document.getElementById('clear-cart').addEventListener('click', () => {
    const clearCart = () => {
        cart = [];
        updateCartCount();
        updatePageContent();
        showToast('Cart has been cleared', 'info');
    };
    
    showToast('Click again to confirm clearing the cart', 'info');
    const confirmTimeout = setTimeout(clearCart, 3000);
    
    document.getElementById('clear-cart').onclick = (e) => {
        e.preventDefault();
        clearTimeout(confirmTimeout);
        clearCart();
    };
    
    setTimeout(() => {
        document.getElementById('clear-cart').onclick = null;
    }, 3000);
});

document.getElementById('process-order').addEventListener('click', () => {
    const total = calculateTotal();
    const orderDetails = cart.map(item => `
        <div class="order-item">
            <span>${item.product.emoji} ${item.product.name} x${item.quantity}</span>
            <span>$${(item.product.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');

    document.getElementById('confirmation-details').innerHTML = `
        <div class="order-summary">
            ${orderDetails}
            <div class="total">
                <h3>Total Amount: $${total.toFixed(2)}</h3>
            </div>
        </div>
    `;

    cart = [];
    updateCartCount();
    navigateToPage('order-confirmation');
    showToast('Order processed successfully!', 'success');
});

// Update page content based on current page
function updatePageContent() {
    switch (currentPage) {
        case 'products':
            displayProducts();
            break;
        case 'shopping-cart':
            displayCart();
            break;
        case 'checkout':
            displayCheckout();
            break;
    }
}

// Initial setup
displayProducts();