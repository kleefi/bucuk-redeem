import Image from "next/image";
import Button from "./public/Button";

export default function Testimoni({ cta1, linkCta1, imgHero }) {
  return (
    <div className="grid lg:grid-cols-[60%_40%] grid-cols-1 max-w-[1200px] mx-auto mt-[100px] lg:p-0 p-[20px]">
      <div>
        <h2 className="font-montserrat font-bold lg:text-[40px] text-[30px] pb-[20px]">
          Kata pemenang periode <span className="text-[#EB86C0]">2024</span>
        </h2>
        <p className="font-poppins text-[24px] text-[#ABA4AB] pb-[50px]">
          Mereka sudah memenangkan hadiah utama periode lalu, sekarang giliran
          kamu untuk jadi salah satu mereka!
        </p>
        <div className="flex flex-wrap gap-4">
          <Button href={`/${linkCta1}`} variant="primary">
            {cta1.toUpperCase()}
          </Button>
        </div>
        <div className="flex gap-[20px] items-center pt-[90px] lg:flex-row flex-col">
          <Image
            src="/assets/images/john.png"
            alt={imgHero || "Hero Image"}
            width={150}
            height={150}
            className="object-contain max-h-[90%] w-auto"
            priority
          />
          <div>
            <h3 className="font-montserrat font-bold text-[#090408] text-[40px]">
              John Doe
            </h3>
            <p className="font-poppins text-[18px] text-[#ABA4AB]">
              “Aku berhasil dapetin emas Antam 1 gram. Senang bgt!”
            </p>
          </div>
        </div>
      </div>
      <div>
        <Image
          src="/assets/images/people.png"
          alt={imgHero || "Hero Image"}
          width={430}
          height={580}
          className="object-contain max-h-[90%] w-auto"
          priority
        />
      </div>
    </div>
  );
}
