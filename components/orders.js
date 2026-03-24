/* ==================== ORDERS PAGE LOGIC ==================== */

class OrdersPage {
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
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const pageContent = document.querySelector('[data-page-content="orders"]');

    if (orders.length === 0) {
      pageContent.innerHTML = `
        <div class="orders-container">
          <div class="orders-header">
            <h1>Your Orders 📦</h1>
          </div>
          <div class="orders-empty">
            <h3>No orders yet</h3>
            <p>Complete a purchase to see your orders here</p>
            <a href="#home" data-page="home" class="btn btn-primary mt-3">Start Shopping</a>
          </div>
        </div>
      `;
    } else {
      const ordersHTML = orders.map((order, index) => {
        const orderDate = new Date(order.date);
        const formattedDate = orderDate.toLocaleDateString('en-IN', { 
          year: 'numeric', 
          month: 'short', 
          day: 'numeric' 
        });
        
        const itemsHTML = order.items.map(item => {
          const product = this.products.find(p => p.id === item.id);
          return `
            <div class="order-item-row">
              <img src="${product?.img || ''}" alt="${product?.name || 'Product'}" class="order-item-img"/>
              <div class="order-item-details">
                <div class="order-item-name">${product?.name || 'Product'}</div>
                <div class="order-item-brand">${product?.brand || ''}</div>
                <div class="order-item-qty">Qty: ${item.quantity}</div>
              </div>
              <div class="order-item-price">₹${(item.price * item.quantity).toLocaleString('en-IN')}</div>
            </div>
          `;
        }).join('');

        let statusBadge = '';
        let statusColor = '';
        switch(order.status) {
          case 'pending':
            statusBadge = '⏳ Processing';
            statusColor = '#F39C12';
            break;
          case 'shipped':
            statusBadge = '🚚 Shipped';
            statusColor = '#3498DB';
            break;
          case 'delivered':
            statusBadge = '✅ Delivered';
            statusColor = '#27AE60';
            break;
          case 'cancelled':
            statusBadge = '❌ Cancelled';
            statusColor = '#E74C3C';
            break;
        }

        return `
          <div class="order-card">
            <div class="order-card-header">
              <div class="order-info">
                <div class="order-number">Order #${order.id}</div>
                <div class="order-date">${formattedDate}</div>
              </div>
              <div class="order-status" style="color: ${statusColor}; border: 2px solid ${statusColor}; padding: 6px 12px; border-radius: 20px; font-weight: 600; font-size: 0.8rem;">
                ${statusBadge}
              </div>
            </div>
            
            <div class="order-items">
              ${itemsHTML}
            </div>
            
            <div class="order-card-footer">
              <div class="order-total">
                <span>Order Total:</span>
                <span style="font-weight: 600; font-size: 1.1rem; color: var(--c-rose);">₹${order.total.toLocaleString('en-IN')}</span>
              </div>
              <div class="order-actions">
                ${order.status === 'delivered' ? `<button class="btn-reorder" data-order-id="${order.id}">Reorder</button>` : ''}
              </div>
            </div>
          </div>
        `;
      }).join('');

      pageContent.innerHTML = `
        <div class="orders-container">
          <div class="orders-header">
            <h1>Your Orders 📦</h1>
            <p>${orders.length} order${orders.length !== 1 ? 's' : ''} total</p>
          </div>
          <div class="orders-list">
            ${ordersHTML}
          </div>
        </div>
      `;
    }

    this.attachEventListeners();
  }

  attachEventListeners() {
    // Reorder button
    document.querySelectorAll('.btn-reorder').forEach(btn => {
      btn.addEventListener('click', () => {
        const orderId = btn.getAttribute('data-order-id');
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        const order = orders.find(o => o.id === parseInt(orderId));
        
        if (order) {
          // Add items from previous order to cart
          let cart = JSON.parse(localStorage.getItem('cart') || '[]');
          order.items.forEach(item => {
            const existingItem = cart.find(c => c.id === item.id);
            if (existingItem) {
              existingItem.quantity += item.quantity;
            } else {
              cart.push({...item});
            }
          });
          localStorage.setItem('cart', JSON.stringify(cart));
          window.app.updateCartBadge();
          window.app.showNotification('Items added to cart from previous order! 🛒');
          window.app.navigateToPage('cart');
        }
      });
    });
  }
}

// Initialize orders page
window.ordersPage = new OrdersPage();
