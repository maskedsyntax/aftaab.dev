import { CopyEmail } from "@/components/copy-email";
import { Glyph, type GlyphName } from "@/components/glyph";
import { socials } from "@/lib/site";

const profiles: {
  icon: GlyphName;
  name: string;
  handle: string;
  site: string;
  href: string;
}[] = [
  {
    icon: "github",
    name: "GitHub",
    handle: "maskedsyntax",
    site: "github.com",
    href: socials.github,
  },
  {
    icon: "linkedin",
    name: "LinkedIn",
    handle: "aftaabsiddiqui",
    site: "linkedin.com",
    href: socials.linkedin,
  },
  {
    icon: "x",
    name: "X",
    handle: "@aftaab___",
    site: "x.com",
    href: socials.x,
  },
  {
    icon: "threads",
    name: "Threads",
    handle: "@aftaab___",
    site: "threads.com",
    href: socials.threads,
  },
];

function Row({
  icon,
  name,
  handle,
}: {
  icon: GlyphName;
  name: string;
  handle: string;
}) {
  return (
    <>
      <span className="project-logo grid h-6 w-6 place-items-center">
        <Glyph name={icon} className="h-[18px] w-[18px]" />
      </span>
      <span className="font-medium">{name}</span>
      <span className="project-description text-soft">{handle}</span>
    </>
  );
}

export function ContactList() {
  return (
    <ul className="dim-list -mx-3 mt-3">
      <li className="flex items-start">
        <a
          href={`mailto:${socials.email}`}
          className="project-row min-w-0 flex-1 rounded-xl px-3 py-1.5"
        >
          <Row icon="email" name="Email" handle={socials.email} />
        </a>
        <CopyEmail email={socials.email} />
      </li>
      {profiles.map((p) => (
        <li key={p.name}>
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="project-row rounded-xl px-3 py-1.5"
          >
            <Row icon={p.icon} name={p.name} handle={p.handle} />
            <span className="project-detail row-detail">{p.site}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
