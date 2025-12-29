import { getStudentsApi } from "../api/getStudentsApi.js";
import { renderStudents } from "./renderStudents.js";

export const getStudents = async () => {
  try {
    const data = await getStudentsApi();
    renderStudents(data);
  } catch (error) {
    console.warn(error);
  }
};
