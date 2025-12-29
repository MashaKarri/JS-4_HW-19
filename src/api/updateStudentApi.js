export const updateStudentApi = async (id, data) => {
  try {
    const response = await fetch(
      `https://695192af70e1605a108a60fb.mockapi.io/students/${id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }
    );
    return await response.json();
  } catch (error) {
    console.warn("Помилка оновлення студента", error);
  }
};
