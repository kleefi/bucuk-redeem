import Divider from "@/components/common/Divider";
import Hero from "@/components/public/Hero";
import Testimoni from "@/components/public/Testimoni";

export const metadata = {
  title: "Home - Campaign Lorem",
  description: "lorem ipsum ",
};
export default function Homepage() {
  return (
    <div className="max-w-[1200px] mx-auto">
      <Hero />
      <Divider />
      <Testimoni />
    </div>
  );
}
