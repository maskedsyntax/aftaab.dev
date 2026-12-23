import { CopyEmail } from "@/components/copy-email";
import { type GlyphName, GlyphTile } from "@/components/glyph";
import { ListRow } from "@/components/list-row";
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

export function ContactList() {
  return (
    <ul className="-mx-3 mt-3">
      <li className="flex items-start">
        <ListRow
          icon={<GlyphTile name="email" />}
          name="Email"
          description={socials.email}
          href={`mailto:${socials.email}`}
          className="min-w-0 flex-1"
        />
        <CopyEmail email={socials.email} />
      </li>
      {profiles.map((p) => (
        <li key={p.name}>
          <ListRow
            icon={<GlyphTile name={p.icon} />}
            name={p.name}
            description={p.handle}
            link={p.site}
            href={p.href}
          />
        </li>
      ))}
    </ul>
  );
}
