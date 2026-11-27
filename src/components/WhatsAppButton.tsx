import { profile } from "@/data/resume";

/**
 * Click-to-chat. The number only ever exists inside the wa.me URL, never as
 * visible text, which keeps it away from the scrapers that harvest plain
 * numbers off portfolio pages. Renders nothing until a number is configured.
 */
export default function WhatsAppButton({
  className = "",
  label = "Message on WhatsApp",
}: {
  className?: string;
  label?: string;
}) {
  if (!profile.whatsapp) return null;

  const text = encodeURIComponent(
    `Hi Harshit — I saw your portfolio and wanted to ask about a project.`,
  );

  return (
    <a
      className={`btn ${className}`}
      href={`https://wa.me/${profile.whatsapp}?text=${text}`}
      target="_blank"
      rel="noreferrer noopener"
      data-cursor="Chat"
    >
      {label}
    </a>
  );
}
