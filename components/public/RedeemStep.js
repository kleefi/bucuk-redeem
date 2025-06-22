"use client";
import { motion } from "framer-motion";
import { scrollUpVariants } from "@/components/common/public/Animation";
import Image from "next/image";

export default function RedeemStep({ imgHero }) {
  return (
    <motion.div
      className="grid grid-cols-1 lg:grid-cols-2 items-center max-w-[1200px] mx-auto"
      variants={scrollUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="flex items-center justify-center h-full">
        <Image
          src={`/assets/images/${imgHero}`}
          alt={imgHero || "Hero Image"}
          width={430}
          height={580}
          className="object-contain max-h-[90%] w-auto"
          priority
        />
      </div>
      <div className="lg:p-0 p-5">
        <h2 className="font-montserrat lg:text-[40px] text-[24px] leading-[35px]  font-bold mb-[30px]">
          <span className="text-[#EB86C0]">Cara</span> untuk redeem kode
        </h2>
        <div className="flex gap-[20px] items-center mb-[20px]">
          <div className="rounded-full aspect-square lg:w-[75px] lg:h-[75px] w-[50px] h-[50px] bg-[#DAADFC]"></div>
          <div>
            <h3 className="font-montserrat text-[24px] lg:text-[30px] font-bold text-[#090408]">
              Beli produk
            </h3>
            <p className="font-poppins text-[14px] lg:text-[18px] text-[#ABA4AB]">
              Beli produk di online maupun offline store
            </p>
          </div>
        </div>
        <div className="flex gap-[20px] items-center mb-[20px]">
          <div className="rounded-full aspect-square lg:w-[75px] lg:h-[75px] w-[50px] h-[50px] bg-[#F5B5D3]"></div>
          <div>
            <h3 className="font-montserrat text-[24px] lg:text-[30px] font-bold text-[#090408]">
              Lihat dan foto kode
            </h3>
            <p className="font-poppins text-[14px] lg:text-[18px] text-[#ABA4AB]">
              Lihat kode pada kemasan produk
            </p>
          </div>
        </div>
        <div className="flex gap-[20px] items-center mb-[20px]">
          <div className="rounded-full aspect-square lg:w-[75px] lg:h-[75px] w-[50px] h-[50px] bg-[#DAADFC]"></div>
          <div>
            <h3 className="font-montserrat text-[24px] lg:text-[30px] font-bold text-[#090408]">
              Isi data dan kirim
            </h3>
            <p className="font-poppins text-[14px] lg:text-[18px] text-[#ABA4AB]">
              Isi data yang diperlukan beserta bukti foto kode kemasan
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
