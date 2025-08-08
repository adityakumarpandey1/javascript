document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById("todo-input");
    const addTaskButton = document.getElementById("add-task-btn");
    const todoList = document.getElementById("todo-list");

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => renderTask(task));

    addTaskButton.addEventListener('click', () => {
        const taskText = todoInput.value.trim();
        if (taskText === "") return;

        const newTask = {
            id: Date.now(),
            text: taskText,
            completed: false
        };

        tasks.push(newTask);
        saveTasks();
        renderTask(newTask);
        todoInput.value = "";
    });

    function renderTask(task) {
        const li = document.createElement("li");
        li.setAttribute("data-id", task.id);
        li.classList.add("flex", "justify-between", "items-center", "p-2", "border-b");

        if (task.completed) {
            li.classList.add("line-through", "text-gray-400");
        }

        li.innerHTML = `
            <span class="flex-1 cursor-pointer">${task.text}</span>
            <button class="ml-4 bg-red-500 text-white px-2 py-1 rounded">Delete</button>
        `;

        // Toggle task completion when clicking the text
        li.querySelector('span').addEventListener('click', () => {
            task.completed = !task.completed;
            saveTasks();
            li.classList.toggle('line-through');
            li.classList.toggle('text-gray-400');
        });

        // Delete task when clicking delete button
        li.querySelector('button').addEventListener('click', () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            li.remove();
        });

        todoList.appendChild(li);
    }

    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
});
