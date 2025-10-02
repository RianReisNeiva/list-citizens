import { z } from "zod";

export const citizenSchema = z.object({
  name: z.string().min(3, "O nome deve ter pelo menos 3 caracteres"),
  email: z.email("E-mail inválido"),
  birthDate: z.string().min(3, "Data de nascimento obrigatória").refine(
    (date) => new Date(date) <= new Date(),
    "A data de nascimento não pode ser no futuro"
  ),
  phone: z.string().optional(),
});

export type CitizenFormData = z.infer<typeof citizenSchema>;
