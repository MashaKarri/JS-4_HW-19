export const getStudentsApi = async () => {
  try {
    const response = await fetch(
      "https://695192af70e1605a108a60fb.mockapi.io/students"
    );
    return await response.json();
  } catch (error) {
    console.warn("Помилка отримання студентів", error);
  }
};
