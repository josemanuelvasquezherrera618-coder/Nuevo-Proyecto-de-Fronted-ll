import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="w-64 bg-[#1e3a8a] text-white flex flex-col justify-between min-h-screen p-6 shadow-lg">
      {/* Sección Superior: Título y Menú */}
      <div>
        <h2 className="text-xl font-bold mb-8 leading-snug">
          Sistema de Gestión Académica
        </h2>

        <nav className="space-y-2 flex flex-col">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `py-2.5 px-4 rounded-lg transition-colors font-medium ${
                isActive ? "bg-blue-900 text-white" : "hover:bg-blue-800 text-slate-200"
              }`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/courses"
            className={({ isActive }) =>
              `py-2.5 px-4 rounded-lg transition-colors font-medium ${
                isActive ? "bg-blue-900 text-white" : "hover:bg-blue-800 text-slate-200"
              }`
            }
          >
            Cursos
          </NavLink>

          <NavLink
            to="/students"
            className={({ isActive }) =>
              `py-2.5 px-4 rounded-lg transition-colors font-medium ${
                isActive ? "bg-blue-900 text-white" : "hover:bg-blue-800 text-slate-200"
              }`
            }
          >
            Estudiantes
          </NavLink>

          <NavLink
            to="/enrollments"
            className={({ isActive }) =>
              `py-2.5 px-4 rounded-lg transition-colors font-medium ${
                isActive ? "bg-blue-900 text-white" : "hover:bg-blue-800 text-slate-200"
              }`
            }
          >
            Matriculas
          </NavLink>

          <NavLink
            to="/layout-prueba"
            className={({ isActive }) =>
              `py-2.5 px-4 rounded-lg transition-colors font-medium ${
                isActive ? "bg-blue-900 text-white" : "hover:bg-blue-800 text-slate-200"
              }`
            }
          >
            Layout Prueba
          </NavLink>
        </nav>
      </div>

      {/* Sección Inferior: Datos del Admin */}
      <div className="pt-6 border-t border-blue-800 mt-auto">
        <p className="font-bold text-sm text-white">Admin</p>
        <p className="text-xs text-slate-300 truncate mt-0.5">
          josemanuelvasquezherrera618@gmail.com
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;