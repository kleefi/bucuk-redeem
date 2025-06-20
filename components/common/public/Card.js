export default function Card({
  title,
  subTitle,
  children,
  className = "",
  titleColor = "text-white",
  grid4 = "4",
}) {
  return (
    <div className={`lg:p-[50px] p-[30px] ${className}`}>
      <h2
        className={`font-montserrat font-bold ${titleColor} text-[24px] text-center mb-[20px]`}
      >
        {title}
      </h2>
      <p className="font-poppins lg:text-[22px] text-[18px] text-white text-center mb-[50px]">
        {subTitle}
      </p>
      <div
        className={`grid lg:grid-cols-${grid4} grid-cols-1 gap-[20px] max-w-[1200px] mx-auto`}
      >
        {children}
      </div>
    </div>
  );
}
