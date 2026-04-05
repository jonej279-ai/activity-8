const btn = document.getElementById("new-quote-btn");
const loading = document.getElementById("loading");
const quoteCard = document.getElementById("quote-card");
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const errorDiv = document.getElementById("error");

btn.addEventListener("click", getQuote);

async function getQuote() {
    showLoading();

    try {
        const res = await fetch("https://dummyjson.com/quotes/random");

        if (!res.ok) {
            throw new Error("Failed to fetch quote");
        }

        const data = await res.json();

        displayQuote(data.quote, data.author);

    } catch (error) {
        showError("Error loading quote. Check your connection.");
    }
}

function displayQuote(quote, author) {
    loading.classList.add("hidden");
    errorDiv.classList.add("hidden");

    quoteText.textContent = quote;
    quoteAuthor.textContent = "- " + author;

    quoteCard.classList.remove("hidden");
}

function showLoading() {
    loading.classList.remove("hidden");
    quoteCard.classList.add("hidden");
    errorDiv.classList.add("hidden");
}

function showError(message) {
    loading.classList.add("hidden");
    quoteCard.classList.add("hidden");

    errorDiv.textContent = message;
    errorDiv.classList.remove("hidden");
}