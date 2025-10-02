import { useQuery } from "@tanstack/react-query";
import { getCitizens } from "../api/citizensApi";
import { useNavigate } from "react-router-dom";

export function CitizenList() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["citizens"],
    queryFn: getCitizens,
  });

  const navigate = useNavigate();

  if (isLoading) return <p>Carregando...</p>;
  if (isError) return <p>Erro ao carregar cidadãos.</p>;

  return (
    <div className="max-w-md mx-auto mt-8">
      <header className="fixed top-0 left-0 w-full bg-white z-50 text-center flex justify-between items-center h-[60px] p-2">
        <button onClick={() => navigate("/")} className="bg-blue-600 text-white h-[30px] w-[80px] shadow-lg rounded-xl hover:bg-blue-700 transition transform hover:-translate-y-1">
          home
        </button>
        
        <h2 className="text-xl font-semibold">Cidadãos cadastrados</h2>

         <button onClick={()=> navigate("/form")} className="bg-blue-600 text-white h-[30px] w-[105px] rounded-xl shadow-lg hover:bg-blue-700 transition transform hover:-translate-y-1">
          novo cidadão
         </button>

      </header>

      <ul className="space-y-2 pb-3 mt-20">
        {data?.map((citizen) => (
          <li
            key={citizen.id}
            className="p-3 bg-gray-100 rounded-md shadow-sm flex flex-col"
          >
            <span className="font-medium">{citizen.name}</span>
            <span className="text-sm text-gray-600">{citizen.email}</span>
            <span className="text-sm text-gray-600">
              Nasc.: {citizen.birthDate}
            </span>
            {citizen.phone && (
              <span className="text-sm text-gray-600">
                Tel.: {citizen.phone}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
