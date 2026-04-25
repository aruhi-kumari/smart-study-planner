let tasks = [];

// Load tasks when page opens
window.onload = function () {
    let saved = localStorage.getItem("tasks");
    if (saved) {
        tasks = JSON.parse(saved);
        displayTasks();
    }
};

function addTask() {
    let input = document.getElementById("taskInput");
    let date = document.getElementById("taskDate");
    let time = document.getElementById("taskTime");
    let priority = document.getElementById("priority").value;

    let task = input.value;
    let taskDate = date.value;
    let taskTime = time.value;

    if (task === "") {
        alert("Enter a task!");
        return;
    }

    let taskObj = {
        text: task,
        date: taskDate,
        time: taskTime,
        priority: priority
    };

    tasks.push(taskObj);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();

    input.value = "";
    date.value = "";
    time.value = "";
}
    let taskObj = {
    text: task,
    date: taskDate,
    time: taskTime,
    priority: priority
};

    tasks.push(taskObj);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();

    input.value = "";
    date.value = "";
    time.value = "";


function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((t, index) => {
        let li = document.createElement("li");

        li.textContent = `${t.text} | ${t.date} | ${t.time} | ${t.priority}`;

        // 🎨 COLOR LOGIC
        if (t.priority === "Important") {
            li.style.background = "#ffcccc";
        } else {
            li.style.background = "#ccffcc";
        }

        // 🗑 DELETE
        li.addEventListener("click", function () {
            tasks.splice(index, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            displayTasks();
        });

        list.appendChild(li);
    });
}