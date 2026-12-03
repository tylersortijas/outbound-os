// Review marker for copy the owner has not signed off yet. Shown locally and on
// Vercel previews; never rendered in the production build.
export function Draft({ children }: { children: React.ReactNode }) {
  if (process.env.VERCEL_ENV === "production") return null;
  return <span className="draft">{children}</span>;
}
