import { updateStudentApi } from "../api/updateStudentApi.js";
import { getStudents } from "./getStudents.js";

export const updateStudent = async (id) => {
  const name = prompt("Введіть нове ім'я");
  const age = prompt("Введіть новий вік");
  const course = prompt("Введіть новий курс");
  const skills = prompt("Введіть нові навички (через кому)");
  const email = prompt("Введіть новий email");
  const isEnrolled = confirm("Чи записаний студент?");

  const updatedData = {};

  if (name !== null) updatedData.name = name;
  if (age !== null) updatedData.age = Number(age);
  if (course !== null) updatedData.course = course;
  if (skills !== null)
    updatedData.skills = skills.split(",").map((skill) => skill.trim());
  if (email !== null) updatedData.email = email;
  updatedData.isEnrolled = isEnrolled;

  try {
    await updateStudentApi(id, updatedData);
    await getStudents();
  } catch (error) {
    console.warn(error);
  }
};
