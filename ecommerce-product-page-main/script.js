// --- VARIABLES ---
let quantity = 0;
let cartItems = 0;
const price = 125.00;

// --- DOM ELEMENTS ---
const mobileMenu = document.getElementById('mobileMenu');
const openMenu = document.getElementById('openMenu');
const closeMenu = document.getElementById('closeMenu');

const cartBtn = document.getElementById('cartBtn');
const cartBox = document.getElementById('cartBox');
const cartBadge = document.getElementById('cartBadge');
const cartContent = document.getElementById('cartContent');

const minusBtn = document.getElementById('minusBtn');
const plusBtn = document.getElementById('plusBtn');
const quantityDisplay = document.getElementById('quantityDisplay');
const addToCartBtn = document.getElementById('addToCartBtn');

const mainImage = document.getElementById('mainImage');
const thumbnails = document.querySelectorAll('.thumb');

// --- MOBILE MENU LOGIC ---
openMenu.addEventListener('click', () => {
  mobileMenu.classList.add('open');
});

closeMenu.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
});

// --- CART TOGGLE LOGIC ---
cartBtn.addEventListener('click', () => {
  cartBox.classList.toggle('show');
});

// --- QUANTITY COUNTER LOGIC ---
plusBtn.addEventListener('click', () => {
  quantity++;
  quantityDisplay.textContent = quantity;
});

minusBtn.addEventListener('click', () => {
  if (quantity > 0) {
    quantity--;
    quantityDisplay.textContent = quantity;
  }
});

// --- ADD TO CART LOGIC ---
addToCartBtn.addEventListener('click', () => {
  if (quantity > 0) {
    cartItems += quantity; // Add to whatever is already in the cart
    
    // Show badge
    cartBadge.style.display = 'block';
    cartBadge.textContent = cartItems;

    // Calculate total price
    const total = (price * cartItems).toFixed(2);

    // Update cart HTML
    cartContent.innerHTML = `
      <div class="cart-item">
        <img src="images/image-product-1-thumbnail.jpg" alt="Shoe">
        <div class="cart-text">
          Fall Limited Edition Sneakers<br>
          $125.00 x ${cartItems} <span>$${total}</span>
        </div>
        <button id="deleteBtn"><img src="images/icon-delete.svg" alt="Delete"></button>
      </div>
      <button class="checkout-btn">Checkout</button>
    `;

    // Make the delete button work
    document.getElementById('deleteBtn').addEventListener('click', () => {
      cartItems = 0;
      cartBadge.style.display = 'none';
      cartContent.innerHTML = `<p>Your cart is empty.</p>`;
    });

    // Reset the counter
    quantity = 0;
    quantityDisplay.textContent = quantity;
  }
});

// --- IMAGE GALLERY LOGIC ---
thumbnails.forEach((thumb, index) => {
  thumb.addEventListener('click', () => {
    // 1. Remove active class from all thumbnails
    thumbnails.forEach(t => t.classList.remove('active-thumb'));
    
    // 2. Add active class to the one we clicked
    thumb.classList.add('active-thumb');
    
    // 3. Change the big image source (index + 1 because arrays start at 0, images start at 1)
    mainImage.src = `images/image-product-${index + 1}.jpg`;
  });
});