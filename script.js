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

const shopEmail = "charlieandcooperpetstore@gmail.com";

const openEmailDraft = (statusElement, subject, body, statusMessage) => {
    statusElement.textContent = statusMessage;
    window.location.href = `mailto:${shopEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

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
        const phone = String(formData.get("phone") ?? "").trim();
        const service = String(formData.get("service") ?? "").trim();
        const message = String(formData.get("message") ?? "").trim();
        const subject = `Pet care enquiry: ${service}`;
        const body = [
            `Hello Charlie and Cooper,`,
            "",
            `My name is ${name}.`,
            `Email: ${email}`,
            `Contact number: ${phone}`,
            `Service: ${service}`,
            "",
            message,
        ].join("\n");

        openEmailDraft(formStatus, subject, body, "Opening your email app with your enquiry. Please send the draft to complete it.");
    });
}

const bookingForm = document.querySelector("#bookingForm");
const bookingStatus = document.querySelector("#bookingStatus");
const bookingDate = document.querySelector("#bookingDate");
const bookingTime = document.querySelector("#bookingTime");

const toLocalDateValue = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
};

if (bookingForm instanceof HTMLFormElement && bookingStatus && bookingDate instanceof HTMLInputElement && bookingTime instanceof HTMLSelectElement) {
    const updateTimeSlots = () => {
        const now = new Date();
        const today = toLocalDateValue(now);
        bookingDate.min = today;

        for (const option of bookingTime.options) {
            const startHour = Number(option.dataset.startHour);
            option.disabled = Boolean(option.value) && bookingDate.value === today && Number.isFinite(startHour) && startHour <= now.getHours();
        }

        if (bookingTime.selectedOptions[0]?.disabled) {
            bookingTime.value = "";
        }
    };

    bookingDate.min = toLocalDateValue(new Date());
    bookingDate.addEventListener("change", updateTimeSlots);
    updateTimeSlots();

    bookingForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!bookingForm.reportValidity()) {
            return;
        }

        const formData = new FormData(bookingForm);
        const name = String(formData.get("name") ?? "").trim();
        const email = String(formData.get("email") ?? "").trim();
        const phone = String(formData.get("phone") ?? "").trim();
        const petName = String(formData.get("petName") ?? "").trim();
        const service = String(formData.get("service") ?? "").trim();
        const date = String(formData.get("date") ?? "").trim();
        const time = String(formData.get("time") ?? "").trim();
        const message = String(formData.get("message") ?? "").trim();
        const subject = `Booking request: ${service} for ${petName}`;
        const body = [
            "Hello Charlie and Cooper,",
            "",
            "I would like to request this booking:",
            `Name: ${name}`,
            `Email: ${email}`,
            `Contact number: ${phone}`,
            `Pet: ${petName}`,
            `Service: ${service}`,
            `Preferred date: ${date}`,
            `Preferred time: ${time}`,
            `Additional details: ${message || "None"}`,
        ].join("\n");

        openEmailDraft(bookingStatus, subject, body, "Opening your email app with the booking request. Please send it; the shop will confirm the slot.");
    });
}
