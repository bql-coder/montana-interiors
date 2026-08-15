/* ============================================
   Montana Interiors — Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ---- Hero load state ---- */
    document.querySelector('.hero').classList.add('loaded');

    /* ---- Nav scroll ---- */
    const nav = document.getElementById('nav');

    const onScroll = () => {
        nav.classList.toggle('nav--solid', window.scrollY > 80);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---- Mobile nav ---- */
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        links.classList.toggle('active');
        document.body.style.overflow = links.classList.contains('active') ? 'hidden' : '';
    });

    document.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            links.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && links.classList.contains('active')) toggle.click();
    });

    /* ---- Scroll reveal ---- */
    const revealEls = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => observer.observe(el));

    /* ---- Stats counter ---- */
    const statEls = document.querySelectorAll('.stat__num');

    const countObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const max = parseInt(el.getAttribute('data-to'));
                animateNum(el, max);
                countObs.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statEls.forEach(el => countObs.observe(el));

    const animateNum = (el, max) => {
        const dur = 2000;
        const start = performance.now();
        el.textContent = '0';

        const tick = (now) => {
            const t = Math.min((now - start) / dur, 1);
            const e = 1 - Math.pow(1 - t, 3);
            const v = Math.round(e * max);
            el.textContent = (v > 0 ? v + '+' : '');
            if (t < 1) requestAnimationFrame(tick);
            else el.textContent = max + '+';
        };
        requestAnimationFrame(tick);
    };

    /* ---- Gallery ---- */
    const grid = document.getElementById('workGrid');

    const items = [
        { label: 'Custom Drapery', desc: 'Bespoke curtain design', img: 'images/IMG-20260810-WA0071.jpg' },
        { label: 'Luxury Drapery', desc: 'Premium fabric curtains', img: 'images/IMG-20260810-WA0079.jpg', tall: true },
        { label: 'Elegant Living', desc: 'Living room styling', img: 'images/IMG-20260810-WA0073.jpg' },
        { label: 'Window Detail', desc: 'Bespoke treatments', img: 'images/IMG-20260810-WA0078.jpg', wide: true },
        { label: 'Bedroom Decor', desc: 'Serene spaces', img: 'images/IMG-20260810-WA0074.jpg' },
        { label: 'Curtain Collection', desc: 'Curated fabrics', img: 'images/IMG-20260810-WA0075.jpg', wide: true },
        { label: 'Soft Textures', desc: 'Light & fabric play', img: 'images/IMG-20260810-WA0081.jpg', tall: true },
        { label: 'Décor Details', desc: 'Accessories & accents', img: 'images/IMG-20260810-WA0077.jpg' },
        { label: 'Master Suite', desc: 'Quiet luxury', img: 'images/IMG-20260810-WA0082.jpg' },
        { label: 'Refined Finishes', desc: 'Complete styling', img: 'images/IMG-20260810-WA0083.jpg' }
    ];

    items.forEach((item, i) => {
        const el = document.createElement('div');
        el.className = 'work-item reveal';
        el.style.transitionDelay = `${i * 0.06}s`;
        el.setAttribute('aria-label', `${item.label} — ${item.desc}`);

        let aspect = '1 / 1';
        if (item.wide) aspect = '16 / 10';
        if (item.tall) aspect = '3 / 4';
        el.style.aspectRatio = aspect;

        el.innerHTML = `
            <div class="work-item__img" style="background-image: url('${item.img}');"></div>
            <div class="work-item__overlay">
                <strong>${item.label}</strong>
                <span>${item.desc}</span>
            </div>
        `;

        grid.appendChild(el);
        observer.observe(el);
    });

    /* ---- Contact form ---- */
    const form = document.getElementById('contactForm');
    const inputs = form.querySelectorAll('input, textarea');

    inputs.forEach(inp => {
        inp.addEventListener('input', () => { inp.style.borderColor = ''; });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        inputs.forEach(inp => { inp.style.borderColor = ''; });

        const data = Object.fromEntries(new FormData(form));
        let ok = true;

        form.querySelectorAll('[required]').forEach(f => {
            if (!f.value.trim()) {
                f.style.borderColor = '#c87a7a';
                ok = false;
            }
        });

        if (!ok) { toast('Please fill in all required fields.'); return; }

        if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
            document.getElementById('email').style.borderColor = '#c87a7a';
            toast('Please enter a valid email address.');
            return;
        }

        toast('Thank you! We will get back to you shortly.', true);
        form.reset();
    });

    /* ---- Toast ---- */
    const toast = (msg, success = false) => {
        const old = document.querySelector('.toast');
        if (old) old.remove();

        const el = document.createElement('div');
        el.className = `toast ${success ? 'toast--ok' : ''}`;
        el.textContent = msg;
        document.body.appendChild(el);

        requestAnimationFrame(() => el.classList.add('visible'));
        setTimeout(() => {
            el.classList.remove('visible');
            setTimeout(() => el.remove(), 500);
        }, 3500);
    };

    /* ---- Footer year ---- */
    const yr = document.getElementById('year');
    if (yr) yr.textContent = new Date().getFullYear();

    /* ---- Smooth scroll ---- */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', (e) => {
            const id = a.getAttribute('href');
            if (id === '#') return;
            const target = document.querySelector(id);
            if (!target) return;
            e.preventDefault();
            const offset = nav.offsetHeight;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    });

});
