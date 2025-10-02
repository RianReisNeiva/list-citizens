import { useNavigate } from "react-router-dom";

export function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-extrabold text-blue-700 mb-12 text-center">
        Cadastro de Cidadãos
      </h1>

      <div className="flex flex-col md:flex-row gap-8 w-full max-w-4xl justify-center">
        <button
          onClick={() => navigate("/form")}
          className="bg-blue-600 text-white font-semibold text-lg py-4 px-6 rounded-xl shadow-lg hover:bg-blue-700 transition transform hover:-translate-y-1"
        >
          Cadastrar Novo Cidadão
        </button>

        <button
          onClick={() => navigate("/list")}
          className="bg-green-600 text-white font-semibold text-lg py-4 px-6 rounded-xl shadow-lg hover:bg-green-700 transition transform hover:-translate-y-1"
        >
          Ver Lista de Cidadãos
        </button>
      </div>
    </div>
  );
}
