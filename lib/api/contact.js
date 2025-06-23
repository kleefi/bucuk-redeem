import { supabase } from "@/lib/supabase/supabaseClient";

export async function insertContact({
  fullname,
  category,
  email,
  phone,
  message,
}) {
  const { error } = await supabase
    .from("tb_contact")
    .insert([{ fullname, category, email, phone, message }]);

  return { error };
}
