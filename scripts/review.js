const params = new URLSearchParams(window.location.search);
const productId = params.get("product");

const products = [
    { id: "fc-1888", name: "flux capacitor" },
    { id: "fc-2050", name: "power laces" },
    { id: "fs-1987", name: "time circuits" },
    { id: "ac-2000", name: "low voltage reactor" },
    { id: "jj-1969", name: "warp equalizer" }
];

const reviewDetails = document.querySelector("#review-details");


// Count only visits to this page that include a submitted product selection.
if (productId) {
    const reviewCount = Number(localStorage.getItem("reviewCount") || 0) + 1;
    localStorage.setItem("reviewCount", reviewCount);
    document.querySelector("#review-count").textContent = reviewCount;

    const product = products.find((item) => item.id === productId);
    const productName = product ? product.name : "Unknown product";
    const rating = params.get("rating") || "Not provided";
    const installed = params.get("installed") || "Not provided";
    const features = params.getAll("features");
    const writtenReview = params.get("review") || "No written review provided.";
    const username = params.get("username") || "Anonymous";

    reviewDetails.innerHTML = `
        <p><strong>Product:</strong> ${productName}</p>
        <p><strong>Rating:</strong> ${rating} out of 5</p>
        <p><strong>Date Installed:</strong> ${installed}</p>
        <p><strong>Useful Features:</strong> ${features.length ? features.join(", ") : "None selected"}</p>
        <p><strong>Written Review:</strong> ${writtenReview}</p>
        <p><strong>Name:</strong> ${username}</p>
    `;
} else {
    document.querySelector("#review-count").textContent = localStorage.getItem("reviewCount") || "0";
    reviewDetails.innerHTML = "<p>No review data was found. Please submit the form first.</p>";
}

document.querySelector("#currentyear").textContent = new Date().getFullYear();
document.querySelector("#lastmodified").textContent = document.lastModified;
