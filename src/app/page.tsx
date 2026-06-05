import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import NpmPackage from "@/components/NpmPackage";
import Contact from "@/components/Contact";
import ChapterDotNav from "@/components/ChapterDotNav";

export default function Home() {
  return (
    <>
      <Navbar />
      <ChapterDotNav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <NpmPackage />
        <Contact />
      </main>
    </>
  );
}
