const hourTens = document.getElementById("hour-tens");
const hourUnits = document.getElementById("hour-units");

const minuteTens = document.getElementById("minute-tens");
const minuteUnits = document.getElementById("minute-units");

const secondTens = document.getElementById("second-tens");
const secondUnits = document.getElementById("second-units");

const greeting = document.getElementById("greeting");

function displayDigit(element, digit, position) {
    element.src = `images/0${digit}.gif`;
    element.alt = `${position}: ${digit}`;
}

function displayPair(tensElement, unitsElement, number, position) {
    displayDigit(tensElement, Math.floor(number / 10), `${position} hàng chục`);
    displayDigit(unitsElement, number % 10, `${position} hàng đơn vị`);
}

function getGreeting(hour) {
    if (hour >= 5 && hour < 12) {
        return "Chào buổi sáng!";
    }

    if (hour >= 12 && hour < 18) {
        return "Chào buổi chiều!";
    }

    return "Chào buổi tối!";
}

function updateClock() {
    const now = new Date();

    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    displayPair(hourTens, hourUnits, hours, "Giờ");
    displayPair(minuteTens, minuteUnits, minutes, "Phút");
    displayPair(secondTens, secondUnits, seconds, "Giây");

    greeting.textContent = getGreeting(hours);
}

updateClock();
setInterval(updateClock, 1000);
