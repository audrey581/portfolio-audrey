

let todos = JSON.parse(localStorage.getItem("todos")) || [];

let currentFilter = "all";




const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const taskCount = document.getElementById("taskCount");
const clearCompleted = document.getElementById("clearCompleted");
const filters = document.querySelector(".filters");




function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}




function addTodo(text) {

    const todo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(todo);

    saveTodos();
    renderTodos();
}





function renderTodos() {

    todoList.innerHTML = "";

    let filteredTodos = todos;

    if (currentFilter === "active") {
        filteredTodos = todos.filter(todo => !todo.completed);
    }

    if (currentFilter === "completed") {
        filteredTodos = todos.filter(todo => todo.completed);
    }

    filteredTodos.forEach(todo => {

        const li = document.createElement("li");
        li.className = "todo-item";

        if (todo.completed) {
            li.classList.add("completed");
        }

        li.dataset.id = todo.id;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "toggle";
        checkbox.checked = todo.completed;

        const span = document.createElement("span");
        span.textContent = todo.text;

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.dataset.action = "edit";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.dataset.action = "delete";

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editButton);
        li.appendChild(deleteButton);

        todoList.appendChild(li);
    });

    updateTaskCount();
}



function updateTodo(id, newText) {

    const todo = todos.find(todo => todo.id === id);

    if (todo) {
        todo.text = newText;

        saveTodos();
        renderTodos();
    }
}



function toggleTodo(id) {

    const todo = todos.find(todo => todo.id === id);

    if (todo) {
        todo.completed = !todo.completed;

        saveTodos();
        renderTodos();
    }
}




function deleteTodo(id) {

    todos = todos.filter(todo => todo.id !== id);

    saveTodos();
    renderTodos();
}



function updateTaskCount() {

    const activeTasks = todos.filter(todo => !todo.completed).length;

    taskCount.textContent =
        `${activeTasks} ${activeTasks === 1 ? "task" : "tasks"} remaining`;
}



// Add Task Event
// ===============================

todoForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const text = todoInput.value.trim();

    if (text === "") {
        return;
    }

    addTodo(text);

    todoInput.value = "";
    todoInput.focus();
});



todoList.addEventListener("click", function (event) {

    const item = event.target.closest(".todo-item");

    if (!item) {
        return;
    }

    const id = Number(item.dataset.id);

    // Delete
    if (event.target.dataset.action === "delete") {
        deleteTodo(id);
    }

    // Edit
    if (event.target.dataset.action === "edit") {

        const todo = todos.find(todo => todo.id === id);

        if (!todo) {
            return;
        }

        const newText = prompt("Edit your task:", todo.text);

        if (newText !== null && newText.trim() !== "") {
            updateTodo(id, newText.trim());
        }
    }
});




todoList.addEventListener("change", function (event) {

    if (!event.target.classList.contains("toggle")) {
        return;
    }

    const item = event.target.closest(".todo-item");

    const id = Number(item.dataset.id);

    toggleTodo(id);
});




filters.addEventListener("click", function (event) {

    if (!event.target.classList.contains("filter")) {
        return;
    }

    currentFilter = event.target.dataset.filter;

    document.querySelectorAll(".filter").forEach(button => {
        button.classList.remove("active");
    });

    event.target.classList.add("active");

    renderTodos();
});




clearCompleted.addEventListener("click", function () {

    todos = todos.filter(todo => !todo.completed);

    saveTodos();
    renderTodos();
});




renderTodos();