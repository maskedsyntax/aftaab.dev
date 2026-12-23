/**
 * Two lines beside an icon: name and link on the first, description and
 * detail on the second. Phones swap the link for the detail.
 */
export function ListRow({
  icon,
  name,
  link,
  description,
  detail,
  href,
  className,
}: {
  icon: React.ReactNode;
  name: string;
  link?: string;
  description: string;
  detail?: string;
  href: string;
  className?: string;
}) {
  const external = href.startsWith("http");

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`list-row ${className ?? ""}`}
    >
      <span className="list-row-icon">{icon}</span>
      <span className="list-row-name">{name}</span>
      {link && <span className="list-row-link">{link}</span>}
      <span className="list-row-description">{description}</span>
      {detail && <span className="list-row-detail">{detail}</span>}
    </a>
  );
}
