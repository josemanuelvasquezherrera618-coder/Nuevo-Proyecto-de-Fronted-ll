const API_URL = "http://localhost:8888/students";

// Obtener todos los estudiantes
export const getStudents = async () => {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Error al obtener los estudiantes");
        return await response.json();
    } catch (error) {
        console.error("Error fetching students:", error);
        throw error;
    }
};

// Crear un estudiante
export const createStudent = async (studentData) => {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(studentData),
        });
        if (!response.ok) throw new Error("Error al crear el estudiante");
        return await response.json();
    } catch (error) {
        console.error("Error creating student:", error);
        throw error;
    }
};

// Actualizar un estudiante (¡Esta era la que faltaba!)
export const updateStudent = async (studentId, studentData) => {
    try {
        const response = await fetch(`${API_URL}/${studentId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(studentData),
        });
        if (!response.ok) throw new Error("Error al actualizar el estudiante");
        return await response.json();
    } catch (error) {
        console.error("Error updating student:", error);
        throw error;
    }
};

// Eliminar un estudiante
export const deleteStudent = async (studentId) => {
    try {
        const response = await fetch(`${API_URL}/${studentId}`, {
            method: "DELETE",
        });
        // Como el backend retorna noContent (204), no siempre hay JSON que parsear
        if (!response.ok) throw new Error("Error al eliminar el estudiante");
        return true;
    } catch (error) {
        console.error("Error deleting student:", error);
        throw error;
    }
};