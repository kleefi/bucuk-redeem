import Card from "@/components/common/public/Card";
import RedeemForm from "@/components/common/public/RedeemForm";
import Hero from "@/components/public/Hero";
export const metadata = {
  title: "Redeem - Campaign Lorem",
  description: "lorem ipsum ",
};
export default function Redeem() {
  return (
    <div className=" mx-auto">
      <Hero
        heading="Campaign Berhadiah"
        subHeading="Redeem Kode"
        desc="Isi data-data yang diperlukan untuk mengikuti program ini. Semoga beruntung!"
        imgHero="people.png"
      />
      <Card
        title="Redeem Kode"
        subTitle="Isi data dengan benar untuk memastikan untuk mengikuti program dengan benar"
        className="max-w-[1200px] mx-auto rounded-[20px] bg-gradient-to-r from-[#EB86C0] to-[#B772FF]"
        grids={1}
      >
        <RedeemForm />
      </Card>
    </div>
  );
}
