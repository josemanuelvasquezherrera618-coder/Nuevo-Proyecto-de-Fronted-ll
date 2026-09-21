function CourseTable({ courses = [], onDelete }) {
  return (
    <div className="w-full bg-white rounded-xl shadow-sm overflow-hidden border border-slate-200">
      <table className="w-full text-left border-collapse">
        <thead className="bg-slate-100 border-b border-slate-200">
          <tr>
            <th className="p-4 font-semibold text-slate-700">Título</th>
            <th className="p-4 font-semibold text-slate-700">Descripción</th>
            <th className="p-4 font-semibold text-slate-700">Créditos</th>
            <th className="p-4 font-semibold text-slate-700 text-center">Acciones</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {courses.length > 0 ? (
            courses.map((course) => {
              // Aseguramos capturar el ID correcto (ya sea course_id o id)
              const currentId = course.course_id || course.id;

              return (
                <tr key={currentId} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 text-slate-800 font-medium">{course.title}</td>
                  <td className="p-4 text-slate-600 max-w-xs truncate">{course.description || 'Sin descripción'}</td>
                  <td className="p-4 text-slate-800">{course.credits}</td>
                  <td className="p-4 text-center">
                    <button 
                      onClick={() => onDelete(currentId)} 
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors shadow-sm"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="4" className="p-6 text-center text-slate-500">
                No hay cursos registrados.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default CourseTable;