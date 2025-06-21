"use client";
import { insertContact } from "@/lib/api/contact";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    if (formData.get("website") !== "") {
      toast.error("Terdeteksi spam.");
      return;
    }

    const fullname = formData.get("fullname")?.trim();
    const category = formData.get("category")?.trim();
    const email = formData.get("email")?.trim();
    const phone = formData.get("phone")?.replace(/\D/g, "");
    const message = formData.get("message")?.trim();
    const setuju = formData.get("setuju_syarat");

    if (!fullname || !category || !email || !phone || !message || !setuju) {
      toast.error("Semua field wajib diisi dan harus menyetujui syarat.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Format email tidak valid.");
      return;
    }

    if (!/^[0-9]{10,15}$/.test(phone)) {
      toast.error("No HP harus 10-15 digit angka.");
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await insertContact({
        fullname,
        category,
        email,
        phone,
        message,
      });
      if (error) {
        console.error(error);
        toast.error("Gagal menyimpan data. Silakan coba lagi.");
      } else {
        toast.success("Pesan berhasil dikirim!");
        e.target.reset();
      }
    } catch (err) {
      console.error(err);
      toast.error("Terjadi kesalahan saat mengirim.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" name="website" className="hidden" />
      <div className="mx-auto grid max-w-[75%] grid-cols-1 gap-0 lg:grid-cols-2 lg:gap-[30px]">
        <div>
          <p className="font-poppins my-[10px] text-[14px] text-white">
            Nama Lengkap
          </p>
          <input
            className="h-[35px] w-full rounded-sm border bg-white p-[15px]"
            type="text"
            name="fullname"
          />
        </div>
        <div>
          <p className="font-poppins my-[10px] text-[14px] text-white">
            Kategori Pertanyaan
          </p>
          <select
            className="h-[35px] w-full rounded-sm border bg-white px-[10px]"
            name="category"
          >
            <option value="">Pilih Kategori</option>
            <option value="umum">Umum</option>
            <option value="teknis">Teknis</option>
            <option value="lainnya">Lainnya</option>
          </select>
        </div>
      </div>

      <div className="mx-auto grid max-w-[75%] grid-cols-1 gap-0 lg:grid-cols-2 lg:gap-[30px]">
        <div>
          <p className="font-poppins my-[10px] text-[14px] text-white">Email</p>
          <input
            className="h-[35px] w-full rounded-sm border bg-white p-[15px]"
            type="email"
            name="email"
          />
        </div>
        <div>
          <p className="font-poppins my-[10px] text-[14px] text-white">No HP</p>
          <input
            className="h-[35px] w-full rounded-sm border bg-white p-[15px]"
            type="tel"
            name="phone"
          />
        </div>
      </div>

      <div className="mx-auto grid max-w-[75%] grid-cols-1 gap-0 lg:grid-cols-1 lg:gap-[30px]">
        <div>
          <p className="font-poppins my-[10px] text-[14px] text-white">Pesan</p>
          <textarea
            className="w-full bg-white p-[15px] rounded-sm border"
            rows="4"
            name="message"
          />
        </div>
      </div>

      <div className="mx-auto my-[20px] grid max-w-[75%] grid-cols-1 gap-[30px]">
        <label className="mx-auto flex items-center gap-2">
          <input
            type="checkbox"
            name="setuju_syarat"
            className="mr-[5px] h-4 w-4 text-blue-600"
          />
          <p className="text-sm text-white">
            Saya telah membaca dan menyetujui syarat dan ketentuan yang berlaku
          </p>
        </label>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full cursor-pointer rounded-md px-4 py-2 border ${
            isSubmitting
              ? "bg-gray-400 text-white cursor-not-allowed"
              : "bg-transparent text-black border-black"
          }`}
        >
          {isSubmitting ? "Mengirim..." : "Submit"}
        </button>
      </div>
    </form>
  );
}
