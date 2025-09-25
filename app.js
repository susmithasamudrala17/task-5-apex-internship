document.addEventListener('DOMContentLoaded', () => {
  const productsEl = document.getElementById('products');
  const cartEl = document.getElementById('cart');
  const cartList = document.getElementById('cart-list');
  const cartTotal = document.getElementById('cart-total');
  const cartBtn = document.getElementById('cart-btn');
  const checkoutBtn = document.getElementById('checkout');
  const searchInput = document.getElementById('search');
  const categorySelect = document.getElementById('category');

  const products = [
  { id: 1, name: 'Organic Apples', price: 120, category: 'food', img: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=200&q=80' },
  { id: 2, name: 'Organic Banana', price: 90, category: 'food', img: "E:\\apex\\task5\\palle-bazar\\Organic Banana.jpg" },
  { id: 3, name: 'Dry Mango', price: 180, category: 'food', img: "E:\\apex\\task5\\palle-bazar\\dry mango.jpg" },
  { id: 4, name: 'Organic Carrots', price: 70, category: 'food', img: "E:\\apex\\task5\\palle-bazar\\organic carrots.jpg" },
  { id: 5, name: 'Handmade Scarf', price: 250, category: 'clothing', img: "E:\\apex\\task5\\palle-bazar\\scarf.jpg" },
  { id: 6, name: 'Woolen Hat', price: 150, category: 'clothing', img: "E:\\apex\\task5\\palle-bazar\\woolen hat.jpg" },
  { id: 7, name: 'Handmade Gloves', price: 180, category: 'clothing', img: "E:\\apex\\task5\\palle-bazar\\gloves.jpg" },
  { id: 8, name: 'Clay Pot', price: 300, category: 'crafts', img: "E:\\apex\\task5\\palle-bazar\\clay pot.jpg" },
  { id: 9, name: 'Handmade Basket', price: 220, category: 'crafts', img: "E:\\apex\\task5\\palle-bazar\\basket.jpg" }
];

  // cart object: key=product id, value={product, quantity}
  let cart = {};

  function displayProducts(items) {
    productsEl.innerHTML = items.map(p => `
      <div class="product-card">
        <img src="${p.img}" alt="${p.name}">
        <h4>${p.name}</h4>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `).join('');
  }

  // add product to cart
  window.addToCart = function(id) {
    if(cart[id]) {
      cart[id].quantity += 1;
    } else {
      const product = products.find(p => p.id === id);
      cart[id] = { product: product, quantity: 1 };
    }
    updateCart();
  }

  // remove product completely
  window.removeFromCart = function(id) {
    delete cart[id];
    updateCart();
  }

  // decrease quantity by 1
  window.decreaseQuantity = function(id) {
    if(cart[id]) {
      cart[id].quantity -= 1;
      if(cart[id].quantity <= 0) delete cart[id];
      updateCart();
    }
  }

  function updateCart() {
    const cartItems = Object.values(cart);
    cartList.innerHTML = cartItems.map(c => `
      <li>
        ${c.product.name} × ${c.quantity} = ₹${c.product.price * c.quantity}
        <div>
          <button onclick="decreaseQuantity(${c.product.id})">-</button>
          <button onclick="addToCart(${c.product.id})">+</button>
          <button onclick="removeFromCart(${c.product.id})">Remove</button>
        </div>
      </li>
    `).join('');
    const total = cartItems.reduce((sum,c) => sum + c.product.price * c.quantity, 0);
    cartTotal.textContent = total;
    document.getElementById('cart-count').textContent = cartItems.reduce((sum,c)=>sum+c.quantity,0);
  }

  cartBtn.addEventListener('click', () => cartEl.classList.toggle('visible'));
  checkoutBtn.addEventListener('click', () => alert('Checkout not implemented yet!'));

  searchInput.addEventListener('input', () => {
    const term = searchInput.value.toLowerCase();
    displayProducts(products.filter(p => p.name.toLowerCase().includes(term)));
  });

  categorySelect.addEventListener('change', () => {
    const cat = categorySelect.value;
    displayProducts(cat === 'all' ? products : products.filter(p => p.category === cat));
  });

  document.getElementById('year').textContent = new Date().getFullYear();
  displayProducts(products);
});
