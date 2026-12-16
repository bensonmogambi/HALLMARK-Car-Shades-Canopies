/** Minimal, safe inline Markdown for JSON copy: **bold** and [link](/url). */
export function inlineMd(text: string): string {
  const escaped = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
  return escaped
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(((?:\/|https?:\/\/)[^)\s]*)\)/g, '<a href="$2">$1</a>');
}

/** Plain text version (for meta tags and JSON-LD). */
export function stripMd(text: string): string {
  return text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
}

export function formatKsh(n: number): string {
  return "KSh " + Math.round(n).toLocaleString("en-KE");
}
