
// ================= RESET PASSWORD =================

const resetPasswordForm = document.getElementById("resetPasswordForm");

if (resetPasswordForm) {

    resetPasswordForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const token = document.getElementById("token").value.trim();
        const newPassword = document.getElementById("newPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const message = document.getElementById("message");
        const button = resetPasswordForm.querySelector("button");

        if (newPassword !== confirmPassword) {
            message.textContent = "Passwords do not match.";
            message.style.color = "red";
            return;
        }

        message.textContent = "Resetting password...";
        message.style.color = "#3984f6";

        button.disabled = true;

        try {

            const result = await resetPassword(
                email,
                token,
                newPassword
            );

            message.textContent =
                result.message || "Password reset successful.";

            message.style.color = "green";

            resetPasswordForm.reset();

            setTimeout(() => {
                window.location.href = "index.html";
            }, 2000);

        } catch (error) {

            message.textContent = error.message;
            message.style.color = "red";

        } finally {

            button.disabled = false;

        }

    });
}
