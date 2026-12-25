import SubpageShell from "../components/SubpageShell";
// TEMPORARY: remove along with PlaceholderNotice.tsx once real posts are live.
import PlaceholderNotice from "./PlaceholderNotice";

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SubpageShell
      // TEMPORARY: AI placeholder-content notice
      banner={<PlaceholderNotice />}
    >
      {children}
    </SubpageShell>
  );
}
