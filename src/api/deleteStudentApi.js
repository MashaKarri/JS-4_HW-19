export const deleteStudentApi = async (id) => {
  try {
    await fetch(`https://695192af70e1605a108a60fb.mockapi.io/students/${id}`, {
      method: "DELETE",
    });
  } catch (error) {
    console.warn("Помилка видалення студента", error);
  }
};
