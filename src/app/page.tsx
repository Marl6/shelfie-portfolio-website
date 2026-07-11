import { Hero } from "@/components/sections/hero/Hero";
import { SelectedWorks } from "@/components/sections/works/SelectedWorks";
import { About } from "@/components/sections/about/About";
import { Process } from "@/components/sections/process/Process";
import { Footer } from "@/components/sections/contact/Footer";
import { getProjectsMeta } from "@/lib/projects";

export default function HomePage() {
  const projects = getProjectsMeta();

  return (
    <>
      <Hero />
      <SelectedWorks projects={projects} />
      <About />
      <Process />
      <Footer />
    </>
  );
}
