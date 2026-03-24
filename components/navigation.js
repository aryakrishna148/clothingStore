/* ==================== NAVIGATION HTML ==================== */

const createNavigation = () => {
  return `
    <nav>
      <div class="nav-container">
        <div class="nav-logo"> FashionHub</div>
        <ul class="nav-links">
          <li><a href="#home" data-page="home" class="active">Home</a></li>
          <li><a href="#liked" data-page="liked">Liked ❤️</a></li>
          <li>
            <div class="cart-icon-wrapper">
              <a href="#cart" data-page="cart">Cart 🛒</a>
              <span class="cart-badge hidden">0</span>
            </div>
          </li>
          <li><a href="#orders" data-page="orders">Orders 📦</a></li>
          <li><a href="#profile" data-page="profile">Profile 👤</a></li>
        </ul>
      </div>
    </nav>
  `;
};
