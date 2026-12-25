import Home from "./components/Home";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Leadership from "./components/Leadership";
import Education from "./components/Education";
import Contact from "./components/Contact";
import { siteConfig } from "@/lib/site";

export default function Portfolio() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: siteConfig.name,
            url: siteConfig.url,
            image: siteConfig.url + "/YanzhenSquare.webp",
            sameAs: [siteConfig.github, siteConfig.linkedin],
          }),
        }}
      />
      <Home />
      <Experience />
      <Projects />
      <Leadership />
      <Education />
      <Contact />
    </>
  );
}
