/* ===================================================
   ROBERTO COFFEE — CART DRAWER SYSTEM
   Self-contained: injects HTML, manages state
   =================================================== */
(function () {
    'use strict';

    /* ── PRODUCT DATA ── */
    const PRODUCTS = {
        classic: { name: 'Roberto Classic', price: 490, img: 'product1.png', variant: 'Pouch / 250gms / Whole Beans', roast: 'MEDIUM DARK ROAST' },
        signature: { name: 'Roberto Signature', price: 540, img: 'product2.png', variant: 'Pouch / 250gms / Whole Beans', roast: 'MEDIUM ROAST' },
        reserve: { name: 'Roberto Reserve', price: 630, img: 'product3.png', variant: 'Pouch / 250gms / Whole Beans', roast: 'SIGNATURE BLEND' },
        espresso: { name: 'Roberto Espresso Forte', price: 580, img: 'product4.png', variant: 'Pouch / 200gms / Fine Grind', roast: 'DARK ROAST' },
        decaf: { name: 'Roberto Decaf Harmony', price: 460, img: 'product5.png', variant: 'Pouch / 250gms / Whole Beans', roast: 'DECAF' },
        coldpress: { name: 'Roberto Cold Press', price: 390, img: 'product6.png', variant: 'Bottle / 500ml', roast: 'COLD BREW' },
    };

    let cart = [];
    let cartOpen = false;

    /* ── INJECT HTML ── */
    function injectCartHTML() {
        // Cart icon in navbar
        const navContainer = document.querySelector('.nav-container');
        if (navContainer) {
            const orderBtn = navContainer.querySelector('.btn-order-nav');
            const cartIcon = document.createElement('button');
            cartIcon.className = 'nav-cart';
            cartIcon.id = 'navCartBtn';
            cartIcon.setAttribute('aria-label', 'Open cart');
            cartIcon.innerHTML = '🛒<span class="nav-cart-badge" id="navBadge">0</span>';
            if (orderBtn) navContainer.insertBefore(cartIcon, orderBtn);
            else navContainer.appendChild(cartIcon);
        }

        // Cart overlay + drawer + suggestions
        const cartHTML = `
    <div class="cart-overlay" id="cartOverlay"></div>
    <div class="cart-suggest" id="cartSuggest">
      <div class="suggest-header">YOU MAY ALSO LIKE</div>
      <div class="suggest-list">
        <div class="suggest-card" data-product="signature">
          <div class="suggest-card-img" style="background:#D4920F"><img src="product2.png" alt="Roberto Signature" /></div>
          <div class="suggest-card-name">Roberto Signature</div>
          <div class="suggest-card-price">₹ 540</div>
          <button class="suggest-buy" data-product="signature">Quick Buy</button>
        </div>
        <div class="suggest-card" data-product="reserve">
          <div class="suggest-card-img" style="background:rgba(193,122,46,.25)"><img src="product3.png" alt="Roberto Reserve" /></div>
          <div class="suggest-card-name">Roberto Reserve</div>
          <div class="suggest-card-price">₹ 630</div>
          <button class="suggest-buy" data-product="reserve">Quick Buy</button>
        </div>
        <div class="suggest-card" data-product="decaf">
          <div class="suggest-card-img" style="background:rgba(143,188,143,.18)"><img src="product5.png" alt="Roberto Decaf Harmony" /></div>
          <div class="suggest-card-name">Roberto Decaf Harmony</div>
          <div class="suggest-card-price">₹ 460</div>
          <button class="suggest-buy" data-product="decaf">Quick Buy</button>
        </div>
      </div>
    </div>
    <div class="cart-drawer" id="cartDrawer">
      <div class="cart-header">
        <span class="cart-count-text"><span class="num" id="cartCountText">0</span> items</span>
        <button class="cart-close" id="cartCloseBtn">✕</button>
      </div>
      <div class="cart-items" id="cartItems"></div>
      <div class="cart-footer" id="cartFooter" style="display:none">
        <div class="cart-footer-row1">
          <button class="cart-note-toggle" id="noteToggle">Add order note</button>
          <span class="cart-tax-info">Shipping & taxes included</span>
        </div>
        <div class="cart-note-area" id="noteArea"><textarea placeholder="Add a note to your order..."></textarea></div>
        <button class="cart-checkout" id="checkoutBtn"><span class="checkout-lock">🔒</span> CHECKOUT • <span id="checkoutTotal">₹ 0</span></button>
      </div>
    </div>`;
        document.body.insertAdjacentHTML('beforeend', cartHTML);
    }

    /* ── OPEN / CLOSE ── */
    function openCart() {
        cartOpen = true;
        document.getElementById('cartOverlay').classList.add('open');
        document.getElementById('cartDrawer').classList.add('open');
        document.getElementById('cartSuggest').classList.add('open');
        document.body.style.overflow = 'hidden';
    }
    function closeCart() {
        cartOpen = false;
        document.getElementById('cartOverlay').classList.remove('open');
        document.getElementById('cartDrawer').classList.remove('open');
        document.getElementById('cartSuggest').classList.remove('open');
        document.body.style.overflow = '';
    }

    /* ── UPDATE BADGE ── */
    function updateBadge() {
        const total = cart.reduce((s, i) => s + i.qty, 0);
        const badge = document.getElementById('navBadge');
        const countText = document.getElementById('cartCountText');
        if (badge) {
            badge.textContent = total;
            badge.classList.toggle('visible', total > 0);
            badge.classList.add('bounce');
            setTimeout(() => badge.classList.remove('bounce'), 300);
        }
        if (countText) {
            countText.textContent = total;
            countText.classList.add('bounce');
            setTimeout(() => countText.classList.remove('bounce'), 300);
        }
    }

    /* ── RENDER CART ── */
    function renderCart() {
        const container = document.getElementById('cartItems');
        const footer = document.getElementById('cartFooter');
        updateBadge();

        if (cart.length === 0) {
            container.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon">☕</div>
          <h3>Your cart is empty</h3>
          <p>Add your favourite Roberto blend</p>
          <a href="product.html" class="cart-empty-btn" onclick="event.stopPropagation()">Browse Products</a>
        </div>`;
            footer.style.display = 'none';
            return;
        }

        footer.style.display = '';
        let html = '';
        cart.forEach((item, i) => {
            html += `
      <div class="cart-item" data-index="${i}">
        <div class="cart-item-img"><img src="${item.img}" alt="${item.name}" /></div>
        <div class="cart-item-details">
          <div class="cart-item-row1">
            <span class="cart-item-name">${item.name}</span>
            <span class="cart-item-price" id="price-${i}">₹ ${(item.price * item.qty).toLocaleString('en-IN')}</span>
          </div>
          <div class="cart-item-variant">${item.variant}</div>
          <div class="cart-item-controls">
            <div class="cart-qty">
              <button class="cart-qty-btn" data-action="minus" data-index="${i}">−</button>
              <span class="cart-qty-num" id="qty-${i}">${item.qty}</span>
              <button class="cart-qty-btn" data-action="plus" data-index="${i}">+</button>
            </div>
            <button class="cart-remove" data-index="${i}">Remove</button>
          </div>
        </div>
      </div>`;
        });
        container.innerHTML = html;
        updateTotal();
    }

    function updateTotal() {
        const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
        const el = document.getElementById('checkoutTotal');
        if (el) el.textContent = `₹ ${total.toLocaleString('en-IN')}`;
    }

    function flashPrice(index) {
        const el = document.getElementById(`price-${index}`);
        if (!el) return;
        el.textContent = `₹ ${(cart[index].price * cart[index].qty).toLocaleString('en-IN')}`;
        el.classList.add('flash');
        setTimeout(() => el.classList.remove('flash'), 350);
        updateTotal();
    }

    /* ── ADD TO CART ── */
    function addToCart(productKey) {
        const p = PRODUCTS[productKey];
        if (!p) return;
        const existing = cart.findIndex(i => i.key === productKey);
        if (existing >= 0) {
            cart[existing].qty++;
        } else {
            cart.push({ key: productKey, name: p.name, price: p.price, img: p.img, variant: p.variant, qty: 1 });
        }
        renderCart();
        openCart();
    }

    /* ── EVENT DELEGATION ── */
    function setupEvents() {
        // Nav cart icon
        document.getElementById('navCartBtn')?.addEventListener('click', () => {
            cartOpen ? closeCart() : openCart();
        });

        // Close
        document.getElementById('cartCloseBtn')?.addEventListener('click', closeCart);
        document.getElementById('cartOverlay')?.addEventListener('click', closeCart);

        // Escape key
        document.addEventListener('keydown', e => { if (e.key === 'Escape' && cartOpen) closeCart(); });

        // Cart items delegation
        document.getElementById('cartItems')?.addEventListener('click', e => {
            const btn = e.target.closest('[data-action]');
            const rem = e.target.closest('.cart-remove');
            if (btn) {
                const i = +btn.dataset.index;
                if (btn.dataset.action === 'plus') {
                    cart[i].qty++;
                    const qn = document.getElementById(`qty-${i}`);
                    if (qn) { qn.textContent = cart[i].qty; qn.style.animation = 'none'; qn.offsetHeight; qn.style.animation = 'numFlipUp .3s ease'; }
                    flashPrice(i);
                    updateBadge();
                } else if (btn.dataset.action === 'minus') {
                    cart[i].qty--;
                    if (cart[i].qty <= 0) {
                        removeItem(i);
                    } else {
                        const qn = document.getElementById(`qty-${i}`);
                        if (qn) { qn.textContent = cart[i].qty; qn.style.animation = 'none'; qn.offsetHeight; qn.style.animation = 'numFlipDown .3s ease'; }
                        flashPrice(i);
                        updateBadge();
                    }
                }
            }
            if (rem) removeItem(+rem.dataset.index);
        });

        // Note toggle
        document.getElementById('noteToggle')?.addEventListener('click', () => {
            document.getElementById('noteArea')?.classList.toggle('open');
        });

        // Checkout
        document.getElementById('checkoutBtn')?.addEventListener('click', function () {
            this.classList.add('clicked');
            this.style.transform = 'scale(0.97)';
            setTimeout(() => { this.style.transform = ''; this.classList.remove('clicked'); }, 400);
        });

        // Suggest buy
        document.getElementById('cartSuggest')?.addEventListener('click', e => {
            const buy = e.target.closest('.suggest-buy');
            if (buy) addToCart(buy.dataset.product);
        });

        // Intercept ADD TO CART on product detail page only
        document.addEventListener('click', e => {
            // Product detail page Add to Cart
            const addCartPD = e.target.closest('#addCartBtn');
            if (addCartPD) {
                e.preventDefault();
                const params = new URLSearchParams(window.location.search);
                const key = params.get('product') || 'classic';
                addToCart(key);
                addCartPD.textContent = '✓ ADDED!';
                addCartPD.style.background = '#C8860A';
                setTimeout(() => { addCartPD.textContent = 'ADD TO CART'; addCartPD.style.background = ''; }, 1500);
                return;
            }

            // Homepage QUICK BUY buttons → let them navigate to product-detail page naturally
            // (no interception needed, <a> tags handle navigation)
        });
    }

    function removeItem(index) {
        const el = document.querySelectorAll('.cart-item')[index];
        if (el) {
            el.classList.add('removing');
            setTimeout(() => {
                cart.splice(index, 1);
                renderCart();
            }, 400);
        } else {
            cart.splice(index, 1);
            renderCart();
        }
    }

    /* ── INIT ── */
    function init() {
        injectCartHTML();
        setupEvents();
        renderCart();
    }

    // Inject keyframes for qty flip
    const s = document.createElement('style');
    s.textContent = `
    @keyframes numFlipUp { 0%{transform:translateY(-10px);opacity:0} 100%{transform:translateY(0);opacity:1} }
    @keyframes numFlipDown { 0%{transform:translateY(10px);opacity:0} 100%{transform:translateY(0);opacity:1} }
  `;
    document.head.appendChild(s);

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
