import { z } from "https://esm.sh/zod@3.23.8";


document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const btn = form.querySelector(".submit-btn");
    const successBox = document.createElement("p");
    successBox.className = "form-feedback";
    form.appendChild(successBox);

    // ── Zod schema ──────────────────────────────
    const Schema = z.object({
        name: z.string().trim().min(2, "Please tell us your name."),
        email: z
            .string()
            .trim()
            .email("This doesn’t look like a valid email."),
        subject: z.string().min(1, "Select a subject."),
        message: z
            .string()
            .trim()
            .min(10, "Your message is a bit short — add more detail?"),
    });

    // ── Helpers ─────────────────────────────────
    const clearErrors = () => {
        form.querySelectorAll(".error").forEach((el) => el.remove());
        form.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid"));
    };
    const showError = (el, msg) => {
        el.classList.add("invalid");
        const err = document.createElement("div");
        err.className = "error animate-in";
        err.textContent = msg;
        el.parentNode.appendChild(err);
    };
    const showSuccess = (msg, err = false) => {
        successBox.textContent = msg;
        successBox.className = `form-feedback show ${err ? "err" : "ok"}`;
    };

    async function sendData(data) {
        btn.disabled = true;
        btn.classList.add("sending");
        try {
            const res = await fetch("https://httpbin.io/post", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });
            if (!res.ok) throw new Error();
            showSuccess("Message sent successfully!");
            form.reset();
        } catch {
            showSuccess("Something went wrong. Please try again.", true);
        } finally {
            btn.disabled = false;
            btn.classList.remove("sending");
        }
    }

    // ── Submit handler ──────────────────────────
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        clearErrors();
        showSuccess("", false);

        const data = Object.fromEntries(new FormData(form).entries());
        const result = Schema.safeParse(data);

        if (!result.success) {
            result.error.issues.forEach((i) => {
                const f = form.querySelector(`[name="${i.path[0]}"]`);
                if (f) showError(f, i.message);
            });
            // small shake animation for the first invalid field
            const firstInvalid = form.querySelector(".invalid");
            if (firstInvalid) {
                firstInvalid.parentNode.classList.add("shake");
                setTimeout(() => firstInvalid.parentNode.classList.remove("shake"), 450);
                firstInvalid.focus();
            }
            return;
        }

        sendData(result.data);
    });

    // ── Inline validation on blur ────────────────
    form.querySelectorAll("input, textarea, select").forEach((el) => {
        el.addEventListener("blur", () => {
            const temp = Schema.shape[el.name];
            if (!temp) return;
            const r = temp.safeParse(el.value.trim());
            // remove previous error
            el.parentNode.querySelector(".error")?.remove();
            el.classList.remove("invalid");
            if (!r.success) showError(el, r.error.issues[0].message);
        });
    });
});
