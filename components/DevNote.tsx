/**
 * Optional "still to do" reminders for the site owner. OFF by default: they only appear if you
 * set SHOW_OWNER_NOTES=true in .env.local while running `npm run dev`. Never shown on the live site.
 */
export default function DevNote({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV !== "development" || process.env.SHOW_OWNER_NOTES !== "true") return null;
  return (
    <div className="my-4 rounded-xl border border-dashed border-amber-400 bg-note px-4 py-3 text-sm text-amber-900">
      <strong>Owner note:</strong> {children}
    </div>
  );
}
