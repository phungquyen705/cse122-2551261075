const form = document.getElementById("frmClb");
const result = document.getElementById("ketQua");

const fullNameInput = document.getElementById("hoTen");
const studentIdInput = document.getElementById("maSv");
const emailInput = document.getElementById("email");
const classInput = document.getElementById("lop");
const goalInput = document.getElementById("mucTieu");
const commitmentInput = document.getElementById("camKet");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const fullName = fullNameInput.value.trim();
    const studentId = studentIdInput.value.trim();
    const email = emailInput.value.trim();

    if (!fullName || !studentId || !email) {
        form.reportValidity();
        return;
    }

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const selectedSkill = document.querySelector(
        'input[name="kn"]:checked'
    );

    if (!selectedSkill) {
        return;
    }

    if (!commitmentInput.checked) {
        commitmentInput.focus();
        return;
    }

    const skill = selectedSkill.value;
    const className = classInput.value;
    const goal = goalInput.value.trim();

    const registrationInfo = [
        `Đăng ký thành công!`,
        `Họ và tên: ${fullName}`,
        `Mã sinh viên: ${studentId}`,
        `Email: ${email}`,
        `Lớp: ${className}`,
        `Kỹ năng yêu thích: ${skill}`,
        `Mục tiêu: ${goal || "Chưa cung cấp"}`
    ];

    result.textContent = registrationInfo.join(" | ");
    result.classList.remove("d-none");
});

form.addEventListener("reset", function () {
    result.classList.add("d-none");
    result.textContent = "";
});