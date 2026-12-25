"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { FileText, Github, Linkedin, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { siteConfig } from "@/lib/site";

const sections = [
  "Experience",
  "Projects",
  "Leadership",
  "Education",
  "Contact",
];
const menuLinks = ["About", ...sections];
export default function Header() {
  const path = usePathname();
  const [active, setActive] = useState("");
  const drawer = useRef<HTMLDialogElement>(null);

  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dialog = drawer.current!;
    const trigger = document.querySelector<HTMLButtonElement>(".menu-trigger");
    const close = () => {
      if (trigger?.offsetWidth === 0) dialog.close();
    };
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  useEffect(() => {
    if (path !== "/") return;
    const targets = menuLinks.map((label) =>
      document.getElementById(label.toLowerCase()),
    );
    function track() {
      const atEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 1;
      const current = targets
        .filter(
          (el) =>
            el &&
            el.getBoundingClientRect().top <= window.innerHeight * 0.25 + 50,
        )
        .pop();
      const education = document.getElementById("education");
      const readingEducation =
        location.hash === "#education" &&
        education &&
        education.getBoundingClientRect().top >= 0;
      setActive(
        atEnd
          ? readingEducation
            ? "education"
            : "contact"
          : (current?.id ?? ""),
      );
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    window.addEventListener("hashchange", track);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
      window.removeEventListener("hashchange", track);
    };
  }, [path]);
  function nav(labels: string[]) {
    return labels.map((label) => {
      const key = label.toLowerCase();
      const selected =
        path === "/"
          ? active === key
          : path === "/projects" && key === "projects";
      return (
        <a
          href={`/#${key}`}
          key={key}
          aria-current={selected ? "location" : undefined}
          onClick={() => drawer.current?.close()}
        >
          {label}
        </a>
      );
    });
  }
  return (
    <header className="masthead">
      <div className="wrap mast-row">
        <Link className="wordmark" href="/" aria-label="Yanzhen Chen, home">
          {siteConfig.name}
        </Link>
        <nav aria-label="Main" className="desktop-links">
          {nav(sections)}
        </nav>
        <div className="actions">
          <a
            className="icon network"
            href={siteConfig.github}
            aria-label="GitHub"
          >
            <Github />
          </a>
          <a
            className="icon network"
            href={siteConfig.linkedin}
            aria-label="LinkedIn"
          >
            <Linkedin />
          </a>
          <ThemeToggle />
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="button"
          >
            <FileText /> Résumé
          </a>
          <button
            className="icon menu-trigger"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-controls="menu"
            aria-expanded={open}
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true });
              drawer.current?.showModal();
              setOpen(true);
            }}
          >
            <Menu />
          </button>
        </div>
      </div>
      <dialog
        ref={drawer}
        id="menu"
        aria-label="Navigation"
        onClose={() => setOpen(false)}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const items =
            event.currentTarget.querySelectorAll<HTMLElement>("a,button");
          const first = items[0],
            last = items[items.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          }
          if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="drawer-inner">
          <div className="pair">
            <strong>{siteConfig.name}</strong>
            <button
              className="icon"
              aria-label="Close menu"
              onClick={() => drawer.current?.close()}
            >
              <X />
            </button>
          </div>
          <nav aria-label="Mobile">
            {nav(menuLinks)}
            <Link href="/projects" onClick={() => drawer.current?.close()}>
              Project archive
            </Link>
          </nav>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="button"
            onClick={() => drawer.current?.close()}
          >
            <FileText /> Résumé
          </a>
        </div>
      </dialog>
    </header>
  );
}
