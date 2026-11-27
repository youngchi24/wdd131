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


// Select Product Dropdown

const productSelect = document.querySelector("#product");


// Create Product Options

products.forEach((product) => {

    const option = document.createElement("option");

    option.value = product.id;

    option.textContent = product.name;

    productSelect.appendChild(option);

});


// Create a Unique Submission ID

const submissionInput = document.querySelector("#submissionId");

const reviewForm = document.querySelector("form");

reviewForm.addEventListener("submit", () => {

    submissionInput.value = crypto.randomUUID();

});


// Footer Year

const currentYear = document.querySelector("#currentYear");

currentYear.textContent = new Date().getFullYear();


// Last Modified

const lastModified = document.querySelector("#lastModified");

lastModified.textContent = document.lastModified;