var input = document.getElementById("task-input");
var btn = document.getElementById("btn-add");
var list = document.getElementById("task-list");

var tasks = [];

function loadData(){

    var data = localStorage.getItem("tasks");

    if(data){
        tasks = JSON.parse(data);
    }

    showTasks();
}

function saveData(){

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

function showTasks(){

    list.innerHTML = "";

    for(var i=0;i<tasks.length;i++){

        var li = document.createElement("li");

        li.innerHTML =
        tasks[i] +
        " <button onclick='deleteTask("+i+")'>X</button>";

        list.appendChild(li);

    }

}

btn.onclick = function(){

    var value = input.value;

    if(value == ""){
        alert("Bạn chưa nhập công việc");
        return;
    }

    tasks.push(value);

    saveData();

    showTasks();

    input.value = "";

}

function deleteTask(index){

    tasks.splice(index,1);

    saveData();

    showTasks();

}

loadData();