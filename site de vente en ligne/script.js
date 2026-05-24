document.addEventListener('DOMContentLoaded', () => {
    const cartToggle = document.getElementById('cart-toggle');
    const cartCount = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalElement = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    const addProductBtns = document.querySelectorAll('.btn-add'); // Boutons "Ajouter au panier"

    let cart = []; // Notre panier, une liste d'objets

    // Fonction pour sauvegarder le panier dans le localStorage
    function saveCart() {
        localStorage.setItem('techforgeCart', JSON.stringify(cart));
    }

    // Fonction pour charger le panier depuis le localStorage
    function loadCart() {
        const storedCart = localStorage.getItem('techforgeCart');
        if (storedCart) {
            cart = JSON.parse(storedCart);
            updateCartUI();
        }
    }

    // Fonction pour mettre à jour l'affichage du panier
    function updateCartUI() {
        cartItemsContainer.innerHTML = ''; // Vide le contenu actuel
        let total = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-message">Votre panier est vide.</p>';
        } else {
            cart.forEach(item => {
                const itemElement = document.createElement('div');
                itemElement.classList.add('cart-item');
                itemElement.innerHTML = `
                    <img src="${item.img}" alt="${item.name}">
                    <div class="item-details">
                        <h4>${item.name}</h4>
                        <p>${item.price.toFixed(2)} € x ${item.quantity}</p>
                    </div>
                    <div class="item-quantity">
                        <button data-id="${item.id}" data-action="decrease">-</button>
                        <span>${item.quantity}</span>
                        <button data-id="${item.id}" data-action="increase">+</button>
                    </div>
                    <span class="item-price">${(item.price * item.quantity).toFixed(2)} €</span>
                    <button class="remove-item-btn" data-id="${item.id}">✕</button>
                `;
                cartItemsContainer.appendChild(itemElement);
                total += item.price * item.quantity;
            });
        }

        cartTotalElement.textContent = total.toFixed(2) + ' €';
        cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0); // Compte total des articles
        saveCart(); // Sauvegarde après chaque mise à jour
    }

    // Fonction pour ajouter un produit au panier
    function addProductToCart(product) {
        const existingItem = cart.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        updateCartUI();
        cartToggle.checked = true; // Ouvre le panier
    }

    // Gérer les clics sur les boutons "Ajouter au panier"
    addProductBtns.forEach(button => {
        button.addEventListener('click', (e) => {
            const product = {
                id: e.target.dataset.id,
                name: e.target.dataset.name,
                price: parseFloat(e.target.dataset.price),
                img: e.target.dataset.img
            };
            addProductToCart(product);
        });
    });

    // Gérer les clics dans le panier (augmenter/diminuer quantité, supprimer)
    cartItemsContainer.addEventListener('click', (