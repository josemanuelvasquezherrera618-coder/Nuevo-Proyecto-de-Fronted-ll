function StudentTable({ students = [], onDelete }) {
  return (
    <div className="w-full bg-white rounded-xl shadow-sm overflow-hidden border border-slate-200">
      <table className="w-full text-left border-collapse">
        <thead className="bg-slate-100 border-b border-slate-200">
          <tr>
            <th className="p-4 font-semibold text-slate-700">Nombre</th>
            <th className="p-4 font-semibold text-slate-700">Apellido</th>
            <th className="p-4 font-semibold text-slate-700">Correo</th>
            <th className="p-4 font-semibold text-slate-700">Celular</th>
            <th className="p-4 font-semibold text-slate-700 text-center">Acciones</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {students.length > 0 ? (
            students.map((student) => (
              <tr key={student.student_id} className="hover:bg-slate-50 transition-colors">
                <td className="p-4 text-slate-800">{student.first_name}</td>
                <td className="p-4 text-slate-800">{student.last_name}</td>
                <td className="p-4 text-slate-800">{student.email}</td>
                <td className="p-4 text-slate-800">{student.phone_number || student.phone}</td>
                <td className="p-4 text-center">
                  <button
                    onClick={() => onDelete(student.student_id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors font-medium text-sm"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="p-6 text-center text-slate-500">
                No hay estudiantes registrados.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;