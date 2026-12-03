// WEBSITE NAVIGATION

const menuButton = document.querySelector("#menuButton");

const navigation = document.querySelector("#navigation");

if (menuButton && navigation) {

    menuButton.addEventListener("click", () => {

        navigation.classList.toggle("open");

        const isOpen = navigation.classList.contains("open");

        menuButton.setAttribute("aria-expanded", `${isOpen}`);

    });

}


// FOOTER YEAR

function displayYear() {

    const yearElement = document.querySelector("#currentYear");

    if (yearElement) {

        yearElement.textContent = `${new Date().getFullYear()}`;

    }

}

displayYear();


// FEATURE DATA OBJECTS

const features = [
    {
        name: "AI Assistant",
        category: "Productivity",
        description: "An intelligent assistant for everyday digital tasks.",
        rating: 5
    },
    {
        name: "Smart Automation",
        category: "Automation",
        description: "A proposed way to organize repetitive workflows.",
        rating: 5
    },
    {
        name: "Unified Workspace",
        category: "Productivity",
        description: "A connected environment for digital activities.",
        rating: 4
    },
    {
        name: "Privacy and Control",
        category: "Security",
        description: "User-focused permission and privacy settings.",
        rating: 5
    }
];


// FILTER FEATURE DATA

function getProductivityFeatures() {

    return features.filter((feature) => {
        return feature.category === "Productivity";
    });

}


// GET FEATURE NAMES

function getFeatureNames() {

    return features.map((feature) => {
        return feature.name;
    });

}


// CALCULATE AVERAGE FEATURE RATING

function getAverageRating() {

    const total = features.reduce((sum, feature) => {
        return sum + feature.rating;
    }, 0);

    return total / features.length;

}


// FEATURE SUMMARY

function displayFeatureSummary() {

    const productivityFeatures = getProductivityFeatures();

    const featureNames = getFeatureNames();

    const averageRating = getAverageRating();

    const summary = document.createElement("section");

    summary.classList.add("feature-summary");

    summary.innerHTML = `
        <h2>Feature Overview</h2>
        <p>Productivity features: ${productivityFeatures.length}</p>
        <p>Available concepts: ${featureNames.join(", ")}</p>
        <p>Average concept rating: ${averageRating.toFixed(1)} / 5</p>
    `;

    const featureSection = document.querySelector(".feature-list");

    if (featureSection) {

        featureSection.appendChild(summary);

    }

}

displayFeatureSummary();


// FEEDBACK FORM

const feedbackForm = document.querySelector("#feedbackForm");

const feedbackMessage = document.querySelector("#feedbackMessage");

const feedbackCountDisplay = document.querySelector("#feedbackCount");


// LOAD SAVED FEEDBACK COUNT

function loadFeedbackCount() {

    const savedCount = Number(localStorage.getItem("feedbackCount")) || 0;

    if (feedbackCountDisplay) {

        feedbackCountDisplay.textContent = `${savedCount}`;

    }

}

loadFeedbackCount();


// HANDLE FEEDBACK SUBMISSION

function handleFeedback(event) {

    event.preventDefault();

    const name = document.querySelector("#name").value.trim();

    const email = document.querySelector("#email").value.trim();

    const interest = document.querySelector("#interest").value;

    const rating = document.querySelector("#rating").value;

    const message = document.querySelector("#message").value.trim();


    // CONDITIONAL VALIDATION

    if (
        name === "" ||
        email === "" ||
        interest === "" ||
        rating === "" ||
        message === ""
    ) {

        feedbackMessage.textContent = "Please complete all required fields.";

        return;

    }


    // CREATE FEEDBACK OBJECT

    const feedback = {
        name: name,
        email: email,
        interest: interest,
        rating: Number(rating),
        message: message,
        date: new Date().toISOString()
    };


    // LOAD SAVED FEEDBACK

    const savedFeedback = JSON.parse(
        localStorage.getItem("feedbackEntries")
    ) || [];


    // ADD NEW FEEDBACK

    savedFeedback.push(feedback);


    // SAVE FEEDBACK

    localStorage.setItem(
        "feedbackEntries",
        JSON.stringify(savedFeedback)
    );


    // UPDATE FEEDBACK COUNT

    const newCount = savedFeedback.length;

    localStorage.setItem(
        "feedbackCount",
        `${newCount}`
    );


    // DISPLAY RESPONSE

    feedbackMessage.innerHTML = `
        <h2>Thank you, ${feedback.name}!</h2>
        <p>Your feedback has been saved in this browser.</p>
        <p>Your favorite feature is ${feedback.interest}.</p>
        <p>Your rating is ${feedback.rating} out of 5.</p>
    `;


    // UPDATE COUNTER

    feedbackCountDisplay.textContent = `${newCount}`;


    // RESET FORM

    feedbackForm.reset();

}


// LISTEN FOR FORM SUBMISSION

if (feedbackForm) {

    feedbackForm.addEventListener("submit", handleFeedback);

}