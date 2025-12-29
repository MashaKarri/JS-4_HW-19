import { deleteStudentApi } from "../api/deleteStudentApi.js";
import { getStudents } from "./getStudents.js";

export const deleteStudent = async (id) => {
  try {
    await deleteStudentApi(id);
    await getStudents();
  } catch (error) {
    console.warn(error);
  }
};
