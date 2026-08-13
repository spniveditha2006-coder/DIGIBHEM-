/* =====================================================
   TASKFLOW - JAVASCRIPT
   ===================================================== */


/* ================= SELECT ELEMENTS ================= */

const taskForm =
    document.getElementById("taskForm");

const taskInput =
    document.getElementById("taskInput");

const priorityInput =
    document.getElementById("priorityInput");

const dateInput =
    document.getElementById("dateInput");

const taskList =
    document.getElementById("taskList");

const emptyState =
    document.getElementById("emptyState");

const searchInput =
    document.getElementById("searchInput");

const filterButtons =
    document.querySelectorAll(".filter-btn");

const taskCount =
    document.getElementById("taskCount");

const progressPercentage =
    document.getElementById("progressPercentage");

const progressFill =
    document.getElementById("progressFill");

const progressText =
    document.getElementById("progressText");

const themeToggle =
    document.getElementById("themeToggle");


/* ================= TASK DATA ================= */

let tasks = [];

let currentFilter = "all";


/* ================= LOAD SAVED TASKS ================= */

const savedTasks =
    localStorage.getItem("taskflowTasks");

if (savedTasks) {

    tasks = JSON.parse(savedTasks);

}


/* ================= LOAD SAVED THEME ================= */

const savedTheme =
    localStorage.getItem("taskflowTheme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    themeToggle.textContent = "☀️";

} else {

    themeToggle.textContent = "🌙";

}


/* ================= SET MINIMUM DATE ================= */

const today =
    new Date().toISOString().split("T")[0];

dateInput.min = today;


/* ================= SAVE TASKS ================= */

function saveTasks() {

    localStorage.setItem(
        "taskflowTasks",
        JSON.stringify(tasks)
    );

}


/* ================= ADD TASK ================= */

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const taskName =
        taskInput.value.trim();

    const priority =
        priorityInput.value;

    const dueDate =
        dateInput.value;


    if (taskName === "") {

        alert("Please enter a task.");

        return;

    }


    const newTask = {

        id: Date.now(),

        title: taskName,

        priority: priority,

        dueDate: dueDate,

        completed: false

    };


    tasks.push(newTask);


    saveTasks();


    taskForm.reset();

    priorityInput.value = "Medium";

    dateInput.min = today;


    renderTasks();

});


/* ================= DISPLAY TASKS ================= */

function renderTasks() {

    taskList.innerHTML = "";


    const searchTerm =
        searchInput.value
            .toLowerCase()
            .trim();


    let filteredTasks =
        tasks.filter(function(task) {

            const matchesSearch =
                task.title
                    .toLowerCase()
                    .includes(searchTerm);


            let matchesFilter = true;


            if (currentFilter === "pending") {

                matchesFilter =
                    !task.completed;

            }


            if (currentFilter === "completed") {

                matchesFilter =
                    task.completed;

            }


            return (
                matchesSearch &&
                matchesFilter
            );

        });


    /* ================= EMPTY RESULT ================= */

    if (filteredTasks.length === 0) {

        emptyState.style.display = "block";

    } else {

        emptyState.style.display = "none";

    }


    /* ================= CREATE TASK CARDS ================= */

    filteredTasks.forEach(function(task) {

        const card =
            document.createElement("div");


        card.className = "task-card";


        if (task.completed) {

            card.classList.add("completed");

        }


        /* Complete Button */

        const completeButton =
            document.createElement("button");

        completeButton.className =
            "complete-btn";

        completeButton.innerHTML =
            task.completed ? "✓" : "";

        completeButton.title =
            "Mark task as complete";


        completeButton.addEventListener(
            "click",
            function() {

                toggleTask(task.id);

            }
        );


        /* Task Details */

        const details =
            document.createElement("div");

        details.className =
            "task-details";


        const title =
            document.createElement("div");

        title.className =
            "task-title";

        title.textContent =
            task.title;


        const meta =
            document.createElement("div");

        meta.className =
            "task-meta";


        /* Priority */

        const priority =
            document.createElement("span");

        priority.className =
            "priority " +
            task.priority.toLowerCase();

        priority.textContent =
            task.priority;


        meta.appendChild(priority);


        /* Due Date */

        if (task.dueDate) {

            const date =
                document.createElement("span");

            date.textContent =
                "📅 " +
                formatDate(task.dueDate);

            meta.appendChild(date);

        }


        details.appendChild(title);

        details.appendChild(meta);


        /* Delete Button */

        const deleteButton =
            document.createElement("button");

        deleteButton.className =
            "delete-btn";

        deleteButton.innerHTML =
            "🗑";

        deleteButton.title =
            "Delete task";


        deleteButton.addEventListener(
            "click",
            function() {

                deleteTask(task.id);

            }
        );


        /* Add everything */

        card.appendChild(
            completeButton
        );

        card.appendChild(
            details
        );

        card.appendChild(
            deleteButton
        );


        taskList.appendChild(card);

    });


    updateProgress();

}


/* ================= COMPLETE TASK ================= */

function toggleTask(id) {

    tasks =
        tasks.map(function(task) {

            if (task.id === id) {

                return {
                    ...task,
                    completed:
                        !task.completed
                };

            }

            return task;

        });


    saveTasks();

    renderTasks();

}


/* ================= DELETE TASK ================= */

function deleteTask(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this task?"
        );


    if (!confirmDelete) {

        return;

    }


    tasks =
        tasks.filter(function(task) {

            return task.id !== id;

        });


    saveTasks();

    renderTasks();

}


/* ================= FORMAT DATE ================= */

function formatDate(dateString) {

    const date =
        new Date(
            dateString + "T00:00:00"
        );


    return date.toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );

}


/* ================= UPDATE PROGRESS ================= */

function updateProgress() {

    const total =
        tasks.length;


    const completed =
        tasks.filter(function(task) {

            return task.completed;

        }).length;


    let percentage = 0;


    if (total > 0) {

        percentage =
            Math.round(
                (completed / total) * 100
            );

    }


    progressPercentage.textContent =
        percentage + "%";


    progressFill.style.width =
        percentage + "%";


    progressText.textContent =
        completed +
        " of " +
        total +
        " tasks completed";


    if (total === 1) {

        taskCount.textContent =
            "1 task";

    } else {

        taskCount.textContent =
            total + " tasks";

    }

}


/* ================= SEARCH ================= */

searchInput.addEventListener(
    "input",
    function() {

        renderTasks();

    }
);


/* ================= FILTER ================= */

filterButtons.forEach(
    function(button) {

        button.addEventListener(
            "click",
            function() {

                filterButtons.forEach(
                    function(btn) {

                        btn.classList.remove(
                            "active"
                        );

                    }
                );


                button.classList.add(
                    "active"
                );


                currentFilter =
                    button.dataset.filter;


                renderTasks();

            }
        );

    }
);


/* =====================================================
   DARK MODE / LIGHT MODE
   ===================================================== */

themeToggle.addEventListener(
    "click",
    function() {

        document.body.classList.toggle(
            "dark-mode"
        );


        const isDark =
            document.body.classList.contains(
                "dark-mode"
            );


        if (isDark) {

            themeToggle.textContent =
                "☀️";

            localStorage.setItem(
                "taskflowTheme",
                "dark"
            );

        } else {

            themeToggle.textContent =
                "🌙";

            localStorage.setItem(
                "taskflowTheme",
                "light"
            );

        }

    }
);


/* ================= INITIAL DISPLAY ================= */

renderTasks();