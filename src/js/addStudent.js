import { addStudentApi } from "../api/addStudentApi.js";
import { getStudents } from "./getStudents.js";

export const addStudent = async (student, form) => {
  try {
    await addStudentApi(student);
    await getStudents();
    form.reset();
  } catch (error) {
    console.warn(error);
  }
};
