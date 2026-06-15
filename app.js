async function loadTasks(){

    const res = await fetch("/tasks");
    const tasks = await res.json();

    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task=>{
        list.innerHTML += `
        <li>
            ${task.title}
            (${task.status})
        </li>
        `;
    });
}

async function addTask(){

    const title =
        document.getElementById("taskTitle").value;

    await fetch("/tasks",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            title,
            status:"Pending"
        })
    });

    loadTasks();
}

loadTasks();