/* ===================================================
   ROBERTO COFFEE — PRODUCT DETAIL INTERACTIONS
   =================================================== */
document.addEventListener('DOMContentLoaded', () => {

    /* ──────────────────────────────────────────────────
       THUMBNAIL GALLERY — crossfade swap
       ────────────────────────────────────────────────── */
    const mainImg = document.getElementById('pdMainImg');
    const thumbs = document.querySelectorAll('.pd-thumb');

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            thumbs.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            const newSrc = thumb.dataset.src;
            // crossfade
            mainImg.style.opacity = '0';
            setTimeout(() => {
                mainImg.src = newSrc;
                mainImg.style.opacity = '1';
            }, 300);
        });
    });

    /* ──────────────────────────────────────────────────
       PILL SELECTORS (Pack, Size, Grind)
       ────────────────────────────────────────────────── */
    document.querySelectorAll('.pd-pills').forEach(group => {
        group.querySelectorAll('.pd-pill').forEach(pill => {
            pill.addEventListener('click', () => {
                group.querySelectorAll('.pd-pill').forEach(p => p.classList.remove('active'));
                pill.classList.add('active');

                // Dynamic price update for size pills
                if (group.id === 'sizePills' && pill.dataset.price) {
                    const priceEl = document.getElementById('pdPrice');
                    const qty = parseInt(document.getElementById('qtyNum').textContent);
                    const unitPrice = parseInt(pill.dataset.price);
                    priceEl.textContent = `₹ ${(unitPrice * qty).toLocaleString('en-IN')}`;
                    priceEl.classList.add('flash');
                    setTimeout(() => priceEl.classList.remove('flash'), 400);
                }
            });
        });
    });

    /* ──────────────────────────────────────────────────
       QUANTITY SELECTOR
       ────────────────────────────────────────────────── */
    const qtyNum = document.getElementById('qtyNum');
    const qtyMinus = document.getElementById('qtyMinus');
    const qtyPlus = document.getElementById('qtyPlus');
    let quantity = 1;

    function updatePrice() {
        const activeSize = document.querySelector('#sizePills .pd-pill.active');
        const unitPrice = activeSize ? parseInt(activeSize.dataset.price) : 490;
        const priceEl = document.getElementById('pdPrice');
        priceEl.textContent = `₹ ${(unitPrice * quantity).toLocaleString('en-IN')}`;
        priceEl.classList.add('flash');
        setTimeout(() => priceEl.classList.remove('flash'), 400);
    }

    qtyPlus.addEventListener('click', () => {
        if (quantity < 10) {
            quantity++;
            qtyNum.textContent = quantity;
            qtyNum.style.animation = 'none';
            qtyNum.offsetHeight; // reflow
            qtyNum.style.animation = 'numFlip .3s ease';
            updatePrice();
        }
    });

    qtyMinus.addEventListener('click', () => {
        if (quantity > 1) {
            quantity--;
            qtyNum.textContent = quantity;
            qtyNum.style.animation = 'none';
            qtyNum.offsetHeight;
            qtyNum.style.animation = 'numFlip .3s ease';
            updatePrice();
        }
    });

    /* ──────────────────────────────────────────────────
       ADD TO CART — feedback
       ────────────────────────────────────────────────── */
    const addCartBtn = document.getElementById('addCartBtn');
    addCartBtn.addEventListener('click', () => {
        addCartBtn.textContent = '✓ ADDED!';
        addCartBtn.style.background = '#C8860A';
        addCartBtn.style.transform = 'scale(0.96)';
        setTimeout(() => { addCartBtn.style.transform = 'scale(1)'; }, 150);
        setTimeout(() => {
            addCartBtn.textContent = 'ADD TO CART';
            addCartBtn.style.background = '';
        }, 2000);
    });

    /* ──────────────────────────────────────────────────
       PROCESS TABS (Know Your Coffee)
       ────────────────────────────────────────────────── */
    const procTabs = document.querySelectorAll('.pd-proc-tab');
    const procContents = document.querySelectorAll('[data-tab-content]');

    procTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            procTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            procContents.forEach(c => c.classList.remove('active'));
            const target = document.querySelector(`[data-tab-content="${tab.dataset.tab}"]`);
            if (target) target.classList.add('active');
        });
    });

    /* ──────────────────────────────────────────────────
       FAQ ACCORDION
       ────────────────────────────────────────────────── */
    document.querySelectorAll('.pd-faq-q').forEach(q => {
        q.addEventListener('click', () => {
            const item = q.parentElement;
            const wasOpen = item.classList.contains('open');
            document.querySelectorAll('.pd-faq-item').forEach(i => i.classList.remove('open'));
            if (!wasOpen) item.classList.add('open');
        });
    });

    /* ──────────────────────────────────────────────────
       SCROLL REVEALS (IntersectionObserver)
       ────────────────────────────────────────────────── */
    const fadeObs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                fadeObs.unobserve(e.target);
            }
        });
    }, { threshold: 0.12 });
    document.querySelectorAll('.fade-in').forEach(el => fadeObs.observe(el));

    /* ──────────────────────────────────────────────────
       REVIEW BARS — animate width on scroll
       ────────────────────────────────────────────────── */
    const barObs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                document.querySelectorAll('.pd-bar-fill').forEach((bar, i) => {
                    setTimeout(() => bar.classList.add('bar-animate'), i * 150);
                });
                barObs.unobserve(e.target);
            }
        });
    }, { threshold: 0.3 });
    const ratingSection = document.querySelector('.pd-rating-summary');
    if (ratingSection) barObs.observe(ratingSection);

    /* ──────────────────────────────────────────────────
       TASTING NOTES — idle float after load
       ────────────────────────────────────────────────── */
    setTimeout(() => {
        document.querySelectorAll('.pd-taste-icon').forEach((icon, i) => {
            icon.style.animation = `tasteFloat 3s ease-in-out ${i * 0.3}s infinite`;
        });
    }, 1500);

    /* ──────────────────────────────────────────────────
       NAVBAR (reuse from main if script.js not loaded)
       ────────────────────────────────────────────────── */
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            hamburger.classList.toggle('active');
        });
    }
});

/* Inject keyframe for quantity flip + taste float */
const s = document.createElement('style');
s.textContent = `
  @keyframes numFlip {
    0%   { transform: translateY(-10px); opacity:0; }
    100% { transform: translateY(0); opacity:1; }
  }
  @keyframes tasteFloat {
    0%,100% { transform: translateY(0); }
    50%     { transform: translateY(-8px); }
  }
`;
document.head.appendChild(s);
