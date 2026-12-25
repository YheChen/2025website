import PlaceholderNotice from "./PlaceholderNotice";
export const metadata = { robots: { index: false, follow: true } };
export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="subpage narrow">
      <PlaceholderNotice />
      {children}
    </div>
  );
}
