
import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function submitLead(
  email: string,
  publicReportId?: string
) {
  const response = await axios.post(`${API_URL}/leads`, {
    email,
    ...(publicReportId ? { publicReportId } : {}),
  });

  return response.data;
}
