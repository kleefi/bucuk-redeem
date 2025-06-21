import Card from "@/components/common/public/Card";
import ContactForm from "@/components/common/public/ContactForm";
import Hero from "@/components/public/Hero";
export const metadata = {
  title: "Contact - Campaign Lorem",
  description: "lorem ipsum ",
};
export default function Contact() {
  return (
    <div className=" mx-auto">
      <Hero
        heading="Campaign Berhadiah"
        subHeading="Contact"
        desc="Hubungi kami melalui form atau melalui sosial media resmi kami untuk pertanyaan lebih lanjut"
        imgHero="people.png"
      />
      <Card
        title="Hubungi Kami"
        subTitle="Isi form untuk menanyakan lebih lanjut terkait program maupun produk"
        className="max-w-[1200px] mx-auto rounded-[20px] bg-gradient-to-r from-[#EB86C0] to-[#B772FF]"
        grids={1}
      >
        <ContactForm />
      </Card>
    </div>
  );
}
