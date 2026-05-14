function addTask(){

    let taskInput = document.getElementById("taskInput");
    let taskDate = document.getElementById("taskDate");
    let taskTime = document.getElementById("taskTime");
    let priority = document.getElementById("priority");
    let taskList = document.getElementById("taskList");

    /* Validation */
    if(taskInput.value === ""){

        alert("Please enter a task");

        return;
    }

    /* Create Task Card */
    let li = document.createElement("li");

    /* Important Task */
    if(priority.value === "Important"){
        li.classList.add("important");
    }

    li.innerHTML = `
        <div>

            <strong>${taskInput.value}</strong><br>

            📅 ${taskDate.value}
            ⏰ ${taskTime.value}<br>

            Priority: ${priority.value}

        </div>

        <span class="delete-btn"
        onclick="deleteTask(this)">
            ×
        </span>
    `;

    taskList.appendChild(li);

    /* Clear Inputs */
    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";
}

/* Delete Task */
function deleteTask(button){

    button.parentElement.remove();
}

/* Open Study Hours Popup */
function askStudyHours(){

    let tasks = document.querySelectorAll(
        "#taskList li"
    );

    if(tasks.length === 0){

        alert("Please add tasks first!");

        return;
    }

    document.getElementById(
        "studyPopup"
    ).style.display = "flex";
}

/* Submit Study Hours */
function submitStudyHours(){

    let hours = document.getElementById(
        "studyHoursInput"
    ).value;

    if(hours === ""){

        alert("Please enter study hours");

        return;
    }

    /* Close Study Popup */
    document.getElementById(
        "studyPopup"
    ).style.display = "none";

    /* Generate Schedule */
    generateSchedule(hours);
}

/* Celebration Popup */
function showSuccessPopup(){

    let popup = document.getElementById(
        "successPopup"
    );

    popup.style.display = "flex";

    /* Auto Close After 3 Seconds */
    setTimeout(() => {

        popup.style.display = "none";

    }, 3000);
}

/* Generate Smart Schedule */
function generateSchedule(hours){

    let tasks = document.querySelectorAll(
        "#taskList li"
    );

    let totalWeight = 0;

    let taskData = [];

    /* Calculate Weights */
    tasks.forEach((task) => {

        let text = task.innerText;

        let priority = text.includes(
            "Important"
        )
            ? "Important"
            : "Normal";

        let weight = priority === "Important"
            ? 2
            : 1;

        totalWeight += weight;

        let taskName = task.querySelector(
            "strong"
        ).innerText;

        taskData.push({

            name: taskName,

            priority: priority,

            weight: weight
        });
    });

    /* Output */
    let output = `
        <h3>📚 Your Smart Schedule</h3>
    `;

    taskData.forEach((task) => {

        let studyTime = (

            (task.weight / totalWeight)

            * hours

        ).toFixed(1);

        output += `
            <div style="
                background:#ffffff;
                padding:15px;
                margin-top:12px;
                border-radius:12px;
            ">

                <strong>${task.name}</strong><br>

                Priority: ${task.priority}<br>

                ⏳ Study Time:
                <strong>${studyTime} hrs</strong>

            </div>
        `;
    });

    /* Show Schedule */
    document.getElementById(
        "scheduleOutput"
    ).innerHTML = output;

    /* Show Celebration Popup */
    showSuccessPopup();
}

/* Dark / Light Mode */
function toggleTheme(){

    document.body.classList.toggle(
        "dark-mode"
    );

    let button = document.getElementById(
        "themeToggle"
    );

    if(document.body.classList.contains(
        "dark-mode"
    )){

        button.innerHTML = "☀️";
    }
    else{

        button.innerHTML = "🌙";
    }
}
