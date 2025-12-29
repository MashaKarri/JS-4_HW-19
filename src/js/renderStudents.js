import { updateStudent } from "./updateStudent.js";
import { deleteStudent } from "./deleteStudent.js";

export const renderStudents = (students) => {
  const tbody = document.querySelector("#students-table tbody");
  tbody.innerHTML = "";

  students.forEach((student) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.course}</td>
            <td>${student.skills.join(", ")}</td>
            <td>${student.email}</td>
            <td>${student.isEnrolled ? "Так" : "Ні"}</td>
            <td>
                <button class="update-btn">Оновити</button>
                <button class="delete-btn">Видалити</button>
            </td>
        `;
    tbody.appendChild(tr);

    tr.querySelector(".update-btn").addEventListener("click", () =>
      updateStudent(student.id)
    );
    tr.querySelector(".delete-btn").addEventListener("click", () =>
      deleteStudent(student.id)
    );
  });
};
