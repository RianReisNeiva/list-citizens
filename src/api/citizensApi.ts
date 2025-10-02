import { api } from "../services/api";
import type { Citizen } from "../types/citizen";

export const getCitizens = async (): Promise<Citizen[]> => {
  const response = await api.get("/citizens");
  return response.data;
};

export const createCitizen = async (newCitizen: Citizen): Promise<Citizen> => {
  const response = await api.post("/citizens", newCitizen);
  return response.data;
};
