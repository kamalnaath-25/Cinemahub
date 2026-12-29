
const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3000;

// Get all movies
app.get("/movies", (req, res) => {
    const movies = JSON.parse(
        fs.readFileSync("movies.json", "utf8")
    );

    res.json(movies);
});

// Get all bookings
app.get("/bookings", (req, res) => {
    const bookings = JSON.parse(
        fs.readFileSync("bookings.json", "utf8")
    );

    res.json(bookings);
});

// Add new booking
app.post("/bookings", (req, res) => {
    const bookings = JSON.parse(
        fs.readFileSync("bookings.json", "utf8")
    );

    const newBooking = {
        id: Date.now(),
        movie: req.body.movie,
        theatre: req.body.theatre,
        seats: req.body.seats,
        customer: req.body.customer
    };

const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();

app.use(cors());
app.use(express.json());

const DATA = path.join(__dirname, "data");
const SECRET = "cinemahub_secret_key";

function read(file) {
    return JSON.parse(
        fs.readFileSync(path.join(DATA, file), "utf8")
    );
}

function write(file, data) {
    fs.writeFileSync(
        path.join(DATA, file),
        JSON.stringify(data, null, 2)
    );
}

// HOME
app.get("/", (req, res) => {
    res.send("Welcome to CinemaHub Backend!");
});

// GET MOVIES
app.get("/movies", (req, res) => {
    const movies = read("movies.json");
    res.json(movies);
});

// GET THEATRES
app.get("/theatres", (req, res) => {
    const theatres = read("theatres.json");
    res.json(theatres);
});

// REGISTER
app.post("/register", async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            message: "All fields required"
        });
    }

    if (password.length < 6) {
        return res.status(400).json({
            message: "Password must be at least 6 characters"
        });
    }

    const users = read("users.json");

    const existing = users.find(
        u => u.email === email.toLowerCase()
    );

    if (existing) {
        return res.status(409).json({
            message: "Email already exists"
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    users.push({
        id: Date.now(),
        name,
        email: email.toLowerCase(),
        password: hashedPassword
    });

    write("users.json", users);

    res.json({
        message: "Registration successful"
    });
});

// LOGIN
app.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const users = read("users.json");

    const user = users.find(
        u => u.email === (email || "").toLowerCase()
    );

    if (!user || !(await bcrypt.compare(password || "", user.password))) {
        return res.status(401).json({
            message: "Invalid email or password"
        });
    }

    const token = jwt.sign(
        { id: user.id, name: user.name },
        SECRET,
        { expiresIn: "2h" }
    );

    res.json({
        message: "Login successful",
        token,
        name: user.name
    });
});

// AUTHENTICATION
function verifyToken(req, res, next) {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "Please login first"
        });
    }

    try {
        req.user = jwt.verify(token, SECRET);
        next();
    } catch {
        res.status(401).json({
            message: "Invalid token"
        });
    }
}

// BOOK TICKET
app.post("/book", verifyToken, (req, res) => {
    const { movieId, theatreId, showTime, seats } = req.body;

    if (!movieId || !theatreId || !showTime ||
        !Array.isArray(seats) || seats.length === 0) {
        return res.status(400).json({
            message: "Booking details required"
        });
    }

    const movies = read("movies.json");
    const theatres = read("theatres.json");

    const movie = movies.find(m => m.id === Number(movieId));
    const theatre = theatres.find(t => t.id === Number(theatreId));

    if (!movie || !theatre || !theatre.shows.includes(showTime)) {
        return res.status(400).json({
            message: "Invalid movie, theatre or show"
        });
    }

    const bookings = read("bookings.json");

    const booking = {
        id: Date.now(),
        userId: req.user.id,
        movie: movie.title,
        theatre: theatre.name,
        showTime,
        seats,
        total: seats.length * movie.price,
        date: new Date().toISOString()
    };

    bookings.push(booking);
    write("bookings.json", bookings);

    res.json({
        message: "Ticket booked successfully!",
        booking
    });
});

// BOOKING HISTORY
app.get("/my-bookings", verifyToken, (req, res) => {
    const bookings = read("bookings.json");

    const myBookings = bookings.filter(
        b => b.userId === req.user.id
    );

    res.json(myBookings);
});

// ADD REVIEW
app.post("/review", verifyToken, (req, res) => {
    const { movieId, rating, comment } = req.body;

    if (!Number.isInteger(Number(rating)) ||
        Number(rating) < 1 || Number(rating) > 5 ||
        !String(comment || "").trim()) {
        return res.status(400).json({
            message: "Valid rating and comment required"
        });
    }

    const movies = read("movies.json");

    const movie = movies.find(m => m.id === Number(movieId));

    if (!movie) {
        return res.status(404).json({
            message: "Movie not found"
        });
    }

    const reviews = read("reviews.json");

    reviews.push({
        id: Date.now(),
        movie: movie.title,
        user: req.user.name,
        rating,
        comment
    });

    write("reviews.json", reviews);

    res.json({
        message: "Review submitted successfully"
    });
});

// VIEW REVIEWS
app.get("/reviews", (req, res) => {
    res.json(read("reviews.json"));
});

// START SERVER
app.listen(3000, () => {
    console.log("CinemaHub backend running!");
    console.log("http://localhost:3000");
});

    bookings.push(newBooking);

    fs.writeFileSync(
        "bookings.json",
        JSON.stringify(bookings, null, 2)
    );

    res.json({
        message: "Booking successful!",
        booking: newBooking
    });
});

app.listen(PORT, () => {
    console.log(`CinemaHub server running on port ${PORT}`);
});
