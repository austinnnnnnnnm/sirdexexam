// Sample shoe data
const shoes = [
    {
        id: 1,
        name: "Air Max 270",
        price: 150,
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSl6wtq-6EUMSO0vxmvWjxJKIi17lzVNGO1v1Q-nQi3N05VGhH628-1cwe3Q5ULmxDZBx67fnqXAoSc3lfieq4L_NMS9h6iG2tmtrKa30B7jp82aOeP4vbJXQ",
        description: "The Nike Air Max 270 features Nike's biggest-ever Max Air unit, providing visible Air and all-day comfort. It's a modern classic."
    },
    {
        id: 2,
        name: "React Element 55",
        price: 130,
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcS5n158g8dyW1Ulyp7LySYZ_iyHsvf_HDfdT0DxxkGWx7S1nR4Fu-MEKCnTeJ-jOmu0FBN0e96RHvzsCD0FM5TfUO4BYm-j4mKcyCmXkyKO7zn5aNfyCv2-xA",
        description: "Borrowing design lines from heritage runners, the Nike React Element 55 features React foam for lightweight, springy comfort."
    },
    {
        id: 3,
        name: "Air Force 1",
        price: 110,
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTeygbRGUtkk2U_c9ahAqEZs8emfOx7WjZfafMrFi_0kpZKfE9Xq3cr8ISinS2qfpruK37tL_OUixkEcJbEbsKdgfEIAFxJJ14LJy4iNt48n0T-3OIJtzGULA",
        description: "The legend lives on in the Nike Air Force 1 '07, a modern take on the icon that blends classic style and fresh, crisp details."
    },
    {
        id: 4,
        name: "Jordan 1 Retro",
        price: 170,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrIJTwOneTZ4HAwI7yFc36WX-vTeoa_Js5-w&s",
        description: "The Air Jordan 1 Retro High remakes the classic sneaker, giving you a fresh look with a familiar feel."
    },
    {
        id: 5,
        name: "Blazer Mid",
        price: 100,
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQerV4KpkMdlfDipKMA2FxM1ASuIq-yU1rj1-OyPAXyoFRWay8i9E_ff7DbhoXa0UyAFJ88WVY-ZCD6mhUfN4Sz1jFjEjRenq7GKBn58eoTd0Ph3UUfoVk4",
        description: "Praised by the streets for its classic simplicity and comfort, the Nike Blazer Mid '77 Vintage is a wardrobe staple."
    },
    {
        id: 6,
        name: "Cortez",
        price: 90,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSa4Nl9Zs60hBA6pgywB55fwsTLLwEDcWVm3w&s",
        description: "The Nike Cortez was Bill Bowerman's first masterpiece, built to be lighter and more weatherproof than any other shoe."
    },
    {
        id: 7,
        name: "Air Zoom Pegasus",
        price: 120,
        image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSdzkoSX3jokb4tUdANIyuZtbSmNk_ONzkjJp95o23OXTxQiILSQQ2kaLC_w7RVvbnLGBG8w5SKKsr_jm9jW8wypVBMENKp7cYXE5ls6m3ZX7SuwK9ytOL3",
        description: "The Nike Air Zoom Pegasus is your trusted workhorse with wings. A spring in your step is brought to every run with responsive foam."
    },
    {
        id: 8,
        name: "Dunk Low",
        price: 100,
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSZjH5VUxrpbzxrtB7uoOLIKKYldSkwSOZoZyoa_VWP_59mNyLMUUWznarG6H-ePhsbvvkMfeq7_5way466ggXXxniQxO7uYSz4NTvzmIfcwYG6m82G3LSgLQ",
        description: "Created for the hardwood but taken to the streets, the '80s b-ball icon returns with perfectly shined overlays and original school colors."
    },
    {
        id: 9,
        name: "Metcon 7",
        price: 130,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8SXv3oc6bFtbQFRXUQjhgfC8yEKxm0Y7d9w&s",
        description: "The Nike Metcon 7 is the gold standard for weight training—even tougher and more stable than previous versions."
    },
    {
        id: 10,
        name: "Roshe Run",
        price: 85,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWY3HSYzGSEU8mK3YyiGBSdhUE3-ZnplbBxQ&s",
        description: "Inspired by the practice of meditation and the concept of Zen, the Nike Roshe Run epitomizes simplicity."
    }
];

let cart = [];

// Function to display products
function displayProducts(productsToDisplay = shoes) {
    const productGrid = document.querySelector('.product-grid');
    productGrid.innerHTML = '';

    if (productsToDisplay.length === 0) {
        productGrid.innerHTML = '<p class="no-results">No shoes found matching your search.</p>';
        return;
    }


    productsToDisplay.forEach(shoe => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${shoe.image}" alt="${shoe.name}">
            <div class="product-info">
                <h3>${shoe.name}</h3>
                <p>$${shoe.price}</p>
                <div class="product-actions">
                    <button class="details-btn" onclick="showProductDetails(${shoe.id})">Details</button>
                    <button class="add-to-cart" onclick="addToCart(${shoe.id})">Add to Cart</button>
                </div>
            </div>
        `;
        productGrid.appendChild(productCard);
    });
}

// Function to add item to cart
function addToCart(id) {
    const shoe = shoes.find(s => s.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...shoe, quantity: 1 });
    }

    updateCartCount();
    updateCartDisplay();
}

// Function to update cart count
function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
}

// Function to update cart display
function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    const checkoutBtn = document.getElementById('checkout-btn');
    cartItems.innerHTML = '';

    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty.</p>';
        checkoutBtn.textContent = 'Checkout';
        checkoutBtn.disabled = true;
        return;
    }

    checkoutBtn.disabled = false;
    let total = 0;

    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        cartItem.innerHTML = `
            <span class="cart-item-name">${item.name} (x${item.quantity})</span>
            <span class="cart-item-price">$${itemTotal.toFixed(2)}</span>
        `;
        cartItems.appendChild(cartItem);
    });

    checkoutBtn.textContent = `Checkout ($${total.toFixed(2)})`;
}

// Function to toggle cart modal
function toggleCart() {
    const cartModal = document.getElementById('cart-modal');
    cartModal.style.display = cartModal.style.display === 'block' ? 'none' : 'block';
}

// Function to scroll to products section when "Shop Now" is clicked
function scrollToProducts() {
    const productsSection = document.getElementById('products');
    productsSection.scrollIntoView({ behavior: 'smooth' });
}

// Function to handle search
function handleSearch() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const filteredShoes = shoes.filter(shoe =>
        shoe.name.toLowerCase().includes(searchTerm)
    );
    displayProducts(filteredShoes);
}

// Function to show product details modal
function showProductDetails(id) {
    const shoe = shoes.find(s => s.id === id);
    const detailsModal = document.getElementById('details-modal');
    const detailsBody = document.getElementById('details-body');

    detailsBody.innerHTML = `
        <img src="${shoe.image}" alt="${shoe.name}">
        <div class="details-info">
            <h3>${shoe.name}</h3>
            <p class="price">$${shoe.price}</p>
            <p class="description">${shoe.description}</p>
            <button class="add-to-cart" onclick="addToCart(${shoe.id}); closeDetailsModal();">Add to Cart</button>
        </div>
    `;

    detailsModal.style.display = 'block';
}

// Function to close product details modal
function closeDetailsModal() {
    const detailsModal = document.getElementById('details-modal');
    detailsModal.style.display = 'none';
}

// Function to handle checkout
function checkout() {
    alert('Thank you for your purchase!');
    cart = [];
    updateCartDisplay();
    updateCartCount();
    toggleCart();
}

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
});
