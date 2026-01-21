let employees = [
  {
    id: 1,
    name: "Alice Johnson",
    department: "Engineering",
    salary: 75000,
    hireDate: "2023-05-10",
    projects: ["P001", "P002"]
  },
  {
    id: 2,
    name: "Bob Lee",
    department: "Marketing",
    salary: 65000,
    hireDate: "2024-01-20",
    projects: ["P003"]
  },
  {
    id: 3,
    name: "Charlie Kim",
    department: "Engineering",
    salary: 80000,
    hireDate: "2022-11-01",
    projects: ["P001", "P004"]
  }
];

const container = document.getElementById("employee-list");

employees.forEach(emp => {
  const col = document.createElement("div");
  col.className = "col-md-4";

  col.innerHTML = `
    <div class="card h-100 shadow-sm">
      <div class="card-body">
        <h5 class="card-title">${emp.name}</h5>
        <p class="card-text">
          <strong>Department:</strong> ${emp.department}<br>
          <strong>Hire Date:</strong> ${emp.hireDate}<br>
          <strong>Salary:</strong> $${emp.salary.toLocaleString()}
        </p>
        <ul class="list-group list-group-flush">
          ${emp.projects.map(p => `<li class="list-group-item">${p}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;

  container.appendChild(col);
});
