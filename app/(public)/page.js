import Card from "@/components/common/public/Card";
import Testimoni from "@/components/common/public/Testimoni";
import Hero from "@/components/public/Hero";
import RedeemStep from "@/components/public/RedeemStep";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Home - Campaign Lorem",
  description: "lorem ipsum ",
};
export default function Homepage() {
  return (
    <div className="mx-auto">
      <Hero
        heading="Menangkan <span class='text-[#EB86C0]'>Hadiah Menarik</span> dari Produk Favoritmu!"
        desc="Beli produk kami, temukan kode unik di dalam kemasan, lalu masukkan di
          sini untuk klaim hadiah menarik. Yuk, ikutan sekarang!"
        cta1="Redeem Code"
        linkCta1="redeem"
        cta2="Pelajari Selengkapnya"
        linkCta2="about"
        imgHero="people.png"
      />
      <Card
        title="Beli Produk"
        className="bg-gradient-to-r from-[#EB86C0] to-[#B772FF] "
      >
        <div className="w-full lg:h-[160px] h-auto bg-white rounded-lg">
          <Link href="#">
            <Image
              src="/assets/images/tokopedia.png"
              alt="uang"
              width={430}
              height={580}
              className="object-cover max-h-[90%] w-[90%] lg:w-auto rounded-[20px] mx-auto mt-[20px]"
              priority
            />
          </Link>
        </div>
        <div className="w-full lg:h-[160px] h-auto bg-white rounded-lg">
          <Link href="#">
            <Image
              src="/assets/images/lazada.png"
              alt="uang"
              width={430}
              height={580}
              className="object-cover max-h-[90%] w-[90%] lg:w-auto rounded-[20px] mx-auto mt-[20px]"
              priority
            />
          </Link>
        </div>
        <div className="w-full lg:h-[160px] h-auto bg-white rounded-lg">
          <Link href="#">
            <Image
              src="/assets/images/shopee.png"
              alt="uang"
              width={430}
              height={580}
              className="object-cover max-h-[90%] w-[90%] lg:w-auto rounded-[20px] mx-auto mt-[20px]"
              priority
            />
          </Link>
        </div>
        <div className="w-full lg:h-[160px] h-auto bg-white rounded-lg">
          <Link href="#">
            <Image
              src="/assets/images/tiktok-shop.png"
              alt="uang"
              width={430}
              height={580}
              className="object-cover max-h-[90%] w-[90%] lg:w-auto rounded-[20px] mx-auto mt-[20px]"
              priority
            />
          </Link>
        </div>
      </Card>
      <RedeemStep imgHero="people.png" />
      <Card
        title="Hadiah Menarik Menanti Kamu"
        subTitle="Uang tunai, emas Antam, hadiah produk langsung siap menanti kamu!"
        className="bg-gradient-to-r from-[#EB86C0] to-[#B772FF] "
      >
        <div className="w-auto h-[360px] bg-white rounded-lg lg:px-[20px] px-0">
          <Image
            src="/assets/images/uang.png"
            alt="uang"
            width={430}
            height={580}
            className="object-cover max-h-[90%] w-[90%] lg:w-auto rounded-[20px] mx-auto mt-[20px]"
            priority
          />
          <h3 className="font-poppins text-[24px] font-bold py-[10px] text-black text-center">
            100 juta uang tunai
          </h3>
          <p className="font-poppins text-[14px] text-[#444444] text-center">
            Untuk ratusan pemenang, makin banyak kesempatan menang!
          </p>
        </div>
        <div className="w-auto h-[360px] bg-white rounded-lg lg:px-[20px] px-0">
          <Image
            src="/assets/images/emas.png"
            alt="emas"
            width={430}
            height={580}
            className="object-cover max-h-[90%] w-[90%] lg:w-auto rounded-[20px] mx-auto mt-[20px]"
            priority
          />
          <h3 className="font-poppins text-[24px] font-bold py-[10px] text-black text-center">
            10 gram emas Antam
          </h3>
          <p className="font-poppins text-[14px] text-[#444444] text-center">
            Untuk 10 pemenang beruntung!
          </p>
        </div>
        <div className="w-auto h-[360px] bg-white rounded-lg lg:px-[20px] px-0">
          <Image
            src="/assets/images/uang.png"
            alt="uang"
            width={430}
            height={580}
            className="object-cover max-h-[90%] w-[90%] lg:w-auto rounded-[20px] mx-auto mt-[20px]"
            priority
          />
          <h3 className="font-poppins text-[24px] font-bold py-[10px] text-black text-center">
            Hadiah langsung
          </h3>
          <p className="font-poppins text-[14px] text-[#444444] text-center">
            Yang langsung bisa kamu dapetin secara langsung!
          </p>
        </div>
        <div className="w-auto h-[360px] bg-white rounded-lg lg:px-[20px] px-0">
          <Image
            src="/assets/images/emas.png"
            alt="emas"
            width={430}
            height={580}
            className="object-cover max-h-[90%] w-[90%] lg:w-auto rounded-[20px] mx-auto mt-[20px]"
            priority
          />
          <h3 className="font-poppins text-[24px] font-bold py-[10px] text-black text-center">
            10 gram emas Antam
          </h3>
          <p className="font-poppins text-[14px] text-[#444444] text-center">
            Untuk 10 pemenang beruntung!
          </p>
        </div>
      </Card>
      <Testimoni cta1="Redeem Sekarang" linkCta1="redeem" />
    </div>
  );
}
