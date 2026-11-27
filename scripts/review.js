// Product Array

const products = [
    {
        id: "fc-1885",
        name: "Flux Capacitor"
    },
    {
        id: "fc-2000",
        name: "Power Laces"
    },
    {
        id: "fc-3000",
        name: "Time Circuits"
    },
    {
        id: "fc-4000",
        name: "Low Voltage Reactor"
    },
    {
        id: "fc-5000",
        name: "Warp Drive"
    }
];


// Get URL Parameters

const params = new URLSearchParams(window.location.search);


// Review Details Container

const reviewDetails = document.querySelector("#reviewDetails");


// Function to Create Review Detail

function addDetail(label, value) {

    const paragraph = document.createElement("p");

    paragraph.classList.add("review-detail");

    const strong = document.createElement("strong");

    strong.textContent = label + ": ";

    const span = document.createElement("span");

    span.textContent = value;

    paragraph.appendChild(strong);

    paragraph.appendChild(span);

    reviewDetails.appendChild(paragraph);

}


// Get Product ID

const productId = params.get("product");


// Find Product

const selectedProduct = products.find((product) => {
    return product.id === productId;
});


// Display Review Details

if (selectedProduct) {

    reviewDetails.innerHTML = "";

    addDetail("Product", selectedProduct.name);

    addDetail("Rating", params.get("rating") + " out of 5");

    addDetail("Installation Date", params.get("installDate"));

    // Get Selected Features

    const features = params.getAll("feature");

    if (features.length > 0) {

        addDetail("Useful Features", features.join(", "));

    } else {

        addDetail("Useful Features", "None selected");

    }

    // Get Written Review

    const writtenReview = params.get("review");

    if (writtenReview) {

        addDetail("Written Review", writtenReview);

    } else {

        addDetail("Written Review", "No written review provided");

    }

    // Get User Name

    const userName = params.get("userName");

    if (userName) {

        addDetail("Submitted By", userName);

    } else {

        addDetail("Submitted By", "Anonymous");

    }

} else {

    reviewDetails.textContent = "No review information was found.";

}


// Review Counter

let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;


// Get Submission ID

const submissionId = params.get("submissionId");


// Get Counted Submission IDs

let countedSubmissions = JSON.parse(
    localStorage.getItem("countedSubmissions")
) || [];


// Count Only Valid New Submissions

if (
    selectedProduct &&
    submissionId &&
    !countedSubmissions.includes(submissionId)
) {

    reviewCount++;

    countedSubmissions.push(submissionId);

    localStorage.setItem(
        "reviewCount",
        reviewCount
    );

    localStorage.setItem(
        "countedSubmissions",
        JSON.stringify(countedSubmissions)
    );

}


// Display Review Count

const reviewCountDisplay = document.querySelector("#reviewCount");

reviewCountDisplay.textContent = reviewCount;


// Footer Year

const currentYear = document.querySelector("#currentYear");

currentYear.textContent = new Date().getFullYear();


// Last Modified

const lastModified = document.querySelector("#lastModified");

lastModified.textContent = document.lastModified;