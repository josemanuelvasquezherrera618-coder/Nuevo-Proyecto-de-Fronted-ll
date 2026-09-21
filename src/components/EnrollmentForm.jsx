import { useState, useEffect } from "react";
import { createEnrollment } from "../Service/enrollmentService"; // Servicio para inscripciones
import { getStudents } from "../Service/studentService";         // Para listar estudiantes
import { getCourses } from "../Service/courseService";           // Para listar cursos

function EnrollmentForm({ isOpen = true, enrollment, onSave, onClose }) {
  const [formData, setFormData] = useState({
    enrollment_id: enrollment?.enrollment_id || '',
    student_id: enrollment?.student_id || '',
    course_id: enrollment?.course_id || '',
  });

  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);

  // Cargar estudiantes y cursos desde Supabase al abrir el modal
  useEffect(() => {
    async function fetchData() {
      try {
        const studentsData = await getStudents();
        const coursesData = await getCourses();
        setStudents(studentsData || []);
        setCourses(coursesData || []);
      } catch (error) {
        console.error("Error al cargar datos para inscripción:", error);
      }
    }
    if (isOpen) {
      fetchData();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const payload = { ...formData };
      if (!payload.enrollment_id) delete payload.enrollment_id;

      await createEnrollment(payload);
      if (onSave) onSave(payload);
      if (onClose) onClose();
    } catch (error) {
      console.error("Error al crear inscripción:", error);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-200 rounded-xl w-full max-w-lg p-6 shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-slate-800">
          {enrollment ? 'Editar Inscripción' : 'Nueva Inscripción'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4 flex flex-col">
          {/* Select de Estudiante */}
          <select
            name="student_id"
            value={formData.student_id}
            onChange={handleChange}
            className="w-full bg-white border border-slate-400 rounded-lg py-2.5 px-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="">Selecciona un Estudiante</option>
            {students.map((student) => (
              <option key={student.student_id} value={student.student_id}>
                {student.first_name} {student.last_name}
              </option>
            ))}
          </select>

          {/* Select de Curso */}
          <select
            name="course_id"
            value={formData.course_id}
            onChange={handleChange}
            className="w-full bg-white border border-slate-400 rounded-lg py-2.5 px-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="">Selecciona un Curso</option>
            {courses.map((course) => (
              <option key={course.course_id} value={course.course_id}>
                {course.title}
              </option>
            ))}
          </select>
          
          <div className="flex justify-between w-full pt-2">
            <button
              type="submit"
              className="bg-blue-600 text-white font-medium py-2.5 px-5 rounded-lg hover:bg-blue-700 transition-colors"
            >
              {enrollment ? 'Guardar Cambios' : 'Inscribir'}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="bg-slate-600 text-white font-medium py-2.5 px-5 rounded-lg hover:bg-slate-700 transition-colors"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EnrollmentForm;