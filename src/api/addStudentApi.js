export const addStudentApi = async (student) => {
  try {
    const response = await fetch(
      "https://695192af70e1605a108a60fb.mockapi.io/students",
      {
        method: "POST",
        body: JSON.stringify(student),
        headers: {
          "Content-Type": "application/json; charset=UTF-8",
        },
      }
    );
    return await response.json();
  } catch (error) {
    console.warn("Помилка додавання студента", error);
  }
};
