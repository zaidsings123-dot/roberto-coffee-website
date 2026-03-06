/* ===================================================
   ROBERTO COFFEE — PRODUCT PAGE INTERACTIONS
   =================================================== */
document.addEventListener('DOMContentLoaded', () => {

    /* ──────────────────────────────────────────────────
       CATEGORY FILTER TABS
       ────────────────────────────────────────────────── */
    const tabs = document.querySelectorAll('.filter-tab');
    const cards = document.querySelectorAll('.shop-card');
    const countEl = document.querySelector('.product-count strong');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const filter = tab.dataset.filter;
            let visible = 0;

            cards.forEach(card => {
                const cat = card.dataset.category;
                if (filter === 'all' || cat === filter) {
                    card.style.display = '';
                    card.style.animation = 'cardFadeIn .5s ease forwards';
                    visible++;
                } else {
                    card.style.display = 'none';
                }
            });

            if (countEl) countEl.textContent = visible;
        });
    });

    /* ──────────────────────────────────────────────────
       SORT SELECT
       ────────────────────────────────────────────────── */
    const sortSelect = document.getElementById('sortSelect');
    const grid = document.querySelector('.shop-grid');

    if (sortSelect && grid) {
        sortSelect.addEventListener('change', () => {
            const val = sortSelect.value;
            const arr = Array.from(cards);

            arr.sort((a, b) => {
                if (val === 'price-low') return +a.dataset.price - +b.dataset.price;
                if (val === 'price-high') return +b.dataset.price - +a.dataset.price;
                if (val === 'rating') return +b.dataset.rating - +a.dataset.rating;
                return 0; // featured = original order
            });

            arr.forEach(c => grid.appendChild(c));
        });
    }

    /* ──────────────────────────────────────────────────
       3D CARD TILT ON HOVER
       ────────────────────────────────────────────────── */
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect();
            const x = e.clientX - r.left, y = e.clientY - r.top;
            const rotX = ((y - r.height / 2) / (r.height / 2)) * -6;
            const rotY = ((x - r.width / 2) / (r.width / 2)) * 6;
            card.style.transform = `perspective(800px) translateY(-10px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
            card.style.transition = 'transform 0.12s ease';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
            card.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.4s ease';
        });
    });

    /* ──────────────────────────────────────────────────
       ADD TO CART BUTTON FEEDBACK
       ────────────────────────────────────────────────── */
    document.querySelectorAll('.add-cart-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const original = btn.textContent;
            btn.textContent = 'Added ✓';
            btn.style.background = '#27ae60';
            setTimeout(() => {
                btn.textContent = original;
                btn.style.background = '';
            }, 1500);
        });
    });

});

/* card fade-in animation for filter */
const style = document.createElement('style');
style.textContent = `
  @keyframes cardFadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);
