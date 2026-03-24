/* ==================== CART PAGE LOGIC ==================== */

class CartPage {
  constructor() {
    // Reference the same products from home page
    this.products = [
      {id:1,name:'Floral Midi Dress',brand:'Aurelia',cat:'dresses',price:2499,orig:3999,sizes:['XS','S','M','L','XL'],colors:['#e8b4a0','#c8d8b4','#b4c8e8'],rating:4.5,rev:234,badge:'New',img:'https://images.unsplash.com/photo-1596783074918-c84cb06531ca?w=600&q=80'},
      {id:2,name:'Ivory Linen Kurta Set',brand:'Fabindia',cat:'ethnic',price:3299,orig:4500,sizes:['S','M','L','XL','XXL'],colors:['#f5f0e8','#e8d4b8'],rating:4.8,rev:456,badge:'Bestseller',img:'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80'},
      {id:3,name:'Blush Wrap Top',brand:'Zara',cat:'tops',price:1299,orig:1999,sizes:['XS','S','M','L'],colors:['#f0c8b8','#e8b0a0'],rating:4.3,rev:178,badge:null,img:'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80'},
      {id:4,name:'High-Rise Wide Leg Jeans',brand:'H&M',cat:'bottoms',price:1899,orig:2499,sizes:['26','28','30','32','34'],colors:['#4a5568','#2d3748'],rating:4.4,rev:312,badge:'Sale',img:'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80'},
      {id:5,name:'Sage Green Blazer',brand:'Mango',cat:'outerwear',price:4599,orig:6500,sizes:['XS','S','M','L','XL'],colors:['#9aad94','#7a9074'],rating:4.7,rev:189,badge:'New',img:'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=600&q=80'},
      {id:6,name:'Embroidered Anarkali',brand:'Biba',cat:'ethnic',price:5499,orig:7999,sizes:['S','M','L','XL','XXL'],colors:['#c4a882','#d4b898'],rating:4.9,rev:567,badge:'Bestseller',img:'https://sarnya.in/cdn/shop/files/MSP3833.jpg?v=1721037990&width=2000'},
      {id:7,name:'Satin Slip Dress',brand:'Zara',cat:'dresses',price:2199,orig:3200,sizes:['XS','S','M','L'],colors:['#c4a882','#d4b4a0'],rating:4.2,rev:143,badge:null,img:'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&q=80'},
      {id:8,name:'Cropped Linen Shirt',brand:'Uniqlo',cat:'tops',price:999,orig:1499,sizes:['XS','S','M','L','XL'],colors:['#f5f0e8','#e8e0d0'],rating:4.5,rev:298,badge:null,img:'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&q=80'},
    ];
  }

  render() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const pageContent = document.querySelector('[data-page-content="cart"]');

    if (cart.length === 0) {
      pageContent.innerHTML = `
        <div class="cart-container">
          <div class="cart-header">
            <h1>Shopping Cart 🛒</h1>
          </div>
          <div class="cart-empty">
            <h3>Your cart is empty</h3>
            <p>Add some items to get started!</p>
            <a href="#home" data-page="home" class="btn btn-primary mt-3">Start Shopping</a>
          </div>
        </div>
      `;
    } else {
      const cartItemsHTML = cart.map((item) => {
        const product = this.products.find(p => p.id === item.id) || item;
        const subtotal = (product.price * item.quantity);
        
        return `
          <div class="cart-item">
            <div class="cart-item-image">
              <img src="${product.img}" alt="${product.name}" loading="lazy"/>
            </div>
            <div class="cart-item-details">
              <h4 class="cart-item-name">${product.name}</h4>
              <p class="cart-item-brand">${product.brand}</p>
              <div class="cart-item-controls">
                <div class="quantity-control">
                  <button class="qty-decrease" data-product-id="${item.id}">−</button>
                  <input type="number" class="qty-input" value="${item.quantity}" min="1" data-product-id="${item.id}">
                  <button class="qty-increase" data-product-id="${item.id}">+</button>
                </div>
                <div class="cart-item-price">₹${subtotal.toLocaleString('en-IN')}</div>
              </div>
            </div>
            <button class="remove-btn" data-product-id="${item.id}" aria-label="Remove from cart">🗑️</button>
          </div>
        `;
      }).join('');

      const total = this.calculateTotal(cart);
      const subtotal = total.subtotal;
      const tax = total.tax;
      const finalTotal = total.total;

      pageContent.innerHTML = `
        <div class="cart-container">
          <div class="cart-header">
            <h1>Shopping Cart 🛒</h1>
            <p>${cart.length} item${cart.length !== 1 ? 's' : ''} in your cart</p>
          </div>
          <div class="cart-layout">
            <div class="cart-items">
              ${cartItemsHTML}
            </div>
            <div class="cart-summary">
              <h3>Order Summary</h3>
              <div class="summary-row">
                <span>Subtotal</span>
                <span>₹${subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div class="summary-row">
                <span>Tax (10%)</span>
                <span>₹${tax.toLocaleString('en-IN')}</span>
              </div>
              <div class="summary-row total">
                <span>Total</span>
                <span>₹${finalTotal.toLocaleString('en-IN')}</span>
              </div>
              <button class="checkout-btn">Proceed to Checkout</button>
              <button class="continue-shopping" data-page="home">Continue Shopping</button>
            </div>
          </div>
        </div>
      `;
    }

