// MOBILE NAVIGATION

const menuToggle = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#navigation");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });
}


// CURRENT YEAR

const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// REFERENCE SEARCH

const searchInput = document.querySelector("#reference-search");
const referenceCards = document.querySelectorAll(".reference-card");
const referenceCount = document.querySelector("#reference-count");
const noResults = document.querySelector("#no-results");

function filterReferences() {
    const searchTerm = searchInput.value.toLowerCase().trim();

    let visibleCount = 0;

    referenceCards.forEach((card) => {
        const cardText = card.textContent.toLowerCase();

        const matches = cardText.includes(searchTerm);

        card.hidden = !matches;

        if (matches) {
            visibleCount++;
        }
    });

    referenceCount.textContent =
        `${visibleCount} ${visibleCount === 1 ? "resource" : "resources"}`;

    noResults.hidden = visibleCount !== 0;
}

if (searchInput) {
    searchInput.addEventListener("input", filterReferences);
}


// COPY CITATION

const copyButtons = document.querySelectorAll(".copy-reference");
const copyMessage = document.querySelector("#copy-message");

async function copyCitation(button) {
    const citation = button.dataset.reference;

    try {
        await navigator.clipboard.writeText(citation);

        copyMessage.textContent = "Citation copied successfully!";

        button.textContent = "Copied!";

        setTimeout(() => {
            button.textContent = "Copy Citation";
            copyMessage.textContent = "";
        }, 2000);

    } catch (error) {
        copyMessage.textContent =
            "Clipboard access is unavailable in this browser.";
    }
}

copyButtons.forEach((button) => {
    button.addEventListener("click", () => {
        copyCitation(button);
    });
});