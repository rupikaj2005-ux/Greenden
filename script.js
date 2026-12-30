
const menuButton = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", String(isOpen));

        menuButton.textContent = isOpen ? "×" : "☰";
    });
}


const searchInput = document.getElementById("product-search");

if (searchInput) {
    const cards = [...document.querySelectorAll(".product-card")];

    const count = document.getElementById("shop-count");

    const empty = document.getElementById("no-results");

    searchInput.addEventListener("input", () => {
        const query = searchInput.value.trim().toLowerCase();

        let visible = 0;

        cards.forEach(card => {
            const match = card.dataset.name.includes(query);

            card.hidden = !match;

            if (match) visible++;
        });

        count.textContent = `Showing ${visible} plant${visible === 1 ? "" : "s"}`;

        empty.hidden = visible !== 0;
    });
}


let bagCount = 0;

document.querySelectorAll(".add-button").forEach(button => {
    button.addEventListener("click", () => {
        bagCount++;

        const message = document.getElementById("bag-message");

        if (message) message.textContent = `${button.dataset.plant} added to your demo bag. Items in bag: ${bagCount}.`;
    });
});


const newsletter = document.getElementById("newsletter-form");

if (newsletter) newsletter.addEventListener("submit", event => {
    event.preventDefault();

    alert("Thank you for subscribing! This is a front-end demo.");

    newsletter.reset();
});


const contactForm = document.getElementById("contact-form");

if (contactForm) contactForm.addEventListener("submit", event => {
    event.preventDefault();

    document.getElementById("contact-message").textContent =
        "Thank you! Your message has been captured in this demo. Connect a backend or form service to receive real messages.";

    contactForm.reset();
});
