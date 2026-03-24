/* ==================== LIKED PAGE LOGIC ==================== */

class LikedPage {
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
    const liked = JSON.parse(localStorage.getItem('liked') || '[]');
    const pageContent = document.querySelector('[data-page-content="liked"]');

    if (liked.length === 0) {
      pageContent.innerHTML = `
        <div class="liked-container">
          <div class="liked-header">
            <h1>Your Liked Items ❤️</h1>
          </div>
          <div class="liked-empty">
            <h3>No liked items yet</h3>
            <p>Start exploring and like your favorite products!</p>
            <a href="#home" data-page="home" class="btn btn-primary mt-3">Continue Shopping</a>
          </div>
        </div>
      `;
    } else {
      const likedHTML = liked.map((likedItem) => {
        const product = this.products.find(p => p.id === likedItem.id) || likedItem;
        const discount = product.orig ? Math.round((1 - product.price / product.orig) * 100) : 0;
        
        return `
          <div class="pcard">
            <div class="pcard-img">
              <img src="${product.img}" alt="${product.name}" loading="lazy"/>
              ${product.badge ? `<div class="pcard-badge${product.badge === 'Sale' ? ' sale' : ''}">${product.badge}</div>` : ''}
              <button class="wbtn" data-product-id="${product.id}" aria-label="Like product">
                ❤
              </button>
              <div class="qadd">Remove ❌</div>
            </div>
            <div class="pcard-info">
              <div class="pcard-brand">${product.brand}</div>
              <div class="pcard-name">${product.name}</div>
              <div class="pcard-price">
                <span class="pc-cur">₹${product.price.toLocaleString('en-IN')}</span>
                ${product.orig ? `<span class="pc-orig">₹${product.orig.toLocaleString('en-IN')}</span>` : ''}
                ${discount > 0 ? `<span class="pc-off">${discount}% off</span>` : ''}
              </div>
              <div class="pcard-stars">
                <span class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</span>
                <span>${product.rating} (${product.rev})</span>
              </div>
            </div>
            <button class="add-to-cart-btn" data-product-id="${product.id}">Add to Bag</button>
          </div>
        `;
      }).join('');

      pageContent.innerHTML = `
        <div class="liked-container">
          <div class="liked-header">
            <h1>Your Liked Items ❤️</h1>
            <p>${liked.length} item${liked.length !== 1 ? 's' : ''} in your liked collection</p>
          </div>
          <div class="liked-grid">
            ${likedHTML}
          </div>
        </div>
      `;
    }

    this.attachEventListeners();
  }

  attachEventListeners() {
    // Remove from liked buttons (wbtn)
    document.querySelectorAll('.wbtn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const productId = parseInt(btn.getAttribute('data-product-id'));
        let liked = JSON.parse(localStorage.getItem('liked') || '[]');
        liked = liked.filter(item => item.id !== productId);
        localStorage.setItem('liked', JSON.stringify(liked));
        window.app.updateLikedIcons();
        window.app.showNotification('Removed from liked');
        this.render();
      });
    });

    // Add to cart from liked
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const productId = parseInt(btn.getAttribute('data-product-id'));
        const product = this.products.find(p => p.id === productId);
        if (product) {
          window.app.addToCart(product);
        }
      });
    });
  }
}

// Initialize liked page
window.likedPage = new LikedPage();
