import { useState } from "react";
import Sidebar from "../components/Sidebar";
import EnrollmentTable from "../components/EnrollmentTable";
import EnrollmentForm from "../components/EnrollmentForm";

const initialEnrollments = [
  {
    enrollment_id: 1,
    students: { first_name: "Juan", last_name: "Pérez" },
    courses: { title: "Desarrollo Web con React" },
    created_at: "2026-03-01",
  },
  {
    enrollment_id: 2,
    students: { first_name: "Maria", last_name: "Gómez" },
    courses: { title: "Arquitectura Backend con Java" },
    created_at: "2026-03-02",
  },
];

function Enrollments() {
  const [enrollments, setEnrollments] = useState(initialEnrollments);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Abrir modal
  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleDelete = (enrollmentId) => {
    setEnrollments((prev) => prev.filter((item) => item.enrollment_id !== enrollmentId));
  };

  async function handleSave(enrollmentData) {
    try {
      const newEnrollment = {
        enrollment_id: Date.now(),
        students: { first_name: "Estudiante", last_name: "Nuevo" },
        courses: { title: "Curso Seleccionado" },
        created_at: new Date().toISOString().split('T')[0],
        ...enrollmentData
      };
      setEnrollments((prev) => [...prev, newEnrollment]);
      setIsModalOpen(false);
    } catch (error) {
      console.error("Error al guardar la inscripción:", error);
    }
  }

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      {/* Menú lateral */}
      <Sidebar />

      {/* Contenido principal */}
      <div className="flex-1 flex flex-col h-full overflow-y-auto">
        <header className="bg-white shadow px-8 py-4">
          <h1 className="text-2xl font-bold text-slate-800">Inscripciones</h1>
        </header>

        <main className="flex-1 p-8">
          <div className="flex justify-between items-center mb-6">
            <p className="text-slate-600 font-medium">Lista de inscripciones registradas</p>
            <button
              onClick={handleOpenModal}
              className="bg-blue-900 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors shadow"
            >
              Nueva Inscripción
            </button>
          </div>

          <EnrollmentTable enrollments={enrollments} onDelete={handleDelete} />
          
          <EnrollmentForm
            isOpen={isModalOpen}
            onSave={handleSave}
            onClose={handleCloseModal}
          />
        </main>
      </div>
    </div>
  );
}

export default Enrollments;