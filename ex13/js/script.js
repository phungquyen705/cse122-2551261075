const hourTens = document.getElementById("hour-tens");
const hourUnits = document.getElementById("hour-units");

const minuteTens = document.getElementById("minute-tens");
const minuteUnits = document.getElementById("minute-units");

const secondTens = document.getElementById("second-tens");
const secondUnits = document.getElementById("second-units");

const greeting = document.getElementById("greeting");

function displayDigit(element, digit) {
    element.src = `images/0${digit}.gif`;
    element.alt = `Số ${digit}`;
}

function displayPair(tensElement, unitsElement, number) {
    displayDigit(tensElement, Math.floor(number / 10));
    displayDigit(unitsElement, number % 10);
}

function getGreeting(hour) {
    if (hour >= 5 && hour < 11) {
        return "Chào buổi sáng";
    }

    if (hour >= 11 && hour < 13) {
        return "Chào buổi trưa";
    }

    if (hour >= 13 && hour < 18) {
        return "Chào buổi chiều";
    }

    return "Chào buổi tối";
}

function updateClock() {
    const now = new Date();

    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    displayPair(hourTens, hourUnits, hours);
    displayPair(minuteTens, minuteUnits, minutes);
    displayPair(secondTens, secondUnits, seconds);

    greeting.textContent = getGreeting(hours);
}

updateClock();
setInterval(updateClock, 1000);
