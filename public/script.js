async function loadTasks(){

    const response = await fetch("/tasks");
    const tasks = await response.json();

    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {

        const li = document.createElement("li");

        li.innerHTML = `
            ${task.title}
            <button onclick="deleteTask('${task._id}')">
                Delete
            </button>
        `;

        list.appendChild(li);

    });
}

async function addTask(){

    const title =
    document.getElementById("taskInput").value;

    await fetch("/tasks",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({title})
    });

    document.getElementById("taskInput").value="";

    loadTasks();
}

async function deleteTask(id){

    await fetch(`/tasks/${id}`,{
        method:"DELETE"
    });

    loadTasks();
}

loadTasks();