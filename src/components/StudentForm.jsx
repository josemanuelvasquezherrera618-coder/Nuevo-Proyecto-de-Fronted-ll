import { useState, useEffect } from "react";

function StudentForm({ isOpen, onClose, onSave, student }) {
  // Estado inicial del formulario
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    birthDate: ""
  });

  // Efecto para llenar el formulario si estamos en modo "Editar"
  useEffect(() => {
    if (student) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- initial data fetch on  mount
      setFormData({
        firstName: student.firstName || student.first_name || "",
        lastName: student.lastName || student.last_name || "",
        email: student.email || "",
        phone: student.phone || student.phone_number || "",
        birthDate: student.birthDate || student.birth_date || ""
      });
    } else {
      // Si es un estudiante nuevo, limpiamos los campos
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        birthDate: ""
      });
    }
  }, [student, isOpen]);

  // Si el modal está cerrado, no renderizamos nada
  if (!isOpen) return null;

  // Manejar los cambios en los inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Enviar los datos al guardar
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Si estamos editando, le pasamos el ID para que la BD sepa a quién actualizar
    if (student) {
      const studentId = student.student_id || student.id;
      onSave({ ...formData, student_id: studentId });
    } else {
      onSave(formData);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md overflow-hidden">
        
        {/* Cabecera del Modal */}
        <div className="bg-slate-100 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-800">
            {student ? "Editar Estudiante" : "Nuevo Estudiante"}
          </h2>
          <button onClick={onClose} className="text-slate-500 hover:text-red-500 text-xl font-bold">
            &times;
          </button>
        </div>

        {/* Cuerpo del Formulario */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-slate-700 text-sm font-semibold mb-1">Nombre</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Ej: Juan"
            />
          </div>

          <div>
            <label className="block text-slate-700 text-sm font-semibold mb-1">Apellido</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Ej: Pérez"
            />
          </div>

          <div>
            <label className="block text-slate-700 text-sm font-semibold mb-1">Correo Electrónico</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="juan@ejemplo.com"
            />
          </div>

          <div>
            <label className="block text-slate-700 text-sm font-semibold mb-1">Celular</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="3001234567"
            />
          </div>

          <div>
            <label className="block text-slate-700 text-sm font-semibold mb-1">Fecha de Nacimiento</label>
            <input
              type="date"
              name="birthDate"
              value={formData.birthDate}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Botones de Acción */}
          <div className="flex justify-end space-x-3 pt-4 mt-6 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors font-medium"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-white bg-blue-900 rounded-lg hover:bg-blue-800 transition-colors shadow-sm font-medium"
            >
              {student ? "Actualizar" : "Guardar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentForm;