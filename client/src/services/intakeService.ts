
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 20000,
});

export async function extractWorkloads(description: string) {
  const response = await api.post("/intake", { description });
  return response.data;
}
