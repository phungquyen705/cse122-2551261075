const themeToggle = document.getElementById("theme-toggle");
const themeStatus = document.getElementById("theme-status");

themeToggle.addEventListener("click", function () {
    const isDark = document.body.classList.toggle("toi");

    themeToggle.setAttribute("aria-checked", isDark);

    if (isDark) {
        themeStatus.textContent = "Đây là giao diện chế độ TỐI (đang bật).";
    } else {
        themeStatus.textContent = "Đây là giao diện chế độ SÁNG (đang bật).";
    }
});