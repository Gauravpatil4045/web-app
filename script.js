document.addEventListener("DOMContentLoaded", loadEquipment);

function addEquipment() {
    let name = document.getElementById("name").value;
    let department = document.getElementById("department").value;

    if (name === "" || department === "") {
        alert("Please fill all fields");
        return;
    }

    let equipment = {
        name: name,
        department: department
    };

    let equipments = JSON.parse(localStorage.getItem("equipments")) || [];
    equipments.push(equipment);

    localStorage.setItem("equipments", JSON.stringify(equipments));

    document.getElementById("name").value = "";
    document.getElementById("department").value = "";

    loadEquipment();
}

function loadEquipment() {
    let equipmentList = document.getElementById("equipmentList");
    equipmentList.innerHTML = "";

    let equipments = JSON.parse(localStorage.getItem("equipments")) || [];

    equipments.forEach((item, index) => {
        let li = document.createElement("li");
        li.innerHTML = item.name + " - " + item.department +
            ` <button onclick="deleteEquipment(${index})">Delete</button>`;
        equipmentList.appendChild(li);
    });
}

function deleteEquipment(index) {
    let equipments = JSON.parse(localStorage.getItem("equipments")) || [];
    equipments.splice(index, 1);
    localStorage.setItem("equipments", JSON.stringify(equipments));
    loadEquipment();
}