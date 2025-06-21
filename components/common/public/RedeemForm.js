export default function RedeemForm() {
  return (
    <form>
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
          >
            <option value="">Pilih Provinsi</option>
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
          >
            <option value="">Pilih Kabupaten/Kota</option>
          </select>
        </div>
        <div>
          <p className="font-poppins my-[10px] text-[14px] text-white">
            Kecamatan
          </p>
          <select
            className="h-[35px] w-full rounded-sm border bg-white px-[10px]"
            name="kecamatan"
          >
            <option value="">Pilih Kecamatan</option>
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
            name="unique_code"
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
            />
          </label>
        </div>
        <div className="flex w-full flex-col items-center justify-center">
          <div id="preview-container" className="mt-4 hidden w-full">
            <img
              id="image-preview"
              src=""
              alt="Preview"
              className="max-h-64 w-full rounded-lg border object-contain"
            />
          </div>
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
          className="w-full cursor-pointer rounded-md bg-transparent px-4 py-2 text-black border border-black"
        >
          Submit
        </button>
        <div
          id="loading-indicator"
          className="mt-4 hidden text-center text-gray-600"
        ></div>
      </div>
    </form>
  );
}
