function EnrollmentTable({ enrollments = [], onDelete }) {
  return (
    <div className="w-full bg-white rounded-xl shadow-sm overflow-hidden border border-slate-200">
      <table className="w-full text-left border-collapse">
        <thead className="bg-slate-100 border-b border-slate-200">
          <tr>
            <th className="p-4 font-semibold text-slate-700">Estudiante</th>
            <th className="p-4 font-semibold text-slate-700">Curso Inscrito</th>
            <th className="p-4 font-semibold text-slate-700">Fecha de Inscripción</th>
            <th className="p-4 font-semibold text-slate-700 text-center">Acciones</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {enrollments.length > 0 ? (
            enrollments.map((enrollment) => (
              <tr key={enrollment.enrollment_id} className="hover:bg-slate-50 transition-colors">
                <td className="p-4 text-slate-800">
                  {enrollment.students ? `${enrollment.students.first_name} ${enrollment.students.last_name}` : 'Estudiante no encontrado'}
                </td>
                <td className="p-4 text-slate-800 font-medium">
                  {enrollment.courses ? enrollment.courses.title : 'Curso no encontrado'}
                </td>
                <td className="p-4 text-slate-600">
                  {enrollment.created_at ? new Date(enrollment.created_at).toLocaleDateString() : 'N/A'}
                </td>
                <td className="p-4 text-center">
                  <button
                    onClick={() => onDelete(enrollment.enrollment_id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors font-medium text-sm"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="p-6 text-center text-slate-500">
                No hay inscripciones registradas.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default EnrollmentTable;