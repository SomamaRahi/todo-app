let tasks = localStorage.getItem('taskList')?JSON.parse(localStorage.getItem('taskList')):[];

let editingId = null;

const taskInputEle = document.getElementById('taskInput');
const btnDisable = document.getElementById('saveBtn');
const saveBtn = document.getElementById('saveBtn');
const taskList = document.getElementById('taskList-ele');
const taskFormEle = document.getElementById('task-form');

// database updation fn
function persist() {
	localStorage.setItem("taskList", JSON.stringify(tasks));
}

// Create Operation
taskFormEle.addEventListener('submit', function(e)
{
	e.preventDefault();
	let task = taskInputEle.value;
	let newTask = {id:tasks.length+1, tName:task};
	tasks.unshift(newTask);
	persist();
	displayTasks();
	taskInputEle.value = "";
})

// Read Operation
function displayTasks() {
	if(tasks.length === 0) {
		taskList.innerHTML=`<li class="px-4 py-6 text-center text-gray-500">Please Add Tasks....</li>`;
		return;
	}

	taskList.innerHTML=tasks.map(task=>` <li class="task-row">
              <span class="task-title">${task.tName}</span>
              <div class="task-actions" role="group" aria-label="Task actions">
                <button type="button" class="icon-btn-edit" aria-label="Edit task">
                  <i class="fa-solid fa-pen-to-square" aria-hidden="true" onClick="updateTask(${task.id})">Y</i>
                </button>
                <button type="button" class="icon-btn-delete" aria-label="Delete task">
                  <i class="fa-solid fa-xmark" aria-hidden="true" onClick="deleteTask(${task.id})">X</i>
                </button>
              </div>
            </li>`).join("");
}

function deleteTask(id) {
	tasks = tasks.filter(task => task.id !== id);

	persist();
	
	displayTasks();
}

function updateTask(id) {
	btnDisable.disabled = false;

	editingId = id;

	let selectedTask = tasks.find(task=> task.id === id);
	taskInputEle.value = selectedTask.tName;
}

saveBtn.addEventListener('click', ()=> {
	let selectedTask = tasks.find(task=> task.id === editingId);
	selectedTask.tName = taskInputEle.value;

	btnDisable.disabled = true;

  persist();
	displayTasks();
	taskInputEle.value = "";	
});


displayTasks();




// function deleteTask(id) {
// 	// tasks = tasks.filter(task => task.id !== id);

// 	const selectedTask = tasks.find(task=> task.id === id);
// 	const index = tasks.indexOf(selectedTask);
// 	tasks.splice(index, 1);

// 	displayTasks();
// }