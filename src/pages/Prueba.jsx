import StudentForm from "../components/StudentForm";

function Prueba() {
  return (
    <StudentForm 
      isOpen={true} 
      onSave={(data) => console.log("Guardado:", data)} 
      onClose={() => console.log("Cerrado")} 
    />
  );
}

export default Prueba;