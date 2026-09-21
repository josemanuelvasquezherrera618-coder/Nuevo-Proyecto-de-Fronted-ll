
function LayoutPrueba({ children, titulo }) {
  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      {/* Tu Sidebar / Menú Lateral ya deberías tenerlo aquí o en el AppRoutes */}
      
      {/* Contenido Principal */}
      <div className="flex-1 flex flex-col h-full overflow-y-auto">
        <header className="bg-white shadow px-8 py-4">
          <h1 className="text-2xl font-bold text-slate-800">{titulo}</h1>
        </header>

        <main className="flex-1 p-8">
          {/* ESTO ES LO QUE HACE QUE APAREZCA LA TABLA Y EL BOTÓN */}
          {children} 
        </main>
      </div>
    </div>
  );
}

export default LayoutPrueba;