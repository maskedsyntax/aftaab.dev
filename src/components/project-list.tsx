import Image from "next/image";
import { ListRow } from "@/components/list-row";
import type { Project } from "@/lib/projects";

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="-mx-3 mt-3">
      {projects.map((p) => (
        <li key={p.name}>
          <ListRow
            icon={
              <Image
                src={`/logos/${p.logo}.webp`}
                alt=""
                width={40}
                height={40}
                unoptimized
                className="logo-tile"
              />
            }
            name={p.name}
            link={new URL(p.url).hostname.replace(/^www\./, "")}
            description={p.description}
            detail={p.detail}
            href={p.url}
          />
        </li>
      ))}
    </ul>
  );
}
