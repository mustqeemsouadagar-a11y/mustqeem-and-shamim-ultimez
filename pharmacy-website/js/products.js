// Sample medicine database
const medicines = [
    {
        id: 1,
        name: "Paracetamol 500mg",
        price: 25.99,
        category: "Pain Relief",
        description: "Effective pain reliever and fever reducer",
        prescription: false,
        image: "paracetamol.jpg"
    },
    {
        id: 2,
        name: "Amoxicillin 250mg",
        price: 89.99,
        category: "Antibiotics",
        description: "Broad-spectrum antibiotic for bacterial infections",
        prescription: true,
        image: "amoxicillin.jpg"
    },
    {
        id: 3,
        name: "Cetirizine 10mg",
        price: 45.50,
        category: "Allergy",
        description: "Antihistamine for allergy relief",
        prescription: false,
        image: "cetirizine.jpg"
    },
    {
        id: 4,
        name: "Metformin 500mg",
        price: 65.00,
        category: "Diabetes",
        description: "Diabetes medication for blood sugar control",
        prescription: true,
        image: "metformin.jpg"
    },
    {
        id: 5,
        name: "Vitamin C 500mg",
        price: 35.99,
        category: "Vitamins",
        description: "Immune system booster and antioxidant",
        prescription: false,
        image: "vitamin-c.jpg"
    },
    {
        id: 6,
        name: "Ibuprofen 400mg",
        price: 55.00,
        category: "Pain Relief",
        description: "NSAID for pain and inflammation relief",
        prescription: false,
        image: "ibuprofen.jpg"
    }
];

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(productId) {
    const product = medicines.find(p => p.id === productId);
    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({...product, quantity: 1});
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        showNotification(`${product.name} added to cart!`);
    }
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        z-index: 1001;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Display featured products
function displayFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;

    const featured = medicines.slice(0, 6);
    
    container.innerHTML = featured.map(product => `
        <div class="product-card">
            <div class="product-image">
                <i class="fas fa-pills fa-3x"></i>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">₹${product.price.toFixed(2)}</p>
                <p class="product-description">${product.description}</p>
                ${product.prescription ? '<span class="prescription-badge">Prescription Required</span>' : ''}
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Search functionality
function searchMedicines(query) {
    query = query.toLowerCase();
    return medicines.filter(medicine => 
        medicine.name.toLowerCase().includes(query) ||
        medicine.category.toLowerCase().includes(query) ||
        medicine.description.toLowerCase().includes(query)
    );
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    displayFeaturedProducts();
    updateCartCount();
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const query = e.target.value;
            if (query.length > 2) {
                const results = searchMedicines(query);
                displaySearchResults(results);
            }
        });
    }
});

function displaySearchResults(results) {
    // This would typically show search results in a dropdown
    console.log('Search results:', results);
}

// Add CSS for prescription badge
const style = document.createElement('style');
style.textContent = `
    .prescription-badge {
        display: inline-block;
        background: #dc3545;
        color: white;
        padding: 0.25rem 0.5rem;
        border-radius: 3px;
        font-size: 0.75rem;
        margin-bottom: 0.5rem;
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
