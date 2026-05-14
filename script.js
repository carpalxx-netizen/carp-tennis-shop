// Produits disponibles en boutique publique
const publicProducts = [
    {
        id: 1,
        name: "Raquette Storm Blue",
        description: "Raquette légère et réactive avec grip confortable",
        price: 189.99,
        icon: "🎾"
    },
    {
        id: 2,
        name: "Raquette Dragon Fire",
        description: "Design agressif pour les joueurs compétitifs",
        price: 229.99,
        icon: "🔥"
    },
    {
        id: 3,
        name: "Raquette Aurora",
        description: "Équilibre parfait entre puissance et contrôle",
        price: 199.99,
        icon: "✨"
    },
    {
        id: 4,
        name: "Raquette Velocity Pro",
        description: "Optimisée pour maximiser la vitesse de la balle",
        price: 249.99,
        icon: "⚡"
    },
    {
        id: 5,
        name: "Raquette Zenith",
        description: "Conçue pour la précision et la finesse",
        price: 219.99,
        icon: "🌟"
    },
    {
        id: 6,
        name: "Raquette Fusion X",
        description: "Technologie hybride pour tous types de jeux",
        price: 239.99,
        icon: "⚙️"
    }
];

// Produits VIP (Collection + Vêtements)
const vipProducts = {
    racquets: [
        {
            id: 101,
            name: "Raquette Légende Noir",
            description: "Édition limitée - Seules 50 exemplaires",
            price: 499.99,
            icon: "🖤"
        },
        {
            id: 102,
            name: "Raquette Gold Premium",
            description: "Finition or 24 carats - Collection rare",
            price: 599.99,
            icon: "👑"
        },
        {
            id: 103,
            name: "Raquette Néon Vintage",
            description: "Édition rétro limitée des années 90",
            price: 549.99,
            icon: "🌈"
        }
    ],
    clothing: [
        {
            id: 201,
            name: "Polo CARP Premium",
            description: "100% coton - Couleur noir avec logo brodé",
            price: 79.99,
            icon: "👔"
        },
        {
            id: 202,
            name: "Short de Tennis CARP",
            description: "Tissu technique - Poches renforcées",
            price: 59.99,
            icon: "🩳"
        },
        {
            id: 203,
            name: "Casquette CARP Elite",
            description: "Ajustable - Protection UV",
            price: 39.99,
            icon: "🧢"
        },
        {
            id: 204,
            name: "Sweatshirt CARP",
            description: "Coton molletonné - Design exclusif",
            price: 89.99,
            icon: "🧥"
        },
        {
            id: 205,
            name: "Chaussettes CARP",
            description: "Pack de 3 paires - Confort maximal",
            price: 24.99,
            icon: "🧦"
        }
    ]
};

// Panier
let cart = [];

// Charger le panier depuis localStorage
function loadCart() {
    const saved = localStorage.getItem('carpCart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCartCount();
    }
}

// Sauvegarder le panier dans localStorage
function saveCart() {
    localStorage.setItem('carpCart', JSON.stringify(cart));
    updateCartCount();
}

// Mettre à jour le compteur du panier
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

// Ajouter un produit au panier
function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    saveCart();
    showNotification(`${product.name} ajouté au panier!`);
}

// Afficher les produits publics
function displayProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = publicProducts.map(product => `
        <div class="product-card">
            <span class="product-icon">${product.icon}</span>
            <div class="product-name">${product.name}</div>
            <div class="product-description">${product.description}</div>
            <div class="product-price">${product.price.toFixed(2)}€</div>
            <button class="add-to-cart-btn" onclick="addToCart({
                id: ${product.id},
                name: '${product.name.replace(/'/g, "\\'")}',
                price: ${product.price}
            })">Ajouter au Panier</button>
        </div>
    `).join('');
}