    this.attachEventListeners();
  }

  calculateTotal(cart) {
    const subtotal = cart.reduce((sum, item) => {
      const product = this.products.find(p => p.id === item.id) || item;
      return sum + (product.price * item.quantity);
    }, 0);

    const tax = Math.round(subtotal * 0.1);
    const total = subtotal + tax;

    return { subtotal, tax, total };
  }

  attachEventListeners() {
    // Quantity decrease
    document.querySelectorAll('.qty-decrease').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const productId = parseInt(btn.getAttribute('data-product-id'));
        this.updateQuantity(productId, -1);
      });
    });

    // Quantity increase
    document.querySelectorAll('.qty-increase').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const productId = parseInt(btn.getAttribute('data-product-id'));
        this.updateQuantity(productId, 1);
      });
    });

    // Quantity input change
    document.querySelectorAll('.qty-input').forEach(input => {
      input.addEventListener('change', (e) => {
        const productId = parseInt(input.getAttribute('data-product-id'));
        const newQuantity = parseInt(input.value);
        if (newQuantity > 0) {
          this.setQuantity(productId, newQuantity);
        }
      });
    });

    // Remove button
    document.querySelectorAll('.remove-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const productId = parseInt(btn.getAttribute('data-product-id'));
        window.app.removeFromCart(productId);
      });
    });

    // Checkout button
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        if (cart.length > 0) {
          // Calculate totals for order
          const total = this.calculateTotal(cart);
          
          // Save the order
          const orderId = window.app.saveOrder(cart, total.subtotal, total.tax, total.total);
          
          // Clear cart and show notification
          window.app.showNotification(`Order #${orderId} placed successfully! 🎉`);
          localStorage.setItem('cart', JSON.stringify([]));
          window.app.updateCartBadge();
          
          // Navigate to orders page
          setTimeout(() => {
            window.app.navigateToPage('orders');
          }, 1000);
        }
      });
    }

    // Continue shopping
    const continueBtn = document.querySelector('.continue-shopping');
    if (continueBtn) {
      continueBtn.addEventListener('click', () => {
        window.app.navigateToPage('home');
      });
    }
  }

  updateQuantity(productId, change) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const item = cart.find(i => i.id === productId);
    
    if (item) {
      item.quantity += change;
      if (item.quantity < 1) {
        cart = cart.filter(i => i.id !== productId);
      }
      localStorage.setItem('cart', JSON.stringify(cart));
      window.app.updateCartBadge();
      this.render();
    }
  }

  setQuantity(productId, quantity) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const item = cart.find(i => i.id === productId);
    
    if (item) {
      item.quantity = quantity;
      localStorage.setItem('cart', JSON.stringify(cart));
      window.app.updateCartBadge();
      this.render();
    }
  }
}

// Initialize cart page
window.cartPage = new CartPage();
