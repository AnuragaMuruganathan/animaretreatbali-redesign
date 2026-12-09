import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Hero from "@/components/sections/Hero";
import Rooms from "@/components/sections/Rooms";
import Experiences from "@/components/sections/Experiences";
import Excursions from "@/components/sections/Excursions";
import { Contact, Cuisine, Gallery, Philosophy, Rituals, Team, Villa, Welcome } from "@/components/sections/Static";

export default function Home() {
  return (
    <>
      <a href="#content" className="skip-link">Skip to content</a>
      <Header />
      <main id="content" tabIndex={-1}>
        <Hero />
        <Welcome />
        <Philosophy />
        <Rooms />
        <Villa />
        <Experiences />
        <Rituals />
        <Excursions />
        <Cuisine />
        <Team />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
