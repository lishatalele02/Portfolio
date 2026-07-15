import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import TechMarquee from "@/components/ui/TechMarquee";
import About from "@/components/about/About";
import GitHubActivity from "@/components/about/GitHubActivity";
import Skills from "@/components/skills/Skills";
import Projects from "@/components/projects/Projects";
import Experience from "@/components/experience/Experience";
import Research from "@/components/research/Research";
import Achievements from "@/components/achievements/Achievements";
import Certifications from "@/components/certifications/Certifications";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/footer/Footer";
import SectionDivider from "@/components/ui/SectionDivider";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TechMarquee />
      <About />
      <GitHubActivity />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <Skills />
      <SectionDivider />
      <Experience />
      <SectionDivider />
      <Research />
      <SectionDivider />
      <Achievements />
      <SectionDivider />
      <Certifications />
      <SectionDivider />
      <Contact />
      <Footer />
    </main>
  );
}
