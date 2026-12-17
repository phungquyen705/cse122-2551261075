const form = document.getElementById("frmClb");
const result = document.getElementById("ketQua");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const fullName = document.getElementById("hoTen").value.trim();
    const studentId = document.getElementById("maSv").value.trim();
    const className = document.getElementById("lop").value;

    const selectedSkill = document.querySelector(
        'input[name="kn"]:checked'
    );

    const skill = selectedSkill.value;

    result.textContent =
        `Đăng ký thành công: ${fullName} (${studentId} - ${className}) | Kỹ năng: ${skill}`;

    result.classList.remove("d-none");
});

form.addEventListener("reset", function () {
    result.classList.add("d-none");
    result.textContent = "";
});