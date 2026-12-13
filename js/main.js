var taskInput = document.getElementById("taskInput");
var taskBody = document.getElementById("taskBody");
var totalTasksBadge = document.getElementById("totalTasks");
var completedTasksBadge = document.getElementById("completedTasks");

var tasksContainer = [];

if (localStorage.getItem("myTasks") != null) {
    tasksContainer = JSON.parse(localStorage.getItem("myTasks"));
    displayTasks(tasksContainer);
}

function addTask() {
    var taskName = taskInput.value;
    
    var taskRegex = /^[A-Z a-z]{3,20}$/;

    if (taskRegex.test(taskName)) {
        var task = {
            name: taskName,
            status: "pending" 
        };
        tasksContainer.push(task);
        updateLocalStorage();
        displayTasks(tasksContainer);
        clearForm();

        Swal.fire({
            icon: 'success',
            title: 'You Added New Task!',
            showConfirmButton: true,
            confirmButtonColor: '#26a69a'
        });
    } else {
        Swal.fire({
            icon: 'error',
            title: 'Invalid Task!',
            text: 'Task must be 3-20 letters only.'
        });
    }
}

function displayTasks(list) {
    var cartoona = "";
    for (var i = 0; i < list.length; i++) {
        cartoona += `
            <tr>
                <td class="${list[i].status === 'done' ? 'text-decoration-line-through text-muted' : ''}">${list[i].name}</td>
                <td class="text-end">
                    <button class="btn btn-sm btn-outline-success" onclick="markDone(${i})">Done</button>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteTask(${i})">Delete</button>
                </td>
            </tr>`;
    }
    taskBody.innerHTML = cartoona || `<tr><td colspan="2" class="text-center text-muted">No Tasks To Show</td></tr>`;
    updateStats();
}

function deleteTask(index) {
    tasksContainer.splice(index, 1);
    updateLocalStorage();
    displayTasks(tasksContainer);

    Swal.fire({
        icon: 'success',
        title: 'You Deleted This Task',
        confirmButtonColor: '#e91e63'
    });
}

function deleteAll() {
    if(tasksContainer.length > 0) {
        tasksContainer = [];
        updateLocalStorage();
        displayTasks(tasksContainer);
        Swal.fire('You Deleted All Tasks!', '', 'success');
    }
}

function searchTask(term) {
    var matched = [];
    for (var i = 0; i < tasksContainer.length; i++) {
        if (tasksContainer[i].name.toLowerCase().includes(term.toLowerCase())) {
            matched.push(tasksContainer[i]);
        }
    }
    displayTasks(matched);
}

function finishAll() {
    tasksContainer.forEach(t => t.status = "done");
    updateLocalStorage();
    displayTasks(tasksContainer);
    Swal.fire('You Finished All Tasks!', '', 'success');
}

function updateLocalStorage() {
    localStorage.setItem("myTasks", JSON.stringify(tasksContainer));
}

function clearForm() {
    taskInput.value = "";
}

function markDone(index) {
    tasksContainer[index].status = "done";
    updateLocalStorage();
    displayTasks(tasksContainer);
}

function updateStats() {
    totalTasksBadge.innerHTML = tasksContainer.length;
    var completed = tasksContainer.filter(t => t.status === "done").length;
    completedTasksBadge.innerHTML = completed;
}