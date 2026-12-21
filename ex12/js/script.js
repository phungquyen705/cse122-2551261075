const calendarForm = document.getElementById("calendar-form");

const inputDay = document.getElementById("input-day");
const inputMonth = document.getElementById("input-month");
const inputYear = document.getElementById("input-year");

const displayDay = document.getElementById("day");
const displayMonth = document.getElementById("month");
const displayYear = document.getElementById("year");
const displayWeekday = document.getElementById("weekday");

const greeting = document.getElementById("greeting");

function updateGreeting() {
    const hour = new Date().getHours();

    if (hour < 12) {
        greeting.textContent = "Chào buổi sáng!";
    } else if (hour < 18) {
        greeting.textContent = "Chào buổi chiều!";
    } else {
        greeting.textContent = "Chào buổi tối!";
    }
}

function updateCalendar(day, month, year) {
    const selectedDate = new Date(0);
    selectedDate.setHours(12, 0, 0, 0);
    selectedDate.setFullYear(year, month - 1, day);

    const isValidDate =
        selectedDate.getFullYear() === year &&
        selectedDate.getMonth() === month - 1 &&
        selectedDate.getDate() === day;

    if (!isValidDate) {
        alert("Ngày, tháng, năm không hợp lệ!");
        return false;
    }

    let weekday = new Intl.DateTimeFormat("vi-VN", {
        weekday: "long"
    }).format(selectedDate);

    weekday = weekday.charAt(0).toUpperCase() + weekday.slice(1);

    displayYear.textContent = year;
    displayMonth.textContent = "Tháng " + month;
    displayDay.textContent = day;
    displayWeekday.textContent = weekday;

    return true;
}

calendarForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const day = Number(inputDay.value);
    const month = Number(inputMonth.value);
    const year = Number(inputYear.value);

    if (
        inputDay.value === "" ||
        inputMonth.value === "" ||
        inputYear.value === "" ||
        !Number.isInteger(day) ||
        !Number.isInteger(month) ||
        !Number.isInteger(year) ||
        day < 1 ||
        day > 31 ||
        month < 1 ||
        month > 12 ||
        year < 1
    ) {
        alert("Vui lòng nhập ngày, tháng, năm hợp lệ!");
        return;
    }

    updateCalendar(day, month, year);
});

updateGreeting();

updateCalendar(24, 12, 2026);
