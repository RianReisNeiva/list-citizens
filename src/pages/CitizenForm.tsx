import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { citizenSchema } from "../validation/citizenSchema";
import type { CitizenFormData } from "../validation/citizenSchema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCitizen } from "../api/citizensApi";
import { useNavigate } from "react-router-dom";

export function CitizenForm() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CitizenFormData>({
    resolver: zodResolver(citizenSchema),
  });

  const mutation = useMutation({
    mutationFn: createCitizen,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["citizens"] });
      reset();
    },
  });

  const onSubmit = (data: CitizenFormData) => {
    mutation.mutate(data);
  };

  return (
   
   
   <div className="flex items-center justify-center min-h-screen bg-gray-100">

  <form
    onSubmit={handleSubmit(onSubmit)}
    className="max-w-md w-full bg-white shadow-md rounded-xl p-6 space-y-4"
  >
    <div className="text-center flex justify-center items-center text-blue-600 font-black">
      <h1>Novo cidadão</h1>
    </div>

    <div>
      <label className="block font-medium">Nome completo</label>
      <input
        {...register("name")}
        className="w-full border rounded-md px-3 py-2"
      />
      {errors.name && (
        <p className="text-red-500 text-sm">{errors.name.message}</p>
      )}
    </div>

    <div>
      <label className="block font-medium">E-mail</label>
      <input
        {...register("email")}
        className="w-full border rounded-md px-3 py-2"
      />
      {errors.email && (
        <p className="text-red-500 text-sm">{errors.email.message}</p>
      )}
    </div>

    <div>
      <label className="block font-medium">Data de nascimento</label>
      <input
        type="date"
        {...register("birthDate")}
        className="w-full border rounded-md px-3 py-2"
      />
      {errors.birthDate && (
        <p className="text-red-500 text-sm">{errors.birthDate.message}</p>
      )}
    </div>

    <div>
      <label className="block font-medium">Telefone</label>
      <input
        {...register("phone")}
        className="w-full border rounded-md px-3 py-2"
      />
    </div>

    <button
      type="submit"
      className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
    >
      Cadastrar
    </button>
        <div className="flex justify-between mt-4">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="text-blue-600 hover:underline"
          >
            Voltar para Home
          </button>

          <button
            type="button"
            onClick={() => navigate("/list")}
            className="text-blue-600 hover:underline"
          >
            Ver Lista de Cidadãos
          </button>
        </div>
  </form>
</div>

  );
}
