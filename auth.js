
// ================= LOGIN =================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const message = document.getElementById("message");

        message.textContent = "Logging in...";
        message.style.color = "#3984f6";

        try {
            const result = await apiRequest(
                "/User/login",
                "POST",
                {
                    email: email,
                    password: password
                }
            );

            // Save JWT token and user information
            localStorage.setItem("token", result.token);
            localStorage.setItem("user", JSON.stringify(result.user));

            message.textContent = "Login successful!";
            message.style.color = "green";

            window.location.href = "dashboard.html";

        } catch (error) {
            message.textContent = error.message;
            message.style.color = "red";
        }
    });
}


// ================= REGISTRATION =================

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const fullName = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword =
            document.getElementById("confirmPassword").value;

        const message = document.getElementById("message");

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match.";
            message.style.color = "red";
            return;
        }

        message.textContent = "Creating your account...";
        message.style.color = "#3984f6";

        try {
            const result = await apiRequest(
                "/User/register",
                "POST",
                {
                    fullName: fullName,
                    email: email,
                    password: password
                }
            );

            // Save JWT token and user information
            localStorage.setItem("token", result.token);
            localStorage.setItem("user", JSON.stringify(result.user));

            message.textContent = "Registration successful!";
            message.style.color = "green";

            window.location.href = "dashboard.html";

        } catch (error) {
            message.textContent = error.message;
            message.style.color = "red";
        }
    });
}
