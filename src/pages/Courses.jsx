import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import CourseTable from "../components/CourseTable";
import CourseForm from "../components/CourseForm";
import { getCourses, deleteCourse } from "../Service/courseService.js";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchCourses = async () => {
    try {
      const data = await getCourses();
      setCourses(Array.isArray(data) ? data : data.content || []);
    } catch (error) {
      console.error("Error al cargar cursos:", error);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial data fetch on  mount
    fetchCourses();
  }, []);

  // Función para manejar la eliminación
  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de eliminar este curso?")) {
      try {
        await deleteCourse(id);
        fetchCourses(); // Actualiza la tabla al instante
      } catch (error) {
        console.error("Error al eliminar el curso:", error);
      }
    }
  };

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col h-full overflow-y-auto">
        <header className="bg-white shadow px-8 py-4">
          <h1 className="text-2xl font-bold text-slate-800">Cursos</h1>
        </header>

        <main className="flex-1 p-8">
          <div className="flex justify-between items-center mb-6">
            <p className="text-slate-600 font-medium">Lista de cursos registrados</p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-900 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors shadow"
            >
              Agregar Curso
            </button>
          </div>

          {/* Pasamos los cursos y la función onDelete a la tabla */}
          <CourseTable courses={courses} onDelete={handleDelete} />

          <CourseForm
            isOpen={isModalOpen}
            onClose={() => {
              setIsModalOpen(false);
              fetchCourses();
            }}
          />
        </main>
      </div>
    </div>
  );
}

export default Courses;