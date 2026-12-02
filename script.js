const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

if (menuToggle && navLinks) {
    const closeMenu = () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
        navLinks.classList.remove("is-open");
    };

    menuToggle.addEventListener("click", () => {
        const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isExpanded));
        menuToggle.setAttribute("aria-label", isExpanded ? "Open menu" : "Close menu");
        navLinks.classList.toggle("is-open", !isExpanded);
    });

    navLinks.addEventListener("click", (event) => {
        if (event.target instanceof Element && event.target.closest("a")) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });
}

const year = document.querySelector("#year");
if (year) {
    year.textContent = String(new Date().getFullYear());
}

const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");

if (contactForm instanceof HTMLFormElement && formStatus) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!contactForm.reportValidity()) {
            return;
        }

        const formData = new FormData(contactForm);
        const name = String(formData.get("name") ?? "").trim();
        const email = String(formData.get("email") ?? "").trim();
        const service = String(formData.get("service") ?? "").trim();
        const message = String(formData.get("message") ?? "").trim();
        const subject = `Pet care enquiry: ${service}`;
        const body = [
            `Hello Charlie and Cooper,`,
            "",
            `My name is ${name}.`,
            `Email: ${email}`,
            `Service: ${service}`,
            "",
            message,
        ].join("\n");

        formStatus.textContent = "Opening your email app with your enquiry. Please send the draft to complete it.";
        window.location.href = `mailto:hello@charlieandcooper.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
}
