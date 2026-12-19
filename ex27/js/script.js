"use strict";

const dialog = document.getElementById("md");
const dialogTitle = document.getElementById("mdTitle");
const dialogBody = document.getElementById("mdBody");

dialog.addEventListener("show.bs.dialog", (event) => {
    const button = event.relatedTarget;

    if (!button) {
        return;
    }

    const title = button.getAttribute("data-title");
    const info = button.getAttribute("data-info");

    dialogTitle.textContent = title;
    dialogBody.textContent = info;
});