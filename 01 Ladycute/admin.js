// Ladycute Admin Panel Logic
import { categories } from './data.js';

export function renderAdminDashboard(container, state, onStateChange, activeTab = 'dashboard') {
  // Save active tab in local state or session to remember across render cycles
  let currentTab = activeTab;

  const handleTabChange = (tabId) => {
    renderTabContent(tabId);
  };

  const notifyStateChange = () => {
    localStorage.setItem('ladycute_state', JSON.stringify(state));
    onStateChange();
    renderTabContent(currentTab);
  };

  // Main UI shell for admin panel
  container.innerHTML = `
    <div class="admin-layout">
      <!-- Admin Sidebar -->
      <aside class="admin-sidebar">
        <div class="admin-logo-row">
          <i class="fas fa-crown"></i> Ladycute Admin
        </div>
        <nav class="admin-menu">
          <button class="admin-menu-btn ${currentTab === 'dashboard' ? 'active' : ''}" data-tab="dashboard">
            <i class="fas fa-chart-line"></i> Dashboard
          </button>
          <button class="admin-menu-btn ${currentTab === 'products' ? 'active' : ''}" data-tab="products">
            <i class="fas fa-tshirt"></i> Products
          </button>
          <button class="admin-menu-btn ${currentTab === 'orders' ? 'active' : ''}" data-tab="orders">
            <i class="fas fa-shopping-bag"></i> Orders
          </button>
          <button class="admin-menu-btn ${currentTab === 'customers' ? 'active' : ''}" data-tab="customers">
            <i class="fas fa-users"></i> Customers
          </button>
          <button class="admin-menu-btn ${currentTab === 'coupons' ? 'active' : ''}" data-tab="coupons">
            <i class="fas fa-ticket-alt"></i> Coupons
          </button>
          <button class="admin-menu-btn ${currentTab === 'banners' ? 'active' : ''}" data-tab="banners">
            <i class="fas fa-images"></i> Banners
          </button>
        </nav>
      </aside>

      <!-- Admin Content Pane -->
      <main class="admin-content-pane" id="admin-tab-pane">
        <!-- Dynamic content will render here -->
      </main>
    </div>
  `;

  // Bind Sidebar Buttons
  container.querySelectorAll('.admin-menu-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.admin-menu-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentTab = btn.getAttribute('data-tab');
      handleTabChange(currentTab);
    });
  });

  // Render initial tab content
  renderTabContent(currentTab);

  function renderTabContent(tab) {
    const pane = container.querySelector('#admin-tab-pane');
    
    if (tab === 'dashboard') {
      // Calculate Analytics
      const totalRevenue = state.orders
        .filter(o => o.status !== 'cancelled')
        .reduce((sum, o) => sum + o.total, 0);
      const totalOrders = state.orders.length;
      const totalProducts = state.products.length;
      const totalCustomers = new Set(state.orders.map(o => o.customer.email)).size + 2; // +2 for mock data

      pane.innerHTML = `
        <div class="fade-in-el">
          <div class="section-title-wrapper" style="text-align: left; margin-bottom: 25px;">
            <h2>Admin Dashboard Analytics</h2>
            <p>Real-time shop status metrics and sales performance reports.</p>
          </div>

          <!-- Metrics Grid -->
          <div class="admin-metrics-grid">
            <div class="metric-card">
              <div>
                <p class="metric-label">Total Revenue</p>
                <h3 class="metric-number">₹${totalRevenue.toLocaleString()}</h3>
                <span style="font-size: 0.75rem; color: #4CAF50;"><i class="fas fa-arrow-up"></i> +14% this month</span>
              </div>
              <div class="metric-icon-box"><i class="fas fa-rupee-sign"></i></div>
            </div>
            <div class="metric-card">
              <div>
                <p class="metric-label">Total Orders</p>
                <h3 class="metric-number">${totalOrders}</h3>
                <span style="font-size: 0.75rem; color: #4CAF50;"><i class="fas fa-arrow-up"></i> +8% this week</span>
              </div>
              <div class="metric-icon-box"><i class="fas fa-box-open"></i></div>
            </div>
            <div class="metric-card">
              <div>
                <p class="metric-label">Products Active</p>
                <h3 class="metric-number">${totalProducts}</h3>
                <span style="font-size: 0.75rem; color: var(--primary-rose-gold);">${state.products.filter(p => p.stock === 0).length} Out of Stock</span>
              </div>
              <div class="metric-icon-box"><i class="fas fa-tshirt"></i></div>
            </div>
            <div class="metric-card">
              <div>
                <p class="metric-label">Total Customers</p>
                <h3 class="metric-number">${totalCustomers}</h3>
                <span style="font-size: 0.75rem; color: #4CAF50;"><i class="fas fa-users"></i> +4 new registrations</span>
              </div>
              <div class="metric-icon-box"><i class="fas fa-users"></i></div>
            </div>
          </div>

          <!-- Chart and Recent Orders Row -->
          <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 30px; margin-bottom: 30px;" class="form-grid">
            <div class="admin-card">
              <h4 style="margin-bottom: 20px;"><i class="fas fa-chart-bar"></i> Monthly Sales Revenue (2026)</h4>
              <div class="chart-sim-container">
                <div class="chart-bar-wrapper">
                  <div class="chart-bar" style="height: 35%">
                    <div class="chart-bar-tooltip">₹35,000</div>
                  </div>
                  <span class="chart-label">Jan</span>
                </div>
                <div class="chart-bar-wrapper">
                  <div class="chart-bar" style="height: 48%">
                    <div class="chart-bar-tooltip">₹48,000</div>
                  </div>
                  <span class="chart-label">Feb</span>
                </div>
                <div class="chart-bar-wrapper">
                  <div class="chart-bar" style="height: 60%">
                    <div class="chart-bar-tooltip">₹60,000</div>
                  </div>
                  <span class="chart-label">Mar</span>
                </div>
                <div class="chart-bar-wrapper">
                  <div class="chart-bar" style="height: 80%">
                    <div class="chart-bar-tooltip">₹80,000</div>
                  </div>
                  <span class="chart-label">Apr</span>
                </div>
                <div class="chart-bar-wrapper">
                  <div class="chart-bar" style="height: 95%">
                    <div class="chart-bar-tooltip">₹95,000 (May)</div>
                  </div>
                  <span class="chart-label">May</span>
                </div>
                <div class="chart-bar-wrapper">
                  <!-- Current Month -->
                  <div class="chart-bar" style="height: calc(10% + ${Math.min(totalRevenue / 1000, 85)}%)">
                    <div class="chart-bar-tooltip">₹${totalRevenue} (Jun)</div>
                  </div>
                  <span class="chart-label">Jun</span>
                </div>
              </div>
              <p style="font-size: 0.8rem; color: var(--text-gray); margin-top: 10px;">Hover over bars to see precise sales numbers.</p>
            </div>

            <div class="admin-card">
              <h4 style="margin-bottom: 20px;"><i class="fas fa-history"></i> Recent Activity Logs</h4>
              <div style="display: flex; flex-direction: column; gap: 15px; font-size: 0.85rem;">
                <div style="border-left: 3px solid var(--primary-rose-gold); padding-left: 15px;">
                  <strong style="display: block;">New Order Placed</strong>
                  <span style="color: var(--text-gray);">Customer registered order for ₹${state.orders[0]?.total || 1499}</span>
                  <span style="display: block; font-size: 0.75rem; color: var(--text-light);">Just now</span>
                </div>
                <div style="border-left: 3px solid var(--secondary-soft-gold); padding-left: 15px;">
                  <strong style="display: block;">Stock Alert</strong>
                  <span style="color: var(--text-gray);">"Meera Victorian Kundan Choker Set" inventory is low (5 remaining).</span>
                  <span style="display: block; font-size: 0.75rem; color: var(--text-light);">1 hour ago</span>
                </div>
                <div style="border-left: 3px solid #2196F3; padding-left: 15px;">
                  <strong style="display: block;">Coupon Applied</strong>
                  <span style="color: var(--text-gray);">Coupon code "LADYCUTE10" was utilized successfully by customer.</span>
                  <span style="display: block; font-size: 0.75rem; color: var(--text-light);">4 hours ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    } 
    
    else if (tab === 'products') {
      pane.innerHTML = `
        <div class="fade-in-el">
          <div class="admin-card" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 15px;">
            <h3>Product Catalog Management</h3>
            <button class="btn btn-primary" id="admin-add-product-btn" style="padding: 10px 20px;">
              <i class="fas fa-plus"></i> Add New Product
            </button>
          </div>

          <!-- Add/Edit form container (Hidden by default) -->
          <div id="product-form-container" class="admin-card" style="display: none; margin-top: 20px;">
            <h4 id="form-action-title">Add New Product Details</h4>
            <form id="admin-product-form" style="margin-top: 20px;">
              <input type="hidden" id="prod-form-id">
              <div class="form-grid">
                <div>
                  <label class="input-label">Product Name *</label>
                  <input type="text" id="prod-form-name" class="form-input" required placeholder="e.g. Silk Printed Kurti">
                </div>
                <div>
                  <label class="input-label">Category *</label>
                  <select id="prod-form-category" class="form-input" required>
                    <option value="kurtis">Kurtis & Ethnic Wear</option>
                    <option value="jewellery">Imitation Jewellery</option>
                    <option value="accessories">Fashion Accessories</option>
                  </select>
                </div>
                <div>
                  <label class="input-label">Subcategory *</label>
                  <input type="text" id="prod-form-subcategory" class="form-input" required placeholder="e.g. cotton_kurtis or earrings">
                </div>
                <div>
                  <label class="input-label">Fabric / Material Details *</label>
                  <input type="text" id="prod-form-fabric" class="form-input" required placeholder="e.g. Pure Cotton, Rose Gold Plated Alloy">
                </div>
                <div>
                  <label class="input-label">Original Price (₹) *</label>
                  <input type="number" id="prod-form-price" class="form-input" required min="1">
                </div>
                <div>
                  <label class="input-label">Discount Price (₹) *</label>
                  <input type="number" id="prod-form-discprice" class="form-input" required min="1">
                </div>
                <div>
                  <label class="input-label">Stock Quantity *</label>
                  <input type="number" id="prod-form-stock" class="form-input" required min="0" value="10">
                </div>
                <div>
                  <label class="input-label">Primary Image URL *</label>
                  <input type="url" id="prod-form-image" class="form-input" required placeholder="https://unsplash.com/...">
                </div>
                <div class="form-group-full">
                  <label class="input-label">Description</label>
                  <textarea id="prod-form-desc" class="form-input" rows="3" required placeholder="Full description of the product..."></textarea>
                </div>
                <div class="form-group-full">
                  <label class="input-label">Available Sizes (Comma separated)</label>
                  <input type="text" id="prod-form-sizes" class="form-input" value="S, M, L, XL" placeholder="S, M, L, XL or Free Size">
                </div>
              </div>
              <div style="display: flex; gap: 10px; margin-top: 25px;">
                <button type="submit" class="btn btn-primary" style="padding: 10px 25px;">Save Product</button>
                <button type="button" class="btn btn-outline" id="prod-form-cancel" style="padding: 10px 25px;">Cancel</button>
              </div>
            </form>
          </div>

          <!-- Product Table List -->
          <div class="admin-card" style="margin-top: 20px;">
            <div class="admin-table-wrapper">
              <table class="admin-table">
                <thead>
                  <tr>
                    <th>Product Image</th>
                    <th>Product Name</th>
                    <th>Category</th>
                    <th>Original Price</th>
                    <th>Discount Price</th>
                    <th>Stock</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${state.products.map(p => `
                    <tr>
                      <td><img src="${p.images[0]}" style="width: 40px; height: 50px; object-fit: cover; border-radius: 4px;"></td>
                      <td><strong>${p.name}</strong><br><span style="font-size: 0.75rem; color: var(--text-gray);">${p.id}</span></td>
                      <td style="text-transform: uppercase;">${p.category}</td>
                      <td>₹${p.price}</td>
                      <td style="color: var(--primary-rose-gold); font-weight: 600;">₹${p.discountPrice}</td>
                      <td>
                        <span style="font-weight: 500; color: ${p.stock === 0 ? '#E03E3E' : p.stock < 5 ? '#E65100' : 'inherit'}">
                          ${p.stock} pcs
                        </span>
                      </td>
                      <td>
                        <div style="display: flex; gap: 8px;">
                          <button class="nav-btn edit-prod-action" data-id="${p.id}" title="Edit"><i class="fas fa-edit"></i></button>
                          <button class="nav-btn delete-prod-action" data-id="${p.id}" title="Delete" style="color: #E03E3E;"><i class="fas fa-trash-alt"></i></button>
                        </div>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;

      // Bind actions for products
      const formContainer = pane.querySelector('#product-form-container');
      const addBtn = pane.querySelector('#admin-add-product-btn');
      const form = pane.querySelector('#admin-product-form');
      const cancelBtn = pane.querySelector('#prod-form-cancel');

      addBtn.addEventListener('click', () => {
        formContainer.style.display = 'block';
        pane.querySelector('#form-action-title').innerText = "Add New Product Details";
        form.reset();
        pane.querySelector('#prod-form-id').value = '';
        formContainer.scrollIntoView({ behavior: 'smooth' });
      });

      cancelBtn.addEventListener('click', () => {
        formContainer.style.display = 'none';
      });

      // Submit Form (Add/Edit)
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = pane.querySelector('#prod-form-id').value;
        const name = pane.querySelector('#prod-form-name').value;
        const category = pane.querySelector('#prod-form-category').value;
        const subcategory = pane.querySelector('#prod-form-subcategory').value;
        const fabric = pane.querySelector('#prod-form-fabric').value;
        const price = parseInt(pane.querySelector('#prod-form-price').value);
        const discountPrice = parseInt(pane.querySelector('#prod-form-discprice').value);
        const stock = parseInt(pane.querySelector('#prod-form-stock').value);
        const img = pane.querySelector('#prod-form-image').value;
        const desc = pane.querySelector('#prod-form-desc').value;
        const sizesStr = pane.querySelector('#prod-form-sizes').value;
        const sizesArr = sizesStr.split(',').map(s => s.trim());

        if (id) {
          // Edit Mode
          const idx = state.products.findIndex(p => p.id === id);
          if (idx !== -1) {
            state.products[idx] = {
              ...state.products[idx],
              name, category, subcategory, fabric, price, discountPrice, stock,
              images: [img, ...state.products[idx].images.slice(1)],
              description: desc,
              sizes: sizesArr
            };
          }
        } else {
          // Add Mode
          const newId = `lc-${Date.now().toString().slice(-4)}`;
          state.products.unshift({
            id: newId,
            name, category, subcategory, price, discountPrice,
            rating: 5.0,
            fabric,
            sizes: sizesArr,
            colors: [{ name: 'Default', hex: '#B76E79' }],
            images: [img],
            description: desc,
            details: ["Wash Care: Handwash separately"],
            reviews: [],
            stock,
            newArrival: true
          });
        }

        formContainer.style.display = 'none';
        notifyStateChange();
        showAdminToast(id ? "Product edited successfully!" : "Product added successfully!");
      });

      // Bind Edit & Delete buttons
      pane.querySelectorAll('.edit-prod-action').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          const p = state.products.find(prod => prod.id === id);
          if (!p) return;

          formContainer.style.display = 'block';
          pane.querySelector('#form-action-title').innerText = `Edit Product: ${p.name}`;
          pane.querySelector('#prod-form-id').value = p.id;
          pane.querySelector('#prod-form-name').value = p.name;
          pane.querySelector('#prod-form-category').value = p.category;
          pane.querySelector('#prod-form-subcategory').value = p.subcategory;
          pane.querySelector('#prod-form-fabric').value = p.fabric || '';
          pane.querySelector('#prod-form-price').value = p.price;
          pane.querySelector('#prod-form-discprice').value = p.discountPrice;
          pane.querySelector('#prod-form-stock').value = p.stock;
          pane.querySelector('#prod-form-image').value = p.images[0];
          pane.querySelector('#prod-form-desc').value = p.description;
          pane.querySelector('#prod-form-sizes').value = p.sizes.join(', ');

          formContainer.scrollIntoView({ behavior: 'smooth' });
        });
      });

      pane.querySelectorAll('.delete-prod-action').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          if (confirm(`Are you sure you want to remove product ${id}?`)) {
            state.products = state.products.filter(p => p.id !== id);
            notifyStateChange();
            showAdminToast("Product deleted successfully!");
          }
        });
      });
    } 
    
    else if (tab === 'orders') {
      pane.innerHTML = `
        <div class="fade-in-el">
          <div class="admin-card">
            <h3>Customer Order Sheets</h3>
            <p style="font-size: 0.85rem; color: var(--text-gray);">Update shipping status and input tracking codes.</p>
          </div>

          <div class="admin-card" style="margin-top: 20px;">
            <div class="admin-table-wrapper">
              <table class="admin-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer Details</th>
                    <th>Date</th>
                    <th>Total Value</th>
                    <th>Payment</th>
                    <th>Status</th>
                    <th>Tracking Code</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${state.orders.length === 0 ? `<tr><td colspan="8" style="text-align: center; padding: 40px; color: var(--text-light);">No orders recorded in the system yet.</td></tr>` : ''}
                  ${state.orders.map(order => `
                    <tr>
                      <td><strong>#${order.id}</strong></td>
                      <td>
                        <strong>${order.customer.name}</strong><br>
                        <span style="font-size: 0.75rem; color: var(--text-gray);">${order.customer.mobile} | ${order.customer.email}</span>
                      </td>
                      <td>${new Date(order.date).toLocaleDateString()}</td>
                      <td style="font-weight: 600;">₹${order.total}</td>
                      <td style="text-transform: uppercase; font-size: 0.75rem;">${order.paymentMethod}</td>
                      <td>
                        <select class="form-input order-status-select" data-id="${order.id}" style="padding: 5px 10px; width: 120px; font-size: 0.8rem; border-radius: 4px;">
                          <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                          <option value="shipped" ${order.status === 'shipped' ? 'selected' : ''}>Shipped</option>
                          <option value="delivered" ${order.status === 'delivered' ? 'selected' : ''}>Delivered</option>
                          <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                        </select>
                      </td>
                      <td>
                        <input type="text" class="form-input order-tracking-input" data-id="${order.id}" value="${order.trackingCode || ''}" placeholder="Enter Tracking AWB" style="padding: 5px 10px; width: 140px; font-size: 0.8rem; border-radius: 4px;">
                      </td>
                      <td>
                        <button class="btn btn-primary save-order-row-btn" data-id="${order.id}" style="padding: 6px 12px; font-size: 0.75rem;">Save</button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;

      // Bind save buttons
      pane.querySelectorAll('.save-order-row-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          const row = btn.closest('tr');
          const status = row.querySelector('.order-status-select').value;
          const tracking = row.querySelector('.order-tracking-input').value;

          const order = state.orders.find(o => o.id === id);
          if (order) {
            order.status = status;
            order.trackingCode = tracking;
            notifyStateChange();
            showAdminToast(`Order #${id} updated successfully!`);
          }
        });
      });
    } 
    
    else if (tab === 'customers') {
      // Aggregate Customers
      const ordersByCust = {};
      state.orders.forEach(o => {
        if (!ordersByCust[o.customer.email]) {
          ordersByCust[o.customer.email] = {
            name: o.customer.name,
            mobile: o.customer.mobile,
            orders: 0,
            spent: 0
          };
        }
        ordersByCust[o.customer.email].orders++;
        ordersByCust[o.customer.email].spent += o.total;
      });

      pane.innerHTML = `
        <div class="fade-in-el">
          <div class="admin-card">
            <h3>Registered Customers Database</h3>
            <p style="font-size: 0.85rem; color: var(--text-gray);">List of customers who registered or completed purchases.</p>
          </div>

          <div class="admin-card" style="margin-top: 20px;">
            <div class="admin-table-wrapper">
              <table class="admin-table">
                <thead>
                  <tr>
                    <th>Customer Name</th>
                    <th>Email Address</th>
                    <th>Mobile Phone</th>
                    <th style="text-align: center;">Orders Completed</th>
                    <th>Total Amount Spent</th>
                  </tr>
                </thead>
                <tbody>
                  <!-- Adding some mock items alongside checkout customers -->
                  <tr>
                    <td><strong>Roshni Malhotra</strong></td>
                    <td>roshni.malhotra@gmail.com</td>
                    <td>+91 98765 43210</td>
                    <td style="text-align: center;">3</td>
                    <td style="font-weight:600; color:var(--primary-rose-gold)">₹8,990</td>
                  </tr>
                  <tr>
                    <td><strong>Ananya Patel</strong></td>
                    <td>ananya.patel@yahoo.com</td>
                    <td>+91 91234 56789</td>
                    <td style="text-align: center;">1</td>
                    <td style="font-weight:600; color:var(--primary-rose-gold)">₹1,499</td>
                  </tr>
                  ${Object.keys(ordersByCust).map(email => `
                    <tr>
                      <td><strong>${ordersByCust[email].name}</strong></td>
                      <td>${email}</td>
                      <td>${ordersByCust[email].mobile}</td>
                      <td style="text-align: center;">${ordersByCust[email].orders}</td>
                      <td style="font-weight:600; color:var(--primary-rose-gold)">₹${ordersByCust[email].spent}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    } 
    
    else if (tab === 'coupons') {
      pane.innerHTML = `
        <div class="fade-in-el">
          <div class="admin-card" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 15px;">
            <h3>Promo Coupon Management</h3>
            <div style="display: flex; gap: 10px;">
              <input type="text" id="new-coupon-code" class="form-input" placeholder="e.g. SAVE30" style="padding: 10px 15px; width: 140px; font-size: 0.85rem;">
              <input type="number" id="new-coupon-discount" class="form-input" placeholder="Disc %" style="padding: 10px 15px; width: 100px; font-size: 0.85rem;" min="1" max="100">
              <button class="btn btn-primary" id="admin-add-coupon-btn" style="padding: 10px 20px;">
                <i class="fas fa-plus"></i> Add
              </button>
            </div>
          </div>

          <div class="admin-card" style="margin-top: 20px;">
            <div class="admin-table-wrapper">
              <table class="admin-table">
                <thead>
                  <tr>
                    <th>Coupon Code</th>
                    <th>Discount Rate (%)</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${Object.keys(state.coupons).map(code => `
                    <tr>
                      <td><strong style="background: rgba(183, 110, 121, 0.1); padding: 5px 12px; border-radius: 4px; color: var(--primary-rose-gold);">${code}</strong></td>
                      <td>${state.coupons[code] * 100}% Discount</td>
                      <td><span class="order-status-badge status-delivered">Active</span></td>
                      <td>
                        <button class="nav-btn delete-coupon-btn" data-code="${code}" style="color: #E03E3E;"><i class="fas fa-trash-alt"></i> Delete</button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;

      // Bind Coupon Actions
      pane.querySelector('#admin-add-coupon-btn').addEventListener('click', () => {
        const codeInput = pane.querySelector('#new-coupon-code');
        const discInput = pane.querySelector('#new-coupon-discount');
        const code = codeInput.value.toUpperCase().trim();
        const discount = parseInt(discInput.value);

        if (!code || isNaN(discount) || discount < 1 || discount > 100) {
          alert("Please enter a valid coupon code and discount percentage (1-100).");
          return;
        }

        state.coupons[code] = discount / 100;
        codeInput.value = '';
        discInput.value = '';
        notifyStateChange();
        showAdminToast(`Coupon ${code} added!`);
      });

      pane.querySelectorAll('.delete-coupon-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const code = btn.getAttribute('data-code');
          if (confirm(`Delete coupon code ${code}?`)) {
            delete state.coupons[code];
            notifyStateChange();
            showAdminToast(`Coupon ${code} deleted.`);
          }
        });
      });
    } 
    
    else if (tab === 'banners') {
      pane.innerHTML = `
        <div class="fade-in-el">
          <div class="admin-card">
            <h3>Homepage Banner & Content Override</h3>
            <p style="font-size: 0.85rem; color: var(--text-gray);">Modify the main storefront showcase presentation slides.</p>
          </div>

          <div class="admin-card" style="margin-top: 20px;">
            <form id="admin-banner-form">
              <div class="form-grid">
                <div class="form-group-full">
                  <label class="input-label">Hero Title Headline *</label>
                  <input type="text" id="banner-form-title" class="form-input" required value="${state.banners.title || 'Elegant Fashion For Every Woman'}">
                </div>
                <div class="form-group-full">
                  <label class="input-label">Hero Subtitle *</label>
                  <input type="text" id="banner-form-subtitle" class="form-input" required value="${state.banners.subtitle || 'Discover Premium Kurtis & Trendy Jewellery Designed To Make You Shine.'}">
                </div>
                <div>
                  <label class="input-label">Banner Image Source (Local file or URL)</label>
                  <input type="text" id="banner-form-image" class="form-input" value="${state.banners.image || 'hero_banner.png'}">
                </div>
                <div>
                  <label class="input-label">Action Link Destination</label>
                  <input type="text" id="banner-form-link" class="form-input" value="${state.banners.link || '#shop'}">
                </div>
              </div>
              <button type="submit" class="btn btn-primary" style="margin-top: 25px; padding: 10px 25px;">
                Update Storefront Banner
              </button>
            </form>
          </div>
        </div>
      `;

      // Bind banner submission
      pane.querySelector('#admin-banner-form').addEventListener('submit', (e) => {
        e.preventDefault();
        state.banners.title = pane.querySelector('#banner-form-title').value;
        state.banners.subtitle = pane.querySelector('#banner-form-subtitle').value;
        state.banners.image = pane.querySelector('#banner-form-image').value;
        state.banners.link = pane.querySelector('#banner-form-link').value;
        
        notifyStateChange();
        showAdminToast("Homepage banner updated!");
      });
    }
  }
}

// Custom internal notification system for Admin actions
function showAdminToast(msg) {
  const container = document.querySelector('.toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast-notification toast-success';
  toast.innerHTML = `
    <i class="fas fa-check-circle" style="color: var(--primary-rose-gold)"></i>
    <span>${msg}</span>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(50px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}
