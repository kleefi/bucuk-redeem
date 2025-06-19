import Image from "next/image";

export default function Testimoni() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-8 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto">
        <Image
          src="https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?q=80&w=870&auto=format&fit=crop"
          alt="Sample"
          width={350}
          height={350}
          className="object-cover rounded-4xl h-[350px] w-[350px]"
        />
      </div>
      <div className="rounded">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-3xl pb-[20px]">
          Bagaimana cara untuk redeem kode
        </h2>
        <ul>
          <li>
            <div className="flex gap-[10px] pb-[20px] flex-wrap">
              <div className="h-[50px] w-[50px] bg-[purple] rounded-full"></div>
              <div>
                <h3 className="text-gray-700 font-bold text-[20px]">
                  Foto kode unik dalam kemasan
                </h3>
                <p className="text-gray-500">
                  Temukan kode dalam kemasan untuk redeem
                </p>
              </div>
            </div>
          </li>
          <li>
            <div className="flex gap-[10px] pb-[20px] flex-wrap">
              <div className="h-[50px] w-[50px] bg-[blue] rounded-full"></div>
              <div>
                <h3 className="text-gray-700 font-bold text-[20px]">
                  Foto kode unik dalam kemasan
                </h3>
                <p className="text-gray-500">
                  Temukan kode dalam kemasan untuk redeem
                </p>
              </div>
            </div>
          </li>
          <li>
            <div className="flex gap-[10px] pb-[20px] flex-wrap">
              <div className="h-[50px] w-[50px] bg-[yellow] rounded-full"></div>
              <div>
                <h3 className="text-gray-700 font-bold text-[20px]">
                  Cari kode dalam kemasan
                </h3>
                <p className="text-gray-500">
                  Temukan kode dalam kemasan untuk redeem
                </p>
              </div>
            </div>
          </li>
          <li>
            <div className="flex gap-[10px] pb-[20px] flex-wrap">
              <div className="h-[50px] w-[50px] bg-[orange] rounded-full"></div>
              <div>
                <h3 className="text-gray-700 font-bold text-[20px]">
                  Masukkan data ke web
                </h3>
                <p className="text-gray-500">
                  Temukan kode dalam kemasan untuk redeem
                </p>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}
