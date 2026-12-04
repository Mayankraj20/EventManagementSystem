
const API_BASE_URL = "http://localhost:5167/api";

// ================= COMMON API REQUEST =================

async function apiRequest(endpoint, method = "GET", data = null) {

    const headers = {
        "Content-Type": "application/json"
    };

    // Get JWT token from localStorage
    const token = localStorage.getItem("token");

    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const options = {
        method,
        headers
    };

    if (data !== null) {
        options.body = JSON.stringify(data);
    }

    let response;

    try {
        response = await fetch(`${API_BASE_URL}${endpoint}`, options);
    } catch (error) {
        throw new Error(
            "Unable to connect to the server. Please check whether the backend is running."
        );
    }

    const responseText = await response.text();

    let result;

    try {
        result = responseText ? JSON.parse(responseText) : {};
    } catch {
        result = responseText;
    }

    if (!response.ok) {
        const errorMessage =
            typeof result === "string"
                ? result
                : result.message ||
                  result.title ||
                  "Something went wrong.";

        throw new Error(errorMessage);
    }

    return result;
}


// ================= REGISTER API =================

async function registerUser(fullName, email, password) {

    return await apiRequest(
        "/User/register",
        "POST",
        {
            fullName,
            email,
            password
        }
    );
}


// ================= LOGIN API =================

async function loginUser(email, password) {

    return await apiRequest(
        "/User/login",
        "POST",
        {
            email,
            password
        }
    );
}


// ================= FORGOT PASSWORD API =================

async function forgotPassword(email) {

    return await apiRequest(
        "/User/forgot-password",
        "POST",
        {
            email
        }
    );
}


// ================= RESET PASSWORD API =================

async function resetPassword(email, token, newPassword) {

    return await apiRequest(
        "/User/reset-password",
        "POST",
        {
            email,
            token,
            newPassword
        }
    );
}


// ================= GET USER PROFILE API =================

async function getUserProfile() {

    return await apiRequest(
        "/User/profile",
        "GET"
    );
}
