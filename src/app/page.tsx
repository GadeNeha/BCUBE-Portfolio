import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getProjectsWithPhotos } from "@/lib/projectGallery";

export const dynamic = "force-dynamic";

export default function Home() {
  const projects = getProjectsWithPhotos();

  return (
    <main className="relative w-full bg-[#121212]">
      {/* The Scrollytelling Section */}
      <section className="relative w-full">
        <Overlay />
        <ScrollyCanvas />
      </section>

      {/* The Infrastructure Projects & Site Gallery Section */}
      <Projects projects={projects} />

      {/* Floating WhatsApp Founders Contact Widget */}
      <WhatsAppButton />
    </main>
  );
}
