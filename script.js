/* ========================================
   SAMEER AHMAD - Portfolio JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ========================================
    // NAVBAR SCROLL EFFECT
    // ========================================
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');
    const sections = document.querySelectorAll('.section, .hero');
    const navLinks = document.querySelectorAll('.nav-link');

    function handleScroll() {
        const scrollY = window.scrollY;

        // Navbar background
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back to top
        if (scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }

        // Active nav link
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Back to top click
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ========================================
    // MOBILE NAVIGATION
    // ========================================
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // ========================================
    // SCROLL REVEAL ANIMATION (Custom AOS)
    // ========================================
    // threshold 0: a tall block (the stacked project grid on a phone) can never
    // show 10% of itself at once, so it would stay invisible with a ratio threshold.
    const observerOptions = {
        threshold: 0,
        rootMargin: '0px 0px -40px 0px'
    };
    const isSmallScreen = window.matchMedia('(max-width: 768px)').matches;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = parseInt(entry.target.getAttribute('data-aos-delay') || 0, 10);
                // Phones show one column, so desktop stagger delays only feel like lag
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, isSmallScreen ? Math.min(delay, 100) : delay);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });

    // ========================================
    // SKILL BARS ANIMATION
    // ========================================
    const skillBars = document.querySelectorAll('.skill-bar-fill');

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                entry.target.style.width = width + '%';
            }
        });
    }, { threshold: 0.3 });

    skillBars.forEach(bar => skillObserver.observe(bar));

    // ========================================
    // COUNTER ANIMATION (Supports decimals like 2.5+)
    // ========================================
    const counters = document.querySelectorAll('.stat-number');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const raw = entry.target.getAttribute('data-count') || '0';
                const isDecimal = raw.includes('.');
                const target = parseFloat(raw);
                let count = 0;
                const duration = 1800;
                const increment = target / (duration / 16);

                function updateCount() {
                    count += increment;
                    if (count < target) {
                        entry.target.textContent = isDecimal ? count.toFixed(1) : Math.ceil(count);
                        requestAnimationFrame(updateCount);
                    } else {
                        entry.target.textContent = isDecimal ? target.toFixed(1) : target;
                    }
                }

                updateCount();
            }
        });
    }, { threshold: 0.3 });

    counters.forEach(counter => counterObserver.observe(counter));

    // ========================================
    // CONTACT FORM
    // ========================================
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = contactForm.querySelector('button[type="submit"]');
        const originalHTML = btn.innerHTML;

        // Simulate sending
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Sending...</span>';
        btn.disabled = true;

        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-check"></i> <span>Message Sent!</span>';
            btn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';

            setTimeout(() => {
                btn.innerHTML = originalHTML;
                btn.style.background = '';
                btn.disabled = false;
                contactForm.reset();
            }, 3000);
        }, 1500);
    });

    // ========================================
    // SMOOTH SCROLLING FOR ALL ANCHOR LINKS
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ========================================
    // PROJECT GALLERY FILTER & LIGHTBOX
    // ========================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const projectModal = document.getElementById('projectModal');
    const modalClose = document.getElementById('modalClose');

    // Filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // Apply each card's gradient as a CSS variable so the colorful accent strip
    // can use it without per-card inline styles. Also inject a clearly-visible
    // "View on Odoo Store" pill into store cards.
    projectCards.forEach(card => {
        const btn = card.querySelector('.project-view-btn');
        if (!btn) return;
        const gradient = btn.getAttribute('data-gradient');
        const storeUrl = btn.getAttribute('data-store-url');
        if (gradient) card.style.setProperty('--card-accent', gradient);
        if (storeUrl) {
            card.classList.add('has-store-link');
            const info = card.querySelector('.project-info');
            if (info) {
                const storeLink = document.createElement('a');
                storeLink.className = 'card-store-link';
                storeLink.href = storeUrl;
                storeLink.target = '_blank';
                storeLink.rel = 'noopener noreferrer';
                storeLink.setAttribute('aria-label', 'View on Odoo Apps Store');
                storeLink.innerHTML = '<i class="fas fa-store"></i><span>View on Odoo Apps Store</span><i class="fas fa-arrow-right"></i>';
                info.appendChild(storeLink);
            }
        }
    });

    // Lightbox modal
    document.querySelectorAll('.project-view-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const title = btn.getAttribute('data-title');
            const desc = btn.getAttribute('data-desc');
            const tech = btn.getAttribute('data-tech');
            const gradient = btn.getAttribute('data-gradient');
            const icon = btn.getAttribute('data-icon');
            const storeUrl = btn.getAttribute('data-store-url');

            document.getElementById('modalThumb').style.background = gradient;
            document.getElementById('modalIcon').className = icon;
            document.getElementById('modalTitle').textContent = title;
            document.getElementById('modalDesc').textContent = desc;

            // Build category tag
            const card = btn.closest('.project-card');
            const categoryTag = card.querySelector('.project-category-tag').textContent;
            document.getElementById('modalCategory').textContent = categoryTag;

            // Build tech tags
            const techContainer = document.getElementById('modalTech');
            techContainer.innerHTML = '';
            tech.split(',').forEach(t => {
                const tag = document.createElement('span');
                tag.classList.add('tech-tag');
                tag.textContent = t.trim();
                techContainer.appendChild(tag);
            });

            // Show / hide the Odoo Apps Store CTA based on the project type
            const storeCta = document.getElementById('modalStoreCta');
            if (storeUrl) {
                storeCta.href = storeUrl;
                storeCta.hidden = false;
            } else {
                storeCta.removeAttribute('href');
                storeCta.hidden = true;
            }

            projectModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeModal() {
        projectModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);
    projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && projectModal.classList.contains('active')) closeModal();
    });

    // ========================================
    // TESTIMONIALS SLIDER
    // ========================================
    const track = document.getElementById('testimonialsTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('testimonialsDots');
    const tCards = track.querySelectorAll('.testimonial-card');
    let currentSlide = 0;

    function getPerView() {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 1024) return 2;
        return 3;
    }

    function getMaxSlide() {
        return Math.max(0, tCards.length - getPerView());
    }

    function getCardFullWidth() {
        // card width + left margin + right margin
        const card = tCards[0];
        const style = getComputedStyle(card);
        return card.offsetWidth + parseFloat(style.marginLeft) + parseFloat(style.marginRight);
    }

    function buildDots() {
        dotsContainer.innerHTML = '';
        const maxSlide = getMaxSlide();
        const perView = getPerView();
        const totalDots = Math.ceil(tCards.length / perView);
        for (let i = 0; i < totalDots; i++) {
            const dot = document.createElement('span');
            dot.classList.add('testimonial-dot');
            if (i === Math.floor(currentSlide / perView)) dot.classList.add('active');
            dot.addEventListener('click', () => {
                goToSlide(i * perView);
            });
            dotsContainer.appendChild(dot);
        }
    }

    function updateDots() {
        const perView = getPerView();
        const activeDot = Math.floor(currentSlide / perView);
        document.querySelectorAll('.testimonial-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === activeDot);
        });
    }

    function goToSlide(index) {
        const maxSlide = getMaxSlide();
        currentSlide = Math.max(0, Math.min(index, maxSlide));
        const offset = currentSlide * getCardFullWidth();
        track.style.transform = `translateX(-${offset}px)`;
        updateDots();
    }

    prevBtn.addEventListener('click', () => {
        const perView = getPerView();
        goToSlide(currentSlide - perView);
    });

    nextBtn.addEventListener('click', () => {
        const perView = getPerView();
        const maxSlide = getMaxSlide();
        if (currentSlide + perView > maxSlide) {
            goToSlide(0); // loop back
        } else {
            goToSlide(currentSlide + perView);
        }
    });

    buildDots();
    goToSlide(0);

    // Auto-slide every 5 seconds
    function startAutoSlide() {
        return setInterval(() => {
            const perView = getPerView();
            const maxSlide = getMaxSlide();
            if (currentSlide + perView > maxSlide) {
                goToSlide(0);
            } else {
                goToSlide(currentSlide + perView);
            }
        }, 5000);
    }

    let autoSlide = startAutoSlide();

    // Pause auto-slide on hover
    track.addEventListener('mouseenter', () => clearInterval(autoSlide));
    track.addEventListener('mouseleave', () => { autoSlide = startAutoSlide(); });

    // Rebuild on resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            currentSlide = 0;
            buildDots();
            goToSlide(0);
        }, 200);
    });

    // ========================================
    // WHATSAPP DRAGGABLE FLOATING BUTTON
    // ========================================
    const waBtn = document.getElementById('whatsappFloat');
    const waLink = waBtn.querySelector('.whatsapp-link');
    let isDragging = false;
    let wasDragged = false;
    let startX, startY, initialX, initialY;

    function onDragStart(e) {
        const touch = e.touches ? e.touches[0] : e;
        isDragging = true;
        wasDragged = false;
        startX = touch.clientX;
        startY = touch.clientY;

        const rect = waBtn.getBoundingClientRect();
        initialX = rect.left;
        initialY = rect.top;

        waBtn.classList.add('dragging');
        if (waCard && waCard.classList.contains('show')) hideWaCard();
    }

    function onDragMove(e) {
        if (!isDragging) return;
        e.preventDefault();

        const touch = e.touches ? e.touches[0] : e;
        const dx = touch.clientX - startX;
        const dy = touch.clientY - startY;

        if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
            wasDragged = true;
        }

        let newX = initialX + dx;
        let newY = initialY + dy;

        const maxX = window.innerWidth - waBtn.offsetWidth;
        const maxY = window.innerHeight - waBtn.offsetHeight;
        newX = Math.max(0, Math.min(newX, maxX));
        newY = Math.max(0, Math.min(newY, maxY));

        waBtn.style.left = newX + 'px';
        waBtn.style.top = newY + 'px';
        waBtn.style.right = 'auto';
        waBtn.style.bottom = 'auto';
    }

    function onDragEnd() {
        if (!isDragging) return;
        isDragging = false;
        waBtn.classList.remove('dragging');

        // Snap to nearest edge (left or right)
        const rect = waBtn.getBoundingClientRect();
        const midScreen = window.innerWidth / 2;

        if (rect.left + rect.width / 2 < midScreen) {
            waBtn.style.left = '20px';
        } else {
            waBtn.style.left = (window.innerWidth - waBtn.offsetWidth - 20) + 'px';
        }
    }

    // Greeting card: appears a few seconds after load so visitors know what the button is for
    const waCard = document.getElementById('waCard');
    const hideWaCard = () => {
        if (!waCard) return;
        waCard.classList.remove('show');
        document.body.classList.remove('wa-card-open');
        waBtn.classList.add('seen');
        setTimeout(() => { waCard.hidden = true; }, 350);
        try { sessionStorage.setItem('waCardSeen', '1'); } catch (e) {}
    };
    if (waCard) {
        let seen = false;
        try { seen = sessionStorage.getItem('waCardSeen') === '1'; } catch (e) {}
        if (seen) {
            waBtn.classList.add('seen');
        } else {
            setTimeout(() => {
                if (waBtn.classList.contains('seen')) return;
                waCard.hidden = false;
                requestAnimationFrame(() => waCard.classList.add('show'));
                document.body.classList.add('wa-card-open');
            }, 4000);
        }
        document.getElementById('waCardClose').addEventListener('click', hideWaCard);
        waCard.querySelector('.wa-card-cta').addEventListener('click', hideWaCard);
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && waCard.classList.contains('show')) hideWaCard(); });
    }

    // Prevent link click if dragged
    waLink.addEventListener('click', (e) => {
        if (wasDragged) {
            e.preventDefault();
            e.stopPropagation();
        }
        hideWaCard();
    });

    // Mouse events
    waBtn.addEventListener('mousedown', onDragStart);
    document.addEventListener('mousemove', onDragMove);
    document.addEventListener('mouseup', onDragEnd);

    // Touch events (mobile)
    waBtn.addEventListener('touchstart', onDragStart, { passive: false });
    document.addEventListener('touchmove', onDragMove, { passive: false });
    document.addEventListener('touchend', onDragEnd);

    // ============================
    // GitHub Analytics Dashboard
    // ============================
    const GH_USERNAME = 'sameer-ahmad-dev';
    const ghCalendarBody = document.getElementById('ghCalendarBody');
    const ghYearTabs = document.getElementById('ghYearTabs');
    const contribCache = {};
    const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    if (ghCalendarBody && ghYearTabs) {
        const currentYear = new Date().getFullYear();
        const startYear = 2022;
        const years = [];
        for (let y = currentYear; y >= startYear; y--) years.push(y);
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // Smoothly count a number up from its current value
        const animateCount = (el, to, { decimals = 0, suffix = '', duration = 1100 } = {}) => {
            if (!el) return;
            const from = parseFloat(el.dataset.value) || 0;
            el.dataset.value = to;
            const fmt = v => Number(v).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
            if (reduceMotion) { el.textContent = fmt(to); return; }
            const start = performance.now();
            const tick = (now) => {
                const t = Math.min(1, (now - start) / duration);
                const eased = 1 - Math.pow(1 - t, 4);
                el.textContent = fmt(from + (to - from) * eased);
                if (t < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        };

        // Sliding pill behind the active year tab
        const yearIndicator = ghYearTabs.querySelector('.gh-year-indicator');
        const moveIndicator = () => {
            const active = ghYearTabs.querySelector('.gh-year-tab.active');
            if (!active || !yearIndicator) return;
            yearIndicator.style.width = active.offsetWidth + 'px';
            yearIndicator.style.height = active.offsetHeight + 'px';
            yearIndicator.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop}px)`;
            yearIndicator.classList.add('ready');
        };
        window.addEventListener('resize', moveIndicator);

        years.forEach((y, idx) => {
            const btn = document.createElement('button');
            btn.className = 'gh-year-tab' + (idx === 0 ? ' active' : '');
            btn.textContent = y;
            btn.dataset.year = y;
            btn.setAttribute('role', 'tab');
            btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
            btn.addEventListener('click', () => {
                document.querySelectorAll('.gh-year-tab').forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-selected', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-selected', 'true');
                moveIndicator();
                loadContributions(y);
            });
            ghYearTabs.appendChild(btn);
        });
        requestAnimationFrame(moveIndicator);


        // ===== Tooltip =====
        let ghTooltip = null;
        const showTooltip = (target, html) => {
            if (!ghTooltip) {
                ghTooltip = document.createElement('div');
                ghTooltip.className = 'gh-tooltip';
                document.body.appendChild(ghTooltip);
            }
            ghTooltip.innerHTML = html;
            ghTooltip.style.display = 'block';
            ghTooltip.classList.remove('show');
            void ghTooltip.offsetWidth;
            ghTooltip.classList.add('show');
            const rect = target.getBoundingClientRect();
            const tipRect = ghTooltip.getBoundingClientRect();
            let left = rect.left + rect.width / 2 - tipRect.width / 2;
            left = Math.max(8, Math.min(left, window.innerWidth - tipRect.width - 8));
            ghTooltip.style.left = left + 'px';
            ghTooltip.style.top = (rect.top - tipRect.height - 10) + 'px';
        };
        const hideTooltip = () => { if (ghTooltip) ghTooltip.style.display = 'none'; };

        // ===== Heatmap render with month labels =====
        const renderHeatmap = (contributions, year) => {
            ghCalendarBody.innerHTML = '';
            const monthLabelEl = document.getElementById('ghMonthLabels');
            if (monthLabelEl) monthLabelEl.innerHTML = '';

            const heatmap = document.createElement('div');
            heatmap.className = 'gh-heatmap';

            let weekIdx = 0;
            const weekMonth = {}; // weekIdx -> month seen first

            contributions.forEach((c, i) => {
                const d = new Date(c.date);
                const dayOfWeek = d.getDay();
                if (i === 0 && dayOfWeek > 0) {
                    for (let p = 0; p < dayOfWeek; p++) {
                        const blank = document.createElement('span');
                        blank.className = 'gh-cell';
                        blank.style.visibility = 'hidden';
                        blank.style.gridColumn = 1;
                        blank.style.gridRow = (p + 1);
                        heatmap.appendChild(blank);
                    }
                }
                const cell = document.createElement('span');
                cell.className = 'gh-cell';
                cell.dataset.level = c.level || 0;
                cell.dataset.count = c.count;
                cell.dataset.date = c.date;
                cell.style.gridColumn = (weekIdx + 1);
                cell.style.gridRow = (dayOfWeek + 1);
                cell.style.setProperty('--d', `${weekIdx * 12 + dayOfWeek * 18}ms`);
                cell.addEventListener('mouseenter', () => {
                    const dateObj = new Date(c.date);
                    const dateStr = dateObj.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
                    const noun = c.count === 1 ? 'contribution' : 'contributions';
                    showTooltip(cell, `<div><span class="gh-tooltip-count">${c.count}</span> ${noun}</div><div class="gh-tooltip-date">${dateStr}</div>`);
                });
                cell.addEventListener('mouseleave', hideTooltip);
                heatmap.appendChild(cell);

                // Track first appearance of each month per week column (using day index 0 / Sunday)
                if (weekMonth[weekIdx] === undefined) weekMonth[weekIdx] = d.getMonth();

                if (dayOfWeek === 6) weekIdx++;
            });

            ghCalendarBody.appendChild(heatmap);
            requestAnimationFrame(() => heatmap.classList.add('is-revealed'));

            // On the current year, bring the most recent weeks into view on narrow screens
            const scroller = ghCalendarBody.closest('.gh-heatmap-scroll');
            if (scroller) scroller.scrollLeft = year === currentYear ? scroller.scrollWidth : 0;

            // Render month labels — show each month label at its first week column
            if (monthLabelEl) {
                const monthShown = new Set();
                Object.keys(weekMonth).forEach(weekKey => {
                    const wIdx = parseInt(weekKey);
                    const m = weekMonth[wIdx];
                    if (!monthShown.has(m)) {
                        monthShown.add(m);
                        const span = document.createElement('span');
                        span.textContent = MONTHS[m];
                        span.style.gridColumn = (wIdx + 1) + ' / span 4';
                        monthLabelEl.appendChild(span);
                    }
                });
            }

            // Update yearly stat + sparkline + monthly + weekday + insights
            const total = contributions.reduce((sum, d) => sum + (d.count || 0), 0);
            const totalEl = document.getElementById('ghTotalContrib');
            const yearLabelEl = document.getElementById('ghContribYear');
            const monthlyYearEl = document.getElementById('ghMonthlyYear');
            animateCount(totalEl, total);
            animateCount(document.getElementById('ghHeatTotal'), total);
            if (yearLabelEl) yearLabelEl.textContent = `in ${year}`;
            if (monthlyYearEl) monthlyYearEl.textContent = year;
            const heatYearEl = document.getElementById('ghHeatYear');
            if (heatYearEl) heatYearEl.textContent = year;

            const today = new Date();
            const elapsed = contributions.filter(c => new Date(c.date) <= today);
            const activeDays = elapsed.filter(c => c.count > 0).length;
            animateCount(document.getElementById('ghActiveDays'), activeDays);
            animateCount(document.getElementById('ghConsistency'),
                elapsed.length ? Math.round((activeDays / elapsed.length) * 100) : 0, { suffix: '%' });

            renderSparkline(contributions);
            renderMonthlyChart(contributions, year);
            renderWeekdayChart(contributions);
            renderInsights(contributions, year);
        };

        // ===== Sparkline (in stat card) — 12-week rolling sum =====
        const renderSparkline = (contributions) => {
            const svg = document.getElementById('ghSparkContrib');
            if (!svg) return;
            // Group last 12 weeks
            const weeks = 12;
            const days = contributions.slice(-weeks * 7);
            const buckets = [];
            for (let w = 0; w < weeks; w++) {
                const slice = days.slice(w * 7, (w + 1) * 7);
                buckets.push(slice.reduce((s, d) => s + (d?.count || 0), 0));
            }
            const max = Math.max(...buckets, 1);
            const W = 120, H = 30;
            const pts = buckets.map((v, i) => {
                const x = (i / (buckets.length - 1)) * W;
                const y = H - (v / max) * (H - 4) - 2;
                return [x, y];
            });
            const linePath = pts.map((p, i) => (i === 0 ? 'M' : 'L') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
            const areaPath = linePath + ` L${W},${H} L0,${H} Z`;
            svg.innerHTML = `
                <defs>
                    <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="var(--accent-cyan)" stop-opacity="0.18"/>
                        <stop offset="100%" stop-color="var(--accent-cyan)" stop-opacity="0"/>
                    </linearGradient>
                </defs>
                <path class="gh-spark-area" d="${areaPath}" fill="url(#sparkGrad)"/>
                <path class="gh-spark-line" pathLength="1" d="${linePath}" fill="none" stroke="var(--accent-cyan)" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>
            `;
        };

        // ===== Monthly column chart =====
        // Thin columns (≤24px), 4px rounded data-end, square at the baseline,
        // hairline grid, one direct label on the peak month, tooltip on hover.
        const niceStep = (max, ticks = 4) => {
            const raw = max / ticks;
            const mag = Math.pow(10, Math.floor(Math.log10(raw)));
            const n = raw / mag;
            return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * mag;
        };
        const columnPath = (x, y, w, h, r) => {
            if (h <= 0) return '';
            r = Math.min(r, h, w / 2);
            return `M${x},${y + h} V${y + r} Q${x},${y} ${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h} Z`;
        };

        let lastMonthly = null;
        let monthlyResizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(monthlyResizeTimer);
            monthlyResizeTimer = setTimeout(() => { if (lastMonthly) renderMonthlyChart(...lastMonthly); }, 150);
        });

        const renderMonthlyChart = (contributions, year) => {
            const svg = document.getElementById('ghMonthlyChart');
            if (!svg) return;
            const monthly = new Array(12).fill(0);
            contributions.forEach(c => { monthly[new Date(c.date).getMonth()] += c.count; });

            // Draw at the real on-screen width so text stays at true size
            const W = Math.max(300, Math.round(svg.getBoundingClientRect().width) || 600), H = 220;
            svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
            lastMonthly = [contributions, year];
            const padL = 40, padR = 8, padT = 22, padB = 28;
            const chartW = W - padL - padR;
            const chartH = H - padT - padB;
            const peak = Math.max(...monthly);
            const step = niceStep(Math.max(peak, 4));
            const top = Math.ceil(Math.max(peak, 1) / step) * step;
            const band = chartW / 12;
            const barW = Math.min(24, band * 0.55);
            const yOf = v => padT + chartH - (v / top) * chartH;

            let grid = '';
            for (let v = 0; v <= top + 0.0001; v += step) {
                const y = yOf(v).toFixed(1);
                grid += `<line class="dash-grid" x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}"/>`;
                grid += `<text class="dash-axis" x="${padL - 8}" y="${+y + 4}" text-anchor="end">${v.toLocaleString('en-US')}</text>`;
            }

            const peakIdx = monthly.indexOf(peak);
            let bars = '';
            monthly.forEach((v, i) => {
                const cx = padL + band * i + band / 2;
                const x = cx - barW / 2;
                const y = yOf(v);
                bars += `<g class="dash-col" data-month="${MONTHS[i]}" data-count="${v}">
                    <rect class="dash-hit" x="${padL + band * i}" y="${padT}" width="${band}" height="${chartH}"/>
                    <path class="dash-bar" d="${columnPath(x, y, barW, padT + chartH - y, 4)}" style="--i:${i}"/>
                    <text class="dash-axis" x="${cx}" y="${H - 8}" text-anchor="middle">${MONTHS[i]}</text>
                    ${i === peakIdx && peak > 0 ? `<text class="dash-peak" x="${cx}" y="${y - 7}" text-anchor="middle">${peak}</text>` : ''}
                </g>`;
            });

            svg.innerHTML = grid + `<line class="dash-baseline" x1="${padL}" y1="${padT + chartH}" x2="${W - padR}" y2="${padT + chartH}"/>` + bars;

            svg.querySelectorAll('.dash-col').forEach(col => {
                col.addEventListener('mouseenter', () => {
                    showTooltip(col.querySelector('.dash-bar') || col, `<div><span class="gh-tooltip-count">${col.dataset.count}</span> contributions</div><div class="gh-tooltip-date">${col.dataset.month} ${year}</div>`);
                });
                col.addEventListener('mouseleave', hideTooltip);
            });
        };

        // ===== Weekday distribution: horizontal bars, Monday first =====
        const renderWeekdayChart = (contributions) => {
            const box = document.getElementById('ghWeekdayChart');
            if (!box) return;
            const byDay = new Array(7).fill(0);
            contributions.forEach(c => { byDay[new Date(c.date).getDay()] += c.count; });
            const max = Math.max(...byDay, 1);
            const total = byDay.reduce((s, v) => s + v, 0);
            const peakIdx = byDay.indexOf(Math.max(...byDay));
            const order = [1, 2, 3, 4, 5, 6, 0];

            box.innerHTML = order.map((d, k) => {
                const v = byDay[d];
                const pct = total ? Math.round((v / total) * 100) : 0;
                return `<div class="dash-wd${d === peakIdx && v > 0 ? ' is-peak' : ''}" title="${v} contributions on ${WEEKDAYS[d]}s (${pct}%)">
                    <span class="dash-wd-day">${WEEKDAYS[d]}</span>
                    <span class="dash-wd-track"><span class="dash-wd-bar" style="--w:${(v / max) * 100}%; --i:${k}"></span></span>
                    <span class="dash-wd-val">${v.toLocaleString('en-US')}</span>
                    <span class="dash-wd-pct">${pct}%</span>
                </div>`;
            }).join('');
        };

        // ===== Insights (streaks, best day, average) =====
        const renderInsights = (contributions, year) => {
            // Best day
            let best = { count: 0, date: '' };
            contributions.forEach(c => {
                if (c.count > best.count) best = { count: c.count, date: c.date };
            });

            // Streaks
            let currentStreak = 0;
            let longestStreak = 0;
            let runningStreak = 0;
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            contributions.forEach(c => {
                if (c.count > 0) {
                    runningStreak++;
                    if (runningStreak > longestStreak) longestStreak = runningStreak;
                } else {
                    runningStreak = 0;
                }
            });

            // Current streak: count back from today (or last day in data)
            for (let i = contributions.length - 1; i >= 0; i--) {
                const cDate = new Date(contributions[i].date);
                cDate.setHours(0, 0, 0, 0);
                if (cDate > today) continue; // skip future dates
                if (contributions[i].count > 0) {
                    currentStreak++;
                } else {
                    break;
                }
            }

            // Daily average — only days that have already passed in this year
            const passedDays = contributions.filter(c => new Date(c.date) <= today).length;
            const total = contributions.reduce((s, c) => s + c.count, 0);
            const avg = passedDays > 0 ? (total / passedDays).toFixed(1) : '0';

            const elStreak = document.getElementById('ghCurrentStreak');
            const elLong = document.getElementById('ghLongestStreak');
            const elBest = document.getElementById('ghBestDay');
            const elAvg = document.getElementById('ghDailyAvg');

            animateCount(elStreak, currentStreak, { suffix: currentStreak === 1 ? ' day' : ' days' });
            animateCount(elLong, longestStreak, { suffix: longestStreak === 1 ? ' day' : ' days' });
            if (elBest) {
                if (best.date) {
                    const d = new Date(best.date);
                    elBest.textContent = `${best.count} on ${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
                } else {
                    elBest.textContent = '—';
                }
            }
            animateCount(elAvg, parseFloat(avg), { decimals: 1, suffix: '/day' });
        };

        // ===== Fetch contributions =====
        const loadContributions = async (year) => {
            if (contribCache[year]) {
                renderHeatmap(contribCache[year], year);
                return;
            }
            ghCalendarBody.innerHTML = '<div class="gh-loading"><i class="fas fa-spinner fa-spin"></i> Loading ' + year + ' activity...</div>';
            try {
                const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${GH_USERNAME}?y=${year}`);
                if (!res.ok) throw new Error('API ' + res.status);
                const data = await res.json();
                contribCache[year] = data.contributions;
                renderHeatmap(data.contributions, year);
            } catch (err) {
                ghCalendarBody.innerHTML = `
                    <div class="gh-error">
                        <i class="fas fa-exclamation-triangle"></i>
                        <div>Could not load contributions right now.</div>
                        <a href="https://github.com/${GH_USERNAME}" target="_blank" rel="noopener" style="color:var(--accent-cyan);margin-top:8px;">View profile on GitHub →</a>
                    </div>`;
            }
        };

        // ===== User stats =====
        const loadUserStats = async () => {
            try {
                const res = await fetch(`https://api.github.com/users/${GH_USERNAME}`);
                if (!res.ok) throw new Error('API ' + res.status);
                const user = await res.json();
                const repos = document.getElementById('ghRepos');
                const followers = document.getElementById('ghFollowers');
                const yearsEl = document.getElementById('ghYears');
                const reposMeta = document.getElementById('ghReposMeta');
                const followingMeta = document.getElementById('ghFollowingMeta');
                const joined = document.getElementById('ghJoined');

                if (user.public_repos != null) animateCount(repos, user.public_repos);
                if (user.followers != null) animateCount(followers, user.followers);
                if (followingMeta && user.following != null) followingMeta.textContent = `Following ${user.following}`;
                if (reposMeta && user.public_gists != null) reposMeta.textContent = `${user.public_gists} public gists`;

                if (yearsEl && user.created_at) {
                    const created = new Date(user.created_at);
                    const diff = (Date.now() - created.getTime()) / (1000 * 60 * 60 * 24 * 365);
                    animateCount(yearsEl, Math.max(1, Math.floor(diff)), { suffix: '+' });
                    if (joined) {
                        joined.textContent = `Member since ${created.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}`;
                    }
                }
            } catch (err) { /* silent */ }
        };

        // ===== Lazy-load when section enters viewport =====
        const ghSection = document.getElementById('activity');
        let ghLoaded = false;
        const ghObserver = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting && !ghLoaded) {
                    ghLoaded = true;
                    loadUserStats();
                    loadContributions(currentYear);
                    ghObserver.disconnect();
                }
            });
        }, { rootMargin: '200px' });
        if (ghSection) ghObserver.observe(ghSection);
    }

    // ============================
    // Light / Dark Theme Toggle
    // ============================
    // Light is the default. The saved choice is applied in <head> before paint;
    // this block wires the button and keeps its icon/label in sync.
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const root = document.documentElement;
        const themeMeta = document.querySelector('meta[name="theme-color"]');
        const syncToggle = () => {
            const dark = root.classList.contains('theme-dark');
            themeToggle.innerHTML = `<i class="fas fa-${dark ? 'sun' : 'moon'}"></i>`;
            const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
            themeToggle.setAttribute('aria-label', label);
            themeToggle.title = label;
            if (themeMeta) themeMeta.setAttribute('content', dark ? '#121212' : '#ffffff');
        };
        syncToggle();
        themeToggle.addEventListener('click', () => {
            const dark = root.classList.toggle('theme-dark');
            try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
            syncToggle();
        });
    }

    // ========================================
    // MOTION LAYER — progress bar, title reveals, ripples
    // ========================================
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scroll progress bar
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);
    const updateProgress = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progressBar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    // Split section titles into words that slide up in sequence
    document.querySelectorAll('.section-title').forEach(title => {
        const parts = [];
        title.childNodes.forEach(node => {
            if (node.nodeType === Node.TEXT_NODE) {
                node.textContent.split(/(\s+)/).forEach(chunk => {
                    if (chunk.trim()) parts.push(document.createTextNode(chunk));
                });
            } else {
                parts.push(node);
            }
        });
        title.textContent = '';
        parts.forEach((part, i) => {
            const word = document.createElement('span');
            word.className = 'reveal-word';
            const inner = document.createElement('span');
            inner.className = 'reveal-word-inner';
            inner.style.transitionDelay = `${i * 90}ms`;
            inner.appendChild(part);
            word.appendChild(inner);
            title.appendChild(word);
            if (i < parts.length - 1) title.appendChild(document.createTextNode(' '));
        });
    });

    const titleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                titleObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 });
    document.querySelectorAll('.section-title, .section-header').forEach(el => titleObserver.observe(el));

    // Stagger project cards as the grid comes into view
    document.querySelectorAll('.projects-grid .project-card').forEach((card, i) => {
        card.style.setProperty('--i', i % 12);
    });

    // Ripple on button click
    document.querySelectorAll('.btn, .nav-cta, .gh-profile-cta, .filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (prefersReducedMotion) return;
            const rect = btn.getBoundingClientRect();
            const ripple = document.createElement('span');
            const size = Math.max(rect.width, rect.height) * 2;
            ripple.className = 'btn-ripple';
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
            ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
            btn.appendChild(ripple);
            ripple.addEventListener('animationend', () => ripple.remove());
        });
    });

});
