let employees = JSON.parse(localStorage.getItem("employees"));

if (!employees) {
    employees = [
        { name: "Nguyễn Văn A", position: "Developer" },
        { name: "Trần Thị B", position: "Designer" },
        { name: "Phạm Văn C", position: "Project Manager" },
        { name: "Lê Thị D", position: "QA Engineer" },
        { name: "Vũ Văn E", position: "DevOps" },
        { name: "Hoàng Thị F", position: "HR Manager" }
    ];

    localStorage.setItem("employees", JSON.stringify(employees));
}

let currentPage = 1;
let perPage = 3;

function saveData() {
    localStorage.setItem("employees", JSON.stringify(employees));
}

function addEmployee() {

    let name = document.getElementById("name").value;
    let position = document.getElementById("position").value;

    if (name === "" || position === "") {
        alert("Vui lòng nhập đầy đủ");
        return;
    }

    let newEmployee = {
        name: name,
        position: position
    };

    employees.push(newEmployee);

    saveData();

    document.getElementById("name").value = "";
    document.getElementById("position").value = "";

    renderTable();
}

function renderTable() {

    let tbody = document.getElementById("tableBody");
    tbody.innerHTML = "";

    let start = (currentPage - 1) * perPage;
    let end = start + perPage;

    let list = employees.slice(start, end);

    for (let i = 0; i < list.length; i++) {

        let tr = document.createElement("tr");

        let td1 = document.createElement("td");
        td1.innerText = start + i + 1;

        let td2 = document.createElement("td");
        td2.innerText = list[i].name;

        let td3 = document.createElement("td");
        td3.innerText = list[i].position;

        tr.appendChild(td1);
        tr.appendChild(td2);
        tr.appendChild(td3);

        tbody.appendChild(tr);
    }

    renderPagination();
}

function renderPagination() {

    let totalPage = Math.ceil(employees.length / perPage);

    let pagination = document.getElementById("pagination");
    pagination.innerHTML = "";

    let prev = document.createElement("button");
    prev.innerText = "Previous";
    prev.onclick = function () {
        changePage(currentPage - 1);
    };

    pagination.appendChild(prev);

    for (let i = 1; i <= totalPage; i++) {

        let btn = document.createElement("button");
        btn.innerText = i;

        btn.onclick = function () {
            changePage(i);
        };

        pagination.appendChild(btn);
    }

    let next = document.createElement("button");
    next.innerText = "Next";
    next.onclick = function () {
        changePage(currentPage + 1);
    };

    pagination.appendChild(next);
}

function changePage(page) {

    let totalPage = Math.ceil(employees.length / perPage);

    if (page < 1 || page > totalPage) {
        return;
    }

    currentPage = page;

    renderTable();
}

renderTable();