/* ==================== MAIN APPLICATION LOGIC ==================== */

class App {
  constructor() {
    this.currentPage = 'home';
    this.loadStorageData();
    this.updateCartBadge();
  }

  loadStorageData() {
    // Initialize localStorage if empty
    if (!localStorage.getItem('liked')) {
      localStorage.setItem('liked', JSON.stringify([]));
    }
    if (!localStorage.getItem('cart')) {
      localStorage.setItem('cart', JSON.stringify([]));
    }
    if (!localStorage.getItem('userProfile')) {
      localStorage.setItem('userProfile', JSON.stringify({
        name: '',
        email: '',
        phone: '',
        address: ''
      }));
    }
  }

  navigateToPage(pageName) {
    this.currentPage = pageName;
    
    // Hide all pages
    document.querySelectorAll('[data-page-content]').forEach(page => {
      page.classList.add('hidden');
    });

    // Show requested page
    const pageElement = document.querySelector(`[data-page-content="${pageName}"]`);
    if (pageElement) {
      pageElement.classList.remove('hidden');
    }

    // Update active nav link
    document.querySelectorAll('[data-page]').forEach(link => {
      link.classList.remove('active');
    });
    document.querySelector(`[data-page="${pageName}"]`).classList.add('active');

    // Load page-specific content
    this.loadPageContent(pageName);

    // Scroll to top
    window.scrollTo(0, 0);
  }

  loadPageContent(pageName) {
    switch (pageName) {
      case 'home':
        if (window.homePage) window.homePage.render();
        break;
      case 'liked':
        if (window.likedPage) window.likedPage.render();
        break;
      case 'cart':
        if (window.cartPage) window.cartPage.render();
        break;
      case 'orders':
        if (window.ordersPage) window.ordersPage.render();
        break;
      case 'profile':
        if (window.profilePage) window.profilePage.render();
        break;
    }
  }

  updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const badge = document.querySelector('.cart-badge');
    if (badge) {
      const count = cart.length;
      badge.textContent = count;
      badge.classList.toggle('hidden', count === 0);
    }
  }

  addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    this.updateCartBadge();
    this.showNotification('Added to cart!');
  }

  removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    this.updateCartBadge();
    this.loadPageContent('cart');
  }

  toggleLiked(product) {
    let liked = JSON.parse(localStorage.getItem('liked') || '[]');
    const index = liked.findIndex(item => item.id === product.id);

    if (index > -1) {
      liked.splice(index, 1);
      this.showNotification('Removed from liked');
    } else {
      liked.push(product);
      this.showNotification('Added to liked!');
    }

    localStorage.setItem('liked', JSON.stringify(liked));
    this.updateLikedIcons();
  }

  isLiked(productId) {
    const liked = JSON.parse(localStorage.getItem('liked') || '[]');
    return liked.some(item => item.id === productId);
  }

  updateLikedIcons() {
    document.querySelectorAll('.wbtn').forEach(btn => {
      const productId = btn.getAttribute('data-product-id');
      if (this.isLiked(parseInt(productId))) {
        btn.classList.add('on');
        btn.innerHTML = '❤';
      } else {
        btn.classList.remove('on');
        btn.innerHTML = '♡';
      }
    });
  }

  saveOrder(cartItems, subtotal, tax, total) {
    let orders = JSON.parse(localStorage.getItem('orders') || '[]');
    
    const orderId = 100000 + Math.floor(Math.random() * 900000);
    
    const newOrder = {
      id: orderId,
      items: cartItems,
      subtotal: subtotal,
      tax: tax,
      total: total,
      date: new Date().toISOString(),
      status: 'pending' // Can be: pending, shipped, delivered, cancelled
    };
    
    orders.push(newOrder);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    return orderId;
  }

  showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    // Trigger slide-in animation
    setTimeout(() => {
      notification.classList.add('slide-in');
    }, 10);

    // After 3.5 seconds, trigger slide-out animation
    setTimeout(() => {
      notification.classList.remove('slide-in');
      notification.classList.add('slide-out');
    }, 3500);

    // Remove from DOM after animation completes
    setTimeout(() => {
      notification.remove();
    }, 3900);
  }
}
