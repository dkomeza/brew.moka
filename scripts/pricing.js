function handleScroll() {
    const hint = document.querySelector(".scroll-hint");
    const y = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop;
    hint.style.opacity = y > 80 ? "0" : "0.85";

}

function particles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });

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
        if (document.hidden) {
            cancelAnimationFrame(rafId);
        } else {
            draw();
        }
    }

    new ResizeObserver(resize).observe(canvas);
    document.addEventListener('visibilitychange', onVisibility);

    resize();
    draw();
};



document.addEventListener("DOMContentLoaded", () => {
    // The fact that I have to do this is complete and utter BS
    window.addEventListener("scroll", handleScroll);
    document.addEventListener("scroll", handleScroll);
    document.body.addEventListener("scroll", handleScroll)

    const hint = document.querySelector(".scroll-hint");
    hint.addEventListener("click", () => {
        document.body.scrollTo({
            top: window.innerHeight,
            behavior: "smooth",
        })
    })

    particles();
})
