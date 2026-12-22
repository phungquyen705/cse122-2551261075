const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const todoStats = document.getElementById("todo-stats");

function updateStats() {
    const todoItems = todoList.querySelectorAll("li");
    let remainingTasks = 0;

    todoItems.forEach(function(item) {
        const checkbox = item.querySelector(".todo-checkbox");

        if (!checkbox.checked) {
            remainingTasks++;
        }
    });

    todoStats.textContent =
        "Còn " + remainingTasks + " việc chưa hoàn thành";
}

function createTodoItem(name) {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-checkbox";

    const span = document.createElement("span");
    span.className = "todo-name";
    span.textContent = name;
    span.tabIndex = 0;
    span.setAttribute("role", "checkbox");
    span.setAttribute("aria-checked", "false");

    const button = document.createElement("button");
    button.type = "button";
    button.className = "delete-button";
    button.textContent = "Xoá";
    button.setAttribute("aria-label", "Xóa công việc: " + name);

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(button);

    todoList.appendChild(li);
}

function updateTodoItem(item) {
    const checkbox = item.querySelector(".todo-checkbox");
    const name = item.querySelector(".todo-name");

    item.classList.toggle("done", checkbox.checked);

    name.tabIndex = 0;
    name.setAttribute("role", "checkbox");
    name.setAttribute("aria-checked", checkbox.checked);
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = input.value.trim();

    if (name === "") {
        input.setCustomValidity("Vui lòng nhập tên công việc!");
        input.reportValidity();
        input.setCustomValidity("");
        input.focus();
        return;
    }

    createTodoItem(name);
    input.value = "";
    input.focus();

    updateStats();
});

todoList.addEventListener("click", function(event) {
    const target = event.target;
    const item = target.closest("li");

    if (!item) {
        return;
    }

    if (target.classList.contains("delete-button")) {
        item.remove();
        updateStats();
        return;
    }

    if (target.classList.contains("todo-name")) {
        const checkbox = item.querySelector(".todo-checkbox");
        checkbox.checked = !checkbox.checked;
        updateTodoItem(item);
        updateStats();
        return;
    }

    if (target.classList.contains("todo-checkbox")) {
        updateTodoItem(item);
        updateStats();
    }
});

todoList.addEventListener("keydown", function(event) {
    const target = event.target;

    if (!target.classList.contains("todo-name")) {
        return;
    }

    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();

        const item = target.closest("li");
        const checkbox = item.querySelector(".todo-checkbox");

        checkbox.checked = !checkbox.checked;

        updateTodoItem(item);
        updateStats();
    }
});

todoList.querySelectorAll("li").forEach(function(item) {
    updateTodoItem(item);
});

updateStats();
