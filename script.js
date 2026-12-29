const movies = [
    {
        name: "Leo",
        rating: "⭐ 8.5/10",
        image: "https://image.tmdb.org/t/p/w500/7j6Q1l4zK0k8xG7p9.jpg"
    },
    {
        name: "Jailer",
        rating: "⭐ 8.2/10",
        image: "https://image.tmdb.org/t/p/w500/8X4H8x5J0j8.jpg"
    },
    {
        name: "Vikram",
        rating: "⭐ 8.3/10",
        image: "https://image.tmdb.org/t/p/w500/774UV1aCUR4b5aIeJW6O6A.jpg"
    },
    {
        name: "Master",
        rating: "⭐ 7.8/10",
        image: "https://image.tmdb.org/t/p/w500/8p3mhjyLjHKtaAv8tFKfvEBwV2.jpg"
    }
];

// Display Movies
const movieList = document.getElementById("movieList");

movies.forEach(movie => {
    movieList.innerHTML += `
        <div class="movie-card">
            <img src="${movie.image}" alt="${movie.name}"
                 onerror="this.style.display='none'">
            <h3>${movie.name}</h3>
            <p>${movie.rating}</p>
        </div>
    `;
});

// Ticket Booking
document.getElementById("bookingForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const movie = document.getElementById("movie").value;
    const theatre = document.getElementById("theatre").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const tickets = Number(document.getElementById("tickets").value);

    if (tickets < 1 || tickets > 10) {
        alert("Select between 1 and 10 tickets");
        return;
    }

    const total = tickets * 150;

    document.getElementById("bookingResult").innerHTML =
        `Booking Details:<br>
         Movie: ${movie}<br>
         Theatre: ${theatre}<br>
         Date: ${date}<br>
         Time: ${time}<br>
         Tickets: ${tickets}<br>
         Total Amount: ₹${total}<br>
         <b>Demo Booking Successful!</b>`;
});

// Poster Creator
function createPoster() {

    const title = document.getElementById("posterTitle").value;
    const tagline = document.getElementById("posterTagline").value;

    if (title.trim() === "") {
        alert("Enter Movie Name");
        return;
    }

    document.getElementById("previewTitle").innerText =
        title.toUpperCase();

    document.getElementById("previewTagline").innerText =
        tagline;
}

// Movie Reviews
document.getElementById("reviewForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("reviewName").value;
    const movie = document.getElementById("reviewMovie").value;
    const rating = document.getElementById("rating").value;
    const review = document.getElementById("reviewText").value;

    const reviewList = document.getElementById("reviewList");

    const card = document.createElement("div");
    card.className = "review-card";

    const heading = document.createElement("h3");
    heading.textContent = movie;

    const user = document.createElement("p");
    user.textContent = "By: " + name;

    const stars = document.createElement("p");
    stars.textContent = rating;

    const description = document.createElement("p");
    description.textContent = review;

    card.append(heading, user, stars, description);
    reviewList.prepend(card);

    this.reset();
    alert("Review Submitted!");
});

const API = "http://localhost:3000";

// Display movies from backend
async function displayMovies() {
    try {
        const response = await fetch(`${API}/movies`);
        const movies = await response.json();

        console.log("Movies:", movies);

        const container = document.getElementById("movieList");

        if (!container) return;

        container.innerHTML = movies.map(movie => `
            <div class="movie-card">
                <h3>${movie.title}</h3>
                <p>${movie.language}</p>
                <p>${movie.genre}</p>
                <p>₹${movie.price}</p>
            </div>
        `).join("");

    } catch (error) {
        console.error("Backend connection error:", error);
    }
}

displayMovies();
