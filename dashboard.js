// Get token and user details from localStorage
const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user") || "null");

// Check whether user is logged in
if (!token || !user) {
    window.location.href = "index.html";
} else {
    document.getElementById("userName").textContent =
        "Welcome, " + (user.fullName || user.name || "User");

    document.getElementById("userEmail").textContent =
        user.email || "";
}

// Logout function
function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "index.html";
}