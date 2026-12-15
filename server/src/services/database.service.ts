
import { supabase } from "../config/supabase";

export async function checkDatabaseConnection() {
  const { error } = await supabase
    .from("reports")
    .select("id")
    .limit(1);

  if (error) {
    throw new Error(`Supabase connection failed: ${error.message}`);
  }

  return {
    connected: true,
    message: "Supabase database connected successfully.",
  };
}
