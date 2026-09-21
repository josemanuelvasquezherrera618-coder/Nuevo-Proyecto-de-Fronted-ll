import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import StudentTable from "../components/StudentTable";
import StudentForm from "../components/StudentForm";
import { createStudent, getStudents, updateStudent, deleteStudent } from '../Service/estudiantesservice.js';

function Students() {
  const [students, setStudents] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const fetchStudents = async () => {
    try {
      const data = await getStudents();
      
      let listaEstudiantes = [];
      if (Array.isArray(data)) {
        listaEstudiantes = data;
      } else if (data && data._embedded) {
        listaEstudiantes = data._embedded.students || data._embedded.studentList || [];
      } else if (data && data.content) {
        listaEstudiantes = data.content; 
      }

      setStudents(listaEstudiantes);
    } catch (error) {
      console.error("Error al cargar estudiantes:", error);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial data fetch on  mount
    fetchStudents();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de eliminar este estudiante?")) {
      try {
        await deleteStudent(id);
        fetchStudents();
      } catch (error) {
        console.error("Error al eliminar:", error);
      }
    }
  };

  const handleSave = async (studentData) => {
    try {
      if (selectedStudent) {
        // Si hay un estudiante seleccionado, actualizamos usando su ID
        const studentId = selectedStudent.id || selectedStudent.student_id;
        await updateStudent(studentId, studentData);
      } else {
        // Si no hay seleccionado, creamos uno nuevo
        await createStudent(studentData);
      }
      
      fetchStudents();
      setIsModalOpen(false);
      setSelectedStudent(null);
    } catch (error) {
      console.error("Error al guardar estudiante:", error);
    }
  };

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col h-full overflow-y-auto">
        <header className="bg-white shadow px-8 py-4">
          <h1 className="text-2xl font-bold text-slate-800">Estudiantes</h1>
        </header>
        <main className="flex-1 p-8">
          <div className="flex justify-between items-center mb-6">
            <p className="text-slate-600 font-medium">Lista de estudiantes registrados</p>
            <button
              onClick={() => {
                setSelectedStudent(null);
                setIsModalOpen(true);
              }}
              className="bg-blue-900 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors shadow"
            >
              Nuevo Estudiante
            </button>
          </div>
          <StudentTable 
            students={students} 
            onDelete={handleDelete}
            onEdit={(student) => {
              setSelectedStudent(student);
              setIsModalOpen(true);
            }}
          />
          <StudentForm
            isOpen={isModalOpen}
            student={selectedStudent}
            onSave={handleSave}
            onClose={() => {
              setIsModalOpen(false);
              setSelectedStudent(null);
            }}
          />
        </main>
      </div>
    </div>
  );
}

export default Students;