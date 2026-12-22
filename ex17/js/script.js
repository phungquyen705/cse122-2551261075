const form = document.getElementById("registrationForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const formMessage = document.getElementById("formMessage");

function validateFullName() {
    const value = fullName.value.trim();
    const message = document.getElementById("fullNameMessage");

    if (value.length < 2) {
        showError(fullName, message, "Họ và tên phải có ít nhất 2 ký tự.");
        return false;
    }

    showSuccess(fullName, message);
    return true;
}

function validateEmail() {
    const value = email.value.trim();
    const message = document.getElementById("emailMessage");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(value)) {
        showError(
            email,
            message,
            "Email không hợp lệ (thiếu tên miền)."
        );
        return false;
    }

    showSuccess(email, message);
    return true;
}

function validatePassword() {
    const value = password.value;
    const message = document.getElementById("passwordMessage");

    if (value.length < 6) {
        showError(password, message, "Mật khẩu phải có ít nhất 6 ký tự.");
        return false;
    }

    showSuccess(password, message);

    if (confirmPassword.value !== "") {
        validateConfirmPassword();
    }

    return true;
}

function validateConfirmPassword() {
    const value = confirmPassword.value;
    const message = document.getElementById("confirmPasswordMessage");

    if (value.length < 6) {
        showError(
            confirmPassword,
            message,
            "Mật khẩu xác nhận phải có ít nhất 6 ký tự."
        );
        return false;
    }

    if (value !== password.value) {
        showError(
            confirmPassword,
            message,
            "Mật khẩu xác nhận không khớp."
        );
        return false;
    }

    showSuccess(confirmPassword, message);
    return true;
}

function showError(input, message, text) {
    input.classList.remove("valid");
    input.classList.add("invalid");

    input.setAttribute("aria-invalid", "true");

    message.classList.remove("valid");
    message.classList.add("invalid");
    message.textContent = "✗ " + text;
}

function showSuccess(input, message) {
    input.classList.remove("invalid");
    input.classList.add("valid");

    input.setAttribute("aria-invalid", "false");

    message.classList.remove("invalid");
    message.classList.add("valid");
    message.textContent = "✓ Hợp lệ";
}

fullName.addEventListener("input", validateFullName);

email.addEventListener("input", validateEmail);

password.addEventListener("input", validatePassword);

confirmPassword.addEventListener("input", validateConfirmPassword);

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const isFullNameValid = validateFullName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();

    const isFormValid =
        isFullNameValid &&
        isEmailValid &&
        isPasswordValid &&
        isConfirmPasswordValid;

    if (isFormValid) {
        formMessage.textContent = "✓ Đăng ký thành công!";
        formMessage.className = "form-message success";
    } else {
        formMessage.textContent = "✗ Vui lòng kiểm tra lại thông tin.";
        formMessage.className = "form-message error";
    }
});