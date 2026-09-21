function StudentTable({ students = [], onDelete, onEdit }) {
  return (
    <div className="w-full bg-white rounded-xl shadow-sm overflow-hidden border border-slate-200">
      <table className="w-full text-left border-collapse">
        <thead className="bg-slate-100 border-b border-slate-200">
          <tr>
            <th className="p-4 font-semibold text-slate-700">Nombre</th>
            <th className="p-4 font-semibold text-slate-700">Apellido</th>
            <th className="p-4 font-semibold text-slate-700">Correo</th>
            <th className="p-4 font-semibold text-slate-700">Celular</th>
            <th className="p-4 font-semibold text-slate-700">F. Nacimiento</th>
            <th className="p-4 font-semibold text-slate-700 text-center">Acciones</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {students.length > 0 ? (
            students.map((student) => {
              // Capturamos los datos con respaldo por si cambian de nombre en el JSON
              const currentId = student.student_id || student.id;
              const firstName = student.first_name || student.firstName;
              const lastName = student.last_name || student.lastName;
              const phone = student.phone || student.phone_number || student.phoneNumber || student.celular;

              return (
                <tr key={currentId} className="hover:bg-slate-50">
                  <td className="px-6 py-4">{firstName || 'Sin nombre'}</td>
                  <td className="px-6 py-4">{lastName || 'Sin apellido'}</td>
                  <td className="px-6 py-4">{student.email}</td>
                  <td className="px-6 py-4">{phone || 'Sin celular'}</td>
                  <td className="px-6 py-4">{student.birthDate}</td>
                  <td className="px-6 py-4 text-center space-x-2">
                    {/* Botón de Editar */}
                    <button
                      onClick={() => onEdit(student)}
                      className="bg-amber-500 text-white px-3 py-1 rounded hover:bg-amber-600 transition-colors font-medium text-sm"
                    >
                      Editar
                    </button>
                    {/* Botón de Eliminar */}
                    <button
                      onClick={() => onDelete(currentId)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors font-medium text-sm"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="6" className="p-6 text-center text-slate-500">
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