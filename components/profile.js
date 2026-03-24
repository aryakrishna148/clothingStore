/* ==================== PROFILE PAGE LOGIC ==================== */

class ProfilePage {
  constructor() {
    this.defaultProfile = {
      name: '',
      email: '',
      phone: '',
      address: ''
    };
  }

  render() {
    const profile = JSON.parse(localStorage.getItem('userProfile') || JSON.stringify(this.defaultProfile));
    const pageContent = document.querySelector('[data-page-content="profile"]');

    const stats = this.getStats();

    pageContent.innerHTML = `
      <div class="profile-container">
        <div class="profile-header">
          <h1>My Profile 👤</h1>
          <p>Manage your account information</p>
        </div>

        <div class="profile-layout">
          <!-- Stats Section -->
          <div class="info-section">
            <h3>Account Stats</h3>
            <div class="stats-grid">
              <div class="stat-card stat-blue">
                <div class="stat-number">${stats.liked}</div>
                <div class="stat-label">Liked Items</div>
              </div>
              <div class="stat-card stat-red">
                <div class="stat-number">${stats.cart}</div>
                <div class="stat-label">Cart Items</div>
              </div>
              <div class="stat-card stat-green">
                <div class="stat-number">5</div>
                <div class="stat-label">Orders</div>
              </div>
            </div>
          </div>

          <!-- Profile Form -->
          <div class="profile-card">
            <div class="profile-avatar">👤</div>
            <form id="profileForm">
              <div class="form-group">
                <label for="name">Full Name</label>
                <input type="text" id="name" name="name" value="${profile.name}" placeholder="Enter your full name">
              </div>

              <div class="form-group">
                <label for="email">Email Address</label>
                <input type="email" id="email" name="email" value="${profile.email}" placeholder="Enter your email">
              </div>

              <div class="form-group">
                <label for="phone">Phone Number</label>
                <input type="tel" id="phone" name="phone" value="${profile.phone}" placeholder="Enter your phone number">
              </div>

              <div class="form-group">
                <label for="address">Shipping Address</label>
                <textarea id="address" name="address" placeholder="Enter your shipping address">${profile.address}</textarea>
              </div>

              <div class="profile-actions">
                <button type="submit" class="save-btn">Save Changes</button>
                <button type="reset" class="reset-btn">Reset</button>
              </div>
            </form>
          </div>

          <!-- Additional Info -->
          <div class="info-section">
            <h3>Account Information</h3>
            <div class="info-item">
              <span class="info-label">Member Since</span>
              <span class="info-value">March 24, 2026</span>
            </div>
            <div class="info-item">
              <span class="info-label">Status</span>
              <span class="info-value" style="color: var(--success-color); font-weight: 600;">Active</span>
            </div>
            <div class="info-item">
              <span class="info-label">Last Login</span>
              <span class="info-value">Today</span>
            </div>
          </div>
        </div>
      </div>
    `;

    this.attachEventListeners();
  }

  getStats() {
    const liked = JSON.parse(localStorage.getItem('liked') || '[]');
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');

    return {
      liked: liked.length,
      cart: cart.length
    };
  }

  attachEventListeners() {
    const form = document.getElementById('profileForm');

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();

        const profile = {
          name: document.getElementById('name').value,
          email: document.getElementById('email').value,
          phone: document.getElementById('phone').value,
          address: document.getElementById('address').value
        };

        localStorage.setItem('userProfile', JSON.stringify(profile));
        window.app.showNotification('Profile updated successfully! ✅');
        this.render();
      });

      // Reset button
      form.addEventListener('reset', () => {
        setTimeout(() => {
          this.render();
        }, 0);
      });
    }
  }
}

// Initialize profile page
window.profilePage = new ProfilePage();
