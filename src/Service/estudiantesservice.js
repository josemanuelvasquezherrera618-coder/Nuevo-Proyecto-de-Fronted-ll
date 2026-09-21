import axios from "axios";

const API_URL = "http://localhost:8888"; 

export async function getStudents() {
  try {
    // Agregamos un timestamp dinámico para forzar al navegador a traer datos nuevos siempre
    const timestamp = new Date().getTime();
    const response = await axios.get(`${API_URL}/students?_t=${timestamp}`);
    
    console.log("Datos recibidos de Java:", response.data); 

    if (Array.isArray(response.data)) {
      return response.data; 
    } else if (response.data && response.data._embedded) {
      return response.data._embedded.students || response.data._embedded.studentList || [];
    } else if (response.data && response.data.content) {
      return response.data.content; 
    }
    
    return [];
  } catch (error) {
    console.error("Error al obtener los estudiantes:", error);
    throw error;
  }
}

export const createStudent = async (studentData) => {
  try {
    const response = await axios.post(`${API_URL}/students`, studentData);
    return response.data;
  } catch (error) {
    console.error("Error al crear el estudiante:", error);
    throw error;
  }
};

export const deleteStudent = async (studentId) => {
  try {
    const response = await axios.delete(`${API_URL}/students/${studentId}`);
    return response.data;
  } catch (error) {
    console.error("Error al eliminar el estudiante:", error);
    throw error;
  }
};

export const updateStudent = async (studentId, student) => {
  try {
    const response = await axios.put(`${API_URL}/students/${studentId}`, student);
    return response.data;
  } catch (error) {
    console.error("Error al actualizar estudiante", error);
    throw error;
  }
};