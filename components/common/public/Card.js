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
      className={`bg-gradient-to-r from-[#EB86C0] to-[#B772FF] p-[50px] ${className}`}
    >
      <h2 className="font-montserrat font-bold text-white text-[24px] text-center mb-[20px]">
        {title}
      </h2>
      <p className="font-poppins text-[22px] text-white text-center mb-[50px]">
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
