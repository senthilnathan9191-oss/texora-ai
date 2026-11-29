// TEXORA AI — Shared Navigation & Utility Functions

// ─── Navigation component ───────────────────────────────────────────────────
function buildNav(activePage) {
  const pages = [
    { href: 'index.html', label: 'Home' },
    { href: 'product.html', label: 'Product' },
    { href: 'features.html', label: 'Features' },
    { href: 'ai-intelligence.html', label: 'AI Intelligence' },
    { href: 'security.html', label: 'Security' },
    { href: 'about.html', label: 'About' },
    { href: 'contact.html', label: 'Contact' },
  ];

  const navHTML = `
    <nav class="navbar" id="mainNav">
      <a href="index.html" class="nav-logo">
        <div class="logo-icon">T</div>
        TEXORA <span>AI</span>
      </a>
      <ul class="nav-links" id="navLinks">
        ${pages.map(p => `<li><a href="${p.href}" class="${p.href === activePage ? 'active' : ''}">${p.label}</a></li>`).join('')}
      </ul>
      <div class="nav-actions">
        <a href="login.html" class="btn btn-ghost" style="display:none;" id="loginBtn">Login</a>
        <a href="dashboard.html" class="btn btn-primary btn-sm">Open Dashboard</a>
        <button class="nav-toggle" id="navToggle" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>`;

  document.body.insertAdjacentHTML('afterbegin', navHTML);

  // Scroll effect
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  });

  // Mobile toggle
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
    });
  }

  // Show login btn on desktop
  const loginBtn = document.getElementById('loginBtn');
  if (loginBtn && window.innerWidth >= 768) loginBtn.style.display = '';
}

// ─── Footer component ───────────────────────────────────────────────────────
function buildFooter() {
  const footerHTML = `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="nav-logo" style="margin-bottom:1rem; display:inline-flex;">
            <div class="logo-icon">T</div>
            TEXORA <span>AI</span>
          </a>
          <p>The Intelligence Behind Every Order.<br>
          A voice-first AI operating system built for apparel and garment manufacturers in India.</p>
          <div style="display:flex; gap:0.75rem;">
            <a href="#" class="badge badge-blue" style="font-size:0.75rem;">Tamil</a>
            <a href="#" class="badge badge-teal" style="font-size:0.75rem;">Tanglish</a>
            <a href="#" class="badge badge-blue" style="font-size:0.75rem;">English</a>
          </div>
        </div>
        <div class="footer-col">
          <h5>Product</h5>
          <ul>
            <li><a href="product.html">Overview</a></li>
            <li><a href="features.html">Features</a></li>
            <li><a href="ai-intelligence.html">AI Intelligence</a></li>
            <li><a href="dashboard.html">Dashboard Demo</a></li>
            <li><a href="ai-demo.html">AI Demo</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5>Company</h5>
          <ul>
            <li><a href="about.html">About TEXORA</a></li>
            <li><a href="contact.html">Contact</a></li>
            <li><a href="security.html">Security & Privacy</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5>Get Started</h5>
          <ul>
            <li><a href="login.html">Login</a></li>
            <li><a href="signup.html">Sign Up</a></li>
            <li><a href="contact.html#demo">Request a Demo</a></li>
            <li><a href="dashboard.html">Explore Dashboard</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2024 TEXORA AI. All rights reserved. Built for India's garment manufacturers.</p>
        <p>Less paperwork. Smarter production. Better business decisions.</p>
      </div>
    </div>
  </footer>`;

  document.body.insertAdjacentHTML('beforeend', footerHTML);
}

// ─── Scroll reveal ───────────────────────────────────────────────────────────
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  reveals.forEach(r => observer.observe(r));
}

// ─── Tabs ────────────────────────────────────────────────────────────────────
function initTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const container = btn.closest('[data-tabs]') || btn.parentElement.parentElement;
      const target = btn.dataset.tab;
      container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      container.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = container.querySelector(`[data-panel="${target}"]`);
      if (panel) panel.classList.add('active');
    });
  });
}

