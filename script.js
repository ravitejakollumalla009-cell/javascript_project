const loginPage = document.getElementById("loginPage");
const bookingPage = document.getElementById("bookingPage");
const error = document.getElementById("error");

const seats = document.querySelectorAll(".seat:not(.occupied)");
const count = document.getElementById("count");
const total = document.getElementById("total");
const movieSelect = document.getElementById("movie");

let ticketPrice = +movieSelect.value;

// LOGIN
function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user === "admin" && pass === "1234") {
        loginPage.classList.add("hidden");
        bookingPage.classList.remove("hidden");
        error.innerText = "";
    } else {
        error.innerText = "Invalid username or password";
    }
}

// LOGOUT
function logout() {
    bookingPage.classList.add("hidden");
    loginPage.classList.remove("hidden");
}

// SEATS
function updateCount() {
    const selectedSeats = document.querySelectorAll(".seat.selected");
    count.innerText = selectedSeats.length;
    total.innerText = selectedSeats.length * ticketPrice;
}

seats.forEach(seat => {
    seat.addEventListener("click", () => {
        seat.classList.toggle("selected");
        updateCount();
    });
});

movieSelect.addEventListener("change", e => {
    ticketPrice = +e.target.value;
    updateCount();
});

// BOOK
function book() {
    if (count.innerText == 0) {
        alert("Please select seats first!");
    } else {
        alert(`🎉 Booking Successful!\nSeats: ${count.innerText}\nTotal: ₹${total.innerText}`);
    }
}

