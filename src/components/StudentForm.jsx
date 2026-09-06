import { useState } from "react";
import { createStudent } from "../Service/studentService";

function StudentForm({ isOpen = true, student, onSave, onClose }) {
  const [formData, setFormData] = useState({
    student_id: student?.student_id || '',
    first_name: student?.first_name || '',
    last_name: student?.last_name || '',
    email: student?.email || '',
    phone: student?.phone || '',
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
      if (!payload.student_id) delete payload.student_id;

      await createStudent(payload);
      if (onSave) onSave(payload);
      if (onClose) onClose();
    } catch (error) {
      console.error("Error al crear estudiante:", error);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-200 rounded-xl w-full max-w-lg p-6 shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-slate-800">
          {student ? 'Editar Estudiante' : 'Crear Estudiante'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4 flex flex-col">
          <input
            type="text"
            name="first_name"
            placeholder="Nombre"
            value={formData.first_name}
            onChange={handleChange}
            className="w-full bg-white border border-slate-400 rounded-lg py-2.5 px-4 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            type="text"
            name="last_name"
            placeholder="Apellido"
            value={formData.last_name}
            onChange={handleChange}
            className="w-full bg-white border border-slate-400 rounded-lg py-2.5 px-4 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Correo"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-white border border-slate-400 rounded-lg py-2.5 px-4 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Celular (+1234567890)"
            value={formData.phone}
            onChange={handleChange}
            className="w-full bg-white border border-slate-400 rounded-lg py-2.5 px-4 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />      
          
          <div className="flex justify-between w-full pt-2">
            <button
              type="submit"
              className="bg-blue-600 text-white font-medium py-2.5 px-5 rounded-lg hover:bg-blue-700 transition-colors"
            >
              {student ? 'Guardar Cambios' : 'Crear Estudiante'}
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

export default StudentForm;