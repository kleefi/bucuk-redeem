"use client";
import Button from "@/components/common/public/Button";
import Image from "next/image";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import {
  containerVariants,
  itemVariants,
  imageVariants,
} from "../common/public/Animation";

export default function Hero({
  heading,
  subHeading,
  desc,
  cta1,
  cta2,
  linkCta1,
  linkCta2,
  imgHero,
}) {
  return (
    <motion.div
      className="max-w-[1200px] mx-auto grid lg:grid-cols-[60%_40%] grid-cols-1 items-center lg:h-screen h-auto px-5 pb-0 lg:p-0"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="flex flex-col justify-center h-full">
        {subHeading && (
          <motion.h2
            className="text-[30px] font-bold text-[#EB86C0] pb-0 font-montserrat"
            variants={itemVariants}
          >
            {subHeading}
          </motion.h2>
        )}

        <motion.h1
          className="font-montserrat font-bold text-[#090408] lg:text-[60px] text-[30px] lg:leading-[75px] leading-[34px] pb-[18px]"
          dangerouslySetInnerHTML={{ __html: heading }}
          variants={itemVariants}
        />

        {desc && (
          <motion.p
            className="font-poppins text-[#ABA4AB] text-[20px] lg:text-[24px] leading-[32px] lg:leading-[36px] pb-8"
            variants={itemVariants}
          >
            <Typewriter
              words={[desc]}
              loop={1}
              cursor
              cursorStyle="|"
              typeSpeed={30}
              deleteSpeed={20}
              delaySpeed={1000}
            />
          </motion.p>
        )}

        <motion.div className="flex flex-wrap gap-4" variants={itemVariants}>
          {cta1 && (
            <Button href={`/${linkCta1}`} variant="primary">
              {cta1.toUpperCase()}
            </Button>
          )}
          {cta2 && (
            <Button href={`/${linkCta2}`} variant="secondary">
              {cta2.toUpperCase()}
            </Button>
          )}
        </motion.div>
      </div>

      <motion.div
        className="flex lg:items-center items-end justify-center h-full"
        variants={imageVariants}
      >
        <Image
          src={`/assets/images/${imgHero}`}
          alt={imgHero || "Hero Image"}
          width={430}
          height={580}
          className="object-contain max-h-[90%] w-auto"
          priority
        />
      </motion.div>
    </motion.div>
  );
}
