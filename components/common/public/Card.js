"use client";
import { motion } from "framer-motion";
import { scrollUpVariants } from "./Animation";
export default function Card({
  title,
  subTitle,
  children,
  className = "",
  titleColor = "text-white",
  grids = 4,
}) {
  const gridClasses = {
    1: "lg:grid-cols-1",
    2: "lg:grid-cols-2",
    3: "lg:grid-cols-3",
    4: "lg:grid-cols-4",
    5: "lg:grid-cols-5",
    6: "lg:grid-cols-6",
  };
  return (
    <motion.div
      className={`lg:p-[50px] p-[30px] ${className}`}
      variants={scrollUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <h2
        className={`font-montserrat font-bold ${titleColor} text-[24px] text-center mb-[20px]`}
      >
        {title}
      </h2>
      <p className="font-poppins lg:text-[22px] text-[18px] text-white text-center mb-[50px]">
        {subTitle}
      </p>
      <div
        className={`grid ${
          gridClasses[grids] || "lg:grid-cols-4"
        } grid-cols-1 gap-[20px] max-w-[1200px] mx-auto`}
      >
        {children}
      </div>
    </motion.div>
  );
}
