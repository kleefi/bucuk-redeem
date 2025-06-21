export default function ContactForm() {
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
            name="nama"
          />
        </div>
        <div>
          <p className="font-poppins my-[10px] text-[14px] text-white">
            Kategori Pertanyaan
          </p>
          <select
            className="h-[35px] w-full rounded-sm border bg-white px-[10px]"
            name="kategori"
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
            name="no_hp"
          />
        </div>
      </div>

      <div className="mx-auto grid max-w-[75%] grid-cols-1 gap-0 lg:grid-cols-1 lg:gap-[30px]">
        <div>
          <p className="font-poppins my-[10px] text-[14px] text-white">Pesan</p>
          <textarea
            className="w-full bg-white p-[15px] rounded-sm border"
            rows="4"
            name="pesan"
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
