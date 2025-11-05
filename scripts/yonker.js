const images = [
    "0xfva9h3l88e1.png",
    "1vwmask1bq9f1.png",
    "c3kzfskccxhf1.png",
    "xooc2p4l8jee1.png",
    "soer3eju7bxe1.png",
    "zg0hoz8zt9se1.png",
    "xaezhstzmnpe1.png",
    "sjuv2te5q5bf1.png",
    "i9rplwjvcxyf1.png",
    "tnqn7352xppf1.png",
    "end4-2-summer.mp4",
    "x3u4owrw4imf1.png",
    "gjmfgsk2aoff1.png",
    "pd8y5jw152ye1.png",
    "63yyxbbgwa8f1.png",
    "9xc2jqc835mf1.png",
    "e0jhxzf0fnge1.png",
    "xx1j09jbo29e1.png",
    "flicko-1-winter.mp4",
    "f91jnxeg8noe1.png",
    "3ecyc7e0kbkf1.png",
    "ra64tqzd4l5f1.png",
    "zav3qtuabgkf1.png",
    "imapvj1e1vye1.png",
    "xkq45k3jxf4e1.png",
    "9okc2wxxpjjf1.png",
    "kvtquebecg9e1.png",
    "8y4da2akmtif1.png",
    "sm2hnhcbatmf1.png",
    "x9ok4wq9eh8e1.png",
    "27tpuqu5dx7f1.png",
    "znjoh9u4tdmf1.png",
    "gnqh02r1tkwe1.png",
    "4zwt2mwmaekf1.png",
    "gd0l3tx5m3xe1.png",
    "np1ki01mg3ee1.png",
    "wch29epvpvaf1.png",
    "19td3kw9xzae1.png",
    "dcwrgcjkw1gf1.png",
    "8n7see69xmnf1.png",
    "87uz58jmbj8f1.png",
    "fp2x8ix8uznf1.png",
    "l269401869xe1.png",
    "9k55wn4k97lf1.png",
    "1gcgwscmfgef1.png",
    "flafy-1-winter.mp4",
    "nmxkw5lsua8f1.png",
    "5w85prox9kgf1.png",
    "q54tuo7csklf1.png",
    "dwpyn2pn5rtf1.png",
    "s4rslrr3kd5f1.png",
    "w1mp31p40d3e1.png"
]

const headings = [
    "Developer Workspace",
    "Designer Canvas",
    "Research Workflow",
    "Focus Mode",
    "Team Collaboration",
    "Writing Environment",
    "Minimal Setup",
    "Creative Studio",
    "Dual‑Display Coding",
    "Remote Work Desk",
    "Morning Focus",
    "Night Owl Setup",
    "Analyst Desk",
    "UI Review",
    "Workspace in Motion",
    "Prototyping Zone",
    "Multitask Layout",
    "Presentation Profile",
    "Data‑Viz Operation",
    "Testing Sandbox",
    "Keyboard‑Only Mode",
    "Full‑Screen Flow",
    "Command Center",
    "Compact Coding Hub",
    "Review Session",
];

const descriptions = [
    "Three Column Preset",
    "Golden Ratio + Review Profile",
    "Two‑Column + Focus Left",
    "Clean Desk Profile",
    "Video Call + Notes",
    "Research + Notes Preset",
    "Split Layout + Terminal Dock",
    "Focus Right Layout",
    "Idea Board + References",
    "Workspace Snapshot",
    "Browser + Console Stack",
    "Split View with Chat",
    "Monitor Grid Layout",
    "Minimal App Strip",
    "Balanced View Arrangement",
    "Custom Rule Automation",
    "Centered Canvas Mode",
    "Coding + Docs Split",
    "Call Overlay with Notes",
    "Full Grid Overlay",
    "Auto Layout + Shortcuts",
    "Preview Left, Code Right",
    "Focus Ratio 65/35",
    "Presentation Margin Layout",
    "Library Reference Side Bar",
];

// Simple string hash for deterministic selection
function hashText(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) {
        h = (h << 5) - h + str.charCodeAt(i);
        h |= 0;
    }
    return Math.abs(h);
}

function pick(list, hash, offset = 0) {
    return list[(hash + offset) % list.length];
}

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

function isVideo(filename) {
    return /\.(mp4|webm|mov|m4v|ogg)$/i.test(filename);
}

const promises = []

document.addEventListener("DOMContentLoaded", async () => {
    const grid = document.querySelector(".gallery-grid");

    images.forEach((file) => {
        const name = file.split("/").pop();
        const h = hashText(name);
        const title = pick(headings, h);
        const desc = pick(descriptions, h >> 2, 3);

        const article = document.createElement("article");
        article.className = "gallery-item";
        article.setAttribute("data-reveal", "");

        const src = `./public/hyprland/${name}`;
        const mediaTag = isVideo(name)
            ? `<video src="${src}" muted loop playsinline></video>`
            : `<img src="${src}" alt="${title}">`;

        article.innerHTML = `
      ${mediaTag}
      <div class="overlay">
        <h3>${title}</h3>
        <span>${desc}</span>
      </div>`;
        const image = article.querySelector("img")

        if (image) {
            const promise = new Promise((resolve, reject) => {
                setTimeout(reject, 2000);
                image.addEventListener("load", () => {
                    resolve();
                })
            });
            promises.push(promise)
        }

        const video = article.querySelector("video")
        if (video) {
            article.addEventListener("mouseenter", () => {
                video.play();
                article.classList.add("playing")
            })

            article.addEventListener("mouseleave", () => {
                video.pause();
                article.classList.remove("playing")
            })
        }

        if (isVideo(file)) article.classList.add("video");

        grid.appendChild(article);
    });

    setTimeout(() => {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                let i = 0;
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const target = entry.target;

                    revealSingle(target, i++);

                    obs.unobserve(target);
                });
            },
            {
                root: null,
                // threshold: 0.5,
                rootMargin: "-100px 0px -100px 0px"
            }
        );

        document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    }, 100)
})
