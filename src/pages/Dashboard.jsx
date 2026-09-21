import Sidebar from "../components/Sidebar";
// import Footer from "../components/Footer"; // <-- Descomenta esta línea si tienes un componente Footer aparte

function Dashboard() {
  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      {/* Menú lateral (Sidebar) */}
      <Sidebar />

      {/* Contenido principal */}
      <div className="flex-1 flex flex-col h-full overflow-y-auto">
        
        <header className="bg-white shadow px-8 py-4">
          <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
        </header>

        <main className="flex-1 p-8">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            Bienvenido al Dashboard
          </h2>
          <p className="text-slate-600">
            Aquí podrás ver un resumen general de tu sistema.
          </p>
          
          {/* Aquí puedes agregar más adelante tus tarjetas de resumen, gráficos, etc. */}
        </main>

        {/* Si en "Courses" tienes un footer directamente en el código o como componente, va aquí: */}
        {/* <Footer /> */}
        
        {/* Ejemplo de un footer sencillo por si no tienes el componente:
        <footer className="bg-white border-t border-slate-200 py-4 px-8 text-center text-sm text-slate-500">
          <p>&copy; 2026 Sistema de Gestión Académica. Todos los derechos reservados.</p>
        </footer>
        */}

      </div>
    </div>
  );
}

export default Dashboard;