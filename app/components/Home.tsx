import Image from "next/image";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site";

export default function Home() {
  return (
    <section id="home" className="intro" aria-labelledby="about">
      <Image
        className="portrait"
        src="/YanzhenSquare.webp"
        alt="Yanzhen Chen in a sunlit atrium"
        width={160}
        height={160}
        priority
      />
      <p className="availability">
        Open to Summer 2027 internships &amp; co-ops
      </p>
      <h1 id="about" tabIndex={-1}>
        Yanzhen Chen
      </h1>
      <p className="degree">Computer Science at the University of Toronto</p>
      <p className="lead">
        I build payment systems at{" "}
        <a href="#experience" className="inline-link">
          Bree
        </a>
        . I made{" "}
        <a href="#chendb" className="inline-link">
          ChenDB
        </a>{" "}
        and{" "}
        <a href="#novaos" className="inline-link">
          NovaOS
        </a>{" "}
        so you can see how a database stores a row or a CPU runs a program.
      </p>
      <div className="intro-actions">
        <a className="button" href="#contact">
          Contact me
        </a>
        <a className="button secondary" href="#projects">
          View projects
        </a>
      </div>
      <div className="socials">
        <span className="location">
          <MapPin />
          Toronto, ON
        </span>
        <a href={`mailto:${siteConfig.email}`}>
          <Mail />
          {siteConfig.email}
        </a>
        <a href={siteConfig.github} aria-label="GitHub">
          <Github />
        </a>
        <a href={siteConfig.linkedin} aria-label="LinkedIn">
          <Linkedin />
        </a>
      </div>
    </section>
  );
}
