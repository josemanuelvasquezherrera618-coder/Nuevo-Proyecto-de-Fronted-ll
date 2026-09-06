import { useState } from "react";
import LayoutPrueba from "../layout/LayoutPrueba";
import StudentTable from "../components/StudentTable";
import StudentForm from "../components/StudentForm";

const initialStudents = [
  {
    student_id: 1,
    first_name: "Juan",
    last_name: "Pérez",
    email: "juan.perez@cesde.net",
    phone_number: "3001234567",
  },
  {
    student_id: 2,
    first_name: "Maria",
    last_name: "Gómez",
    email: "maria.gomez@cesde.net",
    phone_number: "3007654321",
  },
];

function Students() {
  const [students, setStudents] = useState(initialStudents);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Abrir modal
  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  // Cerrar modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  // Eliminar estudiante
  const handleDelete = (studentId) => {
    setStudents((prev) => prev.filter((student) => student.student_id !== studentId));
  };

  // Guardar nuevo estudiante
  async function handleSave(studentData) {
    try {
      const newStudent = {
        student_id: Date.now(),
        first_name: studentData.first_name,
        last_name: studentData.last_name,
        email: studentData.email,
        phone_number: studentData.phone || studentData.phone_number,
      };
      setStudents((prev) => [...prev, newStudent]);
      setIsModalOpen(false);
    } catch (error) {
      console.error("Error al guardar el estudiante:", error);
    }
  }

  return (
    <LayoutPrueba titulo="Estudiantes">
      <div className="flex justify-between items-center mb-4">
        <p className="text-slate-600">Lista de estudiantes registrados</p>
        <button
          onClick={handleOpenModal}
          className="bg-blue-900 text-white px-4 py-2 rounded hover:bg-blue-800 transition-colors"
        >
          Agregar Estudiante
        </button>
      </div>
      <StudentTable students={students} onDelete={handleDelete} />
      <StudentForm
        isOpen={isModalOpen}
        onSave={handleSave}
        onClose={handleCloseModal}
      />
    </LayoutPrueba>
  );
}

export default Students;