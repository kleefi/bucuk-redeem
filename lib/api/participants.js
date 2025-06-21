import { supabase } from "@/lib/supabaseClient";

export const postParticipant = async ({
  fullname,
  provinsi,
  kota,
  kecamatan,
  kode_unik,
  foto_kode_unik,
  email,
  phone,
  source,
}) => {
  const { error } = await supabase.from("tb_form").insert([
    {
      fullname,
      provinsi,
      kota,
      kecamatan,
      kode_unik,
      foto_kode_unik,
      email,
      phone,
      source,
    },
  ]);

  return { error };
};

export const getParticipant = async (id) => {};
export const editParticipant = async (id) => {};
export const deleteParticipant = async () => {};
