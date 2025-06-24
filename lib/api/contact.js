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
export async function getContacts() {
  const { data, error } = await supabase
    .from("tb_contact")
    .select("*")
    .order("created_at", { ascending: false });
  return { data, error };
}
export async function updateContact(id, updatedData) {
  const { error } = await supabase
    .from("tb_contact")
    .update(updatedData)
    .eq("id", id);
  return { error };
}

export async function deleteContact(id) {
  const { error } = await supabase.from("tb_contact").delete().eq("id", id);
  return { error };
}
