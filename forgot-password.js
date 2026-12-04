
// ================= FORGOT PASSWORD =================

const forgotPasswordForm = document.getElementById("forgotPasswordForm");

if (forgotPasswordForm) {

    forgotPasswordForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message");

        message.textContent = "Sending reset link...";
        message.style.color = "#3984f6";

        try {

            const result = await apiRequest(
                "/User/forgot-password",
                "POST",
                {
                    email: email
                }
            );

            message.textContent =
                result.message || "Password reset instructions sent successfully.";

            message.style.color = "green";

            forgotPasswordForm.reset();

        } catch (error) {

            message.textContent = error.message;
            message.style.color = "red";

        }
    });
}
