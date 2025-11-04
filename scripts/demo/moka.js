let previewVisible = false;
let previewSide = "top";
let lastSnap = "";

function updatePreview() {
    const preview = document.querySelector(".edges>.preview")
    if (!preview) return;

    preview.classList = "preview"
    if (previewVisible) {
        preview.classList.add("visible")
    }
    preview.classList.add(previewSide)
}

/**
 * @param {HTMLDivElement} app 
*/
function mokify(app) {
    const width = app.clientWidth;
    const height = app.clientHeight;

    const desktop = document.querySelector("main.desktop");

    if (!desktop) return;
    const windowWidth = desktop.clientWidth;
    const windowHeight = desktop.clientHeight;

    app.style.left = (windowWidth - width) / 2 + "px"
    app.style.top = (windowHeight - height) / 2 + "px"

    /** @type {HTMLDivElement} */
    const border = app.querySelector(".application-border");
    if (!border) return;

    /** @type {HTMLDivElement} */
    const content = app.querySelector(".content")
    if (!content) return;

    const initial = {
        x: 0,
        y: 0,
    };
    let initialY = 0;

    /**
     * @param {MouseEvent} e
        */
    const handleMouseMove = (e) => {
        const menuBar = document.querySelector("footer");
        const minY = menuBar.clientHeight;
        let targetY = Math.max(e.clientY, minY + initialY);

        const diff = {
            x: e.clientX - initial.x,
            y: targetY - initial.y,
        }

        let pointY = e.clientY;

        const clamped = targetY !== e.clientY;
        if (clamped) {
            pointY = minY + 4;
        }

        const edge = document.elementsFromPoint(e.clientX, pointY).filter((el) => el.classList.contains("edge"))

        if (edge.length > 0) {
            const side = edge[0].getAttributeNames().filter((name) => name.startsWith("data-edge"))

            if (side.length > 0) {
                const s = side[0].replace("data-edge-", "")

                if (!previewVisible || previewSide !== s) {
                    previewVisible = true;
                    previewSide = s;
                    updatePreview()
                }
            }
        } else {
            if (previewVisible) {
                previewVisible = false;
                updatePreview();
            }

            if (lastSnap === "top") {
                app.style.width = width + "px";
                app.style.height = height + "px";
                app.style.left = ((desktop.clientWidth - width) / 2) + "px"
            }
        }

        app.style.transform = `translate(${diff.x}px, ${diff.y}px)`
    }

    /**
     * @param {MouseEvent} e
        */
    const handleMouseUp = (e) => {
        window.removeEventListener("mousemove", handleMouseMove)

        const diff = {
            x: e.clientX - initial.x,
            y: e.clientY - initial.y,
        }

        content.style.pointerEvents = "initial";
        app.style.transform = `translate(0px,0px)`;

        if (previewVisible) {
            const preview = document.querySelector(".edges>.preview")

            if (preview) {
                app.style.left = preview.offsetLeft + "px";
                app.style.top = preview.offsetTop + "px";
                app.style.width = preview.clientWidth + "px";
                app.style.height = preview.clientHeight + "px";
                lastSnap = previewSide
            }
        } else {
            app.style.left = (parseFloat(app.style.left.replace("px", "")) + diff.x) + "px";
            app.style.top = (parseFloat(app.style.top.replace("px", "")) + diff.y) + "px";
            lastSnap = "";
        }

        previewVisible = false;
        updatePreview();
        window.removeEventListener("mouseup", handleMouseUp)
    }

    border.addEventListener("mousedown", (e) => {
        initial.x = e.clientX;
        initial.y = e.clientY;
        initialY = e.layerY + 4;

        content.style.pointerEvents = "none"

        window.addEventListener("mousemove", handleMouseMove)
        window.addEventListener("mouseup", handleMouseUp)
    })
}

document.addEventListener("DOMContentLoaded", () => {
    const apps = document.querySelectorAll("div.application")

    apps.forEach((app) => {
        mokify(app);
    })
})
