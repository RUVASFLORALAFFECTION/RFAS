// Product data
const products = [
    {
        id: 1,
        name: 'Personalised Rose Bouquet',
        price: 120,
        category: 'roses',
        image: 'https://images.unsplash.com/photo-1582794316265-e4e58f2c2f40?w=500&h=500&fit=crop',
        description: '50 premium red roses with your custom initial spelled in white roses. Beautifully wrapped in white paper.'
    },
    {
        id: 2,
        name: 'Luxury Rose Bouquet',
        price: 150,
        category: 'roses',
        image: 'https://images.unsplash.com/photo-1586895099985-87d6d1891dbc?w=500&h=500&fit=crop',
        description: '50+ deep red roses wrapped in signature black organza. The ultimate romantic statement.'
    },
    {
        id: 3,
        name: 'Mixed Flowers',
        price: 135,
        category: 'mixed',
        image: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=500&h=500&fit=crop',
        description: 'Stunning mix of seasonal flowers in elegant arrangement with complementary greenery.'
    },
    {
        id: 4,
        name: 'Rose & Chocolate Heart Box',
        price: 200,
        category: 'mixed',
        image: 'https://images.unsplash.com/photo-1599599810694-b3fa29e60252?w=500&h=500&fit=crop',
        description: 'Premium roses + Ferrero Rocher gift set arranged in a luxury heart-shaped box.'
    },
    {
        id: 5,
        name: 'Money Bouquet',
        price: 180,
        category: 'money',
        image: 'https://images.unsplash.com/photo-1542895247-59e8b1c60c47?w=500&h=500&fit=crop',
        description: 'The bouquet that gives back - luxury red roses artfully arranged with premium currency notes.'
    },
    {
        id: 6,
        name: 'Pink & White Romance',
        price: 140,
        category: 'mixed',
        image: 'https://images.unsplash.com/photo-1541241527-3004b7be0ffd?w=500&h=500&fit=crop',
        description: 'Elegant combination of pink and white roses with premium white lilies and greenery.'
    }
];

let currentFilter = 'all';

// Load products on page load
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('products-grid')) {
        loadProducts();
    }
});

// Filter products
function filterProducts(category) {
    currentFilter = category;
    
    // Update button states
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    loadProducts();
}

// Load and display products
function loadProducts() {
    const productsGrid = document.getElementById('products-grid');
    
    if (!productsGrid) return;
    
    let productsHTML = '';
    
    const filteredProducts = currentFilter === 'all' 
        ? products 
        : products.filter(p => p.category === currentFilter);
    
    if (filteredProducts.length === 0) {
        productsHTML = '<p style="grid-column: 1/-1; text-align: center; color: #999;">No products found in this category.</p>';
    } else {
        filteredProducts.forEach(product => {
            productsHTML += `
                <div class="product-card">
                    <div class="product-image" style="background-image: url('${product.image}');">
                        <div class="product-category">${product.category.toUpperCase()}</div>
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-description">${product.description}</p>
                        <div class="product-price">$${product.price}</div>
                        
                        <div class="quantity-control">
                            <button class="qty-btn" onclick="decreaseQuantity(this)">−</button>
                            <input type="number" class="qty-input" value="1" min="1" max="100" onchange="updateQuantity(this)" onkeyup="updateQuantity(this)">
                            <button class="qty-btn" onclick="increaseQuantity(this)">+</button>
                        </div>
                        
                        <button class="add-to-order-btn" onclick="addProductToCart(this, '${product.name}', ${product.price})">ADD TO ORDER →</button>
                    </div>
                </div>
            `;
        });
    }
    
    productsGrid.innerHTML = productsHTML;
}

// Increase quantity
function increaseQuantity(btn) {
    const input = btn.previousElementSibling;
    input.value = Math.min(parseInt(input.value) + 1, 100);
}

// Decrease quantity
function decreaseQuantity(btn) {
    const input = btn.nextElementSibling;
    input.value = Math.max(parseInt(input.value) - 1, 1);
}

// Add product to cart with quantity
function addProductToCart(btn, productName, price) {
    const quantityInput = btn.previousElementSibling.querySelector('.qty-input');
    const quantity = parseInt(quantityInput.value);
    addToCart(productName, price, quantity);
    quantityInput.value = 1; // Reset quantity
}