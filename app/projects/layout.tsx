import SubpageShell from "../components/SubpageShell";

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SubpageShell>{children}</SubpageShell>;
}
