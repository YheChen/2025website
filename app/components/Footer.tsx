import { ArrowUp, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site";
export default function Footer() {
  return (
    <footer className="wrap footer">
      <p>
        © {new Date().getFullYear()} {siteConfig.name}
      </p>
      <div data-webring="ca" data-member="yanzhen-chen"></div>
      <nav aria-label="Footer">
        <a href={siteConfig.eats}>
          TorontoEats <ArrowUpRight />
        </a>
        <a href="/resume.pdf" download>
          Download résumé
        </a>
        <a href="#main">
          Top <ArrowUp />
        </a>
      </nav>
    </footer>
  );
}
