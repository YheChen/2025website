import Link from "next/link";
export default function NotFound() {
  return (
    <div className="subpage narrow">
      <p className="meta">404</p>
      <h1>Page not found</h1>
      <p>
        That address doesn’t lead to a page here. Try the{" "}
        <Link className="inline-link" href="/">
          homepage
        </Link>{" "}
        or browse the{" "}
        <Link className="inline-link" href="/projects">
          project archive
        </Link>
        .
      </p>
    </div>
  );
}
