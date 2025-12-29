import { getStudents } from "./js/getStudents.js";
import { addStudent } from "./js/addStudent.js";

const getStudentsBtn = document.querySelector("#get-students-btn");
const addStudentForm = document.querySelector("#add-student-form");
const nameInput = document.querySelector("#name");
const ageInput = document.querySelector("#age");
const courseInput = document.querySelector("#course");
const skillsInput = document.querySelector("#skills");
const emailInput = document.querySelector("#email");
const isEnrolled = document.querySelector("#isEnrolled");

getStudentsBtn.addEventListener("click", getStudents);

addStudentForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const student = {
    name: nameInput.value,
    age: Number(ageInput.value),
    course: courseInput.value,
    skills: skillsInput.value.split(",").map((skill) => skill.trim()),
    email: emailInput.value,
    isEnrolled: isEnrolled.checked,
  };

  await addStudent(student, addStudentForm);
});
