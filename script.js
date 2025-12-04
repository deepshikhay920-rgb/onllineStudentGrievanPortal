// Load previous data
document.addEventListener("DOMContentLoaded", loadGrievances);

function loadGrievances() {
    let data = JSON.parse(localStorage.getItem("grievances") || "[]");
    let list = document.getElementById("grievanceList");
    list.innerHTML = "";

    data.forEach(g => {
        let row = `
        <tr>
            <td>${g.id}</td>
            <td>${g.name}</td>
            <td>${g.category}</td>
            <td>${g.message}</td>
            <td class="status-pending">${g.status}</td>
        </tr>`;
        list.innerHTML += row;
    });
}

document.getElementById("grievanceForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let category = document.getElementById("category").value;
    let message = document.getElementById("message").value;

    let id = "T" + Math.floor(Math.random() * 100000);

    let grievance = {
        id,
        name,
        roll,
        category,
        message,
        status: "Pending"
    };

    let data = JSON.parse(localStorage.getItem("grievances") || "[]");
    data.push(grievance);
    localStorage.setItem("grievances", JSON.stringify(data));

    alert("Grievance Submitted! Ticket ID: " + id);

    this.reset();
    loadGrievances();
});