"use client";
import { postParticipant } from "@/lib/api/participants";
import toast from "react-hot-toast";
import {
  fetchProvinsi,
  fetchKabupaten,
  fetchKecamatan,
} from "@/lib/api/wilayah";
import React, { useEffect, useState } from "react";

export default function RedeemForm() {
  const [isLoadingProvinsi, setIsLoadingProvinsi] = useState(false);
  const [isLoadingKabupaten, setIsLoadingKabupaten] = useState(false);
  const [isLoadingKecamatan, setIsLoadingKecamatan] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [provinsiList, setProvinsiList] = useState([]);
  const [kabupatenList, setKabupatenList] = useState([]);
  const [kecamatanList, setKecamatanList] = useState([]);

  const [selectedProvinsi, setSelectedProvinsi] = useState("");
  const [selectedKabupaten, setSelectedKabupaten] = useState("");

  const [imagePreview, setImagePreview] = useState(null);
  // useEffect untuk provinsi
  useEffect(() => {
    setIsLoadingProvinsi(true);
    fetchProvinsi()
      .then(setProvinsiList)
      .catch((error) => console.error("Error loading provinsi:", error))
      .finally(() => setIsLoadingProvinsi(false));
  }, []);

  // useEffect untuk kabupaten
  useEffect(() => {
    if (selectedProvinsi) {
      setIsLoadingKabupaten(true);
      setKabupatenList([]); // Reset kabupaten list
      setSelectedKabupaten(""); // Reset selected kabupaten
      setKecamatanList([]); // Reset kecamatan list

      fetchKabupaten(selectedProvinsi)
        .then(setKabupatenList)
        .catch((error) => console.error("Error loading kabupaten:", error))
        .finally(() => setIsLoadingKabupaten(false));
    }
  }, [selectedProvinsi]);

  // useEffect untuk kecamatan
  useEffect(() => {
    if (selectedKabupaten) {
      setIsLoadingKecamatan(true);
      setKecamatanList([]); // Reset kecamatan list

      fetchKecamatan(selectedProvinsi, selectedKabupaten)
        .then(setKecamatanList)
        .catch((error) => console.error("Error loading kecamatan:", error))
        .finally(() => setIsLoadingKecamatan(false));
    }
  }, [selectedKabupaten]);
  useEffect(() => {
    fetchProvinsi().then(setProvinsiList);
  }, []);

  useEffect(() => {
    if (selectedProvinsi) {
      fetchKabupaten(selectedProvinsi).then(setKabupatenList);
      setKecamatanList([]); // reset kecamatan
    }
  }, [selectedProvinsi]);

  useEffect(() => {
    if (selectedProvinsi && selectedKabupaten) {
      fetchKecamatan(selectedProvinsi, selectedKabupaten).then(
        setKecamatanList
      );
    }
  }, [selectedKabupaten]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    if (formData.get("website") !== "") {
      toast.error("Terdeteksi spam.");
      return;
    }

    // Dapatkan nilai dari form
    const fullname = formData.get("fullname")?.trim();
    const provinsiId = selectedProvinsi;
    const kabupatenId = selectedKabupaten;
    const kecamatanId = formData.get("kecamatan")?.trim();
    const email = formData.get("email")?.trim();
    const phone = formData.get("phone")?.replace(/\D/g, "");
    const source = formData.get("source")?.trim();
    const kode_unik = formData.get("kode_unik")?.trim();
    const setuju = formData.get("setuju_syarat");
    const foto_kode_unik = formData.get("foto_kode_unik");

    // Cari nama wilayah berdasarkan ID
    const provinsiName =
      provinsiList.find((p) => p.id == selectedProvinsi)?.name ||
      selectedProvinsi;
    const kabupatenName =
      kabupatenList.find((k) => k.id == selectedKabupaten)?.name ||
      selectedKabupaten;
    const kecamatanName =
      kecamatanList.find((k) => k.id == kecamatanId)?.name || kecamatanId;

    // Validasi
    if (
      !fullname ||
      !provinsiId ||
      !kabupatenId ||
      !kecamatanId ||
      !email ||
      !phone ||
      !kode_unik ||
      !foto_kode_unik ||
      !setuju
    ) {
      toast.error("Semua field wajib diisi dan harus menyetujui syarat.");
      return;
    }

    // Validasi email dan phone
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Format email tidak valid.");
      return;
    }

    if (!/^[0-9]{10,15}$/.test(phone)) {
      toast.error("No HP harus 10-15 digit angka.");
      return;
    }
    // Cek jika data masih loading
    if (isLoadingProvinsi || isLoadingKabupaten || isLoadingKecamatan) {
      toast.error(
        "Data wilayah sedang dimuat, silakan coba lagi dalam beberapa saat"
      );
      return;
    }

    // Validasi gambar
    if (!foto_kode_unik) {
      toast.error("Harap upload foto kode unik");
      return;
    }

    // Validasi tipe file (hanya image)
    const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
    if (!allowedTypes.includes(foto_kode_unik.type)) {
      toast.error(
        "Format file tidak valid. Hanya menerima JPEG, JPG, atau PNG"
      );
      return;
    }

    // Validasi ukuran file (max 2MB)
    const maxSize = 2 * 1024 * 1024; // 2MB
    if (foto_kode_unik.size > maxSize) {
      toast.error("Ukuran file terlalu besar. Maksimal 2MB");
      return;
    }
    setIsSubmitting(true);

    try {
      const { error } = await postParticipant({
        fullname,
        provinsi: provinsiName,
        kota: kabupatenName,
        kecamatan: kecamatanName,
        kode_unik,
        foto_kode_unik,
        email,
        phone,
        source,
      });

      if (error) {
        console.error(error);
        toast.error("Gagal menyimpan data. Silakan coba lagi.");
      } else {
        toast.success("Kode berhasil dikirim!");
        e.target.reset();
        setSelectedProvinsi("");
        setSelectedKabupaten("");
        setKecamatanList([]);
        setImagePreview(null);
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
            Provinsi
          </p>
          <select
            className="h-[35px] w-full rounded-sm border bg-white px-[10px]"
            name="provinsi"
            value={selectedProvinsi}
            onChange={(e) => setSelectedProvinsi(e.target.value)}
            disabled={isLoadingProvinsi}
          >
            <option value="">
              {isLoadingProvinsi ? "Memuat provinsi..." : "Pilih Provinsi"}
            </option>
            {provinsiList.map((prov) => (
              <option key={prov.id} value={prov.id}>
                {prov.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mx-auto grid max-w-[75%] grid-cols-1 gap-0 lg:grid-cols-2 lg:gap-[30px]">
        <div>
          <p className="font-poppins my-[10px] text-[14px] text-white">
            Kabupaten/Kota
          </p>
          <select
            className="h-[35px] w-full rounded-sm border bg-white px-[10px]"
            name="kota"
            value={selectedKabupaten}
            onChange={(e) => setSelectedKabupaten(e.target.value)}
            disabled={!selectedProvinsi || isLoadingKabupaten}
          >
            <option value="">
              {!selectedProvinsi
                ? "Pilih provinsi terlebih dahulu"
                : isLoadingKabupaten
                ? "Memuat kabupaten..."
                : "Pilih Kabupaten/Kota"}
            </option>
            {kabupatenList.map((kab) => (
              <option key={kab.id} value={kab.id}>
                {kab.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <p className="font-poppins my-[10px] text-[14px] text-white">
            Kecamatan
          </p>
          <select
            className="h-[35px] w-full rounded-sm border bg-white px-[10px]"
            name="kecamatan"
            disabled={!selectedKabupaten || isLoadingKecamatan}
          >
            <option value="">
              {!selectedKabupaten
                ? "Pilih kabupaten terlebih dahulu"
                : isLoadingKecamatan
                ? "Memuat kecamatan..."
                : "Pilih Kecamatan"}
            </option>
            {kecamatanList.map((kec) => (
              <option key={kec.id} value={kec.id}>
                {kec.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mx-auto grid max-w-[75%] grid-cols-1 gap-0 lg:grid-cols-2 lg:gap-[30px]">
        <div>
          <p className="font-poppins my-[10px] text-[14px] text-white">No HP</p>
          <input
            className="h-[35px] w-full rounded-sm border bg-white p-[15px]"
            type="tel"
            name="phone"
          />
        </div>
        <div>
          <p className="font-poppins my-[10px] text-[14px] text-white">Email</p>
          <input
            className="h-[35px] w-full rounded-sm border bg-white p-[15px]"
            type="email"
            name="email"
          />
        </div>
      </div>

      <div className="mx-auto grid max-w-[75%] grid-cols-1 gap-0 lg:grid-cols-2 lg:gap-[30px]">
        <div>
          <p className="font-poppins my-[10px] text-[14px] text-white">
            Kode Unik
          </p>
          <input
            className="h-[35px] w-full rounded-sm border bg-white p-[15px]"
            type="text"
            name="kode_unik"
          />
        </div>
        <div>
          <p className="font-poppins my-[10px] text-[14px] text-white">
            Source
          </p>
          <select
            className="h-[35px] w-full rounded-sm border bg-white px-[10px]"
            name="source"
          >
            <option value="">Pilih Source</option>
            <option value="Instagram">Instagram</option>
            <option value="Facebook">Facebook</option>
            <option value="Youtube">Youtube</option>
            <option value="Lainnya">Lainnya</option>
          </select>
        </div>
      </div>

      <div className="mx-auto grid max-w-[75%] grid-cols-1 gap-0 lg:grid-cols-2 lg:gap-[30px]">
        <div className="items-normal flex w-full flex-col justify-center">
          <p className="my-[10px] text-[14px] text-white">Foto Kode Unik</p>
          <label className="flex h-48 w-full cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 bg-gray-50 transition duration-300 hover:bg-gray-100">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <svg
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M7 16V4m0 0l-4 4m4-4l4 4m5 4v8m0 0l4-4m-4 4l-4-4"
                ></path>
              </svg>
              <p className="mb-2 text-center text-sm text-gray-500">
                <span className="font-semibold">Klik untuk upload</span> atau
                tarik file ke sini
              </p>
              <p className="text-xs text-gray-500">PNG, JPG, JPEG (max. 2MB)</p>
            </div>
            <input
              id="foto_kode_unik"
              type="file"
              name="foto_kode_unik"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
          </label>
        </div>
        <div className="flex w-full flex-col items-center justify-center">
          {imagePreview && (
            <div id="preview-container" className="mt-4 w-full">
              <img
                id="image-preview"
                src={imagePreview}
                alt="Preview"
                className="max-h-64 w-full rounded-lg border object-contain"
              />
            </div>
          )}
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