// Afficher le panier
function displayCart() {
    const cartItems = document.getElementById('cartItems');
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: rgba(240, 240, 240, 0.5);">Votre panier est vide</p>';
        document.getElementById('cartTotal').textContent = '0.00';
        return;
    }

    let total = 0;
    cartItems.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        return `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price.toFixed(2)}€ x ${item.quantity} = ${itemTotal.toFixed(2)}€</div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Supprimer</button>
            </div>
        `;
    }).join('');

    document.getElementById('cartTotal').textContent = total.toFixed(2);
}

// Retirer un produit du panier
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    displayCart();
    showNotification('Produit retiré du panier');
}

// Ouvrir le modal du panier
function openCart() {
    displayCart();
    document.getElementById('cartModal').style.display = 'block';
}

// Fermer le modal du panier
function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}

// Procéder au paiement
function checkout() {
    if (cart.length === 0) {
        alert('Votre panier est vide!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Merci pour votre commande!\n\nTotal: ${total.toFixed(2)}€\n\nVous serez redirigé vers le paiement.`);
    cart = [];
    saveCart();
    displayCart();
    closeCart();
}

// Afficher les produits VIP
function displayVIPProducts(tab = 'racquets') {
    const grid = document.getElementById('vipGrid');
    const products = vipProducts[tab];
    
    grid.innerHTML = products.map(product => `
        <div class="vip-product-card">
            <span class="product-icon">${product.icon}</span>
            <div class="product-name">${product.name}</div>
            <div class="product-description">${product.description}</div>
            <div class="product-price">${product.price.toFixed(2)}€</div>
            <button class="add-to-cart-btn" onclick="addToCart({
                id: ${product.id},
                name: '${product.name.replace(/'/g, "\\'")}',
                price: ${product.price}
            })">Ajouter au Panier</button>
        </div>
    `).join('');
}

// Basculer entre les onglets VIP
function switchVIPTab(tab) {
    displayVIPProducts(tab);
    
    // Mettre à jour les boutons actifs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

// Vérifier le code VIP
function checkVIPCode() {
    const code = document.getElementById('vipCode').value;
    const errorMsg = document.getElementById('vipError');
    
    if (code === '1008') {
        errorMsg.textContent = '';
        closeVIP();
        document.getElementById('vipSection').classList.remove('hidden');
        document.getElementById('vipSection').scrollIntoView({ behavior: 'smooth' });
        displayVIPProducts('racquets');
        showNotification('🔐 Accès VIP accordé! Bienvenue dans l\'élite CARP!');
    } else {
        errorMsg.textContent = '❌ Code incorrect! Réessayez...';
    }
}

// Ouvrir le modal VIP
function openVIP() {
    document.getElementById('vipCode').value = '';
    document.getElementById('vipError').textContent = '';
    document.getElementById('vipModal').style.display = 'block';
}

// Fermer le modal VIP
function closeVIP() {
    document.getElementById('vipModal').style.display = 'none';
}

// Notification temporaire
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #00d4ff, #00a8cc);
        color: #050810;
        padding: 1rem 2rem;
        border-radius: 50px;
        font-weight: bold;
        z-index: 10000;
        animation: slideInRight 0.5s ease-out;
        box-shadow: 0 0 30px rgba(0, 212, 255, 0.5);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Ajouter les animations CSS pour les notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Fermer les modals en cliquant en dehors
window.onclick = function(event) {
    const cartModal = document.getElementById('cartModal');
    const vipModal = document.getElementById('vipModal');
    
    if (event.target === cartModal) {
        closeCart();
    }
    if (event.target === vipModal) {
        closeVIP();
    }
}

// Événements
document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('secretBtn').addEventListener('click', openVIP);

// Permettre d'appuyer sur Entrée dans le champ du code VIP
document.getElementById('vipCode').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkVIPCode();
    }
});

// Initialiser la page
window.addEventListener('DOMContentLoaded', function() {
    loadCart();
    displayProducts();
});
