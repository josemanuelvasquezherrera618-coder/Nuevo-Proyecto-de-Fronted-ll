import { useState } from "react";
import { createCourse } from "../Service/courseService";


function CourseForm({ isOpen = true, course, onSave, onClose }) {
  const [formData, setFormData] = useState({
    course_id: course?.course_id || '',
    title: course?.title || '',
    description: course?.description || '',
    credits: course?.credits || '',
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const payload = { ...formData };
      if (!payload.course_id) delete payload.course_id;

      await createCourse(payload);
      if (onSave) onSave(payload);
      if (onClose) onClose();
    } catch (error) {
      console.error("Error al crear curso:", error);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-200 rounded-xl w-full max-w-lg p-6 shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-slate-800">
          {course ? 'Editar Curso' : 'Crear Curso'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4 flex flex-col">
          <input
            type="text"
            name="title"
            placeholder="Título del Curso"
            value={formData.title}
            onChange={handleChange}
            className="w-full bg-white border border-slate-400 rounded-lg py-2.5 px-4 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <textarea
            name="description"
            placeholder="Descripción"
            value={formData.description}
            onChange={handleChange}
            className="w-full bg-white border border-slate-400 rounded-lg py-2.5 px-4 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none h-24"
          />

          <input
            type="number"
            name="credits"
            placeholder="Créditos"
            value={formData.credits}
            onChange={handleChange}
            className="w-full bg-white border border-slate-400 rounded-lg py-2.5 px-4 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          
          <div className="flex justify-between w-full pt-2">
            <button
              type="submit"
              className="bg-blue-600 text-white font-medium py-2.5 px-5 rounded-lg hover:bg-blue-700 transition-colors"
            >
              {course ? 'Guardar Cambios' : 'Crear Curso'}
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

export default CourseForm;