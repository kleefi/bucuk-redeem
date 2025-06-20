export default function Card({
  title,
  subTitle,
  children,
  className = "",
  lgGrid = "",
  grid = "",
}) {
  return (
    <div
      className={`bg-gradient-to-r from-[#EB86C0] to-[#B772FF] lg:p-[50px] p-[30px] ${className}`}
    >
      <h2 className="font-montserrat font-bold text-white text-[24px] text-center mb-[20px]">
        {title}
      </h2>
      <p className="font-poppins lg:text-[22px] text-[18px] text-white text-center mb-[50px]">
        {subTitle}
      </p>
      <div
        className={`grid lg:grid-cols-4 grid-cols-1 gap-[20px] max-w-[1200px] mx-auto`}
      >
        {children}
      </div>
    </div>
  );
}
