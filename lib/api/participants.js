import { supabase } from "@/lib/supabase/supabaseClient";

export const postParticipant = async ({
  fullname,
  provinsi,
  kota,
  kecamatan,
  kode_unik,
  foto_kode_unik, // Ini adalah File object
  email,
  phone,
  source,
}) => {
  try {
    // 1. Upload gambar terlebih dahulu
    const fileExt = foto_kode_unik.name.split(".").pop();
    const fileName = `${Date.now()}-${Math.random()
      .toString(36)
      .substring(2, 9)}.${fileExt}`;
    const filePath = `kode_unik/${fileName}`;

    // Upload file ke Supabase Storage
    const { error: uploadError } = await supabase.storage
      .from("oke")
      .upload(filePath, foto_kode_unik);

    if (uploadError) {
      console.error("Upload error:", uploadError);
      throw new Error("Gagal mengupload gambar");
    }

    // 2. Dapatkan URL publik gambar
    const {
      data: { publicUrl },
    } = supabase.storage.from("oke").getPublicUrl(filePath);

    // 3. Simpan data ke database termasuk URL gambar
    const { error } = await supabase.from("tb_form").insert([
      {
        fullname,
        provinsi,
        kota,
        kecamatan,
        kode_unik,
        foto_kode_unik: publicUrl, // Simpan URL gambar
        email,
        phone,
        source,
        created_at: new Date().toISOString(),
      },
    ]);

    return { error };
  } catch (err) {
    console.error("Error in postParticipant:", err);
    return { error: err };
  }
};
// Ambil semua peserta
export async function getParticipants() {
  const { data, error } = await supabase
    .from("tb_form")
    .select("*")
    .order("created_at", { ascending: false });

  return { data, error };
}

// Update peserta
export async function updateParticipant(id, updatedData) {
  const { error } = await supabase
    .from("tb_form")
    .update(updatedData)
    .eq("id", id);

  return { error };
}

// Hapus peserta
export async function deleteParticipant(id) {
  // 1. Ambil data peserta dulu untuk mendapatkan URL gambar
  const { data, error: fetchError } = await supabase
    .from("tb_form")
    .select("foto_kode_unik")
    .eq("id", id)
    .single();

  if (fetchError) return { error: fetchError };

  // 2. Ekstrak path file dari public URL
  const publicUrl = data.foto_kode_unik;
  const filePath = publicUrl.split("/storage/v1/object/public/oke/")[1];

  // 3. Hapus file dari storage
  const { error: removeError } = await supabase.storage
    .from("oke")
    .remove([filePath]);

  if (removeError) return { error: removeError };

  // 4. Hapus data dari database
  const { error: deleteError } = await supabase
    .from("tb_form")
    .delete()
    .eq("id", id);

  return { error: deleteError };
}
