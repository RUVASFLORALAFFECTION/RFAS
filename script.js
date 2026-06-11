// Global cart state
let cart = JSON.parse(localStorage.getItem('ruvasCart')) || [];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Load cart from localStorage if on shop page
    if (document.getElementById('cart-items-preview')) {
        updateCartDisplay();
    }
});

// Scroll to section
function scrollToHome(event) {
    event.preventDefault();
    const homeSection = document.getElementById('home');
    if (homeSection) {
        homeSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Add product to cart
function addToCart(productName, price, quantity) {
    quantity = parseInt(quantity) || 1;
    
    if (quantity <= 0) {
        alert('Please select a valid quantity');
        return;
    }

    // Check if product already in cart
    const existingItem = cart.find(item => item.name === productName && item.type === 'preset');
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            name: productName,
            price: price,
            quantity: quantity,
            type: 'preset'
        });
    }

    // Save to localStorage
    localStorage.setItem('ruvasCart', JSON.stringify(cart));
    updateCartDisplay();
    alert(`${quantity}x ${productName} added to cart!`);
}

// Add custom order to cart
function addCustomOrderToCart() {
    const description = document.getElementById('custom-description').value.trim();
    const budget = document.getElementById('custom-budget').value.trim();

    if (!description) {
        alert('Please describe your custom order');
        return;
    }

    // Extract price from budget
    let price = 0;
    if (budget) {
        const match = budget.match(/\d+/);
        price = match ? parseInt(match[0]) : 0;
    }

    const customItem = {
        name: 'Custom Arrangement',
        description: description,
        budget: budget,
        price: price || 150,
        quantity: 1,
        type: 'custom'
    };

    // Check if custom order already exists
    const existingCustom = cart.find(item => item.type === 'custom' && item.description === description);
    
    if (!existingCustom) {
        cart.push(customItem);
        localStorage.setItem('ruvasCart', JSON.stringify(cart));
        updateCartDisplay();
        
        // Clear form
        document.getElementById('custom-description').value = '';
        document.getElementById('custom-budget').value = '';
        
        alert('Custom order added to cart!');
    } else {
        alert('This custom order is already in your cart');
    }
}

// Update cart display
function updateCartDisplay() {
    const previewContainer = document.getElementById('cart-items-preview');
    const fullContainer = document.getElementById('cart-items-full');
    const subtotalElem = document.getElementById('subtotal');
    const taxElem = document.getElementById('tax');
    const totalElem = document.getElementById('total');

    if (cart.length === 0) {
        if (previewContainer) {
            previewContainer.innerHTML = '<p class="empty-state">Your order is empty.</p><p class="empty-hint">Add flowers above to begin</p>';
        }
        if (fullContainer) {
            fullContainer.innerHTML = '<p class="empty-state">Your cart is empty</p>';
        }
        if (subtotalElem) {
            subtotalElem.textContent = '$0.00';
            taxElem.textContent = '$0.00';
            totalElem.textContent = '$0.00';
        }
        return;
    }

    let subtotal = 0;

    // Build cart HTML
    let cartHTML = '';
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        if (item.type === 'custom') {
            cartHTML += `
                <div class="cart-item-preview">
                    <h4>Custom Arrangement</h4>
                    <p>${item.description}</p>
                    <p style="margin-top: 0.3rem;">Qty: ${item.quantity}</p>
                </div>
            `;
        } else {
            cartHTML += `
                <div class="cart-item-preview">
                    <h4>${item.name}</h4>
                    <p>Qty: ${item.quantity}</p>
                </div>
            `;
        }
    });

    if (previewContainer) {
        previewContainer.innerHTML = cartHTML;
    }

    // Build full cart HTML
    let fullCartHTML = '';
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;

        if (item.type === 'custom') {
            fullCartHTML += `
                <div class="cart-item-full">
                    <div class="cart-item-details">
                        <h4>Custom Arrangement</h4>
                        <p>${item.description}</p>
                        <p style="margin-top: 0.3rem;">Qty: ${item.quantity}</p>
                    </div>
                    <div class="cart-item-actions">
                        <div class="cart-item-price">$${itemTotal.toFixed(2)}</div>
                        <button class="remove-item-btn" onclick="removeFromCart(${index})">Remove</button>
                    </div>
                </div>
            `;
        } else {
            fullCartHTML += `
                <div class="cart-item-full">
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <p>Qty: ${item.quantity}</p>
                    </div>
                    <div class="cart-item-actions">
                        <div class="cart-item-price">$${itemTotal.toFixed(2)}</div>
                        <button class="remove-item-btn" onclick="removeFromCart(${index})">Remove</button>
                    </div>
                </div>
            `;
        }
    });

    if (fullContainer) {
        fullContainer.innerHTML = fullCartHTML;
    }

    // Calculate totals
    const tax = subtotal * 0.10;
    const total = subtotal + tax;

    if (subtotalElem) {
        subtotalElem.textContent = `$${subtotal.toFixed(2)}`;
        taxElem.textContent = `$${tax.toFixed(2)}`;
        totalElem.textContent = `$${total.toFixed(2)}`;
    }
}

// Remove item from cart
function removeFromCart(index) {
    if (confirm('Remove this item from cart?')) {
        cart.splice(index, 1);
        localStorage.setItem('ruvasCart', JSON.stringify(cart));
        updateCartDisplay();
    }
}

// Finish order and open WhatsApp
function finishOrder() {
    if (cart.length === 0) {
        alert('Your cart is empty. Please add items before ordering.');
        return;
    }

    // Build WhatsApp message
    let message = 'Hello Ruvas Floral Affection, I would like to order:\n\n';
    let orderTotal = 0;

    cart.forEach(item => {
        if (item.type === 'custom') {
            message += `* Custom Arrangement: ${item.description}\n`;
            if (item.budget) {
                message += `  Budget: ${item.budget}\n`;
            }
        } else {
            message += `* ${item.quantity}x ${item.name} - $${(item.price * item.quantity).toFixed(2)}\n`;
        }
        orderTotal += item.price * item.quantity;
    });

    const tax = orderTotal * 0.10;
    const total = orderTotal + tax;

    message += `\nSubtotal: $${orderTotal.toFixed(2)}\n`;
    message += `Tax (10%): $${tax.toFixed(2)}\n`;
    message += `Total: $${total.toFixed(2)}\n\n`;
    message += 'Please provide delivery details and confirm availability.\n';
    message += 'Thank you!';

    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/263778957720?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappURL, '_blank');

    // Clear cart after order
    setTimeout(() => {
        cart = [];
        localStorage.removeItem('ruvasCart');
        updateCartDisplay();
        alert('Order sent! Your cart has been cleared.');
    }, 500);
}

// Update quantity input
function updateQuantity(inputElement) {
    let value = parseInt(inputElement.value);
    if (value < 1) inputElement.value = 1;
    if (value > 100) inputElement.value = 100;
}