import Link from "next/link";
import clsx from "clsx";
export default function Button({
  href = "/",
  children,
  variant = "primary",
  fullWidth = false,
  className = "",
}) {
  const base =
    "font-poppins rounded-[7px] py-[15px] px-[20px] mr-[10px] lg:inline-flex flex lg:my-0 my-[10px]";
  const variants = {
    primary: "bg-gradient-to-r from-[#EB86C0] to-[#B772FF] text-white",
    secondary:
      "bg-transparent border border-black text-black px-6 py-3 rounded-md",
  };
  const finalClass = clsx(base, variants[variant], className);

  return (
    <Link href={href} className={finalClass}>
      {children}
    </Link>
  );
}