// ─── Form validation ─────────────────────────────────────────────────────────
function validateForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return false;
  let valid = true;
  form.querySelectorAll('[required]').forEach(input => {
    const err = input.parentElement.querySelector('.form-error');
    if (!input.value.trim()) {
      valid = false;
      if (err) err.classList.add('show');
      input.style.borderColor = 'var(--red-400)';
    } else {
      if (err) err.classList.remove('show');
      input.style.borderColor = '';
    }
  });
  return valid;
}

// ─── Number counter animation ─────────────────────────────────────────────
function animateCounter(el, target, duration = 1500) {
  const start = 0;
  const startTime = performance.now();
  const update = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(start + (target - start) * eased);
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

// ─── Utility ─────────────────────────────────────────────────────────────────
function formatCurrency(amount) {
  if (amount >= 100000) return '₹' + (amount / 100000).toFixed(1) + 'L';
  if (amount >= 1000) return '₹' + (amount / 1000).toFixed(1) + 'K';
  return '₹' + amount;
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function getStatusBadge(status) {
  const map = {
    'In Production': 'badge-blue',
    'Completed': 'badge-green',
    'At Risk': 'badge-red',
    'Dispatched': 'badge-teal',
    'Pending': 'badge-amber',
    'Quality Check': 'badge-purple',
    'New': 'badge-blue',
  };
  return `<span class="badge ${map[status] || 'badge-blue'}">${status}</span>`;
}

// ─── Sample Data ─────────────────────────────────────────────────────────────
const TEXORA_DATA = {
  company: {
    name: 'Murugan Garments Pvt Ltd',
    location: 'Tiruppur, Tamil Nadu',
    gst: 'Demo Company — Sample Data',
  },
  orders: [
    { id: 'TX1042', customer: 'Chennai Exports Ltd', product: 'Cotton T-Shirts', qty: 1200, unitPrice: 185, fabric: 'Cotton (Black/White)', deadline: '2024-12-15', status: 'At Risk', production: 68, paid: 110000, total: 222000 },
    { id: 'TX1043', customer: 'Bangalore Apparel Co', product: 'Polo Shirts', qty: 800, unitPrice: 220, fabric: 'Cotton Pique', deadline: '2024-12-20', status: 'In Production', production: 45, paid: 88000, total: 176000 },
    { id: 'TX1044', customer: 'Mumbai Fashion House', product: 'Cargo Pants', qty: 500, unitPrice: 420, fabric: 'Denim / Canvas', deadline: '2024-12-28', status: 'Pending', production: 10, paid: 0, total: 210000 },
    { id: 'TX1045', customer: 'Delhi Wholesale Mart', product: 'Kurtas (Cotton)', qty: 2000, unitPrice: 160, fabric: 'Cotton Voile', deadline: '2024-12-18', status: 'In Production', production: 72, paid: 160000, total: 320000 },
    { id: 'TX1046', customer: 'Coimbatore Textiles', product: 'Ladies Tops', qty: 600, unitPrice: 195, fabric: 'Rayon / Crepe', deadline: '2024-12-30', status: 'Quality Check', production: 95, paid: 58500, total: 117000 },
    { id: 'TX1047', customer: 'Erode Garments', product: 'School Uniforms', qty: 3000, unitPrice: 120, fabric: 'Polyester Blend', deadline: '2024-12-10', status: 'Completed', production: 100, paid: 360000, total: 360000 },
  ],
  inventory: [
    { id: 'INV001', item: 'Black Cotton Fabric', category: 'Fabric', unit: 'Metres', stock: 850, minStock: 500, reserved: 720, unit_cost: 95 },
    { id: 'INV002', item: 'White Cotton Fabric', category: 'Fabric', unit: 'Metres', stock: 1200, minStock: 600, reserved: 480, unit_cost: 90 },
    { id: 'INV003', item: 'Cotton Pique', category: 'Fabric', unit: 'Metres', stock: 180, minStock: 300, reserved: 320, unit_cost: 110 },
    { id: 'INV004', item: 'Polyester Blend', category: 'Fabric', unit: 'Metres', stock: 2400, minStock: 800, reserved: 900, unit_cost: 65 },
    { id: 'INV005', item: 'Cotton Voile', category: 'Fabric', unit: 'Metres', stock: 950, minStock: 500, reserved: 800, unit_cost: 85 },
    { id: 'INV006', item: 'Buttons (Brown)', category: 'Accessories', unit: 'Pieces', stock: 15000, minStock: 5000, reserved: 3200, unit_cost: 0.5 },
    { id: 'INV007', item: 'Zippers (Metal)', category: 'Accessories', unit: 'Pieces', stock: 800, minStock: 200, reserved: 500, unit_cost: 12 },
    { id: 'INV008', item: 'Sewing Thread (Black)', category: 'Thread', unit: 'Spools', stock: 45, minStock: 30, reserved: 20, unit_cost: 25 },
    { id: 'INV009', item: 'TEXORA Labels', category: 'Labels', unit: 'Pieces', stock: 50000, minStock: 10000, reserved: 8000, unit_cost: 0.2 },
    { id: 'INV010', item: 'Rayon Crepe', category: 'Fabric', unit: 'Metres', stock: 420, minStock: 200, reserved: 600, unit_cost: 130 },
  ],
  vendors: [
    { id: 'VND001', name: 'Rajan Stitching Works', type: 'Stitching', location: 'Tiruppur', pending: 1200, delivered: 850, rating: 4.5, payable: 36000 },
    { id: 'VND002', name: 'Krishnan Fabrics', type: 'Fabric Supplier', location: 'Coimbatore', pending: 0, delivered: 5000, rating: 4.8, payable: 125000 },
    { id: 'VND003', name: 'Velu Finishing House', type: 'Finishing', location: 'Tiruppur', pending: 400, delivered: 1200, rating: 4.2, payable: 18500 },
    { id: 'VND004', name: 'Senthil Transport', type: 'Logistics', location: 'Tiruppur', pending: 0, delivered: 0, rating: 4.0, payable: 8200 },
    { id: 'VND005', name: 'Murugan Embroidery', type: 'Embroidery', location: 'Salem', pending: 200, delivered: 600, rating: 4.6, payable: 22000 },
  ],
  employees: [
    { id: 'EMP001', name: 'Senthil Kumar', role: 'Cutting Master', tasks: 'TX1042, TX1043', output: 450, target: 500 },
    { id: 'EMP002', name: 'Meena Devi', role: 'Stitching Supervisor', tasks: 'TX1042, TX1045', output: 820, target: 900 },
    { id: 'EMP003', name: 'Ravi Shankar', role: 'QC Inspector', tasks: 'TX1046, TX1047', output: 95, target: 100 },
    { id: 'EMP004', name: 'Lakshmi Priya', role: 'Finishing Worker', tasks: 'TX1046', output: 580, target: 600 },
    { id: 'EMP005', name: 'Kumar Babu', role: 'Packing Worker', tasks: 'TX1047', output: 3000, target: 3000 },
  ],
  aiInsights: [
    { type: 'warning', title: 'Fabric Shortage Risk', desc: 'Cotton Pique stock (180m) is below the reserved quantity (320m) for TX1043. Order additional 200m from Krishnan Fabrics immediately.', order: 'TX1043', action: 'Order Fabric' },
    { type: 'danger', title: 'Delivery Deadline at Risk', desc: 'TX1042 is 32% behind production schedule. At current rate, delivery will be delayed by 3–4 days. Consider engaging Rajan Stitching Works for additional stitching capacity.', order: 'TX1042', action: 'Review Production' },
    { type: 'info', title: 'Payment Overdue', desc: 'Chennai Exports Ltd has ₹1,12,000 outstanding against TX1042. Payment was due 5 days ago. Send a payment reminder.', order: 'TX1042', action: 'Send Reminder' },
    { type: 'warning', title: 'Rayon Crepe Overbooked', desc: 'Reserved quantity (600m) for TX1046 exceeds current stock (420m). Source 200m from alternate supplier before cutting begins.', order: 'TX1046', action: 'Source Material' },
    { type: 'success', title: 'TX1047 Ready for Invoice', desc: 'School Uniform order (TX1047) is fully completed and dispatched. Final invoice of ₹3,60,000 can be raised now.', order: 'TX1047', action: 'Raise Invoice' },
  ],
};

window.TEXORA_DATA = TEXORA_DATA;
