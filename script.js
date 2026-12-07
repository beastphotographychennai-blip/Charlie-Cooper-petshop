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

const reviewForm = document.querySelector("#reviewForm");
const reviewFormStatus = document.querySelector("#reviewFormStatus");
const reviewsList = document.querySelector("#reviewsList");
const reviewsEmpty = document.querySelector("#reviewsEmpty");
const reviewsStatus = document.querySelector("#reviewsStatus");
const reviewStorageKey = "charlie-cooper-reviews";

const isStoredReview = (review) => {
    if (typeof review !== "object" || review === null) {
        return false;
    }

    const date = new Date(review.createdAt);
    return typeof review.name === "string"
        && review.name.trim().length > 0
        && Number.isInteger(review.rating)
        && review.rating >= 1
        && review.rating <= 5
        && typeof review.text === "string"
        && review.text.trim().length > 0
        && Number.isFinite(date.getTime());
};

const loadStoredReviews = () => {
    const storedReviews = window.localStorage.getItem(reviewStorageKey);
    if (storedReviews === null) {
        return [];
    }

    const reviews = JSON.parse(storedReviews);
    if (!Array.isArray(reviews) || reviews.some((review) => !isStoredReview(review))) {
        throw new Error("Saved review data is invalid.");
    }

    return reviews;
};

const renderReviews = (reviews) => {
    if (!(reviewsList instanceof HTMLElement) || !(reviewsEmpty instanceof HTMLElement)) {
        return;
    }

    reviewsList.replaceChildren();

    for (const [index, review] of reviews.entries()) {
        const card = document.createElement("article");
        card.className = "review-card";
        card.style.setProperty("--review-delay", `${Math.min(index, 5) * 70}ms`);
        card.setAttribute("role", "listitem");

        const stars = document.createElement("p");
        stars.className = "review-stars";
        stars.setAttribute("aria-label", `${review.rating} out of 5 stars`);
        stars.textContent = `${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}`;

        const text = document.createElement("p");
        text.className = "review-text";
        text.textContent = review.text;

        const author = document.createElement("p");
        author.className = "review-author";
        author.textContent = review.name;

        const date = document.createElement("p");
        date.className = "review-date";
        date.textContent = new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(new Date(review.createdAt));

        card.append(stars, text, author, date);
        reviewsList.append(card);
    }

    reviewsEmpty.hidden = reviews.length > 0;
};

if (reviewForm instanceof HTMLFormElement
    && reviewFormStatus instanceof HTMLElement
    && reviewsList instanceof HTMLElement
    && reviewsEmpty instanceof HTMLElement
    && reviewsStatus instanceof HTMLElement) {
    const showReviewsLoadError = (error) => {
        console.error("Could not load customer reviews from this browser.", error);
        reviewsStatus.textContent = "Saved reviews could not be loaded from this browser. Check browser storage settings and reload.";
    };

    try {
        renderReviews(loadStoredReviews());
    } catch (error) {
        showReviewsLoadError(error);
    }

    reviewForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!reviewForm.reportValidity()) {
            return;
        }

        const formData = new FormData(reviewForm);
        const name = String(formData.get("name") ?? "").trim();
        const rating = Number(formData.get("rating"));
        const text = String(formData.get("review") ?? "").trim();

        if (!name || !text) {
            reviewFormStatus.textContent = "Please enter your name and review.";
            return;
        }

        const review = {
            name,
            rating,
            text,
            createdAt: new Date().toISOString(),
        };

        try {
            const updatedReviews = [review, ...loadStoredReviews()];
            window.localStorage.setItem(reviewStorageKey, JSON.stringify(updatedReviews));
            renderReviews(updatedReviews);
            reviewForm.reset();
            reviewFormStatus.textContent = "Thank you! Your review is now visible in this browser.";
            reviewsStatus.textContent = "";
        } catch (error) {
            console.error("Could not save customer review in this browser.", error);
            reviewFormStatus.textContent = "Your review could not be saved in this browser. Check browser storage settings and try again.";
        }
    });
}
