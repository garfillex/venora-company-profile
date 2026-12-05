import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { UseCases } from "@/components/UseCases";
import { Features } from "@/components/Features";
import { Bento } from "@/components/Bento";
import { Pricing } from "@/components/Pricing";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <UseCases />
        <Features />
        <Bento />
        <Pricing />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
