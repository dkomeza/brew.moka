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
            console.log("Visible", entries)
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

document.addEventListener("DOMContentLoaded", fadeUp);
