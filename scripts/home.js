function setupHeroScreenshot() {
    const tilt = document.getElementById('tilt');
    const maxRotate = 10; // degrees

    let isHovering = false;
    let transitionTimeout;

    tilt.addEventListener('mouseenter', () => {
        isHovering = true;
        tilt.classList.add('lift');
        // smooth entry
        tilt.style.transition = 'transform 0.2s ease';
        tilt.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1.03)';

        transitionTimeout = setTimeout(() => {
            tilt.style.transition = "none";
            transitionTimeout = null
        }, 400)
    });

    tilt.addEventListener('mousemove', (e) => {
        if (!isHovering) return;

        const rect = tilt.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -maxRotate;
        const rotateY = ((x - centerX) / centerX) * maxRotate;

        // instantly follow the cursor
        // tilt.style.transition = 'none';
        tilt.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
    });

    tilt.addEventListener('mouseleave', () => {
        isHovering = false;
        tilt.classList.remove('lift');
        // smooth return
        tilt.style.transition = 'transform 0.2s ease';
        tilt.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    });
}

function handleIframe() {
    const inIframe = window.self !== window.top;

    if (inIframe) {
        const tryDemo = document.querySelectorAll("a.demo, li.demo");
        for (const el of tryDemo) {
            el.style.display = "none"
        }
    }
}

function particles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    const tilt = document.getElementById('tilt');
    const prefersReduce = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    let particles = [];
    let w = 0;
    let h = 0;
    let rafId = null;

    function rand(min, max) {
        return Math.random() * (max - min) + min;
    }

    function resize() {
        // Use the canvas CSS size for drawing size
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = Math.max(1, Math.floor(rect.width));
        h = Math.max(1, Math.floor(rect.height));
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        spawn();
    }

    function spawn() {
        const count = Math.min(60, Math.floor((w * h) / 22000));
        particles = [];
        for (let i = 0; i < count; i++) {
            particles.push({
                x: rand(0, w),
                y: rand(0, h),
                vx: rand(-0.25, 0.25),
                vy: rand(-0.25, 0.25),
                r: rand(1.2, 2.6),
                hue: rand(200, 250), // blue-violet range
                alpha: rand(0.15, 0.35),
            });
        }
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);
        ctx.globalCompositeOperation = 'lighter';

        for (const p of particles) {
            p.x += p.vx;
            p.y += p.vy;

            // wrap around edges for continuous flow
            if (p.x < -10) p.x = w + 10;
            if (p.x > w + 10) p.x = -10;
            if (p.y < -10) p.y = h + 10;
            if (p.y > h + 10) p.y = -10;

            const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3);
            g.addColorStop(0, `hsla(${p.hue}, 85%, 70%, ${p.alpha + 0.2})`);
            g.addColorStop(1, `hsla(${p.hue}, 90%, 55%, 0)`);

            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.globalCompositeOperation = 'source-over';
        rafId = requestAnimationFrame(draw);
    }

    function onVisibility() {
        if (document.hidden || prefersReduce) {
            cancelAnimationFrame(rafId);
        } else {
            draw();
        }
    }

    new ResizeObserver(resize).observe(tilt);
    document.addEventListener('visibilitychange', onVisibility);

    resize();
    if (!prefersReduce) draw();
};

function fadeUp() {
    const convertTime = (time) => {
        if (typeof time !== 'string') return 0;

        const trimmed = time.trim().toLowerCase();

        if (trimmed.endsWith('ms')) {
            return parseFloat(trimmed);
        }

        if (trimmed.endsWith('s')) {
            return parseFloat(trimmed) * 1000;
        }

        const num = parseFloat(trimmed);
        return isNaN(num) ? 0 : num;
    }

    const revealSingle = (el, index = 0, baseDelay = 100) => {
        if (!getComputedStyle(el).getPropertyValue("--reveal-delay")) {
            el.style.setProperty('--reveal-delay', `${index * baseDelay}ms`);
        }
        el.classList.add('in-transition')
        el.classList.add('is-visible');

        const delay = convertTime(getComputedStyle(el).getPropertyValue("--reveal-delay"))
        const duration = convertTime(getComputedStyle(el).getPropertyValue("--reveal-duration"))

        setTimeout(() => {
            el.classList.remove("in-transition")
        }, delay + duration)
    };

    const observer = new IntersectionObserver(
        (entries, obs) => {
            console.log("Visible")
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                const target = entry.target;

                if (target.hasAttribute('data-reveal-group')) {
                    const items = target.querySelectorAll('[data-reveal-item]');
                    items.forEach((item, i) => revealSingle(item, i));
                } else {
                    revealSingle(target);
                }

                obs.unobserve(target);
            });
        },
        {
            root: null,
            rootMargin: '-100px 0px -100px 0px',
        }
    );

    document
        .querySelectorAll('[data-reveal-group], [data-reveal]')
        .forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
    // Moving dots behind the hero section
    document.addEventListener("mousemove", (e) => {
        const hero = document.querySelector("main");
        const rect = hero.getBoundingClientRect();

        // normalized mouse position (0 to 1)
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        // translate both gradient layers
        hero.style.setProperty("--x", x * 50 + "px");
        hero.style.setProperty("--y", y * 50 + "px");
    });

    setupHeroScreenshot();
    particles();
    handleIframe();
    fadeUp();
})


